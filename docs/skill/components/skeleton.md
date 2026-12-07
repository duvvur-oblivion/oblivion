---
component: Skeleton
figma_page: "❖ Skeleton"
component_sets: ["Skeleton"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Skeleton

Grey placeholder shapes while content loads. **[P]**

> Figma description: *A placeholder to show while content is loading.* **[F]**

## When to use

- Initial loading of lists, cards and text. **[P]**

## When not to use

- Actions in progress (use Progress bar or a loading message). **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Loading state` | variant | 50%, 100% | 50% |

## Anatomy (default variant)

- **Container** (component, 314x48): horizontal auto layout
  - **Circle** (rectangle)
  - **Lines** (frame): vertical auto layout
    - **Line 1** (rectangle)
    - **Line 2** (rectangle)

## Look by Loading state

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Loading state | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| 50% | — | — | — | — | 0.5 |
| 100% | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/surface/sunken` | oblivion | Circle: fill; Line 1: fill; Line 2: fill |
| `radius/control` | oblivion | Line 1: corner radius; Line 2: corner radius |
| `radius/pill` | oblivion | Circle: corner radius |
| `space/gap/large` | oblivion | container: gap |
| `space/gap/small` | oblivion | Lines: gap |

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Skeleton](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1705-19780)
- Code: `import {Skeleton} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
