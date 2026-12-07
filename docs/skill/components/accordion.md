---
component: Accordion
figma_page: "❖ Accordion"
component_sets: ["Accordion"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Accordion

Stacked headers that each expand one section of content in place. **[P]**

> Figma description: *A stacked set of collapsible panels.* **[F]**

## When to use

- Long, scannable content where users need only some sections (settings groups, FAQs inside an app, details panels). **[P]**

From the usage notes already in Figma **[F]**:
- Navigate through long-form content while maintaining context
- Switch between related sections without losing their place
- Access detailed information while preserving screen space
- Filter through content sections based on their current needs
- Com

## When not to use

- Primary navigation (use Navigation menu or Sidebar). **[P]**
- A single show/hide region (use Collapsible). **[P]**
- Content users must compare side by side (use Tabs or a Table). **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 384x260): vertical auto layout
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Disabled
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed; hidden by default
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed; hidden by default
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed; hidden by default
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed; hidden by default
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed; hidden by default
  - **Collapsible_panel** (instance): horizontal auto layout; → Collapsible_panel / State=Closed; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Collapsible_panel: border; container: border |
| `color/surface/canvas` | oblivion | Collapsible_panel: fill; container: fill |
| `radius/container` | oblivion | container: corner radius |
| `space/inset/large` | oblivion | Collapsible_panel: padding left; Collapsible_panel: padding top; Collapsible_panel: padding right; Collapsible_panel: padding bottom |

Effect styles: `Oblivion/Elevation/Raised` **[F]**

Built from: Collapsible_panel (5×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Composition

- One accordion per content group; do not nest accordions. **[P]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Accordion](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1700-34359)
- Code: `import {Accordion} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
