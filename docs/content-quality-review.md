# Content quality review: why the demo boards read as wireframes

Written 29 Dec 2026, after Andrew's verdict on the nine kit demo
boards: layouts okay but basic, content reads as wireframes rather
than polished products, nowhere near the finish of the best tools
in each category. (Andrew's original comparison was to Canva; he
later corrected the benchmark: Canva is a basic tool for basic
things and is a floor for general template polish, never the
target. Each category is judged against the best in its class,
named in `docs/benchmark-review.md`.) This review
looked at the impression carrying frames of every board at full size
and wrote down, per board, the concrete reasons. The fixes live in
`kits/craft.md`; this file is the evidence it answers.

## The pattern, in one paragraph

The kits specify structure and content, and the boards obey them:
locked content models, real words, no lorem ipsum. What nothing
specified was finish, so every frame fell back to the safest defaults
an agent has: the system sans at two or three sizes, flat colour
blocks where imagery belongs, uniform rounded rectangles on a pale
ground, no shadows, no texture, no photography anywhere. Each frame
is tidy, and tidiness at low contrast is exactly what a wireframe
looks like. The specific failures repeat board by board below.

## Cross cutting causes

1. **One typeface, few sizes, no contrast.** Every HTML frame uses
   the system sans (`-apple-system, "Segoe UI", Roboto, Arial`).
   Headlines sit at 28 to 46 px in the same weight as everything
   else's bold, body at 14 to 19 px, and nothing uses letter spacing,
   small caps or a display face. Slow Post is set entirely in Georgia,
   the default serif, including its masthead. Nothing looks designed
   because no type was ever chosen.
2. **Flat colour blocks stand in for pictures.** Where a frame's own
   caption promises a photograph, the frame contains rounded
   rectangles. Tidy Home's hero (below) is the clearest case, but
   Slow Post's cover and feature opener, Ember's imagery frames and
   Corner Counter's views all do the same: solid fills in two or three
   tones, no gradient, no grain, no light.
3. **No photography at all.** Not one frame on nine boards contains a
   real photograph, although several kits call for photography led
   frames. Drawn substitutes were used everywhere, including for a
   magazine cover, a website hero and a brand's place imagery, the
   three places a real artefact is photographic by definition.
4. **No depth inside frames.** The canvas chrome is flat by design,
   and that flatness leaked into the content: no drop shadows on
   cards inside app screens, no layering, no vignette, no paper or
   material texture. Punto and Moss screens are white rounded
   rectangles floating on a pale wash; real apps separate cards from
   ground with shadow and tone.
5. **Mechanical spacing.** Padding is whatever each frame's author
   picked (36 px here, 44 px there), gaps are uniform, and nothing
   follows a rhythm, so layouts read as stacked blocks rather than
   composed pages. Several frames are mostly empty in their lower
   half (Northwind's title slide is about 55 percent white space with
   the content parked at the top).
6. **Charts drawn at default settings.** Northwind's bars are one
   flat grey with square corners, no gridlines, no baseline emphasis,
   labels floating. The numbers are good; the drawing is a draft.

## Per board

### Slow Post (magazine)

- **Cover (cover.svg).** The dominant image is three flat hill
  polygons in two blue greens, a clip art postbox and a cottage made
  of rectangles. A real magazine cover is a photograph or a piece of
  art with light in it; this is a diagram of one. The masthead is
  Georgia bold, the cover lines all one size and weight, so nothing
  on the cover has hierarchy beyond position. The red rule and the
  barcode are the most finished things on it.
- **Feature opener (feature-opener.html).** The caption says
  "Photograph by Alistair Grant" under a picture that is three flat
  rectangles, a house icon and a postbox icon. The lie is visible.
  Type is again Georgia at even sizes; the standfirst has no drop
  cap, no pull quote, nothing editorial.
- **Feature article, contents, second feature** repeat the pattern:
  competent layout, flat drawn "pictures", one serif everywhere.

### Tidy Home (website)

- **Hero, desktop (hero-desktop.html).** The right half is an
  abstract composition of rounded rectangles captioned "A regular
  clean in Clifton, finished and ready for the evening." It is the
  single most wireframe like frame on any board: the shapes even
  include the grey lines that read as text placeholders on the white
  card. The left half is good copy in system sans with a flat green
  button; nothing distinguishes it from a template's default state.
- **Hero, phone** repeats it smaller. **Product deep clean, trust,
  proof strip** use the same flat icon and block language.

### Punto (app)

- **Home (home.html).** The best of the app frames, and still flat:
  white cards with no shadow on a pale ground, initial avatars as
  flat circles, a progress bar as two flat rectangles. There is no
  photography (a padel club app would show its courts), no icon set
  (the tab bar and actions are text only), and the type is the system
  sans at three sizes.
- **Dashboard, match, book** share the language: clean, plausible,
  and unmistakably a mock up rather than a product screenshot.

### Moss (smart planter, mixed)

- **Health (health.html).** Same flat card stack as Punto. The 82
  percent figure does the work; there is no image of the plant the
  whole product exists for, no ring or gauge drawing with any depth,
  and the pills are flat tints. The product half of the board (front
  view SVG) is line drawing only, no material rendering of the
  terracotta the pitch sells.

### Northwind Kitchens (presentation)

- **Title slide (01-title.html).** Text only, top left, on white:
  a board deck about kitchens with no kitchen on its cover. About
  half the slide is empty. It reads as a document header, not a
  title slide.
- **Sales growth (03-sales-growth.html).** Flat grey bars, square
  corners, no gridlines or axis craft, generous but mechanical
  spacing. The assertion title and takeaway line are strong; the
  chart itself is the draft version of the chart.
- **The ask (11-the-ask.html) and the rest** are clean text tables.
  Fine as appendix material; as the deck's finish standard they set
  the bar at "tidy document".

### The Corner Counter (space)

- **Day view (day.html).** A drawn perspective scene, and the most
  ambitious frame on any board, but the drawing is flat vector
  shapes: stick figures with circle heads, a black rectangle for the
  menu board with three white lines as text, flat tan floor with a
  grid of seams, no light or shadow except one pale sun wedge. It
  reads as a diagram of the cafe, not a view of it. A caption card
  floats over the top left of the scene, covering part of it.
- **Evening view** is the same scene at night values, same flatness.
  **Mood (mood.html)** uses colour swatches and blocks rather than
  the photography a mood board exists to pin up.

### Ember Roasters (brand identity)

- **Suite (suite.html).** The most finished frame reviewed: a real
  lockup system, a warm ground, considered type. It still uses
  Georgia as a stand in for the named display face, and the symbol
  is a flat teardrop with no craft in its drawing.
- **Place and packaging, device imagery** show the marks on flat
  drawn rectangles (a bag is a rounded rectangle with the logo on
  it), where the kit's own point is the brand in the real world,
  which means photography or a richly drawn mock.

### Arc (desk lamp, physical product)

- **Hero and form views (SVG).** Clean line and flat fill drawings.
  For orthographic views that is correct; the hero three quarter
  view, though, is flat filled with no shading, so the lamp has no
  material: the bone, black and terracotta colourways are one shape
  in three flat colours. **Materials (materials.html)** shows flat
  colour chips for powder coat, oak and steel, none of them reading
  as the material named.

### Borrow Street (ideas)

- **Reference board (reference-board.html).** The frame that should
  be a wall of precedent photographs is drawn panels and captions.
  The thinking frames (assumption map, three directions) are
  diagrams by nature and their flatness is honest; the reference
  board is the one that promises images and does not deliver them.

## What Gamma does, and what transfers

Andrew asked how Gamma gets its finish on slideshows. Researched
29 Dec 2026 from Gamma's own guides and independent teardowns.
Gamma's quality is not taste applied per slide; it is constraint
applied by a system, in five parts:

1. **Themes are presets, picked once.** A Gamma theme is a fixed
   bundle: a font pairing (chosen from a limited library, not
   uploaded freely on most plans), a coordinated palette with named
   roles (primary, secondary, background, text, accent), card
   styling (corner radius, border, shadow) and spacing rules.
   Content and design are separate layers, so switching a theme
   re-renders every card identically. Nobody can set one slide's
   margins differently from the rest, because nobody sets margins
   at all.
2. **A closed layout library.** Content lives in cards, one idea
   per card, and each card takes one of a small set of layouts
   (full width, contained, split into two or three columns,
   overlap, centred) chosen to fit the content type. There is no
   free positioning: you cannot nudge an element 3 px, so you
   cannot produce the misaligned, almost right spacing that makes
   hand built decks look homemade.
3. **A pared down type scale.** Gamma offers a fixed ladder of
   sizes (seven headline sizes, three body sizes in its editor's
   own description). Consistency is the default because variety is
   rationed by the tool.
4. **Real imagery, treated uniformly.** Themes carry default image
   styles and treatments, images get consistent corner radius and
   placement inside the card layouts, and generated or sourced
   photography is a normal content block, not an afterthought.
5. **The renderer enforces all of it.** Spacing is algorithmic,
   cards reflow, and the system, not the author's discipline, keeps
   slide 12 in the same design language as slide 1.

What transfers to an agent written HTML canvas:

- All of the inputs transfer: named themes (a font pairing, a
  palette with roles, chart colours) picked once per deck; a
  closed set of slide archetypes with exact proportions, type
  sizes and spacing, adapted rather than invented per slide; one
  idea per slide, which the presentation kit already demands; real
  photography with a consistent treatment; a fixed type ladder.
  These are now in the presentation kit: three named themes and
  nine archetypes, each with a worked example in the Northwind
  Kitchens board.
- What does not transfer is the enforcement. Gamma's renderer
  makes deviation impossible; ours makes deviation unlikely, by
  giving the agent recipes and golden examples instead of a blank
  page, and then checking the screenshots. The honest gap: a Gamma
  deck cannot drift, and a Canvas deck can, so the screenshot loop
  in the AGENTS.md quality bar is load bearing in a way it is not
  for Gamma. The archetype library narrows the gap; it does not
  close it.

Two open source projects show the same mechanisms from the inside,
and both were read for this review:

- **Presenton** (github.com/presenton/presenton, Apache 2.0), the
  main open source Gamma alternative. Its templates make every
  slide layout a real component paired with a strict content
  schema, and the AI generates content that conforms to the schema
  of the layout it picks. The transferable mechanism is the
  pairing: layout choice becomes a classification problem. First
  name the shape of the content (one number and a claim; a
  sequence of dated steps; two options weighed), then use the
  layout built for that shape. So every archetype in the
  presentation kit now carries an explicit "use when the content
  is" rule, and the agent's job is to classify, not to guess.
- **decklet** (github.com/grunion-ai/decklet, MIT), an agent skill
  plus CLI that builds one self contained HTML deck from a JSON
  model: 115 templates, and brand type roles (eight of them: Title,
  Supertitle, H1, H2, Body, Caption, Label, Stat) that are the only
  source of font and size, so a row can change weight or colour but
  never size. Architecturally it is the closest thing to Canvas in
  the wild: an agent, a file contract, HTML out. Its second lesson
  is the verifier: decklet checks the built deck's layout (parity
  and collisions, in a real browser) before a human sees it, and a
  deck that fails is not done. Canvas has the screenshot read; it
  has no mechanical gate. A board gate could check, cheaply and
  without taste: text overflowing its frame or its slot, content
  touching frame edges inside the margin, type sizes that are not
  on the kit's scale, images referenced but missing or hotlinked,
  and fonts named but not embedded. The presentation kit's finish
  loop now includes the checks that can be run by hand today
  (overflow, margins, sizes against the scale), and this paragraph
  is the standing case for building the mechanical version into
  the check script later. Neither project's code or templates are
  used here; the patterns are restated in our own words, as the
  kits do with every source.

## What would have to change

Photography where a photograph is the point, downloaded and local.
Chosen typefaces, embedded, with a real scale and weight contrast.
Depth inside frames: shadow, layering, gradient, texture. Charts
drawn with intent. Drawn scenes given light, material and detail
instead of flat fills. A finish checklist applied per frame. That
programme is written as a standard in `kits/craft.md`, summarised in
a Finish section in each kit, and applied to the impression carrying
frames of all nine boards in the pass that follows this review.
