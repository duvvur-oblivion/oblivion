---
component: Footer columns
figma_page: "❖ Footer columns"
component_sets: ["Footer columns"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Footer columns

Columns of links inside a Footer. **[P]**

> Figma description: *A list of links as columns to display in your Footer.* **[F]**

## When to use

- Large site footers. **[P]**

From the usage notes already in Figma **[F]**:
- Access organized footer navigation
- Browse grouped footer links
- Find important site sections
- View structured footer content
- Navigate site-wide resources

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show newsletter` | boolean | true / false | True |
| `Show column4` | boolean | true / false | False |
| `Show column3` | boolean | true / false | True |
| `Title section1` | text | text | Title |
| `Title section2` | text | text | Title |
| `Title section3` | text | text | Title |
| `Title section4` | text | text | Title |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |

## Anatomy (default variant)

- **Container** (component, 1440x340): horizontal auto layout
  - **Column 1** (frame): vertical auto layout
    - **Title** (text): props: text:Title section1; style Oblivion/Label/Large
    - **Links** (frame): vertical auto layout
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
  - **Column 2** (frame): vertical auto layout
    - **Title** (text): props: text:Title section2; style Oblivion/Label/Large
    - **Links** (frame): vertical auto layout
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
  - **Column 3** (frame): vertical auto layout; props: shown by:Show column3
    - **Title** (text): props: text:Title section3; style Oblivion/Label/Large
    - **Links** (frame): vertical auto layout
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
  - **Column 4** (frame): vertical auto layout; props: shown by:Show column4; hidden by default
    - **Title** (text): props: text:Title section4; style Oblivion/Label/Large
    - **Links** (frame): vertical auto layout
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
      - **Footer columns link** (instance): horizontal auto layout; → Footer columns link / State=Default
  - **Newsletter** (frame): vertical auto layout; props: shown by:Show newsletter
    - **Form field** (instance): vertical auto layout; → Form field / Size=Large, Input=Input, Orientation=Vertical, Error=False
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Filled, Size=Extra small, State=Default, Slot=Icon, Square=False

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/surface/inverse` | oblivion | Button / Neutral: fill |
| `color/text/secondary` | oblivion | Title: text colour |
| `dimension/112` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/extra-large` | oblivion | Column 1: gap; Column 2: gap; Column 3: gap |
| `space/gap/extra-small` | oblivion | Form field: gap; Button / Neutral: gap |
| `space/gap/large` | oblivion | Links: gap |
| `space/gap/small` | oblivion | Footer columns link: gap |
| `space/inset/2x-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/3x-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `typography/label/large/font-family` | oblivion | Title: font family |
| `typography/label/large/font-size` | oblivion | Title: font size |
| `typography/label/large/font-weight` | oblivion | Title: font weight |
| `typography/label/large/line-height` | oblivion | Title: line height |

Text styles: `Oblivion/Label/Large` **[F]**

Built from: Footer columns link (48×), Form field (2×), Button (2×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Footer columns](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3762-22980)
- Code: `import {FooterColumns} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
