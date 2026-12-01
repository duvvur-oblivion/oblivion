---
component: Previous and next links
figma_page: "❖ Previous and next links"
component_sets: ["Previous and next links"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Previous and next links

Links to the previous and next page at the end of a docs page. **[P]**

> Figma description: *Previous and next links (Oblivion). Uses Oblivion tokens only. Code: <PreviousAndNextLinks />* **[F]**

## When to use

- Sequential documentation. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate between sequential content
- Browse documentation pages
- Move through tutorial steps
- Access previous/next content
- Navigate related articles

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 852x220): wrap auto layout
  - **Content surround item** (instance): vertical auto layout; → Content surround item / Align=Left, State=Default
  - **Content surround item** (instance): vertical auto layout; → Content surround item / Align=Right, State=Default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Content surround item: border; container: border |
| `dimension/40` | oblivion | container: padding top |
| `radius/container` | oblivion | Content surround item: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/large` | oblivion | Content surround item: gap |
| `space/inset/2x-large` | oblivion | Content surround item: padding top; Content surround item: padding bottom |
| `space/inset/extra-large` | oblivion | Content surround item: padding left; Content surround item: padding right |

Built from: Content surround item (2×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Previous and next links](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3660-12050)
- Code: `import {PreviousAndNextLinks} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
