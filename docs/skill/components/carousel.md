---
component: Carousel
figma_page: "❖ Carousel"
component_sets: ["Carousel"]
variants_total: 12
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Carousel

Horizontally scrolling items with arrows/dots. **[P]**

> Figma description: *A carousel with motion and swipe built using Embla.* **[F]**

## When to use

- Marketing image or testimonial sequences. **[P]**

From the usage notes already in Figma **[F]**:
- View image galleries or product showcases
- Navigate through featured content

## When not to use

- Important content users must see (hidden slides are rarely viewed). **[P]**
- App data. **[P]**
## Properties

12 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show pagination` | boolean | true / false | True |
| `Show previous and next` | boolean | true / false | True |
| `Appearance` | variant | Default, Single, Fade | Default |
| `Dots position` | variant | Bottom, Top | Bottom |
| `Previous and next position` | variant | Center, Top, Bottom | Center |

## Anatomy (default variant)

- **Container** (component, 830x270): vertical auto layout
  - **Carousel + prev/next** (frame): horizontal auto layout
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Medium, State=Default, Slot=Icon, Square=True; props: shown by:Show previous and next
    - **Carousel** (frame): horizontal auto layout
      - **Slot** (instance): vertical auto layout; → Slot
      - **Slot** (instance): vertical auto layout; → Slot
      - **Slot** (instance): vertical auto layout; → Slot
      - **Slot** (instance): vertical auto layout; → Slot
      - **Slot** (instance): vertical auto layout; → Slot
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Medium, State=Default, Slot=Icon, Square=True; props: shown by:Show previous and next
  - **Carousel indicators** (instance): horizontal auto layout; → Carousel indicators / Position=1; props: shown by:Show pagination

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Default | — | — | — | — | 1 |
| Single | — | — | — | — | 1 |
| Fade | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Slot: border; Button / Neutral: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/pill` | oblivion | Button / Neutral: corner radius |
| `space/gap/2x-large` | oblivion | Pagination: gap |
| `space/gap/extra-large` | oblivion | container: gap |
| `space/gap/large` | oblivion | Carousel: gap |
| `space/gap/medium` | oblivion | Carousel indicators: gap; Carousel + prev/next: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom |

Built from: Slot (60×), Button (24×), Carousel indicators (12×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Carousel](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1940-8374)
- Code: `import {Carousel} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
