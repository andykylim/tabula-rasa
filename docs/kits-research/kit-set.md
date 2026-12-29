# The kit set: decision and reasoning

Decided 29 Dec 2026, as the first step of the kit library rebuild.
Andrew's brief: decide what kits there should be, research the best
design thinking per category, and spec each kit so well that boards
built from it come out really good.

## The test for a new kit

A kit earns its place only if both are true:

1. Andrew plausibly sketches this kind of thing, in conversation,
   often enough to want a standing recipe.
2. A canvas board is the right medium for it, and its board structure
   genuinely differs from an existing kit. Different content in the
   same structure is not a new kit.

## The final set: nine kits

| Kit | File | Status |
| --- | --- | --- |
| An app | `kits/app.md` | Existing, upgraded |
| A physical product | `kits/physical-product.md` | Existing, upgraded |
| A mixed idea, product plus app | `kits/mixed.md` | Existing, upgraded |
| A magazine | `kits/magazine.md` | New, named by Andrew |
| A work presentation | `kits/presentation.md` | New, named by Andrew |
| A website | `kits/website.md` | New |
| A brand identity | `kits/brand-identity.md` | New |
| A room or space | `kits/space.md` | New |
| An idea, still being thought through | `kits/ideas.md` | New, added by Andrew in the follow up brief |

Why each new one earns its place:

- **Magazine.** Andrew is a media operator with print work in his
  recent past (Detour, INTERVAL). A magazine board is unlike any
  existing kit: cover first, then masthead, contents, features and a
  flatplan. The cover is a single hero frame that carries the whole
  concept, which no other kit has.
- **Presentation.** Work decks are a weekly need, and a deck board is
  a story told in landscape frames, one idea each, in an order that
  is the argument. Nothing else in the set is organised as a
  narrative sequence of equals.
- **Website.** The most likely next sketch after an app, and
  structurally different from one: a marketing page is a scroll
  narrative with one conversion goal, not a set of task screens. Its
  board shows page sections in scroll order, at desktop and phone
  widths, plus the pages around it.
- **Brand identity.** Founders sketch brands constantly, and an
  identity board has no screens and no product views: it is marks,
  a system (colour, type, voice), and the identity at work in the
  world. Distinct structure, distinct failure modes (a logo shown
  only once, at one size, on one background proves nothing).
- **A room or space.** Andrew's hotel and interiors work (Kingsland,
  Detour) makes this plausible, and the structure is unique in the
  set: the plan view is the hero, zones and movement matter more
  than any single view, and scale is judged against people and
  furniture, not a hand or a mug.
- **An idea, still being thought through.** Added by Andrew in the
  follow up brief, and it completes the set's logic: every other
  kit presents a formed idea, this one is for the stage before
  that. Its structure shares nothing with the others: raw idea,
  problem before solution, precedents as evidence, three genuinely
  different directions, tensions mapped rather than argued,
  assumptions plotted with one named riskiest, and a decision with
  a first test. Without it, an unformed idea would be forced into
  the app or mixed kit and come out looking decided when it is
  not, which is the most dangerous board of all.

## Rejected candidates

- **A game.** Rejected: a game board is screens plus a core loop,
  which the app kit's screens and flow sections already produce.
  Different content, same structure.
- **A service or business.** Rejected: the mixed kit already covers
  a service with a place and a screen, and a pure business concept
  is a pitch card plus a journey flow, which app and mixed both
  cover. No distinct structure.
- **A report or long form document.** Rejected: the document is the
  deliverable and reads in a line; putting its pages on a wall adds
  little. Presenting findings is covered by the presentation kit.
- **A portfolio.** Rejected: a portfolio is either a presentation
  (story order) or a website (site form). Both kits exist.

## What "world class" means for a kit here

Each kit must be followable literally by an agent with no further
invention: named sections and frames in order, the preset and type
for each, what each frame must contain and must not contain, the
content model to lock before any frame is drawn, and the category's
known failure modes. Research per category sits alongside this file
in `docs/kits-research/`, one file per category, so a kit can be
audited against its sources.

## Kit changes made after the demo builds

The nine demo boards were built by following the kits literally.
Where a demo came out weak or a kit passage proved ambiguous, the
kit was fixed first and the demo adjusted to match. Changes made:

- Magazine: the type lock now reads two families on the page, three
  on the board (the lock and the resources section contradicted each
  other); the fixed pages and their positions are part of the locked
  content model; the cover spec now says reserve the barcode corner
  before placing cover lines; the department spread may give one
  department the spread rather than cramming all of them; flatplans
  over about 48 pages split across two frames (the 64 page demo
  flatplan overflowed its frame at one frame per issue).
- Presentation: dividers are now specified as only where the
  argument genuinely turns, with the section name and number on
  every slide carrying the sequence either way.
- Website: the pricing switch now has an honest equivalent for
  services with no billing cycle, and the hero fold line is drawn at
  a typical laptop viewport height (about 700 px), labelled.
- Brand identity: the colour versions frame may use a labelled stand
  in panel for the photograph ground, since frames carry no external
  images; the type frame names the specified face while a local face
  stands in.
- Ideas: the opportunity tree note now says the canvas draws a tree
  as branching chains of nodes.
- Mixed: a reserved signal colour may carry two urgency states by
  behaviour (steady against pulsing) if the card states it and both
  halves use it identically.
- Board fixes from the same pass: the Slow Post cover strapline
  overflowed its frame and was reset smaller; the Corner Counter day
  and evening views had their menu board moved clear of the intro
  card and a pendant, and the evening menu text brightened.
