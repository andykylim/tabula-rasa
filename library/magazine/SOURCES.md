# Sources: magazine slice

Nothing is vendored in this folder. The two sources below are
reference systems for article typography; the rules in
`INDEX.md` are distilled from them in our own words, and no
code or text is copied from either.

## Tufte CSS

- Repo: https://github.com/edwardtufte/tufte-css
- Licence: MIT.
- What it is: a CSS system implementing the design of Edward
  Tufte's books: sidenotes and margin notes, margin and full
  width figures, epigraphs, small caps openings for new
  thoughts, and links without underlines.
- What was taken: the typographic rules named in `INDEX.md`,
  as guidance. Its stylesheets are not copied; a magazine board
  implements the rules in its own frames, in its own faces.

## Gutenberg

- Repo: https://github.com/matejlatin/Gutenberg
- Licence: not verified. The repo's README carries a Creative
  Commons badge; treat the project as reference only until
  that is confirmed, and copy nothing from it.
- What it is: a typographic starter kit built on a modular
  scale, a baseline rhythm, and measure rules for readable
  columns.
- What was taken: the scale, rhythm and measure discipline
  named in `INDEX.md`, as guidance only.

## Covers and spreads

No open source is cited for covers or spreads, because the
research found none worth citing. The reference set for a
cover or spread is published magazines, named per board in
that board's notes. See `INDEX.md`.

## Ghost official themes (`ghost/`, added 29 Dec 2026)

- Repos: https://github.com/TryGhost/Source,
  https://github.com/TryGhost/Headline,
  https://github.com/TryGhost/Ruby — each fetched as the
  main branch tarball on 29 Dec 2026.
- Licence: MIT for all three. Source's licence text is
  vendored at `ghost/LICENSE` (Copyright Ghost Foundation).
- What was taken: the rendered design, harvested, not the
  running system. These are Handlebars themes for a live
  Ghost site; no Ghost was run. Each frame inlines the
  theme's own compiled stylesheet (`assets/built/screen.css`)
  and follows the theme's own templates and class structure
  (post cards, article headers, archive headers, the Casper
  lineage head and foot for Headline and Ruby, Source's own
  navigation and footer). The accent colour a Ghost site sets
  from its settings is set in each frame, and the navigation
  fade a Ghost site performs with a script is shown settled;
  both additions are commented in the files.
- Frames: Source home (Magazine header layout), Source
  article, Source tag archive; Headline home and article;
  Ruby home and article.
- Fonts: Inter, EB Garamond, Lora, Open Sans and JetBrains
  Mono, localised into `ghost/fonts/` (SIL Open Font
  License).
- Pictures: the frames' photographs are drawn from this
  library's own stock (the uiuxlabz and openlanding folders
  of the website slice), because the themes ship no sample
  photography. They are sample pictures in the same sense as
  the Solo family's: a real board replaces them with the
  subject's own.
- Demo content: three fictional publications (The Meridian
  Review, The Morning Headline, Fieldnotes) with all copy
  written for these frames on 29 Dec 2026. Nothing is copied
  from any real Ghost publication.
