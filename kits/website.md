# Kit: a website

Use for a marketing site, a landing page, or a small product site:
any site whose job is to make a visitor do one thing. For an app
with screens, use the app kit. A website is a scroll narrative, not
a set of tasks.

## Lock the content model first

- The one primary action the site exists to drive (sign up, book,
  buy, enquire), and the exact words on its button. The same action
  and the same words everywhere on the site.
- The visitor in one sentence, and the outcome the headline promises
  them, in their words, not the category's words.
- The offer: what it is, what it costs or how pricing works, and the
  proof that is actually true today. Nothing invented: no logos,
  quotes, figures or results the business does not have. Where
  sample content stands in for the real thing, label it as sample.
- The page list: every page, its address, the one question it
  answers and the one job it does.

## Sections and frames, in order

Board order is scroll order for the main page. A person reads the
board the way a visitor scrolls.

1. **The site as a system**
   - Pitch card, markdown, `card`. What the site is, who it serves,
     the one action it drives, and the test it has to pass.
   - Sitemap, HTML, `wide`. The page tree with addresses: home,
     product pages, pricing, about, proof, contact. Main menu of
     five to seven items, the primary action as the header button,
     secondary and legal links in the footer. Every page labelled
     with its one job.
2. **The main page, in scroll order**
   - Hero, desktop, HTML, `desktop`. The first screenful, with the
     fold line drawn on the frame at the height of a typical laptop
     viewport (about 700 px), not at the foot of the frame, and
     labelled as the fold. Above the fold: the headline
     stating the outcome in plain words (under about twelve words),
     one subheading line giving the mechanism or the audience, the
     primary button, one true risk reducer under it (free trial
     length, no card, cancel any time), and a real view of the
     product or the thing itself, not an abstract graphic. The next
     section must peek into view at the foot, so the page does not
     look finished at the fold.
   - Hero, phone, HTML, `phone`. The same hero, same headline, same
     action, same facts, stacked for a phone, with its own fold
     line. If the phone version needs different words, the words
     were wrong.
   - Proof strip, HTML, `wide`. Logos, numbers or one short quote,
     only what is true. One line high, quiet, directly under the
     hero where it borrows the hero's attention.
   - Problem and solution, HTML, `wide`. The problem in the
     visitor's words first, then the product as the answer. Two
     blocks, clearly one argument.
   - Features as benefits, HTML, `wide`. Three to six blocks, each
     built benefit first, feature as the evidence, proof attached
     where it exists. A benefit with no proof is softened or
     dropped, never decorated.
   - How it works, HTML, `wide`. Three or four steps, numbered, each
     a line and a small view. Ends where the visitor has the thing
     working, not where the form is submitted.
   - Pricing, HTML, `desktop`. Three or four plans, lowest to
     highest by the price shown, exactly one marked as the pick.
     Price large, with its unit and billing period directly under
     it. Monthly and yearly switch directly above the cards, with
     the saving named. For a service with no billing cycle, the
     switch becomes the honest equivalent (term or prepayment, with
     the saving named), and the open questions card says if its
     demand is untested. Four to six differing points per card, a
     full comparison table below, and the primary action on every
     card.
   - Questions, HTML, `wide`. Five to seven questions that come from
     real objections: cancelling, refunds, what happens when a
     trial ends, limits, tax, data, switching from a competitor.
     Two or three plain sentences each. No marketing inside answers.
   - Final call to action and footer, HTML, `wide`. The headline
     restates the outcome, the button repeats the same words, one
     risk reducer. Footer with the secondary and legal links the
     sitemap promised.
3. **The other pages**
   - One product page, HTML, `desktop`. It sells one offer, in the
     same order as the main page but deeper: problem, how this one
     solves it, evidence, price or the route to pricing.
   - About or proof page, HTML, `wide`. The page that earns trust:
     the people, the story with dates, results with sources. One
     page, chosen for the doubt the visitor most likely has.
4. **States and forms**
   - States frame, HTML, `wide`. The site under stress, shown side
     by side and labelled: menu open on phone, one question open,
     the pricing switch in its other position.
   - The form, HTML, `wide`. The primary action's form three ways:
     as first seen (required fields marked, expected format stated),
     with an error shown beside the field it belongs to, in plain
     words, with the visitor's input kept, and the success state
     saying what happens next and when.
5. **Decisions**
   - Open questions card, markdown, `card`. What is undecided,
     labelled as undecided: missing proof, unwritten pages, numbers
     nobody has confirmed. A board that hides its gaps will be
     believed for the wrong reasons.

## Design tokens and the component vocabulary

The v0 lesson, applied to pages: v0's sites look coherent because
the generator assembles a real component library (shadcn/ui on
Radix) on a strict utility scale (Tailwind), instead of inventing
CSS section by section. The board version: fix the tokens, build
each page from the named parts below at their specs, and let the
demo board (Tidy Home) be the golden example of each part.

The standard these parts are specced against is the top of the
field, named so the agent can look at the real thing: Lovable's
generated sites (the same component discipline as v0, aimed at
whole pages), Squarespace's current template set (genuinely high
editorial design, and the closest cousin to a local services site
done well), Framer and Webflow showcase work, award level
marketing sites of the Awwwards kind, and best in class product
marketing pages of the Stripe and Linear kind. What to take from
them, concretely: headline type set tighter and larger than feels
safe (display at -0.03em, sizes past 50 px on desktop heroes),
photography treated as the page's main material rather than
decoration, sections separated by tone and space rather than
boxes, one accent colour spent carefully, and motion implied by
stillness and confidence rather than by effects. Canva's website
templates are not a reference here: a basic tool for basic things
sets a floor for tidiness, not a target.

Tokens (desktop frame; the phone frame keeps the same type scale
and halves the margins):

- **Spacing.** An 8 point base. Page container 1200 wide with 36
  margins. Section padding 96 top and bottom on desktop, 56 on
  phone. Gaps of 16, 24, 32, 48 between elements by kinship.
- **Type.** Headline 46 at 800, line height 1.08, letter spacing
  -0.02em. Section headline 30 at 800. Body 17 at 400, line height
  1.55. Subhead 19 muted. Small 13.5. Label 12 uppercase, letter
  spacing 0.06em.
- **Radius and shadow.** Cards radius 16 to 20 with the craft
  standard's resting shadow; buttons radius 12 to 16; the primary
  button carries a soft shadow in its own colour family, the only
  coloured shadow on the page.

The parts, in page order:

- **Nav.** 72 tall, surface with a bottom hairline. Wordmark left
  at 21 at 800, four or five links at 14.5 muted, the primary
  button right at its small size. Nothing else goes in the nav.
- **Hero.** The Finish section's archetype: photograph, claim,
  one action, risk reducers under the button in small type.
- **Logo or proof strip.** One line, quiet: named customers or
  checkable facts in muted type at one size, separated by dots or
  hairlines. Only what is true (the kit's honesty rules govern);
  an invented logo row is worse than none.
- **Feature row.** Three or four across: Lucide icon at 24 in the
  accent, headline 16.5 at 700, two lines of body at 15. On white
  cards or directly on the ground, one style per page.
- **Product or service block.** Photograph at 4:3 or 16:10 with
  radius 16, name, what it involves in two lines, price or "from"
  price, one text link or secondary button.
- **Pricing.** The tiers as cards in a row, the marked tier
  raised (accent border or ground tint, badge in the label
  style), each tier: name, price at 30 at 800, period, four to
  six included lines with small check icons, its button (primary
  only on the marked tier). The switch (monthly and yearly, or
  the honest service equivalent) sits above the row, centred.
- **Testimonial.** A photograph of the person (or their place),
  the quote at 19 to 22 in the display weight, name and place in
  small type. One specific claim per quote; a row of three short
  ones or one long one, never a carousel.
- **FAQ.** Five to seven real questions as hairline rows, question
  at 16.5 at 600, answer at 15.5 muted under it where the board
  shows it open. Questions a buyer actually asks, in their words.
- **Final call to action and footer.** A closing band in the ink
  or accent ground: the claim restated shorter, the primary
  button in white or the contrasting fill, one risk reducer line.
  Footer under it: columns of links at 14 muted, the legal line
  at 12.5, nothing shouting.

## Quality notes

- The swap test: swap a competitor's name into the headline. If it
  still reads true, the headline describes the category, not this
  product. Rewrite it until it breaks.
- One primary action, one button label, repeated in the header,
  hero, after features, after pricing and at the end. Secondary
  actions look visibly secondary. The primary button's colour or
  fill is used for nothing else in the same view.
- Design for scanning. Front load headings and lines with the words
  that carry the meaning. One headline level per view, roughly two
  to three times body size. Body text at least 16 px, tap targets
  about 44 px square on the phone frames, nothing that needs a
  hover to work.
- Desktop and phone frames carry the same content in the same
  reading order. Columns stack, pricing cards stack with the switch
  on top and the marked plan early, tables become stacked cards or
  a bounded sideways scroll.
- Annotate beside the frames in captions: each section's one job,
  where its button goes, and what happens then. A new viewer should
  be able to find a price and start the primary action using only
  the board.

## Finish

The craft standard is `kits/craft.md`; read it before drawing
pages. The three finish moves that matter most in this category:

- **The hero is a photograph.** The hero archetype: a real
  photograph of the thing being sold (the cleaned room, the
  finished kitchen, the person doing the work), full width on
  desktop and phone, with the claim set over a scrim or beside it
  in the named typeface at display weight. A hero whose image is
  drawn shapes captioned as a photograph is the clearest
  wireframe tell on any board; it fails the finish checklist on
  sight.
- **The page feels like a product, not a template.** Embedded
  typefaces with weight contrast, buttons with depth (a solid
  fill, a shadow, a pressed state implied), cards and pricing
  tiers separated by tone and shadow rather than outlines alone,
  and spacing on one rhythm from the header to the footer.
- **Trust is shown, not asserted.** Photographs of the people or
  the work, specific numbers, and named places do the persuading.
  A strip of invented logos or five star clip art does the
  opposite, and the kit's honesty rules already forbid the claims
  such furniture usually makes.

## Resources and guidance

Defaults, not rules. A marketing site's job is clarity at speed;
every resource choice is judged by whether it helps a stranger
understand and act.

- **Images.** Unsplash for the hero, Pexels for people, Kaboompics
  for lifestyle and interiors. The hero shows the product or the
  outcome, real and specific. Generic stock (a smiling team around
  a laptop, for a product with no team in it) fails the swap test
  as surely as a generic headline does. Save files into `frames/`
  and credit where the licence asks.
- **Icons.** Lucide as the default set, Tabler as the overflow when
  Lucide lacks the mark. One set per page view, inline SVG, always
  paired with words on anything a visitor must act on.
- **Type.** Inter for body text, because it never becomes the
  story; Space Grotesk where the hero headline needs a voice of
  its own. Two families at most, and the pairing is fixed on the
  pitch card before sections are built.
- **Colour.** Build the system on Radix Colors so contrast holds
  as the palette grows; explore directions in Coolors; verify text
  and button contrast in Adobe Color before the board is finished.
  The primary action's colour is decided here, once, and used for
  nothing else.
- **Video.** A hero video is usually decoration wearing a budget:
  it slows the first screenful and says less than a sharp headline
  and a real product view. Use motion only where the product is
  the motion (a tool being used, a place being walked through),
  sourced from Pexels Video or Coverr, and always with a still
  that carries the same message when the video does not play.
- **Layout references.** The GOV.UK Design System for plain
  language, forms and error handling; Nielsen Norman Group's
  published research for reading patterns and the fold. Both free,
  both based on watching real visitors rather than taste.

## The library slice

The visual source for website boards now lives in
`library/website/`: six sections (hero, proof strip, pricing,
testimonial, FAQ, footer) converted from HyperUI (MIT) to self
contained frames, with `library/website/INDEX.md` naming which
section takes which job and recording the two whole page
golden references (AstroWind and ScrewFast) whose rhythm a
composed page follows. Build a page from the sections where
they fit, fully re-skinned to the board's own content model;
go freehand only when no section fits, and say so in the
board's notes. Everything above in this kit still governs what
a board contains; the library governs what its sections look
like.

## The Solo family, for one page sites

The library also holds **Solo** (`library/website/solo/`),
eight original templates for one page sites in the spirit of
Carrd: hero, about, services, gallery, pricing, testimonial,
contact, footer, already composed as one calm page. Use Solo
when the subject is one person or one small offer and the
whole site is a single scrolling page: the sections in this
kit's page list collapse into Solo's eight, and the content
model above (one action, one button wording, only true proof)
applies unchanged. Use the HyperUI sections when the site has
several pages, a product with plans and objections, a sitemap:
a composed marketing site. If a Solo subject grows a second
page, it has stopped being a Solo subject; say so on the board
and compose from the sections instead.

## Library stock, added 29 Dec 2026

The website library now also holds four whole page families
beside the HyperUI sections and Solo: all 44 HTML5 UP
templates (CC BY 3.0), 23 Start Bootstrap page themes (MIT),
the six OpenLandingPage featured templates (MIT), and eight
uiuxlabz one pagers (MIT), each indexed with its rules in
`library/website/INDEX.md`. The library is a floor, not a
ceiling: before assembling, judge your freehand sketch
against the best matching template on fit, density and
finish, use whichever genuinely wins, and if yours wins mark
the frame custom and note in one line what it beat and why.
