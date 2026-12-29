# Kit: a physical product

Use for objects: lamps, kettles, furniture, tools, toys, packaging.

## Sections and frames, in order

1. **Concept**
   - Pitch card, markdown, `card`. What it is, why it should exist,
     price, and first production run if relevant. Name one direction
     that was dropped, and the reason, here or on the CMF board.
   - CMF board, HTML, `card`. Colour, material, finish, done
     properly: one swatch per material or colour, each with a code
     and a name (for example MT-01 brushed steel, MT-02 matte sage
     powder coat), an exact colour reference (Pantone or RAL, or a
     hex marked as a concept value), the material named properly
     with one line on why it was chosen, the finish or texture in
     words, and which parts it applies to. The codes are carried
     onto the colourway frames and the views. Finish swatches stay
     separate from colourways: a finish is not a colour. Keep the
     one principle the object is built around, for example
     repairability.
2. **Form**
   - Hero view, image (SVG), `square`. A three quarter view in the
     same honest line style as the flat views, so the form reads in
     one look before the evidence starts.
   - Front view, image (SVG), `tall` or `square`. Drawn carefully, on
     a calm background, with a title and one line of explanation
     inside the drawing.
   - Side view, image (SVG), same preset, same scale as the front.
   - Top view, image (SVG), same preset, same scale. All three views
     aligned as one set, with the scale and third angle projection
     stated in small text on the drawings.
   - Dimensions diagram, image (SVG), `wide`. Real measurements,
     marked with dimension lines, plus a short list of key specs.
   - Exploded view, image (SVG), `wide`. The parts separated along
     the way they actually come apart, in that order, each numbered.
     The numbers match a parts list in the specs card, and part
     names are identical everywhere they appear. Fasteners sit
     outside the parts they hold, in line with their holes.
   - Section or detail view, image (SVG), `square`, where the object
     has an inside or moves: a cut through the joint, seal or
     mechanism, with the cut marked on the front view; or the
     product in its two states (open and closed, on and off) from
     one viewpoint. If the object has neither an inside nor a second
     state, say so in the pitch and skip it.
3. **In use**
   - Scene frame, HTML, `wide`. The object in a believable setting,
     with something familiar for scale, and a caption saying exactly
     what the scene shows, including what the hand or person in it
     is doing. The scene shows the main control being reached or
     used, not the object sitting untouched.
   - Use sequence, HTML, `wide`. Three panels: pick up or switch on;
     the main use; put away, charge or clean. The life of the object
     in one frame.
   - Colourway frames, HTML or image (SVG), `square`, one per colour.
     Same drawing, only the colour changes, so the comparison is
     honest. Each labelled with its CMF code.
4. **Packaging and specs**
   - Packaging frame, HTML, `wide`. The box front as it would sit on
     a shelf, with one reading order (brand, product, one benefit)
     readable at arm's length, plus the back panel with the detail
     and the small print, a marked space for the barcode and the
     required text, the box dimensions, and what is inside, listed
     in the order it is met on opening.
   - Specs card, markdown, `card`, with a table of measurements, the
     numbered parts list matching the exploded view, one line per
     main part on how it is made (moulded, machined, folded,
     stitched), and a simple cost breakdown if the idea has a price.

## Quality notes

- Draw views as SVG by hand, with consistent line weights. A neat,
  honest line drawing beats a fake photo render.
- Measurements must agree across the dimensions frame, the specs
  card and any scene caption. Check them twice.
- Show scale in every scene: a hand, a mug, a laptop, a door.
- A repairability or recycling claim must be backed by the exploded
  view and the specs: how it comes apart, with what tool, and what
  can be replaced. A claim with no evidence behind it comes off the
  board.
- When the board nears 20 frames, evidence beats decoration: the
  exploded view and the section stay; a third colourway goes.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
views. The three finish moves that matter most in this category:

- **The hero view has material in it.** Orthographic views stay
  line and flat fill, that is their job; the three quarter hero
  does not. Shade it: gradients where the form turns, a soft
  shadow where it meets the ground, highlights on edges. A hero
  that is one flat colour in the product's shape is a silhouette,
  not a product.
- **Materials read as materials.** On the CMF board and the
  colourways, oak shows grain, steel shows a brushed gradient,
  powder coat shows a fine matte texture. Flat colour chips
  labelled with material names are the wireframe version of a
  materials board.
- **Light is drawn, not implied.** A lamp is shown lit, with its
  pool of light; a kettle's indicator glows. The in use frame
  stages the product in a drawn room with light and shadow, at
  the same finish as the hero, not as a diagram with furniture
  icons.

## Resources and guidance

Defaults, not rules. Start here, depart when the object asks for
something better, and say why on the board.

- **Images.** The product is always drawn, as SVG, by hand.
  Photography is for reference and for scenes: Unsplash for
  settings, Poly Haven (CC0, no credit needed) for material
  textures and surfaces to draw from. A photo of a similar real
  product, studied and then drawn, beats an invented render.
- **Icons.** Sparse, and only where the product itself would carry
  them: a power symbol, a warning, a control marking. Lucide,
  redrawn at the product's own line weight.
- **Type.** Archivo or Libre Franklin for labels, cards and
  packaging text; IBM Plex Mono for dimension figures and spec
  tables, where aligned numbers matter. On the product itself, the
  fewest words possible, set in the same family as the board.
- **Colour.** Start from the material, not from a palette tool:
  the wood, metal or plastic the object is made of sets the
  neutrals (Tailwind stone or Radix sand are sound ready made
  versions), and one accent is chosen against them. Palette tools
  such as Coolors are for exploration only; the CMF board is where
  colour becomes a decision, with real references.
- **Video.** Almost never. A mechanism that genuinely moves can
  justify one short clip in a scene frame, from Pexels Video.
  The two states frame (open and closed, on and off) answers most
  of what a video would be asked to prove, and it prints.
- **Layout references.** No canonical free guide exists for product
  presentation; the working conventions are the ones in this kit:
  aligned orthographic views, dimension lines outside the outline,
  and Dieter Rams' ten principles as the standing sense check for
  whether a feature earns its place.
