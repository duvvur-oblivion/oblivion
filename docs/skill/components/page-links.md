---
component: Page links
figma_page: "❖ Page links"
component_sets: ["Page links"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page links

A list of related links on a page. **[P]**

> Figma description: *A list of links to be displayed in the page.* **[F]**

## When to use

- Docs/marketing page asides. **[P]**

From the usage notes already in Figma **[F]**:
- Access related page actions
- Navigate to external resources
- View available page options
- Access important links
- Find related content

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show title` | boolean | true / false | True |
| `Title` | text | text | Title |

## Anatomy (default variant)

- **Container** (component, 76x108): vertical auto layout
  - **Title** (text): props: shown by:Show title,text:Title; style Oblivion/Label/Large
  - **Links** (frame): vertical auto layout
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default
    - **Page links item** (instance): horizontal auto layout; → Page links item / State=Default; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/text/secondary` | oblivion | Title: text colour |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | Page links item: gap; Links: gap |
| `typography/label/large/font-family` | oblivion | Title: font family |
| `typography/label/large/font-size` | oblivion | Title: font size |
| `typography/label/large/font-weight` | oblivion | Title: font weight |
| `typography/label/large/line-height` | oblivion | Title: line height |

Text styles: `Oblivion/Label/Large` **[F]**

Built from: Page links item (3×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Table of contents (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page links](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3631-37079)
- Code: `import {PageLinks} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
