# UI comparison: Workflow canvas (old) vs Canvas (new)

Written 29 Dec 2026, after Andrew reported the new Canvas feels a tiny
bit glitchy on his iPhone, zooming sometimes gets stuck, and not all
the buttons look quite right.

Old reference: `app/canvas.js` and `app/canvas.css` in andykylim/workflow.
The local copy in workflow-lab-work matches GitHub HEAD (commit 2b8501d),
so it is the freshest version. New: `app/` in this repo.

## What is already the same

The new `camera.js` is a faithful port of the old camera, and the good
parts came across intact:

- Same view model {x, y, k}, zoom range 0.02 to 4, zoom to cursor maths
  in `zoomAt`, pinch state anchored on the starting midpoint and view.
- Same gesture hygiene: every pointer captured to the viewport, a
  primary pointerdown clears stale pointers, a third finger is ignored,
  pointerup, pointercancel and lostpointercapture all end a pointer,
  tap threshold is 6px of movement, Safari gesture events are
  preventDefaulted at document level.
- Same level of detail idea: frames start as preview images, live
  iframes load near the viewport within a per device budget.

So the stuck zoom is not in the pinch maths. It is in what the new code
does around the gesture. The differences below are ordered by how
likely they are to explain the three symptoms.

## Differences that explain the symptoms

### 1. Live iframes swap mid gesture (zoom gets stuck, glitchy)

Old: `updateLive()` starts with a guard, with a long comment explaining
why: if any pointer is down it reschedules and does nothing. Frames
never swap while a finger is on the screen, because the swap can
destroy the element a gesture began on and the gesture never ends
cleanly, which used to turn later pinches into phantom three finger
gestures where zooming stops.

New: `live.js` has no such guard. The camera onChange callback calls
`live.schedule()` on every pan and pinch move, and 140ms later
`update()` loads and unloads iframes even with two fingers down.
Iframe creation on iOS is expensive main thread work, so a pinch can
hitch, and an unload mid gesture removes DOM the gesture is anchored
near. This is the most likely cause of zoom sticking and of the
general glitchy feel while moving.

### 2. Double tap focus relies on the dblclick event (glitchy on iPhone)

Old: `tap()` in canvas.js detects a double tap itself, two taps on the
same frame within 350ms, and calls `zoomToElement`. Single tap selects
immediately, so nothing waits on the browser.

New: `main.js` selects on tap through `camera.onTap`, but focus is a
separate native `dblclick` listener. iOS Safari does not fire dblclick
reliably for taps on plain divs, so double tap to focus works
sometimes and not others. It feels broken in exactly the reported way.

### 3. The zoom controls change width while zooming (buttons look wrong)

Old: one button system. Every button is 30px high with the same
padding, border and radius, and `#zoom-level` has `min-width: 58px`
plus tabular numbers, so the percentage never changes the layout. On
narrow screens the controls grow to 40px high and 40px minimum width,
and sit above the home indicator with `env(safe-area-inset-bottom)`.

New: `#controls button` has no height and no minimum width, just
padding 8px 13px, so each button is a different size and around 36px
tall, under a comfortable touch target. `#zoom-level` has no minimum
width and no tabular numbers, so as the percentage changes during a
pinch (9%, 98%, 100%, 400%) the whole pill bar grows and shrinks.
There is no safe area padding anywhere, so on an iPhone the controls
sit on the home indicator and the top bars can sit under the notch.
The panel toggle is about 36px tall and the outline rows about 32px.

### 4. No user-select or tap highlight control (glitchy feel)

Old: `.viewport` sets `user-select: none` and `-webkit-user-select:
none`, and the bar and controls set `touch-action: none`.

New: the viewport has `touch-action: none` but no user-select rule, so
a drag that starts on a caption or a markdown card can select text and
raise the iOS callout, fighting the drag. Buttons also get the default
grey tap highlight flash. Neither is a bug alone; together they make
touches feel unpolished.

### 5. Try it behaves differently (click and open behaviour)

Old: `startTrying` hides the zoom controls, fits the frame, and input
goes into the screen. A press anywhere outside the screen ends Try it.
Escape pressed while the screen itself has focus also ends it, because
the iframe load handler adds a keydown listener inside the frame.
While trying, the wheel handler still preventDefaults, so the page
behind never scrolls or zooms.

New: the controls stay visible over the fitted frame. The camera is
locked, so a press outside does nothing and the only way out is the
Done button in the selection bar. Escape inside the iframe never
reaches the parent page, so it does nothing. And the wheel handler
returns before `preventDefault()` when locked, so a wheel or trackpad
gesture over the background is not swallowed.

### 6. The selection ring scales with the zoom (glitchy look)

Old: the ring and its bar are separate elements in screen space,
repositioned on every `apply()` by `placeSelection()`, with the
comment that they stay crisp at any zoom.

New: selection is a CSS outline on the frame box, which lives in world
space, so the outline is hairline thin when zoomed out and very thick
when zoomed in. The selection bar itself is screen space and fine.

### 7. Smaller differences

- Zoom buttons: old uses 1.25 in and 0.8 out, the same pair as its
  keyboard shortcuts. New buttons use 1.3 and 0.77 while its keyboard
  uses 1.25 and 0.8. Not a bug, just inconsistent.
- Viewport cursor: old sets `cursor: grab` (grabbing while dragging).
  New only sets the grabbing cursor, so the resting cursor is the
  default arrow.
- Scroll chaining: neither app sets `overscroll-behavior`. The new app
  has two genuinely scrollable areas (the home list and the outline),
  so pull to refresh and chain scrolling are worth blocking there.
  This is an addition, not a port.
- Minimap: the new minimap removes its pointermove listener only on
  pointerup. A pointercancel leaves it attached. The old canvas has
  no minimap; this is a new code tidy up, spotted while reading.
- Live candidate choice: old sorts visible frames by on screen area
  and only goes live when a frame is shown larger than its preview
  image resolution. New sorts by distance from the centre and goes
  live at 260px of screen width. Different, not obviously worse, and
  the preview images here are full frame resolution, so the old rule
  would rarely trigger. Left as is.

## What was changed in the new canvas

See the fix pass that follows this document in git history:

- `live.js`: never swap frames while a gesture is active, ported from
  the old `updateLive` guard.
- `main.js`: double tap detection in the tap handler, ported from the
  old `tap()`; the native dblclick listener is gone.
- `main.js` and `live.js`: Try it hides the controls, a press outside
  the frame ends it, and Escape inside a live iframe ends it.
- `camera.js`: the wheel handler preventDefaults before the locked
  check, as the old one does.
- `main.js`: the selection outline width is counter scaled from the
  camera zoom so it stays about 4 screen pixels at any zoom.
- `styles.css`: one consistent control size, 40px minimum touch
  targets, a fixed minimum width and tabular numbers for the zoom
  level, safe area insets for the controls, top bars and panel toggle,
  user-select none on the viewport, no tap highlight, overscroll
  behavior on the scrollable areas, grab cursor on the viewport.
- `minimap.js`: pointercancel also removes the move listener.
