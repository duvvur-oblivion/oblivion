---
component: Number field
figma_page: "❖ Number field"
component_sets: ["Number field"]
variants_total: 690
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Number field

A numeric input with increment/decrement buttons. **[P]**

> Figma description: *Input numerical values with a customizable range.* **[F]**

## When to use

- Quantities and small numeric ranges. **[P]**

From the usage notes already in Figma **[F]**:
- Enter precise numerical values
- Increment/decrement numbers easily
- Work with quantity selections
- Input measurements or dimensions
- Handle numeric data with constraints

## When not to use

- Large or imprecise ranges (use Slider). **[P]**
## Properties

690 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show placeholder` | boolean | true / false | True |
| `Placeholder` | text | text | 0 |
| `Completed` | boolean | true / false | False |
| `Completed text` | text | text | 0 |
| `Intent` | variant | Neutral, Accent, Danger | Neutral |
| `Appearance` | variant | Outlined, Soft, Ghost, None, Subtle | Outlined |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `State` | variant | Default, Disabled, Focused | Default |
| `Highlight` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 200x24): horizontal auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Link, Size=Extra small, State=Default, Slot=Icon, Square=True
  - **0** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
  - **0** (text): props: shown by:Completed,text:Completed text; style Oblivion/Body/Small; hidden by default
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Link, Size=Extra small, State=Default, Slot=Icon, Square=True

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | space/gap/extra-small | radius/control | `Oblivion/Body/Small` |
| Small | 28 | 8 12 8 12 | space/inset/medium / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Medium | 32 | 8 12 8 12 | space/inset/medium / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 8 12 8 12 | space/inset/medium / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |

## Look by Intent × Appearance × State × Highlight

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Appearance | State | Highlight | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|---|---|
| Neutral | Outlined | Default | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Default | False | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Neutral | None | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Default | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Default | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Soft | Default | False | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Accent | None | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Default | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Default | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Default | False | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Danger | None | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Default | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Default | True | `color/surface/canvas` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Default | True | `color/surface/raised` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Default | True | — | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | None | Default | True | — | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Default | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Default | True | `color/surface/canvas` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Soft | Default | True | `color/surface/raised` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Default | True | — | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | None | Default | True | — | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Default | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Default | True | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Default | True | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Default | True | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | None | Default | True | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Default | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Disabled | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Soft | Disabled | False | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Neutral | Ghost | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Neutral | None | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Neutral | Subtle | Disabled | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Outlined | Disabled | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Soft | Disabled | False | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Accent | Ghost | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Accent | None | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Accent | Subtle | Disabled | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Outlined | Disabled | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Soft | Disabled | False | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Danger | Ghost | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | None | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | Subtle | Disabled | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Outlined | Focused | False | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Focused | False | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Focused | False | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Soft | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Focused | False | `color/surface/sunken` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Focused | False | `color/surface/canvas` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Focused | False | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Focused | True | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Focused | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Focused | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Focused | True | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Focused | True | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Soft | Focused | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Focused | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Focused | True | `color/surface/sunken` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Focused | True | `color/surface/canvas` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Focused | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Focused | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Focused | True | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | container: border |
| `color/border/strong` | oblivion | container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/inverse` | oblivion | container: border |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | 0: text colour |
| `radius/control` | oblivion | container: corner radius; Button / Neutral: corner radius; Button / Primary: corner radius; Button / Danger: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Button / Neutral: gap; Button / Primary: gap; Button / Danger: gap |
| `space/gap/small` | oblivion | container: gap; Button / Neutral: gap; Button / Primary: gap; Button / Danger: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom; Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right |
| `typography/body/medium/font-family` | oblivion | 0: font family |
| `typography/body/medium/font-size` | oblivion | 0: font size |
| `typography/body/medium/font-weight` | oblivion | 0: font weight |
| `typography/body/medium/line-height` | oblivion | 0: line height |
| `typography/body/small/font-family` | oblivion | 0: font family |
| `typography/body/small/font-size` | oblivion | 0: font size |
| `typography/body/small/font-weight` | oblivion | 0: font weight |
| `typography/body/small/line-height` | oblivion | 0: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

Built from: Button (1380×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Form field (4) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Number field](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=2091-41011)
- Code: `import {NumberField} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/forms.tsx))
