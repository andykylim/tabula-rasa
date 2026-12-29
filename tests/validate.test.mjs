// Tests for app/validate.js, the scene validator the check script
// and the browser share. Run with npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateScene, SCENE_VERSION } from "../app/validate.js";

function validScene() {
  return {
    version: SCENE_VERSION,
    slug: "test-board",
    title: "Test board",
    sections: [
      {
        id: "concept", title: "Concept", type: "row",
        frames: [
          { id: "pitch", title: "The pitch", preset: "card", type: "markdown", src: "frames/pitch.md" },
        ],
      },
      {
        id: "flow", title: "How it works", type: "flow",
        nodes: [
          { id: "start", title: "Start" },
          { id: "end", title: "End" },
        ],
        links: [{ from: "start", to: "end" }],
      },
    ],
  };
}

test("a sound scene passes", () => {
  assert.deepEqual(validateScene(validScene(), "test-board"), []);
});

test("a missing version is named", () => {
  const scene = validScene();
  delete scene.version;
  const errors = validateScene(scene, "test-board");
  assert.equal(errors.length, 1);
  assert.match(errors[0], /version missing/);
});

test("an unsupported version is named", () => {
  const scene = validScene();
  scene.version = 99;
  const errors = validateScene(scene, "test-board");
  assert.equal(errors.length, 1);
  assert.match(errors[0], /version 99 is not supported/);
});

test("an unknown preset is named with its frame", () => {
  const scene = validScene();
  scene.sections[0].frames[0].preset = "huge";
  const errors = validateScene(scene, "test-board");
  assert.deepEqual(errors, ["test-board/concept/pitch: unknown preset huge"]);
});

test("a duplicate frame id is caught", () => {
  const scene = validScene();
  scene.sections[0].frames.push({ id: "pitch", title: "Again", preset: "card", type: "markdown", src: "frames/a.md" });
  const errors = validateScene(scene, "test-board");
  assert.ok(errors.some((e) => e.includes("frame id missing or duplicated")));
});

test("a forbidden position field is caught", () => {
  const scene = validScene();
  scene.sections[0].frames[0].x = 40;
  const errors = validateScene(scene, "test-board");
  assert.ok(errors.some((e) => e.includes("forbidden field x")));
});

test("a flow link to a missing node is caught", () => {
  const scene = validScene();
  scene.sections[1].links.push({ from: "start", to: "nowhere" });
  const errors = validateScene(scene, "test-board");
  assert.ok(errors.some((e) => e.includes("points at a missing node")));
});

test("a slug mismatch is caught", () => {
  const errors = validateScene(validScene(), "other-board");
  assert.ok(errors.some((e) => e.includes("slug does not match")));
});
