# External templates and design systems for Canvas kits

Research date: 29 Dec 2026. Question from Andrew: our kits guide an agent with prose plus home grown demo boards as golden examples. Are there already very good open source templates or design systems on GitHub, per category, that the kits could adopt or point at instead? The Canvas engine is out of scope and untouched by this research.

Method: five parallel research passes (presentation, app UI, website, magazine and brand identity, cross cutting infrastructure). Every repo below was opened and read during the research; licences and star counts come from the repo pages. Star counts are popularity only and were never used as the quality signal. Design judgements rest on rendered galleries, live demos, screenshots and independent hands on reviews where available. Where a judgement rests on a project's own gallery rather than independent use, that is stated.

## The short answer

Andrew's hypothesis mostly holds, with one big exception.

The exception: for presentations, and for editorial styled pages, there is now a genuinely good, agent native, openly licensed template library, zarazhangrui/beautiful-html-templates with its companion skill frontend-slides. It is exactly the shape Canvas needs: finished self contained HTML, a machine readable index, an AGENTS.md operating manual, and screenshots so a template is judged by its output. It is also months old and single author, so it is a strong candidate to adopt, not yet a proven institution.

Everywhere else, the pattern repeats: the genuinely designed tier is commercial or platform locked, and open source tops out at competent. App UI's quality bar is shadcn/ui, but it is React, so it is a reference to imitate or convert, not a source to lift. Websites have a solid second tier (HyperUI, Preline, AstroWind, ScrewFast) that would lift Canvas well above wireframe level but not to Framer or Awwwards level. Brand identity has essentially nothing credible open source. Magazine covers and spreads have nothing established either; open source is good only at article typography underneath.

Two supporting finds matter as much as any template: Primer Primitives ships an agent facing design tokens guide that is the best model found for how a kit should talk to an agent (pairing rules, MUST and NEVER rules, one golden component, a guard against invented token names), and Open Props plus Radix Colors give a low cost numeric backbone (spacing, type, shadow, contrast safe colour) that kits can point at so agents stop inventing values.

## Presentation

### beautiful-html-templates (adopt first)
- Repo: zarazhangrui/beautiful-html-templates, https://github.com/zarazhangrui/beautiful-html-templates
- What it is: a library of 34 reusable HTML slide templates built explicitly for coding agents. Ships AGENTS.md (the operating manual: read index.json, match the brief, clone, adapt), index.json, templates, screenshots, scripts and a runtime.
- Licence: MIT.
- Quality evidence: the README gallery shows three rendered slides per template (cover, mid deck, later) for all 34, so the systems can be judged across layouts. Named systems are specific and editorial, for example Soft Editorial (Cormorant Garamond on warm paper), Emerald Editorial (magazine cover deck with masthead rules and a Bodoni style display serif), Cobalt Grid, Neo-Grid Bold. Judged from the gallery, not from running the templates. Popularity only: 5,259 stars. Created May 2026, 36 commits, no releases: young, single author.
- Fit: excellent. It is Canvas's own model, done externally. Lifting a layout means cloning the template folder, swapping content, keeping the CSS system. No build step.
- Adoption cost: low. The work is curation (pick the subset that suits Canvas) and mapping multi slide templates down to single frames.

### frontend-slides (the companion skill, same author)
- Repo: zarazhangrui/frontend-slides, https://github.com/zarazhangrui/frontend-slides
- What it is: an agent skill whose Bold Template Pack is the library above, loaded progressively, plus 12 curated style presets in STYLE_PRESETS.md, a fixed stage stylesheet (viewport-base.css), an HTML template and animation patterns. Its workflow includes generating three title slide previews for the user to pick from, then building.
- Licence: MIT. Popularity only: 35,265 stars.
- Fit: excellent for the guidance layer. Its rules transfer directly: zero dependencies, single HTML files with inline CSS and JS, no build tools. The fixed 16:9 stage assumption needs relaxing for Canvas frames.
- Adoption cost: low. Adopt one of this pair as the source, not both; they are the same templates.

### decklet (borrow the discipline, not the engine)
- Repo: grunion-ai/decklet, https://github.com/grunion-ai/decklet
- What it is: an agent skill plus plain Node CLI. The agent writes a JSON model; scripts validate, create and verify one self contained deck.html. Ships 115 templates and 32 layouts with enforced text roles (eight roles; rows may set weight and colour, never size) and a layout verifier with collision checks and pixel diffing against references.
- Licence: MIT. Popularity only: 8 stars, essentially unadopted; quality claims are self reported until tested.
- Fit: mixed. Output form is perfect (one self contained HTML file), but the method is the inverse of Canvas: a renderer owns the HTML. Lifting templates means unpicking them from that engine.
- Adoption cost: medium as a deck engine, high to cherry pick. The cheap borrow is the contract: enforced type roles and a validate and verify gate are the best answer found to an agent filling a template badly.

### Presenton (real product, wrong form)
- Repo: presenton/presenton, https://github.com/presenton/presenton
- What it is: a full AI presentation generator and API (Docker or desktop app), positioned against Gamma and Canva, exporting editable PPTX and PDF. Layouts are React components plus content schemas inside the app.
- Licence: Apache 2.0. Popularity only: 12,492 stars, the most substantial product in this category.
- Quality evidence: named built in templates (Momentum, Dynamic, Executive, Modern Pitch Deck and others) with previews. Credible professional corporate design; nothing suggesting editorial grade design.
- Fit: poor as a template source. Extracting one layout into a static frame means stripping a React component of its app, schema and editor, per layout.
- Adoption cost: high. Only worth it if Canvas ever wanted to run it as a separate deck service (it has an API and an MCP server).

### Slidev, reveal.js, Marp (mature runtimes, thin design)
- slidevjs/slidev, https://github.com/slidevjs/slidev (MIT; note the official themes repo flags some assets CC BY-NC-SA 4.0, check per theme). 49,982 stars, popularity only. Best official themes (seriph, apple-basic) are tasteful, but the centre of gravity is developer talks. Themes are Vue components plus a Vite build; little survives into a single HTML frame beyond CSS and layout ideas. Adoption cost medium to mine, high to adopt.
- hakimel/reveal.js, https://github.com/hakimel/reveal.js (MIT, 72,835 stars, popularity only). Its built in themes are colourways (background, text and link colours), not layout systems. Almost no design value to lift. Adoption cost low, payoff low.
- marp-team/marp-core, https://github.com/marp-team/marp-core (MIT). Ships exactly three built in themes; community themes are scattered and variable. A theme is one CSS file, so lifting is trivial and the gain is small. Adoption cost low, payoff low.

Verdict, presentation: the strongest category for switching. Adopt beautiful-html-templates as the golden example source, borrow frontend-slides workflow ideas, and borrow decklet's type role and verification discipline as kit rules. Do not expect Slidev, reveal.js or Marp to raise the ceiling.

## App UI

Headline: there is no open source equivalent of a polished, complete, shipped app screen library in static HTML. Mobile app screens are the thinnest area of all; almost everything credible is web app and dashboard shaped. The world class example set for mobile is Mobbin, a paid screenshot library with no code.

### ummydev/ui-templates (the only agent native HTML screen set)
- Repo: ummydev/ui-templates, https://github.com/ummydev/ui-templates
- What it is: complete product designs, each template being every screen of one product, with screenshots and its design system written down as a DESIGN.md. The plain HTML arm covers four phone apps (running, food ordering, budgeting, meditation, 8 screens each at 390x844) plus a SaaS dashboard and site. A second arm holds React and shadcn versions. Built explicitly to be cloned and edited by AI agents.
- Licence: MIT.
- Quality evidence: the strongest design method evidence in this category. Each template sits on a named, specified system (fonts, one accent colour, corner radii, touch targets) and its published gallery stresses internal consistency across screens, for example totals that add up on every screen. Caveat: evidence is the project's own gallery; the catalogue is six HTML templates deep. Popularity only: 1 star, created Nov 2026. Brand new and untested by anyone else; vet hard before relying on it.
- Fit: best in this survey. Each screen is already one HTML file with a shared tokens.css; an agent can inline the tokens, swap the data, and keep DESIGN.md as kit guidance. It is Canvas's kit plus golden examples model, except the examples were built as coherent products.
- Adoption cost: low. No conversion step; the cost is vetting a young repo and accepting a small catalogue.

### shadcn/ui (the quality bar, as reference)
- Repo: shadcn-ui/ui, https://github.com/shadcn-ui/ui
- What it is: the copy in component system (React, Radix, Tailwind, Lucide) plus official blocks: finished dashboard, sidebar, login and chart blocks with live previews and full source.
- Licence: MIT. Popularity only: 131,935 stars.
- Quality evidence: the live block previews are rendered product grade screens, and this aesthetic is what most modern SaaS admin UI now copies. Note the depth is partly commercial: a much larger block library sits behind the paid shadcn/ui Pro.
- Fit: indirect. Nothing is static HTML. Two realistic uses: as the visual and structural reference an agent imitates in plain HTML (highest value), or mechanical conversion per screen (strip JSX, keep Tailwind classes and theme variables, replace interactive components with static states, replace charts with hand drawn SVG). Interactive fidelity does not survive conversion.
- Adoption cost: medium as a reference, high as a literal source.

### satnaing/shadcn-admin (shadcn composed into screens)
- Repo: satnaing/shadcn-admin, https://github.com/satnaing/shadcn-admin
- What it is: a complete admin dashboard UI built on shadcn/ui, 10 plus pages (dashboard, tasks, users, chats, settings, help), candidly described by its author as a UI reference collection rather than a starter.
- Licence: MIT. Popularity only: 17,484 stars.
- Quality evidence: coherent production looking screens showing how the primitives compose with real density.
- Fit: reference only. An agent can copy a page's composition and rebuild it as a static frame; direct lifting is not possible from a Vite and React app.
- Adoption cost: medium. Value is as a screen composition golden example, ideally after a one off pass pre-renders or hand converts the most useful pages.

### Preline UI, free tier (plain HTML blocks)
- Repo: htmlstreamofficial/preline, https://github.com/htmlstreamofficial/preline
- What it is: a large Tailwind component library written HTML first, with application UI blocks (dashboard shells, sidebars, KPI and chart cards, tables, forms, billing, auth) and agent skills already packaged.
- Licence: dual, MIT and the Preline UI Fair Use License (GitHub flags it Other, NOASSERTION). Read the Fair Use text before redistributing components inside a kit. The designed depth (740 premium blocks, 21 templates) is Preline Pro, paid.
- Quality evidence: competent, enterprise grade admin UI; clean but generic. It raises a frame from wireframe to credible product UI, not to distinctive.
- Fit: good mechanically. Static parts paste into a frame if Tailwind CSS is supplied or inlined; interactive pieces need its JS plugin or must be frozen in one state.
- Adoption cost: low to medium, with the licence check.

### HyperUI (component level correctness)
- Repo: markmead/hyperui, https://github.com/markmead/hyperui
- What it is: a copy paste collection of Tailwind components, no package to install, with an Application UI category (shells, menus, stats, tables, tabs, inputs, empty states). Agent oriented: every page has a Markdown version, there is an MCP server and an installable agent skill.
- Licence: MIT. Popularity only: 12,299 stars.
- Quality evidence: tidy, accessible, responsive components with variants. Honest mid tier: these are parts, not composed screens.
- Fit: excellent mechanically, partial in scope. Components drop into a frame with no conversion; Canvas still needs screen level examples or layout guidance on top.
- Adoption cost: low.

### blocks.so registry
- Repo: ephraimduncan/blocks, https://github.com/ephraimduncan/blocks (MIT, 1,872 stars popularity only). An open registry of shadcn based blocks with live previews. Same React constraint as shadcn itself; small catalogue. Adoption cost medium. Representative of a crowded field of near identical shadcn registries, several of which were excluded from this research as unverifiable template spam (weeks old, inflated counts, finished pages behind a Pro tier).

Set aside: themesberg/flowbite (MIT) is very liftable mechanically but a step below in finish, with its designed blocks behind Flowbite Pro. The real mobile bar remains Mobbin (paid, screenshots only), Tailwind Plus application kits (paid), and Figma first kits such as Untitled UI (deliverable is Figma or React, not static HTML).

Verdict, app: partial gain. Adopt ummydev/ui-templates after vetting as the fillable example source, anchor web app screens on shadcn/ui blocks and shadcn-admin as references, and point the kit at HyperUI for component correctness. Accept that world class mobile screens still come from commercial references like Mobbin.

## Website

Headline: the top tier is not open source. Tailwind Plus (the former Tailwind UI, with site templates like Salient and Radiant) was commercial and closed to new customers in September 2026 when Tailwind Labs joined Shopify. Framer and Squarespace templates are platform locked with no portable HTML and no meaningful GitHub presence. Webflow cloneables are CC0 but clone only into a Webflow workspace, with no HTML export on free plans. Awwwards level sites appear on GitHub only as one off, usually unlicensed learning clones. What open source offers is a solid second tier: professional SaaS and marketing design, a large step up from home grown demos, not award level.

### HyperUI (best mechanical fit)
- Repo: markmead/hyperui, https://github.com/markmead/hyperui (also listed under App UI; here for its marketing sections: heroes, announcements, CTAs, pricing, testimonials, footers, plus a few full page templates).
- Licence: MIT.
- Quality evidence: an independent hands on review (Tailkits, Dec 2026) counted 321 designs with light and dark examples, verified every class compiles under Tailwind 4.3.5, and found no WCAG 2.1 AA violations in any example. Competent, disciplined, commercial grade section design, not flashy.
- Fit: highest in this category. Plain HTML plus Tailwind classes at exactly section granularity, with an agent skill, an MCP server and Markdown versions of every page.
- Adoption cost: low. One decision: frames must either load Tailwind via CDN (breaking strict self containment) or have the used utilities compiled into an inline style block per frame. That translation step is the whole job, and it is shared with the app kit.

### Preline UI (largest free block library)
- Repo: htmlstreamofficial/preline, https://github.com/htmlstreamofficial/preline
- Licence: dual MIT and Preline UI Fair Use License (see App UI entry). Using sections inside frames is fine; republishing its blocks as a competing kit would not be. Preline Pro (740 plus blocks, 21 templates) is paid.
- Quality evidence: polished, corporate modern, very consistent, the closest free analogue to the Tailwind UI house style. Independent review found rough edges and noted the free full templates open to an empty frame, so judge it by its blocks and docs previews, not its templates.
- Fit: high for sections, medium for interactions (its JS plugins need including or reimplementing in a few lines of vanilla JS).
- Adoption cost: low to medium. It also ships agent skills.

### AstroWind (best whole site golden example)
- Repo: arthelokyo/astrowind, https://github.com/arthelokyo/astrowind
- What it is: a complete Astro plus Tailwind marketing template, 30 plus typed section widgets and six composed landing pages, with a full live demo containing real copy.
- Licence: MIT. Popularity only: 6,227 stars and 1,721 forks; the forks matter, people build on it.
- Quality evidence: the most complete and coherent free marketing demo checked; independent roundups that opened every demo rank it the best free Astro theme for business use. Honest ceiling: tasteful professional SaaS design, not editorial or award style layout.
- Fit: medium. Widgets are Astro components; a one off harvest must render or translate the chosen sections into static HTML exemplars. The repo ships AGENTS.md and a skills file cataloguing every widget, so an agent can navigate it reliably.
- Adoption cost: medium, one off extraction of perhaps 10 to 15 sections; no licence friction.

### ScrewFast (second golden site, product led)
- Repo: mearashadowfax/ScrewFast, https://github.com/mearashadowfax/ScrewFast
- What it is: an Astro plus Tailwind plus Preline template for a fictional hardware company: landing page, product catalogue, blog and docs in one system, with a live demo using real product imagery. Ships an AI_GUIDE.md for coding assistants.
- Licence: MIT. Popularity only: 1,462 stars.
- Quality evidence: arguably a notch above AstroWind for product marketing: stronger imagery treatment and a distinctive palette that shows how a template holds a brand. Roundups place it alongside AstroWind as the other credible free Astro marketing theme.
- Fit and cost: medium, same one off harvest as AstroWind, cheaper if Preline is already adopted. Its value is being a visually different second golden site (bold and product led against AstroWind's soft SaaS), which stops the kit collapsing to one look.

### Cruip Open (benchmark only)
- Repo: Cruip/open-react-template, https://github.com/Cruip/open-react-template
- What it is: a free React and Next.js landing template from a two person studio whose business is high quality landing templates.
- Licence: GPL with added Cruip terms, quoted from the README: use it for personal and commercial projects, but do not republish, redistribute or resell the template. GitHub shows no licence file. Practical meaning: fine to build with, not clean to redistribute its sections inside a Canvas kit.
- Quality evidence: independent roundups call Cruip's the best designed free landing templates; its typography and restraint are visibly a cut above. Note the live demo is badged Open PRO, the paid version; the free repo is a subset.
- Fit: low to medium technically, poor legally. Use as an internal visual benchmark, not as copyable stock.
- Adoption cost: medium.

### OpenLandingPage (agent native experiment, unproven)
- Repo: Famanias/openlanding.page, https://github.com/Famanias/openlanding.page
- What it is: a gallery of 155 complete landing templates, each with a live demo, Next.js or standalone HTML source, an AI rebuild prompt per template, a machine readable index (llms.txt), an MCP server and an agent skill. Subjects are deliberately varied.
- Licence: MIT for the built in templates and their standalone HTML downloads; community listings of external sites are excluded.
- Quality evidence: unproven, flagged plainly. The format is conceptually the best in this category (standalone HTML plus a rebuild prompt is precisely Canvas's guidance plus golden example model), but the project is very new (created Oct 2026, 24 stars popularity only) and a volume first gallery usually means variable quality. It needs a human visual pass over 8 to 10 live demos before any reliance.
- Adoption cost: low if the quality check passes, wasted if it does not. Spend the first hour eyeballing demos.

Control case: PaulleDemon/awesome-landing-pages (MIT), about 20 complete landing templates as plain index.html plus CSS and JS. Perfect mechanical fit, generic design. Adopting it would reproduce the home grown example problem with someone else's home grown examples. It proves mechanical fit is not the bottleneck. Also checked: surjithctly/astroship, clean and popular, but GPL and its advanced homepage design is reserved for its paid Pro version; the free tier is deliberately plainer, the recurring pattern of this whole survey.

Verdict, website: real but capped gain. Adopt HyperUI and Preline as the section vocabulary, harvest AstroWind and ScrewFast once as the two whole page golden sites, keep Cruip as a benchmark only, and grade OpenLandingPage by eye before trusting it. Expect professional marketing site level, not Framer template or Awwwards level.

## Magazine and editorial

Headline: there is no established, high quality, open source magazine template system. Open source is genuinely good at one layer only, article body typography. For covers, spreads, contents pages and magazine furniture, the bar remains real published magazines and editorial sites.

### beautiful-html-templates, editorial subset (the only fillable editorial HTML)
- Repo: zarazhangrui/beautiful-html-templates, https://github.com/zarazhangrui/beautiful-html-templates (see Presentation entry for the full record).
- The editorial relevant subset is substantial: Soft Editorial, Editorial Forest, Emerald Editorial, Editorial Tri-Tone, Broadside, Neo-Grid Bold, Retro Zine, Vellum, Cartesian. Each template's design.md is unusually specific (exact palette, a named type scale, spacing tokens, component rules), which is what makes a template fillable by a weaker model.
- Licence: MIT. Adoption cost: low.
- Caveat: these are slide decks in editorial dress, not magazine pages. No long article flow, no cover lines page, no contents page logic.

### Tufte CSS (article typography)
- Repo: edwardtufte/tufte-css, https://github.com/daveliepmann/tufte-css (the URL resolves to the edwardtufte repo)
- What it is: one CSS file plus the ET Book fonts styling semantic HTML articles in Edward Tufte's handout style: sidenotes, margin notes, figures integrated with text, epigraphs. Stable since 2014 and essentially feature complete.
- Licence: MIT. Popularity only: 6,623 stars.
- Quality evidence: its live demo is itself the proof, a beautifully set long article derived from Tufte's published books. Deliberately narrow: one column, no cover, no grid breaking layouts.
- Fit: an agent can inline its rules into a reading frame. Useless for covers and spreads.
- Adoption cost: low, for article frames only.

### Gutenberg (typographic method, as kit prose)
- Repo: matejlatin/Gutenberg, https://github.com/matejlatin/Gutenberg
- What it is: a web typography starter kit (2015): base size, line height and measure, a baseline grid and vertical rhythm derived from them, headings on a modular scale.
- Licence: the README states Creative Commons 3.0; GitHub detects Other (NOASSERTION) with a license.txt in the root. Treat the exact variant as unverified and check license.txt before commercial reuse.
- Quality evidence: the method is sound published typographic practice; the artefact is a 2016 era starter, last release 2016, one column basics only.
- Fit: useful as prose guidance inside a kit, not as a template to fill.
- Adoption cost: medium; extract the values and rules into kit text rather than adopting its Sass and Grunt toolchain.

### Tailwind CSS Typography (the mainstream ceiling)
- Repo: tailwindlabs/tailwindcss-typography, https://github.com/tailwindlabs/tailwindcss-typography (MIT, 6,503 stars popularity only). One prose class giving hand tuned defaults for article HTML. Competent default prose, not editorial design; included to mark where the mainstream stops. Adoption cost medium (paste pre generated CSS into frames).

Considered and rejected: guardian/source is a real production editorial design system but the repo is archived, it is React based, and the Guardian's headline fonts are proprietary. Ghost themes tagged magazine are blog themes, not editorial systems.

Verdict, magazine: keep the visual references pointed at real magazines. Use the beautiful-html-templates editorial subset as fillable starting frames where they fit, and Tufte plus Gutenberg as the typographic discipline layer underneath.

## Brand identity

Headline: this category is close to empty, and the honest answer is that there is no good open source brand identity presentation template system. Searching surfaced a flood of brand book skills and generators created in late 2026 with no rendered track record; none is cited here as a quality source.

### HackerNoon brand kit template (steal the page inventory, not the stack)
- Repo: hackernoon/brand-kit-template, https://github.com/hackernoon/brand-kit-template
- What it is: a config driven brand guidelines website (edit brand.config.js, get a Next.js site): bento home board, logo playground with SVG export, colour palettes expanded to ten shades, type specimens, image treatments, social profiles, a downloadable kit ZIP. Built by HackerNoon for its own brand, then open sourced.
- Licence: code MIT; the typeface Inter is SIL Open Font License; placeholder content free to use, per the README.
- Quality evidence: a live demo exists and the structure is a sensible, complete contents list for a brand kit. Limits are plain: 8 stars and 4 commits (popularity only), created Nov 2026, one typeface, and the logo system is a gimmick (the mark is drawn from a built in 5x5 pixel alphabet; real logos mean replacing components). Untested by real brand work outside HackerNoon.
- Fit: do not adopt the stack. Do steal the page inventory (home board, logo playground and colourways, palette shades, type specimen, image treatment, downloads), which translates directly into a sequence of static brand frames using the subject brand's real logo and typefaces.
- Adoption cost: medium as a layout reference, low if only the section list is taken.

### PortableStudio (a contents checklist in the wrong medium)
- Repo: vicenet/PortableStudio, https://github.com/vicenet/PortableStudio
- What it is: a free Illustrator and Photoshop plugin that fills tagged templates. Its included Essential Brand Guidelines template produces a 43 page brand book (overview, mission and values, tone of voice, logo construction grid, clearspace, minimum size, misuse, colour with HEX, RGB and CMYK plus tints, typography, pattern, stationery, photography, applications), plus a separate 12 page logo presentation template.
- Licence: code GPL-3.0; the starter templates and sample brand are CC0, per the README, so the templates can be used in commercial work without attribution.
- Quality evidence: rendered sample pages in the README (a coffee brand) are clean, conventional, competent agency style work, not distinctive or award level. Brand new and tiny (created Oct 2026, 18 stars popularity only).
- Fit: poor as code (nothing is HTML), useful as a checklist. What transfers is the 43 page and 12 page contents order, a ready made frame list for a brand board, including the construction, clearspace, minimum size and misuse frames that home grown demos usually skip.
- Adoption cost: high for the tool itself, low for mining its contents list into kit prose.

Verdict, brand identity: confirmed empty. Take the page inventories from the two projects above as the kit's contents checklist, and take the visual standard from real published agency brand books and guideline sites. No repo found changes that.

## Cross cutting: tokens, agent packs, collections

### Open Props (numeric backbone, primitives)
- Repo: argyleink/open-props, https://github.com/argyleink/open-props
- What it is: a ready made primitive token set as CSS custom properties: colours, gradients, shadows, aspect ratios, typography, easings, animations, sizes, borders, z-indexes, media queries. No classes, no components. By Adam Argyle (Google Chrome CSS team). Also publishes JSON token files.
- Licence: MIT.
- Quality evidence: maturity and naming discipline (500 plus properties, category plus step naming, zero specificity by design). Caveat: maintained essentially by one person; GitHub releases lag the npm package.
- Fit: the closest thing to a drop in backbone for self contained HTML. A kit says use only these scales; a frame inlines the subset it uses (the full bundle is about 5 KB gzipped). Add a thin semantic layer on top so frames do not hard depend on primitive names.
- Adoption cost: low. Plain CSS variables, no build step.

### Radix Colors (contrast safe colour rules)
- Repo: radix-ui/colors, https://github.com/radix-ui/colors
- What it is: about 30 colour scales of 12 steps each, where every step has an assigned job: steps 1 to 2 backgrounds, 3 to 5 component fills, 6 to 8 borders and focus, 9 to 10 solid fills, 11 to 12 text. Ships as CSS per scale, with light, dark, alpha and P3 variants. It is the colour layer under the Radix and shadcn ecosystem, maintained by WorkOS.
- Licence: MIT.
- Quality evidence: the step to role contract itself. Steps 11 and 12 are calibrated for APCA contrast against a step 2 background, so an agent picking colours by step number cannot easily produce unreadable text.
- Fit: colour only, so pair with Open Props or Primer for spacing and type. Its real value is the rule a kit can state in one paragraph: backgrounds from steps 1 to 2, text only from steps 11 to 12 of the same scale.
- Adoption cost: low.

### Primer Primitives (the guidance format to copy)
- Repo: primer/primitives, https://github.com/primer/primitives, with its agent guide at https://github.com/primer/primitives/blob/main/DESIGN_TOKENS_GUIDE.md
- What it is: the token foundation of Primer, GitHub's production design system: primitives plus semantic tokens (background, foreground, control, stack, text), compiled with Style Dictionary, shipped as CSS variables with light, dark, high contrast and colourblind themes. The repo root also carries an AGENTS.md.
- Licence: MIT. Popularity only: 429 stars, which badly understates its maturity (created 2018, 2,148 commits, 148 releases, token name linting and an accessibility contrast check in CI).
- Quality evidence: the guide itself. It is written as an instruction file for agents: a core rule (never use raw values, only semantic tokens), a colour pairing matrix with WCAG AA ratios, RFC 2119 MUST, SHOULD and NEVER rules for typography, spacing and motion, one golden example button with all five interactive states, and a hallucination guard (any invented token name must be suffixed with a check-token comment).
- Fit: two uses. As a token set, its semantic naming is exactly the layer a kit wants, though the full vocabulary is GitHub product flavoured and probably too large to adopt whole. More valuable: copy the guide pattern wholesale, one machine checkable rules file per kit with pairing matrices, MUST and NEVER rules, one golden component and a hallucination guard.
- Adoption cost: medium to adopt the tokens, low to adopt the guide pattern.

### Style Dictionary (the compiler, only if needed)
- Repo: style-dictionary/style-dictionary, https://github.com/style-dictionary/style-dictionary (Apache 2.0). The de facto standard token compiler (Amazon origin, since 2016); reads the W3C DTCG token format and exports CSS variables and other targets. Primer and Open Props both build on it. Fit: a kit could hold one canonical tokens file per theme and generate the CSS block inlined into frames, so prose and CSS never drift. Adoption cost: medium. It adds a Node build step to a project that has none for frames; worth it only if tokens change often. Otherwise adopt the DTCG file format and skip the tool.

### anthropics/skills (packaging standard, not a quality bar)
- Repo: anthropics/skills, https://github.com/anthropics/skills
- What it is: Anthropic's official Agent Skills repo and the format's reference implementation. Design relevant skills include frontend-design, canvas-design, theme-factory (ten preset colour and font themes with a confirmation step), brand-guidelines and web-artifacts-builder.
- Licence: no root licence in the repo metadata; the README says many skills are Apache 2.0 and skills carry per skill licence files (the design skills named are Apache 2.0 per secondary sources; pptx is proprietary). Check the individual folder before reusing.
- Quality evidence, sceptically: the README itself says the skills are provided for demonstration and educational purposes. Substance varies: theme-factory and canvas-design have real assets and process, but frontend-design, the most cited, is a single short prose file with no spacing or type numbers, no templates and no verification. Good taste guidance, not a design system.
- Fit: use as the packaging standard (kit structure, progressive disclosure, bundled assets beside the guidance file) so kits stay portable across agents. Do not expect it to lift output quality; it contains almost no golden example HTML.
- Adoption cost: low.

### awesome-design-systems (sourcing index)
- Repo: alexpate/awesome-design-systems, https://github.com/alexpate/awesome-design-systems (the list itself is Unlicense; each linked system carries its own licence). About 250 real design systems (Spectrum, Primer, GOV.UK, Carbon, Material, Polaris, USWDS and more), each tagged for coded components, voice and tone guidance, designer kit and publicly viewable source. Maintained since 2017. Fit: a shortlisting tool, used to pick two or three production systems per kit category and then go to those systems' own repos for tokens and patterns. Adoption cost: low (a reading exercise; the real cost is evaluating the linked systems).
- Also noted for discovery: ToseaAI/awesome-html-slide-skills, https://github.com/ToseaAI/awesome-html-slide-skills, catalogues 33 plus HTML slide skills and template libraries. Its licence is not cleanly stated (a CC BY 4.0 badge in the README against GitHub's Other, NOASSERTION) and its ordering is by star count alone, so use it for discovery and verify substance repo by repo.

## Categories with nothing to switch to

Physical product, space, mixed and ideas kits were not given dedicated passes in this survey, and nothing credible surfaced for them in the cross cutting pass either. There is no open source template system for product boards, interiors boards or thinking boards of the kind these kits cover. They stay as they are: prose guidance plus published references. The token backbone and the Primer guide pattern would still lift them, because those are category independent.

## Overall judgement

Does Andrew's hypothesis hold? Yes, in four of the five areas surveyed, and the exception proves the rule in an interesting way.

- Presentation: hypothesis overturned, happily. An external, agent native, MIT licensed golden example library exists and fits Canvas's form exactly. This is the category that gains most, and the gain is available now, at low cost. The risk is youth: one author, months old. Mitigation is curation: adopt a chosen subset into the kit rather than depending on the live repo.
- App: hypothesis holds for depth, with a partial exception. One small agent native HTML template set exists and validates Canvas's kit shape with externally authored examples, but it is tiny and unproven. The durable quality anchor (shadcn) is a reference, not a source, and world class mobile screens remain a paid screenshot library.
- Website: hypothesis holds at the top, softens in the middle. Nothing open reaches the Framer or Awwwards tier, but the open second tier is real, openly licensed and agent packaged, and would lift Canvas websites from basic to convincing professional. That is a worthwhile switch, with expectations set honestly.
- Magazine: hypothesis holds for everything except article typography, where open source is genuinely good. The editorial subset of the presentation library is a useful stopgap, not a magazine system.
- Brand identity: hypothesis holds completely. There is nothing to adopt; there are only two contents checklists worth mining.

The deeper point the research keeps returning to: in every ecosystem surveyed, the free tier is primitives and the composed, finished work is the paid tier (shadcn Pro, Preline Pro, Flowbite Pro, Tailwind Plus, Mobbin). The one structural exception is the new agent native libraries, where the finished templates are the product and the agent is the customer. That is why the presentation find matters beyond presentations: it is the first visible instance of the model Canvas already uses, built externally, with the examples as the point. The kits' best general upgrades are therefore not templates at all but the two discipline layers: a token backbone (Open Props plus the Radix colour contract) and the Primer style agent guide format, with its pairing rules and hallucination guard, applied to every kit including the ones with no templates to adopt.

## Recommended adoption order (for decision, not yet actioned)

1. Presentation kit: adopt a curated subset of beautiful-html-templates as the golden examples; borrow frontend-slides preview and pick workflow; add decklet style type roles and a verify step to the kit rules.
2. All kits: adopt Open Props scales plus the Radix 12 step colour contract as the numeric backbone, and restructure kit guidance on the Primer DESIGN_TOKENS_GUIDE pattern.
3. App kit: vet ummydev/ui-templates by building one board from it; anchor web app screens on shadcn/ui blocks and shadcn-admin as references; point at HyperUI for components.
4. Website kit: adopt HyperUI and Preline as the section vocabulary (solving the Tailwind to inline CSS translation once); harvest AstroWind and ScrewFast into static exemplars; grade OpenLandingPage demos by eye.
5. Magazine kit: add the editorial subset of beautiful-html-templates as fillable starting frames; add Tufte and Gutenberg rules as the typography layer; keep references pointed at real magazines.
6. Brand identity kit: add the HackerNoon and PortableStudio page inventories as the contents checklist; keep the visual bar at published agency brand books.
