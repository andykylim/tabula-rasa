// Scene validation, shared by the check script (scripts/check.mjs)
// and the browser (app/main.js), so a bad board is described in the
// same plain words in both places: the agent reads them in the
// terminal, the person reads them on the page. Pure data checks
// only. Whether the files a scene names exist is the check
// script's job; the browser finds out when it loads them.
import { PRESETS } from "./layout.js";

// The scene format version this canvas reads. scene.json carries
// it as "version", so if the format ever changes, old boards can
// be told apart from new ones instead of failing mysteriously.
export const SCENE_VERSION = 1;

const PRESET_NAMES = new Set(Object.keys(PRESETS));
const TYPES = new Set(["html", "image", "markdown"]);
const FORBIDDEN = ["x", "y", "left", "top", "width", "height", "position"];

// Returns a list of problems, empty when the scene is sound. Each
// problem names where it is: board, then section, then frame.
export function validateScene(scene, slug) {
  const errors = [];
  const fail = (where, msg) => errors.push(`${where}: ${msg}`);

  if (!scene || typeof scene !== "object") {
    fail(slug, "scene.json is not an object");
    return errors;
  }
  if (scene.version === undefined) {
    fail(slug, `scene version missing, add "version": ${SCENE_VERSION}`);
  } else if (scene.version !== SCENE_VERSION) {
    fail(slug, `scene version ${scene.version} is not supported, this canvas reads version ${SCENE_VERSION}`);
  }
  if (scene.slug !== slug) fail(slug, "scene slug does not match folder");
  if (!scene.title) fail(slug, "scene title missing");
  if (!Array.isArray(scene.sections) || !scene.sections.length) fail(slug, "no sections");

  const ids = new Set();
  const sectionIds = new Set();
  for (const section of scene.sections || []) {
    const where = `${slug}/${section.id || "?"}`;
    if (!section.id || sectionIds.has(section.id)) fail(where, "section id missing or duplicated");
    sectionIds.add(section.id);
    if (!section.title) fail(where, "section title missing");
    if (section.type !== "row" && section.type !== "flow") fail(where, `unknown section type ${section.type}`);

    if (section.type === "flow") {
      const nodeIds = new Set();
      for (const node of section.nodes || []) {
        if (!node.id || nodeIds.has(node.id)) fail(where, "flow node id missing or duplicated");
        nodeIds.add(node.id);
        if (ids.has(node.id)) fail(where, `id ${node.id} used twice on the board`);
        ids.add(node.id);
        if (!node.title) fail(where, `flow node ${node.id} has no title`);
        for (const key of FORBIDDEN) if (key in node) fail(where, `flow node ${node.id} has forbidden field ${key}`);
      }
      for (const link of section.links || []) {
        if (!nodeIds.has(link.from) || !nodeIds.has(link.to)) {
          fail(where, `flow link ${link.from} to ${link.to} points at a missing node`);
        }
      }
      continue;
    }

    for (const frame of section.frames || []) {
      const fwhere = `${where}/${frame.id || "?"}`;
      if (!frame.id || ids.has(frame.id)) fail(fwhere, "frame id missing or duplicated");
      ids.add(frame.id);
      if (!frame.title) fail(fwhere, "title missing");
      if (!PRESET_NAMES.has(frame.preset)) fail(fwhere, `unknown preset ${frame.preset}`);
      if (!TYPES.has(frame.type)) fail(fwhere, `unknown type ${frame.type}`);
      for (const key of FORBIDDEN) if (key in frame) fail(fwhere, `forbidden field ${key}, layout is automatic`);
      if (frame.row !== undefined && (!Number.isInteger(frame.row) || frame.row < 1)) fail(fwhere, "row must be a positive integer");
      if (frame.order !== undefined && !Number.isInteger(frame.order)) fail(fwhere, "order must be an integer");
      if (!frame.src) fail(fwhere, "src missing");
    }
  }
  return errors;
}
