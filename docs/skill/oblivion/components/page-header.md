---
component: Page header
figma_page: "❖ Page header"
component_sets: ["Page header"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page header

Title, description and actions at the top of a page. **[P]**

> Figma description: *A responsive page header with title, description and actions.* **[F]**

## When to use

- Top of each app page under the Top bar. **[P]**

From the usage notes already in Figma **[F]**:
- Understand page context and purpose
- Access primary page actions
- View page titles and descriptions

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**

## Component rules

- Page-level primary action lives here (one Primary Filled). **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show headline` | boolean | true / false | True |
| `Headline` | text | text | Headline |
| `Title` | text | text | PageHeader |
| `Description` | text | text | A responsive page header with title, description and actions. |
| `Show links` | boolean | true / false | True |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |

## Anatomy (default variant)

- **Container** (component, 638x172): vertical auto layout
  - **Headline** (text): props: shown by:Show headline,text:Headline; style Oblivion/Label/Large
  - **Title and description** (frame): vertical auto layout
    - **Title + links** (frame): wrap auto layout
      - **PageHeader** (text): props: text:Title; style Oblivion/Heading/Large
      - **Links** (frame): horizontal auto layout; props: shown by:Show links
    - **A responsive page header with title, description and actions.** (text): props: text:Description; style Oblivion/Body/Large

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/text` | oblivion | Headline: text colour |
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill |
| `color/text/primary` | oblivion | PageHeader: text colour |
| `color/text/tertiary` | oblivion | A responsive page header with title, description and actions.: text colour |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/large` | oblivion | Title and description: gap; Title + links: row gap |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; Links: gap |
| `space/inset/2x-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `typography/body/large/font-family` | oblivion | A responsive page header with title, description and actions.: font family |
| `typography/body/large/font-size` | oblivion | A responsive page header with title, description and actions.: font size |
| `typography/body/large/font-weight` | oblivion | A responsive page header with title, description and actions.: font weight |
| `typography/body/large/line-height` | oblivion | A responsive page header with title, description and actions.: line height |
| `typography/heading/large/font-family` | oblivion | PageHeader: font family |
| `typography/heading/large/font-size` | oblivion | PageHeader: font size |
| `typography/heading/large/font-weight` | oblivion | PageHeader: font weight |
| `typography/heading/large/line-height` | oblivion | PageHeader: line height |
| `typography/label/large/font-family` | oblivion | Headline: font family |
| `typography/label/large/font-size` | oblivion | Headline: font size |
| `typography/label/large/font-weight` | oblivion | Headline: font weight |
| `typography/label/large/line-height` | oblivion | Headline: line height |

Text styles: `Oblivion/Label/Large`, `Oblivion/Heading/Large`, `Oblivion/Body/Large` **[F]**

Built from: Button (4×) **[F]**

## Known issues

- 1 values without a token, e.g. Title + links: gap 16 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page header](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3591-577)
- Code: `import {PageHeader} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
