// Generates screenshot previews for every HTML frame, using a local
// headless Chromium binary. No npm dependencies: it looks for a Chrome
// or Chromium binary in common places, including the Playwright cache.
// Output: boards/<slug>/frames/<frame>.preview.png plus a
// boards/<slug>/previews.json map the engine reads.
// Run: npm run thumbs
import { readFile, writeFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath, pathToFileURL } from "node:url";
import { PRESETS } from "../app/layout.js";

const run = promisify(execFile);
const root = fileURLToPath(new URL("..", import.meta.url));

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const cache = join(homedir(), ".cache", "ms-playwright");
  if (existsSync(cache)) {
    for (const dir of require_sort(cache)) {
      for (const sub of ["chrome-headless-shell-linux64/chrome-headless-shell", "chrome-linux/chrome"]) {
        candidates.push(join(cache, dir, sub));
      }
    }
  }
  return candidates.find((c) => existsSync(c));
}
function require_sort(dir) {
  try {
    return readdirSyncSorted(dir);
  } catch {
    return [];
  }
}
import { readdirSync } from "node:fs";
function readdirSyncSorted(dir) {
  return readdirSync(dir).sort().reverse();
}

const chrome = findChrome();
if (!chrome) {
  console.error("No headless Chrome or Chromium binary found. Set CHROME_BIN to one.");
  console.error("The canvas still works: HTML frames fall back to a scaled live preview.");
  process.exit(1);
}
console.log(`Using ${chrome}`);

// Sizes come from app/layout.js, the single source of truth.
const PRESET_SIZE = Object.fromEntries(
  Object.entries(PRESETS).map(([name, p]) => [name, [p.width, p.height]])
);

const boards = JSON.parse(await readFile(join(root, "boards.json"), "utf8"));
for (const entry of boards.boards) {
  const dir = join(root, "boards", entry.slug);
  const scene = JSON.parse(await readFile(join(dir, "scene.json"), "utf8"));
  const previews = {};
  for (const section of scene.sections) {
    if (section.type !== "row") continue;
    for (const frame of section.frames || []) {
      if (frame.type !== "html") continue;
      const src = join(dir, frame.src);
      const out = src.replace(/\.html$/, ".preview.png");
      const [w, h] = PRESET_SIZE[frame.preset] || [800, 600];
      await run(chrome, [
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        "--hide-scrollbars",
        `--window-size=${w},${h}`,
        `--screenshot=${out}`,
        pathToFileURL(src).href,
      ]);
      previews[frame.id] = frame.src.replace(/\.html$/, ".preview.png");
      console.log(`preview ${entry.slug}/${frame.id}`);
    }
  }
  await writeFile(join(dir, "previews.json"), JSON.stringify(previews, null, 2) + "\n");
}
console.log("Thumbnails done.");
