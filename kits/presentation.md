# Kit: a work presentation

Use for a deck that has to land a decision, a plan, a result or an
argument at work: board updates, proposals, reviews, pitches,
strategy. Every frame is one slide, `landscape`, in the order the
audience meets them.

The board has no speaker. A live deck can be sparse because a person
fills the gaps; a board deck must explain itself. That is the one
adaptation that governs everything below.

## The visual source is the library

What slides look like no longer comes from this kit. Build each
slide by filling a template from `library/presentation/`; that
folder's `INDEX.md` is the filling guide, organised by family,
with a preview, the content shape each template is for, and its
MUST and NEVER rules. The library now holds the complete vendored
set, 345 templates across 34 families. Two families are proven on
a real deck: **Signal**, formal, financial and dense, for board
papers and investor decks (proof: boards/northwind-proof); and
**Grove**, warm and editorial, one idea per slide, for narrative
and founder led decks (proof: boards/northwind-proof-2). Reach
for one of those first, one family per deck; the INDEX says when
each fits and names the families still unproven on a full deck.
This kit keeps the content discipline: the content model below,
the order of the argument, what each slide must prove. The
archetypes further down now name content shapes; the library
templates are their worked form.

The library is a floor, not a ceiling. Before assembling, judge:
sketch what you would build freehand for this content, compare it
with the best matching template on fit to the content's shape, the
density it can carry, and finish quality. Use whichever genuinely
wins. If yours wins, build it, mark the frame custom, and note in
one line what it beat and why. If you cannot say concretely why
yours is better, use the template. Beating the library is a
success to record, not an exception to excuse. Do not mix the
library system with the themes and geometry described later in
this kit; those remain for decks built without the library, and
for judging content, not for styling library slides.

## Lock the content model first

- The audience, named as people with a decision to make.
- The decision or action the deck exists to get, in one sentence.
- The governing thought: the whole argument in one sentence, which
  becomes the summary.
- The situation the audience already accepts, the complication that
  makes it unstable, and the question that forces.
- Every number the deck relies on, with its source and date. The
  same number is the same everywhere it appears.

## Sections and frames, in order

1. **The argument on one card**
   - Ghost deck card, markdown, `card`. Written first, before any
     slide is designed: the governing thought, then every slide title
     in order, numbered. Read alone, the titles must tell the whole
     story like a short memo. If they do not, the argument is not
     ready and no slide will save it. Fix it here, where it is cheap.
2. **The deck**
   - Title slide, HTML, `landscape`. Five lines at most: a title that
     states the purpose, not just the topic; who it is for; date,
     owner and status (draft, for decision, final). No decoration
     that is not doing work.
   - Executive summary slide, HTML, `landscape`. Always second,
     written last. Three to five full sentences, each carrying one
     number, ending with the ask. A reader who stops here must be
     able to act.
   - Content slides, HTML, `landscape`, in argument order. Every
     content slide follows the same build:
     - The title is an assertion: a full sentence claim a person
       could disagree with, two lines at most, carrying its key
       number or mechanism. "Market overview" fails. "Mid sized
       firms are the fastest growing segment, up 18 per cent this
       year" passes.
     - The body is one piece of visual evidence that proves the
       title: a chart, a table, a diagram or a picture. Not bullet
       points restating the title.
     - A short takeaway line on the slide, saying what to notice or
       what it means, because there is no speaker to say it.
     - A source line for every number, in the same place on every
       slide.
     - One claim per slide. If the title needs an "and" joining two
       claims, split the slide.
   - Section dividers, HTML, `landscape`, only where the argument
     genuinely turns, and only in decks of ten slides or more; at
     most one per turn, never a run of furniture slides. A divider
     states what its section will establish, not just its name.
     Whether or not dividers are used, every slide carries its
     section name and its number in the same place, so the sequence
     holds together zoomed out.
   - The ask, HTML, `landscape`. The last main slide, never a thank
     you slide. It restates the decision requested and lists the
     next steps, each with an owner and a date.
3. **Appendix**
   - Appendix divider card, markdown, `card`. One line on what the
     appendix holds and who it is for.
   - Appendix slides, HTML, `landscape`. Method, detailed tables,
     extra cuts of the data, grouped by the question each one
     answers, numbering continuous with the main deck. The appendix
     exists so the main deck can stay short; anything a title does
     not need goes here, or is cut.

## Charts

- The comparison chooses the chart. Ranking: sorted horizontal bars.
  Change over time: a line for many periods, columns for few. Parts
  of a whole: a stacked bar; a pie only for two or three slices.
  Spread: a histogram. Relationship: a scatter. Bridge between two
  totals: a waterfall. Exact values: a table. One number: state it
  large, with no chart at all.
- One message per chart. The chart title states the finding, not the
  metric. Labels sit on the data, at the ends of lines and bars; the
  legend is deleted. One accent colour on the series the title is
  about, everything else muted. One reading line under the chart
  saying what to notice.
- No chart junk: no 3D, gradients, heavy gridlines, borders,
  shadows or decorative icons. Bar chart axes start at zero. No
  dual axes; split the chart, or index both series to 100.

## Slide themes: pick one, hold it

This is the Gamma mechanism, restated for an agent with a text
editor: a deck's finish comes from constraint, not from taste
applied slide by slide. Before any slide is drawn, the deck picks
one named theme, a font pairing, a palette with roles, and chart
colours, and every slide is built from it. Nobody re-decides
margins, sizes or colours per slide. If a slide seems to want a
different treatment, the slide is wrong, not the theme.

All themes share one geometry and one type ladder, at the
`landscape` preset (960 x 540):

- Margins: 56 px left and right, 44 px top, 40 px bottom. Content
  width 848 px. Nothing crosses the margins except a full bleed
  photograph on the title and split archetypes.
- Kicker (section name): 11 px, uppercase, letter spacing 0.14em,
  accent colour, at the top left. Slide number in the same style,
  muted, top right. Both in the same place on every slide.
- Assertion title: 30 px display face, weight 700, line height
  1.15, ink, two lines at most.
- Body: 15.5 px, line height 1.5, ink. Takeaway: 15 px, weight 600,
  accent or ink. Source line: 11 px, muted, bottom left, same place
  on every slide that carries a number.
- Stat: 84 px display face, weight 700, accent or ink, tabular
  figures.

The three themes differ only in faces and colours:

- **Showroom.** For a business with a physical product or place:
  kitchens, workshops, hospitality, retail. Display: Fraunces.
  Body: Inter. Paper #faf7f1, ink #262019, muted #6f6455, accent
  clay #b3541e, secondary sage #7d8b6f, hairline #e3dccd. Chart
  series muted #cfc6b8 with the accent on the series the title is
  about. The Northwind Kitchens demo board is built in Showroom.
- **Boardroom.** For finance, operations and corporate decisions.
  Display: Libre Franklin, weight 800. Body: Inter. Paper #ffffff,
  ink #1d2733, muted #64707c, accent deep blue #1f4e79, secondary
  slate #8fa1b3, hairline #dde3e8. Chart series muted #c3cedb,
  accent #1f4e79.
- **Field Notes.** For fieldwork, research and community projects.
  Display and body: Inter, display at weight 800. Paper #f6f7f3,
  ink #22301f, muted #66755f, accent green #2e6b34, secondary ochre
  #c08a2e, hairline #dde2d2. Chart series muted #ccd4c2, accent
  #2e6b34.

Fonts are embedded from the board's `frames/fonts/` folder per the
craft standard in `kits/craft.md`. A theme named in the ghost deck
card is part of the content model: the same theme on every slide,
appendix included (appendix slides may drop to the appendix
density: title 24 px, body 13.5 px, same margins and colours).

## Slide archetypes: classify, then build

Layout variation in good decks is not invention; it is matching.
Name the shape of the slide's content first, then build the
archetype made for that shape, at its exact proportions. Adapt the
content to the geometry, never the geometry to the content. (The
pattern is Presenton's, the open source Gamma alternative: every
layout is a component with a content schema, and generation fills
the schema of the layout it picks. Here the schemas are the "use
when" rules.)

1. **Title.** Use when: the deck opens. Full bleed photograph
   across the whole slide (a real photograph of the subject: the
   showroom, the site, the product), a bottom up scrim in ink at
   55 to 75 percent, and the text block bottom left inside the
   margins: kicker in white at 70 percent, title in the display
   face at 46 px, white, two lines at most, subtitle 17 px white
   at 85 percent, then the meta line (for whom, date, owner,
   status) at 12 px white at 70 percent. No photograph available
   that is honestly the subject: full ground in ink, same text
   block, one accent rule 48 px wide above the title.
2. **Section divider.** Use when: the argument turns, in decks of
   ten slides or more (the kit's divider rule still governs
   whether one exists at all). Full ground in ink. A ghost section
   number in the display face at 150 px, ink lightened 12 percent,
   right side. The section's claim as a statement, display 34 px,
   white, left, vertically centred, three lines at most.
3. **Big number.** Use when: one number and a claim carry the
   slide. Left column, 55 percent: kicker, assertion title, then
   the stat at 84 px in the accent with its label under it at
   15 px. Right column, 45 percent: the supporting evidence as
   three short lines with hairline dividers, or one short
   paragraph. Variant, the stat row: three stats across the
   content width with hairline dividers between, labels under
   each, for a summary slide whose point is the combination.
4. **Split image and text.** Use when: a place, a product or a
   person is the evidence. Photograph bleeds on the right 40
   percent, full height, cropped on purpose. Left 60 percent on
   paper: kicker, assertion title, then the evidence as three to
   five short lines or one paragraph, takeaway at the bottom.
5. **Chart.** Use when: a trend, a ranking or a comparison in
   numbers proves the title. Kicker and assertion title at top,
   the chart drawn in the band from y 150 to y 440 across the full
   content width, values labelled directly on the marks, one
   accent series, muted for the rest, no legend, no axis furniture
   beyond a baseline. Takeaway line under the chart, source line
   bottom left. The chart craft rules in `kits/craft.md` apply in
   full.
6. **Quote.** Use when: a named person's words are the evidence.
   A 48 px accent rule at the left margin, the quote in the
   display face at 29 px, line height 1.3, ink, then the
   attribution at 13 px muted: name, role, where and when they
   said it. Nothing else on the slide except the furniture.
7. **Timeline.** Use when: the content is a sequence of dated
   steps. Assertion title at top. A hairline across the content
   width at mid height, three to five nodes on it, each node a
   dot in the accent, the date above the line at 13 px weight 700,
   the step and its owner below at 14 px. Takeaway at the bottom.
8. **Comparison.** Use when: two options are being weighed.
   Assertion title at top. Two columns of equal width under
   header chips naming the options, the recommended one in the
   accent. Shared row labels down the left of each column in the
   same order, values aligned, hairline between rows. The verdict
   as the takeaway line, not a third column.
9. **Closing ask.** Use when: the deck ends. Full ground in ink.
   Kicker in white at 70 percent. The decision requested as one
   sentence in the display face at 32 px, white. Under it, the
   next steps as a compact list: step, owner, date, in white at 85
   percent with hairline dividers at white 25 percent. The date
   the decision is needed by, in the accent, last.

Every archetype has a worked form in the presentation library
(`library/presentation/INDEX.md`), and the Northwind Kitchens
deck rebuilt from those templates on the `northwind-proof` board
shows them filled with real content. The original Northwind
Kitchens board remains the worked example of the content model:
its argument, its numbers and its sources. Adapt the library
template, not the description alone: open the matching template,
keep its CSS, and change the content.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
slides. The three finish moves that matter most in this category:

- **One theme, no exceptions.** The theme above is picked in the
  ghost deck and held on every slide, appendix included. A deck
  that drifts in margins, sizes or colours between slides reads as
  assembled from different decks, which is the Gamma failure mode
  in reverse: Gamma cannot drift, a Canvas deck can, so the theme
  is a discipline, not a default.
- **One strong visual per slide.** A photograph that is honestly
  the subject, a chart drawn to the craft standard, or a stat at
  full size. A slide whose visual is a table of body text is a
  document page; move it to the appendix.
- **The mechanical check, then the screenshot.** Borrowed from
  decklet, the open source agent deck builder that verifies layout
  before hand off: before reading screenshots, check mechanically
  what can be checked. No text overflows its frame or crosses the
  margins; every type size on a slide is on the ladder above;
  every photograph is a local file that exists; fonts named are
  fonts embedded. Then screenshot every slide and read them at
  full size against the checklist in `kits/craft.md`. A slide that
  looks like a form (label, value, label, value, no dominant
  element) fails, however tidy it is.

## Quality notes

- The glance test: a fresh viewer, shown a slide for about three
  seconds, can say what it claims. One dominant element, clear
  hierarchy, generous white space. If a slide needs a minute of
  reading, it is a document wearing a slide's clothes: move the
  text to the appendix and let the slide carry the claim and the
  evidence.
- Keep on slide text to a few short lines beyond the title, the
  takeaway and the source. The board format tempts long slides;
  resist it the same way a live deck would.
- Rhythm: alternate what is against what could be. The cost of the
  present and the gain of the change should both stay visible
  through the middle of the deck, not appear once each.
- Zoomed out test: at Fit, the titles and captions alone carry the
  argument in order. If a stranger cannot follow the story from the
  titles, rewrite titles before touching any slide design.
- A deck board is usually 8 to 16 slides plus appendix. More than
  that, the argument probably has two decks in it. Split it.

## Resources and guidance

Defaults, not rules. A deck's resources serve one thing: the claim
on each slide being believed at a glance.

- **Images.** One strong photograph per slide, or none. Unsplash
  or Pexels, specific and real: the actual site, the actual team,
  the actual product where possible. A decorative stock photo
  under an assertion title weakens the assertion. If the evidence
  is a chart, there is no photograph on that slide.
- **Icons.** Lucide, drawn large, at most one per idea, always with
  its word beside it. An icon doing the work of a sentence is a
  riddle, not a slide.
- **Type.** Inter or Archivo. Four sizes at most across the whole
  deck: assertion title, body, takeaway, source. If a fifth size
  appears, the hierarchy has failed somewhere and the slide should
  be rebuilt, not resized.
- **Colour.** Three colours: ink, one accent, one muted grey
  family, built on Radix or the Tailwind palette, with contrast
  checked in Adobe Color. The accent belongs to the data the title
  is about. A deck that changes colour scheme between sections is
  telling the audience the argument reset; it did not.
- **Video.** Only when motion is itself the evidence: a process
  running, a before and after, a product in use. Pexels Video for
  stock, an embedded player only as a cited reference to footage
  held elsewhere. Otherwise the still that makes the point, plus
  the takeaway line, wins, and it survives being printed.
- **Layout references.** Michael Alley's assertion evidence
  guidance and sample slides (freely published by Penn State),
  Nancy Duarte's Resonate and slide:ology for structure and
  design discipline, and Storytelling with Data for chart craft.
  The GOV.UK Design System is the model for plain language under
  pressure.
