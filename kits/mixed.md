# Kit: a mixed idea, a product plus an app

Use when an idea has a physical part and a digital part, or a service
with both a place and a screen.

## Sections and frames, in order

1. **Concept**
   - Pitch card, markdown, `card`. The whole idea in one card, naming
     both halves and how they depend on each other. One more line is
     required: the data line. What the product senses, where that
     data is kept, and what the person can see, share or switch off
     in the app.
2. **Set up**
   - A flow section of four or five nodes: unbox and power on; pair,
     saying how (a code on the product, a scan, a button held); the
     product confirms on itself; the app confirms the same thing in
     the same words; first success. Plus one branch node, pairing
     fails, whose caption names which of the four is at fault
     (product, phone, service or network) and how to recover without
     starting again. Set up is where connected products are
     abandoned; a board that skips it is hiding the hardest part.
3. **The product** (follow the physical product kit, shortened, but
   never cut size and materials altogether)
   - Front view, image (SVG), `square`. Every control, light and
     sound on the product is labelled with what it does and what it
     means. The reserved signal colour appears on the product itself,
     for that signal only.
   - What is inside, image (SVG), `wide`. Parts labelled, each with
     its job. A part that moves, senses or heats up says so in its
     label.
   - Dimensions and materials, markdown or HTML, `card`. Key
     measurements and the CMF codes from the physical product kit:
     one swatch per material with its code, its name, and which
     parts it applies to. Shortening the parent kit may drop views;
     it may not drop size and materials.
4. **The app** (follow the app kit, shortened)
   - Three phone frames, HTML, `phone`: the set up or pairing screen;
     the reassurance screen; the action screen. Plus a fourth, the
     alert screen, if none of the three can carry the moment
     something is wrong, in the same words the product itself uses.
     Set up, reassurance and trouble are the three moments the app
     exists for.
5. **State**
   - Agreement frame, HTML, `wide`. The product and the app side by
     side at the same moment, showing one action in three beats:
     asked; in flight, marked honestly as not yet done; confirmed on
     both halves, with the same number and the same word on each.
     Or, where it matters more, what each half says when it fails.
   - Offline frame, HTML, `phone` or `card`. The connection is down.
     What the product keeps doing on its own, what the app shows
     (the last known state, with the time it was last seen, never a
     live looking guess), what waits, and what the app says when
     the two agree again.
6. **Flow**
   - A flow section that crosses the boundary: sensor to app to human
     to product. This section is the point of a mixed idea, so make
     it four or five nodes and label the links where it helps. Every
     link that crosses between product, service and app is labelled
     with roughly how long it takes and what the person sees or
     hears while waiting. One node must be a person acting on the
     product by hand, with the app finding out afterwards: a loop
     that only starts in the app is a remote control, not a
     connected product.
7. **Brand**
   - Palette and voice card, HTML, `card`. One brand across both
     halves. Name the colour or word that is reserved for the most
     important signal, and use it for nothing else. If the product
     has two urgency states (for example needs you, and fault), one
     colour may carry both by behaviour, steady against pulsing,
     provided the card states the behaviours and the product
     drawing and the app use them identically.

## Quality notes

- The product and the app must use the same name, the same numbers
  and the same words for the same things. If the pot says tank, the
  app says tank. Status words are locked across the whole board:
  one word per state (for example warming, ready, cooling, fault),
  used identically on the product drawing, the app screens, the
  flow and the captions.
- Show the loop closing: the app should confirm that the physical
  action happened, not just request it.
- Keep the physical half believable without the app. If it only
  works as a gadget, say so in the pitch.
- Before finishing, walk the failures: pairing fails; the
  connection drops mid action; the product is used by hand while
  the app is closed; the product is unplugged or its battery is
  flat; a second person in the house uses it. Each one is answered
  by a frame or a flow node, or named as a gap in the pitch.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
frames. The three finish moves that matter most in this category:

- **Both halves at product finish.** The app screens meet the app
  kit's finish standard (shadows, embedded type, photographic
  moments) and the product views meet the physical product kit's
  (material shading on the hero, light drawn where the product
  makes light). A mixed board fails when one half is polished and
  the other is a diagram.
- **The product's signals are rendered, not described.** The light
  ring glows in the colour the content model reserves, with a
  gradient and a bloom; the app shows the same state in the same
  colour and the same words, in the same frame wherever the board
  puts them side by side.
- **The pairing moment looks real.** Set up and agreement frames
  show the actual screens and the actual product state, with the
  times and numbers the model locked, not a flow of boxes. The
  flow section is the diagram; the frames either side of it are
  the proof.

## Resources and guidance

Defaults, not rules. The governing principle for a mixed board is
one of everything: one photography source, one icon set, one type
family, one palette, across both halves.

- **Images.** One source across the product scenes and the app
  imagery, Pexels or Kaboompics, so the two halves feel like one
  shoot of one product in one home. If the product appears in a
  scene and in the app, it is the same product, in the same colour,
  drawn the same way.
- **Icons.** Lucide across both halves, including any icons drawn
  on the product itself. Never one set on the product and another
  in the app.
- **Type.** One family across both halves, Inter by default, so a
  word on the product and the same word in the app are visibly the
  same voice. Sizes may differ; the family may not.
- **Colour.** One palette built on a Radix scale, with the accent
  taken from the product's own materials or its reserved signal
  colour, so the app's most important colour is a colour the
  product already has.
- **Video.** One honest use: a short clip of the loop closing, the
  physical action and the app confirming it, from Pexels Video or
  filmed reference. If a clip is used, the agreement frame still
  has to work as a still.
- **Layout references.** The parent kits govern their halves: the
  app kit's resources for screens, the physical product kit's for
  views. Where they disagree, this kit's one of everything rule
  wins.
