# Magazine slice: index

**Status: guidance only. There are no templates in this
folder, deliberately.**

The external research (`docs/external-templates-research.md`)
found nothing in the open template world for magazine covers
or spreads. The two genuine sources it did find cover article
typography, and they are distilled below as fillable rules.
Covers and spreads take their bar from real published
magazines, named on the board, not from anything in this
library. Sources and licences: `SOURCES.md` in this folder.

## Article typography: the distilled rules

From Tufte CSS (the Edward Tufte book design system) and
Gutenberg (a typographic starter kit). Fill the blanks from
the board subject's own choices, then hold every article frame
to the filled values.

**Scale**

- Body size: ______ px (print features usually 17 to 21).
- Modular scale ratio: ______ (1.25 and 1.333 are the common
  choices). Every heading size is a step on this scale from
  the body size, never a free number.
- Caption and margin note size: two steps down from body.

**Measure and rhythm**

- Line length: 45 to 75 characters. A column wider than that
  gets a second column or a margin, not longer lines.
- Body line height: 1.4 to 1.6 times the body size, and every
  vertical gap on the page is a multiple of it (the baseline
  rhythm). Headings take their margins from the same rhythm.

**Notes and figures (Tufte)**

- Use sidenotes and margin notes where the page has a margin
  for them, instead of footnotes the reader must travel to.
- Figures may run into the margin or full width when the image
  earns it; captions sit in the margin beside the figure, not
  under it.
- Links carry no underline. Colour or weight marks them, as in
  print. (On paper there are no links; on the web version of a
  magazine frame, keep the print rule and let the colour work.)
- A new thought or section may open with its first words in
  small caps, Tufte's convention, instead of a dropped capital
  and a rule.

**Texture**

- One text face, one display face. The display face is for
  headlines, standfirsts and pull quotes only.
- Pull quotes are set in the display face at a scale step, and
  quote the article's own words, never a paraphrase.

## Covers and spreads

No rule in this file makes a cover. For a cover or spread
frame:

- Name the published issues the frame is judged against, in
  the board's notes, before the frame is built.
- Build against them directly: masthead behaviour, cover line
  count and placement, how the photograph is cropped and what
  it is allowed to cover.
- If a frame cannot be held against a named real issue, it is
  not finished, whatever it looks like on its own.

The internal example is the Slow Post demo board, built before
this library existed. Treat it as a board that followed these
rules by hand, not as a template to copy.

## MUST and NEVER

- MUST fill the blanks above for each magazine board and cite
  the filled values in the board's notes.
- MUST name the real issues a cover or spread is judged
  against.
- NEVER present a home-made cover layout as a system. There is
  no magazine layout system in this library, and inventing one
  quietly is exactly the failure this folder exists to prevent.
- NEVER underline links in a magazine frame.

## The Ghost shelf (added 29 Dec 2026)

This folder now holds real templates as well as the guidance
above: seven frames in `ghost/`, harvested from Ghost's three
official themes. The typography rules above still govern
article frames built by hand; the Ghost frames are the
library's stock for a magazine that wants a proven publication
system rather than a bespoke one.

The library is a floor, not a ceiling. Before assembling,
judge: sketch what you would build freehand for this content,
compare it with the best matching template on fit to the
content's shape, the density it can carry, and finish quality.
Use whichever genuinely wins. If yours wins, build it, mark
the frame custom, and note in one line what it beat and why.
If you cannot say concretely why yours is better, use the
template. Beating the library is a success to record, not an
exception to excuse. A custom cover or spread built under
this protocol is still judged against named published issues,
per the covers section above; the protocol changes where the
layout comes from, not the bar it is held to.

### ghost/source-home.html, ghost/source-article.html, ghost/source-archive.html

Family: Source, Ghost's magazine theme (MIT).
Use when: a considered magazine or review with a featured
lead, a running latest list and topic archives.
Slots: the publication name, nav, the lead story (tag, title,
excerpt, author, date, photograph), three secondary stories,
the latest list, the signup footer.
MUST keep Source's card structure and its Inter and EB
Garamond pairing. NEVER restyle the cards ad hoc; Source's
restraint is the design.

### ghost/headline-home.html, ghost/headline-article.html

Family: Headline, Ghost's news theme (MIT).
Use when: a news led publication where the latest story runs
large and the rest follow as a topic grid.
Slots: the masthead name and sections, the lead story, two
following stories, the standfirst and body on the article
frame.
MUST keep the pagehead and the large first card. NEVER soften
the news grid into a magazine grid; use Source for that.

### ghost/ruby-home.html, ghost/ruby-article.html

Family: Ruby, Ghost's classic personal magazine theme (MIT).
Use when: a warm, personal journal or small magazine, one
voice, a card feed of posts.
Slots: the journal name and sections, three post cards
(photograph, tag, title, excerpt, author), the article body.
MUST keep Ruby's soft shadowed cards and Lora body. NEVER
add a news grid or a signup wall; Ruby's register is a
person writing, not an institution publishing.

All seven frames: the words and pictures are demo content
written for the frames (three fictional publications: The
Meridian Review, The Morning Headline, Fieldnotes). A board
built from a Ghost frame replaces all of them with its
subject's own. Provenance and conversion notes: `SOURCES.md`.
