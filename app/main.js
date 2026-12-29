// Canvas: an agent fills a board, a person explores it.
// This file wires the modules together. It knows nothing about the
// subject of any board, only sections, frames and sources.

import { computeLayout, orderedItems, CAPTION_H } from "./layout.js";
import { Camera } from "./camera.js";
import { LiveFrames } from "./live.js";
import { Minimap } from "./minimap.js";
import { buildOutline, filterOutline } from "./outline.js";
import { renderMarkdown } from "./md.js";
import { validateScene } from "./validate.js";
import { watchBoard } from "./reload.js";
import { exportBoardPng, exportFramePng } from "./export.js";
import { createPresent } from "./present.js";
import { createOpenView, visibleRect, readSafeInsets, panelRect } from "./openview.js";
import { initTheme } from "./theme.js";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const boardSlug = params.get("board");

const boardBase = (slug) => `boards/${slug}/`;

// The page is an app surface, not a document: nothing on it
// should ever page zoom. Every pinch belongs to the app (the
// camera on the board, the zoom in the Open view, the zoom in
// Present mode), and each of those handles its own gestures.
// The defences elsewhere, the meta viewport, touch-action and
// the camera's gesturestart prevention, are only partly honoured
// by in app browsers, whose own pinch handling can still take a
// gesture that starts on the chrome, a bar or a pill, and zoom
// the whole page, navigation and all. Owning multi-touch at the
// document level is the reliable stop: a second finger's touch
// is prevented here, everywhere, and the app's own handlers,
// which listen to pointer and touch events of their own, are
// unaffected. Single touches are never touched, so the panel
// and the scrolling fit still scroll.
document.addEventListener("touchstart", (e) => {
  if (e.touches.length > 1) e.preventDefault();
}, { passive: false });
document.addEventListener("touchmove", (e) => {
  if (e.touches.length > 1) e.preventDefault();
}, { passive: false });

// Load failures name the problem, in the words the fatal view
// shows: what was asked for, and what came back.
async function fetchJson(url) {
  let res;
  try {
    res = await fetch(url);
  } catch {
    throw new Error(`Could not load ${url}. The connection failed.`);
  }
  if (!res.ok) throw new Error(`Could not load ${url} (${res.status}).`);
  try {
    return await res.json();
  } catch {
    throw new Error(`${url} does not parse as JSON.`);
  }
}

async function fetchOptionalJson(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/* ---------------- Home ---------------- */

async function showHome() {
  $("home").hidden = false;
  const boards = await fetchJson("boards.json");
  $("home-count").textContent = `${boards.boards.length} boards`;
  const list = $("board-list");
  for (const entry of boards.boards) {
    let meta = "";
    try {
      const scene = await fetchJson(boardBase(entry.slug) + "scene.json");
      const count = scene.sections.reduce(
        (n, s) => n + (s.type === "flow" ? (s.nodes || []).length : (s.frames || []).length),
        0
      );
      meta = `${count} frames \u00b7 ${scene.sections.length} sections`;
    } catch {}
    const a = document.createElement("a");
    a.className = "board-card";
    a.href = `?board=${encodeURIComponent(entry.slug)}`;
    a.innerHTML = `<div class="card-body"><h2></h2><p></p><div class="board-meta"></div></div>`;
    a.querySelector("h2").textContent = entry.title;
    a.querySelector("p").textContent = entry.subtitle || "";
    a.querySelector(".board-meta").textContent = meta;
    list.appendChild(a);
  }
}

/* ---------------- Board ---------------- */

let camera, live, minimap, layout, scene, items = [];
let previews = {};
let searchIndex = null;
let selected = null;
let selectedEl = null;
let outlineGroups = [];

// Present mode and the Open view are their own modules; main.js
// wires them to the board's state through these deps.
const present = createPresent({
  items: () => items,
  camera: () => camera,
  select: (item) => select(item),
  isOpen: () => openView.active,
  hasSelection: () => !!selected,
});
const openView = createOpenView({
  base: () => boardBase(boardSlug),
  el,
  showFrameError,
  present,
  hasSelection: () => !!selected,
});

function el(tag, cls, parent) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (parent) parent.appendChild(node);
  return node;
}

// A frame that cannot be shown gets a visible error state naming the
// problem, never a silent gap or a server error page rendered as text.
function showFrameError(box, message) {
  const err = el("div", "frame-error", box);
  err.textContent = message;
  return err;
}

// Builds everything that depends on the scene data: the layout,
// the frame and flow elements and the outline. Runs once at load
// and again on every live reload (see app/reload.js). The camera
// is never touched here, so a rebuild keeps the view exactly
// where it was, and the selection is kept when its frame is
// still on the board.
function buildBoard() {
  const keepId = selected ? selected.id : null;
  layout = computeLayout(scene);
  const world = $("world");
  world.innerHTML = "";
  world.style.width = layout.width + "px";
  world.style.height = layout.height + "px";

  live = new LiveFrames();
  live.gestureActive = () => !!camera && camera.pointers.size > 0;

  for (const section of layout.sections) {
    const title = el("div", "section-title", world);
    title.style.left = section.x + "px";
    title.style.top = section.y + "px";
    title.textContent = section.title;
  }

  const frameEls = new Map();
  for (const frame of layout.frames) {
    const wrap = el("div", "frame", world);
    // Frames are keyboard reachable: Tab lands on them, the arrow
    // keys step between them, Enter opens (see the key handler).
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "button");
    wrap.setAttribute("aria-label", frame.title);
    wrap.style.left = frame.x + "px";
    wrap.style.top = frame.y + "px";
    wrap.style.width = frame.width + "px";
    wrap.dataset.frameId = frame.id;
    const box = el("div", "frame-box", wrap);
    box.style.width = frame.width + "px";
    box.style.height = frame.height + "px";

    const slot = { frame, box, type: frame.type, src: boardBase(boardSlug) + frame.src, iframe: null, previewEl: null, forceLive: false };

    if (frame.broken) {
      showFrameError(box, `This frame cannot be shown. ${frame.broken}. Fix the preset in scene.json.`);
    } else if (frame.type === "html") {
      if (previews[frame.id]) {
        const img = el("img", "preview", box);
        img.src = boardBase(boardSlug) + previews[frame.id];
        img.alt = frame.title;
        slot.previewEl = img;
      } else {
        const ph = el("div", "frame-placeholder", box);
        ph.textContent = frame.title;
        slot.previewEl = ph;
      }
      live.register(slot);
      frame._slot = slot;
    } else if (frame.type === "image") {
      const img = el("img", "content-image", box);
      img.addEventListener("error", () => {
        img.remove();
        showFrameError(box, `Could not load this image. Check the file ${frame.src} exists.`);
      });
      img.src = slot.src;
      img.alt = frame.title;
      img.loading = "lazy";
    } else if (frame.type === "markdown") {
      const card = el("div", "md-card", box);
      card.textContent = "Loading";
      fetch(slot.src)
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.text();
        })
        .then((text) => { card.innerHTML = renderMarkdown(text); })
        .catch(() => {
          card.classList.add("md-error");
          card.textContent = "Could not load this card. Check the markdown file exists.";
        });
    }

    const caption = el("div", "frame-caption", wrap);
    const t = el("div", "cap-title", caption);
    t.textContent = frame.title;
    if (frame.caption) {
      const c = el("div", "cap-text", caption);
      c.textContent = frame.caption;
    }
    frame._el = wrap;
    frameEls.set(frame.id, wrap);
    live.registerCull(wrap, { x: frame.x, y: frame.y, w: frame.width, h: frame.height + CAPTION_H + 16 });
  }

  for (const flow of layout.flows) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "flow-arrows");
    svg.style.left = "0px";
    svg.style.top = "0px";
    svg.setAttribute("width", layout.width);
    svg.setAttribute("height", layout.height);
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `<marker id="arrow-${flow.sectionId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1f6f43"></path></marker>`;
    svg.appendChild(defs);
    const byId = new Map(flow.nodes.map((n) => [n.id, n]));
    for (const link of flow.links) {
      const a = byId.get(link.from);
      const b = byId.get(link.to);
      if (!a || !b) continue;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", a.x + a.width);
      line.setAttribute("y1", a.y + a.height / 2);
      line.setAttribute("x2", b.x - 4);
      line.setAttribute("y2", b.y + b.height / 2);
      line.setAttribute("stroke", "#1f6f43");
      line.setAttribute("stroke-width", "3");
      line.setAttribute("marker-end", `url(#arrow-${flow.sectionId})`);
      svg.appendChild(line);
      if (link.label) {
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", (a.x + a.width + b.x) / 2);
        text.setAttribute("y", a.y + a.height / 2 - 14);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("font-size", "15");
        text.setAttribute("fill", "#54645a");
        text.textContent = link.label;
        svg.appendChild(text);
      }
    }
    world.appendChild(svg);

    for (const node of flow.nodes) {
      const nodeEl = el("div", "flow-node", world);
      nodeEl.tabIndex = 0;
      nodeEl.setAttribute("role", "button");
      nodeEl.setAttribute("aria-label", node.title);
      nodeEl.style.left = node.x + "px";
      nodeEl.style.top = node.y + "px";
      nodeEl.style.width = node.width + "px";
      nodeEl.style.height = node.height + "px";
      nodeEl.dataset.frameId = node.id;
      const t = el("div", "node-title", nodeEl);
      t.textContent = node.title;
      const c = el("div", "node-text", nodeEl);
      c.textContent = node.caption || "";
      node._el = nodeEl;
      live.registerCull(nodeEl, { x: node.x, y: node.y, w: node.width, h: node.height });
    }
  }

  items = orderedItems(layout);
  outlineGroups = buildOutline($("outline"), layout, (item) => {
    select(item);
    camera.fitItem(item);
    if (innerWidth <= 760) setPanel(false);
  });
  if (minimap) minimap.layout = layout;
  if (keepId) select(items.find((i) => i.id === keepId) || null);
}

async function showBoard() {
  $("board-ui").hidden = false;
  // ?clean=1 hides every piece of chrome, for embedding a board
  // or taking a clean screenshot of it (see styles.css).
  if (params.get("clean")) document.body.classList.add("clean-view");
  scene = await fetchJson(boardBase(boardSlug) + "scene.json");
  // A scene that fails validation is a data problem, not a half
  // built page: stop here and say what is wrong, in the same words
  // the check script uses (app/validate.js serves both).
  const problems = validateScene(scene, boardSlug);
  if (problems.length) {
    throw new Error(`This board's scene.json has problems:\n${problems.join("\n")}`);
  }
  previews = (await fetchOptionalJson(boardBase(boardSlug) + "previews.json")) || {};
  searchIndex = await fetchOptionalJson(boardBase(boardSlug) + "search-index.json");
  document.title = `${scene.title} - Canvas`;
  $("board-title").textContent = scene.title;
  $("board-subtitle").textContent = scene.subtitle || "";

  buildBoard();

  /* Camera and navigation */
  const viewport = $("viewport");
  const world = $("world");
  camera = new Camera(viewport, world, (view) => {
    $("zoom-level").textContent = `${Math.round(view.k * 100)}%`;
    // Keep the selection outline about 4 screen pixels at any zoom,
    // the way the Workflow ring stayed crisp in screen space.
    world.style.setProperty("--selw", `${Math.min(60, 4 / view.k).toFixed(2)}px`);
    live.schedule(view, viewport);
    if (minimap) minimap.draw(view);
  });
  // Frames never swap while a gesture is running (see live.js).
  live.gestureActive = () => camera.pointers.size > 0;
  let lastTap = { id: null, at: 0 };
  camera.onTap = (target) => {
    const wrap = target.closest(".frame, .flow-node");
    if (!wrap) { lastTap = { id: null, at: 0 }; select(null); return; }
    const item = items.find((i) => i.id === wrap.dataset.frameId);
    if (!item) return;
    // Double tap detection, ported from the Workflow canvas tap():
    // iOS Safari does not fire dblclick reliably for taps on divs.
    const now = Date.now();
    if (lastTap.id === item.id && now - lastTap.at < 400) {
      lastTap = { id: null, at: 0 };
      select(item);
      camera.fitItem(item);
      return;
    }
    lastTap = { id: item.id, at: now };
    select(item);
  };
  // Tabbing onto a frame selects it, so keyboard focus and the
  // selection never disagree about which frame is current.
  world.addEventListener("focusin", (e) => {
    const wrap = e.target.closest(".frame, .flow-node");
    if (!wrap) return;
    const item = items.find((i) => i.id === wrap.dataset.frameId);
    if (item && item !== selected) select(item);
  });
  minimap = new Minimap($("minimap"), layout, camera, viewport);
  minimap.onNavigate = (wx, wy) => {
    const { k } = camera.view;
    camera.setView({ k, x: viewport.clientWidth / 2 - wx * k, y: viewport.clientHeight / 2 - wy * k });
  };

  $("find").addEventListener("input", (e) => {
    // Find searches the words inside frames too, through the
    // board's search index (boards/<slug>/search-index.json,
    // made by npm run index), not just titles and captions.
    const q = e.target.value.trim().toLowerCase();
    const inContent = new Set();
    if (q && searchIndex && searchIndex.frames) {
      for (const [id, text] of Object.entries(searchIndex.frames)) {
        if (text.toLowerCase().includes(q)) inContent.add(id);
      }
    }
    const matched = filterOutline(outlineGroups, e.target.value, inContent);
    for (const frame of layout.frames) {
      frame._el.classList.toggle("dimmed", !!q && !matched.has(frame.id));
    }
  });

  $("zoom-in").onclick = () => camera.zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, 1.25);
  $("zoom-out").onclick = () => camera.zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, 0.8);
  $("fit").onclick = () => camera.fitAll(layout);
  $("zoom-level").onclick = () => camera.fitAll(layout);
  $("panel-toggle").onclick = () => setPanel(!$("panel").classList.contains("open"));
  $("selection-panel-toggle").onclick = () => setPanel(!$("panel").classList.contains("open"));
  $("panel-close").onclick = () => setPanel(false);

  /* Export and share */
  $("export-board").onclick = async () => {
    await exportBoardPng({ slug: boardSlug, layout, previews, base: boardBase(boardSlug), getCardLines: cardLines });
    flashLabel($("export-board"), "Saved");
  };
  $("copy-present-link").onclick = async () => {
    const url = `${location.origin}${location.pathname}?board=${encodeURIComponent(boardSlug)}&present=1`;
    try {
      await navigator.clipboard.writeText(url);
      flashLabel($("copy-present-link"), "Copied");
    } catch {
      prompt("Copy this present link", url);
    }
  };
  $("export-frame").onclick = async () => {
    if (selected && selected.src) {
      await exportFramePng(selected, { previews, base: boardBase(boardSlug), getCardLines: cardLines });
      flashLabel($("export-frame"), "Saved");
    }
  };
  $("export-open").onclick = async () => {
    if (openView.item) {
      await exportFramePng(openView.item, { previews, base: boardBase(boardSlug), getCardLines: cardLines });
      flashLabel($("export-open"), "Saved");
    }
  };

  /* Selection bar */
  $("copy-ref").onclick = async () => {
    if (!selected) return;
    const text = `Board: ${boardSlug} Frame: ${selected.sectionId}/${selected.id} Title: ${selected.title} Change: `;
    const label = $("copy-ref").querySelector(".btn-label");
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = "Copied";
      setTimeout(() => { label.textContent = "Copy"; }, 1400);
    } catch {
      prompt("Copy this reference", text);
    }
  };
  // One open action: the frame in a full view over the canvas.
  // Frames carry a src, flow nodes do not.
  $("open-src").onclick = () => {
    if (selected && selected.src) openView.open(selected);
  };
  $("close-selection").onclick = () => select(null);
  $("open-done").onclick = () => openView.close();
  $("open-rotate").onclick = () => openView.toggleRotate();
  $("open-view").addEventListener("click", (e) => {
    if (e.target === $("open-view") || e.target === $("open-stage")) openView.close();
  });

  /* Present mode */
  $("present").onclick = () => present.start(0);
  $("present-exit").onclick = () => present.stop();
  $("present-next").onclick = () => present.step(1);
  $("present-prev").onclick = () => present.step(-1);
  $("present-rotate").onclick = () => present.toggleRotate();

  window.addEventListener("keydown", (e) => {
    if (openView.active) {
      if (e.key === "Escape") openView.close();
      return;
    }
    if (e.target.closest("input, textarea, select")) return;
    if (present.active) {
      if (e.key === "ArrowRight") present.step(1);
      else if (e.key === "ArrowLeft") present.step(-1);
      else if (e.key === "Escape") present.stop();
      return;
    }
    if (e.key === "Escape") { select(null); return; }
    // Arrow keys step the selection from frame to frame in board
    // order, and Enter opens the selected frame, when the keys are
    // not doing something else: not while typing (handled above),
    // and not while focus sits on a control in the chrome.
    const onBoard = e.target === document.body || e.target.closest("#world, #viewport");
    if (onBoard && (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowUp")) {
      e.preventDefault();
      stepSelection(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (onBoard && e.key === "Enter" && selected && selected.src) {
      e.preventDefault();
      openView.open(selected);
      return;
    }
    const cx = viewport.clientWidth / 2;
    const cy = viewport.clientHeight / 2;
    if (e.key === "0") camera.fitAll(layout);
    else if (e.key === "+" || e.key === "=") camera.zoomAt(cx, cy, 1.25);
    else if (e.key === "-" || e.key === "_") camera.zoomAt(cx, cy, 0.8);
  });
  window.addEventListener("resize", () => {
    if (present.active) present.refit();
    // A board left in a fit refits to the new size, so it is
    // never stranded off centre by a window change; a view the
    // reader has taken somewhere themselves is left alone.
    else if (!camera.refitIfFollowing()) camera.apply();
    openView.layout();
    layoutPanel();
  });
  // Browser chrome coming and going (an in app browser's bars, a
  // phone's URL bar collapsing) changes the visible rectangle
  // without necessarily firing a window resize; the panel refits
  // with it, like the Open view and Present do.
  if (window.visualViewport) {
    const onVisibleChange = () => layoutPanel();
    window.visualViewport.addEventListener("resize", onVisibleChange);
    window.visualViewport.addEventListener("scroll", onVisibleChange);
  }
  layoutPanel();

  watchBoard(boardSlug, applyReload);

  /* First view: a deep linked frame, otherwise fitted. Entering a
     board always opens fitted, however you arrived: the camera is
     never saved or restored across page loads. In session moves
     (closing the Open view, leaving Present mode) never reload the
     page, so they still return to exactly where you were. */
  const hashId = location.hash.replace("#", "");
  const deep = items.find((i) => i.id === hashId);
  // Clear any view saved by an older version, so it stays dead.
  try { localStorage.removeItem(`canvas:view:${boardSlug}`); } catch {}
  requestAnimationFrame(() => {
    // A present link (?present=1) opens the board straight into
    // Present mode, at the deep linked frame when the link names
    // one, otherwise at the first frame.
    if (params.get("present")) {
      present.start(deep ? Math.max(0, items.indexOf(deep)) : 0);
    } else if (deep) {
      select(deep);
      camera.fitItem(deep);
    } else {
      camera.fitAll(layout);
    }
    live.update(camera.view, viewport);
    minimap.draw(camera.view);
  });
}

// One live reload step: fetch the board's data fresh, and if it
// validates, rebuild in place. Anything else (a fetch failure, a
// scene mid edit that does not validate yet, or the viewer busy
// presenting or with a frame open) leaves the current board
// alone and reports false, so the watcher keeps the change
// pending and retries on its next poll.
async function applyReload() {
  if (present.active || openView.active) return false;
  let nextScene, nextPreviews, nextIndex;
  try {
    const bust = "?live=" + Date.now();
    nextScene = await fetchJson(boardBase(boardSlug) + "scene.json" + bust);
    nextPreviews = (await fetchOptionalJson(boardBase(boardSlug) + "previews.json" + bust)) || {};
    nextIndex = await fetchOptionalJson(boardBase(boardSlug) + "search-index.json" + bust);
  } catch {
    return false;
  }
  if (validateScene(nextScene, boardSlug).length) return false;
  // The fetch took time: the viewer may have started presenting
  // or opened a frame since the check at the top. Look again
  // before touching anything.
  if (present.active || openView.active) return false;
  scene = nextScene;
  previews = nextPreviews;
  searchIndex = nextIndex;
  document.title = `${scene.title} - Canvas`;
  $("board-title").textContent = scene.title;
  $("board-subtitle").textContent = scene.subtitle || "";
  buildBoard();
  camera.apply();
  live.update(camera.view, $("viewport"));
  minimap.draw(camera.view);
  return true;
}

// Arrow key stepping: move the selection one frame along the
// board's order, fly to it, and put keyboard focus on it, so the
// focus ring and the selection are always on the same frame.
function stepSelection(delta) {
  if (!items.length) return;
  const at = selected ? items.indexOf(selected) : -1;
  const next = items[Math.min(items.length - 1, Math.max(0, at + delta))];
  if (!next || next === selected) return;
  select(next);
  camera.fitItem(next);
  // A frame that was culled off screen cannot take focus until
  // the camera move brings it back. The culling pass runs on the
  // move, so focus follows a beat later.
  setTimeout(() => { if (next._el) next._el.focus({ preventScroll: true }); }, 220);
}

// The panel's box comes from the visible rectangle of the
// page, the Open view's measure (visibleRect and readSafeInsets
// in app/openview.js): in an in app browser the layout viewport
// runs taller than the part of the page on screen, and a panel
// sized to the layout height parks its foot behind the
// browser's chrome and squeezes its content until the minimap
// spills out of the box. panelRect does the arithmetic; this
// feeds it the live measurements, including the stylesheet's
// width for this size (268 on desktop, min(280px, 84vw) on a
// phone, mirroring styles.css) and, on a phone with a top bar
// showing, the clearance that starts the panel below the bar:
// the bar's 12px offset and 44px height plus a gap, the same
// drop the stylesheet's phone rule made in layout coordinates.
// Without visualViewport the stylesheet geometry stands.
function layoutPanel() {
  if ($("board-ui").hidden) return;
  const vv = window.visualViewport;
  if (!vv) return;
  const vis = visibleRect({
    vv: { width: vv.width, height: vv.height, offsetLeft: vv.offsetLeft, offsetTop: vv.offsetTop },
    insets: readSafeInsets(),
    layout: { width: window.innerWidth, height: window.innerHeight },
  });
  const phone = window.innerWidth <= 760;
  const sheetWidth = phone ? Math.min(280, window.innerWidth * 0.84) : 268;
  const barClearance = phone && $("board-ui").classList.contains("selection-active") ? 58 : 0;
  const r = panelRect({ vis, width: sheetWidth, barClearance });
  const panel = $("panel");
  panel.style.left = r.left + "px";
  panel.style.top = r.top + "px";
  panel.style.width = r.width + "px";
  panel.style.height = r.height + "px";
  panel.style.right = "auto";
  panel.style.bottom = "auto";
}

function setPanel(open) {
  $("panel").classList.toggle("open", open);
  $("board-ui").classList.toggle("panel-open", open);
  layoutPanel();
}

function select(item) {
  if (selectedEl) selectedEl.classList.remove("selected");
  selected = item;
  selectedEl = item ? item._el : null;
  if (selectedEl) selectedEl.classList.add("selected");
  // While a frame is selected the selection bar is the one top row:
  // the standalone panel toggle steps back, the bar carries its own.
  $("board-ui").classList.toggle("selection-active", !!item);
  // The bar's arrival or departure moves the panel's top on a
  // phone (see layoutPanel's clearance).
  layoutPanel();
  document.querySelectorAll(".outline-item").forEach((b) => {
    b.classList.toggle("active", !!item && b.dataset.frameId === item.id);
  });
  if (!item) {
    $("selection-bar").hidden = true;
    history.replaceState(null, "", location.pathname + location.search);
    return;
  }
  $("selection-title").textContent = item.title;
  $("selection-bar").hidden = false;
  $("open-src").hidden = item.kind === "node";
  $("export-frame").hidden = item.kind === "node";
  history.replaceState(null, "", `${location.pathname}${location.search}#${item.id}`);
}

// The lines of a markdown frame's rendered card, with their
// kinds, for the PNG export (app/export.js draws them as text).
function cardLines(item) {
  const card = item._el ? item._el.querySelector(".md-card") : null;
  if (!card) return [{ text: item.title, kind: "h1" }];
  const lines = [];
  for (const node of card.querySelectorAll("h1, h2, h3, p, li")) {
    const tag = node.tagName.toLowerCase();
    const text = node.textContent.trim();
    if (text) lines.push({ text, kind: tag === "li" ? "li" : tag });
  }
  return lines.length ? lines : [{ text: card.textContent.trim(), kind: "p" }];
}

// Brief feedback on a bar or panel button: swap its label, then
// swap it back. The Copy button's pattern, shared.
function flashLabel(btn, text) {
  const label = btn.querySelector(".btn-label");
  if (!label) return;
  const old = label.textContent;
  label.textContent = text;
  setTimeout(() => { label.textContent = old; }, 1400);
}

/* ---------------- Boot ---------------- */

// The loud failure: a board that cannot load or does not validate
// gets a page that says what is wrong and what to run, instead of
// a blank or half built board.
function showFatal(err) {
  $("home").hidden = true;
  $("board-ui").hidden = true;
  $("open-view").hidden = true;
  $("fatal-message").textContent = err.message;
  $("fatal").hidden = false;
  document.title = "Something did not load - Canvas";
}

// The theme (app/theme.js) applies on every page, home included,
// and its one control lives in the board panel. The inline script
// in index.html has already set the attribute for first paint;
// this keeps the app and the control in step with it.
initTheme();

(boardSlug ? showBoard() : showHome()).catch(showFatal);
