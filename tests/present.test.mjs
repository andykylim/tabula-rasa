import { test } from "node:test";
import assert from "node:assert/strict";
import { presentFitRect, presentLocalPoint } from "../app/present.js";

// Present mode fits each frame into the visible rectangle of the
// page, holding back two zones for its own chrome: the top corner
// pills (their inset, height and a clear gap) and the bottom bar
// (its height and the margins around it). These are the numbers
// for a 52px bar and a 36px pill: top zone 12 + 36 + 14 = 62,
// bottom zone 52 + 16 + 16 = 84.
const BAR_H = 52;
const PILL_H = 36;

test("desktop: the full visible area, less the pill row and the bar zone", () => {
  const r = presentFitRect({
    vis: { left: 0, top: 0, width: 1440, height: 900 },
    layoutW: 1440, rotated: false, barH: BAR_H, pillH: PILL_H,
  });
  assert.deepEqual(r, { x: 20, y: 62, w: 1400, h: 754 });
});

test("in app browser: the fit follows the visible band, not the layout height", () => {
  // Layout 390x844, visible band 390x645 starting at y 107 (the
  // safe area case from the openview tests). The bar sits at the
  // bottom of the band: its top edge is at 107 + 645 - 16 - 52.
  const r = presentFitRect({
    vis: { left: 0, top: 107, width: 390, height: 645 },
    layoutW: 390, rotated: false, barH: BAR_H, pillH: PILL_H,
  });
  assert.deepEqual(r, { x: 20, y: 169, w: 350, h: 499 });
  assert.ok(r.y + r.h <= 684, "frame bottom stays clear of the bar");
  assert.ok(r.y >= 107 + 62, "frame top stays clear of the pills");
});

test("an offset visible band is fitted where it sits", () => {
  const r = presentFitRect({
    vis: { left: 0, top: 98, width: 390, height: 645 },
    layoutW: 390, rotated: false, barH: BAR_H, pillH: PILL_H,
  });
  assert.deepEqual(r, { x: 20, y: 160, w: 350, h: 499 });
});

test("rotated: the zones come off the turned view's x axis", () => {
  // Turned phone, full layout: local x runs down the screen, so
  // the pills' zone leads and the bar's zone trails on x, and the
  // layout width runs along local y.
  const r = presentFitRect({
    vis: { left: 0, top: 0, width: 390, height: 844 },
    layoutW: 390, rotated: true, barH: BAR_H, pillH: PILL_H,
  });
  assert.deepEqual(r, { x: 62, y: 20, w: 698, h: 350 });
});

test("rotated in an in app browser band", () => {
  const r = presentFitRect({
    vis: { left: 0, top: 107, width: 390, height: 645 },
    layoutW: 390, rotated: true, barH: BAR_H, pillH: PILL_H,
  });
  assert.deepEqual(r, { x: 169, y: 20, w: 499, h: 350 });
});

test("a degenerate visible area still yields a usable rect", () => {
  const r = presentFitRect({
    vis: { left: 0, top: 0, width: 100, height: 100 },
    layoutW: 100, rotated: false, barH: BAR_H, pillH: PILL_H,
  });
  assert.equal(r.w, 80);
  assert.equal(r.h, 80);
});

// Pinch points are converted into the viewport's local
// coordinates before the camera sees them. Unturned that is the
// offset within the screen box; turned, the local axes run down
// the screen and in from its right edge.
test("presentLocalPoint: unturned is the offset within the box", () => {
  const p = presentLocalPoint({ x: 110, y: 220, rect: { left: 10, top: 20 }, rotated: false, layoutW: 390 });
  assert.deepEqual(p, { x: 100, y: 200 });
});

test("presentLocalPoint: turned swaps the axes and mirrors y", () => {
  const p = presentLocalPoint({ x: 90, y: 300, rect: { left: 0, top: 0 }, rotated: true, layoutW: 390 });
  assert.deepEqual(p, { x: 300, y: 300 });
});

test("presentLocalPoint: turned honours a screen box offset", () => {
  const p = presentLocalPoint({ x: 95, y: 307, rect: { left: 5, top: 7 }, rotated: true, layoutW: 390 });
  assert.deepEqual(p, { x: 300, y: 300 });
});
