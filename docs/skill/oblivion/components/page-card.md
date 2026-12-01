---
component: Page card
figma_page: "❖ Page card"
component_sets: ["Page card"]
variants_total: 44
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page card

A card with title, description and optional link for pages. **[P]**

> Figma description: *A pre-styled card component that displays a title, description and optional link.* **[F]**

## When to use

- Feature lists, link grids on marketing/docs pages. **[P]**

From the usage notes already in Figma **[F]**:
- Showcase featured content with images
- Present article previews
- Display destination highlights
- Show portfolio items
- Feature key content sections

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

44 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show icon` | boolean | true / false | True |
| `Icon` | instance swap | component swap | shapes / Style=Linear |
| `Title` | text | text | Title |
| `Description` | text | text | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim  |
| `Slot` | instance swap | component swap | Slot |
| `Show slot` | boolean | true / false | True |
| `Appearance` | variant | Outlined, Soft, Subtle, Ghost, Naked, Filled | Outlined |
| `Orientation` | variant | Vertical, Horizontal | Vertical |
| `State` | variant | Default, Hover | Default |
| `Reverse` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 384x369): vertical auto layout
  - **Top** (frame): vertical auto layout
    - **shapes** (instance): → shapes / Style=Linear; props: shown by:Show icon,swap:Icon
    - **Title and description** (frame): vertical auto layout
      - **Title** (text): props: text:Title; style Oblivion/Body/Large
      - **Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim ** (text): props: text:Description; style Oblivion/Body/Medium
  - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show slot,swap:Slot

## Look by Appearance × State × Reverse

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | State | Reverse | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|---|
| Outlined | Default | False | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Outlined | Default | True | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Soft | Default | False | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Soft | Default | True | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Subtle | Default | False | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Subtle | Default | True | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Ghost | Default | False | — | — | `color/text/primary` | — | 1 |
| Ghost | Default | True | — | — | `color/text/primary` | — | 1 |
| Ghost | Hover | False | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Ghost | Hover | True | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Subtle | Hover | False | `color/surface/sunken` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Subtle | Hover | True | `color/surface/sunken` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Naked | Default | False | — | — | `color/text/primary` | — | 1 |
| Naked | Default | True | — | — | `color/text/primary` | — | 1 |
| Filled | Default | False | `color/border/inverse` | — | `color/surface/canvas` | — | 1 |
| Filled | Default | True | `color/border/inverse` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | False | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | True | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Soft | Hover | False | `color/surface/sunken` | — | `color/text/primary` | — | 1 |
| Soft | Hover | True | `color/surface/sunken` | — | `color/text/primary` | — | 1 |
| Outlined | Hover | False | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Outlined | Hover | True | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | container: fill |
| `color/border/strong` | oblivion | Slot: border; container: border |
| `color/surface/canvas` | oblivion | Title: text colour; container: fill |
| `color/surface/inverse` | oblivion | container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Slot: fill; container: fill |
| `color/text/placeholder` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim : text colour |
| `color/text/primary` | oblivion | Title: text colour |
| `color/text/tertiary` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim : text colour |
| `radius/card` | oblivion | container: corner radius |
| `radius/container` | oblivion | Slot: corner radius |
| `space/gap/extra-small` | oblivion | Title and description: gap |
| `space/gap/large` | oblivion | container: gap |
| `space/gap/small` | oblivion | Top: gap; Left: gap |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding top; container: padding right; container: padding bottom |
| `typography/body/large/font-family` | oblivion | Title: font family |
| `typography/body/large/font-size` | oblivion | Title: font size |
| `typography/body/large/font-weight` | oblivion | Title: font weight |
| `typography/body/large/line-height` | oblivion | Title: line height |
| `typography/body/medium/font-family` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim : font family |
| `typography/body/medium/font-size` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim : font size |
| `typography/body/medium/font-weight` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim : font weight |
| `typography/body/medium/line-height` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim : line height |

Text styles: `Oblivion/Body/Large`, `Oblivion/Body/Medium` **[F]**

Built from: shapes (44×), Slot (44×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Page columns (32), Page grid (20) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page card](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3637-254726)
- Code: `import {PageCard} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
