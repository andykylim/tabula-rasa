# Kit: a magazine

Use for a magazine concept, a relaunch, or a new issue of an existing
title. Print first; a digital edition follows the same structure.

## Lock the content model first

Before any frame is drawn, fix these and use them everywhere:

- Title, issue number, cover date, price, and how often it appears.
- The reader in one sentence, and the promise the magazine makes them.
- The cover story, and the full feature list with page numbers.
- The departments (the recurring sections) and their names.
- The grid: trim size, margins, column count and gutter. Twelve
  columns is the workhorse. Body type size and leading, from which
  the baseline grid is derived.
- Two type families on the page, three on the board at most:
  display, text, and a plain grotesque for furniture (captions,
  folios, listings) if the design needs one. Name which roles each
  one plays.
- The fixed pages and where they sit: contents, editor's letter,
  subscribe page, next issue page, last page, with their page
  numbers. A board whose contents and flatplan disagree about the
  fixed pages has not locked its model.
- The house rule on pictures: photography led, illustration led, or
  a stated mix, and what each is used for.

If the page numbers on the contents, the flatplan and the feature
frames do not agree, the board is wrong. Check them last, together.

## Sections and frames, in order

Board order is reading order. A person should be able to read the
board top to bottom the way a reader reads the issue.

1. **The cover**
   - Cover, image (SVG) or HTML, `tall`. One frame, alone on its
     row, hero sized. It must contain: the masthead at the top, in
     the position and proportions it will keep every issue; one
     dominant image with a clear focal point; three to five cover
     lines, the main one tied to the image and clearly the largest,
     the rest specific promises with a benefit, a number, a name or
     a question; and the furniture of a real cover: issue number,
     cover date, price and a barcode.
   - The cover must not contain: a second competing image, a cover
     line crossing a face, more than five lines, or a line promising
     a feature that does not appear on this board. Reserve the
     barcode corner before any cover line is placed near it; the
     barcode is not movable at the end.
2. **Front of book**
   - Contents spread, HTML, `wide`. Every item that appears on the
     board, grouped under the department names, each with its page
     number, a headline and one selling line. Reuse a strong picture
     from inside. Page numbers must match the flatplan exactly.
   - Editor's letter and staff box, markdown or HTML, `card`. The
     letter is signed by a named editor, says why this issue and why
     now, and points to two or three named pieces inside. The staff
     box lists real roles and names: editor, art director,
     contributors, publisher, and how to subscribe or get in touch.
3. **Features**
   - Feature opener spread, HTML, `wide`. The cover story opening as
     a spread, not a page: one picture leads, with kicker, headline
     and a standfirst of one or two sentences stating the angle.
     Nothing important in the gutter.
   - Feature article spread, HTML, `wide`. The same feature, one
     spread later, with the full furniture working: byline, body
     text with a drop cap, a crosshead, one pull quote taken word for
     word from the article text on the spread, a captioned picture,
     and a folio (page number and title) at the foot.
   - Second feature spread, HTML, `wide`. A different feature with a
     deliberately different treatment, for example picture led where
     the first was type led, so the board proves pacing, not one
     trick repeated.
4. **Back of book**
   - Department pages, HTML, `wide`. One spread of the recurring
     back of book material the title lives on: reviews, listings, a
     service column. Short, dense, useful, in the same grid. If the
     departments will not share one spread at a readable size, give
     the strongest department the spread and let the contents and
     the flatplan carry the rest; a cramped spread proves nothing.
   - The last page, HTML or image, `tall`. The named closing page a
     reader learns to look for: a column, a photograph, an object, a
     ritual. Labelled as the last page, with its folio.
5. **The whole issue**
   - Flatplan, HTML or image (SVG), `wide`. Every page of the issue
     as a small labelled rectangle, in spreads, each marked with its
     page number, its story or department, and its kind: editorial,
     advertisement or fixed page. Fixed pages are planned first, in
     their known positions (contents early, subscribe and the last
     page at the back), total page count a multiple of four,
     advertisements in the positions they would really run. For
     issues over about 48 pages, split the flatplan across two wide
     frames, front half and back half, so the labels stay legible.
     The flatplan must show pacing: no two feature openers side by
     side, no three spreads at the same density in a row.
   - Grid and type card, HTML, `card`. The system stated plainly:
     trim, margins, columns, gutter, the two type families, and every
     text role set in its real style: headline, standfirst, body,
     caption, folio.
   - Media kit card, markdown, `card`. Who reads it, how many, what
     advertising is sold and what it costs, deadlines, and a named
     contact. Circulation and readership on separate lines, each with
     its source and date. For a new title, every figure is labelled
     a projection. Nothing presented as audited that is not.

## Quality notes

- The cover passes a three second test: shrunk small and seen
  briefly, a stranger can say the title, the kind of magazine, and
  one story inside. If not, the cover is not finished.
- Design in spreads, never single pages. Full bleed pictures are
  rationed to feature openers and section starts, where they reset
  attention. Everywhere else the grid holds.
- Every picture on every frame gets a caption, in one consistent
  style and position. Captions are among the most read text in a
  magazine; a picture without one looks unfinished.
- One pull quote per spread at most, and it quotes the article word
  for word. An invented pull quote is a lie about the copy.
- Body text is real copy, written for the frame, at a length the
  layout honestly holds. No lorem ipsum, no placeholder names, no
  three dots where the writing got hard.
- Keep the whole board inside about 6 to 20 frames. If the issue
  needs more proof than that, prove the cover story properly and
  list the remaining features on the contents and the flatplan
  instead of building them.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
pages. The three finish moves that matter most in this category:

- **Photography leads, and type is the second image.** The cover
  and the feature openers are photographs, real ones, downloaded
  and local (the cover and opener archetypes below). The masthead
  and display headlines are set in the named display face,
  embedded, at sizes that would survive a newsstand: if the
  masthead could be mistaken for body type at arm's length, it is
  too small and too light.
- **Pages have paper and furniture.** A page tone that is a tone,
  folios, running heads and captions in the grotesque at letterspaced
  small sizes, rules that are hairlines. A feature page with a drop
  cap, a pull quote and one photograph cropped on purpose reads
  as a magazine; the same words in even columns do not.
- **Cover and opener archetypes.** Cover: photograph full bleed,
  masthead across the top in the display face at full width, the
  main cover line bottom left over a scrim tied to the image, the
  remaining lines small and specific, barcode corner reserved
  before anything is placed near it. Feature opener: photograph
  across the top half or full bleed, headline in the display face
  at 40 px or more over or under it, standfirst at 17 to 19 px,
  byline and credit lines in the furniture style, caption that
  describes the photograph that is actually there.

## Resources and guidance

Defaults, not rules. Editorial design has strong traditions; start
inside them, depart deliberately, and say why on the board.

- **Images.** Photography leads most magazines. Unsplash and
  Kaboompics for features, covers and styled sets. Where the
  subject must be factually real (a named person, a real place, a
  historical picture), use Wikimedia Commons or Openverse and
  credit per the licence on that image, because those licences
  vary by file. Choose the specific over the generic: a real
  harbour in the rain beats a perfect stock sunset, and readers
  can tell. Save files into `frames/`; never hotlink.
- **Icons.** Almost none. A magazine that needs icons usually needs
  better headlines. Small Lucide marks are acceptable as section
  markers in listings and contents, one weight, used consistently,
  and nowhere else.
- **Type.** The classic editorial pairing: a serif display with
  character, Fraunces is the strong free default, over a readable
  serif body, Source Serif 4 or Newsreader, with a plain grotesque,
  Libre Franklin, for captions, folios and listings. Two families
  on the page, three on the board at most. Playfair Display only
  for headlines, never body text.
- **Colour.** Extract the palette from the cover image (Adobe
  Color does this well), then fix it as ink, paper and one accent.
  The accent is rationed the way full bleed is rationed: covers,
  openers, and the one thing per spread that matters most.
- **Video.** Print first: a magazine board should work entirely in
  stills. For a digital edition, one clip may sit inside a feature
  frame where the motion is the story (a process, a performance),
  sourced from Pexels Video. A cover never moves on the board;
  the cover's job is to be judged as a cover.
- **Layout references.** The Muller Brockmann modular grid
  tradition is the canon: columns that divide many ways, a baseline
  grid derived from the body text, margins with a reason. Practical
  Typography (free online) anchors the numbers: measure, leading,
  and when to break a rule on purpose.

## The library slice

There is no template library for magazines, and this kit does
not pretend otherwise. `library/magazine/INDEX.md` holds what
the library has for this category: the article typography
rules distilled from Tufte CSS and Gutenberg as fillable
guidance (scale, measure, rhythm, notes and figures), to be
filled from each board's own choices and cited in its notes.
Covers and spreads take their bar from real published
magazines, named on the board before the frame is built, as
the Finish section above already requires. Everything above in
this kit still governs what a board contains.

## Library stock, added 29 Dec 2026

The magazine library now holds real templates beside the
typography guidance: seven frames harvested from Ghost's
official themes, Source, Headline and Ruby (all MIT), indexed
in `library/magazine/INDEX.md`. The library is a floor, not a
ceiling: before assembling, judge your freehand sketch
against the best matching Ghost frame on fit, density and
finish, use whichever genuinely wins, and if yours wins mark
the frame custom and note in one line what it beat and why.
Covers and spreads are still judged against named published
issues either way.
