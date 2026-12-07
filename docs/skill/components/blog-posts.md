---
component: Blog posts
figma_page: "❖ Blog posts"
component_sets: ["Blog posts"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Blog posts

A list or grid of Blog post items. **[P]**

> Figma description: *Display a list of blog posts horizontally or vertically.* **[F]**

## When to use

- Article index pages. **[P]**

From the usage notes already in Figma **[F]**:
- Browse multiple articles at once
- Explore content collections
- View post previews in a grid
- Compare different articles
- Navigate through content libraries

## When not to use

- Mixing with other card types in the same grid. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Orientation` | variant | Horizontal, Vertical | Horizontal |

## Anatomy (default variant)

- **Container** (component, 1216x1920): vertical auto layout
  - **Row1** (frame): wrap auto layout
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple; hidden by default
  - **Row2** (frame): wrap auto layout
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple; hidden by default
  - **Row3** (frame): wrap auto layout
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple; hidden by default
  - **Row4** (frame): wrap auto layout
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple
    - **Blog post** (instance): vertical auto layout; → Blog post / Appearance=Outlined, State=Default, Orientation=Vertical, Author=Multiple; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Blog post: border |
| `color/surface/canvas` | oblivion | Blog post: fill |
| `radius/container` | oblivion | Blog post: corner radius |
| `space/gap/2x-large` | oblivion | Blog post: gap; container: gap; Row1: gap; Row2: gap; Row3: gap |

Built from: Blog post (20×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Blog posts](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3576-5499)
- Code: `import {BlogPosts} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
