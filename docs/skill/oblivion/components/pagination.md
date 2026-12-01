---
component: Pagination
figma_page: "❖ Pagination"
component_sets: ["Pagination"]
variants_total: 5
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Pagination

Controls to move between pages of results. **[P]**

> Figma description: *A list of buttons or links to navigate through pages.* **[F]**

## When to use

- Long tables or lists split into pages. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate through large sets of data
- Browse multiple pages of content
- Handle large result sets

## When not to use

- Infinite feeds (load more on scroll or a 'Load more' Button). **[P]**
## Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | Small, Extra small, Medium, Large, Extra large | Extra small |

## Anatomy (default variant)

- **Container** (component, 308x24): horizontal auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=True
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=True
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=True
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Primary** (instance): horizontal auto layout; → Button / Primary / Appearance=Filled, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=True
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=True
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=True

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Small | 32 | 0 0 0 0 | — | space/gap/extra-small | — | — |
| Extra small | 24 | 0 0 0 0 | — | space/gap/extra-small | — | — |
| Medium | 36 | 0 0 0 0 | — | space/gap/extra-small | — | — |
| Large | 36 | 0 0 0 0 | — | space/gap/extra-small | — | — |
| Extra large | 40 | 0 0 0 0 | — | space/gap/extra-small | — | — |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Button / Primary: fill |
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill |
| `radius/control` | oblivion | Button / Neutral: corner radius; Button / Primary: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap; container: gap; Button / Primary: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; Button / Primary: gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding top |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding left; Button / Primary: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding top |

Built from: Button (55×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Table (3) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Pagination](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-59321)
- Code: `import {Pagination} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
