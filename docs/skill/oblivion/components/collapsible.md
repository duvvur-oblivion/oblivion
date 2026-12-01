---
component: Collapsible
figma_page: "❖ Collapsible"
component_sets: ["Collapsible"]
variants_total: 5
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Collapsible

One region that can be shown or hidden by its trigger. **[P]**

> Figma description: *A collapsible element to toggle visibility of its content.* **[F]**

## When to use

- Optional details ('Show advanced options'). **[P]**

From the usage notes already in Figma **[F]**:
- Hide and show content sections on demand
- Manage space in content-heavy interfaces
- Create expandable information sections
- Control content visibility dynamically

## When not to use

- Several related sections (use Accordion). **[P]**
## Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Open` | boolean | true / false | True |
| `Slot` | instance swap | component swap | Slot |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |

## Anatomy (default variant)

- **Container** (component, 195x414): vertical auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Subtle, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Open,swap:Slot

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 426 | 0 0 0 0 | — | space/gap/small | — | — |
| Large | 426 | 0 0 0 0 | — | space/gap/small | — | — |
| Extra large | 430 | 0 0 0 0 | — | space/gap/small | — | — |
| Small | 422 | 0 0 0 0 | — | space/gap/small | — | — |
| Extra small | 414 | 0 0 0 0 | — | space/gap/small | — | — |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Button / Neutral: border; Slot: border |
| `color/surface/sunken` | oblivion | Button / Neutral: fill; Slot: fill |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap |
| `space/gap/small` | oblivion | container: gap; Button / Neutral: gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Neutral: padding left; Button / Neutral: padding right |

Built from: Button (5×), Slot (5×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Header (48), Sidebar (28), Navigation menu (16) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Collapsible](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1717-41836)
- Code: `import {Collapsible} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
