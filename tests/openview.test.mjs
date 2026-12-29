import { test } from "node:test";
import assert from "node:assert/strict";
import { visibleRect, readSafeInsets, clampPan } from "../app/openview.js";

// The Open view must fill the part of the screen the reader can
// actually see. In an in app browser that is less than the layout
// viewport: browser chrome and the host app's bars inset it, and
// visualViewport reports the visible band. visibleRect turns
// those reports into the rectangle the view is positioned over.
const NO_INSETS = { top: 0, right: 0, bottom: 0, left: 0 };

test("desktop: visual viewport equals the layout, full rectangle", () => {
  const r = visibleRect({
    vv: { width: 1440, height: 900, offsetLeft: 0, offsetTop: 0 },
    insets: NO_INSETS,
    layout: { width: 1440, height: 900 },
  });
  assert.deepEqual(r, { left: 0, top: 0, width: 1440, height: 900 });
});

test("in app browser: a shorter visual viewport wins over the layout height", () => {
  const r = visibleRect({
    vv: { width: 390, height: 700, offsetLeft: 0, offsetTop: 0 },
    insets: NO_INSETS,
    layout: { width: 390, height: 844 },
  });
  assert.deepEqual(r, { left: 0, top: 0, width: 390, height: 700 });
});

test("safe area insets shrink a full size visual viewport to the visible band", () => {
  const r = visibleRect({
    vv: { width: 390, height: 844, offsetLeft: 0, offsetTop: 0 },
    insets: { top: 107, right: 0, bottom: 92, left: 0 },
    layout: { width: 390, height: 844 },
  });
  assert.deepEqual(r, { left: 0, top: 107, width: 390, height: 645 });
});

test("an offset visual viewport band is used where it sits", () => {
  const r = visibleRect({
    vv: { width: 390, height: 645, offsetLeft: 0, offsetTop: 98 },
    insets: NO_INSETS,
    layout: { width: 390, height: 844 },
  });
  assert.deepEqual(r, { left: 0, top: 98, width: 390, height: 645 });
});

test("no visual viewport: the insets still shrink the layout", () => {
  const r = visibleRect({
    vv: null,
    insets: { top: 107, right: 0, bottom: 92, left: 0 },
    layout: { width: 390, height: 844 },
  });
  assert.deepEqual(r, { left: 0, top: 107, width: 390, height: 645 });
});

test("a degenerate intersection falls back to the visual viewport alone", () => {
  const r = visibleRect({
    vv: { width: 390, height: 700, offsetLeft: 0, offsetTop: 0 },
    insets: { top: 600, right: 0, bottom: 100, left: 0 },
    layout: { width: 390, height: 844 },
  });
  assert.deepEqual(r, { left: 0, top: 0, width: 390, height: 700 });
});

test("no visual viewport and no insets: the full layout", () => {
  const r = visibleRect({ vv: null, insets: NO_INSETS, layout: { width: 1280, height: 800 } });
  assert.deepEqual(r, { left: 0, top: 0, width: 1280, height: 800 });
});

// The safe area probe is shared: Present mode reads the same
// insets through the same export. It needs a DOM, so only its
// existence is pinned here; the numbers it feeds are covered
// through visibleRect above.
test("readSafeInsets is exported for the other readers", () => {
  assert.equal(typeof readSafeInsets, "function");
});

// The zoomed frame can be dragged, but never so far that the
// space it sits in is left empty: half the overflow each way,
// plus a small flat margin when the box is smaller than the
// space.
test("clampPan: a box that fills its space exactly gets only the flat margin", () => {
  const p = clampPan({ boxW: 300, boxH: 500, spaceW: 300, spaceH: 500, x: 90, y: -90 });
  assert.deepEqual(p, { x: 24, y: -24 });
});

test("clampPan: a box twice its space can be dragged half the overflow plus the margin", () => {
  const p = clampPan({ boxW: 600, boxH: 1000, spaceW: 300, spaceH: 500, x: 500, y: -999 });
  assert.deepEqual(p, { x: 174, y: -274 });
});

test("clampPan: a pan inside the range passes through untouched", () => {
  const p = clampPan({ boxW: 600, boxH: 1000, spaceW: 300, spaceH: 500, x: 40, y: -60 });
  assert.deepEqual(p, { x: 40, y: -60 });
});
