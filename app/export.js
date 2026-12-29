// Export: getting a picture of a board out of the tool.
//
// The board PNG is composited on a canvas from the board's own
// raster assets: the preview screenshots for HTML frames, the
// image files themselves for image frames, and the rendered text
// of markdown cards drawn as text. Section titles, captions, flow
// nodes and their arrows are drawn in the board's own sizes and
// colours, so the picture reads like the board. A frame PNG is
// just the frame's own raster, nothing around it.
//
// Everything is same origin, so the canvas is never tainted and
// the download always works. Markdown tables are the one thing
// drawn approximately: their text is set as plain lines.

const FONT = '-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const BG = "#f6f7f5";
const INK = "#22352a";
const MUTED = "#5a6860";
const LINE = "#d8e0d9";
const ACCENT = "#1f6f43";

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(trial).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// A markdown card drawn as text. lines comes from the rendered
// card on the board: [{ text, kind }] with kind h1, h2, h3, p
// or li, so the export follows what is actually shown.
function drawMarkdown(ctx, lines, x, y, w, h) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.clip();
  ctx.textBaseline = "top";
  let cy = y + 28;
  for (const { text, kind } of lines) {
    let size = 17, weight = 400, gap = 10, lh = 1.5;
    if (kind === "h1") { size = 27; weight = 700; gap = 12; lh = 1.2; }
    else if (kind === "h2") { size = 20; weight = 700; gap = 8; }
    else if (kind === "h3") { size = 17; weight = 700; gap = 6; }
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.fillStyle = "#2a362f";
    const body = kind === "li" ? `\u2022  ${text}` : text;
    for (const line of wrapText(ctx, body, w - 60)) {
      if (cy + size > y + h - 10) { ctx.restore(); return; }
      ctx.fillText(line, x + 30, cy);
      cy += size * lh;
    }
    cy += gap;
  }
  ctx.restore();
}

// One frame's box at (dx, dy): the white rounded frame box the
// board shows, with the frame's raster inside it.
async function drawFrame(ctx, item, previews, base, getCardLines, dx, dy) {
  const { width: w, height: h } = item;
  ctx.save();
  roundRect(ctx, dx, dy, w, h, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.clip();
  if (item.broken) {
    ctx.fillStyle = "#fdf1f0";
    ctx.fillRect(dx, dy, w, h);
    ctx.fillStyle = "#8f2f28";
    ctx.font = `600 17px ${FONT}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(item.title, dx + w / 2, dy + h / 2);
    ctx.textAlign = "left";
  } else if (item.type === "html") {
    const prev = previews[item.id];
    if (prev) {
      const img = await loadImage(base + prev);
      // Contained, like the board's own preview images: never
      // stretched or clipped when the aspect ratios differ.
      const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
      const iw = img.naturalWidth * s;
      const ih = img.naturalHeight * s;
      ctx.drawImage(img, dx + (w - iw) / 2, dy + (h - ih) / 2, iw, ih);
    } else {
      ctx.fillStyle = "#eef2ee";
      ctx.fillRect(dx, dy, w, h);
      ctx.fillStyle = "#718076";
      ctx.font = `600 17px ${FONT}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillText(item.title, dx + w / 2, dy + h / 2);
      ctx.textAlign = "left";
    }
  } else if (item.type === "image") {
    const img = await loadImage(base + item.src);
    const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * s;
    const ih = img.naturalHeight * s;
    ctx.drawImage(img, dx + (w - iw) / 2, dy + (h - ih) / 2, iw, ih);
  } else if (item.type === "markdown") {
    ctx.restore();
    drawMarkdown(ctx, getCardLines(item), dx, dy, w, h);
    return;
  }
  ctx.restore();
}

function download(canvas, name) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
}

// The currently open or selected frame, as its own PNG.
export async function exportFramePng(item, { previews, base, getCardLines }) {
  const canvas = document.createElement("canvas");
  canvas.width = item.width;
  canvas.height = item.height;
  const ctx = canvas.getContext("2d");
  await drawFrame(ctx, item, previews, base, getCardLines, 0, 0);
  download(canvas, `${item.id}.png`);
}

// The whole board, as one PNG at the board's natural size
// (scaled down only if a side would pass 8000 px).
export async function exportBoardPng({ slug, layout, previews, base, getCardLines }) {
  const scale = Math.min(1, 8000 / Math.max(layout.width, layout.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(layout.width * scale);
  canvas.height = Math.round(layout.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, layout.width, layout.height);
  ctx.textBaseline = "top";

  for (const section of layout.sections) {
    ctx.font = `800 34px ${FONT}`;
    ctx.fillStyle = INK;
    ctx.fillText(section.title, section.x, section.y);
  }

  for (const frame of layout.frames) {
    await drawFrame(ctx, frame, previews, base, getCardLines, frame.x, frame.y);
    ctx.font = `700 19px ${FONT}`;
    ctx.fillStyle = INK;
    ctx.fillText(frame.title, frame.x + 4, frame.y + frame.height + 10);
    if (frame.caption) {
      ctx.font = `400 15px ${FONT}`;
      ctx.fillStyle = MUTED;
      let cy = frame.y + frame.height + 10 + 26;
      for (const line of wrapText(ctx, frame.caption, frame.width - 8)) {
        ctx.fillText(line, frame.x + 4, cy);
        cy += 15 * 1.35;
      }
    }
  }

  for (const flow of layout.flows) {
    const byId = new Map(flow.nodes.map((n) => [n.id, n]));
    ctx.strokeStyle = ACCENT;
    ctx.fillStyle = ACCENT;
    ctx.lineWidth = 3;
    for (const link of flow.links) {
      const a = byId.get(link.from);
      const b = byId.get(link.to);
      if (!a || !b) continue;
      const x1 = a.x + a.width, y1 = a.y + a.height / 2;
      const x2 = b.x - 4, y2 = b.y + b.height / 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 11, y2 - 6);
      ctx.lineTo(x2 - 11, y2 + 6);
      ctx.closePath();
      ctx.fill();
      if (link.label) {
        ctx.font = `400 15px ${FONT}`;
        ctx.fillStyle = "#54645a";
        ctx.textAlign = "center";
        ctx.fillText(link.label, (x1 + x2) / 2, y1 - 24);
        ctx.textAlign = "left";
      }
    }
    for (const node of flow.nodes) {
      roundRect(ctx, node.x, node.y, node.width, node.height, 16);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#9db8a6";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.font = `750 20px ${FONT}`;
      ctx.fillStyle = "#1c3325";
      ctx.fillText(node.title, node.x + 20, node.y + 18);
      if (node.caption) {
        ctx.font = `400 15px ${FONT}`;
        ctx.fillStyle = "#54645a";
        let cy = node.y + 18 + 32;
        for (const line of wrapText(ctx, node.caption, node.width - 40)) {
          if (cy + 15 > node.y + node.height - 8) break;
          ctx.fillText(line, node.x + 20, cy);
          cy += 15 * 1.4;
        }
      }
    }
  }

  download(canvas, `${slug}-board.png`);
}
