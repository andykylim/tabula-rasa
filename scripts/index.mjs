// Regenerates every board's search index,
// boards/<slug>/search-index.json: the words inside the board's
// HTML and markdown frames, which the canvas's Find searches as
// well as titles and captions. Run it after changing frame files,
// alongside npm run thumbs: npm run index. The check script fails
// on a missing or stale index, so npm test tells you when this
// has been forgotten.
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSearchIndex } from "./search-index.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const boards = JSON.parse(await readFile(join(root, "boards.json"), "utf8"));

for (const entry of boards.boards) {
  const dir = join(root, "boards", entry.slug);
  const scene = JSON.parse(await readFile(join(dir, "scene.json"), "utf8"));
  const index = await buildSearchIndex(scene, async (src) => {
    try {
      return await readFile(join(dir, src), "utf8");
    } catch {
      return null;
    }
  });
  await writeFile(join(dir, "search-index.json"), JSON.stringify(index, null, 2) + "\n");
  console.log(`indexed ${entry.slug}: ${Object.keys(index.frames).length} frames`);
}
console.log("Search indexes done.");
