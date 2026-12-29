// A tiny markdown renderer for card frames. Supports headings,
// paragraphs, bullet lists, bold, and simple tables. Nothing else is
// needed for board cards, and a small renderer keeps the repo free of
// dependencies.

function esc(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inline(text) {
  return esc(text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

export function renderMarkdown(source) {
  const lines = source.split("\n");
  const out = [];
  let list = null;
  let table = null;

  const flushList = () => {
    if (list) out.push(`<ul>${list.join("")}</ul>`);
    list = null;
  };
  const flushTable = () => {
    if (!table) return;
    const [head, , ...rows] = table;
    const cells = (row) =>
      row.split("|").map((c) => c.trim()).filter(Boolean);
    out.push(
      "<table><thead><tr>" +
        cells(head).map((c) => `<th>${inline(c)}</th>`).join("") +
        "</tr></thead><tbody>" +
        rows
          .map(
            (row) =>
              "<tr>" + cells(row).map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>"
          )
          .join("") +
        "</tbody></table>"
    );
    table = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.trim().startsWith("|")) {
      flushList();
      (table = table || []).push(line.trim());
      continue;
    }
    flushTable();
    if (/^#{1,3}\s/.test(line)) {
      flushList();
      const level = line.match(/^#+/)[0].length;
      out.push(`<h${level}>${inline(line.replace(/^#+\s/, ""))}</h${level}>`);
    } else if (/^-\s/.test(line.trim())) {
      (list = list || []).push(`<li>${inline(line.trim().replace(/^-\s/, ""))}</li>`);
    } else if (!line.trim()) {
      flushList();
    } else {
      flushList();
      out.push(`<p>${inline(line.trim())}</p>`);
    }
  }
  flushList();
  flushTable();
  return out.join("\n");
}
