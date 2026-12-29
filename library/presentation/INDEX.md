# Presentation library: index and filling guide

Vendored from zarazhangrui/beautiful-html-templates (MIT). See
SOURCES.md for provenance and the conversion changes. Every template
is one self contained HTML file at the landscape preset, 960 by 540,
with its fonts local and a preview beside it. This index names what
each file is for, what goes in it, and the rules that keep a filled
deck looking like it was designed once.

The library now holds the complete upstream set: 345 templates
across all 34 families, converted on 29 December 2026 (the first 12,
from Signal and Cobalt Grid, arrived in the first batch the same
day). Six upstream slides were not converted; they are named in
their family sections below with the reason.

## How to use this library: a floor, not a ceiling

The library is a floor, not a ceiling. Before assembling, judge:
sketch what you would build freehand for this content, compare it
with the best matching template on fit to the content's shape, the
density it can carry, and finish quality. Use whichever genuinely
wins. If yours wins, build it, mark the frame custom, and note in
one line what it beat and why. If you cannot say concretely why
yours is better, use the template. Beating the library is a success
to record, not an exception to excuse.

In practice:

- Pick one family per deck and stay in it. A deck that mixes
  families looks assembled from spare parts. The one designed
  exception is appendix-ledger, which is meant to differ, to mark
  the appendix as reference.
- Two families are proven on a real deck: Signal (northwind-proof)
  and Grove (northwind-proof-2). Reach for them first. The other 32
  families are converted and previewed but unproven on a full deck;
  if you build with one, say so on the board.
- Fill the slots; keep the CSS. Replace the sample words and
  numbers with the deck's own, in the same places, at roughly the
  same lengths. The spacing, the type sizes and the colour roles
  are the design.
- Every frame in a board built from this library names its template
  in the frame title or caption. A freehand frame is marked custom,
  with the one line note the judgement above asks for.
- Copy the fonts a template references into the board's
  frames/fonts/ folder. The set a template needs is the set its
  @font-face rules name.

## The two proven families

**Signal** (files without a family prefix, plus the signal- set
below). Navy, cream and gold; Source Serif 4, DM Sans, IBM Plex
Mono. Formal, financial, dense: it carries more per slide than any
other family here, including a real chart set, a donut, a pyramid, a
cycle and the library's only appendix ledger. Reach for Signal when
the deck is a board paper, an investor update, or anything where
the numbers are the argument. Proven by boards/northwind-proof;
judgement in docs/northwind-proof-review.md.

**Grove** (grove- files). Deep forest green, cream type, Playfair
Display with a single coral accent. Warm, editorial, spacious: one
idea per slide, and the library's best home for a photograph (the
split slide). Reach for Grove when the deck is a narrative, a
founder or brand led ask, or a room where warmth helps, and when
the content can afford Grove's lower density. Proven by
boards/northwind-proof-2; judgement in
docs/northwind-proof-2-review.md.

A third family worth knowing: **Monochrome** (monochrome- files)
matches Signal for density in a colder register, ivory paper and
black ink, and is the natural next family to prove.

## The three gaps, honestly

The first proof review named three gaps. Their status after taking
the whole upstream set:

- **A takeaway line built into the main templates: still missing,
  everywhere.** No family in the source has a takeaway slot or
  component. The word appears only as prose inside sample text.
  Until a template grows one, the deck's takeaway discipline stays
  the kit's job: put the takeaway in the slide's assertion title,
  where these templates do carry it.
- **A photograph title option: the source has none.** No cover
  slide in any family carries an image slot. The nearest thing is
  Grove's split slide, whose image placeholder takes a real
  photograph well (proven in northwind-proof-2), and Monochrome's
  split, which has an image placeholder panel. A deck that needs a
  photographic title is a candidate for the judgement above: a
  custom title frame that beats the library is a success, and the
  first proof's hand built photo title is the standing example.
- **A small table for the main deck: filled, once.** Raw Grid's
  table slide (raw-grid-table.html) is a genuine small table, six
  rows by four columns, and it renders exactly as designed. It lives
  inside Raw Grid's neobrutalist system, so it suits a Raw Grid deck
  or a deliberately plain appendix. Signal still has no small table
  of its own; its ledger remains the dense option, and the matrix
  slides in Soft Editorial and Stencil Tablet cover the two by two
  case. No table was invented to fill this gap.

## Not converted

Six upstream slides draw their charts on a canvas element with the
Chart.js runtime, so they have no static form to convert: Cartesian
barchart and linechart, Coral slide 4, and Retro Windows slides 4,
6 and 7. They are named in their family sections. Everything else
in the source is here.

One family warning: Cobalt Grid's slides are sized with viewport
relative clamps that assume a large screen. At 960 by 540 the
manifesto, index and quote slides hold, but the cover crowds its
meta lines and the data slide's pixel chart overflows the foot.
Use Cobalt Grid knowing that, or at a larger frame size.

## The rules that apply to every template

- MUST keep one family per deck (appendix-ledger excepted, by
  design).
- MUST source every number on a data slide, on the slide, in the
  template's source line. A figure without a source does not ship.
- MUST keep the template's chrome: kickers, page numbers, rules and
  footers are part of the system, not decoration to delete when a
  slide feels full. Shorten the content instead.
- MUST declare the template in the frame title or caption, or mark
  the frame custom with its one line note.
- NEVER restyle a template: no new colours, no different typeface,
  no moved furniture. If the design fights the content, that is the
  judgement moment above, not a cue to bend the template.
- NEVER mix icon styles, image treatments or chart styles inside a
  deck. The family has already made those decisions.
- NEVER leave the sample text, the bracketed placeholders or the
  source's sample numbers in a filled slide.

## The token backbone

The families share one discipline even where their looks differ:
spacing and type come from small scales, never from one off numbers
typed per element. The values below are the library's reference
scales (from Open Props and Radix, see library/shared/tokens.css).
A template's own CSS already embodies them; they are written here
so a custom frame can be built to sit beside library frames without
clashing.

| Role | Values |
|---|---|
| Space | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Type | 12, 14, 16, 20, 25, 31, 39, 49, 61 px (1.25 ratio) |
| Line height | 1.1 display, 1.35 headings, 1.55 body |
| Radius | 0, 4, 8, 16 px, or the family's own |
| Colour | one ink, one paper, one accent, one muted; the accent appears at most twice per slide |

Signal's own tokens, for reference: ink navy #1C2644, paper cream
#F0ECE3, accent gold #C8A870, muted #6E6A5E, hairline #D8D2C2.
Grove's: green #192B1B, cream #D4CFBF, coral #C8524A, on Jost 300
and Playfair Display 400, never bold.

## The families

### Signal (`signal`, plus the unprefixed first batch)

The first batch files carry no family prefix. Their detailed
entries follow; the seven Signal slides added in the full set are
listed in a compact table after them.


### title-cover.html

![title-cover](title-cover.preview.png)

Use when the deck opens: title, the decision or subject in one
line, and who is speaking. Dark navy, display serif, no image.

Slots: the stamp line (period, audience, deck type), the display
title over two lines, the italic subtitle, author and role bottom
left, version and status bottom right.

- MUST keep the title to two lines at most; the second line may be
  an italic accent phrase.
- MUST put the decision or the ask in the subtitle when the deck
  asks for one.
- NEVER put a photograph on this template. It has no image slot;
  that restraint is the design. If the deck must open with a
  photograph, that is a custom frame, not this template filled
  differently.

### statement.html

![statement](statement.preview.png)

Use when one sentence carries the slide: the governing thought,
the turn in the argument, the finding everything else supports.

Slots: slide label, kicker, the statement itself.

- MUST keep the statement to one sentence of at most about twenty
  words; it is set at display size.
- MUST use italic accent spans on the one or two words that carry
  the emphasis.
- NEVER add bullets, figures or a paragraph under the statement.
  If the sentence needs support on the same slide, the content
  belongs on `split-evidence.html` or `metrics.html`.

### split-evidence.html

![split-evidence](split-evidence.preview.png)

Use when a claim needs a picture or a panel beside it: a place, a
product, a room, a chart drawn as an image. Light slide, text left,
image right with a caption.

Slots: section label, kicker, headline, one lead paragraph, three
bullets, the image, the image caption.

- MUST keep the lead to two lines and each bullet to one sentence.
- MUST caption the image with what it shows and when, in the
  caption slot; an uncaptioned photograph reads as decoration.
- MUST fill the image slot with a real local image file, set as
  the slot's background or an image element in the same box.
- NEVER leave the placeholder box empty or grey in a finished
  board.

### metrics.html

![metrics](metrics.preview.png)

Use when three numbers carry the slide and each needs a line of
meaning and a source. Dark slide, three stat cards.

Slots: section label, headline, then per card a value, a label of
one or two lines, and a source note.

- MUST give every card a source note; a big number without a
  source is the failure this template exists to prevent.
- MUST write the headline as the claim the three numbers prove,
  not as "key metrics".
- NEVER put a fourth number in the headline or the labels to work
  around the three card limit. A slide with four numbers is two
  slides, or a `bar-chart.html`.

### bar-chart.html

![bar-chart](bar-chart.preview.png)

Use when one series of values is the evidence: a trend over time,
a ranking, a before and after set. Dark slide, vertical bars, one
accent bar.

Slots: section label, headline, unit line, per bar a value and a
period or category label, source line.

- MUST scale bar heights from the values, largest value at the
  full track height, and keep the scale honest from zero.
- MUST make exactly one bar the accent bar: the value the headline
  is about.
- MUST label every bar with its value, not just the accent bar.
- NEVER use this template for two series or for values that need a
  table's precision; use `appendix-ledger.html` and put the chart's
  claim in the main deck.
- The track takes more columns than the five shipped; add columns
  in the same markup for longer series (a monthly year needs
  eleven) and narrow the value labels to fit.

### breakdown-donut.html

![breakdown-donut](breakdown-donut.preview.png)

Use when a whole splits into three or four parts and the shares
are the point. Dark slide, donut left, legend right with a total.

Slots: section label, headline, per part a name and a share, the
donut stops, a total line, a source line.

- MUST make the shares sum to 100 and set the conic gradient stops
  to the same numbers as the legend; a donut that disagrees with
  its legend is worse than no chart.
- MUST order parts largest first, matching the legend order.
- NEVER use it for five or more parts. Merge the smallest parts
  into an "other" part and say so in the legend, or use
  `bar-chart.html` where every part keeps its name.

### quote.html

![quote](quote.preview.png)

Use when a named person said the thing better than the deck can:
a customer, a partner, the person affected. Dark slide, one quote,
one attribution.

Slots: the quote, the speaker's name, their role and context.

- MUST quote a real person, word for word, with their name and
  role. An invented or polished quote fails the whole deck's
  honesty, not just this slide.
- MUST keep the quote to about twenty five words.
- NEVER use this template for the deck's own claims dressed as
  testimony.

### comparison.html

![comparison](comparison.preview.png)

Use when two states must be weighed side by side: current and
proposed, visited and never visited, us and the alternative. Dark
slide, two panels split by a rule, the proposed panel labelled in
the accent.

Slots: per panel a state label, a headline, a lead sentence, three
bullets.

- MUST keep the two panels parallel: same slots filled, bullets of
  similar length, numbers on both sides or neither.
- MUST make the panel headlines carry the contrast (the figures or
  the outcome), not "current" and "proposed" alone.
- NEVER load one panel with praise and the other with faults
  unless the evidence does; the layout already argues, the words
  must stay honest.

### timeline.html

![timeline](timeline.preview.png)

Use when four dated events tell the story: how we got here, or the
road from decision to opening. Dark slide, vertical spine, date
labels on the left.

Slots: headline, per event a date label, a title, one sentence.

- MUST keep to four events; a fifth event is a second slide or a
  `process-steps.html`.
- MUST give every event a real date or period in the date slot,
  not "phase one".
- NEVER write the event sentence as a task list; this template is
  for what happened or what will happen, told as narrative.

### process-steps.html

![process-steps](process-steps.preview.png)

Use when a sequence of four steps is the content: how it works,
what happens next, the plan from approval to done. Light slide,
numbered steps with arrows.

Slots: headline, per step a short title and a one or two line
description.

- MUST put dates and owners in the step descriptions when the
  steps are commitments; a plan without either is a wish.
- MUST keep step titles to three words or fewer.
- NEVER use arrows for things that are not a sequence; parallel
  items belong on `metrics.html` or `comparison.html`.

### closing.html

![closing](closing.preview.png)

Use when the deck ends: the decision restated, the one line to
remember, who to contact. Dark slide, display headline, contact
line.

Slots: organisation label, the closing headline with one italic
accent phrase, the contact line.

- MUST restate the ask or the conclusion, not "thank you".
- MUST name a real contact route in the contact line.
- NEVER add summary bullets; the summary has its own slide.

### appendix-ledger.html

![appendix-ledger](appendix-ledger.preview.png)

Use when the reader must be able to check the numbers: monthly
figures in full, a cost schedule, a forecast with its years. Cream
graph paper, cobalt ink, dense ruled rows. Appendix only.

Slots: ledger headline, scope note top right, column headers, per
row a number, a serif row label, a detail, a status or basis note,
and a right aligned figure. Variants: add class `dense` to the
ledger for more than ten rows; add class `wide` when row labels
are long, so they stay on one line; add class `four` for a four
column table and drop the fifth cell from each row.

- MUST include a total row where the rows sum to one, set as a
  normal row with the word Total in the label.
- MUST keep one fact per row; a row that needs two sentences
  belongs in the main deck.
- MUST set the scope note to what the rows cover and the period,
  so the page stands alone when printed.
- NEVER use this template in the main deck sequence; its system
  differs on purpose, to mark the appendix as reference.
- The column widths may be adjusted per table in the filled copy
  (a four column table drops the fifth cell and widens the rest);
  the type, rules and colours may not change.
Signal slides added in the full set, same system, same rules as
the twelve above:

| Template | Use when | Preview |
|---|---|---|
| `signal-chapter.html` | a section divider inside a long deck | ![signal-chapter](signal-chapter.preview.png) |
| `signal-statement-2.html` | a second statement layout, lighter than statement.html | ![signal-statement-2](signal-statement-2.preview.png) |
| `signal-list.html` | a headed list of points with room to breathe | ![signal-list](signal-list.preview.png) |
| `signal-dense.html` | a dense two column argument; the closest Signal comes to a text page | ![signal-dense](signal-dense.preview.png) |
| `signal-editorial.html` | a dated log beside a two by two stat grid | ![signal-editorial](signal-editorial.preview.png) |
| `signal-cycle.html` | a cycle or flywheel diagram | ![signal-cycle](signal-cycle.preview.png) |
| `signal-pyramid.html` | a pyramid or hierarchy diagram | ![signal-pyramid](signal-pyramid.preview.png) |

### Grove (`grove`)

Deep forest green #192B1B, cream #D4CFBF type, one coral #C8524A
accent. Playfair Display 400 for headlines, never bold; Jost 300
for body; JetBrains Mono for labels and chrome. Mood: editorial,
warm, unhurried. Density: low. One idea per slide. Proven on
boards/northwind-proof-2.

Family rules:

- MUST keep the accent to the rule, the italic word and one data
  highlight per slide. A second coral element is a mistake.
- MUST alternate dark and light slides through a deck; an all dark
  Grove deck turns solemn, an all light one turns pale.
- NEVER set Playfair in bold or Jost above 300 for body text; the
  family's contrast is weightlessness against the serif.
- The sidebar label, the chrome bar and the page numbers stay on
  every slide, including the light ones.

#### grove-cover.html

![grove-cover](grove-cover.preview.png)

Use when opening a deck that should feel like a publication, not a
report. Slots: sidebar label, studio and year kicker, the title
(one word may be set in italic coral), a one line lead, prepared
by, and the bottom right status word. MUST keep the title to two
lines; if it wants three, the title is two thoughts.

#### grove-statement.html and grove-statement-2.html

![grove-statement](grove-statement.preview.png)

Use when one sentence carries the slide: the thesis, the summary,
the finding. The dark statement is the deck's centre of gravity;
statement-2 is its light twin for a second, quieter claim. Slots:
kicker, the sentence, nothing else. MUST keep the sentence under
about thirty words and let the white space work. NEVER add bullets
to a statement slide; that content wants the list or the split.

#### grove-chapter.html and grove-chapter-2.html

![grove-chapter](grove-chapter.preview.png)

Section dividers: a number, a name, one line on what the section
will show. Use between movements of a longer deck. Two variants,
dark and light; alternate them against their neighbours.

#### grove-stats.html

![grove-stats](grove-stats.preview.png)

Three numbers that frame the argument, each with a one line label
and a source line under all three. Slots: headline, three values
with labels, source. MUST source the three numbers together on the
slide. NEVER squeeze a fourth stat in; the spacing is the design.

#### grove-chart.html

![grove-chart](grove-chart.preview.png)

A five bar category chart, one bar accented in coral. Slots:
headline, unit note, five values with labels, source line. Use for
ranked categories, never for a time series: Grove has no line or
multi bar chart, and eleven monthly bars will not fit. MUST keep
the accent on the bar the headline is about.

#### grove-split.html

![grove-split](grove-split.preview.png)

Text beside a photograph: kicker, headline, one short paragraph,
three bullets, and the image slot with its caption line. The
library's best home for a real photograph, and the nearest thing
to a photograph title in the whole set. Slots: as listed; the image
placeholder takes an img at the same size. MUST caption the image
with its source or subject. NEVER put a chart in the image slot.

#### grove-compare.html

![grove-compare](grove-compare.preview.png)

Two panels, before and after, old and new, us and them. Each panel:
a label, a headline, a short paragraph, three bullets. Light slide.
MUST keep the two sides parallel in structure, so the comparison
reads at a glance. NEVER give one side four bullets; cut the other
side's weakest instead.

#### grove-list.html

![grove-list](grove-list.preview.png)

A headed list of exactly five items with coral dash leaders: next
steps, principles, commitments. Slots: kicker, headline, one line
of framing, the five items. An item may carry its owner and date
inside its line. MUST keep items to one line each where possible;
a two line item is allowed, a paragraph is not.

#### grove-quote.html

![grove-quote](grove-quote.preview.png)

A quotation with attribution, set large on the light ground. Use
sparingly, once per deck at most, and only for words someone
actually said.

#### grove-end.html

![grove-end](grove-end.preview.png)

The closing slide: organisation, one closing line, the contact,
and a footer of version, date and status. Slots: as listed. MUST
make the closing line a decision, a date or a thank you, not a
slogan.

### 8-Bit Orbit (`8-bit-orbit`)

Pixel-art neon arcade aesthetic on a deep navy void.
mood: retro-tech, playful, cyberpunk, energetic · formality low · density medium · dark scheme.

| Template | Use when | Preview |
|---|---|---|
| `8-bit-orbit-keyboard-hint.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-keyboard-hint.html](8-bit-orbit-keyboard-hint.preview.png) |
| `8-bit-orbit-rewiring-how-we-share-ideas.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-rewiring-how-we-share-ideas.html](8-bit-orbit-rewiring-how-we-share-ideas.preview.png) |
| `8-bit-orbit-four-engines-running.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-four-engines-running.html](8-bit-orbit-four-engines-running.preview.png) |
| `8-bit-orbit-quarterly-growth-metrics.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-quarterly-growth-metrics.html](8-bit-orbit-quarterly-growth-metrics.preview.png) |
| `8-bit-orbit-resource-allocation.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-resource-allocation.html](8-bit-orbit-resource-allocation.preview.png) |
| `8-bit-orbit-development-roadmap.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-development-roadmap.html](8-bit-orbit-development-roadmap.preview.png) |
| `8-bit-orbit-platform-vitals.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-platform-vitals.html](8-bit-orbit-platform-vitals.preview.png) |
| `8-bit-orbit-slide-8.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-slide-8.html](8-bit-orbit-slide-8.preview.png) |
| `8-bit-orbit-choose-your-loadout.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-choose-your-loadout.html](8-bit-orbit-choose-your-loadout.preview.png) |
| `8-bit-orbit-ready-player-one.html` | a content slide in this family's system; see the preview for its shape | ![8-bit-orbit-ready-player-one.html](8-bit-orbit-ready-player-one.preview.png) |

### Biennale Yellow (`biennale-yellow`)

Solar yellow on warm parchment with deep indigo serif and atmospheric sun-glow gradients.
mood: editorial, atmospheric, warm, cultural-institution · formality high · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `biennale-yellow-cover.html` | the deck's title slide | ![biennale-yellow-cover.html](biennale-yellow-cover.preview.png) |
| `biennale-yellow-manifesto.html` | a belief or position statement | ![biennale-yellow-manifesto.html](biennale-yellow-manifesto.preview.png) |
| `biennale-yellow-programme.html` | a programme or schedule | ![biennale-yellow-programme.html](biennale-yellow-programme.preview.png) |
| `biennale-yellow-chapter.html` | a section divider | ![biennale-yellow-chapter.html](biennale-yellow-chapter.preview.png) |
| `biennale-yellow-data.html` | a data led slide | ![biennale-yellow-data.html](biennale-yellow-data.preview.png) |
| `biennale-yellow-quote.html` | a quotation with attribution | ![biennale-yellow-quote.html](biennale-yellow-quote.preview.png) |
| `biennale-yellow-cal.html` | a calendar or dates page | ![biennale-yellow-cal.html](biennale-yellow-cal.preview.png) |
| `biennale-yellow-colophon.html` | credits and colophon | ![biennale-yellow-colophon.html](biennale-yellow-colophon.preview.png) |

### BlockFrame (`block-frame`)

Neobrutalist deck with pastel-neon color blocks and chunky black borders.
mood: bold, playful, graphic, fresh · formality medium-low · density high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `block-frame-1.html` | a content slide; see the preview for its shape | ![block-frame-1.html](block-frame-1.preview.png) |
| `block-frame-2.html` | a content slide; see the preview for its shape | ![block-frame-2.html](block-frame-2.preview.png) |
| `block-frame-3.html` | a content slide; see the preview for its shape | ![block-frame-3.html](block-frame-3.preview.png) |
| `block-frame-4.html` | a content slide; see the preview for its shape | ![block-frame-4.html](block-frame-4.preview.png) |
| `block-frame-5.html` | a content slide; see the preview for its shape | ![block-frame-5.html](block-frame-5.preview.png) |
| `block-frame-6.html` | a content slide; see the preview for its shape | ![block-frame-6.html](block-frame-6.preview.png) |
| `block-frame-7.html` | a content slide; see the preview for its shape | ![block-frame-7.html](block-frame-7.preview.png) |
| `block-frame-8.html` | a content slide; see the preview for its shape | ![block-frame-8.html](block-frame-8.preview.png) |
| `block-frame-9.html` | a content slide; see the preview for its shape | ![block-frame-9.html](block-frame-9.preview.png) |
| `block-frame-10.html` | a content slide; see the preview for its shape | ![block-frame-10.html](block-frame-10.preview.png) |

### Blue Professional (`blue-professional`)

Cream paper background with electric cobalt blue accents; clean modern professional.
mood: professional, modern, calm, trustworthy · formality medium-high · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `blue-professional-cover.html` | the deck's title slide | ![blue-professional-cover.html](blue-professional-cover.preview.png) |
| `blue-professional-agenda.html` | an agenda or running order | ![blue-professional-agenda.html](blue-professional-agenda.preview.png) |
| `blue-professional-metrics.html` | headline numbers with context | ![blue-professional-metrics.html](blue-professional-metrics.preview.png) |
| `blue-professional-dashboard.html` | a dashboard style overview | ![blue-professional-dashboard.html](blue-professional-dashboard.preview.png) |
| `blue-professional-split.html` | text beside an image or panel | ![blue-professional-split.html](blue-professional-split.preview.png) |
| `blue-professional-bars.html` | a bar chart slide | ![blue-professional-bars.html](blue-professional-bars.preview.png) |
| `blue-professional-quote.html` | a quotation with attribution | ![blue-professional-quote.html](blue-professional-quote.preview.png) |
| `blue-professional-timeline.html` | a sequence over time | ![blue-professional-timeline.html](blue-professional-timeline.preview.png) |
| `blue-professional-detail.html` | a detail page | ![blue-professional-detail.html](blue-professional-detail.preview.png) |
| `blue-professional-closing.html` | the closing slide | ![blue-professional-closing.html](blue-professional-closing.preview.png) |

### Bold Poster (`bold-poster`)

Editorial poster aesthetic with massive Shrikhand display and a single fire-engine red accent.
mood: bold, editorial, loud, confident · formality medium · density low · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `bold-poster-hero.html` | an opening hero slide | ![bold-poster-hero.html](bold-poster-hero.preview.png) |
| `bold-poster-red.html` | a single bold colour statement slide | ![bold-poster-red.html](bold-poster-red.preview.png) |
| `bold-poster-summary.html` | an executive summary | ![bold-poster-summary.html](bold-poster-summary.preview.png) |
| `bold-poster-financial.html` | financial results | ![bold-poster-financial.html](bold-poster-financial.preview.png) |
| `bold-poster-stat.html` | one or more big statistics | ![bold-poster-stat.html](bold-poster-stat.preview.png) |
| `bold-poster-services.html` | a services page | ![bold-poster-services.html](bold-poster-services.preview.png) |
| `bold-poster-roadmap.html` | a roadmap | ![bold-poster-roadmap.html](bold-poster-roadmap.preview.png) |
| `bold-poster-pillars.html` | pillars or themes | ![bold-poster-pillars.html](bold-poster-pillars.preview.png) |
| `bold-poster-global.html` | a global or reach page | ![bold-poster-global.html](bold-poster-global.preview.png) |
| `bold-poster-close.html` | the closing slide | ![bold-poster-close.html](bold-poster-close.preview.png) |

### Broadside (`broadside`)

Dark editorial canvas with a single fire orange accent and bilingual Latin/Chinese type stack.
mood: editorial, dramatic, loud, newspaper · formality medium-high · density medium · dark scheme.

| Template | Use when | Preview |
|---|---|---|
| `broadside-cover.html` | the deck's title slide | ![broadside-cover.html](broadside-cover.preview.png) |
| `broadside-chapter.html` | a section divider | ![broadside-chapter.html](broadside-chapter.preview.png) |
| `broadside-statement.html` | one big claim, said once, with room around it | ![broadside-statement.html](broadside-statement.preview.png) |
| `broadside-split.html` | text beside an image or panel | ![broadside-split.html](broadside-split.preview.png) |
| `broadside-stats.html` | three or four headline numbers | ![broadside-stats.html](broadside-stats.preview.png) |
| `broadside-fadelist.html` | a content slide in this family's system; see the preview for its shape | ![broadside-fadelist.html](broadside-fadelist.preview.png) |
| `broadside-list.html` | a headed list of points | ![broadside-list.html](broadside-list.preview.png) |
| `broadside-quote.html` | a quotation with attribution | ![broadside-quote.html](broadside-quote.preview.png) |
| `broadside-compare.html` | a two way comparison | ![broadside-compare.html](broadside-compare.preview.png) |
| `broadside-chart.html` | a bar chart slide | ![broadside-chart.html](broadside-chart.preview.png) |
| `broadside-diagram.html` | a diagram or model slide | ![broadside-diagram.html](broadside-diagram.preview.png) |
| `broadside-pie.html` | a pie or donut breakdown | ![broadside-pie.html](broadside-pie.preview.png) |
| `broadside-pyramid.html` | a pyramid or hierarchy diagram | ![broadside-pyramid.html](broadside-pyramid.preview.png) |
| `broadside-vtimeline.html` | a vertical timeline | ![broadside-vtimeline.html](broadside-vtimeline.preview.png) |
| `broadside-cycle.html` | a cycle or flywheel diagram | ![broadside-cycle.html](broadside-cycle.preview.png) |
| `broadside-end.html` | the closing slide | ![broadside-end.html](broadside-end.preview.png) |

### Capsule (`capsule`)

Modular pill-shaped cards on warm bone with a full pastel-pop palette.
mood: playful, modern, warm, fresh · formality medium-low · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `capsule-1.html` | a content slide; see the preview for its shape | ![capsule-1.html](capsule-1.preview.png) |
| `capsule-2.html` | a content slide; see the preview for its shape | ![capsule-2.html](capsule-2.preview.png) |
| `capsule-3.html` | a content slide; see the preview for its shape | ![capsule-3.html](capsule-3.preview.png) |
| `capsule-4.html` | a content slide; see the preview for its shape | ![capsule-4.html](capsule-4.preview.png) |
| `capsule-5.html` | a content slide; see the preview for its shape | ![capsule-5.html](capsule-5.preview.png) |
| `capsule-6.html` | a content slide; see the preview for its shape | ![capsule-6.html](capsule-6.preview.png) |
| `capsule-7.html` | a content slide; see the preview for its shape | ![capsule-7.html](capsule-7.preview.png) |
| `capsule-8.html` | a content slide; see the preview for its shape | ![capsule-8.html](capsule-8.preview.png) |
| `capsule-9.html` | a content slide; see the preview for its shape | ![capsule-9.html](capsule-9.preview.png) |
| `capsule-10.html` | a content slide; see the preview for its shape | ![capsule-10.html](capsule-10.preview.png) |

### Cartesian (`cartesian`)

Quiet warm-neutral palette with classical Playfair serifs; tasteful and unhurried.
mood: quiet, considered, elegant, warm-minimal · formality high · density low · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `cartesian-title.html` | the deck's title slide | ![cartesian-title.html](cartesian-title.preview.png) |
| `cartesian-agenda.html` | an agenda or running order | ![cartesian-agenda.html](cartesian-agenda.preview.png) |
| `cartesian-statement.html` | one big claim, said once, with room around it | ![cartesian-statement.html](cartesian-statement.preview.png) |
| `cartesian-twocol.html` | a content slide in this family's system; see the preview for its shape | ![cartesian-twocol.html](cartesian-twocol.preview.png) |
| `cartesian-cards.html` | a content slide in this family's system; see the preview for its shape | ![cartesian-cards.html](cartesian-cards.preview.png) |
| `cartesian-timeline.html` | a sequence over time | ![cartesian-timeline.html](cartesian-timeline.preview.png) |
| `cartesian-team.html` | a content slide in this family's system; see the preview for its shape | ![cartesian-team.html](cartesian-team.preview.png) |
| `cartesian-closing.html` | the closing slide | ![cartesian-closing.html](cartesian-closing.preview.png) |
| `cartesian-barchart` | NOT CONVERTED: slide is a <canvas> chart drawn by the Chart.js runtime; no static form upstream | no preview |
| `cartesian-linechart` | NOT CONVERTED: slide is a <canvas> chart drawn by the Chart.js runtime; no static form upstream | no preview |

### Cobalt Grid (`cobalt-grid`)

Electric cobalt serifs on a graph-paper canvas, anchored by stair-stepped pixel-glitch decorations and slim hairline rules.
mood: editorial, design-research, studious, modernist · formality high · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `cobalt-grid-cover.html` | the deck's title slide | ![cobalt-grid-cover.html](cobalt-grid-cover.preview.png) |
| `cobalt-grid-manifesto.html` | a belief or position statement | ![cobalt-grid-manifesto.html](cobalt-grid-manifesto.preview.png) |
| `cobalt-grid-index.html` | a contents or index page | ![cobalt-grid-index.html](cobalt-grid-index.preview.png) |
| `cobalt-grid-chapter.html` | a section divider | ![cobalt-grid-chapter.html](cobalt-grid-chapter.preview.png) |
| `cobalt-grid-data.html` | a data led slide | ![cobalt-grid-data.html](cobalt-grid-data.preview.png) |
| `cobalt-grid-quote.html` | a quotation with attribution | ![cobalt-grid-quote.html](cobalt-grid-quote.preview.png) |
| `cobalt-grid-colophon.html` | credits and colophon | ![cobalt-grid-colophon.html](cobalt-grid-colophon.preview.png) |
| `cobalt-grid-table` | in the library since batch 1 as appendix-ledger.html | see appendix-ledger |

### Coral (`coral`)

Cream and coral on near-black, set in oversized Bebas Neue.
mood: bold, warm, modern, confident · formality medium · density medium · mixed scheme.

| Template | Use when | Preview |
|---|---|---|
| `coral-1.html` | a content slide; see the preview for its shape | ![coral-1.html](coral-1.preview.png) |
| `coral-2.html` | a content slide; see the preview for its shape | ![coral-2.html](coral-2.preview.png) |
| `coral-3.html` | a content slide; see the preview for its shape | ![coral-3.html](coral-3.preview.png) |
| `coral-5.html` | a content slide; see the preview for its shape | ![coral-5.html](coral-5.preview.png) |
| `coral-6.html` | a content slide; see the preview for its shape | ![coral-6.html](coral-6.preview.png) |
| `coral-7.html` | a content slide; see the preview for its shape | ![coral-7.html](coral-7.preview.png) |
| `coral-8.html` | a content slide; see the preview for its shape | ![coral-8.html](coral-8.preview.png) |
| `coral-9.html` | a content slide; see the preview for its shape | ![coral-9.html](coral-9.preview.png) |
| `coral-10.html` | a content slide; see the preview for its shape | ![coral-10.html](coral-10.preview.png) |
| `coral-4` | NOT CONVERTED: slide is a <canvas> chart drawn by the Chart.js runtime; no static form upstream | no preview |

### Creative Mode (`creative-mode`)

Cream paper canvas with confident multi-color (green, pink, orange, yellow) accents and Archivo Black display.
mood: creative, confident, playful, design-led · formality medium · density medium-high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `creative-mode-title.html` | the deck's title slide | ![creative-mode-title.html](creative-mode-title.preview.png) |
| `creative-mode-intro.html` | a content slide in this family's system; see the preview for its shape | ![creative-mode-intro.html](creative-mode-intro.preview.png) |
| `creative-mode-stats.html` | three or four headline numbers | ![creative-mode-stats.html](creative-mode-stats.preview.png) |
| `creative-mode-diagram.html` | a diagram or model slide | ![creative-mode-diagram.html](creative-mode-diagram.preview.png) |
| `creative-mode-chart.html` | a bar chart slide | ![creative-mode-chart.html](creative-mode-chart.preview.png) |
| `creative-mode-process.html` | a process in steps | ![creative-mode-process.html](creative-mode-process.preview.png) |
| `creative-mode-compare.html` | a two way comparison | ![creative-mode-compare.html](creative-mode-compare.preview.png) |
| `creative-mode-closing.html` | the closing slide | ![creative-mode-closing.html](creative-mode-closing.preview.png) |

### Daisy Days (`daisy-days`)

Cheerful pastel deck with hand-drawn daisies, stars, and rainbows. Friendly, soft, and warm.
mood: cheerful, playful, warm, sunny · formality low · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `daisy-days-title.html` | the deck's title slide | ![daisy-days-title.html](daisy-days-title.preview.png) |
| `daisy-days-welcome.html` | a content slide in this family's system; see the preview for its shape | ![daisy-days-welcome.html](daisy-days-welcome.preview.png) |
| `daisy-days-weekly.html` | a content slide in this family's system; see the preview for its shape | ![daisy-days-weekly.html](daisy-days-weekly.preview.png) |
| `daisy-days-timeline.html` | a sequence over time | ![daisy-days-timeline.html](daisy-days-timeline.preview.png) |
| `daisy-days-chart-bar.html` | a content slide in this family's system; see the preview for its shape | ![daisy-days-chart-bar.html](daisy-days-chart-bar.preview.png) |
| `daisy-days-cards.html` | a content slide in this family's system; see the preview for its shape | ![daisy-days-cards.html](daisy-days-cards.preview.png) |
| `daisy-days-quote.html` | a quotation with attribution | ![daisy-days-quote.html](daisy-days-quote.preview.png) |
| `daisy-days-team.html` | a content slide in this family's system; see the preview for its shape | ![daisy-days-team.html](daisy-days-team.preview.png) |
| `daisy-days-process.html` | a process in steps | ![daisy-days-process.html](daisy-days-process.preview.png) |
| `daisy-days-donut.html` | a donut breakdown | ![daisy-days-donut.html](daisy-days-donut.preview.png) |

### Editorial Forest (`editorial-forest`)

Forest green, dusty pink, and warm cream meet Source Serif 4 in a quiet, intentional quarterly-review deck.
mood: editorial, quiet, considered, warm · formality medium · density medium · mixed scheme.

| Template | Use when | Preview |
|---|---|---|
| `editorial-forest-cover.html` | the deck's title slide | ![editorial-forest-cover.html](editorial-forest-cover.preview.png) |
| `editorial-forest-agenda.html` | an agenda or running order | ![editorial-forest-agenda.html](editorial-forest-agenda.preview.png) |
| `editorial-forest-statement.html` | one big claim, said once, with room around it | ![editorial-forest-statement.html](editorial-forest-statement.preview.png) |
| `editorial-forest-two-column.html` | two column text | ![editorial-forest-two-column.html](editorial-forest-two-column.preview.png) |
| `editorial-forest-data.html` | a data led slide | ![editorial-forest-data.html](editorial-forest-data.preview.png) |
| `editorial-forest-framework.html` | a framework page | ![editorial-forest-framework.html](editorial-forest-framework.preview.png) |
| `editorial-forest-stats.html` | three or four headline numbers | ![editorial-forest-stats.html](editorial-forest-stats.preview.png) |
| `editorial-forest-summary.html` | an executive summary | ![editorial-forest-summary.html](editorial-forest-summary.preview.png) |

### Editorial Tri-Tone (`editorial-tri-tone`)

Three-color editorial system: dusty pink, mustard cream, and deep burgundy, set in Bricolage + Instrument Serif.
mood: editorial, warm, intentional, moody · formality medium-high · density medium · mixed scheme.

| Template | Use when | Preview |
|---|---|---|
| `editorial-tri-tone-cover.html` | the deck's title slide | ![editorial-tri-tone-cover.html](editorial-tri-tone-cover.preview.png) |
| `editorial-tri-tone-manifesto.html` | a belief or position statement | ![editorial-tri-tone-manifesto.html](editorial-tri-tone-manifesto.preview.png) |
| `editorial-tri-tone-grid.html` | a content slide in this family's system; see the preview for its shape | ![editorial-tri-tone-grid.html](editorial-tri-tone-grid.preview.png) |
| `editorial-tri-tone-stat.html` | one or more big statistics | ![editorial-tri-tone-stat.html](editorial-tri-tone-stat.preview.png) |
| `editorial-tri-tone-timeline.html` | a sequence over time | ![editorial-tri-tone-timeline.html](editorial-tri-tone-timeline.preview.png) |
| `editorial-tri-tone-chart.html` | a bar chart slide | ![editorial-tri-tone-chart.html](editorial-tri-tone-chart.preview.png) |
| `editorial-tri-tone-quote.html` | a quotation with attribution | ![editorial-tri-tone-quote.html](editorial-tri-tone-quote.preview.png) |
| `editorial-tri-tone-closer.html` | a content slide in this family's system; see the preview for its shape | ![editorial-tri-tone-closer.html](editorial-tri-tone-closer.preview.png) |

### Emerald Editorial (`emerald-editorial`)

A magazine-cover business deck: emerald + navy + paper, double-rule masthead ornaments, and a bold Bodoni-style display serif.
mood: editorial, considered, confident, magazine-cover · formality medium-high · density medium · mixed scheme.

| Template | Use when | Preview |
|---|---|---|
| `emerald-editorial-cover.html` | the deck's title slide | ![emerald-editorial-cover.html](emerald-editorial-cover.preview.png) |
| `emerald-editorial-agenda.html` | an agenda or running order | ![emerald-editorial-agenda.html](emerald-editorial-agenda.preview.png) |
| `emerald-editorial-section-opener.html` | a section divider | ![emerald-editorial-section-opener.html](emerald-editorial-section-opener.preview.png) |
| `emerald-editorial-statement-and-three.html` | a statement with three supporting points | ![emerald-editorial-statement-and-three.html](emerald-editorial-statement-and-three.preview.png) |
| `emerald-editorial-data-study.html` | a data study page | ![emerald-editorial-data-study.html](emerald-editorial-data-study.preview.png) |
| `emerald-editorial-process-diagram.html` | a content slide in this family's system; see the preview for its shape | ![emerald-editorial-process-diagram.html](emerald-editorial-process-diagram.preview.png) |
| `emerald-editorial-kpi-grid.html` | a KPI grid | ![emerald-editorial-kpi-grid.html](emerald-editorial-kpi-grid.preview.png) |
| `emerald-editorial-closing.html` | the closing slide | ![emerald-editorial-closing.html](emerald-editorial-closing.preview.png) |

### Long Table (`long-table`)

Warm cream and rust-red supper-club aesthetic with bold uppercase grotesk headlines, Fraunces serifs, and pill-shaped outlined buttons.
mood: warm, intimate, modern, friendly · formality medium · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `long-table-cover.html` | the deck's title slide | ![long-table-cover.html](long-table-cover.preview.png) |
| `long-table-manifesto.html` | a belief or position statement | ![long-table-manifesto.html](long-table-manifesto.preview.png) |
| `long-table-index.html` | a contents or index page | ![long-table-index.html](long-table-index.preview.png) |
| `long-table-featured.html` | a featured item page | ![long-table-featured.html](long-table-featured.preview.png) |
| `long-table-menu.html` | a menu or price list page | ![long-table-menu.html](long-table-menu.preview.png) |
| `long-table-quote.html` | a quotation with attribution | ![long-table-quote.html](long-table-quote.preview.png) |
| `long-table-cal.html` | a calendar or dates page | ![long-table-cal.html](long-table-cal.preview.png) |
| `long-table-closing.html` | the closing slide | ![long-table-closing.html](long-table-closing.preview.png) |

### Mat (`mat`)

Dark sage canvas with bone paper and burnt-orange accent; mid-century modern with wood undertones.
mood: warm-modern, considered, tactile, mid-century · formality medium · density medium · mixed scheme.

| Template | Use when | Preview |
|---|---|---|
| `mat-cover.html` | the deck's title slide | ![mat-cover.html](mat-cover.preview.png) |
| `mat-statement.html` | one big claim, said once, with room around it | ![mat-statement.html](mat-statement.preview.png) |
| `mat-split.html` | text beside an image or panel | ![mat-split.html](mat-split.preview.png) |
| `mat-stats.html` | three or four headline numbers | ![mat-stats.html](mat-stats.preview.png) |
| `mat-quote.html` | a quotation with attribution | ![mat-quote.html](mat-quote.preview.png) |
| `mat-list.html` | a headed list of points | ![mat-list.html](mat-list.preview.png) |
| `mat-compare.html` | a two way comparison | ![mat-compare.html](mat-compare.preview.png) |
| `mat-chart.html` | a bar chart slide | ![mat-chart.html](mat-chart.preview.png) |
| `mat-end.html` | the closing slide | ![mat-end.html](mat-end.preview.png) |

### Monochrome (`monochrome`)

Ivory ledger paper with all-black type; Lora serif headlines, Jost body, no color at all.
mood: restrained, literary, archival, ledger · formality high · density high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `monochrome-cover.html` | the deck's title slide | ![monochrome-cover.html](monochrome-cover.preview.png) |
| `monochrome-chapter.html` | a section divider | ![monochrome-chapter.html](monochrome-chapter.preview.png) |
| `monochrome-statement.html` | one big claim, said once, with room around it | ![monochrome-statement.html](monochrome-statement.preview.png) |
| `monochrome-split.html` | text beside an image or panel | ![monochrome-split.html](monochrome-split.preview.png) |
| `monochrome-stats.html` | three or four headline numbers | ![monochrome-stats.html](monochrome-stats.preview.png) |
| `monochrome-list.html` | a headed list of points | ![monochrome-list.html](monochrome-list.preview.png) |
| `monochrome-compare.html` | a two way comparison | ![monochrome-compare.html](monochrome-compare.preview.png) |
| `monochrome-quote.html` | a quotation with attribution | ![monochrome-quote.html](monochrome-quote.preview.png) |
| `monochrome-dense.html` | a dense two column argument | ![monochrome-dense.html](monochrome-dense.preview.png) |
| `monochrome-chart.html` | a bar chart slide | ![monochrome-chart.html](monochrome-chart.preview.png) |
| `monochrome-diagram.html` | a diagram or model slide | ![monochrome-diagram.html](monochrome-diagram.preview.png) |
| `monochrome-pie.html` | a pie or donut breakdown | ![monochrome-pie.html](monochrome-pie.preview.png) |
| `monochrome-vtimeline.html` | a vertical timeline | ![monochrome-vtimeline.html](monochrome-vtimeline.preview.png) |
| `monochrome-cycle.html` | a cycle or flywheel diagram | ![monochrome-cycle.html](monochrome-cycle.preview.png) |
| `monochrome-pyramid.html` | a pyramid or hierarchy diagram | ![monochrome-pyramid.html](monochrome-pyramid.preview.png) |
| `monochrome-end.html` | the closing slide | ![monochrome-end.html](monochrome-end.preview.png) |

### Neo-Grid Bold (`neo-grid-bold`)

Editorial neo-brutalism with a single neon yellow accent on off-white paper.
mood: confident, punchy, editorial, modern · formality medium · density high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `neo-grid-bold-cover.html` | the deck's title slide | ![neo-grid-bold-cover.html](neo-grid-bold-cover.preview.png) |
| `neo-grid-bold-toc.html` | a contents page | ![neo-grid-bold-toc.html](neo-grid-bold-toc.preview.png) |
| `neo-grid-bold-stats.html` | three or four headline numbers | ![neo-grid-bold-stats.html](neo-grid-bold-stats.preview.png) |
| `neo-grid-bold-features.html` | a features grid | ![neo-grid-bold-features.html](neo-grid-bold-features.preview.png) |
| `neo-grid-bold-chart.html` | a bar chart slide | ![neo-grid-bold-chart.html](neo-grid-bold-chart.preview.png) |
| `neo-grid-bold-section.html` | a section divider | ![neo-grid-bold-section.html](neo-grid-bold-section.preview.png) |
| `neo-grid-bold-quote.html` | a quotation with attribution | ![neo-grid-bold-quote.html](neo-grid-bold-quote.preview.png) |
| `neo-grid-bold-cta.html` | a closing call to action | ![neo-grid-bold-cta.html](neo-grid-bold-cta.preview.png) |
| `neo-grid-bold-consult.html` | a consulting style content page | ![neo-grid-bold-consult.html](neo-grid-bold-consult.preview.png) |
| `neo-grid-bold-chart2.html` | a content slide in this family's system; see the preview for its shape | ![neo-grid-bold-chart2.html](neo-grid-bold-chart2.preview.png) |
| `neo-grid-bold-process2.html` | a content slide in this family's system; see the preview for its shape | ![neo-grid-bold-process2.html](neo-grid-bold-process2.preview.png) |
| `neo-grid-bold-matrix2.html` | a matrix comparison | ![neo-grid-bold-matrix2.html](neo-grid-bold-matrix2.preview.png) |

### People's Platform (`peoples-platform`)

Activist poster energy: blue, orange, red on cream, with Alfa Slab + Caveat Brush.
mood: activist, loud, graphic, honest · formality medium-low · density medium-high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `peoples-platform-cover.html` | the deck's title slide | ![peoples-platform-cover.html](peoples-platform-cover.preview.png) |
| `peoples-platform-toc.html` | a contents page | ![peoples-platform-toc.html](peoples-platform-toc.preview.png) |
| `peoples-platform-manifesto.html` | a belief or position statement | ![peoples-platform-manifesto.html](peoples-platform-manifesto.preview.png) |
| `peoples-platform-pillars.html` | pillars or themes | ![peoples-platform-pillars.html](peoples-platform-pillars.preview.png) |
| `peoples-platform-stat.html` | one or more big statistics | ![peoples-platform-stat.html](peoples-platform-stat.preview.png) |
| `peoples-platform-platform.html` | a platform or offer page | ![peoples-platform-platform.html](peoples-platform-platform.preview.png) |
| `peoples-platform-quote.html` | a quotation with attribution | ![peoples-platform-quote.html](peoples-platform-quote.preview.png) |
| `peoples-platform-timeline.html` | a sequence over time | ![peoples-platform-timeline.html](peoples-platform-timeline.preview.png) |
| `peoples-platform-compare.html` | a two way comparison | ![peoples-platform-compare.html](peoples-platform-compare.preview.png) |
| `peoples-platform-close.html` | the closing slide | ![peoples-platform-close.html](peoples-platform-close.preview.png) |

### Pin & Paper (`pin-and-paper`)

Yellow paper with safety-pin illustrations, ink-blue handwritten Caveat, paper-grain texture.
mood: crafted, handmade, warm, thoughtful · formality medium · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `pin-and-paper-cover.html` | the deck's title slide | ![pin-and-paper-cover.html](pin-and-paper-cover.preview.png) |
| `pin-and-paper-agenda.html` | an agenda or running order | ![pin-and-paper-agenda.html](pin-and-paper-agenda.preview.png) |
| `pin-and-paper-notes.html` | a content slide in this family's system; see the preview for its shape | ![pin-and-paper-notes.html](pin-and-paper-notes.preview.png) |
| `pin-and-paper-sec.html` | a section divider | ![pin-and-paper-sec.html](pin-and-paper-sec.preview.png) |
| `pin-and-paper-notice.html` | a content slide in this family's system; see the preview for its shape | ![pin-and-paper-notice.html](pin-and-paper-notice.preview.png) |
| `pin-and-paper-chart.html` | a bar chart slide | ![pin-and-paper-chart.html](pin-and-paper-chart.preview.png) |
| `pin-and-paper-process.html` | a process in steps | ![pin-and-paper-process.html](pin-and-paper-process.preview.png) |
| `pin-and-paper-matrix.html` | a two by two matrix or grid comparison | ![pin-and-paper-matrix.html](pin-and-paper-matrix.preview.png) |
| `pin-and-paper-stats.html` | three or four headline numbers | ![pin-and-paper-stats.html](pin-and-paper-stats.preview.png) |
| `pin-and-paper-quote.html` | a quotation with attribution | ![pin-and-paper-quote.html](pin-and-paper-quote.preview.png) |
| `pin-and-paper-cta.html` | a closing call to action | ![pin-and-paper-cta.html](pin-and-paper-cta.preview.png) |

### Pink Script (`pink-script`)

Black canvas, hot pink accent, pearl-cream paper, Instrument Serif headlines: late-night editorial luxury.
mood: nocturnal, moody, intentional, luxe · formality medium-high · density low · dark scheme.

| Template | Use when | Preview |
|---|---|---|
| `pink-script-cover.html` | the deck's title slide | ![pink-script-cover.html](pink-script-cover.preview.png) |
| `pink-script-toc.html` | a contents page | ![pink-script-toc.html](pink-script-toc.preview.png) |
| `pink-script-stats.html` | three or four headline numbers | ![pink-script-stats.html](pink-script-stats.preview.png) |
| `pink-script-section.html` | a section divider | ![pink-script-section.html](pink-script-section.preview.png) |
| `pink-script-chart.html` | a bar chart slide | ![pink-script-chart.html](pink-script-chart.preview.png) |
| `pink-script-process.html` | a process in steps | ![pink-script-process.html](pink-script-process.preview.png) |
| `pink-script-matrix.html` | a two by two matrix or grid comparison | ![pink-script-matrix.html](pink-script-matrix.preview.png) |
| `pink-script-quote.html` | a quotation with attribution | ![pink-script-quote.html](pink-script-quote.preview.png) |
| `pink-script-cta.html` | a closing call to action | ![pink-script-cta.html](pink-script-cta.preview.png) |

### Playful (`playful`)

Sun-warm peach background with Syne display: a friendly indie launch deck.
mood: warm, approachable, indie, friendly · formality low · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `playful-1.html` | a content slide; see the preview for its shape | ![playful-1.html](playful-1.preview.png) |
| `playful-2.html` | a content slide; see the preview for its shape | ![playful-2.html](playful-2.preview.png) |
| `playful-3.html` | a content slide; see the preview for its shape | ![playful-3.html](playful-3.preview.png) |
| `playful-4.html` | a content slide; see the preview for its shape | ![playful-4.html](playful-4.preview.png) |
| `playful-5.html` | a content slide; see the preview for its shape | ![playful-5.html](playful-5.preview.png) |
| `playful-6.html` | a content slide; see the preview for its shape | ![playful-6.html](playful-6.preview.png) |
| `playful-7.html` | a content slide; see the preview for its shape | ![playful-7.html](playful-7.preview.png) |
| `playful-8.html` | a content slide; see the preview for its shape | ![playful-8.html](playful-8.preview.png) |
| `playful-9.html` | a content slide; see the preview for its shape | ![playful-9.html](playful-9.preview.png) |
| `playful-10.html` | a content slide; see the preview for its shape | ![playful-10.html](playful-10.preview.png) |

### Raw Grid (`raw-grid`)

Neo-brutalist deck with thick borders, offset shadows, and a pink/sage/ink palette.
mood: raw, punchy, energetic, confident · formality medium-low · density high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `raw-grid-s1.html` | a content slide; see the preview for its shape | ![raw-grid-s1.html](raw-grid-s1.preview.png) |
| `raw-grid-s2.html` | a content slide; see the preview for its shape | ![raw-grid-s2.html](raw-grid-s2.preview.png) |
| `raw-grid-s3.html` | a content slide; see the preview for its shape | ![raw-grid-s3.html](raw-grid-s3.preview.png) |
| `raw-grid-s4.html` | a content slide; see the preview for its shape | ![raw-grid-s4.html](raw-grid-s4.preview.png) |
| `raw-grid-s5.html` | a content slide; see the preview for its shape | ![raw-grid-s5.html](raw-grid-s5.preview.png) |
| `raw-grid-s6.html` | a content slide; see the preview for its shape | ![raw-grid-s6.html](raw-grid-s6.preview.png) |
| `raw-grid-s7.html` | a content slide; see the preview for its shape | ![raw-grid-s7.html](raw-grid-s7.preview.png) |
| `raw-grid-s8.html` | a content slide; see the preview for its shape | ![raw-grid-s8.html](raw-grid-s8.preview.png) |
| `raw-grid-table.html` | a content slide; see the preview for its shape | ![raw-grid-table.html](raw-grid-table.preview.png) |
| `raw-grid-s10.html` | a content slide; see the preview for its shape | ![raw-grid-s10.html](raw-grid-s10.preview.png) |

### Retro Windows (`retro-windows`)

Windows 95 chrome: gray title bars, MS Sans Serif, pixel typography, full nostalgia.
mood: nostalgic, retro, geeky, playful · formality low · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `retro-windows-quarterly-overview.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-quarterly-overview.html](retro-windows-quarterly-overview.preview.png) |
| `retro-windows-slide-2.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-slide-2.html](retro-windows-slide-2.preview.png) |
| `retro-windows-slide-3.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-slide-3.html](retro-windows-slide-3.preview.png) |
| `retro-windows-slide-5.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-slide-5.html](retro-windows-slide-5.preview.png) |
| `retro-windows-slide-8.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-slide-8.html](retro-windows-slide-8.preview.png) |
| `retro-windows-slide-9.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-slide-9.html](retro-windows-slide-9.preview.png) |
| `retro-windows-thank-you-for-watching.html` | a content slide in this family's system; see the preview for its shape | ![retro-windows-thank-you-for-watching.html](retro-windows-thank-you-for-watching.preview.png) |
| `retro-windows-slide-4` | NOT CONVERTED: slide is a <canvas> chart drawn by the Chart.js runtime; no static form upstream | no preview |
| `retro-windows-slide-6` | NOT CONVERTED: slide is a <canvas> chart drawn by the Chart.js runtime; no static form upstream | no preview |
| `retro-windows-slide-7` | NOT CONVERTED: slide is a <canvas> chart drawn by the Chart.js runtime; no static form upstream | no preview |

### Retro Zine (`retro-zine`)

Beige paper with green accent and Bebas Neue + Caveat: a riso-printed zine in HTML form.
mood: crafted, lo-fi, underground, warm-retro · formality medium-low · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `retro-zine-hero.html` | an opening hero slide | ![retro-zine-hero.html](retro-zine-hero.preview.png) |
| `retro-zine-split.html` | text beside an image or panel | ![retro-zine-split.html](retro-zine-split.preview.png) |
| `retro-zine-statement.html` | one big claim, said once, with room around it | ![retro-zine-statement.html](retro-zine-statement.preview.png) |
| `retro-zine-grid.html` | a content slide in this family's system; see the preview for its shape | ![retro-zine-grid.html](retro-zine-grid.preview.png) |
| `retro-zine-visual.html` | a content slide in this family's system; see the preview for its shape | ![retro-zine-visual.html](retro-zine-visual.preview.png) |
| `retro-zine-editorial.html` | a log, diary or stat grid page | ![retro-zine-editorial.html](retro-zine-editorial.preview.png) |
| `retro-zine-numbers.html` | a numbers page | ![retro-zine-numbers.html](retro-zine-numbers.preview.png) |
| `retro-zine-collage.html` | a content slide in this family's system; see the preview for its shape | ![retro-zine-collage.html](retro-zine-collage.preview.png) |
| `retro-zine-rsvp.html` | a content slide in this family's system; see the preview for its shape | ![retro-zine-rsvp.html](retro-zine-rsvp.preview.png) |
| `retro-zine-closing.html` | the closing slide | ![retro-zine-closing.html](retro-zine-closing.preview.png) |

### Sakura Chroma (`sakura-chroma`)

Vintage Japanese cassette-package aesthetic: cream paper, diagonal rainbow ribbons, condensed bold type, JIS-style spec checkboxes.
mood: retro, playful, kawaii-tech, warm · formality low · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `sakura-chroma-cover.html` | the deck's title slide | ![sakura-chroma-cover.html](sakura-chroma-cover.preview.png) |
| `sakura-chroma-manifesto.html` | a belief or position statement | ![sakura-chroma-manifesto.html](sakura-chroma-manifesto.preview.png) |
| `sakura-chroma-catalogue.html` | a content slide in this family's system; see the preview for its shape | ![sakura-chroma-catalogue.html](sakura-chroma-catalogue.preview.png) |
| `sakura-chroma-stripe.html` | a content slide in this family's system; see the preview for its shape | ![sakura-chroma-stripe.html](sakura-chroma-stripe.preview.png) |
| `sakura-chroma-data.html` | a data led slide | ![sakura-chroma-data.html](sakura-chroma-data.preview.png) |
| `sakura-chroma-quote.html` | a quotation with attribution | ![sakura-chroma-quote.html](sakura-chroma-quote.preview.png) |
| `sakura-chroma-cal.html` | a calendar or dates page | ![sakura-chroma-cal.html](sakura-chroma-cal.preview.png) |
| `sakura-chroma-colophon.html` | credits and colophon | ![sakura-chroma-colophon.html](sakura-chroma-colophon.preview.png) |

### Scatterbrain (`scatterbrain`)

Post-it inspired: pastel sticky notes, Caveat handwriting, Shrikhand and Zilla Slab type stack.
mood: playful, creative, warm, messy-on-purpose · formality low · density high · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `scatterbrain-title.html` | the deck's title slide | ![scatterbrain-title.html](scatterbrain-title.preview.png) |
| `scatterbrain-big-statement.html` | a content slide in this family's system; see the preview for its shape | ![scatterbrain-big-statement.html](scatterbrain-big-statement.preview.png) |
| `scatterbrain-two-column.html` | two column text | ![scatterbrain-two-column.html](scatterbrain-two-column.preview.png) |
| `scatterbrain-chart-data.html` | a content slide in this family's system; see the preview for its shape | ![scatterbrain-chart-data.html](scatterbrain-chart-data.preview.png) |
| `scatterbrain-three-features.html` | a content slide in this family's system; see the preview for its shape | ![scatterbrain-three-features.html](scatterbrain-three-features.preview.png) |
| `scatterbrain-timeline.html` | a sequence over time | ![scatterbrain-timeline.html](scatterbrain-timeline.preview.png) |
| `scatterbrain-image-text.html` | a content slide in this family's system; see the preview for its shape | ![scatterbrain-image-text.html](scatterbrain-image-text.preview.png) |
| `scatterbrain-data-diagram.html` | a content slide in this family's system; see the preview for its shape | ![scatterbrain-data-diagram.html](scatterbrain-data-diagram.preview.png) |
| `scatterbrain-comparison.html` | a content slide in this family's system; see the preview for its shape | ![scatterbrain-comparison.html](scatterbrain-comparison.preview.png) |
| `scatterbrain-title-2.html` | the deck's title slide | ![scatterbrain-title-2.html](scatterbrain-title-2.preview.png) |

### Soft Editorial (`soft-editorial`)

Cormorant Garamond serif on warm paper with sage, blush, and lemon accents.
mood: literary, elegant, quiet, warm-classical · formality high · density low · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `soft-editorial-cover.html` | the deck's title slide | ![soft-editorial-cover.html](soft-editorial-cover.preview.png) |
| `soft-editorial-foreword.html` | an opening foreword | ![soft-editorial-foreword.html](soft-editorial-foreword.preview.png) |
| `soft-editorial-method.html` | a method or approach page | ![soft-editorial-method.html](soft-editorial-method.preview.png) |
| `soft-editorial-insights.html` | findings or insights | ![soft-editorial-insights.html](soft-editorial-insights.preview.png) |
| `soft-editorial-closer.html` | a content slide in this family's system; see the preview for its shape | ![soft-editorial-closer.html](soft-editorial-closer.preview.png) |
| `soft-editorial-numbers.html` | a numbers page | ![soft-editorial-numbers.html](soft-editorial-numbers.preview.png) |
| `soft-editorial-quote.html` | a quotation with attribution | ![soft-editorial-quote.html](soft-editorial-quote.preview.png) |
| `soft-editorial-next.html` | next steps | ![soft-editorial-next.html](soft-editorial-next.preview.png) |
| `soft-editorial-consult.html` | a consulting style content page | ![soft-editorial-consult.html](soft-editorial-consult.preview.png) |
| `soft-editorial-chart.html` | a bar chart slide | ![soft-editorial-chart.html](soft-editorial-chart.preview.png) |
| `soft-editorial-process.html` | a process in steps | ![soft-editorial-process.html](soft-editorial-process.preview.png) |
| `soft-editorial-matrix.html` | a two by two matrix or grid comparison | ![soft-editorial-matrix.html](soft-editorial-matrix.preview.png) |

### Stencil Tablet (`stencil-tablet`)

Bone paper with stencil-cut headlines and a six-color earth palette: archaeology meets brand.
mood: archival, earthy, tactile, considered · formality medium-high · density medium · light scheme.

| Template | Use when | Preview |
|---|---|---|
| `stencil-tablet-cover.html` | the deck's title slide | ![stencil-tablet-cover.html](stencil-tablet-cover.preview.png) |
| `stencil-tablet-agenda.html` | an agenda or running order | ![stencil-tablet-agenda.html](stencil-tablet-agenda.preview.png) |
| `stencil-tablet-princ.html` | principles | ![stencil-tablet-princ.html](stencil-tablet-princ.preview.png) |
| `stencil-tablet-sec.html` | a section divider | ![stencil-tablet-sec.html](stencil-tablet-sec.preview.png) |
| `stencil-tablet-consult.html` | a consulting style content page | ![stencil-tablet-consult.html](stencil-tablet-consult.preview.png) |
| `stencil-tablet-chart.html` | a bar chart slide | ![stencil-tablet-chart.html](stencil-tablet-chart.preview.png) |
| `stencil-tablet-process.html` | a process in steps | ![stencil-tablet-process.html](stencil-tablet-process.preview.png) |
| `stencil-tablet-matrix.html` | a two by two matrix or grid comparison | ![stencil-tablet-matrix.html](stencil-tablet-matrix.preview.png) |
| `stencil-tablet-stats.html` | three or four headline numbers | ![stencil-tablet-stats.html](stencil-tablet-stats.preview.png) |
| `stencil-tablet-quote.html` | a quotation with attribution | ![stencil-tablet-quote.html](stencil-tablet-quote.preview.png) |
| `stencil-tablet-cta.html` | a closing call to action | ![stencil-tablet-cta.html](stencil-tablet-cta.preview.png) |

### Studio (`studio`)

Black canvas with electric-yellow type; high-voltage design studio aesthetic.
mood: electric, bold, graphic, design-led · formality medium · density medium · dark scheme.

| Template | Use when | Preview |
|---|---|---|
| `studio-cover.html` | the deck's title slide | ![studio-cover.html](studio-cover.preview.png) |
| `studio-chapter.html` | a section divider | ![studio-chapter.html](studio-chapter.preview.png) |
| `studio-statement.html` | one big claim, said once, with room around it | ![studio-statement.html](studio-statement.preview.png) |
| `studio-split.html` | text beside an image or panel | ![studio-split.html](studio-split.preview.png) |
| `studio-stats.html` | three or four headline numbers | ![studio-stats.html](studio-stats.preview.png) |
| `studio-list.html` | a headed list of points | ![studio-list.html](studio-list.preview.png) |
| `studio-quote.html` | a quotation with attribution | ![studio-quote.html](studio-quote.preview.png) |
| `studio-compare.html` | a two way comparison | ![studio-compare.html](studio-compare.preview.png) |
| `studio-chapter-2.html` | a section divider | ![studio-chapter-2.html](studio-chapter-2.preview.png) |
| `studio-statement-2.html` | one big claim, said once, with room around it | ![studio-statement-2.html](studio-statement-2.preview.png) |
| `studio-chart.html` | a bar chart slide | ![studio-chart.html](studio-chart.preview.png) |
| `studio-end.html` | the closing slide | ![studio-end.html](studio-end.preview.png) |

### Vellum (`vellum`)

Deep navy canvas with warm-yellow Cormorant serifs and a single dusty teal accent. A quiet, scholarly aesthetic.
mood: scholarly, literary, considered, quiet · formality high · density low · dark scheme.

| Template | Use when | Preview |
|---|---|---|
| `vellum-cover.html` | the deck's title slide | ![vellum-cover.html](vellum-cover.preview.png) |
| `vellum-statement.html` | one big claim, said once, with room around it | ![vellum-statement.html](vellum-statement.preview.png) |
| `vellum-text.html` | a content slide in this family's system; see the preview for its shape | ![vellum-text.html](vellum-text.preview.png) |
| `vellum-stats.html` | three or four headline numbers | ![vellum-stats.html](vellum-stats.preview.png) |
| `vellum-list.html` | a headed list of points | ![vellum-list.html](vellum-list.preview.png) |
| `vellum-quote.html` | a quotation with attribution | ![vellum-quote.html](vellum-quote.preview.png) |
| `vellum-compare.html` | a two way comparison | ![vellum-compare.html](vellum-compare.preview.png) |
| `vellum-chart.html` | a bar chart slide | ![vellum-chart.html](vellum-chart.preview.png) |
| `vellum-end.html` | the closing slide | ![vellum-end.html](vellum-end.preview.png) |
