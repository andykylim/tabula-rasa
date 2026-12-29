# AGENTS.md, the Canvas contract

You are filling a board on Canvas. A person will explore what you make
on a pan and zoom canvas. You edit files. You never edit the canvas
engine to fit your subject.

## The one rule that matters

The engine in `app/` knows nothing about apps, products, games, rooms
or anything else. It only knows sections, frames and sources. If your
idea seems to need an engine change, you are doing it wrong. A new kind
of subject needs a new kit in `kits/`, or at most a new size preset in
`app/layout.js`. Nothing else.

## How to make a board

1. Pick a short slug, for example `desk-lamp`. Create `boards/<slug>/`
   with a `frames/` folder inside it.
2. Add the board to `boards.json` at the repo root, with the same slug,
   a plain human title and a one line subtitle.
3. Write `boards/<slug>/scene.json` following the schema below.
4. Write each frame as its own file in `boards/<slug>/frames/`.
5. Read the right kit in `kits/` before you start, and follow it.
   Read `kits/craft.md` with it: the kits say what a board
   contains, the craft standard says how well it must be made
   (chosen and embedded typefaces, real photography where a
   photograph is the point, depth inside frames, charts drawn
   with intent), and each kit's Finish section names the moves
   that matter most for its category. A board that follows its
   kit but not the craft standard comes out as a wireframe.
6. Run `npm run thumbs` and `npm run index`, then `npm test`. All
   must pass. The index is `boards/<slug>/search-index.json`, the
   words inside the board's HTML and markdown frames, which Find
   searches as well as titles and captions; the check script fails
   when it is missing or stale, so `npm test` tells you if you
   forgot it. The check also renders every board in headless
   Chromium and fails if any frame's content overflows its box
   and would be cut off (see `scripts/overflow.mjs`); without a
   Chromium binary it warns loudly instead of passing silently.
7. Look at the board yourself, on a desktop width and at 390 px wide,
   before you present it. Check that nothing is cut off, no frame is a
   grey placeholder, and the first screenful makes sense at Fit.

## Bringing in an existing project

Often the person is not asking you to design anything. They have an
app, a site or a design that already exists, and they want it on a
board so they can look at it whole. Then your job is to bring copies
in, faithfully. Two rules govern everything below: never modify the
project you took the work from, and everything on a board is a local
file. A frame never points at a live address; a board is a self
contained folder that shows what was captured, as it was captured,
even offline.

Take the first route that fits:

1. Files as they stand. Finished HTML, images, SVGs and markdown go
   in as they are, with the assets they reference (images, fonts,
   stylesheets) copied alongside, keeping their relative paths. The
   canvas displays them untouched.
2. A project with a build step. Run the build in the project's own
   repo, with its own install and its own build command, then take
   the build output (the `dist`, `build`, `out` or `public` folder,
   whatever it produces) as the files for route 1. Never hand the
   canvas unbuilt source, and never wire the canvas into their
   build; the canvas has no build step of its own and needs none.
3. A deployed site. Save the pages and their assets from the live
   address. If JavaScript assembles the pages in the browser, open
   them in a browser instead and capture what renders: save the
   rendered pages, or take a screenshot of each screen at the
   frame's size and use it as an image frame. A screenshot is a
   perfectly good frame; it is often the most faithful one.
4. Nothing capturable. If the screens sit behind a login, live data
   or a backend you cannot reach, rebuild them as static frames
   from the source and the design, following the kit as usual, and
   say plainly in the board's notes that they are recreations.

Whichever route you took, record it: the board's notes name where
the frames came from, when they were captured, and which route. If
a screen shows data, note the state it was in (the date, test data
or real, whose account) so nobody later mistakes a capture for the
live thing. Work on a copy throughout: if you cloned their repo,
the clone is your working copy and nothing is ever pushed back to
theirs. Then finish as usual: scene, `npm run thumbs`,
`npm run index`, `npm test`, and look at the board before you
present it.

## Viewing a board

Boards are keyboard viewable: Tab reaches the frames, the arrow
keys step the selection from frame to frame in board order,
Enter opens the selected frame, and Present mode steps with the
arrow keys too. Camera glides and the other transitions respect
`prefers-reduced-motion`.

## Getting a board out

The panel on a board offers **Board PNG** (the whole board as one
image, composited from the frames' previews, image files and
markdown text) and **Present link** (copies a link that opens the
board straight into Present mode; add a `#frame-id` to start at a
specific frame). A selected frame, and a frame in the Open view,
can each be exported as their own PNG from their bar. Adding
`&clean=1` to a board's address hides all the chrome, for
embedding the board or taking a clean screenshot of it.

## Watching a board change

An open board page reloads itself when the board's data changes,
keeping the camera and the selection where they were. Locally
(`npm run dev`) the dev server offers an exact change signature,
so any file edit in the board's folder is picked up within a few
seconds. On the hosted site the page polls `scene.json` and
`previews.json` instead, so a change lands there once it is pushed
and deployed, and regenerating the thumbnails is what carries a
frame only edit. A change that arrives while the viewer is
presenting or has a frame open waits until they are done, and a
scene that does not validate yet is skipped until it does.

## scene.json schema

```json
{
  "version": 1,
  "slug": "desk-lamp",
  "title": "Arc, a desk lamp you keep",
  "subtitle": "One plain sentence about the idea.",
  "sections": [
    {
      "id": "concept",
      "title": "Concept",
      "type": "row",
      "frames": [
        {
          "id": "pitch",
          "title": "The pitch",
          "caption": "One plain sentence under the frame.",
          "preset": "card",
          "type": "markdown",
          "src": "frames/pitch.md",
          "row": 1,
          "order": 1
        }
      ]
    },
    {
      "id": "flow",
      "title": "How it works",
      "type": "flow",
      "nodes": [
        { "id": "start", "title": "Start", "caption": "What happens first." },
        { "id": "end", "title": "End", "caption": "What happens last." }
      ],
      "links": [{ "from": "start", "to": "end", "label": "optional label" }]
    }
  ]
}
```

Rules the check script enforces:

- `scene.json` carries `"version": 1`. The version is the scene
  format's own number, so a future format change can tell old
  boards from new ones. Both the check script and the canvas
  itself refuse a scene whose version is missing or unsupported,
  and the canvas shows the problem on the page in the same words
  the check script prints. The validation rules live in
  `app/validate.js`, shared by both.
- Frame and node ids are unique across the whole board.
- Every frame has a title, a known preset and a known type, and its
  `src` file exists.
- No frame or node may carry `x`, `y`, `left`, `top`, `width`,
  `height` or `position`. Layout is automatic. You choose the section,
  the row and the order. The canvas does the geometry.
- A flow section links only between its own nodes.

## Frame types

- `html`: a complete standalone HTML file with inline CSS. It must
  look finished at exactly its preset size, with no external scripts,
  fonts or images from the network.
- `image`: a PNG, JPG or SVG file. Use SVG for drawings, diagrams and
  views of a product, with real labels and measurements where they
  help.
- `markdown`: a card written in markdown. Headings, paragraphs, bullet
  lists, bold and simple tables are supported. Keep it short enough to
  read at card size without scrolling.

## Size presets

Defined in `app/layout.js`, and nowhere else. The check script and the
thumbnail script import the same list from there, so adding or changing
a preset means editing `app/layout.js` only. Current presets, in
pixels:

- `phone` 390 x 844
- `desktop` 1280 x 800
- `card` 560 x 440, for text and palette cards
- `wide` 920 x 600, for scenes, diagrams and packaging
- `landscape` 960 x 540
- `square` 560 x 560
- `tall` 480 x 720, for product views and posters

## Layout advice

- Sections run top to bottom, in reading order: concept first, detail
  later.
- Frames in a row run left to right in order. Put the most important
  frame first.
- Start a new row when sizes clash badly, for example a desktop frame
  under a row of phone frames.
- Keep a board between about 6 and 20 frames. More than that, split
  the idea into two boards.
- One locked content model per board: the same product name, prices,
  people and numbers in every frame. Contradictions between frames are
  the most common fault.

## Quality bar

- Real content only. No lorem ipsum, no placeholder names, no grey
  boxes standing in for pictures.
- Titles and captions in plain human words. A person should understand
  the whole idea from the captions alone, zoomed out.
- Every frame must look finished on its own. If a frame would embarrass
  you as a screenshot, redo it before presenting. Run the finish
  checklist at the end of `kits/craft.md` over every frame: named
  fonts embedded, a photograph wherever the real thing would have
  one, no flat grey boxes, depth inside the frame.
- Never present a board on the strength of the check script alone.
  Look at it.
