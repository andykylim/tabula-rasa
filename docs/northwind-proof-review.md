# Northwind proof review: the library model against the kit model

Written 29 December 2026. The Northwind Kitchens deck was rebuilt
on a new board, `northwind-proof`, using only templates from the
new presentation library (`library/presentation/`), with wording
and numbers carried over from the existing `northwind-kitchens`
board, which was not modified. Every slide of both boards was
rendered at full size, 960 by 540, and compared. This is the
verdict on the evidence of that one deck.

## What was built

- Twelve library templates: eleven from the Signal system in
  zarazhangrui/beautiful-html-templates (MIT), plus one table
  ledger from the same repo's Cobalt Grid system, because Signal
  has no table layout. Provenance and conversion changes are in
  `library/presentation/SOURCES.md`; the filling guide is
  `library/presentation/INDEX.md`.
- The proof board: the same fourteen slides, the same three
  markdown cards, the same scene structure. Seven of the twelve
  templates were used. Five were not, for honest reasons: the deck
  contains no quotation (quote), no pure one sentence slide that
  is not already a metrics slide (statement, closing), its one
  whole into parts shape has five parts, one more than the donut
  holds (breakdown-donut), and its plan has five steps, one more
  than the timeline holds (timeline).

## Finish

Slide by slide, it is close. The original is a good hand built
deck: warm cream ground, rust accent, Fraunces display type, a
photograph on the title. The proof is cooler and more
institutional: navy, cream, one gold accent, Source Serif. For a
kitchens company the original's warmth is a real advantage, and
the proof's title slide, which cannot take the photograph, is
the clearest loss of character in the deck.

As a deck, the proof is ahead, and it is not close. Every proof
slide has the same chrome, the same type ladder, the same accent
discipline and the same source habits. Nothing drifts. That is
the thing the kit model could not guarantee: the original is
consistent because a careful builder made it so, slide by slide.
The proof is consistent because the templates cannot be filled
any other way.

## Where the templates helped

- **Charts.** The bar chart template enforced honest scaling,
  a value on every bar and exactly one accent bar. Slides 3, 5,
  6 and 7 are cleaner than their originals as charts, with more
  air and better labelling.
- **Metrics.** The template demands a source note under every
  number. Slides 2 and 10 carry a source per figure, which the
  original does only in a single line at the foot.
- **Appendix A.** The ledger is at least as good as the hand
  built table, and more distinctive: twelve months, both years,
  changes and the total, all checkable at a glance. This is the
  strongest single example of the library winning. The original
  appendix A is a clean table; the proof's ledger is a clean
  table that also looks like it belongs to a system.
- **The ask, as a shape.** Four process steps with owners and
  dates inside each step read faster than the original's table.
  What the slide lost is listed below; its shape is better.

## Where the templates constrained

- **Density.** This is the big one. The kit's own rule is that a
  board deck must explain itself, and the original does: nearly
  every slide carries a takeaway line. Signal's templates are
  airier and hold less. The proof's summary slide compresses the
  original's four sentences into three stat labels, and drops
  the ask line (it lives on slide 11). Slides 3, 5, 6 and 7 all
  lose their takeaway sentences. In each case the facts survive
  somewhere in the deck, but the slide itself argues less.
- **The ask, as a record.** The original slide 11 is the
  strongest counterexample in the deck. It holds the decision
  requested as a statement, a five row table of steps, owners
  and dates, and a deadline banner. The proof holds four steps;
  the fifth, the opening itself, survives only as the date in
  the headline, and the decision statement and deadline are
  absorbed into step one. Prettier, and less complete.
- **Photography.** The title template has no image slot, so the
  kitchen photograph that opens the original is gone. The split
  template took the catchment photograph well.
- **Small tables.** The ledger is built for long tables. The
  costs slide merges the original's two small tables into one
  ledger, and the fit is visibly strained: a Group column that
  repeats "To open, one off" down the page, because the ledger
  wants a reading per row and a cost row has none. The original's
  two tables are the better design for that content.
- **Real defects found and fixed.** The ledger's label column
  was too narrow: long row labels wrapped and overlapped the
  next row. The library gained two documented variants from
  this proof, `wide` for long labels and `four` for four column
  tables, alongside the `dense` variant for long appendices.
  The bar chart's unit line sits in a narrow top right slot and
  cramps a real standfirst on slides 3, 6 and 7.

## Content that did not survive, slide by slide

Nothing was invented. These are the losses, named so they can
be judged rather than discovered:

- Slide 1: the title photograph (no slot). All title words kept.
- Slide 2: the four narrative sentences compressed; 28,400
  households and the forecast of 52 orders are not on this slide
  (slides 8 and appendix B carry them); the single source line
  became per card notes, and management accounts and the
  catchment study are no longer named on the slide.
- Slide 3: the takeaway sentence. Its 154 orders fact moved to
  appendix A's scope note.
- Slide 4: nothing lost. The takeaway became the left panel's
  lead; the third bullet repeats the basis line on both panels,
  a small strain against the template's parallel discipline.
- Slide 5: bar labels shortened (Showroom walk ins to Walk ins,
  and so on); the takeaway sentence dropped.
- Slide 6: 282 of 300 slots, and Saturdays full three weeks
  ahead, dropped.
- Slide 7: the lost leads sentence dropped from this slide;
  appendix C carries it in full.
- Slide 8: nothing lost. The source line sits in the image
  caption slot, because the original photograph has no caption.
- Slide 9: the takeaway (the lease is five years with a break at
  year three; the five year term is on the board's argument
  card); the source line is not on the page.
- Slide 10: nothing lost. The year bars became a stat note; the
  figures are in appendix B.
- Slide 11: the fifth step as a step, the decision requested
  paragraph as a statement, and the deadline banner, as listed
  above.
- Appendix A: the source is not named on the page; the year
  columns run 2025 then 2026, the original runs 2026 first.
- Appendix B: the takeaway (40 orders still covers costs)
  dropped; the assumptions sit awkwardly in a table built for
  numbers, with an empty fifth column on those rows.
- Appendix C: the takeaway sentence dropped. The shares are
  computed from the counts; 35 per cent for waiting matches
  slide 7's own figure in the original deck.

## Verdict

On this evidence the library model beats the kit plus demo
model, on the point that was actually failing. The failure was
never that a careful builder could not make a good deck by hand;
the Northwind original proves one can. The failure was the
floor: quality depended on the builder's care on the day, and
dropped when an agent shortcut the prose. A filled template
cannot drift. Its failures arrive as visible, nameable gaps in
the library (no photo title, no takeaway slot, no small table)
instead of as quiet quality loss on a slide nobody rechecks.
Those gaps are fixable in one place, once, for every future
deck.

The reservation is real: as vendored, Signal is a low density
system, and this repo's decks must explain themselves. The
library should not be treated as finished. The next library
work, in order: a takeaway or evidence line in the main
templates, a photograph title option, and a small table
template for the main deck. Until the first of those lands,
decks that must carry a full abstract should expect the summary
slide to need the statement template beside the metrics one.

Recommendation: keep the library as the visual source for
presentations (the kit now points at it), keep the original
Northwind board as the content model example, and treat the
three gaps above as the library's backlog.
