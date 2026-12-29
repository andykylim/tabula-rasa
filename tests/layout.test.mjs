import { test } from "node:test";
import assert from "node:assert/strict";
import { computeLayout, orderedItems, PRESETS } from "../app/layout.js";
import { renderMarkdown } from "../app/md.js";
import { Camera } from "../app/camera.js";

const scene = {
  slug: "demo",
  title: "Demo",
  sections: [
    {
      id: "a",
      title: "First",
      type: "row",
      frames: [
        { id: "f2", title: "Two", preset: "card", type: "markdown", src: "frames/b.md", row: 1, order: 2 },
        { id: "f1", title: "One", preset: "phone", type: "html", src: "frames/a.html", row: 1, order: 1 },
        { id: "f3", title: "Three", preset: "wide", type: "html", src: "frames/c.html", row: 2, order: 1 },
      ],
    },
    {
      id: "flow",
      title: "Flow",
      type: "flow",
      nodes: [
        { id: "n1", title: "Start" },
        { id: "n2", title: "End" },
      ],
      links: [{ from: "n1", to: "n2" }],
    },
  ],
};

test("frames are placed by row and order, never overlapping in a row", () => {
  const layout = computeLayout(scene);
  const byId = new Map(layout.frames.map((f) => [f.id, f]));
  assert.ok(byId.get("f1").x < byId.get("f2").x, "order 1 comes before order 2");
  assert.equal(byId.get("f1").y, byId.get("f2").y, "same row shares a top edge");
  assert.ok(byId.get("f3").y > byId.get("f1").y, "row 2 sits below row 1");
  assert.equal(byId.get("f1").width, PRESETS.phone.width);
  assert.equal(byId.get("f1").height, PRESETS.phone.height);
});

test("board bounds contain every frame and flow node", () => {
  const layout = computeLayout(scene);
  for (const f of layout.frames) {
    assert.ok(f.x + f.width <= layout.width);
    assert.ok(f.y + f.height <= layout.height);
  }
  assert.equal(layout.flows.length, 1);
  assert.equal(layout.flows[0].nodes.length, 2);
  assert.ok(layout.flows[0].nodes[1].x > layout.flows[0].nodes[0].x);
});

test("ordered items follow board order", () => {
  const items = orderedItems(computeLayout(scene));
  assert.deepEqual(items.map((i) => i.id), ["f1", "f2", "f3", "n1", "n2"]);
});

test("markdown renders headings, lists, bold and tables", () => {
  const html = renderMarkdown("# Title\n\nSome **bold** text.\n\n- one\n- two\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n");
  assert.match(html, /<h1>Title<\/h1>/);
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<li>one<\/li>/);
  assert.match(html, /<td>2<\/td>/);
});

test("markdown escapes raw html", () => {
  const html = renderMarkdown("Hello <script>alert(1)</script>");
  assert.ok(!html.includes("<script>"));
});

test("a frame with an unknown preset stays visible as a broken frame", () => {
  const bad = {
    slug: "bad",
    title: "Bad",
    sections: [
      {
        id: "s",
        title: "S",
        type: "row",
        frames: [
          { id: "ok", title: "OK", preset: "card", type: "markdown", src: "frames/a.md", row: 1, order: 1 },
          { id: "broken", title: "Broken", preset: "huge", type: "markdown", src: "frames/b.md", row: 1, order: 2 },
        ],
      },
    ],
  };
  const layout = computeLayout(bad);
  const broken = layout.frames.find((f) => f.id === "broken");
  assert.ok(broken, "unknown preset frame is still in the layout");
  assert.match(broken.broken, /Unknown preset "huge"/);
  assert.equal(broken.width, PRESETS.card.width);
  assert.equal(broken.height, PRESETS.card.height);
});

test("camera load rejects a saved view with a missing or invalid y", () => {
  // load() uses no instance state, so a prototype instance is a
  // workable seam without constructing a Camera against a real DOM.
  const cam = Object.create(Camera.prototype);
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
  };
  try {
    store.set("v", JSON.stringify({ k: 1, x: 10 }));
    assert.equal(cam.load("v"), null, "missing y is rejected");
    store.set("v", JSON.stringify({ k: 1, x: 10, y: "north" }));
    assert.equal(cam.load("v"), null, "non numeric y is rejected");
    store.set("v", JSON.stringify({ k: 2, x: 10, y: 20 }));
    assert.deepEqual(cam.load("v"), { k: 2, x: 10, y: 20 }, "a complete view loads");
  } finally {
    delete globalThis.localStorage;
  }
});
