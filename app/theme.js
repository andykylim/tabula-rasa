// Theme: the Canvas chrome in light or dark. Only the app around
// the boards changes: the backdrop, the bars, the panel and the
// home page. Frame contents are self contained documents and
// render exactly as authored in both themes, so nothing here ever
// reaches inside a frame.
//
// The choice is stored per device in localStorage. Until a person
// chooses, the system preference decides; once they choose, their
// choice wins on every later visit. index.html carries a small
// inline copy of resolveTheme that sets the data attribute before
// first paint, so the page never flashes the wrong theme; this
// module owns the same rule for the app itself and the control.

export const THEME_KEY = "canvas:theme";
export const THEMES = ["light", "dark"];

// The one decision, kept pure so it can be tested: a stored choice
// of "light" or "dark" always wins; anything else (nothing stored
// yet, or a value this version does not know) falls back to the
// system preference.
export function resolveTheme(stored, prefersDark) {
  if (stored === "light" || stored === "dark") return stored;
  return prefersDark ? "dark" : "light";
}

function storedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function systemPrefersDark() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export function currentTheme() {
  return resolveTheme(storedTheme(), systemPrefersDark());
}

// Applies a theme to the page and tells the rest of the app (the
// minimap redraws itself in the new palette) that it changed.
export function applyTheme(name) {
  document.documentElement.dataset.theme = name;
  window.dispatchEvent(new CustomEvent("canvas:themechange", { detail: { theme: name } }));
}

// A person's explicit choice: stored first, then applied, so it
// survives reloads and beats the system preference from now on.
export function chooseTheme(name) {
  if (!THEMES.includes(name)) return;
  try {
    localStorage.setItem(THEME_KEY, name);
  } catch { /* private mode: the choice still applies to this page */ }
  applyTheme(name);
  syncControls(name);
}

function syncControls(name) {
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === name));
  });
}

// Boot: apply the current theme (the inline script in index.html
// has normally set the attribute already; this keeps the two in
// step) and wire every Light / Dark control on the page.
export function initTheme() {
  const name = currentTheme();
  document.documentElement.dataset.theme = name;
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => chooseTheme(btn.dataset.themeChoice));
  });
  syncControls(name);
}
