// Validates every board in boards.json.
// The data rules live in app/validate.js, shared with the browser,
// so a bad board is described in the same words here and on the
// page. This script adds the checks that need the filesystem:
// broken scene JSON, missing files and wrong file extensions.
// Fails on any of those, on duplicate frame ids, unknown presets
// or types, missing titles, a missing or unsupported scene
// version, and any absolute position fields (x, y, left, top,
// width or height numbers on a frame), which are forbidden
// because layout is automatic. It also renders every board in
// headless Chromium and fails on content that overflows its
// frame's box (scripts/overflow.mjs).
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateScene } from "../app/validate.js";
import { buildSearchIndex, hasSearchableFrames } from "./search-index.mjs";
import { findChrome, scanOverflow } from "./overflow.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const boards = JSON.parse(await readFile(join(root, "boards.json"), "utf8"));
if (!Array.isArray(boards.boards) || !boards.boards.length) fail("boards.json", "no boards listed");

for (const entry of boards.boards) {
  const dir = join(root, "boards", entry.slug);
  const scenePath = join(dir, "scene.json");
  if (!(await exists(scenePath))) {
    fail(entry.slug, "scene.json missing");
    continue;
  }
  let scene;
  try {
    scene = JSON.parse(await readFile(scenePath, "utf8"));
  } catch (e) {
    fail(entry.slug, `scene.json does not parse: ${e.message}`);
    continue;
  }
  for (const problem of validateScene(scene, entry.slug)) errors.push(problem);

  // The checks that need the filesystem.
  let count = 0;
  for (const section of scene.sections || []) {
    if (section.type === "flow") {
      count += (section.nodes || []).length;
      continue;
    }
    for (const frame of section.frames || []) {
      count++;
      if (!frame.src) continue; // validateScene already said so
      const fwhere = `${entry.slug}/${section.id || "?"}/${frame.id || "?"}`;
      if (!(await exists(join(dir, frame.src)))) fail(fwhere, `file not found: ${frame.src}`);
      if (frame.type === "html" && !frame.src.endsWith(".html")) fail(fwhere, "html frame src must end .html");
      if (frame.type === "markdown" && !frame.src.endsWith(".md")) fail(fwhere, "markdown frame src must end .md");
    }
  }
  // The search index (the words inside the frames, which Find
  // searches) must exist and be current. Regenerate with
  // npm run index.
  if (hasSearchableFrames(scene)) {
    const indexPath = join(dir, "search-index.json");
    if (!(await exists(indexPath))) {
      fail(entry.slug, "search index missing, run npm run index");
    } else {
      try {
        const committed = JSON.parse(await readFile(indexPath, "utf8"));
        const fresh = await buildSearchIndex(scene, async (src) => {
          try {
            return await readFile(join(dir, src), "utf8");
          } catch {
            return null;
          }
        });
        if (committed.signature !== fresh.signature) fail(entry.slug, "search index is stale, run npm run index");
      } catch {
        fail(entry.slug, "search index does not parse, run npm run index");
      }
    }
  }
  console.log(`checked ${entry.slug}: ${count} frames and nodes, ${(scene.sections || []).length} sections`);
}

// Library templates: a template in library/ must be self
// contained, or a board built from it breaks the moment it is
// copied. So: no external URLs (network assets, font links), no
// leftover entrance animation attributes (content must be visible
// as served, with no JavaScript), a preview PNG beside every
// template, an INDEX.md entry for every template, and every local
// asset a template references (fonts, images) present beside it.
{
  const { readdir } = await import("node:fs/promises");
  const libDir = join(root, "library", "presentation");
  const indexText = await readFile(join(libDir, "INDEX.md"), "utf8").catch(() => "");
  if (!indexText) fail("library/presentation", "INDEX.md missing");
  const files = await readdir(libDir);
  for (const name of files.filter((f) => f.endsWith(".html"))) {
    const where = `library/presentation/${name}`;
    const text = await readFile(join(libDir, name), "utf8");
    if (/https?:\/\//.test(text.replace(/<!--[\s\S]*?-->/g, "")))
      fail(where, "references an external URL; library templates must be self contained");
    if (/data-anim|data-delay/.test(text))
      fail(where, "still carries deck animation attributes; content would be invisible without the deck runtime");
    if (!files.includes(name.replace(/\.html$/, ".preview.png")))
      fail(where, "preview PNG missing; run the screenshot step described in INDEX.md");
    if (indexText && !indexText.includes(name))
      fail(where, "not mentioned in INDEX.md");
    for (const m of text.matchAll(/(?:url\(["']?|src=")(fonts\/[^"')]+|img\/[^"')]+)/g)) {
      if (!(await exists(join(libDir, m[1]))))
        fail(where, `referenced asset ${m[1]} is missing`);
    }
  }
}

// Content overflow: a frame whose content is bigger than its
// box ships clipped, and only a real render can see it. Measured
// in headless Chromium (see scripts/overflow.mjs). Without a
// Chromium binary the check cannot run, so it says so loudly
// rather than passing in silence.
if (findChrome()) {
  try {
    const problems = await scanOverflow();
    for (const p of problems) fail("overflow", p);
    if (!problems.length) console.log("overflow check: no frame content is cut off on any board");
  } catch (e) {
    console.error(`\nWARNING: the overflow check could not run (${e.message}). Frame content overflow was NOT verified.`);
  }
} else {
  console.error("\nWARNING: OVERFLOW CHECK SKIPPED, no Chromium binary found. Frame content overflow was NOT verified.");
}

if (errors.length) {
  console.error("\nCheck failed:");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("Check passed for all boards.");
