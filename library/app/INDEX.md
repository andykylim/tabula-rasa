# App slice: index

Status: **experimental**. One source, vetted by building with it
(see the verdict at the end). Treat every screen here as a
starting point to check, not a settled standard.

Source and licence: `SOURCES.md` in this folder. Token backbone:
`library/shared/tokens.css`; this slice's own tokens are in
`tokens.css` here, mapped onto the backbone below.

The judgement protocol in `library/shared/README.md` governs
this slice: these screens are a floor, not a ceiling. Judge a
freehand sketch against the best matching screen here on fit,
density and finish before assembling; if the sketch genuinely
wins, build it, mark the frame custom, and note in one line
what it beat and why. If you cannot say concretely why it is
better, use the screen.

## The screens

All four are `phone` preset (390 x 844), light theme, self
contained, converted from the Stride running app in
ummydev/ui-templates (MIT).

| File | Pattern | Use when |
| --- | --- | --- |
| `screens/today.html` | Home or feed with a progress ring hero | The app opens onto "what is next for me", and one number or one booked thing carries the screen |
| `screens/start-run.html` | One decision, then act | A screen exists to set one thing (a goal, a booking, a filter) and start: option cards, one stepper, one oversized primary action in thumb reach |
| `screens/summary.html` | Result with evidence | Something just finished and the screen must prove it: headline result, a visual (map, photo, chart), one achievement line, a metric grid, a breakdown list, save and share |
| `screens/history.html` | Period chart plus record list | The user reviews their own past activity: period switch, one chart card, then dated rows with the key figure right aligned |

## The Stride system, in brief

The source's design rules, distilled from its DESIGN.md:

- One accent does the action (Stride: orange `#C83A08`), a
  second accent marks a second metric only (teal `#0F9C8C`), a
  third marks achievements only (yellow `#C99400`). Never more
  than two accents on one screen.
- Display type is a condensed face at 700 (Stride: Barlow
  Condensed), used for numbers and headings, up to 72 px, tabular
  figures for anything that counts. Body is the matching regular
  face at 500 to 600, 16 px for body, 13 px for metadata.
- The key number is the largest element on its screen.
- Cards at 16 px radius, primary buttons pill or 16 px radius,
  touch targets at least 48 px, screen padding 20 px, tab bar
  64 px plus the home indicator zone.
- Small text never sits on the accent colour.

## MUST and NEVER

- MUST keep the source's content model intact inside a screen:
  its numbers agree with each other (totals, subtotals, dates).
  When re-skinning a screen for a board's subject, change every
  figure together, as one model, the way the app kit demands.
- MUST keep one primary action per screen, in the bottom half,
  at least 48 px tall.
- MUST convert before use on a real board if the screen is not
  already in `screens/`: no CDN scripts, no external stylesheets,
  no network fonts, light theme only.
- NEVER ship the upstream dark theme. Canvas is light only, and
  Stride's light tokens are the ones converted here.
- NEVER mix Stride parts with another system's parts on one
  screen. If a board needs a pattern Stride does not have, take
  the whole screen from the app kit's recipes instead.
- NEVER invent a token name that is not in `tokens.css` here or
  in the shared backbone. Mark mistakes `/* check-token */`.

## Backbone mapping

| Stride token | Backbone equivalent |
| --- | --- |
| Screen padding 20 px | `--size-4` (1.25 rem) |
| Card padding 16 to 20 px | `--size-3` to `--size-4` |
| Section gap 16 px, group gap 24 px | `--size-3`, `--size-5` |
| Display 72, 34, 24, 19 px | `--font-size-8` down to `--font-size-3`, condensed face |
| Body 16 px, metadata 13 px | `--font-size-2`, between `--font-size-0` and `--font-size-1` |
| Radius 16 px (cards, buttons) | Between `--radius-4` and `--radius-5`; keep 16, it is the system's own step |
| Accent `#C83A08` on `#F6F6F4` | An accent scale used by step job: solid from the 9 to 10 position, text never from the accent |

## Vetting verdict (29 Dec 2026)

Built with it for real: the Punto proof board
(`boards/punto-proof`) rebuilds Punto's Home screen using only
`screens/today.html`. Findings:

- The design system is genuine. Named tokens, one accent with a
  stated job, type roles, and a content model whose numbers agree
  across all eight source screens. Re-skinning Today to a
  different sport took layout decisions off the table entirely;
  what was left was content mapping.
- The conversion cost is real and one off per screen. Upstream
  screens depend on a CDN Tailwind build, an external token file
  and web fonts, and default to dark. Each screen needed a hand
  translation to plain CSS. Four screens are converted; four are
  not.
- The catalogue is thin and the project is young: six HTML
  templates, one star, created Nov 2026, no external track
  record. There is no settings, paywall, onboarding or empty
  state pattern in the phone set.
- Keep or drop: keep, marked experimental. It is the only agent
  native, fillable app screen set the research found, and the
  proof build holds up. Do not let a board depend on an
  unconverted screen, and re-check the upstream repo before the
  next adoption round.
