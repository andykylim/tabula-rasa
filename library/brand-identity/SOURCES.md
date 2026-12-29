# Sources: brand identity slice

Nothing is vendored in this folder. The checklist in
`INDEX.md` is a page inventory mined from the two templates
below, as the external research recommended. No layout, text
or example brand from either source is copied.

## hackernoon/brand-kit-template

- Repo: https://github.com/hackernoon/brand-kit-template
- What it is: a GitHub repo that is largely a pointer to a
  brand kit template in Canva and Google Docs.
- What was taken: its section inventory only (logo usage,
  colour, typography and application pages), as checklist
  lines in `INDEX.md`.
- Licence note: no licence is relied on, because nothing is
  copied. Ideas for what a brand board should contain are not
  the template's artwork.

## vicenet/PortableStudio

- File: "PortableStudio, Brand Guidelines Template", a
  Figma Community file by vicenet.
- What it is: a portable brand guidelines document template
  in Figma.
- What was taken: its page inventory only (construction,
  clearspace, minimum size and misuse pages among them), as
  checklist lines in `INDEX.md`.
- Licence note: Figma Community terms govern the file itself;
  nothing from it is reproduced here.

## Why nothing is vendored

Brand identity is the category where a borrowed layout does
the most damage: the board is the identity, and a template's
grid would show through as someone else's brand. The library
therefore disciplines the contents (the checklist) and leaves
the design to the board, its kit and the craft standard.

## The brand book template (`brand-book/`, added 29 Dec 2026)

- Repo: https://github.com/spotozkin/brand-book-studio,
  fetched 29 Dec 2026.
- Licence: MIT (Copyright (c) 2026 Sam Potozkin), vendored at
  `LICENSE-brand-book-studio` in this folder.
- What was taken: the brand book template at
  `plugins/brand-book-generator/skills/brand-book-generator/assets/brand_book_template.html`
  in that repo: its CSS variable system and its component
  styles (cover, contents, tone cards, swatches, type
  specimens, mark showcase and variations, spec boxes,
  buttons, cards, stats bar, closing page).
- The conversion: the upstream file is a WeasyPrint print
  stylesheet with placeholder tokens, and its own header
  states it is a component quarry, not a document: every book
  gets a bespoke assembly and fresh headings. The file here
  honours that. Print units became pixels at 96dpi, `@page`
  rules were removed, pages stack as screen pages, and the
  assembly and all copy were written for the conversion: a
  nine page book for Northfern Studio, an invented garden
  practice, using the template's own default palette (deep
  greens, gold, damson) so the variables can be judged as
  designed. No placeholder text and no upstream example
  brand appears in it.
- Fonts: Fraunces and Inter (SIL Open Font License),
  localised into `brand-book/fonts/`, the template's own
  suggested pairing.
- The earlier statement in this file, that nothing is
  vendored in this folder, described the folder before this
  addition. The reasoning there still stands for layouts
  borrowed wholesale from other brands' books; this template
  is a variable driven book system with no example brand of
  its own, which is why it could be taken.
