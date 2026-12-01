---
component: Text area
figma_page: "❖ Text area"
component_sets: ["Text area"]
variants_total: 270
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Text area

Multi-line text input. **[P]**

> Figma description: *A textarea element to input multi-line text.* **[F]**

## When to use

- Descriptions, comments, notes. **[P]**

From the usage notes already in Figma **[F]**:
- Enter longer text content
- Write multi-line descriptions
- Provide detailed feedback
- Compose messages
- Input formatted text

## When not to use

- Single-line values (use Text field). **[P]**
## Properties

270 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Completed` | boolean | true / false | False |
| `Completed label` | text | text | Completed |
| `Show placeholder` | boolean | true / false | True |
| `Placeholder` | text | text | Placeholder |
| `Intent` | variant | Neutral, Accent, Danger | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Appearance` | variant | Outlined, Subtle, Soft, Ghost, None | Outlined |
| `State` | variant | Default, Hover, Disabled, Focused | Default |

## Anatomy (default variant)

- **Container** (component, 192x56): horizontal auto layout
  - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
  - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 56 | 4 8 4 8 | space/inset/extra-small / space/inset/small | 0 | radius/control | `Oblivion/Body/Small` |
| Small | 60 | 8 12 8 12 | space/inset/medium / space/inset/small | 0 | radius/control | `Oblivion/Body/Small` |
| Medium | 72 | 8 12 8 12 | space/inset/medium / space/inset/small | 0 | radius/control | `Oblivion/Body/Medium` |
| Large | 76 | 8 12 8 12 | space/inset/medium / space/inset/small | 0 | radius/control | `Oblivion/Body/Medium` |
| Extra large | 88 | 8 12 8 12 | space/inset/medium / space/inset/small | 0 | radius/control | `Oblivion/Body/Large` |

## Look by Intent × Appearance × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Appearance | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|---|
| Neutral | Outlined | Default | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Default | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Default | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Default | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Default | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Default | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Default | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Accent | Soft | Default | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Danger | Soft | Default | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Default | — | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Default | — | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Default | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | None | Default | — | — | `color/text/placeholder` | — | 1 |
| Accent | None | Default | — | — | `color/text/placeholder` | — | 1 |
| Danger | None | Default | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Soft | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Soft | Hover | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Hover | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | None | Hover | — | — | `color/text/placeholder` | — | 1 |
| Accent | None | Hover | — | — | `color/text/placeholder` | — | 1 |
| Danger | None | Hover | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Outlined | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Outlined | Disabled | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Subtle | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Subtle | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Subtle | Disabled | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Soft | Disabled | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Accent | Soft | Disabled | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Danger | Soft | Disabled | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Ghost | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Accent | Ghost | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | Ghost | Disabled | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | None | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Accent | None | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | None | Disabled | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Outlined | Focused | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Focused | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Focused | `color/surface/canvas` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Focused | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Focused | `color/surface/sunken` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Focused | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Focused | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Soft | Focused | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Soft | Focused | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Focused | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Focused | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Focused | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | None | Focused | — | — | `color/text/placeholder` | — | 1 |
| Accent | None | Focused | — | — | `color/text/placeholder` | — | 1 |
| Danger | None | Focused | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | container: border |
| `color/border/strong` | oblivion | container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour |
| `radius/control` | oblivion | container: corner radius |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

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

- Figma: [Text area](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1703-817)
- Code: `import {TextArea} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/forms.tsx))
