// Level of detail for HTML frames.
// Every HTML frame starts as a screenshot preview image (made by
// scripts/thumbs.mjs). A live iframe is only loaded when the frame is
// near the viewport, shown large enough to need it, and inside the
// live budget. That keeps boards with many heavy frames smooth.

const isTouch = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
const isSmall = typeof innerWidth !== "undefined" && innerWidth < 700;
export const LIVE_BUDGET = isSmall ? 3 : isTouch ? 6 : 8;

export class LiveFrames {
  constructor() {
    this.slots = [];
    this.cullList = [];
    this.timer = 0;
    // Set by main.js: returns true while a pan or pinch is in progress.
    this.gestureActive = null;
    // Set by main.js: called with (slot, iframe) when a live frame loads.
    this.onLoad = null;
  }

  register(slot) {
    this.slots.push(slot);
  }

  // Culling registry: every frame and flow node on the board, with
  // its world box. Separate from the live slots: culling covers
  // every frame type, liveness only HTML frames.
  registerCull(el, box) {
    this.cullList.push({ el, ...box });
  }

  schedule(view, viewport) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.update(view, viewport), 140);
  }

  // Frames well outside the viewport stop being rendered: their
  // element gets visibility hidden, which skips its paint and
  // compositing while keeping its geometry true (the Open view
  // and Present fits still measure real heights). The margin is
  // half a screenful on every side, so a frame is back before it
  // can be seen. This runs even mid gesture: it only ever hides
  // things far off screen, never anything under a finger.
  cullUpdate(view, viewport) {
    const vw = viewport.clientWidth / view.k;
    const vh = viewport.clientHeight / view.k;
    const wx = -view.x / view.k;
    const wy = -view.y / view.k;
    const mx = vw / 2;
    const my = vh / 2;
    for (const c of this.cullList) {
      const near =
        c.x + c.w > wx - mx &&
        c.x < wx + vw + mx &&
        c.y + c.h > wy - my &&
        c.y < wy + vh + my;
      const target = near ? "" : "hidden";
      if (c.el.style.visibility !== target) c.el.style.visibility = target;
    }
  }

  update(view, viewport) {
    this.cullUpdate(view, viewport);
    // Never swap a frame out from under a finger: wait until the
    // gesture ends. Ported from the Workflow canvas, where swapping
    // mid gesture could strand a pointer and make later pinches stick.
    if (this.gestureActive && this.gestureActive()) {
      this.schedule(view, viewport);
      return;
    }
    const vw = viewport.clientWidth / view.k;
    const vh = viewport.clientHeight / view.k;
    const wx = -view.x / view.k;
    const wy = -view.y / view.k;
    const margin = 300;

    const candidates = [];
    for (const slot of this.slots) {
      if (slot.type !== "html") continue;
      const f = slot.frame;
      const visible =
        f.x + f.width > wx - margin &&
        f.x < wx + vw + margin &&
        f.y + f.height > wy - margin &&
        f.y < wy + vh + margin;
      const largeEnough = f.width * view.k >= 260;
      if (visible && (largeEnough || slot.forceLive)) {
        const cx = f.x + f.width / 2 - (wx + vw / 2);
        const cy = f.y + f.height / 2 - (wy + vh / 2);
        candidates.push({ slot, dist: cx * cx + cy * cy });
      }
    }
    candidates.sort((a, b) => a.dist - b.dist);
    const keep = new Set(candidates.slice(0, LIVE_BUDGET).map((c) => c.slot));
    for (const slot of this.slots) if (slot.forceLive) keep.add(slot);

    for (const slot of this.slots) {
      if (slot.type !== "html") continue;
      if (keep.has(slot) && !slot.iframe) this._load(slot);
      if (!keep.has(slot) && slot.iframe && !slot.forceLive) this._unload(slot);
    }
  }

  _load(slot) {
    const iframe = document.createElement("iframe");
    iframe.src = slot.src;
    iframe.width = slot.frame.width;
    iframe.height = slot.frame.height;
    iframe.title = slot.frame.title;
    iframe.tabIndex = -1;
    iframe.className = "live-frame loading";
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
    iframe.addEventListener("load", () => {
      if (this.onLoad) this.onLoad(slot, iframe);
      requestAnimationFrame(() => {
        if (slot.iframe !== iframe) return;
        iframe.classList.remove("loading");
        if (slot.previewEl) slot.previewEl.style.opacity = "0";
      });
    });
    slot.iframe = iframe;
    slot.box.appendChild(iframe);
  }

  _unload(slot) {
    slot.iframe.remove();
    slot.iframe = null;
    if (slot.previewEl) slot.previewEl.style.opacity = "1";
  }
}
