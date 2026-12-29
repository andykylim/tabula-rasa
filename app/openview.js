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

  function resetZoom() {
    zoom = 1;
    pan = { x: 0, y: 0 };
  }

  function setZoom(next) {
    zoom = Math.min(4, Math.max(1, next));
    if (zoom === 1) pan = { x: 0, y: 0 };
    layoutOpen();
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
  // without necessarily firing a window resize.
  if (window.visualViewport) {
    const onVisibleChange = () => { if (current) layoutOpen(); };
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
  const stageEl = $("open-stage");
  stageEl.addEventListener("wheel", (e) => {
    if (!current) return;
    if (zoom === 1 && !e.ctrlKey && $("open-view").classList.contains("scrolls")) return;
    e.preventDefault();
    zoomBy(Math.exp(-e.deltaY * 0.002));
  }, { passive: false });
  const stagePointers = new Map();
  let stagePinch = null;
  stageEl.addEventListener("pointerdown", (e) => {
    if (!current) return;
    stagePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (stagePointers.size === 2) {
      const [a, b] = [...stagePointers.values()];
      stagePinch = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom };
    }
    try { stageEl.setPointerCapture(e.pointerId); } catch {}
  });
  stageEl.addEventListener("pointermove", (e) => {
    if (!stagePointers.has(e.pointerId)) return;
    const prev = stagePointers.get(e.pointerId);
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    stagePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (stagePinch && stagePointers.size === 2) {
      const [a, b] = [...stagePointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (stagePinch.d > 0) setZoom(stagePinch.zoom * (d / stagePinch.d));
      panBy(dx / 2, dy / 2);
    } else if (zoom > 1) {
      panBy(dx, dy);
    }
  });
  const endStagePointer = (e) => {
    stagePointers.delete(e.pointerId);
    if (stagePointers.size < 2) stagePinch = null;
  };
  stageEl.addEventListener("pointerup", endStagePointer);
  stageEl.addEventListener("pointercancel", endStagePointer);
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
      iframe.addEventListener("load", () => {
        try {
          const win = iframe.contentWindow;
          // Escape pressed while the open screen has focus still closes it.
          win.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeOpen();
          });
          // The frame's document gets no say in page zoom. A pinch
          // that starts here never reaches the parent document's
          // gesture prevention, and iOS browsers answer it with a
          // page zoom: the chrome grows, the view refits into the
          // shrunken band, and the frame ends up the size it was.
          // So the gesture is stopped in this document and every
          // gesture below is forwarded to the view's own zoom and
          // pan instead. touch-action none makes the frame report
          // its touches rather than spend them on its own gestures;
          // the frame is a fixed size box with nowhere to scroll,
          // and taps still click through.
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
            zoomBy(Math.exp(-e.deltaY * 0.002));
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
              pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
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
              if (pinch.d > 0) setZoom(pinch.zoom * (d / pinch.d));
              panBy(mx - pinch.mx, my - pinch.my);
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
          const endTouch = () => { touch = null; pinch = null; };
          win.addEventListener("touchend", endTouch, { passive: true });
          win.addEventListener("touchcancel", endTouch, { passive: true });
        } catch {}
      });
    } else if (item.type === "image") {
      const img = deps.el("img", "content-image", box);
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
