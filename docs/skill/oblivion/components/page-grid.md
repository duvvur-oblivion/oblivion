---
component: Page grid
figma_page: "❖ Page grid"
component_sets: ["Page grid"]
variants_total: 4
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page grid

Responsive grid for page cards. **[P]**

> Figma description: *A responsive grid system for displaying content in a flexible layout.* **[F]**

## When to use

- Marketing/docs grids. **[P]**

From the usage notes already in Figma **[F]**:
- Browse multiple content cards
- View collections of items
- Compare similar content types
- Display feature sets
- Present content catalogs

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

4 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `Appearance` | variant | Card, Feature | Card |

## Anatomy (default variant)

- **Container** (component, 1216x770): vertical auto layout
  - **Row 1** (frame): horizontal auto layout
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False; hidden by default
  - **Row 2** (frame): horizontal auto layout
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False; hidden by default
  - **Row 3** (frame): horizontal auto layout; hidden by default
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False
    - **Page card** (instance): vertical auto layout; → Page card / Appearance=Outlined, Orientation=Vertical, State=Default, Reverse=False; hidden by default

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Card | — | — | — | — | 1 |
| Feature | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Page card: border |
| `color/surface/canvas` | oblivion | Page card: fill |
| `radius/card` | oblivion | Page card: corner radius |
| `space/gap/2x-large` | oblivion | container: gap; Row 1: gap; Row 2: gap |
| `space/gap/large` | oblivion | Page card: gap |
| `space/gap/medium` | oblivion | Page feature: gap |
| `space/inset/extra-large` | oblivion | Page card: padding left; Page card: padding top; Page card: padding right; Page card: padding bottom |

Built from: Page feature (17×), Page card (15×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Feature section (6) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page grid](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3638-258421)
- Code: `import {PageGrid} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
