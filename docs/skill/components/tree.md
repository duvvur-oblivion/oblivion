---
component: Tree
figma_page: "❖ Tree"
component_sets: ["Tree"]
variants_total: 15
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Tree

A hierarchical list with expandable nodes. **[P]**

> Figma description: *A tree view component to display and interact with hierarchical data structures.* **[F]**

## When to use

- File or layer hierarchies (e.g. a design-system structure). **[P]**

## When not to use

- Flat lists (use a list or Table). **[P]**
## Properties

15 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Intent` | variant | Neutral, Accent, Secondary | Neutral |

## Anatomy (default variant)

- **Container** (component, 240x240): vertical auto layout
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral
  - **Tree item** (instance): vertical auto layout; → Tree item / Size=Extra small, Intent=Neutral

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 240 | 0 0 0 0 | — | 0 | — | — |
| Small | 280 | 0 0 0 0 | — | 0 | — | — |
| Medium | 360 | 0 0 0 0 | — | 0 | — | — |
| Large | 360 | 0 0 0 0 | — | 0 | — | — |
| Extra large | 400 | 0 0 0 0 | — | 0 | — | — |

## Look by Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Neutral | — | — | — | — | 1 |
| Accent | — | — | — | — | 1 |
| Secondary | — | — | — | — | 1 |

## Tokens used

No variables bound.

Built from: Tree item (150×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Tree](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4040-160733)
- Code: `import {Tree} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
