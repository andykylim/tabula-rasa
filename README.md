# Canvas

A canvas an agent fills, and a person explores.

When you sketch an idea with an agent, the agent makes a **board** for
it: a set of frames laid out on one big wall, with screens, drawings,
diagrams, photos and text cards side by side. You open the board, pan
and zoom around it, and talk back to the agent about specific frames.
All editing happens in files, by the agent. The canvas itself only
displays. Git is the history.

It can display anything, an app, a physical product, a game, a room, a
business, because the canvas knows nothing about any of those things.
It only knows sections, frames and sources.

## Run it

Needs Node 18 or newer. Nothing to install.

```bash
npm run dev
```

Open http://localhost:4173 for the board list, and click a board, or go
straight to one, for example http://localhost:4173/?board=desk-lamp

Deep link to a frame by adding its id as a hash, for example
http://localhost:4173/?board=desk-lamp#dimensions

## Using a board

- Drag to pan. Scroll moves, Ctrl or Cmd scroll zooms, pinch zooms on
  touch screens.
- Double click a frame to focus it. Press 0 to fit everything, plus
  and minus to zoom.
- The panel lists every frame. Click a name to fly to it. Type in Find
  to filter frames. The overview map at the bottom of the panel shows
  where you are, and clicking it moves you.
- Select a frame and use **Copy reference** to copy a line naming that
  exact frame, ready to paste to an agent with the change you want.
- **Open** shows the selected frame in a full view over the canvas, as
  large as the screen allows. An HTML frame is live and clickable
  there, at its natural size. Done, a click outside the frame, or
  Escape returns you to the canvas, exactly where you were.
- **Present** steps through the frames in board order with the arrow
  keys.

## Make a new board

Ask your agent to follow [AGENTS.md](AGENTS.md). In short: a folder in
`boards/`, a `scene.json`, one file per frame, a kit from `kits/`, then
thumbnails and tests.

```bash
npm run thumbs   # screenshot previews for HTML frames, needs a local Chrome or Chromium
npm test         # validation for every board, plus unit tests
```

## How it is built

- `app/` is the engine, in vanilla JavaScript with ES modules and no
  build step. Small files by job: `camera.js`, `layout.js`, `live.js`,
  `minimap.js`, `outline.js`, `md.js`, wired together by `main.js`.
- Layout is automatic. A scene says which section, row and order each
  frame is in, and never a position. The canvas works out the geometry
  and the Fit bounding box.
- HTML frames show a screenshot preview first, and only load as live,
  interactive pages when you zoom in on them, within a small live
  budget. That is what keeps a board of heavy frames smooth.
- Flow sections are the one special layout: list nodes and links in
  the scene, and the canvas draws a tidy map with arrows.

## Deploy

It is a static site with no build step. Any static host works. With
Cloudflare Pages and Wrangler logged in, the deploy would be:

```bash
npx wrangler pages deploy . --project-name canvas
```

It is deployed to Cloudflare Pages at https://canvas-d9c.pages.dev,
connected to this repository, so pushes to main deploy automatically.
Every push also runs the test suite in GitHub Actions
(`.github/workflows/test.yml`).
