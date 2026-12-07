---
component: Page columns
figma_page: "❖ Page columns"
component_sets: ["Page columns"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page columns

Multi-column layout for page content. **[P]**

> Figma description: *A responsive multi-column layout system for organizing content side-by-side.* **[F]**

## When to use

- Marketing/docs page layout. **[P]**

From the usage notes already in Figma **[F]**:
- View content in a masonry-style layout
- Display content in dynamic columns
- Organize varying content sizes
- Present image or card galleries

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Breakpoint` | variant | Desktop, Mobile | Desktop |

## Anatomy (default variant)

- **Container** (component, 1440x1171): horizontal auto layout
  - **Column1** (frame): vertical auto layout
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
  - **Column2** (frame): vertical auto layout
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False; hidden by default
  - **Column3** (frame): vertical auto layout
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
  - **Column4** (frame): vertical auto layout
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Page card: border |
| `color/surface/canvas` | oblivion | Page card: fill |
| `radius/card` | oblivion | Page card: corner radius |
| `space/gap/2x-large` | oblivion | container: gap; Column1: gap; Column2: gap; Column3: gap; Column4: gap |
| `space/gap/large` | oblivion | Page card: gap |
| `space/inset/extra-large` | oblivion | Page card: padding left; Page card: padding top; Page card: padding right; Page card: padding bottom |

Built from: Page card (23×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page columns](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3692-82827)
- Code: `import {PageColumns} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
