// Present mode: a clean one frame at a time slideshow. All other
// chrome hides (see the presenting rules in styles.css) and what
// remains is kept as simple as it can be: one bar at the bottom
// holding only Back, the counter and frame title, and Next; Exit
// as a small pill at the top right; and, only where turning a
// frame earns its keep, a Rotate pill at the top left, labelled
// in words like everything else. Each step fits the whole frame,
// caption included, into the visible area between those pills and
// the bar: never cropped, never under the chrome. Leaving Present
// restores the camera to exactly where it was before Present
// started.
//
// The fit area is the visible rectangle of the page, not the
// layout viewport, the same discipline as the Open view: in an in
// app browser the layout viewport can be taller than the part of
// the page actually on screen, and fitting into the layout height
// centres the frame in space the reader cannot see and parks the
// bar below the visible band altogether. visibleRect and the safe
// area probe are shared with the Open view (openview.js).
//
// A wide frame on a portrait phone can be turned in the page from
// the Rotate pill, like the Open view's Rotate: the viewport
// element itself turns, the bar and the pills stay upright, and
// rotation is per frame.
//
// deps: items() the board's items in order, camera() the board
// camera, select(item) the board selection, isOpen() whether the
// Open view is up, hasSelection() whether anything is selected.
import { CAPTION_H } from "./layout.js";
import { visibleRect, readSafeInsets } from "./openview.js";

const $ = (id) => document.getElementById(id);

// The screen area a step fits into, in the coordinate space the
// camera works in (the viewport element's own layout space).
// vis is the visible rectangle in layout coordinates, from
// visibleRect; layoutW is the layout width, which the turned
// viewport's local axes are measured against. The zones held back
// from the frame: at the top, the pills' row (their inset from
// the visible top, their height, and a clear gap); at the bottom,
// the present bar's zone plus a clear margin. Pure arithmetic, so
// the tests can pin it.
//
// When the viewport is turned in the page, its local x axis runs
// down the screen and its local y axis runs from the screen's
// right edge leftwards. The upright bar sits over the turned
// view's high x strip and the pills over its low x strip, so the
// same two zones come off the local x axis instead, and the
// visible band's width runs along local y.
export function presentFitRect({ vis, layoutW, rotated, barH, pillH }) {
  const pad = 20;
  const topZone = 12 + pillH + 14;
  const bottomZone = barH + 16 + 16;
  if (!rotated) {
    return {
      x: vis.left + pad,
      y: vis.top + topZone,
      w: Math.max(80, vis.width - pad * 2),
      h: Math.max(80, vis.height - topZone - bottomZone),
    };
  }
  return {
    x: vis.top + topZone,
    y: layoutW - vis.left - vis.width + pad,
    w: Math.max(80, vis.height - topZone - bottomZone),
    h: Math.max(80, vis.width - pad * 2),
  };
}

export function createPresent(deps) {
  let index = -1;
  let returnView = null;
  let rotated = false;

  let smoothTimer = null;

  // Present moves glide. The class is only on the world while a
  // programmatic present move runs, so hand dragging stays direct.
  function animateCamera(move) {
    const world = deps.camera().world;
    world.classList.add("smooth");
    move();
    clearTimeout(smoothTimer);
    smoothTimer = setTimeout(() => world.classList.remove("smooth"), 500);
  }

  // The visible rectangle of the page, the Open view's measure:
  // the visual viewport clipped to the layout viewport shrunk by
  // the safe area insets.
  function visibleArea() {
    const vv = window.visualViewport;
    return visibleRect({
      vv: vv ? { width: vv.width, height: vv.height, offsetLeft: vv.offsetLeft, offsetTop: vv.offsetTop } : null,
      insets: readSafeInsets(),
      layout: { width: innerWidth, height: innerHeight },
    });
  }

  // Browser chrome coming and going changes the visible rectangle
  // without necessarily firing a window resize; while presenting,
  // refit the current frame when it moves.
  if (window.visualViewport) {
    const onVisibleChange = () => { if (index >= 0) refitPresent(); };
    window.visualViewport.addEventListener("resize", onVisibleChange);
    window.visualViewport.addEventListener("scroll", onVisibleChange);
  }

  // The box a step has to fit: the frame plus its caption below it.
  // The element itself is the truth here: its layout height is the
  // frame plus however tall its caption actually wrapped, which no
  // fixed allowance guesses right for every caption.
  function presentItemBox(item) {
    if (item._el) return { x: item.x, y: item.y, w: item.width, h: item._el.offsetHeight };
    if (item.kind === "node") return { x: item.x, y: item.y, w: item.width, h: item.height };
    return { x: item.x, y: item.y - 10, w: item.width, h: item.height + CAPTION_H + 10 };
  }

  function presentRect(isRotated) {
    return presentFitRect({
      vis: visibleArea(),
      layoutW: innerWidth,
      rotated: isRotated,
      barH: $("present-bar").offsetHeight || 52,
      pillH: $("present-exit").offsetHeight || 36,
    });
  }

  function presentScale(item, isRotated) {
    const b = presentItemBox(item);
    const r = presentRect(isRotated);
    return Math.min(r.w / b.w, r.h / b.h);
  }

  // The Open view's rotate rule, same threshold: a portrait screen,
  // and turning the frame would make it over 1.3x bigger. Present
  // adds one condition: the frame must actually be shrunk to fit
  // (fitted scale under 1), so small items that are already enlarged,
  // like flow nodes, never offer a pointless turn.
  function canPresentRotate(item) {
    const vis = visibleArea();
    if (vis.width >= vis.height) return false;
    const sFit = presentScale(item, false);
    return sFit < 1 && presentScale(item, true) > sFit * 1.3;
  }

  // The turned viewport is sized in measured pixels, not with
  // the stylesheet's 100vh and 100vw: on iOS those units describe
  // the largest viewport, not the current layout, and any
  // difference shifts the whole turned world along the screen by
  // half of it, which slides one end of the fitted frame under
  // the chrome or off the edge. presentFitRect is written against
  // innerWidth and innerHeight, so the element is made exactly
  // that size, and the stylesheet sizes stay as the fallback for
  // the moment before this runs.
  function sizeTurnedViewport() {
    const vp = $("viewport");
    if (rotated) {
      vp.style.width = innerHeight + "px";
      vp.style.height = innerWidth + "px";
    } else {
      vp.style.width = "";
      vp.style.height = "";
    }
  }

  function setPresentRotated(on) {
    rotated = on;
    $("viewport").classList.toggle("present-rotated", on);
    sizeTurnedViewport();
    // In the turned view the pointer maths no longer line up, and a
    // slideshow does not need them: the bar and the keys navigate.
    deps.camera().locked = on;
    $("present-rotate").setAttribute("aria-pressed", String(on));
  }

  function syncPresentRotate(item) {
    const show = canPresentRotate(item) || rotated;
    $("present-rotate").hidden = !show;
  }

  function fitPresent(item) {
    const b = presentItemBox(item);
    deps.camera().fitRectIn(b.x, b.y, b.w, b.h, presentRect(rotated));
  }

  function startPresent(startAt) {
    if (!deps.items().length) return;
    if (index < 0) returnView = { ...deps.camera().view };
    index = startAt;
    if (rotated) setPresentRotated(false);
    $("board-ui").classList.add("presenting");
    $("present-bar").hidden = false;
    $("present-exit").hidden = false;
    showPresent();
  }

  function stepPresent(delta) {
    index = Math.min(deps.items().length - 1, Math.max(0, index + delta));
    showPresent();
  }

  function showPresent() {
    const item = deps.items()[index];
    deps.select(item);
    // Rotation is per frame: it carries to the next frame only while
    // turning that frame still earns its keep, and resets otherwise.
    if (rotated && !canPresentRotate(item)) setPresentRotated(false);
    syncPresentRotate(item);
    $("present-count").textContent = `${index + 1} of ${deps.items().length}`;
    $("present-name").textContent = item.title;
    // Dead ends are disabled outright, not just clamped: Back on the
    // first frame, Next on the last.
    $("present-prev").disabled = index === 0;
    $("present-next").disabled = index === deps.items().length - 1;
    animateCamera(() => fitPresent(item));
    $("selection-bar").hidden = true;
  }

  // A resize or a real device turn while presenting: recheck the
  // rotation still applies, then refit the current frame in place.
  function refitPresent() {
    const item = deps.items()[index];
    if (!item) return;
    if (rotated) sizeTurnedViewport();
    if (rotated && !canPresentRotate(item)) setPresentRotated(false);
    syncPresentRotate(item);
    fitPresent(item);
  }

  function stopPresent() {
    index = -1;
    if (rotated) setPresentRotated(false);
    $("board-ui").classList.remove("presenting");
    $("present-bar").hidden = true;
    $("present-exit").hidden = true;
    $("present-rotate").hidden = true;
    if (deps.hasSelection() && !deps.isOpen()) $("selection-bar").hidden = false;
    if (returnView) {
      const back = returnView;
      returnView = null;
      animateCamera(() => deps.camera().setView(back));
    }
  }

  // The Rotate pill: turn the current frame, or turn back.
  function toggleRotate() {
    if (index < 0) return;
    setPresentRotated(!rotated);
    animateCamera(() => fitPresent(deps.items()[index]));
  }

  return {
    start: startPresent,
    stop: stopPresent,
    step: stepPresent,
    refit: refitPresent,
    toggleRotate,
    get index() { return index; },
    get active() { return index >= 0; },
  };
}
