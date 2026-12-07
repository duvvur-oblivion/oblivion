---
component: Blog post
figma_page: "❖ Blog post"
component_sets: ["Blog post"]
variants_total: 40
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Blog post

A content card for one article (image, title, meta, author). **[P]**

> Figma description: *A customizable article to display in a blog.* **[F]**

## When to use

- Marketing or docs pages listing articles. **[P]**

From the usage notes already in Figma **[F]**:
- Display article content
- Present news updates
- Share written content
- Format editorial pieces
- Structure content entries

## When not to use

- App data lists (use Table or Card). **[P]**
## Properties

40 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title` | text | text | Introducing Oblivion Icon v1 |
| `Description` | text | text | Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects. |
| `Show description` | boolean | true / false | True |
| `Show badge` | boolean | true / false | True |
| `Show date` | boolean | true / false | True |
| `Date` | text | text | Nov 25, 2024 |
| `Show authors` | boolean | true / false | True |
| `Show image` | boolean | true / false | True |
| `Appearance` | variant | Outlined, Soft, Subtle, Ghost, Naked | Outlined |
| `State` | variant | Default, Hover | Default |
| `Orientation` | variant | Vertical, Horizontal | Vertical |
| `Author` | variant | Multiple, One | Multiple |

## Anatomy (default variant)

- **Container** (component, 384x456): vertical auto layout
  - **Image** (rectangle): props: shown by:Show image
  - **Content** (frame): vertical auto layout
    - **Date + badge** (frame): horizontal auto layout
      - **Nov 25, 2024** (text): props: shown by:Show date,text:Date; style Oblivion/Body/Medium
      - **Badge** (instance): horizontal auto layout; → Badge / Intent=Accent, Appearance=Filled, Size=Small, Fully rounded=False; props: shown by:Show badge
    - **Title and description** (frame): vertical auto layout
      - **Introducing Oblivion Icon v1** (text): props: text:Title; style Oblivion/Heading/Small
      - **Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects.** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Large
    - **Avatar group** (instance): horizontal auto layout; → Avatar group / Size=Extra large; props: shown by:Show authors

## Look by Appearance × State × Author

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | State | Author | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|---|
| Outlined | Default | Multiple | `color/surface/canvas` | `color/border/default` (1px) | `color/text/secondary` | — | 1 |
| Soft | Default | Multiple | `color/surface/raised` | — | `color/text/secondary` | — | 1 |
| Subtle | Default | Multiple | `color/surface/raised` | `color/border/default` (1px) | `color/text/secondary` | — | 1 |
| Ghost | Default | Multiple | — | — | `color/text/secondary` | — | 1 |
| Naked | Default | Multiple | — | — | `color/text/secondary` | — | 1 |
| Naked | Hover | Multiple | — | — | `color/text/secondary` | — | 1 |
| Ghost | Hover | Multiple | — | — | `color/text/secondary` | — | 1 |
| Subtle | Hover | Multiple | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Soft | Hover | Multiple | `color/surface/sunken` | — | `color/text/secondary` | — | 1 |
| Outlined | Hover | Multiple | `color/surface/raised` | `color/border/default` (1px) | `color/text/secondary` | — | 1 |
| Outlined | Default | One | `color/surface/canvas` | `color/border/default` (1px) | `color/text/secondary` | — | 1 |
| Soft | Default | One | `color/surface/raised` | — | `color/text/secondary` | — | 1 |
| Subtle | Default | One | `color/surface/raised` | `color/border/default` (1px) | `color/text/secondary` | — | 1 |
| Ghost | Default | One | — | — | `color/text/secondary` | — | 1 |
| Naked | Default | One | — | — | `color/text/secondary` | — | 1 |
| Naked | Hover | One | — | — | `color/text/secondary` | — | 1 |
| Ghost | Hover | One | — | — | `color/text/secondary` | — | 1 |
| Subtle | Hover | One | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Soft | Hover | One | `color/surface/sunken` | — | `color/text/secondary` | — | 1 |
| Outlined | Hover | One | `color/surface/raised` | `color/border/default` (1px) | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Badge: fill |
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/primary` | oblivion | Introducing Oblivion Icon v1: text colour |
| `color/text/secondary` | oblivion | Nov 25, 2024: text colour |
| `color/text/tertiary` | oblivion | Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects.: text colour |
| `radius/container` | oblivion | container: corner radius; Image: corner radius |
| `radius/control` | oblivion | Badge: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/extra-small` | oblivion | Badge: gap; Title and description: gap |
| `space/gap/small` | oblivion | Date + badge: gap; Identity: gap |
| `space/inset/extra-large` | oblivion | Content: padding top; Content: padding bottom; Content: padding left; Content: padding right |
| `space/inset/extra-small` | oblivion | Badge: padding top; Badge: padding bottom |
| `space/inset/large` | oblivion | Avatar group: padding top; Identity: padding top |
| `space/inset/small` | oblivion | Date + badge: padding bottom; Badge: padding left; Badge: padding right |
| `typography/body/large/font-family` | oblivion | Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects.: font family |
| `typography/body/large/font-size` | oblivion | Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects.: font size |
| `typography/body/large/font-weight` | oblivion | Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects.: font weight |
| `typography/body/large/line-height` | oblivion | Discover Oblivion Icon v1 - a modern, versatile, and customizable icon solution for your Oblivion projects.: line height |
| `typography/body/medium/font-family` | oblivion | Nov 25, 2024: font family |
| `typography/body/medium/font-size` | oblivion | Nov 25, 2024: font size |
| `typography/body/medium/font-weight` | oblivion | Nov 25, 2024: font weight |
| `typography/body/medium/line-height` | oblivion | Nov 25, 2024: line height |
| `typography/heading/small/font-family` | oblivion | Introducing Oblivion Icon v1: font family |
| `typography/heading/small/font-size` | oblivion | Introducing Oblivion Icon v1: font size |
| `typography/heading/small/font-weight` | oblivion | Introducing Oblivion Icon v1: font weight |
| `typography/heading/small/line-height` | oblivion | Introducing Oblivion Icon v1: line height |

Text styles: `Oblivion/Body/Medium`, `Oblivion/Heading/Small`, `Oblivion/Body/Large` **[F]**

Effect styles: `Oblivion/Elevation/Floating` **[F]**

Built from: Badge (40×), Avatar group (20×), Identity (20×) **[F]**

## Known issues

- 40 values without a token, e.g. Image: image fill (40×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Blog posts (24) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Blog post](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3570-17197)
- Code: `import {BlogPost} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
