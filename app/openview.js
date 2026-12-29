// The Open view: the selected frame full screen, over the canvas.
// The frame's name sits in a floating header at the top, with the
// rotate note as a quiet second line when turning would help; the
// segmented bar at the bottom holds actions only, Rotate, PNG and
// Done. The frame is fitted into the space below the header, so
// its top is never hidden under it, and its bottom stays clear of
// the bottom bar. The camera never moves, so closing returns to
// exactly where you were. HTML frames are live and interactive at
// natural size, scaled down only when they do not fit. Other
// frames scale to fit. A portrait frame in a portrait viewport
// fits by width and, when that makes it taller than the space
// below the header, aligns to the top of that space in a
// scrolling stage instead of bleeding off the top.
//
// The reader can zoom the frame itself, with a pinch, a wheel or
// a double tap, and drag it around while zoomed. The zoom is the
// view's own, applied to the fitted frame only: the header and
// the bar never scale. That is a deliberate defence as much as a
// feature. A pinch that starts on an HTML frame lands in the
// frame's own document, where the page's gesture prevention
// cannot reach it, and iOS browsers answer it with a page zoom
// that grows the chrome and, once the view refits into the
// shrunken visible band, leaves the frame the size it was. So
// the frame's gestures are stopped in its document and forwarded
// here, and the zoom happens in the transform instead.
//
// The view is sized to the visible rectangle of the page, not the
// layout viewport. In an in app browser, and in mobile Safari,
// the layout viewport can be taller than the part of the page
// actually on screen, because browser chrome overlays the rest:
// fitting the frame into the layout height centres it in space
// the reader cannot see, leaving a dead band above it and pushing
// its bottom towards the hidden part. visualViewport reports the
// visible part; the safe area insets report the parts the device
// or the host app's own chrome keep clear. The visible rectangle
// is where the two agree.
//
// deps: base() the board's folder URL, el and showFrameError the
// DOM helpers from main.js, present the Present mode (opening a
// frame leaves it), hasSelection() whether anything is selected.
const $ = (id) => document.getElementById(id);

// The visible rectangle of the page, in layout coordinates: the
// visual viewport, clipped to the layout viewport shrunk by the
// safe area insets. Pure arithmetic, so the tests can pin it.
// Falls back to the visual viewport alone, then the full layout,
// if the intersection comes out degenerate.
export function visibleRect({ vv, insets, layout }) {
  let left = 0;
  let top = 0;
  let right = layout.width;
  let bottom = layout.height;
  if (vv && vv.width > 0 && vv.height > 0) {
    left = Math.max(left, vv.offsetLeft || 0);
    top = Math.max(top, vv.offsetTop || 0);
    right = Math.min(right, (vv.offsetLeft || 0) + vv.width);
    bottom = Math.min(bottom, (vv.offsetTop || 0) + vv.height);
  }
  left = Math.max(left, insets.left);
  top = Math.max(top, insets.top);
  right = Math.min(right, layout.width - insets.right);
  bottom = Math.min(bottom, layout.height - insets.bottom);
  if (right - left >= 200 && bottom - top >= 200) {
    return { left, top, width: right - left, height: bottom - top };
  }
  if (vv && vv.width > 0 && vv.height > 0) {
    return { left: vv.offsetLeft || 0, top: vv.offsetTop || 0, width: vv.width, height: vv.height };
  }
  return { left: 0, top: 0, width: layout.width, height: layout.height };
}

// A probe element whose padding is the four safe area insets, so
// they can be read as numbers. It never shows. One probe serves
// every reader (the Open view, Present mode): created lazily, on
// the first read, and kept.
let insetsProbe = null;
export function readSafeInsets() {
  if (!insetsProbe) {
    insetsProbe = document.createElement("div");
    insetsProbe.style.cssText =
      "position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;" +
      "padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);";
    document.body.appendChild(insetsProbe);
  }
  const cs = getComputedStyle(insetsProbe);
  const n = (v) => parseFloat(v) || 0;
  return {
    top: n(cs.paddingTop),
    right: n(cs.paddingRight),
    bottom: n(cs.paddingBottom),
    left: n(cs.paddingLeft),
  };
}

// The side panel's box inside the visible rectangle: a 12px
// margin from the visible edges (the inset the panel's own
// toggle sits at), the stylesheet's width unless the visible
// band is narrower than the panel plus its margins, and, when a
// top bar is showing on a phone, a clearance that starts the
// panel below the bar instead of behind it. main.js measures
// the visible rectangle (visibleRect above) and the stylesheet
// width, and sets this box on the panel; the stylesheet's own
// geometry stays as the fallback for a browser with no
// visualViewport. Pure arithmetic, so the tests can pin it.
export function panelRect({ vis, width, barClearance = 0 }) {
  const inset = 12;
  return {
    left: vis.left + inset,
    top: vis.top + inset + barClearance,
    width: Math.min(width, Math.max(160, vis.width - inset * 2)),
    height: Math.max(200, vis.height - inset * 2 - barClearance),
  };
}

// How far a zoomed frame may be dragged: far enough to bring
// any part of it across the space it sits in, never so far that
// the space is left empty. box and space are the fitted box and
// the space, in the same axes (already swapped when the frame is
// turned). A flat margin covers the case where the box is
// smaller than the space, so a slight zoom can still be nudged.
// Pure arithmetic, so the tests can pin it.
export function clampPan({ boxW, boxH, spaceW, spaceH, x, y }) {
  const mx = Math.max(0, (boxW - spaceW) / 2) + 24;
  const my = Math.max(0, (boxH - spaceH) / 2) + 24;
  return {
    x: Math.min(mx, Math.max(-mx, x)),
    y: Math.min(my, Math.max(-my, y)),
  };
}

export function createOpenView(deps) {
  let current = null;
  let rotated = false;
  let zoom = 1;
  let pan = { x: 0, y: 0 };
  // The centre of the space the frame is fitted into, in screen
  // coordinates, recorded by every layoutOpen. Zooming is
  // anchored: the content point under the reader's fingers, or
  // under the cursor, stays under them as the scale changes.
  // Zooming around the centre of the space instead made the
  // frame swim about under a pinch, worse the further in you
  // went, which read as jitter.
  let spaceCentre = null;
  // True while a pinch or a zoomed drag is in progress, here or
  // forwarded from a frame. The visible rectangle can wobble
  // mid gesture in an in app browser; refitting into the wobble
  // fights the gesture, so visible change refits wait for the
  // gesture to end and then run once.
  let gesturing = false;

  function resetZoom() {
    zoom = 1;
    pan = { x: 0, y: 0 };
  }

  // Zoom to next, keeping the content point at the screen point
  // (ax, ay) fixed. A point at offset q from the space centre
  // sits at centre + pan + q * zoom on screen; solving for the
  // pan that keeps the anchored point still gives the formula
  // below. With no recorded centre yet, the zoom is plain.
  function setZoomAt(next, ax, ay) {
    const z = Math.min(4, Math.max(1, next));
    if (spaceCentre && z !== zoom) {
      const r = z / zoom;
      pan = {
        x: (ax - spaceCentre.x) * (1 - r) + pan.x * r,
        y: (ay - spaceCentre.y) * (1 - r) + pan.y * r,
      };
    }
    zoom = z;
    if (zoom === 1) pan = { x: 0, y: 0 };
    layoutOpen();
  }

  function setZoom(next) {
    if (spaceCentre) setZoomAt(next, spaceCentre.x, spaceCentre.y);
    else {
      zoom = Math.min(4, Math.max(1, next));
      if (zoom === 1) pan = { x: 0, y: 0 };
      layoutOpen();
    }
  }

  function zoomBy(factor) {
    setZoom(zoom * factor);
  }

  function panBy(dx, dy) {
    pan = { x: pan.x + dx, y: pan.y + dy };
    layoutOpen();
  }

  function safeInsets() {
    return readSafeInsets();
  }

  // Place the whole Open view over the visible rectangle of the
  // page (see the note at the top of this file). The header and
  // the bottom bar position themselves inside the view with the
  // safe area insets in their CSS; once the view itself sits
  // inside those insets, the CSS variables zero them out so they
  // are not counted twice. Without visualViewport the view keeps
  // its stylesheet geometry, the full layout, insets and all.
  function syncToVisible() {
    const view = $("open-view");
    const vv = window.visualViewport;
    if (!vv) return;
    const rect = visibleRect({
      vv,
      insets: safeInsets(),
      layout: { width: window.innerWidth, height: window.innerHeight },
    });
    view.style.left = rect.left + "px";
    view.style.top = rect.top + "px";
    view.style.width = rect.width + "px";
    view.style.height = rect.height + "px";
    view.style.right = "auto";
    view.style.bottom = "auto";
    view.style.setProperty("--open-sat", "0px");
    view.style.setProperty("--open-sab", "0px");
  }

  // Browser chrome coming and going (an in app browser's bars, a
  // phone's URL bar collapsing) changes the visible rectangle
  // without necessarily firing a window resize. Mid gesture the
  // changes are the gesture's own wobble, so they are skipped;
  // the gesture's end runs the refit once.
  if (window.visualViewport) {
    const onVisibleChange = () => { if (current && !gesturing) layoutOpen(); };
    window.visualViewport.addEventListener("resize", onVisibleChange);
    window.visualViewport.addEventListener("scroll", onVisibleChange);
  }

  // Zoom and pan gestures on the stage itself: a wheel (a
  // trackpad pinch arrives as a wheel with ctrl held), a two
  // finger pinch, a drag while zoomed, a double tap or click to
  // toggle. These cover the backdrop and the frames that live in
  // this document (images and markdown cards); HTML frames run
  // in their own document and forward their gestures from the
  // load handler in openFrame. In the scrolling fit a plain
  // wheel keeps its scroll, so the tall frame still reads as a
  // page; a pinch or a zoomed drag takes over from there.
  //
  // Touch is handled as touch, not through pointer events. An
  // earlier version pinched through pointer events and never
  // prevented a single touch move, and in an in app browser,
  // whose own gesture handling is only partly held off by
  // touch-action, the browser's page zoom and this view's zoom
  // fought over the same gesture while the visible rectangle
  // refits landed mid pinch: the frame jittered about even
  // though the zoom itself worked. Owning the touches, and
  // preventing them, is what fixed the same fight inside HTML
  // frames. Pointer events are left to the mouse and the pen,
  // which only ever drag.
  const stageEl = $("open-stage");
  stageEl.addEventListener("wheel", (e) => {
    if (!current) return;
    if (zoom === 1 && !e.ctrlKey && $("open-view").classList.contains("scrolls")) return;
    e.preventDefault();
    setZoomAt(zoom * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
  }, { passive: false });
  let stageTouch = null;
  stageEl.addEventListener("touchstart", (e) => {
    if (!current) return;
    if (e.touches.length === 2) {
      const a = e.touches[0];
      const b = e.touches[1];
      stageTouch = {
        pinch: true,
        d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
        mx: (a.clientX + b.clientX) / 2,
        my: (a.clientY + b.clientY) / 2,
      };
      gesturing = true;
      e.preventDefault();
    } else if (e.touches.length === 1 && zoom > 1) {
      stageTouch = { pinch: false, x: e.touches[0].clientX, y: e.touches[0].clientY };
      gesturing = true;
      e.preventDefault();
    }
  }, { passive: false });
  stageEl.addEventListener("touchmove", (e) => {
    if (!stageTouch) return;
    e.preventDefault();
    if (stageTouch.pinch && e.touches.length === 2) {
      const a = e.touches[0];
      const b = e.touches[1];
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const mx = (a.clientX + b.clientX) / 2;
      const my = (a.clientY + b.clientY) / 2;
      panBy(mx - stageTouch.mx, my - stageTouch.my);
      if (stageTouch.d > 0 && d > 0) setZoomAt(zoom * (d / stageTouch.d), mx, my);
      stageTouch.d = d;
      stageTouch.mx = mx;
      stageTouch.my = my;
    } else if (!stageTouch.pinch && e.touches.length === 1) {
      panBy(e.touches[0].clientX - stageTouch.x, e.touches[0].clientY - stageTouch.y);
      stageTouch.x = e.touches[0].clientX;
      stageTouch.y = e.touches[0].clientY;
    }
  }, { passive: false });
  const endStageTouch = () => {
    if (!stageTouch) return;
    stageTouch = null;
    gesturing = false;
    if (current) layoutOpen();
  };
  stageEl.addEventListener("touchend", endStageTouch);
  stageEl.addEventListener("touchcancel", endStageTouch);
  // Mouse and pen: a drag pans while zoomed. Touch pointers are
  // ignored here; the touch handlers above own them, and
  // answering both would double every move.
  let mouseDrag = null;
  stageEl.addEventListener("pointerdown", (e) => {
    if (!current || e.pointerType === "touch" || zoom <= 1) return;
    mouseDrag = { x: e.clientX, y: e.clientY };
    try { stageEl.setPointerCapture(e.pointerId); } catch {}
  });
  stageEl.addEventListener("pointermove", (e) => {
    if (!mouseDrag || e.pointerType === "touch") return;
    panBy(e.clientX - mouseDrag.x, e.clientY - mouseDrag.y);
    mouseDrag.x = e.clientX;
    mouseDrag.y = e.clientY;
  });
  const endMouseDrag = () => { mouseDrag = null; };
  stageEl.addEventListener("pointerup", endMouseDrag);
  stageEl.addEventListener("pointercancel", endMouseDrag);
  stageEl.addEventListener("dblclick", () => {
    if (current) setZoom(zoom > 1 ? 1 : 2);
  });

  function openFrame(item) {
    if (deps.present.active) deps.present.stop();
    current = item;
    rotated = false;
    resetZoom();
    $("open-title").textContent = item.title;
    const content = $("open-content");
    content.innerHTML = "";
    const box = deps.el("div", "frame-box", content);
    box.style.width = item.width + "px";
    box.style.height = item.height + "px";
    const src = deps.base() + item.src;
    if (item.broken) {
      deps.showFrameError(box, `This frame cannot be shown. ${item.broken}. Fix the preset in scene.json.`);
    } else if (item.type === "html") {
      const iframe = deps.el("iframe", "open-frame", box);
      iframe.src = src;
      // A transparent shield over the frame takes every gesture
      // in this document, where the stage's own handlers own
      // them. Prevention inside the frame's document, below, was
      // not enough on a phone: an in app browser can still pinch
      // zoom the frame's content natively, the frame documents
      // carry no viewport limits of their own, and the native
      // zoom and this view's zoom then fought, growing and
      // shrinking over each other, which read as the frame
      // zooming in and out. With the shield, a touch over a web
      // page behaves exactly like a touch over a photograph.
      // The one thing the shield would take away is tapping
      // inside the frame, so a click is forwarded to whatever
      // sits at that point in the frame's own document.
      const shield = deps.el("div", "open-shield", box);
      shield.addEventListener("click", (e) => {
        const win = iframe.contentWindow;
        if (!win || !win.document) return;
        const r = iframe.getBoundingClientRect();
        const scale = iframe.clientWidth ? r.width / iframe.clientWidth : 1;
        const el = win.document.elementFromPoint(
          (e.clientX - r.left) / scale,
          (e.clientY - r.top) / scale,
        );
        if (el) el.click();
      });
      iframe.addEventListener("load", () => {
        try {
          const win = iframe.contentWindow;
          // Escape pressed while the open screen has focus still closes it.
          win.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeOpen();
          });
          // The frame's document gets no say in page zoom. The
          // shield above the frame takes gestures in the parent
          // document; this is the second line of defence for any
          // gesture that still arrives here, stopped in this
          // document and forwarded to the view's own zoom and pan
          // instead. touch-action none makes the frame report
          // its touches rather than spend them on its own
          // gestures; the frame is a fixed size box with nowhere
          // to scroll, and taps still click through.
          win.addEventListener("gesturestart", (e) => e.preventDefault());
          win.addEventListener("gesturechange", (e) => e.preventDefault());
          const doc = iframe.contentDocument;
          if (doc) {
            doc.documentElement.style.touchAction = "none";
            if (doc.body) doc.body.style.touchAction = "none";
          }
          // Gestures over the frame land in the frame's own
          // document and never reach the stage at all, so the
          // wheel is forwarded here: to the stage's scroll in the
          // scrolling fit at the fitted size, and to the zoom
          // everywhere else (a trackpad pinch arrives as a wheel
          // with ctrl held, and zooms in every fit).
          const stage = $("open-stage");
          const scrolling = () => !!current && $("open-view").classList.contains("scrolls");
          win.addEventListener("wheel", (e) => {
            if (!current) return;
            if (scrolling() && zoom === 1 && !e.ctrlKey) {
              e.preventDefault();
              stage.scrollTop += (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY);
              return;
            }
            e.preventDefault();
            // Anchored at the cursor, in screen coordinates: the
            // wheel event's position is in frame coordinates, so
            // it is reconstructed the same way as a touch point.
            const r = iframe.getBoundingClientRect();
            const scale = iframe.clientWidth ? r.width / iframe.clientWidth : 1;
            setZoomAt(
              zoom * Math.exp(-e.deltaY * 0.002),
              r.left + e.clientX * scale,
              r.top + e.clientY * scale,
            );
          }, { passive: false });
          win.addEventListener("dblclick", () => {
            if (current) setZoom(zoom > 1 ? 1 : 2);
          });
          // A mouse drag on the frame pans it while zoomed. The
          // deltas are in frame coordinates, so they are scaled
          // by the frame's current on screen scale, measured the
          // same way as the touch reconstruction below.
          let mouseDrag = null;
          win.addEventListener("mousedown", (e) => {
            if (zoom <= 1) return;
            const r = iframe.getBoundingClientRect();
            const scale = iframe.clientWidth ? r.width / iframe.clientWidth : 1;
            mouseDrag = { scale, x: e.clientX, y: e.clientY };
          });
          win.addEventListener("mousemove", (e) => {
            if (!mouseDrag) return;
            panBy((e.clientX - mouseDrag.x) * mouseDrag.scale, (e.clientY - mouseDrag.y) * mouseDrag.scale);
            mouseDrag.x = e.clientX;
            mouseDrag.y = e.clientY;
          });
          win.addEventListener("mouseup", () => { mouseDrag = null; });
          // Touch drags are topped up, not forwarded. A drag on the
          // frame may or may not chain up to the stage's native
          // scroll depending on the browser, so each move works out
          // where the finger is on the screen, reconstructed from
          // the frame's current position on it plus the touch
          // position inside the frame, and sets the stage scroll
          // to exactly the distance the finger travelled. The
          // reconstruction matters: the frame moves as the stage
          // scrolls, so raw in frame coordinates feed the scroll
          // back into itself. Where chaining already scrolled the
          // right amount this is a no-op, and nothing is ever
          // prevented in that case, so taps inside the frame still
          // click. A pinch, and a drag while zoomed, are the view's
          // own: those are prevented and forwarded to the zoom and
          // pan, in the same reconstructed screen coordinates.
          let touch = null;
          let pinch = null;
          const screenPoint = (t, scale) => {
            const r = iframe.getBoundingClientRect();
            return { x: r.left + t.clientX * scale, y: r.top + t.clientY * scale };
          };
          win.addEventListener("touchstart", (e) => {
            const r = iframe.getBoundingClientRect();
            const scale = iframe.clientWidth ? r.width / iframe.clientWidth : 1;
            if (e.touches.length === 2) {
              const a = screenPoint(e.touches[0], scale);
              const b = screenPoint(e.touches[1], scale);
              pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
              gesturing = true;
              touch = null;
            } else if (e.touches.length === 1) {
              const p = screenPoint(e.touches[0], scale);
              touch = { scale, top: stage.scrollTop, y: p.y, x: p.x };
              pinch = null;
            }
          }, { passive: true });
          win.addEventListener("touchmove", (e) => {
            if (pinch && e.touches.length === 2) {
              e.preventDefault();
              const r = iframe.getBoundingClientRect();
              const scale = iframe.clientWidth ? r.width / iframe.clientWidth : 1;
              const a = screenPoint(e.touches[0], scale);
              const b = screenPoint(e.touches[1], scale);
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              // Incremental and anchored at the fingers'
              // midpoint, the same discipline as the stage's own
              // pinch: the step's ratio applies around where the
              // fingers are now, so the content under them stays
              // under them instead of swimming toward the centre.
              panBy(mx - pinch.mx, my - pinch.my);
              if (pinch.d > 0 && d > 0) setZoomAt(zoom * (d / pinch.d), mx, my);
              pinch.d = d;
              pinch.mx = mx;
              pinch.my = my;
              return;
            }
            if (!touch) return;
            const p = screenPoint(e.touches[0], touch.scale);
            if (zoom > 1) {
              e.preventDefault();
              panBy(p.x - touch.x, p.y - touch.y);
              touch.x = p.x;
              touch.y = p.y;
              return;
            }
            if (!scrolling()) return;
            const want = touch.top + (touch.y - p.y);
            if (Math.abs(stage.scrollTop - want) > 2) stage.scrollTop = Math.max(0, want);
          }, { passive: false });
          const endTouch = () => {
            touch = null;
            pinch = null;
            if (gesturing) {
              gesturing = false;
              if (current) layoutOpen();
            }
          };
          win.addEventListener("touchend", endTouch, { passive: true });
          win.addEventListener("touchcancel", endTouch, { passive: true });
        } catch {}
      });
    } else if (item.type === "image") {
      const img = deps.el("img", "content-image", box);
      // A mouse drag on the open image pans it while zoomed; the
      // browser's own picture dragging would ghost it instead.
      img.draggable = false;
      img.addEventListener("error", () => {
        img.remove();
        deps.showFrameError(box, `Could not load this image. Check the file ${item.src} exists.`);
      });
      img.src = src;
      img.alt = item.title;
    } else if (item.type === "markdown") {
      const card = deps.el("div", "md-card", box);
      const source = item._el ? item._el.querySelector(".md-card") : null;
      card.innerHTML = source ? source.innerHTML : "";
    }
    $("open-view").hidden = false;
    // The canvas chrome steps back while a frame is open.
    $("controls").hidden = true;
    $("hint").hidden = true;
    $("selection-bar").hidden = true;
    layoutOpen();
    // Every open starts at the top of the frame.
    $("open-stage").scrollTop = 0;
  }

  function layoutOpen() {
    if (!current) return;
    syncToVisible();
    const stage = $("open-stage");
    // The stage fills the Open view, which syncToVisible has just
    // placed over the visible rectangle of the page, so the stage
    // size is the size the reader can actually see, not the full
    // layout viewport behind the browser's chrome.
    const availW = Math.max(80, stage.clientWidth);
    const availH = Math.max(80, stage.clientHeight);
    // HTML frames never grow past natural size. Other frames may grow
    // to fill the space, up to twice natural size.
    const cap = current.type === "html" ? 1 : 2;
    // If the device itself has turned landscape, any in page rotation
    // is undone: the frame fits the space as it now is.
    if (rotated && availW >= availH) rotated = false;
    // A portrait frame in a portrait space fits by width, edge to
    // edge, with no backdrop strips down the sides. Width fit can
    // take the scale a whisker past natural size (a 390 wide frame
    // on a 393 wide screen), so this branch allows up to twice
    // natural size for every type.
    const widthFit = availH > availW && current.height > current.width;
    // A wide frame in a portrait space shrinks to fit its width. When
    // turning it would make it substantially bigger, offer both ways:
    // the rotate note in the header, and a Rotate button that turns
    // the frame in the page for phones with rotation lock on. The
    // offer is judged on the full stage geometry first, because the
    // header's height depends on whether the note shows, and the
    // real fit below depends on the header's height.
    const sFitFull = widthFit
      ? Math.min(2, availW / current.width)
      : Math.min(cap, availW / current.width, availH / current.height);
    const sTurnedFull = Math.min(cap, availH / current.width, availW / current.height);
    const canRotate = availH > availW && sTurnedFull > sFitFull * 1.3;
    $("open-rotate").hidden = !(canRotate || rotated);
    // The divider after Rotate hides with it, so the bar never
    // opens with a stray line at its left edge.
    $("open-rotate-sep").hidden = $("open-rotate").hidden;
    $("open-hint").hidden = !(canRotate && !rotated);
    // The header floats over the top of the stage. The frame is
    // fitted into, and centred in, the space below it, header
    // height plus a clear gap, so the top of the frame is never
    // under the header and never crowds it either: when a frame
    // fills its space the gap below the pill is this constant, so
    // it is set generously. In rotated mode the header stays
    // upright and the turned frame centres in the same space
    // below it.
    const inset = $("open-head").offsetHeight + 26;
    // The bottom bar floats over the stage's lower edge. Reserve
    // its height and the gap under it, so a fitted frame's bottom
    // is clear of the bar, never tucked underneath it.
    const barReserve = $("open-bar").offsetHeight + 16 + 10;
    const fitH = Math.max(80, availH - inset - barReserve);
    const sFit = widthFit
      ? Math.min(2, availW / current.width)
      : Math.min(cap, availW / current.width, fitH / current.height);
    const sTurned = Math.min(cap, fitH / current.width, availW / current.height);
    // The reader's own zoom multiplies the fit. At zoom 1 every
    // number below is exactly what it was before zoom existed.
    const s = (rotated ? sTurned : sFit) * zoom;
    const boxW = (rotated ? current.height : current.width) * s;
    const boxH = (rotated ? current.width : current.height) * s;
    $("open-size").style.width = boxW + "px";
    $("open-size").style.height = boxH + "px";
    const content = $("open-content");
    content.style.width = current.width + "px";
    content.style.height = current.height + "px";
    content.style.transform = rotated
      ? `translate(${current.height * s}px, 0) rotate(90deg) scale(${s})`
      : `scale(${s})`;
    // When the frame touches the edges of its space, square its
    // corners and drop the shadow so it reads as full screen, not
    // a floating card.
    const flush = boxW >= availW - 1 || boxH >= fitH - 1;
    $("open-view").classList.toggle("flush", flush);
    // A portrait frame width fitted into a shorter viewport ends up
    // taller than the space below the header. Centring it would
    // bleed its top off screen with no way to reach it, so instead
    // it aligns to the top of that space and the stage scrolls: the
    // top of the frame, where titles and status bars live, is
    // always shown first, clear of the header, and the rest is a
    // scroll away. See the scrolls rules in styles.css. Zooming
    // leaves the scrolling fit behind: a zoomed frame is centred
    // and dragged, not scrolled, and dropping back to the fitted
    // size restores the scroll.
    const scrolls = !rotated && zoom === 1 && boxH > fitH + 1;
    $("open-view").classList.toggle("scrolls", scrolls);
    $("open-view").classList.toggle("zoomed", zoom > 1);
    // Where the fitted space sits on the screen, for anchored
    // zooming: its centre is the stage's centre across, and the
    // middle of the space below the header down.
    const stageRect = stage.getBoundingClientRect();
    spaceCentre = {
      x: stageRect.left + availW / 2,
      y: stageRect.top + inset + fitH / 2,
    };
    // Centre the frame in the space below the header, or align it
    // to the top of that space when it scrolls. The CSS transform
    // does the centring around this top in the first case and only
    // the horizontal centring in the second. The pan rides on the
    // same transform, clamped so a zoomed frame can be dragged
    // anywhere across the space but never lost off it; in the
    // scrolling fit the stylesheet's own transform rules apply
    // and the inline one is cleared.
    pan = clampPan({ boxW, boxH, spaceW: availW, spaceH: fitH, x: pan.x, y: pan.y });
    const sizeEl = $("open-size");
    sizeEl.style.top = scrolls
      ? inset + "px"
      : inset + fitH / 2 + "px";
    sizeEl.style.transform = scrolls
      ? ""
      : `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))`;
  }

  function closeOpen() {
    if (!current) return;
    current = null;
    rotated = false;
    resetZoom();
    $("open-view").classList.remove("scrolls");
    $("open-view").hidden = true;
    $("open-content").innerHTML = "";
    $("controls").hidden = false;
    $("hint").hidden = false;
    if (deps.hasSelection()) $("selection-bar").hidden = false;
  }

  function toggleRotate() {
    rotated = !rotated;
    resetZoom();
    layoutOpen();
  }

  return {
    open: openFrame,
    layout: layoutOpen,
    close: closeOpen,
    toggleRotate,
    get item() { return current; },
    get active() { return !!current; },
  };
}
