// Minimap: a small overview of the whole board with a viewport
// rectangle. Clicking or dragging on it moves the camera there.

// The minimap is chrome, so it follows the theme: its colours
// come from the stylesheet's --minimap-* variables (and --accent
// for the viewport rectangle), read once here and again whenever
// the theme changes, never per draw. The fallbacks are the light
// palette, for a browser that never runs the theme module.
const LIGHT_PALETTE = {
  board: "#eef1ee",
  frame: "#b9c8bc",
  flow: "#8aa892",
  view: "#1f6f43",
};

export class Minimap {
  constructor(canvasEl, layout, camera, viewport) {
    this.el = canvasEl;
    this.ctx = canvasEl.getContext("2d");
    this.layout = layout;
    this.camera = camera;
    this.viewport = viewport;
    this.scale = 1;
    this.onNavigate = null;
    this.palette = { ...LIGHT_PALETTE };
    this._readPalette();
    window.addEventListener("canvas:themechange", () => {
      this._readPalette();
      if (this.camera) this.draw(this.camera.view);
    });
    canvasEl.addEventListener("pointerdown", (e) => {
      canvasEl.setPointerCapture(e.pointerId);
      this._go(e);
      const move = (ev) => this._go(ev);
      const stop = () => canvasEl.removeEventListener("pointermove", move);
      canvasEl.addEventListener("pointermove", move);
      canvasEl.addEventListener("pointerup", stop, { once: true });
      canvasEl.addEventListener("pointercancel", stop, { once: true });
    });
  }

  _readPalette() {
    const cs = getComputedStyle(document.documentElement);
    const get = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
    this.palette = {
      board: get("--minimap-board", LIGHT_PALETTE.board),
      frame: get("--minimap-frame", LIGHT_PALETTE.frame),
      flow: get("--minimap-flow", LIGHT_PALETTE.flow),
      view: get("--accent", LIGHT_PALETTE.view),
    };
  }

  _go(e) {
    const r = this.el.getBoundingClientRect();
    const wx = (e.clientX - r.left) / this.scale;
    const wy = (e.clientY - r.top) / this.scale;
    if (this.onNavigate) this.onNavigate(wx, wy);
  }

  draw(view) {
    const { width, height } = this.layout;
    const cw = this.el.clientWidth;
    const ch = this.el.clientHeight;
    if (!cw || !width) return;
    const dpr = devicePixelRatio || 1;
    if (this.el.width !== cw * dpr) {
      this.el.width = cw * dpr;
      this.el.height = ch * dpr;
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.scale = Math.min(cw / width, ch / height);
    const s = this.scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = this.palette.board;
    ctx.fillRect(0, 0, width * s, height * s);
    ctx.fillStyle = this.palette.frame;
    for (const f of this.layout.frames) {
      ctx.fillRect(f.x * s, f.y * s, Math.max(2, f.width * s), Math.max(2, f.height * s));
    }
    ctx.fillStyle = this.palette.flow;
    for (const flow of this.layout.flows) {
      for (const n of flow.nodes) {
        ctx.fillRect(n.x * s, n.y * s, Math.max(2, n.width * s), Math.max(2, n.height * s));
      }
    }
    const rawVx = -view.x / view.k;
    const rawVy = -view.y / view.k;
    const rawVw = this.viewport.clientWidth / view.k;
    const rawVh = this.viewport.clientHeight / view.k;
    const clampedX = Math.max(0, rawVx);
    const clampedY = Math.max(0, rawVy);
    const vx = clampedX * s;
    const vy = clampedY * s;
    const vw = (Math.min(width, rawVx + rawVw) - clampedX) * s;
    const vh = (Math.min(height, rawVy + rawVh) - clampedY) * s;
    ctx.strokeStyle = this.palette.view;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(vx, vy, vw, vh);
  }
}
