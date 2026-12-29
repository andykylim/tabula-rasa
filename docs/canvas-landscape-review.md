# Canvas landscape review

Written 29 December 2026. Star counts and repo details were read from
the GitHub repo pages on that date. Code claims about our Canvas and
the old Workflow canvas come from reading the code in this repo and
in `~/workspace/workflow-lab-work`.

## Verdict

Judged as what it is, a display only canvas that an agent edits
through files, Canvas is in good shape, and its core bet is being
validated by newer projects. OpenFlowKit, Agent Canvas and OpenPencil
have all arrived at versions of the same idea in the last year:
the document is data in files, an agent edits the data, and the
canvas is a viewer of it. None of them is as simple or as subject
agnostic as ours, and none of the big editors does our screenshot
first, live iframe level of detail.

The gaps worth considering, in priority order:

1. **No culling of off screen frames.** Every frame on a board is a
   live DOM node all the time. Fine at the 6 to 20 frames a board is
   meant to hold, a real risk at a few hundred. tldraw and
   Excalidraw both cull. Medium job.
2. **No live reload while the agent works.** The old Workflow canvas
   reloaded itself within about a second of the agent writing files,
   keeping your view. Ours needs a push, a deploy and a manual
   refresh. For a canvas whose whole point is talking to an agent
   while you look at the board, this is the most on model gap here.
   Small job locally, medium for the hosted site.
3. **No export and no share mode.** No PNG or PDF of a board or a
   frame, no link that opens straight into Present, no chrome free
   view for sharing. Penpot, Excalidraw and OpenPencil all treat
   getting the picture out as a core viewer job. The thumbnail
   script already screenshots frames headlessly, so a build time
   export is closer than it looks. Small to medium job.
4. **Bad agent data fails quietly in the browser.** The check script
   and the CI gate catch faults before deploy, and broken frames now
   show error cards, but a scene file that will not parse still
   gives a blank or half built page with no message naming the
   fault. tldraw validates every record at load. An in browser error
   panel in the same plain words as the check script is a small job.
   Adding a schema version field to scene.json now, while there are
   three boards, is cheap insurance tldraw's migration history argues
   for.
5. **Find only searches titles and captions.** On a big board you
   cannot search the words inside markdown cards or HTML frames.
   Excalidraw searches text in the scene, OpenPencil queries the
   whole node tree. A build time text index would fix it. Medium job.
6. **Viewing accessibility is thin.** Frames cannot be tabbed to,
   there is no keyboard way to step the selection from frame to
   frame outside Present, and camera animation ignores reduced
   motion settings. Small to medium job, and it is the kind of thing
   the big tools all invest in.

Nothing on this list needs the model to change. They are viewer
jobs, which is the point: the editing features these tools are famous
for are out of scope here by design, and this review does not score
Canvas down for lacking any of them.

## How this review judges

The comparators are mostly editors. Their drawing tools, drag
editing, shapes, comments and realtime collaboration say nothing
about Canvas, because Canvas will never have them. What transfers is
everything around the editing: how they render a big board without
slowing down, how a viewer finds their way around, how a picture gets
out of the tool, and how the data underneath is kept honest. Those
are the questions asked of each project below.

## Where Canvas already stands well

- **Live HTML level of detail.** Frames start as screenshot previews
  and only become live, interactive pages when zoomed in on, within
  a device budget (3 on a small phone, 6 on touch, 8 on desktop),
  and never swap mid gesture. No comparator does this. tldraw and
  AFFiNE can embed live web content as shapes, but without the
  screenshot first, budgeted approach, and it is why a board of full
  web pages stays smooth on a phone. This came from the Workflow
  canvas and the new version is the tighter of the two.
- **Git as the history, files as the data.** A board is a folder of
  plain files and a scene.json. History, undo and sharing are git's
  job, not the app's. OpenFlowKit (agents edit `.openflow.json`
  files in your repo) and Agent Canvas (canvases persisted as JSON
  files) have independently landed on the same pattern, which is
  good evidence the model is right. Ours is the simplest version of
  it: no server, no database, no account.
- **Zero dependencies, tiny engine.** The whole engine is about
  1,700 lines of vanilla JavaScript across seven small files, no
  framework, no build step, nothing to install. For scale of
  contrast, one published teardown counted about 260,000 lines of
  TypeScript in Excalidraw's repo, and Penpot runs as five services
  including a database and a separate exporter. A person, or an
  agent, can read all of Canvas in one sitting and audit every line.
  That is a genuine feature for a tool whose editor is an AI.
- **The agent contract.** AGENTS.md states the rules, kits teach
  subjects, the check script enforces the schema, and GitHub Actions
  runs the tests on every push. This pattern is now appearing
  elsewhere: OpenPencil ships an agent skill file, OpenFlowKit ships
  a SKILL.md and an llms.txt for agents. Canvas had it from day one,
  written for its real reader.
- **Copy reference.** One tap copies a line naming the exact frame,
  ready to paste to the agent with the change you want. It is the
  feedback loop the whole model depends on, and it is already built.
  Agent Canvas has the fancier version (pin a comment on the canvas
  and send the mark to the agent); ours covers most of the need with
  one button.
- **Present and Open, phone first.** Penpot's View mode is the
  closest equivalent in the big tools, a presentation view with a
  boards list and share links. Ours adds the full screen Open view
  and the in page Rotate for wide frames on a portrait phone, which
  none of them do, because none of them is designed phone first.

## The comparators

Star counts as of 29 December 2026, from the repo pages. None of
these repos is archived; all are actively developed.

| Project | Stars | Stack | Rendering |
| --- | --- | --- | --- |
| Excalidraw | 138,281 | TypeScript, React | Canvas 2D, two layers |
| AFFiNE | 83,436 | TypeScript, Rust, BlockSuite | DOM blocks plus a canvas surface |
| Penpot | 63,899 | Clojure, ClojureScript, Rust WASM | SVG, moving to WASM and Skia |
| tldraw | 51,985 | TypeScript, React | DOM and SVG |
| Graphite | 28,441 | Rust, WASM, Svelte | Its own vector engine |
| OpenPencil | 11,715 | TypeScript, Vue, Tauri, Rust | Skia via CanvasKit WASM |
| draw.io | 10,101 | JavaScript (mxGraph) | SVG |

The draw.io count needs a caveat: that repo describes itself as a
test version of draw.io, and the real product's centre of gravity is
the hosted app at diagrams.net, so the star count understates its
reach more than the others.

### Penpot

The only full weight open source Figma replacement. ClojureScript
frontend, Clojure backend, Postgres, a separate exporter service,
and a `render-wasm` folder in the repo: a Rust to WebAssembly
renderer using Skia, which is where its rendering future is going.
The file is structured data (pages, boards, components, design
tokens) stored server side, and designs are expressed in open
standards, SVG, CSS, HTML, JSON.

What transfers to us is its viewing half. View mode presents boards
as a slideshow with page and board selectors, plays prototype
interactions, and has an Inspect mode for reading measurements and
copying CSS and SVG without editing rights. Share prototype links
are public URLs with per link permissions, down to which pages are
included. Exports cover PNG, JPEG, WEBP, SVG and PDF per board or
layer. Penpot also now ships an MCP server and an API so agents can
work with designs, which tells you where even the biggest editor
thinks editing is heading. The lesson for Canvas is not the editor,
it is that a serious viewer has a presentation mode, an inspect
mode and permissioned share links, and treats export as a core job.

### Excalidraw

TypeScript and React, MIT licensed. Rendering is Canvas 2D split
across two canvases: a static one for the scene and an interactive
one for selection and cursors, both throttled to the animation
frame, drawn through Rough.js for the hand drawn look. The renderer
filters elements to the viewport before painting. Worth knowing for
our gap list: an open issue on the repo asks for spatial indexing,
because the current viewport check runs over every element, and
asks for 30 to 50 percent better performance at 1,000 plus elements.
Even the most popular canvas on GitHub finds scale a problem to
keep working on.

The data model is a JSON array of element objects, saved as an
`.excalidraw` file, local first in the browser, with end to end
encrypted collaboration. Viewer relevant features: export to PNG,
SVG and clipboard, read only shareable links, a PWA that works
offline, and a command palette with find text in the scene. Two
agent facing extras stand out: an MCP server, and a CLI that
renders a drawing file to PNG from the terminal, no browser needed.
A headless render command is exactly the sort of thing an agent
edited workflow wants, and our thumbnail script is already most of
one.

### tldraw

TypeScript and React, an SDK for building canvas apps. It is source
available rather than fully open source: free in development,
production use needs a licence key. Shapes render as DOM and SVG,
which is the closest rendering model to ours among the big tools,
and its performance page is the most instructive read in this whole
review. It culls off screen shapes with a spatial index (they stay
in the DOM with display none, costing nothing), uses reactive
signals so only changed shapes re-render, caches geometry, debounces
the zoom level once a document passes about 500 shapes, and requests
lower resolution versions of images based on their on screen size.

Its data side is the other lesson. Every shape is a record in a
store, props are strictly validated against a schema, and the schema
carries versioned migrations, so old files load into new code
safely. Files written by agents are a documented use: the docs warn
that props with a missing or extra key are rejected, and shapes
parented to a page that does not exist are silently invisible. Both
failure modes are ones our check script guards before deploy; the
gap is only that our browser stays quiet when data slips through
anyway. tldraw also ships an Agent starter kit, where AI agents
read, interpret and modify canvas content, and publishes an
LLMs.txt so agents can read its docs. The direction of travel is
the same as ours; the machinery is a hundred times bigger.

### AFFiNE

A Notion and Miro alternative: docs and an edgeless whiteboard
merged, built on its own BlockSuite editor framework. TypeScript
with Rust underneath (a native Yjs port called y-octo and a Rust
database), Lit web components in the browser. The edgeless canvas
mixes DOM blocks with a canvas drawn surface layer, and the data
model is Yjs CRDT documents, local first with realtime sync.

Little transfers directly, because almost everything AFFiNE does is
editing and collaboration. Two things are worth noting. Its
edgeless mode lets you put frames on the canvas and present from
them, another vote for presentation as a first class viewer job.
And its scale of ambition is a warning in reverse: 11,000 plus
commits and hundreds of releases to hold a canvas, a docs editor
and a database in one app. Canvas's refusal to grow is a position,
not a lack.

### Graphite

A 2D graphics engine and editor, still in alpha with a single
release. Rust core built on a node graph (every document is a
procedural graph of nodes, edited nondestructively), compiled to
WebAssembly for the web app with a Svelte and TypeScript frontend,
and a native desktop version. It is built, in its own words, more
like a game engine than a creative app.

It is the least comparable project here: no agent story, no viewer
story, and its canvas is a by product of the graph. It earns its
place for one idea. A Graphite document is a data structure first
and a picture second, which is the same instinct as scene.json. If
an agent ever needed to generate one of our flow sections as a real
graph rather than a list of nodes and links, this is what the grown
up version looks like. Nothing to copy now.

### draw.io (diagrams.net)

Plain JavaScript on the mxGraph library, SVG rendering, an XML data
model, and the deepest stencil and shape libraries in the field.
It does pages inside one file, and exports to PNG, SVG and PDF, with
embed and viewer modes for showing a diagram read only inside other
pages. The repo takes no pull requests and is developed by the core
team only.

For Canvas the relevant part is the viewer and embed tradition:
draw.io has spent years making it trivial to put a read only diagram
in front of someone who will never open the editor, in whatever
size and format they need. That is the same job as our missing share
and export work, done thoroughly. Its XML also shows the cost of a
format designed before JSON won: nobody would choose it for an
agent today, and OpenFlowKit supporting Mermaid and D2 text formats
instead makes the same point from the other direction.

### OpenPencil

Two projects share this name; this is open-pencil/open-pencil, the
one from our earlier research. TypeScript and Vue, a Tauri desktop
app of about 20 MB plus a browser version, rendering through Skia
(CanvasKit WebAssembly) with layout by Taffy. It opens and writes
native Figma `.fig` files, plus `.pen` and Sketch files. Its
founding claim is the one Andrew will recognise: a design is a node
tree, not a picture, and the editor is only one client of it.

The agent surface is the most complete in this review. A headless
CLI inspects files without the editor (`tree`, `find`, `node`,
`info`), queries them with XPath, lints them for naming, layout and
accessibility faults, analyses colours and type, and exports to
PNG, JPG, SVG, PDF, PPTX, HTML and JSX. An MCP server lets agents
work on the open document, an agent skill file teaches coding
agents to use it, and the docs publish llms.txt files. Replace
"design file" with "board" and most of that list is a roadmap for
our agent tooling: our check script is the lint, our thumbnail
script is most of the export, and a small query command over
scene.json (find a frame by title, list a board as a tree) is the
piece we do not have. A namesake second project, ZSeven-W's
OpenPencil, makes the same bet differently: a Rust core and `.op`
files that are plain JSON, described in its README as human
readable, git friendly and diffable.

## Workflow, the old canvas, against the new one

The Workflow canvas (`andykylim/workflow`, canvas code in
`app/canvas.js`, about 970 lines in one file) was built for one job:
designing a product from research, with stages (research, concepts,
a chosen direction, flows), a component registry and a cross project
library. The new Canvas generalised the display half of it and
dropped the product design workflow. An honest split:

**Workflow does things Canvas does not:**

- **Live reload.** It polls a version file every 1.5 seconds and,
  when the agent writes new files, reloads the data and re-renders
  keeping the current view. You watch the board change as the agent
  works. This is gap 2 in the verdict and the single most valuable
  thing to port.
- **Bigger live budgets.** 4 live frames on a phone, 10 on touch, 40
  on desktop, against our 3, 6 and 8. Its rule for going live is
  also smarter in one way: a frame only goes live when its preview
  image is no longer sharp enough at its current on screen size, so
  desktops spend the budget where the eye can tell.
- **Structured cross links.** Research patterns, concepts, riffs,
  components and library notes reference each other, and the canvas
  renders buttons that jump you between them (this concept answers
  that finding, this style is used over there). Our boards have
  sections and flow links inside one board, nothing across boards.
  Whether that is a gap depends on whether boards ever need to talk
  to each other; today they do not.

**Canvas does things Workflow does not:**

- Any subject, not just product design: boards for a lamp and a
  planter sit beside the padel app, driven by kits, with the engine
  knowing nothing about any of them.
- A minimap, an outline panel with Find, deep links to individual
  frames, and Copy reference. Workflow navigates by tabs and stages,
  not by searching inside a board.
- Present as a proper slideshow and Open as a full screen view,
  including the phone rotate handling. Workflow's equivalent was
  Try it, a fit and interact mode for one screen.
- Automatic layout with flow sections drawn from node and link
  lists. Workflow lays out fixed grids per view type.
- A check script, unit tests and a CI gate. Workflow has none of
  these; a bad file there fails in the browser or not at all.

## The agent native projects

These are the closest comparators of all, because they start where
Canvas starts: the agent is the editor.

- **OpenFlowKit** (openflowkit/openflowkit). A diagram canvas where
  text and canvas are the same diagram: write Mermaid or D2, or let
  an agent do it. Agents connect two ways, live over MCP, drawing on
  your open canvas with each change as one undo step, or by editing
  `.openflow.json` files in your repo, which is our model exactly.
  It ships a skill file and an llms.txt for agents, and exports PNG,
  SVG, PDF and JSON, plus animated exports. Its repo mapping feature
  (paste a repo, get a diagram with every arrow cited to a file and
  line) shows how far the file based model can be pushed.
- **Agent Canvas** (elketron/agent-canvas). A Rust infinite canvas,
  desktop viewer in egui plus a browser viewer, that an AI agent
  draws on through MCP while you watch live. Canvases persist as
  JSON. Two ideas worth stealing: annotations, where you pin
  comments and draw marks on the canvas and send them to the agent
  (the grown up Copy reference), and an offline export, one HTML
  file you can double click that contains the whole board as a read
  only viewer. It also does folder snapshots of canvases as
  portable `.canvas.json` files, the same files as truth instinct.
- **gpucanvas** (berkantay/gpucanvas). An experiment that puts
  thousands of live DOM nodes on an infinite canvas drawn by WebGPU
  in one pass, with an agent view that describes the canvas as a
  short JSON tree with ids, plus an image of any region, so an agent
  can read the board and point at things. Early (version 0.8, API
  still changing). Not something to copy, but it marks the far end
  of the scale question: if boards ever held thousands of live
  frames rather than dozens of previews, rendering would need a
  different engine, not a faster version of this one.
- **Drawva** (taqui-786/drawva). A tile based infinite canvas with a
  multimodal agent that perceives the board through viewport
  snapshots and a compact scene JSON, then calls canvas tools to
  draw and patch. The snapshot plus scene JSON pairing is a neat
  trick: our agents already read scene.json, and the thumbnail
  previews already give them the pictures, so Canvas has both
  halves of this, just not packaged as one agent view.

The pattern across all four, and OpenPencil too: an agent view of
the data (a tree, a query, a snapshot), a file format a human can
diff, and an export. Canvas has the file format and, through
thumbnails, the pictures. The packaged agent view is the piece to
consider.

## The gaps in detail

Each gap states what it is, who does it, why it matters for an agent
edited viewer specifically, and a rough size. Sizes are judgement,
not estimates: small means a day or less of focused work, medium a
few days, large more than that.

### 1. Culling off screen frames

What: every frame element is in the DOM and rendered whether or not
it is on screen. Preview images lazy load, which helps, but layout
and paint still carry every node, and the audit on 29 December
estimated preview images alone at 6 to 7 MB on a 100 frame board.
Who: tldraw (spatial index culling, culled shapes stay in the DOM
with display none) and Excalidraw (viewport filtering before every
paint) both treat this as basic hygiene.
Why here: boards are meant to stay at 6 to 20 frames, where this
does not bite, and the AGENTS.md advice is to split bigger ideas
into two boards. But the moment a board grows past that, or someone
asks for the 50 screen app Andrew described on 29 December, the
board gets heavier in exactly the way the world class bar forbids.
Size: medium. live.js already computes which frames are near the
viewport on every camera move; extending the same pass to hide far
away frame boxes is a contained change, with care needed so Find,
the minimap and Present still see the whole board.

### 2. Live reload while the agent works

What: the hosted canvas only changes when code is pushed and
Cloudflare redeploys, and the viewer must refresh by hand. Locally,
the dev server is a plain static server with no change signal.
Who: the Workflow canvas, polling a version file every 1.5 seconds
and re-rendering in place with the view kept. Agent Canvas and
OpenFlowKit get the same effect through their live agent
connections.
Why here: the product loop is a conversation. Andrew looks at a
board, asks for a change, and should watch it land. Every manual
refresh and deploy wait taxes that loop, and it is the loop the
whole tool exists for.
Size: small for local use (a version endpoint in serve.mjs plus the
polling loop, both of which exist in Workflow's code to copy),
medium for the hosted site, where it needs either a rebuild hook or
accepting that hosted boards update on deploy and only local boards
are live. Even the local half is worth having.

### 3. Export and share outputs

What: there is no way to get a picture of a board out of the tool:
no PNG or PDF export of a board or a single frame, no print
stylesheet, no link that opens a board straight into Present, and
no chrome free view for embedding or sending to someone who should
just look.
Who: Penpot (per board export in five formats, share links with
permissions), Excalidraw (PNG, SVG, clipboard, read only links),
draw.io (a decade of embed and viewer modes), Agent Canvas (one
file offline HTML export).
Why here: boards get shown to people who are not in the agent
conversation: a partner, a client, a future self writing something
up. Today that means screenshots by hand, which Andrew already
does with his phone.
Size: small to medium. A script that reuses the thumbnail machinery
to render one frame, a section, or a whole board to PNG or PDF is
mostly plumbing. A present link (a URL flag that opens in Present)
and a clean view flag are each small. The one file offline export
is the larger version and can wait.

### 4. Error surfacing and schema versioning

What: if scene.json will not parse, or a board slug in the URL does
not exist, the page fails without telling the viewer what is wrong
or what to run. Separately, scene.json has no version field, so if
the schema ever changes, old boards have no migration path.
Who: tldraw, whose strict record validation and versioned
migrations exist precisely because files outlive code, and
OpenPencil, whose lint command reports faults in the file, in
words, before the editor is involved.
Why here: our editor is an agent, and agents write bad data
sometimes. The check script and CI mean bad data should never
deploy, but when it does, the difference between a blank page and a
card saying "scene.json does not parse, line 12, run npm test" is
the difference between a mystery and a one line fix the agent can
be handed.
Size: small for both halves. The error card is a contained change
in main.js. The version field is a line in the schema, the check
script and the kits, done now while there are three boards to
update by hand.

### 5. Search inside frame content

What: Find matches frame titles and captions only. The words inside
a markdown card, or the text of an HTML screen, are not searchable,
so on a large board you can only find a frame if you remember what
the agent titled it.
Who: Excalidraw (find text in the scene), OpenPencil (`find` and
XPath query over the node tree).
Why here: wayfinding is the viewer's main job after looking. As
boards grow, titles stop being enough, and the person asking "where
did we put the pricing" is usually talking to the agent, who has
the same problem from the other side. One index serves both.
Size: medium. It needs a build step that extracts text from frame
files into an index the engine and the agent can both read, which
fits naturally next to the check and thumbnail scripts.

### 6. Viewing accessibility

What: frames are plain divs. They cannot be reached by keyboard,
arrow keys do not move a selection between frames outside Present,
camera animation does not respect reduced motion, and a screen
reader gets little from the board itself beyond the panel list
(the panel is buttons, which is a good start).
Who: all the big tools invest here; OpenPencil even lints designs
for accessibility faults, and Penpot and tldraw document keyboard
operation as a feature.
Why here: a viewer that only works with a pointer excludes people,
and keyboard stepping between frames is also just faster viewing
for everyone, the same reason Present's arrow keys feel right.
Size: small to medium. Focusable frames with a visible focus ring,
arrow key selection in board order, and a reduced motion check on
camera animation are each small; doing them together is a tidy
pass.

### 7. Smaller things worth a line

- **Preview resolution steps.** Workflow went live only when the
  preview stopped being sharp enough; tldraw requests image sizes
  matched to on screen size. Ours ships one full resolution preview
  per frame. A second, smaller preview size would cut board weight
  on phones. Medium, and only worth it alongside gap 1.
- **Section level links.** Deep links address frames, not sections.
  A link to "the research section" would help agents point at a
  whole argument, not just a frame. Small.
- **A packaged agent view.** A `npm run describe` style command
  that prints a board as a tree of sections, frames, types and
  captions, plus preview paths, in the spirit of OpenPencil's
  `tree` and gpucanvas's agent view. Our agents currently read
  scene.json raw, which works; a printed tree is faster to scan and
  harder to misread. Small.
- **Offline use.** Excalidraw works offline as a PWA. Canvas is a
  static site and could cache itself with a small service worker.
  Low value while it is a personal tool on a good connection. Small,
  low priority.

## What not to copy

For the record, the famous features this review deliberately
ignored: drawing and shape tools, drag editing, multi select
editing gestures, comments as a social system, realtime
collaboration and presence, accounts and cloud sync, and component
libraries. Each is a large, ongoing commitment that exists to serve
people editing with their hands. Canvas's editor holds a
conversation instead. The day any of these looks tempting, the
question to ask is whether it serves the viewer or the agent,
because those are the only two users this tool has.

## Sources

Repo pages read on GitHub, 29 December 2026: penpot/penpot,
excalidraw/excalidraw, tldraw/tldraw, toeverything/AFFiNE,
GraphiteEditor/Graphite, jgraph/drawio, open-pencil/open-pencil,
ZSeven-W/openpencil, openflowkit/openflowkit, taqui-786/drawva,
berkantay/gpucanvas, elketron/agent-canvas. Docs read: tldraw
performance and culling pages, Excalidraw repo issue 10063 and
published code teardowns of its rendering pipeline, Penpot help
pages on the interface and View mode. Local code read in full:
this repo's `app/`, `scripts/` and `AGENTS.md`, and the Workflow
canvas at `~/workspace/workflow-lab-work/app/canvas.js`.
