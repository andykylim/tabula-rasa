# Shared token backbone

The numeric layer for the whole library, in the format of
GitHub Primer's agent facing design tokens guide: pairing rules,
MUST and NEVER rules, one golden example, and a guard against
invented values.

Sources, both MIT: the scales are adapted from
[Open Props](https://github.com/argyleink/open-props) and the
colour contract from [Radix Colors](https://github.com/radix-ui/colors).
The guide format is copied from
[Primer Primitives](https://github.com/primer/primitives/blob/main/DESIGN_TOKENS_GUIDE.md).
Full values live in `tokens.css` next to this file.

## The judgement protocol: a floor, not a ceiling

The library is a floor, not a ceiling. Before assembling,
judge: sketch what you would build freehand for this content,
compare it with the best matching template on fit to the
content's shape, the density it can carry, and finish quality.
Use whichever genuinely wins. If yours wins, build it, mark
the frame custom, and note in one line what it beat and why.
If you cannot say concretely why yours is better, use the
template. Beating the library is a success to record, not an
exception to excuse.

This protocol is the standing rule for every slice of the
library and every frame built from one. A template is the
default because it carries a proven finish, not because it
outranks the maker's judgement: a capable maker who can beat
it should, and the board's notes are where the win is
recorded.

## Status: guidance baked into files, not engine enforcement

Nothing in the Canvas engine reads this file, checks it or
refuses a frame that ignores it. The backbone works because each
library template, and each frame built from one, copies the token
values it uses into its own style block. A frame that invents its
own spacing, type sizes or hex colours is not stopped by any
machine; it is caught by review, the same way a kit departure is.
If that ever stops being enough, the next step is a check script,
not an engine change.

## The core rule

Never use a raw value where a token exists. Spacing, type size,
line height, radius, shadow and colour inside a library frame
come from `tokens.css`, by name. If no token fits, say so in the
frame's board notes rather than quietly inventing one.

## Colour pairing rules

Radix steps have jobs. Backgrounds come from steps 1 to 2,
component fills from 3 to 5, borders from 6 to 8, solid fills
from 9 to 10, text from 11 to 12, always within one scale.

| Text | On background | Result |
| --- | --- | --- |
| step 12 | step 1 or 2, same scale | Highest contrast, headings and body |
| step 11 | step 1 or 2, same scale | Secondary text, captions, metadata |
| white | step 9 or 10 solid | Button labels on a solid fill |
| step 11 | step 3 component fill | Text inside a filled component |
| step 9 or 10 | step 1 or 2 | Never for text; too low contrast |

Pairing across scales (indigo text on slate background, say) is
allowed only for the accent's step 11 or 12 against the neutral's
step 1 or 2. Every other cross scale pairing needs a contrast
check before it ships.

## MUST

- MUST take spacing from the size scale: gaps, padding and
  margins are `--size-*` values, nothing between steps.
- MUST set text in a `--font-size-*` step with a
  `--line-height-*` step, never a bare pixel size.
- MUST draw borders from steps 6 to 8 of the frame's neutral
  scale, and text from steps 11 to 12.
- MUST put white text, and only white or the scale's own step 1,
  on a step 9 or 10 solid fill.
- MUST copy the tokens a frame uses into that frame's own style
  block. Frames are self contained and never link this file.

## NEVER

- NEVER invent a token name. A name that is not in `tokens.css`
  does not exist; if you write one by mistake, mark the line with
  a `/* check-token */` comment so a reviewer can catch it, the
  hallucination guard this guide borrows from Primer.
- NEVER set text in steps 9 or 10 of any scale.
- NEVER mix two accent scales on one board. One accent scale,
  one matching grey family, per board.
- NEVER add a shadow beyond `--shadow-5`, and never stack two
  shadow tokens on one element.
- NEVER use a radius between steps. Cards, buttons and chips
  take `--radius-*` values as they are.

## Golden example

One button and one card, built only from these tokens. Every
library template's primary action and resting card should read
as a close relative of these:

```css
.card {
  background: var(--bg-app);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-4);
  box-shadow: var(--shadow-2);
  padding: var(--size-5);
}
.card h3 {
  font-size: var(--font-size-4);
  line-height: var(--line-height-2);
  color: var(--text-high);
}
.card p {
  font-size: var(--font-size-2);
  line-height: var(--line-height-4);
  color: var(--text-low);
}
.button-primary {
  background: var(--accent-solid);
  color: var(--accent-on-solid);
  font-size: var(--font-size-2);
  border-radius: var(--radius-3);
  padding: var(--size-2) var(--size-5);
  min-height: 44px;
}
.button-primary:hover { background: var(--accent-solid-hover); }
```

## How a slice uses this

Each library slice (app, website, and the rest as they arrive)
keeps its own template tokens where its source system has them,
and maps them onto this backbone in its INDEX.md: which backbone
steps its spacing, type and colours correspond to. A board built
from library templates inherits the mapping, so a website board
and an app board from the library still share one numeric
language underneath their different looks.
