---
component: Color picker
figma_page: "❖ Color picker"
component_sets: ["Color picker"]
variants_total: 10
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Color picker

Picks a colour value. **[P]**

> Figma description: *A component to select a color.* **[F]**

## When to use

- Theme or token editing tools (e.g. inside Oblivion's token editor). **[P]**

From the usage notes already in Figma **[F]**:
- Select specific colors
- Customize theme colors
- Choose brand colors
- Define visual styles
- Adjust color schemes

## When not to use

- Choosing from a small fixed palette (use Radio group of swatches). **[P]**
## Properties

10 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | Extra large, Large, Medium, Small, Extra small | Extra small |
| `State` | variant | Default, Disabled | Default |

## Anatomy (default variant)

- **Container** (component, 184x152): horizontal auto layout
  - **ColorPicker** (frame)
    - **ColorPicker** (rectangle)
    - **Picker** (frame)
  - **Hue Picker** (frame)
    - **Range** (rectangle)
    - **Picker** (frame)

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra large | 184 | 0 0 0 0 | — | space/gap/large | — | — |
| Large | 176 | 0 0 0 0 | — | space/gap/large | — | — |
| Medium | 168 | 0 0 0 0 | — | space/gap/large | — | — |
| Small | 160 | 0 0 0 0 | — | space/gap/large | — | — |
| Extra small | 152 | 0 0 0 0 | — | space/gap/large | — | — |

## Look by State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Default | — | — | — | — | 1 |
| Disabled | — | — | — | — | 0.75 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Picker: fill |
| `palette/green/84` | oblivion | ColorPicker: fill; Picker: fill |
| `palette/neutral/100` | oblivion | Picker: border |
| `radius/control` | oblivion | ColorPicker: corner radius |
| `radius/pill` | oblivion | Picker: corner radius; Range: corner radius |
| `space/gap/large` | oblivion | container: gap |

## Known issues

- 40 values without a token, e.g. ColorPicker: gradient_linear fill (30×); Range: gradient_linear fill (10×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Color picker](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3593-3375)
- Code: `import {ColorPicker} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
