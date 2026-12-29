import { test } from "node:test";
import assert from "node:assert/strict";
import { panelRect } from "../app/openview.js";

// The side panel sits inside the visible rectangle of the page
// with a 12px margin (the inset its own toggle uses), at the
// stylesheet's width unless the visible band is narrower than
// the panel plus its margins. On a phone with a top bar
// showing, a 58px clearance starts the panel below the bar:
// the bar's 12px offset and 44px height plus a gap, in place of
// the stylesheet rule that put the panel at 76px plus the top
// safe area inset in layout coordinates.

test("desktop: a margin from the layout edges, the stylesheet width", () => {
  const r = panelRect({ vis: { left: 0, top: 0, width: 1440, height: 900 }, width: 268 });
  assert.deepEqual(r, { left: 12, top: 12, width: 268, height: 876 });
});

test("phone at full height: the panel fills the screen between margins", () => {
  const r = panelRect({ vis: { left: 0, top: 0, width: 390, height: 844 }, width: 280 });
  assert.deepEqual(r, { left: 12, top: 12, width: 280, height: 820 });
});

test("in app browser: the panel sits inside the visible band", () => {
  // Layout 390x844, visible band 390x700 starting at y 98.
  const r = panelRect({ vis: { left: 0, top: 98, width: 390, height: 700 }, width: 280 });
  assert.deepEqual(r, { left: 12, top: 110, width: 280, height: 676 });
  assert.ok(r.top >= 98 && r.top + r.height <= 798, "panel inside the band");
});

test("with a top bar showing: the clearance drops the panel below the bar", () => {
  const r = panelRect({ vis: { left: 0, top: 98, width: 390, height: 700 }, width: 280, barClearance: 58 });
  assert.deepEqual(r, { left: 12, top: 168, width: 280, height: 618 });
  assert.ok(r.top + r.height <= 798, "panel still inside the band");
});

test("a band narrower than the panel caps the width", () => {
  const r = panelRect({ vis: { left: 0, top: 0, width: 300, height: 700 }, width: 280 });
  assert.equal(r.width, 276);
  assert.equal(r.left + r.width, 288);
});

test("a degenerate visible area still yields a usable box", () => {
  const r = panelRect({ vis: { left: 0, top: 0, width: 100, height: 100 }, width: 268 });
  assert.equal(r.width, 160);
  assert.equal(r.height, 200);
});
