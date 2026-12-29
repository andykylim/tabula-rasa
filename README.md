# Tabula Rasa

Tabula Rasa is a canvas that an agent edits and a person explores.

You never draw on it directly. You talk to your own AI agent, the
agent writes files, and the canvas displays them: a pan and zoom
board of frames, grouped into sections, that a person can open,
present and share. The canvas itself only displays. Editing
happens in files, and version history is just git.

## How it works

- A **board** is a folder: `boards/<slug>/scene.json` says which
  frames exist, in which section, row and order, and each frame is
  a file in `boards/<slug>/frames/`: a standalone HTML page, an
  image or SVG, or a markdown card. Layout is automatic; nobody
  sets coordinates.
- The **engine** in `app/` knows nothing about the subject of a
  board. It knows sections, frames and sources, and nothing else.
  A new kind of subject never needs an engine change.
- **Kits** in `kits/` guide the agent: one per category (app,
  website, presentation, magazine, brand identity, physical
  product, space, ideas), plus a craft standard for finish. Kits
  are guidance, not rules the engine enforces.
- The **library** in `library/` holds finished templates
  vendored from open source projects, with their licences and
  sources kept beside them. Agents assemble from the library by
  default, and the library is a floor, not a ceiling: a capable
  agent judges each frame against the best matching template and
  builds its own when its own genuinely wins. The full protocol
  is in `library/shared/README.md`.
- The contract for agents is `AGENTS.md`. Read it before making
  a board.

## The demo board

`boards/dray/` is the one demo: Dray, a fictional electric cargo
bike company, carried through every kit on a single board.
Product, brand identity, a launch website, a companion app, an
investor deck, a magazine review and a showroom, with every
number consistent across all of them. Each section names the
library source it used, or says plainly where a custom frame
beat the library and why.

## Running it

No build step, no dependencies to install. From the repo root:

```
npm install     # nothing to fetch, it just sets the project up
npm start       # serves the canvas at http://localhost:4173
npm test        # checks every board, including an overflow scan
```

`npm run dev` does the same as `npm start`. The package also
carries a `tabula-rasa` command (the same server), so an installed
copy can be run from anywhere. Or skip npm entirely and serve the
folder with any static server.

## Editions

The design library under `library/` is most of this repository's
size, and none of it is needed to run: boards carry copies of
everything they use. `npm run dist` cuts two downloads into
`dist/`: `tabula-rasa-lite.zip`, the whole system without the
library (about 10 MB, with a short note inside `library/`
explaining the extra), and `tabula-rasa-library.zip`, the library
on its own, for adding to a lite edition later.

## Licence

MIT, for the engine, kits and demo content: see `LICENSE`. The
library keeps the licences of the projects it vendors, in the
LICENSE and SOURCES.md files inside `library/`.
