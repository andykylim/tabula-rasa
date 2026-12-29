# Brand identity slice: index

**Status: checklist only. There are no templates in this
folder, deliberately.**

The external research (`docs/external-templates-research.md`)
found no credible open template for brand identity. What it
found worth mining was the page inventory of two existing
brand kit templates, and that inventory is the checklist
below. A brand board is complete when every line is either
built or consciously marked not applicable, with the reason
in the board's notes. Sources: `SOURCES.md` in this folder.

## The brand board contents checklist

**The mark**

- [ ] Primary logo or wordmark, shown at presentation size
- [ ] Construction grid: the geometry the mark is built from,
  drawn over it
- [ ] Clearspace: the exclusion zone around the mark, stated
  in a unit taken from the mark itself
- [ ] Minimum size: the smallest the mark may appear, in print
  and on screen, shown at that size
- [ ] Misuse set: the mark stretched, recoloured, outlined,
  drop shadowed, on a clashing ground, each shown and marked
  wrong
- [ ] Secondary and small use versions, if the identity has
  them: stacked, icon only, single colour

**Colour**

- [ ] Each colour with its name and its values in HEX, RGB
  and CMYK
- [ ] Tints and shades of each colour, shown as a stepped row
- [ ] Pairings: which text colour sits on which ground, with
  the combinations that are not allowed

**Type**

- [ ] Display face and text face, each shown set in its own
  alphabet and figures
- [ ] The scale the identity uses, and which face takes
  headlines, which takes body, which takes captions
- [ ] Fallbacks for documents and web, named

**Supporting system**

- [ ] Pattern or texture, shown at full size and in use
- [ ] Icon or illustration style, if the identity has one,
  shown as a set, not a single example
- [ ] Photography direction: the kind of pictures the brand
  uses, with examples, and the kind it does not

**Applications**

- [ ] Stationery: business card and letterhead, or their
  modern equivalents
- [ ] The mark in the wild: signage, packaging, a vehicle, a
  screen, whichever the subject actually touches, at least two
- [ ] Social and avatar treatments, if the brand publishes

**Voice**

- [ ] Tone of voice in one frame: three short passages in the
  brand's voice beside the same passages written plainly, so
  the difference is visible

## MUST and NEVER

- MUST work the checklist per board and record the not
  applicable lines, with reasons, in the board's notes. A
  brand board missing construction, clearspace or misuse
  frames is a logo presentation, not an identity.
- MUST give colour values in all three systems (HEX, RGB,
  CMYK). An identity that cannot be printed cannot be handed
  over.
- NEVER present an invented brand template as a system. There
  is no layout system for brand boards in this library; the
  checklist disciplines the contents, the kit and the craft
  standard discipline the making.
- NEVER copy the source templates' own example brands,
  layouts or wording. Only their inventory was mined.

## The first template: brand-book/ (added 29 Dec 2026)

This folder now holds one real template as well as the
checklist above: `brand-book/brand-book.html`, converted from
brand-book-studio's brand book template (MIT; provenance in
`SOURCES.md`, licence text in `LICENSE-brand-book-studio`).

The checklist above still decides what a brand board
contains. The template is one proven way to lay those contents
out as a book of pages: cover, contents, position, voice,
colour, type, the mark, the working pieces, closing. It is a
floor, not a ceiling. Before assembling, judge: sketch what
you would build freehand for this brand, compare it with the
template on fit to the content's shape, the density it can
carry, and finish quality. Use whichever genuinely wins. If
yours wins, build it, mark the frame custom, and note in one
line what it beat and why. If you cannot say concretely why
yours is better, use the template. Beating the library is a
success to record, not an exception to excuse.

### brand-book/brand-book.html

Family: brand book (Brand Book Studio), one file, nine pages
stacked as screen pages at the template's own page size.
Use when: the identity is settled enough to be handed over
as a book, and the board wants the handover document itself
as frames.
Slots: the `:root` variables (five colours, display and body
families) are the brand; then per page the words, the
swatches with names and hex values, the type specimens, the
mark as inline SVG with its variations, and the component
examples.
- MUST set the variables first and let the pages follow. The
  template's discipline is that every page reads from the
  same five colours and two families; a page that needs a
  sixth colour is a page to redesign, not to override.
- MUST write every heading fresh for the brand, in its
  register. The upstream template's own header forbids
  reusing its assembly and stock headings; the demo book
  here (Northfern Studio, a fictional garden practice) is an
  assembly made for this library, not a plan to copy.
- MUST replace the demo mark, palette and words entirely.
  A frame still saying Northfern is an unfinished frame.
- NEVER present the template's page order as the brand's
  own system. The order serves this book; another brand may
  need the mark before the voice, or no contents page at all.
- NEVER drop the checklist items the template has no page
  for (construction grid, minimum size shown at size, tint
  rows, CMYK values). Build those as extra pages in the
  template's CSS, or as custom frames beside it.
