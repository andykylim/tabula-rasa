// Camera: a view {x, y, k} over a world element. Ported from the proven
// Workflow canvas model and kept free of any board specific code.

export const MIN_ZOOM = 0.02;
export const MAX_ZOOM = 4;

export class Camera {
  constructor(viewport, world, onChange) {
    this.viewport = viewport;
    this.world = world;
    this.onChange = onChange;
    this.view = { x: 0, y: 0, k: 1 };
    this.pointers = new Map();
    this.drag = null;
    this.pinch = null;
    this.locked = false;
    // The last fit this camera was left in, if any: {kind: "all",
    // bounds} or {kind: "item", item, pad}. fitAll and fitItem arm
    // it; anything that takes the view somewhere else (a drag, a
    // pinch, a wheel zoom, a setView from outside) clears it.
    // While it is armed, a window resize refits, so a fitted board
    // stays fitted; once the reader has taken the view somewhere
    // of their own, a resize leaves it exactly where it is.
    this.lastFit = null;
    this._bind();
  }

  apply() {
    const { x, y, k } = this.view;
    this.world.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
    this.onChange(this.view);
  }

  setView(view) {
    this.lastFit = null;
    this.view = { ...view };
    this.apply();
  }

  zoomAt(px, py, factor) {
    this.lastFit = null;
    const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, this.view.k * factor));
    const ratio = k / this.view.k;
    this.view.x = px - (px - this.view.x) * ratio;
    this.view.y = py - (py - this.view.y) * ratio;
    this.view.k = k;
    this.apply();
  }

  fitRect(x, y, w, h, pad = 0.92) {
    const fullW = this.viewport.clientWidth;
    const vh = this.viewport.clientHeight;
    if (!fullW || !vh || !w || !h) return;
    // On wide screens the side panel overlays the left of the canvas.
    // Fit into the space beside it, so a focused frame is never hidden.
    const inset = fullW > 760 ? 292 : 0;
    const vw = fullW - inset;
    const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min(vw / w, vh / h) * pad));
    this.view = { k, x: inset + (vw - w * k) / 2 - x * k, y: (vh - h * k) / 2 - y * k };
    this.apply();
  }

  // Fit a world rect inside an explicit screen rect, centred in it.
  // Present mode uses this to fit a frame into the screen area above
  // its bottom bar, or into the turned viewport when rotated.
  fitRectIn(x, y, w, h, rect) {
    if (!rect.w || !rect.h || !w || !h) return;
    const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min(rect.w / w, rect.h / h)));
    this.view = {
      k,
      x: rect.x + (rect.w - w * k) / 2 - x * k,
      y: rect.y + (rect.h - h * k) / 2 - y * k,
    };
    this.apply();
  }

  fitAll(bounds) {
    this.lastFit = { kind: "all", bounds };
    this.fitRect(0, 0, bounds.width, bounds.height);
  }

  fitItem(item, pad = 0.86) {
    this.lastFit = { kind: "item", item, pad };
    this.fitRect(item.x, item.y - 10, item.width, item.height + 68, pad);
  }

  // Refit after a window resize, but only while the view is
  // still the fit it was left in. Returns true when it refit.
  refitIfFollowing() {
    if (!this.lastFit) return false;
    if (this.lastFit.kind === "all") this.fitAll(this.lastFit.bounds);
    else this.fitItem(this.lastFit.item, this.lastFit.pad);
    return true;
  }

  save(key) {
    try {
      if (key) localStorage.setItem(key, JSON.stringify(this.view));
    } catch {}
  }

  load(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (v && Number.isFinite(v.k) && Number.isFinite(v.x) && Number.isFinite(v.y)) return v;
    } catch {}
    return null;
  }

  _local(e) {
    const r = this.viewport.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  _pinchState() {
    const [a, b] = [...this.pointers.values()];
    return {
      dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      mx: (a.x + b.x) / 2,
      my: (a.y + b.y) / 2,
    };
  }

  _bind() {
    const vp = this.viewport;
    vp.addEventListener(
      "wheel",
      (e) => {
        // Swallow the wheel even while locked, so the page behind
        // never scrolls or zooms. Matches the Workflow canvas.
        e.preventDefault();
        if (this.locked) return;
        this.lastFit = null;
        const p = this._local(e);
        if (e.ctrlKey || e.metaKey) {
          this.zoomAt(p.x, p.y, Math.exp(-e.deltaY * 0.01));
        } else {
          this.view.x -= e.deltaX;
          this.view.y -= e.deltaY;
          this.apply();
        }
      },
      { passive: false }
    );

    vp.addEventListener("pointerdown", (e) => {
      if (this.locked) return;
      if (e.button !== 0 || e.target.closest("button, a, input, .panel")) return;
      if (e.isPrimary) {
        this.pointers.clear();
        this.drag = null;
        this.pinch = null;
      }
      if (this.pointers.size >= 2) return;
      try {
        vp.setPointerCapture(e.pointerId);
      } catch {}
      this.pointers.set(e.pointerId, this._local(e));
      if (this.pointers.size === 1) {
        this.drag = {
          id: e.pointerId,
          sx: e.clientX,
          sy: e.clientY,
          x: this.view.x,
          y: this.view.y,
          moved: false,
          target: e.target,
        };
      } else {
        this.drag = null;
        this.pinch = { ...this._pinchState(), view: { ...this.view } };
      }
    });

    vp.addEventListener("pointermove", (e) => {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.set(e.pointerId, this._local(e));
      if (this.pinch && this.pointers.size === 2) {
        this.lastFit = null;
        const now = this._pinchState();
        const v0 = this.pinch.view;
        const k = Math.min(
          MAX_ZOOM,
          Math.max(MIN_ZOOM, (v0.k * now.dist) / this.pinch.dist)
        );
        this.view = {
          k,
          x: now.mx - ((this.pinch.mx - v0.x) / v0.k) * k,
          y: now.my - ((this.pinch.my - v0.y) / v0.k) * k,
        };
        this.apply();
        return;
      }
      if (!this.drag || e.pointerId !== this.drag.id) return;
      const dx = e.clientX - this.drag.sx;
      const dy = e.clientY - this.drag.sy;
      if (!this.drag.moved && Math.hypot(dx, dy) > 6) {
        this.drag.moved = true;
        vp.classList.add("dragging");
      }
      if (this.drag.moved) {
        this.lastFit = null;
        this.view.x = this.drag.x + dx;
        this.view.y = this.drag.y + dy;
        this.apply();
      }
    });

    const end = (e) => {
      if (!this.pointers.delete(e.pointerId)) return;
      if (
        this.drag &&
        e.pointerId === this.drag.id &&
        !this.drag.moved &&
        e.type === "pointerup" &&
        this.onTap
      ) {
        this.onTap(this.drag.target);
      }
      if (this.pointers.size < 2) this.pinch = null;
      if (this.pointers.size === 0 || (this.drag && e.pointerId === this.drag.id)) {
        this.drag = null;
      }
      if (this.pointers.size === 0) vp.classList.remove("dragging");
    };
    vp.addEventListener("pointerup", end);
    vp.addEventListener("pointercancel", end);
    vp.addEventListener("lostpointercapture", end);

    for (const type of ["gesturestart", "gesturechange", "gestureend"]) {
      document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
    }
  }
}
