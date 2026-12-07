---
component: Page anchors
figma_page: "❖ Page anchors"
component_sets: ["Page anchors"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page anchors

A list of in-page anchor links. **[P]**

> Figma description: *A list of anchors to be displayed in the page.* **[F]**

## When to use

- Docs pages with sections. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate between page sections
- Access key page areas
- Browse documentation
- View section links
- Find specific content quickly

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 81x256): vertical auto layout
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default
  - **Page anchors item** (instance): horizontal auto layout; → Page anchors item / State=Default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `space/gap/small` | oblivion | Page anchors item: gap |
| `space/inset/extra-small` | oblivion | Page anchors item: padding top; Page anchors item: padding bottom |

Built from: Page anchors item (8×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Page aside (1) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page anchors](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3628-12180)
- Code: `import {PageAnchors} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
