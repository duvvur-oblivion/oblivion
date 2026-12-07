---
component: FAQ
figma_page: "❖ FAQ"
component_sets: ["FAQ"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# FAQ

A pre-styled Accordion for questions and answers on pages. **[P]**

> Figma description: *A pre-styled Accordion to display in your pages.* **[F]**

## When to use

- Marketing and help pages. **[P]**

From the usage notes already in Figma **[F]**:
- Display FAQ sections
- Organize long-form content
- Present structured information
- Show collapsible documentation
- Create expandable content sections

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 768x336): vertical auto layout
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed; hidden by default
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed; hidden by default
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed; hidden by default
  - **Page accordion item** (instance): horizontal auto layout; → Page accordion item / State=Closed; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Page accordion item: border |
| `color/surface/canvas` | oblivion | Page accordion item: fill |
| `space/inset/large` | oblivion | Page accordion item: padding top; Page accordion item: padding bottom |

Built from: Page accordion item (6×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [FAQ](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3653-8263)
- Code: `import {FAQ} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
