# Sources: app slice

Everything in this folder derives from one upstream project.

## ummydev/ui-templates (the Stride running app)

- Repo: https://github.com/ummydev/ui-templates
- Licence: MIT (LICENSE at the repo root).
- What was taken: the `apps/running` template, whose design
  system is named Stride: four of its eight screens
  (`01-today.html`, `02-start-run.html`, `04-summary.html`,
  `05-history.html`), its `tokens.css` and the values published
  in its `DESIGN.md`. Fetched 29 Dec 2026.
- The upstream screens are not self contained: each links an
  external `tokens.css`, loads Tailwind from a CDN browser build,
  imports Google Fonts, and defaults to a dark theme. The files
  in `screens/` here are conversions, not copies: utility classes
  translated to plain CSS, tokens inlined per screen, light theme
  only, fonts local. `tokens.css` here is the same conversion
  applied to the token file itself. The Stride design rules are
  summarised in this slice's INDEX.md rather than reproduced.
- The screens not taken: `03-running.html` (a live activity
  screen, motion first, poor fit for a static board),
  `06-run-detail.html`, `07-plan.html`, `08-profile.html`
  (convert on demand if a board needs the pattern).

## Barlow and Barlow Condensed (the Stride typefaces)

- Files: `fonts/barlow-500.woff2`, `barlow-600.woff2`,
  `barlow-700.woff2`, `barlow-condensed-700.woff2` (latin subsets).
- Barlow is designed by Jeremy Tribby and published under the
  SIL Open Font License 1.1. Files fetched from Google Fonts,
  29 Dec 2026.
- Upstream Stride loads these faces from the Google Fonts CDN.
  They are vendored here because Canvas frames never load network
  assets.
