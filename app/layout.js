// Pure layout logic. No DOM, no subject knowledge.
// The agent describes sections, rows and order. This module turns that
// into positions. Frames never carry x or y in scene.json.

export const PRESETS = {
  phone: { width: 390, height: 844, label: "Phone" },
  desktop: { width: 1280, height: 800, label: "Desktop" },
  card: { width: 560, height: 440, label: "Card" },
  wide: { width: 920, height: 600, label: "Wide" },
  landscape: { width: 960, height: 540, label: "Landscape" },
  square: { width: 560, height: 560, label: "Square" },
  tall: { width: 480, height: 720, label: "Tall" },
};

export const FLOW_NODE = { width: 264, height: 168 };
export const CAPTION_H = 58;

const ORIGIN_X = 80;
const ORIGIN_Y = 56;
const TITLE_H = 88;
const FRAME_GAP = 56;
const ROW_GAP = 72;
const SECTION_GAP = 150;
const FLOW_GAP = 92;

export function presetNames() {
  return Object.keys(PRESETS);
}

export function computeLayout(scene) {
  const frames = [];
  const flows = [];
  const sections = [];
  let y = ORIGIN_Y;
  let maxX = ORIGIN_X;

  for (const section of scene.sections || []) {
    const startY = y;
    y += TITLE_H;

    if (section.type === "flow") {
      const nodes = (section.nodes || []).map((node, i) => ({
        ...node,
        sectionId: section.id,
        x: ORIGIN_X + i * (FLOW_NODE.width + FLOW_GAP),
        y,
        width: FLOW_NODE.width,
        height: FLOW_NODE.height,
      }));
      const width = nodes.length
        ? nodes[nodes.length - 1].x + FLOW_NODE.width - ORIGIN_X
        : 0;
      flows.push({
        sectionId: section.id,
        title: section.title,
        nodes,
        links: section.links || [],
        x: ORIGIN_X,
        y,
        width,
        height: FLOW_NODE.height,
      });
      maxX = Math.max(maxX, ORIGIN_X + width);
      y += FLOW_NODE.height + CAPTION_H;
    } else {
      const rows = new Map();
      for (const frame of section.frames || []) {
        const row = frame.row || 1;
        if (!rows.has(row)) rows.set(row, []);
        rows.get(row).push(frame);
      }
      const rowNumbers = [...rows.keys()].sort((a, b) => a - b);
      for (const rowNumber of rowNumbers) {
        const rowFrames = rows
          .get(rowNumber)
          .slice()
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        let x = ORIGIN_X;
        let rowHeight = 0;
        for (const frame of rowFrames) {
          const preset = PRESETS[frame.preset];
          if (!preset) {
            // Defence in depth: check.mjs rejects unknown presets, but
            // if one reaches the engine it must show as a visible
            // broken frame, never silently vanish.
            const fallback = PRESETS.card;
            frames.push({
              ...frame,
              sectionId: section.id,
              sectionTitle: section.title,
              x,
              y,
              width: fallback.width,
              height: fallback.height,
              broken: `Unknown preset "${frame.preset}"`,
            });
            x += fallback.width + FRAME_GAP;
            rowHeight = Math.max(rowHeight, fallback.height);
            continue;
          }
          frames.push({
            ...frame,
            sectionId: section.id,
            sectionTitle: section.title,
            x,
            y,
            width: preset.width,
            height: preset.height,
          });
          x += preset.width + FRAME_GAP;
          rowHeight = Math.max(rowHeight, preset.height);
        }
        maxX = Math.max(maxX, x - FRAME_GAP);
        y += rowHeight + CAPTION_H + ROW_GAP;
      }
      y -= ROW_GAP;
    }

    sections.push({
      id: section.id,
      title: section.title,
      x: ORIGIN_X,
      y: startY,
      width: Math.max(0, maxX - ORIGIN_X),
      height: y - startY,
    });
    y += SECTION_GAP;
  }

  return {
    frames,
    flows,
    sections,
    width: maxX + ORIGIN_X,
    height: y - SECTION_GAP + ORIGIN_Y,
  };
}

// Flat list of focusable items in board order, for present mode and find.
export function orderedItems(layout) {
  const items = [];
  for (const section of layout.sections) {
    for (const frame of layout.frames) {
      if (frame.sectionId === section.id) items.push({ kind: "frame", ...frame });
    }
    for (const flow of layout.flows) {
      if (flow.sectionId === section.id) {
        for (const node of flow.nodes) items.push({ kind: "node", ...node });
      }
    }
  }
  return items;
}
