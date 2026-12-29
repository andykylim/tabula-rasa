# Website slice: index

The section vocabulary for website boards, converted from
HyperUI (MIT). Sources, licences and the conversion record:
`SOURCES.md` in this folder. Token backbone:
`library/shared/tokens.css`, mapped below.

This folder holds a second, separate thing as well: the
**Solo family** in `solo/`, eight original templates for one
page sites, designed in the spirit of Carrd. It is indexed in
its own section at the end of this file. The HyperUI sections
above and the Solo family below are alternatives, not layers:
a board uses one or the other for a given page, and says which.

## The sections

Each file is one section at one Canvas preset, self contained,
light theme. A website board is composed by taking the sections
the page needs, in page order, and re-skinning them to the
board's subject: its name, its words, its prices, its pictures.

| File | Preset | Use when |
| --- | --- | --- |
| `hero.html` | `landscape` 960 x 540 | The page opens with one promise and one action, beside a picture of the thing itself |
| `proof-strip.html` | `wide` 920 x 600 | The claim needs witnesses: customers, press or partners, named in a quiet grid under the hero |
| `pricing.html` | `wide` 920 x 600 | Two plans, one recommended: the recommended plan carries the border, the ring and the filled button |
| `testimonial.html` | `card` 560 x 440 | One customer's sentence does more than a paragraph of claims |
| `faq.html` | `wide` 920 x 600 | The objections are known and answerable in two or three sentences each |
| `footer.html` | `landscape` 960 x 540 | The page ends: one email ask, the sitemap in three columns, legal and social in the bottom bar |

## Whole page references

Sections compose a page; they do not decide its rhythm. For
that, open the two golden sites the research chose, both MIT,
both live demos with real copy (links in `SOURCES.md`):

- **AstroWind**, the soft SaaS example. Study how its sections
  alternate density: hero, features, steps, testimonials,
  pricing, and how much air sits between them.
- **ScrewFast**, the bold product led example. Study how a
  strong palette and real product imagery hold a whole site to
  one look.

Neither theme is vendored. When a board needs a whole page,
compose it from the sections here in the rhythm of one of these
two, and say in the board's notes which one set the rhythm.

## MUST and NEVER

- MUST re-skin every section fully: name, words, prices, names
  of people, and pictures all become the board subject's own.
  A section still saying Northwind is an unfinished frame.
- MUST replace the stand-ins before a board is presented: the
  hero's SVG panel becomes a real local photograph, the proof
  strip's wordmarks become the subject's real witnesses with
  permission, the testimonial's initials disc becomes a real
  portrait or the quote runs without one.
- MUST keep the type and colour roles when re-skinning: the
  accent does the actions and the highlight, greys do the text,
  in the same steps as the files here.
- NEVER load Tailwind, a CDN stylesheet or a network image to
  make a section work. If a section needs a utility these files
  do not already express, write the plain CSS.
- NEVER invent a token name that is not in the shared backbone.
  Mark mistakes `/* check-token */`.
- NEVER take a HyperUI dark variant. Canvas is light only.

## Backbone mapping

HyperUI's values are Tailwind's defaults; they land on the
backbone like this:

| HyperUI (Tailwind) | Backbone equivalent |
| --- | --- |
| Section padding 32 to 96 px | `--size-7` to `--size-10` |
| Card padding 24 to 48 px | `--size-5` to `--size-8` |
| Heading 30 px, price 36 px | `--font-size-5` to `--font-size-6` |
| Body 16 px, small 14 px | `--font-size-2`, `--font-size-1` |
| Radius 16 px cards, full pill buttons | `--radius-4` to `--radius-5`, `--radius-round` |
| Indigo 600 solid, 700 hover | Accent steps 9 and 10 |
| Grey 900 / 700 / 500 text | Neutral steps 12 / 11, with 500 as metadata only |

The one deliberate difference: HyperUI's greys are Tailwind's
grey scale, not the backbone's slate. Within a website board
that is fine, one grey family per board is the rule; across a
mixed board, map the greys to slate steps by job, not by hex.

## The Solo family: one page sites

Solo is a family of eight templates for one page sites, in
`solo/`: hero, about, services, gallery, pricing, testimonial,
contact, footer. It exists because the sites Andrew pointed at
as the bar, Carrd's one page sites above all, are not built
from marketing sections. They are one page that says one thing
calmly: a name, a line, an action, and then just enough proof.
The HyperUI sections above are a vocabulary for composed
marketing pages; Solo is a whole small site, already composed.

**Honesty, plainly:** these are original templates designed
for this library in the spirit of Carrd's one page sites. They
are not Carrd templates, and nothing in them is copied from
Carrd or Squarespace. Both are commercial, platform locked
services; their templates cannot be vendored, so the family
takes the discipline instead of the files: one idea per
section, generous white space, one accent, type doing the
work, nothing on the page that is not earning its place.
Provenance and photo credits: `SOURCES.md`.

Use Solo when the subject is one person, one studio, one
tradesperson, one small offer: a site whose whole job fits on
one scrolling page and whose visitor should reach the action
in seconds. Use the HyperUI sections when the page is a
composed marketing page with several pages behind it, a
product with plans and objections, a sitemap. If a Solo page
needs a second page, it has stopped being a Solo page; say so
in the board's notes and compose from the sections instead.
And the escape hatch stands, for Solo as for everything in
this library, on the terms set out under "The floor, not the
ceiling" below: build freehand when your own sketch genuinely
beats the best matching template, mark the frame custom, and
record in one line what it beat and why.

### The family's tokens

One system across all eight files, baked into each file's CSS:

| Token | Value | Used for |
| --- | --- | --- |
| Ground | slate 1 `#fbfcfd` | Page ground |
| Subtle ground | slate 2 `#f9fafb` | About and testimonial sections, alternating the rhythm |
| Ink ground | slate 12 `#1c2024` | The contact band only |
| Ink | slate 12 `#1c2024` | Headlines and body |
| Low text | slate 11 `#60646c` | Lines, descriptions, captions |
| Hairlines | slate 6 `#d9d9e0` | Service rows, pricing cards, the footer rule |
| Accent | Radix bronze | The one accent: labels, buttons, the marked price |
| Accent solid | bronze 9 `#a18072`, hover 10 `#957468` | Buttons and the chip; white labels, set semibold |
| Accent text | bronze 11 `#7d5e54` | Labels on light grounds |
| Accent on ink | bronze 8 `#c2a499` | The label inside the contact band |
| Type | Inter, embedded locally | Everything; hierarchy is weight and size, not families |
| Name and prices | Inter light, 300 | The hero name at `--font-size-8`, prices at `--font-size-7` |
| Labels | `--font-size-0`, uppercase, `--letter-spacing-4` | Every section's eyebrow, in the accent text step |

Spacing is the backbone size scale throughout: sections are
centred columns (720 px for text, up to 1088 px for the
gallery), and sections alternate white and subtle grounds so a
stacked page has rhythm without a single box or rule doing it.

### The rules that apply to every Solo template

- MUST re-skin every template fully: name, words, prices,
  place and photographs all become the board subject's own.
  A section still saying Wren Pottery is an unfinished frame.
- MUST keep the one action identical everywhere it appears:
  same words on the hero button, every pricing card and the
  contact ask. A one page site has one verb.
- MUST keep prices in agreement across templates: the services
  list and the pricing cards are the same offer in two shapes,
  and a number that differs between them is a board fault.
- MUST keep the CSS. The restraint lives in the CSS: column
  widths, the type steps, the one accent. Rewriting it per
  section is how a calm page becomes a busy one.
- NEVER add a second accent, a second typeface, an icon set or
  a navigation bar. Solo pages have no nav; the page is short
  enough to scroll, and the footer repeats the links.
- NEVER add a section the page does not need to fill the set.
  A subject with nothing to sell by price drops pricing and
  keeps seven templates. The family is a page, not a checklist.
- NEVER shrink type or cut the white space to fit more words.
  Shorten the words. If the content needs two pages, it is not
  a Solo page.

### solo/hero.html

![hero](solo/hero.preview.png)

Use when the page opens, which on a one page site is the whole
argument in miniature: a name, one line, one action, and one
photograph of the thing itself.

Slots: the eyebrow label (place and trade), the name at
display size, the one line, the primary button, the quiet
risk reducer under it, the photograph.

- MUST keep the line to one sentence a stranger could repeat,
  and the name to the name. The hero has no room for a second
  claim, and needs none.
- MUST fill the photograph slot with a real local photograph
  of the subject's own work, wide and calm. A drawn stand-in
  fails this template on sight.
- NEVER add a menu, a second button or a badge row. The next
  section peeking into view does the inviting.

### solo/about.html

![about](solo/about.preview.png)

Use when the visitor needs the person: who this is, how long
they have done it, and why it is done this way. On a one page
site this is the trust page; there is no other.

Slots: the portrait photograph, the label, the headline, two
paragraphs, the name and role sign-off.

- MUST keep the story to two short paragraphs with real dates
  or numbers in them. A story without a date is an assertion.
- MUST use a photograph of the work or the working hands when
  no portrait exists, never a generic smiling stock face.
- NEVER let the headline praise ("passionate", "dedicated").
  It states the shape of the offer, as the sample does.

### solo/services.html

![services](solo/services.preview.png)

Use when what is on offer can be listed: classes, services,
treatments, jobs taken on. The list is the design: names, one
honest line each, prices, hairlines between.

Slots: the label, the headline, per row a name, a one or two
line description and a price, the closing note.

- MUST put a price or a price floor on every row. A services
  list that hides its prices sends the visitor away to ask,
  and most will not ask.
- MUST keep each description to what happens, in the visitor's
  words, with no adjectives doing the selling.
- NEVER add icons, thumbnails or cards. The moment a row wants
  a picture, that row is a product page, and the page is no
  longer a Solo page.

### solo/gallery.html

![gallery](solo/gallery.preview.png)

Use when the work photographs well and the pictures are the
proof: a studio, a bench, a kitchen, finished pieces. Four
photographs in one row, one caption line under the strip.

Slots: the label, the headline, four photographs, the caption.

- MUST use four photographs of the subject's own work or
  place, cropped to the strip's shape on purpose, in working
  order rather than polished order where the subject allows.
- MUST write the caption as one sentence about what the
  pictures show together, not four captions competing.
- NEVER mix in a photograph the subject could not have taken
  of their own work. A gallery is evidence, not decoration.

### solo/pricing.html

![pricing](solo/pricing.preview.png)

Use when the offer comes in a small number of shapes: three
at most, priced, with one marked as the usual choice. For
services this is the same offer as the services list, grouped
for deciding rather than browsing.

Slots: the label, the headline, per card a name, a price, a
period line, three included lines and the button; the chip on
the marked card; the closing note.

- MUST mark exactly one card, and put the section's only
  filled button on it. The other cards carry the outline
  button. One primary action per section, as everywhere here.
- MUST give every card the same button words as the hero.
- MUST keep the three included lines to differences that
  decide: time, quantity, what is included. A line that is
  true of all three cards belongs in the closing note.
- NEVER add a monthly and yearly switch, a comparison table
  or a fourth card. Those are composed page furniture; a
  Solo page states its prices and stops.

### solo/testimonial.html

![testimonial](solo/testimonial.preview.png)

Use when one customer's sentence does more than a paragraph
of claims. One voice, set large, alone on the subtle ground.

Slots: the label, the quote, the name and context line.

- MUST quote a real customer of the subject, word for word,
  with their name and the context that makes it checkable.
  Sample copy on a proof board is labelled sample in the
  board's notes, as the Wren Pottery board does; on a real
  board an invented quote fails the page's honesty outright.
- MUST keep the quote to about thirty words and to one
  specific claim. Praise without a fact in it persuades no one.
- NEVER add stars, a portrait disc or a second quote. One
  voice is the design.

### solo/contact.html

![contact](solo/contact.preview.png)

Use when the page closes and asks: the mailing list, the
enquiry, the booking request. The family's one dark section,
an ink ground band, which the website kit already sanctions
for a closing band; the family is a light family and this is
a band, not a dark theme.

Slots: the label, the headline, the one line, the email field
and its button, the plain details line.

- MUST ask for one thing only: an email address, in exchange
  for something named in the line above the field.
- MUST carry the plain route beside the form: a real email
  address, the place, and how visits or contact work, for the
  visitor who will not use a form.
- NEVER add fields. A second field (name, phone, message)
  halves the people who finish; a one page site asks little
  and means it.

### solo/footer.html

![footer](solo/footer.preview.png)

Use when the page ends. A one page site's footer has almost
nothing to do: the name, the same few links the page already
used, the legal line. It does them small and centred, under a
hairline, and stops.

Slots: the name, the link row, the legal line.

- MUST repeat only links that exist on the page above it.
  Footer links to pages that do not exist are how one page
  sites pretend to be bigger than they are.
- NEVER add columns, a sitemap, social icons or a second
  call to action. The contact section was the close; the
  footer is the full stop.

## The floor, not the ceiling

The library is a floor, not a ceiling. Before assembling,
judge: sketch what you would build freehand for this content,
compare it with the best matching template on fit to the
content's shape, the density it can carry, and finish quality.
Use whichever genuinely wins. If yours wins, build it, mark
the frame custom, and note in one line what it beat and why.
If you cannot say concretely why yours is better, use the
template. Beating the library is a success to record, not an
exception to excuse.

This protocol governs every family in this index: the HyperUI
sections, Solo, and the whole page families below.

## Whole page families (added 29 Dec 2026)

Four vendored families of complete pages sit alongside the
section vocabulary above. Each file is one whole page at the
desktop preset, self contained, scripts removed, fonts and
images local to its family folder. They are alternatives to
composing from sections: use a whole page family when the
subject's page shape matches a family's page shape, and the
sections when it does not. Provenance, licences and fetch
dates: `SOURCES.md`.

### html5up/ — HTML5 UP, all 44 templates (CC BY 3.0)

One whole page frame each, in `html5up/<slug>.html`. The
frame choice was judged per template and the answer was the
same for all 44: these are single page designs whose sections
only make sense in their own page's rhythm, so each template
is one tall page frame at the desktop preset rather than a
set of cut up section frames. A board takes the whole file,
re-skins it fully, and cuts its own sections from it if the
board needs them smaller. Only each template's `index.html`
was converted; some templates ship extra inner pages upstream
and those stay upstream.

The 44: aerial, alpha, arcana, astral, big-picture,
dimension, directive, dopetrope, editorial, escape-velocity,
ethereal, eventually, forty, fractal, future-imperfect,
halcyonic, helios, highlights, hyperspace, landed, lens,
massively, minimaxing, miniport, multiverse, paradigm-shift,
parallelism, phantom, photon, prologue, read-only,
solid-state, spectral, stellar, story, strata, striped,
strongly-typed, telephasic, tessellate, twenty, txt, verti,
zerofour.

Use when: the subject needs a whole designed page fast and
one of these page shapes (portfolio, event, editorial,
product, band, restaurant, landing) fits. Slots: every word,
image and link in the file. MUST re-skin fully, including the
photographs, which are the templates' own demo pictures.
NEVER ship a frame still carrying a template's demo subject,
and NEVER remove the CC BY attribution recorded in
`SOURCES.md` and the licence text in `html5up/LICENSE.txt`.

Two conversions carry a visible note in their own headers:
aerial and dimension gate their entrance animations on
scripts, so their frames show the settled state a visitor
sees after the animation, with the articles stacked in flow.

### startbootstrap/ — Start Bootstrap page themes (MIT)

23 page level themes in `startbootstrap/<slug>.html`, each
one whole page frame from the theme's `dist/index.html`:
agency, blog-home, blog-post, business-casual,
business-frontpage, clean-blog, coming-soon, creative,
freelancer, full-width-pics, grayscale, heroic-features,
landing-page, modern-business, new-age, one-page-wonder,
resume, scrolling-nav, shop-homepage, shop-item,
small-business, stylish-portfolio, the-big-picture. Admin
themes and component demos were not taken, per the pull list.
Multi page themes contribute their home page only; sibling
pages stay upstream.

Use when: the subject is a conventional small business,
agency, blog, shop or resume page and Bootstrap's familiar
shapes are the right register. Slots: all copy, images and
prices. MUST re-skin fully. NEVER present the Bootstrap look
as a designed identity; it is a competent floor, and the
floor protocol above applies with force here.

Conversion notes: placeholder image services in the sources
were replaced with local files (flat placeholders generated
for dummyimage slots, library photographs for the defunct
Unsplash source URLs, a drawn map panel for stylish-portfolio's
embedded Google Map, still images for the two themes whose
demo videos cannot be frames: coming-soon's background video
became its own mobile fallback still, new-age's screen video
became a still screen). Those substitutions are marked in
each file's header comment.

### openlanding/ — OpenLandingPage featured tier (MIT)

Six featured templates in `openlanding/`: orrery, tolvar,
keytu, koji, calder, aubade. Each was viewed in the project's
own gallery before it was taken; all six cleared the bar and
none was rejected. These are the most designed pages in this
library: an observatory instrument maker (orrery), an
earthworks contractor (tolvar), a mountaineering equipment
launch (keytu), a ceramic tableware studio (koji), a law
firm (calder), and a night train (aubade).

Conversion route, stated plainly: the upstream templates are
built by a generator this library does not run, so each page
was rebuilt by hand from the template's own published rebuild
prompt, following its specification exactly, with fonts
local. What could not be rebuilt as a static frame (koji's
3D dish and scroll film) stayed upstream and is named in that
file's header. Two photographs are credited in `SOURCES.md`;
other image slots use the prompts' own labelled placeholder
treatment, and a board using one of these MUST replace every
placeholder with the subject's real photograph before the
board is presented.

Use when: the subject deserves a designed, editorial landing
page and one of these six shapes fits. MUST keep the design
system of the template chosen; these pages are compositions,
not section kits. NEVER mix two of the six on one board.

### uiuxlabz/ — uiuxlabz cherry picks (MIT)

Eight single page templates in `uiuxlabz/`, each converted
from its repo's `index.html` only (sibling pages stay
upstream): vossen (architecture studio), brioche (bakery),
chefer (chef portfolio), cafe-alto (coffee shop), photozone
(photo studio), sablecove (hotel booking), serenity (spa and
wellness), mr-and-mrs (wedding). Each candidate was judged
from its repo's own demo screenshot before it was taken.

Use when: the subject is a small local business or practice
of one of these kinds and a warm, photographic one pager is
the right shape. MUST re-skin fully, photographs included.

Rejected after viewing, with the reason recorded so the
cherry pick is auditable:

- design-studio (PLASERY): generic gradient agency page,
  nothing the shelf lacks.
- digital-agency (DGicom): generic gradient SaaS with a stock
  collage hero.
- freelancer-portfolio (DevFolio): stock portrait and floating
  skill chips read as a marketplace demo.
- italian-restaurant (Trattoria Bella): stock photography
  and script headline clichés; chefer covers restaurants
  better.
- startup-launch (IGNITE): generic launch page, gradient
  text over a stock meeting photo.
