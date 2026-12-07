---
component: Card
figma_page: "❖ Card"
component_sets: ["Card"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Card

A bordered container with header, body and footer slots for one unit of content. **[P]**

> Figma description: *Display content in a card with a header, body and footer.* **[F]**

## When to use

- Grouping one object's content and actions (a project, a setting group, a summary). **[P]**

From the usage notes already in Figma **[F]**:
- Present information with clear visual hierarchy
- Display content in grid or list layouts
- Showcase products or features

## When not to use

- Wrapping every section of a page (cards inside cards). **[P]**
- Tabular data (use Table). **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Header slot` | instance swap | component swap | Slot |
| `Body slot` | instance swap | component swap | Slot |
| `Footer slot` | instance swap | component swap | Slot |

## Anatomy (default variant)

- **Container** (component, 384x307): vertical auto layout
  - **Header** (frame): vertical auto layout
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Header slot
  - **Body** (frame): vertical auto layout
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Body slot
  - **Footer** (frame): vertical auto layout
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Footer slot

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border; Body: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `radius/container` | oblivion | Slot: corner radius; container: corner radius |
| `space/inset/extra-large` | oblivion | Header: padding left; Header: padding right; Body: padding left; Body: padding top; Body: padding right |
| `space/inset/large` | oblivion | Header: padding top; Header: padding bottom; Footer: padding top; Footer: padding bottom |

Effect styles: `Oblivion/Elevation/Raised` **[F]**

Built from: Slot (3×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Composition

- Card actions: at most two Buttons, Small or Medium, in the footer. **[P]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Card](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1762-41303)
- Code: `import {Card} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
