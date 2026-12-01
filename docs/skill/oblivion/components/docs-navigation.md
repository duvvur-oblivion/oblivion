---
component: Docs navigation
figma_page: "❖ Docs navigation"
component_sets: ["Docs navigation"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Docs navigation

Accordion-style navigation for documentation pages. **[P]**

> Figma description: *An accordion-style navigation component for organizing page links.* **[F]**

## When to use

- Left navigation of docs sites. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate through documentation sections
- Access nested content categories
- Browse hierarchical structures
- Move between related content
- Find specific documentation pages

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 200x288): vertical auto layout
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral; hidden by default
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral; hidden by default
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral; hidden by default
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral; hidden by default
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral; hidden by default
  - **Content navigation items** (instance): vertical auto layout; → Content navigation items / Active=False, Highlight intent=Neutral; hidden by default
  - … 2 more layers

## Tokens used

No variables bound.

Built from: Content navigation items (8×) **[F]**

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

- Figma: [Docs navigation](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3658-32341)
- Code: `import {DocsNavigation} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
