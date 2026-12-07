---
component: Popover
figma_page: "❖ Popover"
component_sets: ["Popover"]
variants_total: 40
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Popover

A non-modal floating panel attached to a trigger. **[P]**

> Figma description: *A non-modal dialog that floats around a trigger element.* **[F]**

## When to use

- Extra details or small controls (date picker, filters) without leaving context. **[P]**

From the usage notes already in Figma **[F]**:
- View contextual information
- Access additional details without leaving context
- Interact with quick actions or tools
- See feature explanations
- Get more information about elements

## When not to use

- Blocking decisions (use Dialog). **[P]**
- One-line hints (use Tooltip). **[P]**
## Properties

40 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Slot` | instance swap | component swap | Slot |
| `Open` | boolean | true / false | True |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `Position` | variant | Right, Left, Bottom, Top | Right |
| `Show arrow` | variant | True, False | False |

## Anatomy (default variant)

- **Container** (component, 63x24): horizontal auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Popover** (frame): vertical auto layout; props: shown by:Open
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Slot

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 32 | 0 0 0 0 | — | 0 | — | — |
| Large | 64 | 0 0 0 0 | — | 0 | — | — |
| Extra large | 40 | 0 0 0 0 | — | 0 | — | — |
| Small | 28 | 0 0 0 0 | — | 0 | — | — |
| Extra small | 24 | 0 0 0 0 | — | 0 | — | — |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Popover: border |
| `color/border/strong` | oblivion | Button / Neutral: border; Slot: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill; Popover: fill |
| `color/surface/hover` | oblivion | Arrow: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius; Popover: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap; container: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; container: gap; Button + arrow: gap |
| `space/inset/extra-small` | oblivion | Popover: padding left; Popover: padding top; Popover: padding right; Popover: padding bottom; Button / Neutral: padding top |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Neutral: padding left; Button / Neutral: padding right |

Effect styles: `Oblivion/Elevation/Raised` **[F]**

Built from: Button (40×), Slot (40×) **[F]**

## Known issues

- 6 values without a token, e.g. Button + arrow: gap 8 without token (6×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Popover](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-47395)
- Code: `import {Popover} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
