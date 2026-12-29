# Kit: a brand identity

Use for a new brand, a rebrand, or the identity side of a business
or product idea. An identity is a system, not a logo: the board must
prove the system works, in the world, at every size, in one colour,
with the logo covered up.

## Lock the content model first

- The name, in its exact forms: full name, short form, how it is
  written in a sentence, and the forms that are wrong.
- The problem and the field: who it serves, what exists already, and
  the competitors it will be seen next to.
- Positioning in one sentence, and three to five personality
  attributes, each with its limit: confident, not arrogant; warm,
  not soft. Attributes without limits are decoration.
- The colour values (hex, and CMYK or Pantone where print matters),
  the typefaces and their fallbacks, and the one colour or word
  reserved for the most important signal.

## Sections and frames, in order

1. **Strategy before form**
   - The problem, markdown, `card`. The situation, the audience, the
     field and the competitors, in plain words. No mark appears
     before this card.
   - Positioning and personality, HTML, `card`. The one sentence
     positioning set large, the attributes with their limits, and
     the name shown correctly and incorrectly.
2. **The marks**
   - The suite, HTML, `wide`. Every version of the mark, labelled
     with its job and where it is not used: primary lockup,
     horizontal, stacked, symbol alone, wordmark alone. One job per
     mark. A suite with versions that have no distinct job is one
     mark shown five times.
   - Sizes, HTML, `wide`. The primary mark large, at the size it
     will mostly be seen, and small, in one frame, with the symbol
     proofed at about 96, 32 and 16 pixels. Detail that closes up
     at 16 pixels fails, and the fix is a simplified small size mark,
     not hope.
   - Colour versions, HTML, `wide`. Three versions, mandatory: full
     colour, one colour solid black, and reversed out of the darkest
     brand colour. Shown on white, on a dark ground, on a brand
     colour and over a photograph. The photograph panel may be a
     busy mid tone panel drawn as a stand in, labelled as a stand
     in, since frames carry no external images; the test is contrast
     against a busy ground, not the photograph itself. The mark must
     read in solid black on white before any colour version is
     judged.
   - Clear space and minimum size, image (SVG), `square`. The mark
     with its exclusion zone drawn as a dashed box, the unit measured
     from the mark itself (a letter height, a fraction of the
     mark's width), and the minimum size for each version stated as
     numbers in pixels and millimetres.
   - Misuse, HTML, `wide`. Correct use beside drawn failures:
     stretched, recoloured, rotated, rearranged, shadowed, on a low
     contrast ground, too small. Shown, not listed. Beside the
     failures, what to use instead.
3. **The system**
   - Colour, HTML, `card`. Every colour with a name, a job and its
     values, the proportions they are used in (60, 30, 10 is a sound
     start), and the approved text pairings with their contrast
     stated: 4.5 to 1 for normal text, 3 to 1 for large text.
   - Type, HTML, `card`. The hierarchy set as the real faces will
     set it: headline, subhead, body, caption, each with its size,
     weight and line height as numbers, plus the named fallbacks for
     email, documents and other tools where the brand font will not
     load. In the frame itself the closest locally available face
     stands in; the card names the specified face, and the stand in
     is never presented as the real thing.
   - Device and imagery, HTML, `wide`. The graphic device, the icon
     family (one grid, one stroke weight, one corner radius), and
     photography or illustration direction with a do and a do not
     example. This frame must pass the hidden logo test: with every
     logo covered, it still reads as this brand.
   - Voice, markdown, `card`. Voice traits with what they are not,
     words used and words avoided, the tagline set as it will
     appear, and one before and after rewrite of a real sentence
     the brand will actually send.
4. **In the world**
   - Print and documents, HTML, `wide`. Business card front and
     back, letterhead or invoice, one document cover, at honest
     scale next to each other.
   - Place and packaging, HTML, `wide`. The identity where it will
     be met: a shopfront or sign, packaging, a vehicle or a uniform,
     whichever the brand will really use. Include one item with no
     logo on it at all that still reads as the brand.
   - Digital, HTML, `wide`. App icon, favicon, social avatar shown
     inside a circular crop, and one social post template with real
     words in it. Avatars are judged in the crop, not as squares.
5. **The rulebook in miniature**
   - Guidelines card, markdown, `card`. The system as rules, in this
     order: strategy, logo, colour, type, imagery, voice, layout,
     applications. Rules stated as numbers wherever they can be,
     each with what to do instead when it cannot be followed. Close
     with file formats supplied, font licensing in one line, the
     owner of the identity, and a version and date.

## Quality notes

- A logo shown once, at one size, on one background proves nothing.
  If the board has a hero rendering of the mark and little else, it
  is a poster, not an identity.
- Judge order matters: strategy, then the mark in black, then the
  system, then applications. Colour is the last thing to judge,
  because it can make a weak mark look finished.
- Applications are the proof, and at least four families the brand
  will actually use must appear. Do not invent families it will
  never touch to fill the board.
- Everything agrees: the same colour values on the colour card, the
  applications and the suite; the same name forms everywhere. An
  identity board that breaks its own rules teaches the reader to
  ignore them.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
frames. The three finish moves that matter most in this category:

- **The marks are set in the real faces.** The wordmark and
  lockups use the named display face, embedded, never a system
  stand in: a suite frame set in the wrong serif is a sketch of
  an identity, not the identity. The symbol is drawn with craft:
  consistent geometry, optical corrections, no clip art shapes.
- **Applications are photographed or richly mocked.** The brand
  in the world means a bag on a counter, a sign over a door, a
  cup in a hand. Use real photographs with the marks placed on
  them, or drawn mocks with light, shadow and material. A rounded
  rectangle with the logo centred on it is a placeholder, and the
  frame will read as one.
- **Colour is shown as it will be met.** Colour frames show the
  palette in use (type on ground, ground behind product), with
  the ratios the identity will actually live at, not a row of
  equal swatches. Equal swatches are a specification; the frame
  should also pass as a piece of the brand.

## Resources and guidance

Defaults, not rules. Identity work is where taste is most often
mistaken for method; these defaults keep the board honest.

- **Images.** Kaboompics and Unsplash for the photography the
  identity will live on: interiors, people, product settings for
  the application frames. Shoot or choose sets, not single images:
  an identity is proved by how a family of pictures behaves, and
  the do and do not examples in the imagery frame should come from
  the same sources the real brand would use.
- **Icons.** If the identity includes icons, Lucide or Phosphor,
  redrawn to the brand's one stroke weight and corner radius.
  Borrowed icons that keep their original weight sit next to the
  mark like a borrowed accent.
- **Type.** One distinctive display face and one quiet text face:
  Fraunces is the strong free display default, Inter the text
  default. Fontshare faces such as Clash Display or Satoshi may be
  named as the specification where their character is the point,
  but their files must not be embedded in frames (their licence
  forbids handing the files on); build frames in an open family
  and let the type card carry the named choice.
- **Colour.** Explore in Coolors or Color Hunt, then stop
  exploring: fix the palette as a working scale in the Radix
  manner, each colour with steps, a name, a job and checked
  contrast numbers. A palette that only exists as four swatches
  from a gallery is a mood, not a system.
- **Video.** Rarely, and only as behaviour: how the mark arrives,
  how the device moves, in the digital frame. If the identity has
  no motion behaviour in real life, the board does not invent one.
- **Layout references.** Real brand guideline documents are the
  canon; many large organisations publish theirs. Study two before
  building the rulebook card, and match their order and their habit
  of stating rules as numbers. The BBC GEL and GOV.UK design
  systems are free worked examples of identity as rules.

## The library slice

There is no template library for brand identity, and this kit
does not pretend otherwise. `library/brand-identity/INDEX.md`
holds what the library has for this category: the brand board
contents checklist (the mark, its construction, clearspace,
minimum size and misuse set, colour in HEX, RGB and CMYK,
type, supporting system, applications and voice), mined from
the page inventories of existing brand kit templates. Work
the checklist for every brand board and record the lines that
do not apply, with reasons, in the board's notes. Everything
above in this kit still governs how the board is made; the
checklist disciplines what it must contain.

## Library stock, added 29 Dec 2026

The brand library now holds its first real template beside
the checklist: the brand book from brand-book-studio (MIT),
converted in `library/brand-identity/brand-book/`, a variable
driven book of pages (cover, voice, colour, type, mark,
pieces, closing) indexed in that folder's `INDEX.md`. The
library is a floor, not a ceiling: before assembling, judge
your freehand sketch against the template on fit, density and
finish, use whichever genuinely wins, and if yours wins mark
the frame custom and note in one line what it beat and why.
The checklist still decides what the board contains.
