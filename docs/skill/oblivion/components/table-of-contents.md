---
component: Table of contents
figma_page: "❖ Table of contents"
component_sets: ["Table of contents"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Table of contents

Links to the headings of the current page. **[P]**

> Figma description: *Table of contents (Oblivion). Properties: Breakpoint (Desktop, Mobile); Title. Uses Oblivion tokens only. Code: <TableOfContents />* **[F]**

## When to use

- Long documentation pages (desktop: aside; mobile: collapsed). **[P]**

From the usage notes already in Figma **[F]**:
- Navigate through page sections
- View content structure
- Access quick links
- Jump to specific content
- Track reading progress

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title` | text | text | On this page |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |

## Anatomy (default variant)

- **Container** (component, 152x556): vertical auto layout
  - **Top** (frame): vertical auto layout
    - **Title** (frame): horizontal auto layout
      - **On this page** (text): props: text:Title; style Oblivion/Label/Large
      - **arrow-up** (instance): → arrow-up / Style=Linear; hidden by default
    - **ContentTocLinks** (frame): vertical auto layout
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=True
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=False
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=False
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=True
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=False; hidden by default
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=False; hidden by default
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=False; hidden by default
      - **Content toc item** (instance): vertical auto layout; → Content toc item / Intent=Accent, Show children=False; hidden by default
  - **Bottom** (frame): vertical auto layout
    - **Divider** (instance): horizontal auto layout; → Divider / Intent=Neutral, Size=Extra small, Orientation=Horizontal, Separator=Dashed, Slot=Avatar
    - **Page links** (instance): vertical auto layout; → Page links

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/text/primary` | oblivion | On this page: text colour |
| `space/gap/extra-large` | oblivion | container: gap; Bottom: gap |
| `space/gap/medium` | oblivion | Divider: gap; Page links: gap |
| `space/gap/small` | oblivion | Title: gap |
| `space/inset/2x-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding right |
| `space/inset/large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/small` | oblivion | Title: padding top; Title: padding bottom |
| `typography/label/large/font-family` | oblivion | On this page: font family |
| `typography/label/large/font-size` | oblivion | On this page: font size |
| `typography/label/large/font-weight` | oblivion | On this page: font weight |
| `typography/label/large/line-height` | oblivion | On this page: line height |

Text styles: `Oblivion/Label/Large` **[F]**

Effect styles: `raw:1` **[F]**

Built from: Content toc item (8×), Divider (2×), Page links (2×), arrow-up (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Table of contents](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3664-14587)
- Code: `import {TableOfContents} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
