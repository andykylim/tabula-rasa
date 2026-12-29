import { test } from "node:test";
import assert from "node:assert/strict";

// The camera binds document level gesture listeners; a stub is
// enough, the tests below never dispatch events.
globalThis.document = { addEventListener() {} };

const { Camera } = await import("../app/camera.js");

function makeCamera(w = 1000, h = 800) {
  const viewport = {
    clientWidth: w,
    clientHeight: h,
    addEventListener() {},
    setPointerCapture() {},
    classList: { add() {}, remove() {} },
    getBoundingClientRect: () => ({ left: 0, top: 0 }),
  };
  const world = { style: {} };
  return { cam: new Camera(viewport, world, () => {}), viewport };
}

const BOUNDS = { width: 2000, height: 1200 };

test("fitAll arms the following fit, and a resize refits to the new size", () => {
  const { cam, viewport } = makeCamera();
  cam.fitAll(BOUNDS);
  const before = { ...cam.view };
  viewport.clientWidth = 500;
  viewport.clientHeight = 400;
  assert.equal(cam.refitIfFollowing(), true);
  assert.notDeepEqual(cam.view, before);
  // The refit is exactly a fresh fit at the new size.
  const { cam: fresh } = makeCamera(500, 400);
  fresh.fitAll(BOUNDS);
  assert.deepEqual(cam.view, fresh.view);
});

test("a zoom of the reader's own clears the following fit", () => {
  const { cam, viewport } = makeCamera();
  cam.fitAll(BOUNDS);
  cam.zoomAt(100, 100, 1.5);
  viewport.clientWidth = 500;
  assert.equal(cam.refitIfFollowing(), false);
});

test("a setView from outside clears the following fit", () => {
  const { cam } = makeCamera();
  cam.fitAll(BOUNDS);
  cam.setView({ x: 10, y: 10, k: 1 });
  assert.equal(cam.refitIfFollowing(), false);
});

test("fitItem refits the same item after a resize", () => {
  const { cam, viewport } = makeCamera();
  const item = { x: 300, y: 200, width: 400, height: 300 };
  cam.fitItem(item);
  viewport.clientWidth = 1400;
  viewport.clientHeight = 900;
  assert.equal(cam.refitIfFollowing(), true);
  const { cam: fresh } = makeCamera(1400, 900);
  fresh.fitItem(item);
  assert.deepEqual(cam.view, fresh.view);
});

test("no fit armed, no refit", () => {
  const { cam } = makeCamera();
  assert.equal(cam.refitIfFollowing(), false);
});
