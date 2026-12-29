# Kit: a room or space

Use for a room, a cafe, a small venue, a hotel space, a shop: any
place a person walks into. For a single object, use the physical
product kit. A space is judged on whether it works, then on how it
feels, in that order.

## Lock the content model first

- The space in one sentence: what it is, who it is for, and the one
  moment it exists for.
- The site as it is: dimensions, ceiling height, where the entrance
  is, where the windows and daylight are, what cannot move (stairs,
  columns, drains, listed features).
- The zones the space needs, and the pairs that must be next to each
  other and must be kept apart.
- The numbers that decide whether it works: seats or capacity,
  covers, desks, beds; the front of house to back of house split;
  the budget headline if there is one.
- Spine dimensions, used everywhere and never improvised: main
  route at least 900 mm wide, comfortable at 1100 to 1200 mm; door
  about 900 mm; counter height 850 to 950 mm; table height 720 to
  760 mm; 600 mm of table width per person; a 1500 mm turning
  circle where a wheelchair user must turn.

## Sections and frames, in order

Pitch in this order, never render first. Clients judge a space on:
can I find the entrance, where would I sit, does it fit, can I move
without squeezing, where is the light, what is it made of, what is
it like at night. The board answers them in that order.

1. **Brief and site**
   - Pitch card, markdown, `card`. The one sentence idea, who it
     serves, capacity, and the test it has to pass.
   - Site card, HTML, `card`. The existing space drawn simply:
     outline, dimensions, ceiling height, entrance, windows and
     which way the daylight comes, and the things that cannot move,
     each labelled. A plan nobody can orient is decoration: every
     plan on the board carries a north point or a named street or
     window wall.
2. **Zones and movement**
   - Zoning diagram, image (SVG), `wide`. The plan outline filled
     with colour coded zones: public, semi public, private, service.
     Zones ordered as a gradient from the entrance, never scattered.
     Beside it, the must be next to and must be kept apart pairs,
     stated as words.
   - Circulation diagram, image (SVG), `wide`. The same plan with
     routes drawn as arrows in different colours per person: guest,
     staff, goods. Routes that should never cross must visibly not
     cross. Route widths marked where they pinch.
3. **The plan**
   - Furnished plan, image (SVG), `wide`. The hero frame of the
     board. Furniture at true scale, chairs pulled out as they will
     be in use, door swing arcs drawn and kept clear of furniture
     and of each other. A scale bar drawn on the plan plus written
     dimensions on the key walls, because a stated ratio means
     nothing once a reader zooms. Entrance and north point marked.
     Undersized furniture is the classic lie of interior boards:
     name the real pieces or use standard sizes, and say which.
4. **Walls and heights**
   - Elevations, image (SVG), `wide`. The key wall of each main
     room, drawn straight on with no perspective: ceiling and floor
     lines, joinery, counter and shelf heights, lights, switches
     and sockets, furniture standing in front, materials labelled.
     A small marker on the plan shows where each elevation is taken
     from.
   - Section, image (SVG), `wide`. One cut through the most
     revealing line of the space, marked on the plan: ceiling
     heights, level changes, stairs, and where daylight falls from
     above. If nothing in the space changes height, say so on the
     pitch card and skip this frame.
5. **Materials and light**
   - Mood frame, HTML, `wide`. The feeling: colours, textures,
     reference pictures described or drawn, the words the space
     should earn. Mood sells the feeling and cannot be ordered
     from; it is kept apart from the specification on purpose.
   - Specification board, HTML, `wide`. Real materials in an
     aligned grid, each sample named and coded, tied to the room
     and surface it covers, and shown in roughly the proportion it
     will appear in the space. A sample with no room named is a
     wish, not a specification.
   - Lighting plan, image (SVG), `wide`. The furnished plan with
     light drawn over it in layers: ambient, task, accent, and
     decorative where it earns its place, at their real heights,
     grouped into scenes with their switches and dimmers. One
     colour temperature per sightline: about 2700 K for living and
     dining, about 3000 K for kitchens and bathrooms, colour
     rendering index 90 or above where materials matter.
6. **Views**
   - Day view, HTML, `wide`. The space from where a person actually
     stands or sits on entering or settling: eye level 1.5 to 1.6 m
     standing, 1.1 to 1.2 m seated, verticals vertical, a moderate
     view that does not inflate the room. People in it, doing the
     thing the space is for, one figure about 1.75 m tall for scale.
   - Evening view, HTML, `wide`. The same viewpoint after dark,
     lit as the lighting plan says. The pair is the proof of the
     lighting design; either view alone is half the claim.
7. **Numbers**
   - Fit and cost card, markdown, `card`. Capacity against the
     brief, the front of house to back of house split as
     percentages (a full service restaurant sits near 60/40, a cafe
     near 65/35; squeezing the back of house is the classic
     failure), the main furniture and finishes list with counts,
     and the budget headline with what it excludes.

## Quality notes

- Furniture, figures and clearances are checked numerically, not
  eyeballed. If a table seats six, it is at least 1800 mm long or
  the card says why not.
- Every view, elevation and section carries a human figure at a
  stated height, doing something real. A beautiful empty room
  proves less than an ordinary room in use.
- The plan, the zoning and the lighting plan must be the same plan:
  same outline, same furniture, same names for rooms. A board where
  the lighting plan shows a counter the furnished plan does not is
  two ideas pretending to be one.
- Draw plans and elevations as SVG by hand, with consistent line
  weights. A neat honest drawing beats a fake photoreal render, and
  a view that lies about size will be found out the moment anyone
  checks it against the plan.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
frames. The three finish moves that matter most in this category:

- **Views are lit, not filled.** The day and evening views are
  drawn scenes with light in them: gradients for sky and wall,
  sun or lamp pools where the light lands, soft shadows under
  furniture and people, figures drawn as people (proportioned,
  clothed in tones, standing in the light) not stick figures.
  The geometry stays true to the plan; the finish is what
  changes.
- **Mood is pinned up photography.** A mood board is real
  photographs of materials, rooms and light, cropped and laid
  out like a wall, with the palette extracted from them. Colour
  blocks with material names are a specification, and belong on
  the specification frame, not the mood frame.
- **Materials have surfaces.** On elevations and specification
  frames, timber shows grain, tiles show a grid and a glaze,
  painted walls show a tone shift at the corner. Flat fills
  labelled with finishes read as a legend, not a room.

## Resources and guidance

Defaults, not rules. A space board is judged against real rooms;
references should be real rooms too.

- **Images.** Kaboompics for interiors and styled sets (it gives a
  matching palette with each photograph, useful for the mood
  frame), Unsplash for architecture and light, Poly Haven (CC0)
  for surface and material textures to specify from. References
  are for the mood frame and for checking your own views against
  reality; a reference photograph is never presented as a view of
  this space.
- **Icons.** Lucide, for plan symbols and the legend only: door,
  stair, WC, entrance. A plan's symbols are a language; inventing
  new ones per board makes every board harder to read.
- **Type.** Libre Franklin or Archivo for plans, labels and cards:
  lettering that stays legible at small sizes and in all caps.
  Fraunces or a similar editorial serif only on hospitality mood
  frames, never on a plan, where charm costs clarity.
- **Colour.** Extract the starting palette from the key reference
  photograph (Adobe Color), then build it on warm neutrals,
  Tailwind stone is the sound ready made set, with one accent
  material (a timber, a tile, a painted wall) doing the work that
  an accent colour does elsewhere. Materials lead; paint follows.
- **Video.** One legitimate use: a slow walkthrough clip in a view
  frame, where the sequence of arrival matters, from Pexels Video.
  The day and evening stills remain the proof; a video that
  replaces them is hiding the viewpoints.
- **Layout references.** Plan first is the tradition: the drawing
  conventions in this kit (scale bar, north point, swings,
  true scale furniture) come from architectural practice, and the
  accessibility numbers (turning circles, route widths, counter
  heights) follow the figures used in UK building guidance, which
  is published and free to read.
