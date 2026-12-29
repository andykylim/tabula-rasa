// Board outline and find. Lists sections and frames in board order.
// Clicking a name flies the camera to that frame. Typing filters the
// list and dims frames that do not match.

export function buildOutline(container, layout, onSelect) {
  container.innerHTML = "";
  const groups = [];
  for (const section of layout.sections) {
    const group = document.createElement("div");
    group.className = "outline-group";
    const heading = document.createElement("div");
    heading.className = "outline-section";
    heading.textContent = section.title;
    group.appendChild(heading);
    const entries = [];
    for (const frame of layout.frames) {
      if (frame.sectionId !== section.id) continue;
      entries.push({ item: frame, label: frame.title });
    }
    for (const flow of layout.flows) {
      if (flow.sectionId !== section.id) continue;
      for (const node of flow.nodes) entries.push({ item: node, label: node.title });
    }
    for (const entry of entries) {
      const btn = document.createElement("button");
      btn.className = "outline-item";
      btn.textContent = entry.label;
      btn.dataset.search = (entry.label + " " + (entry.item.caption || "")).toLowerCase();
      btn.dataset.frameId = entry.item.id;
      btn.addEventListener("click", () => onSelect(entry.item));
      group.appendChild(btn);
      entry.el = btn;
    }
    container.appendChild(group);
    groups.push({ group, entries });
  }
  return groups;
}

// extra holds frame ids matched another way (their contents, via
// the board's search index): they count as hits too, so a word
// that only appears inside a frame still surfaces its frame here,
// and clicking it flies there as always.
export function filterOutline(groups, query, extra) {
  const q = query.trim().toLowerCase();
  const matched = new Set();
  for (const { group, entries } of groups) {
    let any = false;
    for (const entry of entries) {
      const hit = !q || entry.el.dataset.search.includes(q) || (extra && extra.has(entry.item.id));
      entry.el.style.display = hit ? "" : "none";
      if (hit && q) matched.add(entry.item.id);
      if (hit) any = true;
    }
    group.style.display = any ? "" : "none";
  }
  return matched;
}
