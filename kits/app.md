# Kit: an app

Use for phone apps, web apps and services with screens.

## Sections and frames, in order

1. **Concept**
   - Pitch card, markdown, `card`. What it is, who it is for, the one
     test it has to pass. Three more lines are required: the platform
     (iOS or Android), whose navigation, back, sheet and button
     patterns every screen then follows; the first success, the
     smallest useful thing a new user achieves, and roughly how soon
     they reach it; and one fidelity line stating the screens are
     finished in content and looks, static in behaviour, a concept
     and not a tested prototype.
   - Brand and system card, HTML, `card`. Four colours with names and
     jobs, including which colour means action, which warning, which
     success; type in two or three named sizes; plus type and voice
     in one paragraph. Draw the four or five parts every screen is
     built from, once, small: the button, the card, the list row,
     the tab bar or navigation, the field. Show the button also
     disabled and loading. Every screen on the board must be visibly
     built from these parts.
2. **Screens**
   - First run, HTML, `phone`. Before the other screens: one promise,
     one primary action, and the first step towards the first
     success. No wall of permissions: anything the app needs is asked
     for at the moment of need, on the screen that needs it. A
     visible skip, or a way to continue without an account, where the
     idea allows it.
   - Three or four phone frames, HTML, `phone`, in the order a user
     meets them. The core screen first, and it must be genuinely
     usable looking: real names, real numbers, real states. Annotate
     the core screen in its caption or on the frame: why its primary
     action is where it is, one failure the layout prevents, and
     what happens next.
   - States, HTML, `wide`, on its own row. The core screen shown four
     more ways, each labelled: empty on first use (what belongs here,
     plus one button that starts it), loading (a skeleton that
     matches the real layout, not a spinner), error (what happened,
     whether the person's work is safe, a retry, and any text they
     typed kept), and one of: no results, offline (last known
     content, with the time it was true), or far too much content.
     If the board is near its frame limit, this frame replaces the
     fourth phone frame. Happy paths alone are a brochure, not a
     design.
   - One desktop frame, HTML, `desktop`, on its own row, if the idea
     has a desk, admin or big screen side. Skip it if it does not.
     It shows the same task, the same words and the same numbers as
     the phone screens, never a different product drawn bigger.
3. **Flow**
   - A flow section of four or five nodes covering the main journey,
     from first open to the moment of value and back again, plus at
     least two branch nodes from this list: failure and retry; skip;
     leave halfway and return to the same step; re-entry from a
     notification, a widget or a shared link, landing on a named
     screen. Label at least one link with what the person sees while
     they wait.

## Design tokens: fix them before the first screen

The lesson of Vercel's v0 is worth stealing plainly. v0's output
looks good because the model does not invent CSS screen by screen:
it assembles a real component library (shadcn/ui, built on Radix
primitives) styled from a strict utility scale (Tailwind's spacing
and type scales, with semantic colour tokens). The vocabulary is
finite, so two generations cannot drift apart. The transferable
version for a board: fix the tokens, define the parts, assemble
screens from the parts. A screen invented from a blank page is
the wireframe failure mode, at app scale.

Tokens for a phone board (`phone` preset, 390 x 844; pixels are
points here):

- **Spacing.** A 4 point base. Screen margin 20. Card padding 16.
  Gaps: 8 within a group, 12 between rows, 24 between sections,
  32 before a new act. Nothing off the scale.
- **Type.** Large title 32 at 800, title 24 at 700, headline 19 at
  700, body 16 at 400 with line height 1.45, subhead 14, caption
  12.5, label 11 uppercase with letter spacing 0.08em. Body text
  never goes under 14 on a screen that carries information.
- **Radius.** Card 20, button 16, thumbnail 12, chip full pill,
  sheet 24 at the top corners only.
- **Shadow.** One language inside frames: cards rest at
  `0 1px 2px rgba(20,30,25,.05), 0 10px 30px rgba(20,30,25,.07)`;
  the sticky action bar adds a soft upward shadow; nothing else
  invents its own.
- **Targets and bars.** Touch targets at least 44 tall. Status bar
  54, navigation bar 52, tab bar 64 plus the home indicator zone.

## The component vocabulary

Screens are assembled from these parts, drawn once at full finish
in the Brand and system card (this kit already asks for the parts
to be drawn there; these are their specs), and never redrawn
differently per screen:

- **Status bar.** Time left, signal, wifi and battery right, drawn
  as the named platform draws them. Present on every phone screen;
  its absence is the first mock up tell.
- **Navigation bar.** Wordmark or screen title left, at most two
  icon actions right. Back chevron plus title on pushed screens.
- **Tab bar.** Four or five tabs, Lucide icon at 24 over a 10.5
  label, the active tab in the accent with its filled icon
  variant, hairline on top, home indicator under.
- **Card.** White or surface tone, radius 20, padding 16, the
  token shadow, one job per card. A card holding two unrelated
  jobs is two cards.
- **List row.** At least 64 tall: leading avatar (44 circle) or
  thumbnail (56, radius 12), title 16 at 600, subtitle 14 muted,
  trailing value, status or chevron. Hairline between rows inside
  a group, none after the last.
- **Chip.** Pill, 32 tall, padding 0 14, label 14 at 600.
  Unselected: surface with hairline. Selected: ink or accent fill,
  white text. One selected per group unless the content says many.
- **Button.** Primary: 52 tall, radius 16, accent fill, white 17
  at 700. Secondary: surface, hairline, ink text. Disabled: 40
  percent opacity, no shadow, and the screen says why where it
  matters. Loading: label replaced by a spinner and a kept promise
  ("Booking, hold on"), width unchanged.
- **Sticky action bar.** Pinned at the foot of the screen it
  serves, surface tone, top hairline, upward shadow. Holds the
  screen's one primary action and, where money moves, the total
  on the left at 17 at 700. If a screen has two primary looking
  buttons, one of them is lying.
- **Bottom sheet.** Top corners radius 24, grabber 36 by 5 centred,
  title 19 at 700, content as list rows or options, primary action
  at the sheet's foot. Sheets are how this platform says "a short
  decision, here, now"; use them for those.
- **Form row.** Label 13 at 600 above the field. Field 52 tall,
  radius 12, surface with hairline, text 16. Error: field border
  in the danger colour, message 13 in the danger colour under the
  field, and the person's input still in the field.
- **Avatar.** A photograph, or initials at 600 on a muted tone
  drawn from a small set of four to six tones used consistently
  per person across the board.
- **Skeleton.** Loading shapes that match the real layout block
  for block, in the muted surface, at the real radii.

## Screen recipes: classify, then build

Like the presentation kit's archetypes: name the screen's job,
then build the recipe for that job. Proportions are of the first
screenful at the `phone` preset. The patterns follow the platform
guidelines (Apple's Human Interface Guidelines, Material Design
3) and the conventions visible in pattern galleries of shipped
apps (Mobbin is the reference shelf). Punto, the demo board, is
the worked example set.

1. **Home or feed.** Use when: the app opens onto "what is
   happening for me". Status and navigation bars, a greeting or
   search field, then one hero card carrying the next thing that
   matters (the next match, the next delivery, the balance) at up
   to 40 percent of the screen, then sections of cards or list
   rows in the order the person cares about them, tab bar at the
   foot. The first screen answers one question: what is next for
   me here.
2. **Detail.** Use when: one thing is being examined (a match, a
   product, a place). Media first: a photograph at full width,
   about 300 tall, back and share over it on scrims. Title block
   under it, a key facts row (three stats or icon facts), body
   sections as cards or rows, and the sticky action bar with the
   price or status left and the primary action right.
3. **Booking or checkout.** Use when: a sequence ends in a
   commitment. A step indicator (Step 2 of 3) under the navigation
   bar, one decision per screen, options as selectable list cards
   with clear selected states, a summary card pinned above the
   sticky action bar, and the total visible on every step, not
   revealed at the end.
4. **Paywall.** Use when: the app asks for money for itself. One
   promise as the headline, three benefit rows with icons, two
   plan cards with the recommended one marked and pre selected,
   the price the largest type after the headline, restore
   purchase and terms in caption size, and the close control
   always visible. A paywall that hides its exit is a dark
   pattern, and the board should not design one.
5. **Onboarding.** Use when: first run (this kit's First run
   frame). One idea per screen: image or illustration in the top
   half, headline 28, one paragraph, the primary action, progress
   dots, skip visible. Permissions arrive later, at the moment of
   need, on the screen that needs them.
6. **Settings and profile.** Use when: the person manages the
   account or the app. A header with avatar, name and one line of
   status; then grouped list rows, group labels in the label
   style, hairlines doing the separation work; destructive
   actions last, in the danger colour, in their own group.
7. **Empty state.** Use when: a screen's content does not exist
   yet. Centred in the empty area: one icon or small illustration,
   one sentence saying what belongs here, one primary button that
   starts it. Never a blank screen with furniture.
8. **Error state.** Use when: something failed. What happened in
   plain words, whether the person's work is safe, a retry as the
   primary action, anything they typed still visible, and a way
   to get help in caption size. The states frame in this kit shows
   these at board scale; the recipes govern any full screen
   version.

## Quality notes

- Lock the content model first: app name, user name, prices, dates
  and numbers, then use the same ones in every screen.
- Platform basics, checked not assumed: the primary action sits
  where a thumb reaches it, touch targets are about 44 points,
  text is readable and scales, and colour contrast passes on the
  screens that carry information.
- Evidence frames beat extra happy screens. When the board nears
  20 frames, the states frame and the flow branches stay; a fourth
  screen in its best outfit goes.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
screens. The three finish moves that matter most in this category:

- **It must read as a product screenshot, not a mock up.** Cards
  sit on their ground with soft shadows, the status bar and home
  indicator are drawn the way the platform draws them, and the
  type is the named interface face, embedded, at a real scale
  (17 px body equivalent at phone size, never a screen of 13 px
  text pretending to be dense).
- **Real moments, not empty states of the imagination.** At least
  the home screen carries a photographic moment where the real app
  would have one (the venue, the court, the product), and avatars
  are photographs or consistent initial avatars in muted tones.
  Data is specific: names, times, prices and counts that agree
  with the content model, at realistic lengths.
- **Icons are one set.** Lucide inline at one stroke weight for
  the tab bar and every action. A screen whose actions are bare
  text labels reads as a wireframe even when everything else is
  finished.

## Resources and guidance

Defaults, not rules. Start here, depart when the idea asks for
something better, and say why on the board.

- **Images.** Pexels for people in real settings inside screens,
  Unsplash for a hero image where a screen needs one. Real
  photography of specific people and places beats generic stock
  every time; if a screen shows a place, it should look like a
  place. Save the file into `frames/` and credit the photographer
  where the licence asks. Both are free for commercial use.
- **Icons.** Lucide, one set for the whole board, drawn as inline
  SVG, always with a text label. Never mix sets: two sets on one
  board read as two products.
- **Type.** Inter is the default: it disappears, which is what
  interface type should do. Archivo or Space Grotesk where a hero
  moment needs character. Name the family in the system card and
  embed it in the frames per the craft standard in
  `kits/craft.md`; a named font that is not embedded renders as
  whatever the viewer's machine substitutes, which is how a
  finished screen quietly becomes a generic one.
- **Pattern references.** Apple's Human Interface Guidelines and
  Material Design 3 for platform behaviour; Mobbin for how
  shipped apps actually solve these screens. The v0 and shadcn/ui
  lesson (assemble a real component vocabulary on a strict scale,
  never invent CSS per screen) is written into the tokens and
  vocabulary sections above.
- **Colour.** Build the palette on a proper scale, Radix Colors is
  the default, so text on backgrounds passes contrast by
  construction. One accent, one matching grey family, and the
  semantic colours (action, warning, success) chosen before screens
  are drawn, not during.
- **Video.** Rarely. A short loop earns its place only where motion
  is the point of the screen (a gesture, a transition, a live
  state). Source from Pexels Video if used. A still plus a caption
  wins everywhere else.
- **Layout references.** Material Design 3 documentation for
  component and spacing behaviour, the GOV.UK Design System for
  forms and errors written plainly. Both free, both battle tested.

## The library slice

The visual source for app boards now lives in `library/app/`:
the Stride screens (a running app's design system, vendored and
converted from ummydev/ui-templates, MIT, marked experimental),
with `library/app/INDEX.md` naming which screen pattern takes
which job, and `library/shared/tokens.css` as the token
backbone underneath. The library is a floor, not a ceiling,
under the judgement protocol in `library/shared/README.md`:
before assembling, sketch what you would build freehand for
the screen, compare it with the best matching pattern on fit,
the density it can carry, and finish, and use whichever
genuinely wins. A winning freehand screen is built, marked
custom, and noted in one line in the board's notes saying
what it beat and why; if you cannot say concretely why
freehand is better, assemble from the pattern, re-skinned to
the board's own content model. The proof is `boards/punto-proof/`,
Punto's Home rebuilt on the Stride Today screen. Everything
above in this kit still governs what a board contains; the
library governs what its screens look like.
