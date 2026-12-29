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

export function createOpenView(deps) {
  let current = null;
  let rotated = false;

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

  function openFrame(item) {
    if (deps.present.active) deps.present.stop();
    current = item;
    rotated = false;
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
          // In the scrolling fit, gestures over the frame land in the
          // frame's own document, which has nowhere to scroll, and a
          // wheel there never reaches the stage at all, so the wheel
          // is forwarded to the stage here.
          const stage = $("open-stage");
          const scrolling = () => !!current && $("open-view").classList.contains("scrolls");
          win.addEventListener("wheel", (e) => {
            if (!scrolling()) return;
            e.preventDefault();
            stage.scrollTop += (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY);
          }, { passive: false });
          // Touch drags are topped up, not forwarded. A drag on the
          // frame may or may not chain up to the stage's native
          // scroll depending on the browser, so each move works out
          // where the finger is on the screen, reconstructed from the
          // frame's current position on it plus the touch position
          // inside the frame, and sets the stage scroll to exactly
          // the distance the finger travelled. The reconstruction
          // matters: the frame moves as the stage scrolls, so raw
          // in frame coordinates feed the scroll back into itself.
          // Where chaining already scrolled the right amount this is
          // a no-op, and nothing is ever prevented, so taps inside
          // the frame still click.
          let touch = null;
          win.addEventListener("touchstart", (e) => {
            const r = iframe.getBoundingClientRect();
            const scale = iframe.clientWidth ? r.width / iframe.clientWidth : 1;
            touch = { scale, top: stage.scrollTop, y: r.top + e.touches[0].clientY * scale };
          }, { passive: true });
          win.addEventListener("touchmove", (e) => {
            if (!touch || !scrolling()) return;
            const r = iframe.getBoundingClientRect();
            const y = r.top + e.touches[0].clientY * touch.scale;
            const want = touch.top + (touch.y - y);
            if (Math.abs(stage.scrollTop - want) > 2) stage.scrollTop = Math.max(0, want);
          }, { passive: true });
          win.addEventListener("touchend", () => { touch = null; }, { passive: true });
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
    // height plus a gap, so the top of the frame is never under
    // the header. In rotated mode the header stays upright and the
    // turned frame centres in the same space below it.
    const inset = $("open-head").offsetHeight + 14;
    // The bottom bar floats over the stage's lower edge. Reserve
    // its height and the gap under it, so a fitted frame's bottom
    // is clear of the bar, never tucked underneath it.
    const barReserve = $("open-bar").offsetHeight + 16 + 10;
    const fitH = Math.max(80, availH - inset - barReserve);
    const sFit = widthFit
      ? Math.min(2, availW / current.width)
      : Math.min(cap, availW / current.width, fitH / current.height);
    const sTurned = Math.min(cap, fitH / current.width, availW / current.height);
    const s = rotated ? sTurned : sFit;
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
    // scroll away. See the scrolls rules in styles.css.
    const scrolls = !rotated && boxH > fitH + 1;
    $("open-view").classList.toggle("scrolls", scrolls);
    // Centre the frame in the space below the header, or align it
    // to the top of that space when it scrolls. The CSS transform
    // does the centring around this top in the first case and only
    // the horizontal centring in the second.
    $("open-size").style.top = scrolls
      ? inset + "px"
      : inset + fitH / 2 + "px";
  }

  function closeOpen() {
    if (!current) return;
    current = null;
    rotated = false;
    $("open-view").classList.remove("scrolls");
    $("open-view").hidden = true;
    $("open-content").innerHTML = "";
    $("controls").hidden = false;
    $("hint").hidden = false;
    if (deps.hasSelection()) $("selection-bar").hidden = false;
  }

  function toggleRotate() {
    rotated = !rotated;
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
