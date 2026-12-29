// Live reload: while a board page is open, watch for the board's
// data changing and redraw in place, keeping the camera and the
// selection. This is the loop the tool exists for: a person looks
// at a board, asks their agent for a change, and watches it land.
//
// Two ways of noticing a change, one poll. Locally, the dev
// server (scripts/serve.mjs) offers an exact signature at
// /__version?board=<slug>, hashed from every file in the board's
// folder, so even a frame file edit on its own is seen. Hosted
// there is no server, so the signature is a hash of scene.json
// and previews.json fetched fresh each poll: a hosted board
// updates when a new deploy lands, and previews.json changes
// whenever the thumbnails are regenerated, which is part of the
// documented board making flow.
//
// The poll is gentle (every 3 seconds) and pauses while the tab
// is hidden. onChange returns true when the change was applied;
// while it returns false (the viewer is presenting, or the new
// data does not validate yet) the change stays pending and is
// retried on the next poll.

const POLL_MS = 3000;

// FNV-1a, enough to tell two versions of a small file apart.
function hashText(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

async function signature(slug) {
  try {
    const res = await fetch(`__version?board=${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.v === "string") return "dev:" + data.v;
    }
  } catch {
    // No dev server: fall through to the hosted signature.
  }
  const bust = `?poll=${Date.now()}`;
  const sceneRes = await fetch(`boards/${slug}/scene.json${bust}`, { cache: "no-store" });
  if (!sceneRes.ok) throw new Error("scene poll failed");
  const sceneText = await sceneRes.text();
  let extraText = "";
  for (const name of ["previews.json", "search-index.json"]) {
    try {
      const res = await fetch(`boards/${slug}/${name}${bust}`, { cache: "no-store" });
      if (res.ok) extraText += await res.text();
    } catch {
      // A missing companion file just contributes nothing.
    }
  }
  return `web:${hashText(sceneText)}:${hashText(extraText)}`;
}

export function watchBoard(slug, onChange) {
  let known = null;
  let busy = false;
  async function tick() {
    if (busy || document.hidden) return;
    busy = true;
    try {
      const sig = await signature(slug);
      if (known === null) {
        known = sig;
        return;
      }
      if (sig !== known && (await onChange())) known = sig;
    } catch {
      // A failed poll says nothing. Try again next time.
    } finally {
      busy = false;
    }
  }
  setInterval(tick, POLL_MS);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) tick();
  });
  tick();
}
