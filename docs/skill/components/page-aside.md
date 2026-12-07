---
component: Page aside
figma_page: "❖ Page aside"
component_sets: ["Page aside"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page aside

A sticky side column for page navigation. **[P]**

> Figma description: *A sticky aside to display your page navigation.* **[F]**

## When to use

- Docs layouts. **[P]**

From the usage notes already in Figma **[F]**:
- Access documentation navigation
- View section hierarchy
- Browse through content structure
- Navigate between related pages
- Access quick links and search

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 206x720): vertical auto layout
  - **Top** (frame): vertical auto layout
    - **Docs search button** (instance): vertical auto layout; → Docs search button
    - **Page anchors** (instance): vertical auto layout; → Page anchors
  - **Divider** (instance): horizontal auto layout; → Divider / Intent=Neutral, Size=Extra small, Orientation=Horizontal, Separator=Dashed, Slot=Avatar
  - **Docs navigation** (instance): vertical auto layout; → Docs navigation

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `space/gap/2x-large` | oblivion | Top: gap |
| `space/gap/medium` | oblivion | Divider: gap |
| `space/inset/2x-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/extra-large` | oblivion | Top: padding right; Divider: padding top; Divider: padding right; Divider: padding bottom |
| `space/inset/large` | oblivion | Top: padding left; Divider: padding left |
| `space/inset/small` | oblivion | Docs navigation: padding left; Docs navigation: padding right |

Built from: Docs search button (1×), Page anchors (1×), Divider (1×), Docs navigation (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page aside](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3682-47688)
- Code: `import {PageAside} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
