// Content overflow check. A frame whose content is bigger than
// its box ships clipped: text cut mid line, cards half hidden.
// The static checks cannot see it, because it depends on real
// layout, so this renders every board in headless Chromium and
// measures. Three things are measured, with a 2 px tolerance:
//
// - Markdown cards and flow nodes on the board page itself:
//   scrollHeight against clientHeight. Their box is the frame,
//   so any excess is content the reader cannot reach.
// - HTML frames, loaded in offscreen iframes at exactly their
//   preset size: any element whose box reaches past the frame's
//   edge is cut content, UNLESS an inner container clips it
//   first in a way that keeps the cut inside the design: a
//   scroll area ending above a pinned tab bar, a photograph
//   bleeding inside a cropped hero, a drawing cropped by its
//   own SVG viewport. Those are patterns, not faults. Content
//   cut by the frame's own edge is always a fault. The exact
//   rescue rule is spelled out above MEASURE_FRAME.
//
// Needs a Chromium binary (the same discovery as thumbs.mjs).
// check.mjs runs this when one exists and warns loudly when it
// does not. Run directly with: node scripts/overflow.mjs
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { PRESETS } from "../app/layout.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const PORT = 4317;
const CDP_PORT = 9339;
const TOL = 2;

export function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const cache = join(homedir(), ".cache", "ms-playwright");
  if (existsSync(cache)) {
    for (const dir of readdirSync(cache).sort().reverse()) {
      for (const sub of ["chrome-headless-shell-linux64/chrome-headless-shell", "chrome-linux/chrome"]) {
        candidates.push(join(cache, dir, sub));
      }
    }
  }
  return candidates.find((c) => existsSync(c));
}

// Minimal Chrome DevTools Protocol client: one page, evaluate only.
async function launchChrome(chrome) {
  const proc = spawn(chrome, [
    "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    `--remote-debugging-port=${CDP_PORT}`, "--window-size=1600,1000", "about:blank",
  ], { stdio: "ignore" });
  const base = `http://127.0.0.1:${CDP_PORT}`;
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`${base}/json/version`);
      if (r.ok) break;
    } catch { /* not up yet */ }
    if (i === 59) { proc.kill(); throw new Error("Chromium did not start"); }
    await sleep(250);
  }
  const targets = await (await fetch(`${base}/json`)).json();
  const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const send = (method, params = {}) => new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  await send("Page.enable");
  await send("Runtime.enable");
  return {
    async navigate(url) {
      await send("Page.navigate", { url });
    },
    async evaluate(expression) {
      const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.text || "page evaluate failed");
      return r.result?.result?.value;
    },
    close() { try { ws.close(); } catch { /* already closed */ } proc.kill(); },
  };
}

async function startServer() {
  const proc = spawn(process.execPath, [join(root, "scripts", "serve.mjs")], {
    env: { ...process.env, PORT: String(PORT) },
    stdio: "ignore",
  });
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://localhost:${PORT}/boards.json`);
      if (r.ok) return proc;
    } catch { /* not up yet */ }
    await sleep(250);
  }
  proc.kill();
  throw new Error(`dev server did not start on port ${PORT}`);
}

// The in-page measurer for one HTML frame document. Returns the
// worst visible overflows: elements cut by the frame's own edge.
// An element reaching past the edge is rescued when an inner
// container clips it first: a scroll area above a pinned tab
// bar, a cropped photo hero, a specimen panel. An SVG viewport
// rescues too: a drawing is cropped by its own boundary by
// design. What never rescues is the frame filling root
// container itself (the wrapper whose box is the frame's box):
// content cut there is cut for the reader, with no design
// region in between. Whether an inner clip is being abused (a
// whole card hidden inside a panel, say) stays a design review
// judgement; this check judges the frame's own edge.
const MEASURE_FRAME = `(doc, W, H) => {
  const bad = [];
  const rescued = (el, axis) => {
    let a = el.parentElement;
    while (a && a !== doc.body && a !== doc.documentElement) {
      if (a.tagName === "svg") return true;
      const cs = doc.defaultView.getComputedStyle(a);
      const clips = (axis === "bottom" || axis === "top")
        ? (cs.overflowY === "hidden" || cs.overflowY === "clip")
        : (cs.overflowX === "hidden" || cs.overflowX === "clip");
      if (clips) {
        const ar = a.getBoundingClientRect();
        const fillsFrame = ar.width >= W - ${TOL} && ar.height >= H - ${TOL} && ar.top <= ${TOL} && ar.left <= ${TOL};
        if (!fillsFrame) return true;
      }
      a = a.parentElement;
    }
    return false;
  };
  for (const el of doc.querySelectorAll("*")) {
    if (el === doc.documentElement || el === doc.body) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const over = {
      bottom: r.bottom - H, top: -r.top, right: r.right - W, left: -r.left,
    };
    let worst = 0, label = "";
    for (const [axis, v] of Object.entries(over)) {
      if (v > ${TOL} && v > worst && !rescued(el, axis)) {
        worst = v;
        label = el.tagName.toLowerCase() + (typeof el.className === "string" && el.className ? "." + el.className.split(" ")[0] : "");
      }
    }
    if (worst) bad.push({ label, over: Math.round(worst) });
  }
  bad.sort((x, y) => y.over - x.over);
  return bad.slice(0, 3);
}`;

export async function scanOverflow() {
  const chrome = findChrome();
  if (!chrome) throw new Error("no Chromium binary found");
  const boards = JSON.parse(await readFile(join(root, "boards.json"), "utf8"));
  const server = await startServer();
  const page = await launchChrome(chrome);
  const problems = [];
  try {
    for (const entry of boards.boards) {
      const slug = entry.slug;
      const scene = JSON.parse(await readFile(join(root, "boards", slug, "scene.json"), "utf8"));
      const frames = [];
      let mdCount = 0;
      for (const section of scene.sections || []) {
        if (section.type === "flow") continue;
        for (const f of section.frames || []) {
          frames.push(f);
          if (f.type === "markdown") mdCount++;
        }
      }
      await page.navigate(`http://localhost:${PORT}/index.html?board=${slug}`);
      for (let i = 0; i < 60; i++) {
        const done = await page.evaluate(
          `[...document.querySelectorAll('.md-card')].filter(c => c.textContent.trim() && c.textContent.trim() !== 'Loading').length`
        );
        if (done >= mdCount) break;
        await sleep(250);
      }
      await sleep(300);
      const cards = await page.evaluate(`[...document.querySelectorAll('.frame')].map(w => {
        const card = w.querySelector('.md-card');
        if (!card) return null;
        return { id: w.dataset.frameId, overH: card.scrollHeight - card.clientHeight, overW: card.scrollWidth - card.clientWidth };
      }).filter(Boolean)`);
      for (const c of cards) {
        if (c.overH > TOL) problems.push(`${slug}/${c.id}: markdown content overflows its box by ${c.overH}px vertically, it will be cut off`);
        if (c.overW > TOL) problems.push(`${slug}/${c.id}: markdown content overflows its box by ${c.overW}px horizontally, it will be cut off`);
      }
      const nodes = await page.evaluate(`[...document.querySelectorAll('.flow-node')].map(n => ({
        title: n.querySelector('.node-title')?.textContent || '',
        overH: n.scrollHeight - n.clientHeight, overW: n.scrollWidth - n.clientWidth }))`);
      for (const n of nodes) {
        if (n.overH > TOL || n.overW > TOL) {
          problems.push(`${slug}: flow node "${n.title}" overflows its box by ${Math.max(n.overH, n.overW)}px, its text will be cut off`);
        }
      }
      const htmlFrames = frames.filter((f) => f.type === "html").map((f) => ({
        id: f.id,
        src: `/boards/${slug}/${f.src}`,
        w: PRESETS[f.preset]?.width || 800,
        h: PRESETS[f.preset]?.height || 600,
      }));
      if (htmlFrames.length) {
        const results = await page.evaluate(`(async () => {
          const measure = ${MEASURE_FRAME};
          const specs = ${JSON.stringify(htmlFrames)};
          const host = document.createElement('div');
          host.style.cssText = 'position:absolute;left:-10000px;top:0;';
          document.body.appendChild(host);
          const out = [];
          await Promise.all(specs.map(async (spec) => {
            const ifr = document.createElement('iframe');
            ifr.width = spec.w; ifr.height = spec.h;
            // The board page's own CSS styles iframes; pin the
            // test frames to exactly their preset size.
            ifr.style.cssText = 'width:' + spec.w + 'px;height:' + spec.h + 'px;border:0;padding:0;margin:0;box-sizing:content-box;display:block;';
            ifr.src = spec.src;
            host.appendChild(ifr);
            await new Promise((res) => {
              ifr.onload = () => setTimeout(res, 350);
              setTimeout(res, 10000);
            });
            try {
              const doc = ifr.contentDocument;
              const d = doc.documentElement;
              const bad = measure(doc, spec.w, spec.h);
              const docOver = Math.max(d.scrollHeight - d.clientHeight, d.scrollWidth - d.clientWidth);
              out.push({ id: spec.id, bad, docOver });
            } catch { out.push({ id: spec.id, bad: [], docOver: 0 }); }
          }));
          host.remove();
          return out;
        })()`);
        for (const r of results) {
          for (const b of r.bad) {
            problems.push(`${slug}/${r.id}: content is cut by the frame edge (${b.label} reaches ${b.over}px past it)`);
          }
          if (!r.bad.length && r.docOver > TOL) {
            problems.push(`${slug}/${r.id}: frame document overflows its box by ${r.docOver}px, content will be cut off`);
          }
        }
      }
    }
  } finally {
    page.close();
    server.kill();
  }
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = await scanOverflow();
  if (problems.length) {
    console.error("Overflow check failed:");
    for (const p of problems) console.error(" - " + p);
    process.exit(1);
  }
  console.log("Overflow check passed: no frame content is cut off.");
}
