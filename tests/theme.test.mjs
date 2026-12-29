import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveTheme, THEMES } from "../app/theme.js";

// The theme rule (app/theme.js): a stored choice of "light" or
// "dark" always wins; until a person chooses, the system
// preference decides. The inline script in index.html mirrors
// this for first paint, so these cases pin both.

test("a stored dark choice wins over a light system", () => {
  assert.equal(resolveTheme("dark", false), "dark");
});

test("a stored light choice wins over a dark system", () => {
  assert.equal(resolveTheme("light", true), "light");
});

test("no stored choice follows the system, dark", () => {
  assert.equal(resolveTheme(null, true), "dark");
});

test("no stored choice follows the system, light", () => {
  assert.equal(resolveTheme(null, false), "light");
});

test("an undefined stored value behaves like no choice", () => {
  assert.equal(resolveTheme(undefined, true), "dark");
  assert.equal(resolveTheme(undefined, false), "light");
});

test("an unknown stored value falls back to the system", () => {
  assert.equal(resolveTheme("blue", true), "dark");
  assert.equal(resolveTheme("blue", false), "light");
  assert.equal(resolveTheme("", true), "dark");
});

test("the result is always one of the known themes", () => {
  for (const stored of ["light", "dark", null, undefined, "sepia"]) {
    for (const prefersDark of [true, false]) {
      assert.ok(THEMES.includes(resolveTheme(stored, prefersDark)));
    }
  }
});
