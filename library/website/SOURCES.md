# Sources: website slice

## HyperUI (the section vocabulary)

- Repo: https://github.com/markmead/hyperui
- Licence: MIT (LICENSE at the repo root).
- What was taken: six marketing examples from
  `public/examples/marketing/` in the repo, fetched 29 Dec 2026:
  - `hero.html` here, from `sections/5.html`, "Full-bleed image hero"
  - `proof-strip.html` here, from `logo-clouds/1.html`, "Base"
  - `pricing.html` here, from `pricing/1.html`, "Options with tier,
    price, features and call to action with highlighted option"
  - `testimonial.html` here, from `testimonials/1.html`, "Single
    quote, centered"
  - `faq.html` here, from `faqs/1.html`, "Base with chevrons"
  - `footer.html` here, from `footers/1.html`, "Large with newsletter"
- The files here are conversions, not copies: Tailwind utility
  classes translated to plain CSS, each section sized to fill a
  Canvas preset, and every network asset removed. Where the
  source used a network image or a piece of brand artwork, the
  conversion substitutes a local stand-in and says so in the
  file's own header comment: an inline SVG panel for the hero
  photograph, neutral wordmarks for the logo cloud's real brand
  SVGs, an initials disc for the testimonial portrait, a typed
  wordmark and text social links in the footer. The FAQ's lorem
  ipsum is replaced with sample questions for Northwind, the
  fictional product the HyperUI examples themselves use.
- Not taken: HyperUI's dark variants (Canvas is light only), its
  application UI categories (the app slice covers screens), and
  the rest of each category. Convert further examples on demand,
  the same way.

## Whole page golden references (recorded, not vendored)

- AstroWind: https://github.com/arthelokyo/astrowind (MIT).
  A complete Astro and Tailwind marketing site, the research's
  soft SaaS golden example.
- ScrewFast: https://github.com/mearashadowfax/ScrewFast (MIT).
  An Astro, Tailwind and Preline site for a fictional hardware
  company, the research's bold, product led golden example.

Whole themes are deliberately not vendored: they are Astro
component trees, not sections, and converting one whole would
freeze a whole site's worth of decisions into the library. They
are recorded in INDEX.md as the pages to open and study when a
board needs a whole page composed.

## The Solo family (original work, in `solo/`)

- What it is: eight templates for one page sites (hero, about,
  services, gallery, pricing, testimonial, contact, footer),
  designed and written for this library on 29 Dec 2026, built
  on the shared token backbone (`library/shared/tokens.css`:
  slate neutrals, the Radix bronze accent scale, whose values
  were checked against `@radix-ui/colors` 3.0.0, MIT).
- The Carrd and Squarespace record, stated plainly: the family
  is designed **in the spirit of** Carrd's one page sites, the
  simple, minimalist end of the field, and of the restraint in
  Squarespace's current templates. Carrd and Squarespace
  templates are commercial and platform locked; they cannot be
  vendored, and **nothing in `solo/` is copied, converted or
  adapted from a Carrd or Squarespace template**. No Carrd or
  Squarespace file, stylesheet, screenshot or asset was used.
  What was taken is a discipline, not a design: one idea per
  section, generous white space, one accent, type doing the
  work. The sample subject (Wren Pottery, a fictional one
  person studio in Frome) and all sample copy are original to
  this library.
- Type: Inter (variable, Latin subset woff2), SIL Open Font
  License, the same file the boards already embed, copied from
  `boards/tidy-home/frames/fonts/inter.woff2` (originally the
  Google Fonts Latin subset).
- Photographs: all from Pexels, under the Pexels License
  (free to use, no attribution required; credited here anyway),
  downloaded 29 Dec 2026 from `images.pexels.com` at 1260 px
  wide and stored locally in `solo/img/`:
  - `wheel.jpg`: photo 9304559, by Mikhail Nilov.
    https://www.pexels.com/photo/9304559/
  - `hands.jpg`: photo 17846717, by Elizabeth Gartside.
    https://www.pexels.com/photo/17846717/
  - `studio.jpg`: photo 3094041, by cottonbro.
    https://www.pexels.com/photo/3094041/
  - `shelves.jpg`: photo 26733186; the photographer's name
    could not be confirmed from here (the photo page refuses
    automated fetches), so the photo is credited by its ID.
    https://www.pexels.com/photo/26733186/
  - `ware.jpg`: photo 31493651; the photographer's name could
    not be confirmed from here, so the photo is credited by
    its ID.
    https://www.pexels.com/photo/31493651/
  - `clay.jpg`: photo 7302600, by Cup of Couple.
    https://www.pexels.com/photo/7302600/
  The photographs are the family's sample pictures: they show
  the sample subject's world. A real board replaces them with
  the subject's own photographs, as the INDEX requires.

## Whole page families (added 29 Dec 2026)

Fetched 29 Dec 2026 for the library stocking pass. Every file
was converted to a self contained Canvas frame: scripts and
build tooling removed, stylesheets inlined in source order,
fonts and images local to the family folder, and a provenance
header comment in each file.

### HTML5 UP (`html5up/`)

- Site: https://html5up.net — 44 templates, each downloaded
  as the zip from `https://html5up.net/<slug>/download`.
- Licence: Creative Commons Attribution 3.0 (CC BY 3.0).
  Attribution: the templates are by HTML5 UP (html5up.net),
  used under CC BY 3.0; the licence text is vendored at
  `html5up/LICENSE.txt`, taken from the downloaded zips.
- What was taken: each template's `index.html`, its
  stylesheets inlined, its images in `html5up/img/<slug>/`,
  Font Awesome and the templates' Google Fonts localised into
  `html5up/fonts/`. Extra inner pages some templates ship
  were not converted.

### Start Bootstrap (`startbootstrap/`)

- Org: https://github.com/StartBootstrap — 23 page themes,
  each fetched as the master branch tarball from codeload.
- Licence: MIT. The licence text is vendored at
  `startbootstrap/LICENSE` (from startbootstrap-agency).
- What was taken: each theme's `dist/index.html` and
  `dist/css/styles.css` inlined; images in
  `startbootstrap/img/<slug>/`; fonts localised into
  `startbootstrap/fonts/`. Placeholder and defunct image
  services in the sources were replaced with local files, as
  recorded in `INDEX.md` and in each file's header comment.

### OpenLandingPage (`openlanding/`)

- Repo: https://github.com/wojtekczajka/open-landing-page
  (the OpenLandingPage project, openlanding.page).
- Pinned commit: 7ca8ba68638fdd6532c12222d60547858df0c97e.
- Licence: MIT, vendored at `openlanding/LICENSE`, fetched
  from the repo at the pinned commit.
- What was taken: the featured tier only, six templates
  (orrery, tolvar, keytu, koji, calder, aubade), each viewed
  in the project gallery before selection. The upstream
  templates are produced by a generator; the files here are
  hand rebuilds from each template's published rebuild
  prompt (`openlanding.page/copy/<slug>-prompt.md`), built to
  the prompt's own specification, with the deviations named
  in each file's header comment.
- Photographs: two, from image search, credited here.
  Tolvar's hero (an excavator at dusk) is from
  tradesourceire.ie. KŌJI's dish photograph is from
  rollinporcelain.com. KEYTU's hero is the HTML5 UP Aerial
  backdrop (CC BY 3.0, see above), tritone mapped to the
  prompt's specified palette. All other image slots follow
  the prompts' own labelled placeholder treatment.

### uiuxlabz (`uiuxlabz/`)

- Org: https://github.com/uiuxlabz — eight repos taken:
  architecture-studio (vossen), bakery (brioche),
  chef-portfolio (chefer), coffee-shop (cafe-alto),
  photo-studio (photozone), hotel-booking (sablecove),
  spa-wellness (serenity), wedding (mr-and-mrs).
- Licence: MIT, as stated in each repo's README at fetch
  date. The repos carry no separate LICENSE file; this note
  is the licence record.
- What was taken: each repo's `index.html` only, converted
  with stylesheets inlined and assets localised into
  `uiuxlabz/fonts/` and `uiuxlabz/img/<slug>/`. Five further
  candidates were viewed and rejected; they are named with
  reasons in `INDEX.md`.
