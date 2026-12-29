# Sources and provenance: presentation library

Everything in this folder comes from one upstream project, vendored
under its licence. This file is the record of what was taken, when,
and what was changed in conversion. If a template misbehaves, check
here before assuming the fault is upstream.

## Upstream

- Project: beautiful-html-templates, by Zara Zhang.
- Repository: https://github.com/zarazhangrui/beautiful-html-templates
- Licence: MIT. The licence text is in `LICENSE` in this folder.
  Copyright (c) 2026 Zara Zhang.
- Fetched: 29 December 2026, as a tarball of the default branch
  (`main`). The GitHub API was rate limited from this network at
  fetch time, so no commit SHA was recorded; the fetch date stands
  in its place. If the library is ever refreshed, record the SHA
  then.
- Background: `docs/external-templates-research.md` in this repo
  explains why this project was chosen over the alternatives.

## What was vendored

Twelve templates, from two of the upstream design systems.

From **Signal** (upstream `templates/signal/`), eleven templates.
Signal is one coherent system: warm cream paper and deep navy,
antique gold as the only accent, Source Serif 4 for display, DM Sans
for body, IBM Plex Mono for labels. The eleven:

| Library file | Upstream slide |
| --- | --- |
| `title-cover.html` | slide--cover |
| `statement.html` | slide--statement |
| `split-evidence.html` | slide--split |
| `metrics.html` | slide--stats |
| `bar-chart.html` | slide--chart |
| `breakdown-donut.html` | slide--pie |
| `quote.html` | slide--quote |
| `comparison.html` | slide--compare |
| `timeline.html` | slide--vtimeline |
| `process-steps.html` | slide--diagram |
| `closing.html` | slide--end |

From **Cobalt Grid** (upstream `templates/cobalt-grid/`), one
template: `appendix-ledger.html`, from its trend ledger slide
(`s-table`). Cobalt Grid is a different visual system (cobalt blue
on cream graph paper, Newsreader serif). It is in the library
because Signal has no table or ledger layout at all, and appendix
pages need one. The mix is deliberate and flagged in `INDEX.md`:
ledger pages read as appendix inserts, never as main deck slides.

Not taken: the other upstream templates and systems, the deck
runtime JavaScript, the navigation and counter chrome, and the
entrance animation system.

## Conversion changes

Applied to every Signal template:

- One slide per file, as a standalone HTML file at the Canvas
  landscape preset, 960 by 540. The slide element is fixed at that
  size; the upstream type scale is viewport relative, so it scales
  proportionally inside the frame.
- The deck engine CSS (deck strip, navigation dots, slide counter)
  and the animation system (the `data-anim` and `data-delay`
  attributes and their rules) were removed. Content is visible
  as served, with no JavaScript.
- The upstream CSS zones for tokens, typography, chrome, layout
  patterns and components are otherwise unchanged, including rules
  for slide types the individual file does not use. A filled frame
  carries the whole Signal CSS; that is the price of one shared
  system, and it keeps every slide in a deck consistent.
- The Google Fonts stylesheet link was replaced with local
  `@font-face` rules pointing at `fonts/` beside the template.
  A board that uses a template copies the font files it needs into
  its own `frames/fonts/` folder, the repo's existing convention.

Applied to `appendix-ledger.html` only:

- Converted by hand rather than extracted, because the upstream
  slide lives inside a deck runtime. Its chrome (graph paper
  ground, top and bottom hairlines, page number) was rebuilt at
  fixed sizes for the 960 by 540 frame, and its viewport relative
  sizes were resolved to fixed pixel values at that size.
- The flat marker in the delta column is a middot where upstream
  used a dash, to keep this repo's no dash rule on rendered text.
- A `dense` variant was added: add class `dense` to the ledger
  element for tables with more than ten rows. Rows pack tighter
  and the type steps down one size.
- Two further variants were added during the Northwind proof,
  after the first fills showed the need: `wide` (add class `wide`
  when row labels are long; the label column widens and its type
  steps down so labels stay on one line) and `four` (add class
  `four` for four column tables and drop the fifth cell per row).

## Fonts

Vendored as variable or static woff2 files in `fonts/`, from
Google Fonts, each under the SIL Open Font License 1.1:

- Source Serif 4 (roman and italic), DM Sans, IBM Plex Mono
  (400 and 500): used by the Signal templates.
- Newsreader (roman and italic), Hanken Grotesk, DM Mono
  (400 and 500): used by `appendix-ledger.html`.

Font file names were lowercased and hyphenated to match this
repo's naming.

## Full set, fetched 29 December 2026

Later the same day, at Andrew's instruction to take all of them,
the rest of the upstream set was vendored. This section supersedes
the "Not taken" line above: nothing upstream is left untaken now
except the six slides named below.

- Fetched: 29 December 2026, as a git clone of the default branch
  (`main`). No commit SHA was captured, as with the first batch;
  the fetch date stands in its place.
- Taken: every remaining family and slide, 333 templates, for a
  library total of 345 across all 34 upstream families.
- Not converted, six slides: Cartesian's barchart and linechart,
  Coral's slide 4, and Retro Windows' slides 4, 6 and 7. Each
  draws its chart on a canvas element with the Chart.js runtime,
  so it has no static form upstream. They are named in INDEX.md
  with the reason.

Conversion method, second batch (script driven, same discipline
as the first batch):

- One slide per self contained file at the landscape preset, 960
  by 540. Each file carries its family's full CSS, so it stands
  alone, exactly as the first batch files do. File names are
  <family>-<slide>.html.
- The deck runtime, navigation dots, slide counters and keyboard
  scripts are not shipped; data-anim and data-delay attributes
  are stripped, and no animation CSS survives. What is in the file
  is what renders, with no JavaScript.
- Inline SVG xmlns attributes were dropped (needed only in
  standalone SVG files); no other markup was changed.
- Families built on a deck-stage element are designed at 1920 by
  1080 upstream; the converted files keep that design size and
  scale the stage to 960 by 540, the same trick the runtime
  itself uses.
- Four families (BlockFrame, Raw Grid, Retro Windows,
  Scatterbrain) hide their slides until the runtime adds an
  active class; the converted single slides carry that class
  themselves.
- Fonts: every Google Fonts stylesheet the source links was
  resolved to local @font-face rules pointing at files in fonts/
  beside the templates. Latin subsets only, as in the first
  batch. 209 font files were added in this batch (219 in the
  folder in total), each under the SIL Open Font License 1.1 or
  Apache 2.0. Four files whose names collided with first batch
  files of different content carry a -b suffix (dm-mono-400-b,
  dm-mono-500-b, ibm-plex-mono-400-b, ibm-plex-mono-500-b); the
  first batch files are unchanged. Where a source stylesheet
  bundled CJK fallback families (Noto Sans SC, Noto Serif SC),
  their latin subset faces were vendored with the rest so the
  @font-face references resolve; the templates' own text is
  latin.
- Previews: every converted file was rendered at 960 by 540 in
  headless Chromium and the screenshot saved beside it as
  <name>.preview.png. Every family's cover and a sample of its
  content slides were checked by eye against the source's own
  screenshots; all 345 previews are non blank.
- One rename: Raw Grid's ninth slide holds the set's only real
  table element in a main deck family and is filed as
  raw-grid-table.html so an agent can find it.

Known imperfection, also recorded in INDEX.md: Cobalt Grid's
slides are sized with viewport relative clamps that assume a
large screen; at 960 by 540 its cover crowds its meta lines and
its data slide's pixel chart overflows the foot. The conversion
is faithful; the crowding is the source's own behaviour at this
size.
