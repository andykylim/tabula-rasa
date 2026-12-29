# Kit companion: the craft standard

Every kit says what a board contains. This file says how well it
must be made. The kits specify structure and content; this standard
specifies finish. A board that follows its kit but ignores this
standard comes out as a wireframe: correct, tidy, and visibly a
draft. Read this before drawing any frame, and run the finish
checklist at the end of this file over every frame before the board
is presented.

One boundary, stated plainly so nothing in this file is misread:
this standard, and every kit, is guidance for the agent making a
board. The Canvas engine knows nothing of any of it and enforces
none of it. A board that ignores every word here still renders,
still pans, still presents. The engine stays open and neutral on
purpose; the kits sit alongside it as researched advice with
strong defaults, and an agent with a reason to depart from them
departs, and says why on the board. The standard exists because
finish is where agent made boards fail, not because the canvas
requires it.

The diagnosis this answers is in
`docs/content-quality-review.md`: one system typeface at a few
sizes, flat colour blocks where pictures belong, no photography,
no depth, mechanical spacing, charts at default settings.

## Typography: choose type, never accept the default

- Every board names its typefaces in its content model, the way the
  kits already require, and then actually uses them. The system sans
  (`-apple-system, Arial`) is a fallback, never a choice. Georgia is
  a fallback serif, never a display face.
- Embed the fonts as local files. Frames carry no network assets,
  so a named font that is not embedded is a lie the frame tells at
  render time. Put the font files in the board's `frames/fonts/`
  folder and declare them with `@font-face` in each frame that uses
  them. Two families per board is the usual budget; a variable font
  file covers every weight in one file.
  - Workhorse sans: **Inter** (variable, about 48 KB for the Latin
    subset). Interfaces, decks, websites, cards.
  - Editorial display: **Fraunces** (variable, about 67 KB). Magazine
    mastheads and headlines, brand wordmarks, hospitality warmth.
  - Grotesque for plans and furniture: **Libre Franklin** (variable,
    about 29 KB). Labels, folios, slide furniture, plan lettering.
  All three are open licensed (SIL OFL) and free to embed. Download
  the Latin subset woff2 from Google Fonts.
- Work to a type scale, not to sizes that feel right per frame. Pick
  a ratio and hold it across the board: body 15 to 17 px at frame
  size, small 12 to 13, captions 11 to 12 letterspaced uppercase
  where the category uses furniture, headlines at two to four times
  body. Weight contrast does the hierarchy work: a 800 or 900
  headline against 400 body reads as designed; everything at 600
  reads as a form.
- Letter spacing is a tool: tighten display type slightly (about
  -0.02em), open up uppercase labels (0.08 to 0.14em). Line height:
  display 1.02 to 1.15, body 1.45 to 1.6.
- Numbers in tables and charts use tabular figures
  (`font-variant-numeric: tabular-nums`) so columns line up.

## Spacing: one rhythm per board

- Choose a spacing unit per board (8 px is the safe default) and
  take every padding, gap and margin from its multiples: 8, 16, 24,
  32, 48, 64. A frame whose paddings are 36, 44 and 18 has no
  rhythm and reads as assembled, not composed.
- Frames get real margins: content should not start closer than
  5 percent of the frame width from the edge, and hero frames earn
  more. Whitespace is placed, not leftover: if the bottom half of a
  frame is empty, the layout is wrong, not minimalist.
- Related things sit close, unrelated things sit far. The gap
  between a headline and its standfirst should be visibly smaller
  than the gap before the next section starts.

## Colour: depth, not flat fills

- Build each palette in layers: a ground, a surface, a raised
  surface, an ink, a muted ink, and one accent that is rationed.
  Flat design fails when ground and surface are the same colour and
  the accent is everywhere.
- No flat grey boxes, ever, and no flat anything where a material
  or a place is meant. A wall gets a gradient or a texture, a sky
  gets a gradient, a wooden surface gets a tone shift. Two stops is
  enough; the point is that light exists.
- Colour comes from the subject: extract the starting palette from
  the board's key photograph where there is one, and let materials
  lead (terracotta, oak, brass, court blue) rather than picking
  abstract brand colours in a vacuum.
- Check contrast where text sits on colour or photography: white
  text on a photograph sits on a scrim or a gradient, never on the
  raw image.

## Imagery: a photograph where a photograph is the point

- If a real artefact of this kind would be photographic, the frame
  is photographic. Magazine covers and feature openers, website
  heroes, brand applications, mood boards, reference boards, deck
  title slides: these are photographs in the real world, so they
  are photographs on the board. A drawn substitute in these places
  is the single clearest wireframe tell.
- Download real photographs from the free sources the kits name
  (Unsplash and Pexels first; Wikimedia Commons when the image must
  be a specific real place or thing, where the photography is
  honest rather than glossy). Save them inside the board at
  `frames/img/`, sized for the frame (about 1600 px on the long
  edge is plenty), and reference them locally. Never hotlink.
- Choose photographs the way an art editor would: one dominant
  subject, light with a direction, room to place type, no stock
  smiles at the camera. Crop with `object-fit: cover` and set
  `object-position` deliberately; the crop is part of the design.
- Credit honestly where the frame carries a credit line: if the
  caption names a place, the photograph shows that place.
- Where a photograph is not the point (a product that does not
  exist, a room drawn to scale, a diagram), draw richly instead:
  gradients for light and shade, soft shadows under objects, detail
  at the focal point and less at the edges. An outline box with a
  label is a diagram; sometimes a diagram is right, but call it one
  and keep it out of the frames that promise a view.
- Avatars and people in app frames: real initial avatars are
  acceptable when drawn with varied, muted tones and consistent
  type; faces are photographs or they are initials, never clip art
  heads.

## Icons: one set, drawn inline

- Use one icon set per board, Lucide by default, drawn as inline
  SVG paths at a consistent stroke width (2 px at interface sizes),
  sized on the spacing rhythm (16, 20, 24 px). Never mix sets,
  never use emoji as icons, never leave an action as bare text where
  the real product would use an icon (tab bars, toolbars, list
  actions).

## Depth inside frames

- The canvas chrome is flat on purpose. Frame content is not
  chrome. Inside a frame, use the depth the real artefact has:
  cards in an app sit on their ground with a soft shadow
  (`0 1px 2px rgba(0,0,0,.05), 0 8px 24px rgba(0,0,0,.06)` is a sane
  starting point), photographs sit in their frames with a hairline
  or a shadow, a magazine page casts nothing but its paper is a
  tone, not a void.
- Layering beats borders: a raised surface, a tint and a shadow
  separate content more convincingly than a grid of 1 px outlines.
  Keep hairlines for tables, plans and furniture, where the real
  artefact has them.
- Texture is cheap and effective: a paper grain, a court surface, a
  fabric weave can be a subtle repeating gradient or an SVG noise
  filter at low opacity. Use it where the material is the message.

## Charts: drawn, not defaulted

- A chart is a piece of drawing, not a spreadsheet by product.
  Directly label values on or beside the marks; drop axes and
  gridlines that carry no information; keep at most one quiet
  baseline gridline family where it helps reading.
- Bars get a corner radius at the data end, one accent bar for the
  point of the slide and a muted tone for the rest, never a rainbow.
  Lines get a real stroke weight (2.5 to 3 px) and an area wash at
  low opacity where the trend is the story.
- The chart's own typography follows the board scale: labels at
  small size, the key number at headline size. A chart whose biggest
  text is its axis labels has its hierarchy upside down.

## Layout archetypes: adapt, do not invent

- Some frames recur across every category: a hero, a title, a
  split of image and text, a set of stats, a closing statement.
  Where a kit provides archetypes with exact proportions and sizes
  (the presentation kit does, in full), follow them and adapt the
  content, never the geometry, per frame. Consistency across a
  board is a system property; it cannot be re-decided per frame.
- Where no archetype exists yet, build the frame on the board's
  grid and rhythm anyway, so the next agent inherits a pattern
  rather than a one off.

## The pattern behind every kit

Every category that produces consistently good work does it the
same way, and every kit in this folder is built on the pattern:
**tokens, a vocabulary, golden examples, and a check.**

- Tokens: the fixed scales (type, spacing, colour roles, radius,
  shadow) chosen once per board, so nothing is re-decided per
  frame.
- A vocabulary: the named parts or layouts a frame is assembled
  from, each with exact specs. The presentation kit's archetypes,
  the app kit's components and screen recipes, and the website
  kit's page parts are this folder's worked examples. This is
  also the v0 lesson: Vercel's generator produces good looking
  interface because it assembles a real component library
  (shadcn/ui on Radix) styled from Tailwind's strict scales,
  rather than inventing CSS screen by screen. Constraint is the
  quality mechanism; the model's taste is not.
- Golden examples: a demo board built to the standard, which the
  next agent adapts instead of starting from a blank page.
- A check: the finish checklist below, run per frame, with the
  mechanical checks (overflow, sizes on the scale, local assets)
  before the screenshot read.

One rule governs the library that holds these vocabularies,
and it stands in full in `library/shared/README.md`: the
library is a floor, not a ceiling. Before assembling, judge:
sketch what you would build freehand for this content, compare
it with the best matching template on fit to the content's
shape, the density it can carry, and finish quality. Use
whichever genuinely wins. If yours wins, build it, mark the
frame custom, and note in one line what it beat and why. If
you cannot say concretely why yours is better, use the
template. Beating the library is a success to record, not an
exception to excuse.

The guidance in every kit is drawn from the best systems in that
kit's category, named in the kit itself, never from mid tier
tools: Gamma class systems for presentations, v0 and shipped
apps for app screens, Lovable, Squarespace's current templates,
Framer and Webflow showcase work and Stripe and Linear class
marketing pages for websites, real editorial for magazines, and
so on. A basic tool for basic things (Canva is Andrew's example)
can set a floor for general polish; it is never the target in any
category.

The other categories have always worked this way outside software.
Magazines keep an exemplar shelf: the award annuals (D&AD, the
Society of Publication Designers) and a file of great covers and
openers, which is why the magazine kit's archetypes point at the
demo board. Spaces work from exemplar rooms and standard details:
the photographed room and the drawn detail that has been built a
hundred times. Brand identity is taught and judged in the case
study format: strategy, marks, applications, in that order, which
is the brand kit's structure. When a new kit is written, it is not
done until it names its tokens, its vocabulary, its golden example
and its check.

## The finish checklist

Run this over every frame, at full size, before the board is done.
Any no is a fix, not a judgement call.

1. Would this frame pass as a screenshot of the real thing: the
   real app, the real magazine, the real deck, the real room?
2. Is there a photograph wherever the real thing would have one,
   and is it a good photograph, cropped on purpose?
3. Are the typefaces the named ones, embedded, with headline and
   body in clear weight and size contrast?
4. Does every colour area have light in it: a gradient, a tone
   shift, a texture, or a photograph, rather than a flat fill?
5. Do raised things cast soft shadows, and does the frame separate
   ground, surface and raised surface?
6. Is the spacing on one rhythm, with margins that look placed?
7. Are icons one set, one stroke, on the rhythm?
8. If there is a chart, is it labelled directly, accented once, and
   free of default spreadsheet furniture?
9. Is anything on the frame a grey box, a placeholder shape, or a
   caption promising an image that is not there? (The AGENTS.md bar
   already forbids these; this is where they actually get caught.)
10. Zoomed out on the board, does the frame still read as the
    polished version of itself, not as the diagram of it?
11. If the frame is custom rather than built from a library
    template, does it beat the template it was judged against,
    and does the board say in one line what it beat and why?
