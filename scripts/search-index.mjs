// Building a board's search index: the words inside its frames.
// Shared by the generator (scripts/index.mjs) and the check
// script, which recomputes the signature to catch a stale index.
// The index itself is a committed data file per board,
// boards/<slug>/search-index.json, and the canvas's Find searches
// it as well as frame titles and captions (see app/main.js).

// FNV-1a, enough to tell two versions of the sources apart.
export function hashText(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

const ENTITIES = [
  [/&nbsp;/g, " "],
  [/&amp;/g, "&"],
  [/&lt;/g, "<"],
  [/&gt;/g, ">"],
  [/&quot;/g, '"'],
  [/&#39;/g, "'"],
];

// The searchable words in one frame file, as plain text. HTML
// loses its tags (and its script and style blocks entirely);
// markdown loses its syntax marks. Capped per frame so the index
// stays a small file even on a board of long documents.
export function extractText(type, content) {
  let text = content;
  if (type === "html") {
    text = text
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " ");
  } else if (type === "markdown") {
    text = text
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_`#>]/g, " ")
      .replace(/\|/g, " ");
  }
  for (const [pattern, replacement] of ENTITIES) text = text.replace(pattern, replacement);
  return text.replace(/\s+/g, " ").trim().slice(0, 4000);
}

// readSrc(src) returns a frame file's text, or null when it
// cannot be read (the check script reports missing files itself).
export async function buildSearchIndex(scene, readSrc) {
  const frames = {};
  let sigInput = "";
  for (const section of scene.sections || []) {
    if (section.type !== "row") continue;
    for (const frame of section.frames || []) {
      if (frame.type !== "html" && frame.type !== "markdown") continue;
      if (!frame.src) continue;
      const content = await readSrc(frame.src);
      if (content == null) continue;
      sigInput += `${frame.id}\0${content}\0`;
      const text = extractText(frame.type, content);
      if (text) frames[frame.id] = text;
    }
  }
  return { version: 1, signature: hashText(sigInput), frames };
}

// Whether a scene has any frames worth indexing at all.
export function hasSearchableFrames(scene) {
  return (scene.sections || []).some(
    (s) => s.type === "row" && (s.frames || []).some((f) => f.type === "html" || f.type === "markdown")
  );
}
