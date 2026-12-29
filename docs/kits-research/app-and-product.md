# Audit of the app, physical product and mixed kits

Written 29 December 2026. This audit reads the three kits in
`kits/` (app, physical product, mixed) against published practice
for presenting app concepts, physical product concepts and
connected products. For each kit it says what is already strong,
what is thin or missing, and the exact frames and lines to add or
change. Frame counts stay inside the board limit in `AGENTS.md`
(about 6 to 20 frames), so several suggestions are swaps or
additions to an existing frame rather than new frames.

## What the research says, in short

### Presenting an app concept

1. Every screen has several states, not one. The standard list is
   empty (first use), empty (no results), loading, partial,
   error, offline or not allowed, far too much content, and the
   full happy state. Empty states have three jobs: say what the
   system is doing, teach what belongs there, and offer one direct
   action that fills the space. Loading should match the shape of
   what is coming (a skeleton), not a lone spinner. Errors should
   say what happened, whether the person's work is safe, and what
   to do next, and should never clear what the person typed.
2. The first run is a designed journey, not a tour. Strong teams
   define the first success first (the smallest action that proves
   the product is useful), design backwards from it, and script
   the first session step by step. Permissions are asked at the
   moment of need, not in a wall at the start. Every step after
   sign up can be skipped, skips are remembered, and a person who
   leaves halfway comes back to the step they left, not the start.
3. A flow is decisions and branches, not a line of screens. Good
   journey maps record, per step, the trigger, what the person
   needs to know, the action, and what happens next, plus the
   unhappy branches: failure, abandon and return, and re-entry
   from a notification, widget or link.
4. Screens should visibly come from one system. Design system
   practice names the small decisions once (colour roles, type
   sizes, spacing, corner radius) as tokens, then reuses named
   components, each with its own states. Colour should carry a
   job (action, warning, success), not just a name.
5. Platform conventions are a contract the phone has already
   taught the user. An iOS concept and an Android concept differ
   in navigation, back behaviour, sheets, buttons and type.
   Picking one platform per concept and following its rules
   (tab bar, back at top left, minimum touch targets of about
   44 points on iOS, respect for the user's text size) makes a
   concept read as real.
6. Annotations carry the reasoning. In design reviews, notes
   beside a screen say what a decision prevents, what it trades
   away, and what happens next. A screenshot on its own invites
   opinions about taste. Numbered, short notes turn it into an
   argument.
7. Fidelity is a choice, and it should be stated. Content
   fidelity and visual fidelity are separate dials. A concept
   board is high fidelity in content and looks, and static in
   behaviour, and it should say so, so nobody mistakes it for a
   tested prototype.

### Presenting a physical product concept

1. Orthographic views come as an aligned set: front, side and
   top, drawn to one scale, aligned on projection lines, with
   the scale and the projection stated on the drawing, and
   dimensions in millimetres. A section view is added where the
   inside or a joint is the interesting part, and the cut is
   marked on a related view so the reader can find it.
2. An exploded view explains the build. Parts are separated
   along the assembly axis, in assembly order, numbered, and the
   numbers match a parts list that uses the same part names as
   every other drawing and caption.
3. CMF (colour, material, finish) is its own discipline and its
   own board. A proper CMF board gives each swatch a code and a
   name, states an exact colour reference a maker can match
   (for example a Pantone or RAL number), names the material
   properly (not just "plastic" but which plastic, and why), and
   names the finish or texture (matte, brushed, soft touch,
   bead blasted). Codes are carried onto the views and the
   colourways, so the board and the object cannot drift apart.
   A finish sample is not the same thing as a colourway.
4. Development is shown, briefly. Portfolios show a small grid
   of directions, mark the one that was developed, and tie one
   or two changes to a reason or a test. The rationale is part
   of the presentation, not a secret.
5. Context does two jobs: a clean view that makes the form and
   surface clear, and a view in use that gives scale and shows
   the hand, the grip and the reach to the controls.
6. Packaging has three jobs at once: protect, sell at a
   distance, and reward opening. The front panel says one thing
   clearly at arm's length (brand, product, one benefit, in that
   reading order). Detail, instructions and the small print live
   on the back and sides, with real space left for a barcode and
   required text. The flat pattern (the dieline) sits behind the
   artwork, and the opening is designed as a sequence: what is
   seen first, second and third as the box opens.

### Presenting a connected product (product plus app)

1. The unit of design is the state of the whole system, not a
   screen. What the device believes, what the service believes
   and what the app shows must agree, and disagreements must be
   visibly resolved. The pattern that survives real networks is:
   show the person's intent at once, mark it as in flight, then
   confirm it or roll it back within a short, stated time.
2. Set up is where connected products die. Pairing and joining
   a network can fail at four independent points: the device,
   the phone, the service and the network. Good presentations
   storyboard the unhappy set up paths, and every failure
   message says which of the four is at fault and how to recover
   without starting again.
3. Every connected product is an offline product some of the
   time. The presentation should say what keeps working with no
   connection, what waits in a queue, what stops, and what the
   app shows meanwhile (usually the last known state, with its
   time on it). The interface must never pretend a queued action
   already happened.
4. Naming, status words and signal colours must be identical on
   the device, in the app and in any alert, and the physical
   controls, lights and sounds of the device are part of the
   interface and need presenting as such.

## Kit 1: the app kit

### Already strong

- The locked content model. One app name, one user, the same
  prices and numbers in every screen. This is the single best
  line in the kit and matches how real teams avoid drift.
- "Show states, not just happy paths", with concrete examples
  (a full match, a low tank, a nearly sold out slot). The
  instinct is right.
- The core screen first, genuinely usable looking, with real
  names and real numbers, and a clear primary action on every
  screen.
- The flow runs "from first open to the moment of value and
  back again". The loop back matters and most kits forget it.

### Thin or missing

- States are one quality note, not a frame, and the examples
  are all variations of the full state. Nothing requires the
  first use empty state, a loading state, or an error state,
  which are the three states reviewers and the research agree
  matter most. An agent following the kit literally can pass
  with four happy screens.
- There is no first run. The screens start wherever the agent
  likes. Nothing defines the first success, shows the first
  open, or deals with permissions, skipping or coming back
  halfway through.
- The flow is a straight line of four or five nodes. No
  branches for failure, skipping, abandoning and returning, and
  no re-entry points (notification, widget, shared link).
- The brand palette card gives colours names and jobs, which
  is good, but there is no component thinking. Nothing shows
  that the same button, card, list row and tab bar recur across
  screens, or what those parts look like disabled or loading.
  Screens can each be invented from scratch and still pass.
- No platform is named. The kit says "phone frames" only, so
  iOS and Android conventions get mixed freely, and touch
  targets, back behaviour and text size go unchecked.
- Captions describe. Nothing asks for annotation: the reason
  for a decision, the failure it prevents, the next step.
- No fidelity statement, and no accessibility check (contrast,
  text size, touch target size).

### Specific changes

In section 1, Concept, change the pitch card line to require
three extra lines, worded like this:

- "Name the platform this concept is for, iOS or Android, and
  follow that platform's patterns for navigation, back, sheets
  and buttons throughout."
- "Name the first success: the smallest action that proves the
  app is useful, and roughly how soon a new person reaches it."
- "One line on fidelity: these screens are finished in content
  and looks, and static in behaviour. They are a concept, not a
  tested prototype."

In section 1, widen the palette card into a system card. Change
"Brand palette card" to "Brand and system card" and change its
description to:

- "Brand and system card, HTML, `card`. Four colours with names
  and jobs, including which colour means action, which means
  warning and which means success. Type in two or three named
  sizes. Below, the four or five parts every screen is built
  from (button, card, list row, tab bar or navigation, field),
  drawn once, small, in their normal state, with the button
  also shown disabled and loading. Every screen in section 2
  must be visibly built from these parts."

In section 2, Screens, add a first screen and a states frame.
Insert before the existing phone frames:

- "First run frame, HTML, `phone`. The very first open: one
  promise, one primary action, and the first step towards the
  first success named in the pitch. No wall of permissions.
  Anything a permission is needed for is asked later, at the
  moment of need. A visible way to skip or to carry on without
  an account, if the idea allows it."

And after the existing phone frames:

- "States frame, HTML, `wide`, on its own row. Take the core
  screen and show it four more ways, small, side by side:
  first use empty (what belongs here, and one button that
  starts filling it), loading (a skeleton in the shape of the
  real layout, not a lone spinner), error (what happened,
  whether the person's work is safe, and a retry action, with
  anything they typed still there), and one of: no results
  (what was searched, and a way to clear it), offline (the last
  known content, with its time on it), or far too much (a very
  long name and a long list, handled without breaking). Label
  each one."

If the board is near the frame limit, the states frame replaces
the fourth phone frame rather than adding to the count. The
existing quality note "Show states, not just happy paths"
should then point at this frame instead of standing alone.

In section 3, Flow, keep four or five main nodes but require
branches. Change the flow bullet to:

- "A flow section covering the main journey, from first open
  to the first success and back again. Add at least two branch
  nodes, labelled, chosen from: a step fails and is retried, a
  step is skipped, the person leaves halfway and returns to the
  same step, and re-entry from a notification, widget or shared
  link, landing on a named screen. Label at least one link with
  what the person sees while they wait."

Add three quality notes:

- "Annotate the core screen. Its caption, or a short notes
  line inside the frame, must give the reason for its primary
  action, one failure the layout prevents, and what happens
  after the action. Describe decisions, not pixels."
- "Check the basics of the named platform: primary actions
  reachable by thumb, touch targets at least about 44 points,
  text at a readable size that could grow with the user's
  setting, and colour contrast that passes for body text."
- "If the desktop frame exists, show the same task there as on
  the phone, with the same words and numbers, not a different
  product at a bigger size."

## Kit 2: the physical product kit

### Already strong

- Front and side views at the same scale, hand drawn as SVG,
  with consistent line weights, and an honest preference for a
  neat line drawing over a fake photo render.
- A separate dimensions diagram with real measurements, and
  the rule that measurements must agree across the dimensions
  frame, the specs card and scene captions, checked twice.
- Scale in every scene, with familiar objects named.
- Colourways done honestly: same drawing, only the colour
  changes.
- Packaging and specs together, with a cost breakdown where
  the idea has a price.

### Thin or missing

- The orthographic set is incomplete. There is no top view,
  no stated scale or projection on the drawing, and no section
  view, so anything interesting inside the object, or inside
  its key joint, is never shown.
- There is no exploded view in this kit at all. Exploded views
  only appear in the mixed kit ("What is inside"). For a single
  product, how it goes together, in what order, and how it
  comes apart for repair are left unshown, even though the
  materials card names principles like repairability.
- The materials card is not a CMF board. It has materials and
  colours with names, but no swatch codes, no exact colour
  reference, no finish or texture, and no mapping from a
  material to the part it is used for. Colourways therefore
  cannot be checked against the card, which is the main job of
  a CMF board.
- No three quarter or hero view. Front, side and a scene can
  still leave the actual form hard to grasp.
- No development or rationale. Nothing shows a direction that
  was considered and dropped, or why the chosen form won, and
  no frame shows the product in two states if it moves, opens
  or switches on.
- Packaging is one front view. There is no back panel, no flat
  layout, no space reserved for a barcode and required text,
  no box dimensions, and no opening sequence.
- Ergonomics is implied by the scene frame but never asked
  for: grip, weight in the hand, reach to controls.

### Specific changes

In section 2, Form, add a top view and drawing discipline.
Change the front and side bullets and add:

- "Top view, SVG, same preset and same scale. Front, side and
  top aligned as one set. State the scale and the projection
  (third angle) in small text on the drawing."
- "Hero view, SVG or HTML, `square`. The object from a three
  quarter angle, drawn in the same line style, so the form can
  be grasped in one look. This is the view the pitch would use
  as its picture."

Add an exploded view as its own bullet in section 2:

- "Exploded view, SVG, `wide`. Parts separated along the way
  they come apart, in the order they come apart, each part
  numbered. The numbers match a parts list in the specs card,
  and part names are the same words used in every other frame.
  Fasteners sit outside the parts they hold, in line with
  their holes."

Add, for products where it applies:

- "Section or detail view, SVG, `square`. A cut through the
  part that does the work (the joint, the seal, the mechanism),
  with the cut marked on the front view, or the product shown
  in its two states (open and closed, on and off) from the same
  viewpoint. Skip it only if the object has no inside and does
  not move."

Replace the materials card in section 1 with a CMF board.
Change the bullet to:

- "CMF board, HTML, `card`. Colour, material, finish. One
  swatch per material or colour, each with a short code and a
  name (for example MT-01 brushed steel, MT-02 matte sage
  powder coat). For each swatch: the exact colour reference
  where one exists (a Pantone or RAL number, or a hex value
  marked as a concept reference), the material named properly
  with one line on why it was chosen, the finish or texture in
  words (matte, gloss, brushed, soft touch), and which parts
  of the product it applies to. Carry the codes onto the
  colourway frames and the views, so a reader can check the
  object against the board. Keep finish swatches separate from
  colourways. Plus the one principle the object is built
  around, for example repairability."

In section 3, In use, add one line to the scene bullet and one
new bullet:

- Add to the scene caption requirement: "The caption also
  names what the hand or person in the scene is doing, and the
  scene must show the main control being reached or used, not
  just the object sitting in a room."
- "Use sequence, HTML or SVG, `wide`, three small panels: pick
  it up or switch it on, the main use, and put it away, charge
  it or clean it. One line under each. Skip only for objects
  that are truly used in a single action."

In section 4, Packaging and specs, widen the packaging bullet:

- "Packaging frames, HTML, `wide`. First, the box front as it
  would sit on a shelf: one clear reading order, brand, then
  product, then one benefit, readable at arm's length, with
  nothing else competing. Second, either in the same frame or
  a second one: the back panel with the detail, instructions
  and small print, a marked space for the barcode and required
  text, the box dimensions, and what is inside, in the order a
  person meets it as they open the box."

Add three quality notes:

- "Say what each part is made by: moulded, machined, folded,
  stitched. One line per main part in the specs card is enough.
  A material the chosen process cannot deliver at the stated
  price is a wish, not a spec."
- "Show one decision. In the pitch card or the CMF board, name
  one direction that was considered and dropped, and the reason
  (a test, a cost, a grip that failed). One honest trade is
  worth more than a page of praise."
- "If repairability or recycling is claimed anywhere, the
  exploded view and the specs card must back it up: how it
  comes apart, with what tool, and what can be replaced."

## Kit 3: the mixed kit (product plus app)

### Already strong

- The flow section is declared the point of the kit, and it
  must cross the boundary: sensor to app to human to product.
- "Show the loop closing: the app should confirm that the
  physical action happened, not just request it." This is the
  best connected product line in any of the three kits.
- One name, one set of numbers, the same words for the same
  things across both halves ("If the pot says tank, the app
  says tank").
- The product must be believable without the app, or the pitch
  must admit it is a gadget.
- One reserved signal colour across both halves, used for
  nothing else.

### Thin or missing

- Set up and pairing, the moment connected products most often
  fail, has no frame and no flow nodes. There is no unboxing,
  no pairing step, no first success, and no failure path.
- The loop closing is required as an outcome, but the middle
  states are not: intent shown, command in flight, confirmed
  or failed. Nor is there a frame that puts the device state
  and the app state side by side at the same moment to prove
  they agree.
- Nothing covers disconnection. What the product does alone,
  what the app shows meanwhile, what waits and what stops are
  all absent, and they are the questions a buyer of a connected
  product asks first after price.
- Shortening the two parent kits cuts exactly the frames that
  matter here. The product half loses dimensions, the top
  view, CMF and any specs. The app half is fixed at two screens
  (reassurance and action), so there is no set up screen and no
  alert or failure screen, which is the third moment the app
  exists for.
- The physical controls, lights and sounds of the device are
  never presented as interface. The reserved signal colour is
  named in the brand section but never applied to the device
  itself.
- The flow has no timing. Links are labelled "where it helps",
  but nothing says how long a step takes or what the person
  sees while waiting, which is where trust in a connected
  product is won or lost.
- No word on data: what the product senses, where that goes,
  and what the person can see, share or switch off.

### Specific changes

Add a new section 2, Set up, before The product, and renumber
the rest. Wording:

- "2. **Set up**
  - Set up flow, a flow section of four or five nodes: unbox
    and power on, connect or pair (say how: a code on the
    product, a scan, a button held down), the product confirms
    on itself, the app confirms the same thing in the same
    words, first success. Add one branch node: pairing fails.
    Its caption says which of the four is at fault (the
    product, the phone, the service or the network) and how
    the person recovers without starting again."

In The product section, stop shortening away the evidence. Add
two bullets:

- "Front view, as in the physical product kit, but with every
  control, light and sound the product has labelled with what
  it does and what it means. The reserved signal colour from
  the brand section appears here on the product itself, for
  the same signal and nothing else."
- "Dimensions and CMF line: either a small dimensions frame
  following the physical product kit, or the key measurements
  and material codes (same codes as a CMF board, shortened)
  carried in the pitch or a specs card. A mixed board may
  shorten the physical kit, but it may not drop size and
  materials altogether."

Keep "What is inside", and add one line to it: "Where a part
moves, senses or heats up, say so in its label. Those are the
parts the app will talk about."

In The app section, change "Two phone frames" to three, and
change the bullet to:

- "Three phone frames, HTML, `phone`: the set up or pairing
  screen, the reassurance screen and the action screen, plus,
  if one of the three cannot carry it, the alert screen: the
  moment something is wrong, in the same words the product
  itself uses for it. Set up, reassurance and trouble are the
  three moments the app exists for."

Add a new section after The app, called State, before Flow:

- "**State**
  - Agreement frame, HTML, `wide`. The product and the app
    side by side at the same moment: what the product shows on
    itself (light, display, position) next to the phone screen
    for the same moment, carrying the same number and the same
    word. Show the action moment in three beats across the
    frame: asked, in flight (marked as not yet done), and
    confirmed on the product and in the app. If a beat fails,
    show what each half says instead.
  - Offline frame, HTML, `phone` or `card`. The connection
    drops. Show what the product keeps doing on its own, what
    the app shows (the last known state, with the time it was
    last seen, never a live looking guess), what waits until
    the connection returns, and what the app says when it
    comes back and the two halves agree again."

In Flow, strengthen the existing bullet. Change "label the
links where it helps" to:

- "Label every link that crosses between product, service and
  app with roughly how long it takes, and what the person sees
  or hears while they wait. Add one node where a person acts
  on the product itself, by hand, and the app finds out
  afterwards. A loop that only starts in the app is a remote
  control, not a connected product."

Add a data line to the pitch card requirement in Concept:

- "The pitch card also carries one plain line on data: what
  the product senses, where it is kept, and what the person
  can see, share or switch off in the app."

Add two quality notes:

- "Walk the failure list before finishing: pairing fails, the
  connection drops mid action, the product is operated by hand
  while the app is closed, the product is unplugged or its
  battery runs out, a second person in the house uses it. Each
  one should be answered by a frame or a flow node already on
  the board. If one has no answer, add the answer or name the
  gap in the pitch card."
- "Status words are locked across the whole board: one word
  per state (for example warming, ready, cooling, fault), used
  identically on the product drawing, in the app screens, in
  the flow and in captions. The content model lock from the
  app kit applies to states as well as to names and numbers."

## Cross cutting notes for all three kits

- Frame budget. The additions above add roughly two frames to
  an app board, two or three to a product board and three to a
  mixed board. All three kits should say, as the app change
  does for the states frame, which existing frame a new frame
  replaces when a board is near 20 frames. Evidence frames
  (states, exploded view, agreement) should win over a fourth
  happy screen or a third colourway.
- Captions as annotation. `AGENTS.md` already requires that a
  person can understand the whole idea from the captions alone,
  zoomed out. The kits should add one shared line: a caption
  states what the frame shows and, for the one or two most
  important frames, why it is that way. That is the cheapest
  form of the annotation practice in the research, and it fits
  the canvas as it already works.
- One shared vocabulary. States (empty, loading, error, ready),
  CMF codes and status words are the same idea in three kits:
  name a thing once, use the name everywhere, and let a reader
  check one frame against another. The kits already believe
  this about names and numbers. The upgrades above extend it
  to states, materials and signals.

## Sources

- UI Craft, State first design. The seven states of an
  interactive surface, and designing the unhappy path first.
  https://ui-craft.smoothui.dev/docs/state-design
- Revmp Studio, Empty, loading and error states AI tools forget
  to design. Five versions of every data screen, and what each
  one must contain.
  https://www.revmp.studio/guides/ai-app-edge-cases-empty-error-loading-states
- SeeFix, Empty, loading and error states: the screens nobody
  designs. The eight states of one screen, after Scott Hurff.
  https://seefix.dev/articles/empty-loading-error-states
- Cherry Ripe Software, Empty state design: errors, loading and
  success. Nielsen Norman Group guidance on empty states,
  skeletons and error messages, with a states checklist.
  https://cherryripe.dev/insights/empty-state-design-errors-loading-and-success-screens
- Pixso, User onboarding flow design: a practical UX guide.
  First success defined before the welcome screen, the path
  mapped as decisions, and the states of onboarding.
  https://pixso.net/articles/user-onboarding-flow-design/
- MobileKit, Mobile app user journey map: first session script.
  Screen inventory, navigation map, scripting the first session
  to the moment of value, re-entry points and edge flows.
  https://mobilekit.co/blog/mobile-app-user-journey-map
- UX Encyclopedia, Onboarding flows. Designing backwards from
  the activation event, permissions in context, skippability,
  and the abandon and return branch.
  https://ux.detroit3d.com/flows/16-onboarding-flow.html
- Pegasus, Material Design vs Apple's Human Interface
  Guidelines in 2026. Platform conventions, theming and
  components compared.
  https://www.pegasusdesignsystem.com/blog/material-design-vs-apple-hig
- Inspire CA, Material Design vs Apple HIG: iOS and Android
  compared. What to share across platforms and what to adapt.
  https://www.inspireca.design/blog/material-design-vs-apple-human-interface-guidelines
- MindHaOS, Design systems: components, tokens and
  consistency. Tokens, component libraries with states, and
  guidelines as three layers of one system.
  https://mindhaos.com/en/e/sistemas-diseno
- Sketch Wire, Low fidelity vs high fidelity prototypes: when
  to use each. Fidelity as separate dials, and matching fidelity
  to the question being asked.
  https://www.sketchwire.co.uk/low-fidelity-vs-high-fidelity-prototypes-when-to-use-each/
- Adobe XD Ideas, Annotated wireframes for product design.
  What annotations should cover, keeping them short, and
  numbering them.
  https://xd.adobe.com/ideas/process/wireframing/annotated-wireframes-for-product-design/
- Skiaform, Industrial design portfolio: examples and a
  practical guide. Aligned orthographic views, sections,
  exploded views with numbered parts lists, and CMF boards
  matched to colourways.
  https://skiaform.com/industrial-design-portfolio/
- Coffer Studios, What is CMF design. What a proper CMF
  specification covers, and why it is decided early.
  https://www.cofferstudios.com/synthesis/cmf-design.html
- Strate School, Breaking down the principles of design with
  CMF. Colour references, material specification and finish
  standards.
  https://strate.in/decoding-color-material-finish-cmf-design-principles/
- Creative Designs Today, Packaging design field notes.
  Structure before surface, the front panel read at a distance,
  the dieline, and opening as a sequence.
  https://creativedesignstoday.com/blog/packaging
- SpiceFactory, IoT UX design in 2026: seven considerations.
  State models across surfaces, set up and provisioning
  failures, offline behaviour and honest system status.
  https://spicefactory.co/blog/key-ux-considerations-when-designing-for-iot/
- Ramotion, IoT UX design best practices. One ecosystem across
  device and app, consistent naming, clear device status, and
  testing set up, handoffs and failures.
  https://www.ramotion.com/blog/iot-ux-design/


## Changelog: what was actually changed in the kits, 29 Dec 2026

Applied from this audit when the three kits were upgraded. Each kit
also gained a Resources and guidance section (see
docs/kits-research/resources.md).

### App kit

- Pitch card: platform line, first success line and fidelity line
  are now required.
- Palette card renamed Brand and system card: semantic colours
  (action, warning, success), named type sizes, and the recurring
  parts drawn once, with the button shown disabled and loading.
- New First run frame before the other screens.
- New States frame (wide, own row): empty, loading, error, and one
  of no results, offline or overflow. Replaces the fourth phone
  frame when the board nears its limit.
- Flow: at least two branch nodes now required from the audit list,
  and one link labelled with what the person sees while waiting.
- New quality notes: core screen annotation, platform basics
  (thumb reach, 44 point targets, scalable text, contrast), and
  the desktop frame carrying the same task, words and numbers.

### Physical product kit

- New Hero view (three quarter, square) before the flat views.
- Top view added, completing the orthographic set, with scale and
  third angle projection stated on the drawings.
- New Exploded view (wide), numbered, tied to a parts list in the
  specs card.
- New Section or detail view where the object has an inside or a
  second state, with an honest skip rule.
- Materials card replaced by a CMF board: codes, exact colour
  references, finish kept separate from colourways, codes carried
  onto views and colourway frames.
- Scene frame must now show the main control being used, with the
  action named in the caption. New Use sequence frame.
- Packaging widened: back panel, barcode space, box dimensions,
  contents in opening order.
- Specs card: parts list and one manufacture line per main part.
- Pitch or CMF board names one dropped direction and the reason.
- New quality note: repairability and recycling claims must be
  backed by the exploded view and specs.

### Mixed kit

- New Set up section (flow): unbox, pair, product confirms, app
  confirms in the same words, first success, plus a pairing fails
  branch naming the fault owner and the recovery.
- Product section: front view labels every control, light and
  sound; the reserved signal colour appears on the product itself.
  New Dimensions and materials card, so shortening the parent kit
  can no longer drop size and materials. Parts that move, sense or
  heat up say so.
- App section: three phone frames (set up, reassurance, action)
  plus an alert frame where none of the three can carry trouble.
- New State section: Agreement frame (asked, in flight, confirmed,
  in the same number and word on both halves) and Offline frame
  (last known state with its time, never a live looking guess).
- Flow: cross boundary links labelled with time and what the
  person perceives; one node where a person acts on the product by
  hand and the app finds out afterwards.
- Pitch card gains the data line: what is sensed, where it is
  kept, what the person can see, share or switch off.
- New quality notes: the failure walk (pairing, mid action drop,
  manual use, power loss, second person) and locked status words
  across the whole board.
