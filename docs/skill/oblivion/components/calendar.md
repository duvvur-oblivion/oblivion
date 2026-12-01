---
component: Calendar
figma_page: "❖ Calendar"
component_sets: ["Calendar"]
variants_total: 45
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Calendar

A month grid for choosing a date, several dates or a range. **[P]**

> Figma description: *A calendar component for selecting single dates, multiple dates or date ranges.* **[F]**

## When to use

- Date selection inside a Popover or a dedicated scheduling view. **[P]**

From the usage notes already in Figma **[F]**:
- Select specific dates or date ranges
- Plan and schedule
- Set availability or booking windows
- Manage time-based content

## When not to use

- Entering a known date quickly (a text field with format hint can be faster). **[P]**
## Properties

45 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show month controls` | boolean | true / false | True |
| `Show year controls` | boolean | true / false | True |
| `Intent` | variant | Accent, Neutral, Secondary | Accent |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Number of months` | variant | 1, 2, 3 | 1 |

## Anatomy (default variant)

- **Container** (component, 224x212): vertical auto layout
  - **Top** (frame): horizontal auto layout
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True; props: shown by:Show year controls
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True; props: shown by:Show month controls
    - **November 2024** (text): style Oblivion/Label/Medium
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True; props: shown by:Show month controls
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True; props: shown by:Show year controls
  - **Container** (frame): vertical auto layout
    - **Days** (frame): horizontal auto layout
      - **S** (text): style Oblivion/Label/Medium
      - **M** (text): style Oblivion/Label/Medium
      - **T** (text): style Oblivion/Label/Medium
      - **W** (text): style Oblivion/Label/Medium
      - **T** (text): style Oblivion/Label/Medium
      - **F** (text): style Oblivion/Label/Medium
      - **S** (text): style Oblivion/Label/Medium
    - **Grid** (frame): vertical auto layout
      - **Week1** (frame): horizontal auto layout
      - **Week2** (frame): horizontal auto layout
      - **Week3** (frame): horizontal auto layout
      - **Week4** (frame): horizontal auto layout
      - **Week5** (frame): horizontal auto layout

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 212 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium` |
| Small | 228 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium` |
| Medium | 256 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Large`, `Oblivion/Label/Medium` |
| Large | 280 | 0 0 0 0 | — | 0 | — | `Oblivion/Body/Large` |
| Extra large | 324 | 0 0 0 0 | — | 0 | — | `Oblivion/Heading/Small` |

## Look by Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Accent | — | — | `color/text/secondary` | — | 1 |
| Neutral | — | — | `color/text/secondary` | — | 1 |
| Secondary | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | calendar-item: fill |
| `color/accent/text` | oblivion | S: text colour; T: text colour; M: text colour; W: text colour; F: text colour |
| `color/surface/inverse` | oblivion | S: text colour; T: text colour; M: text colour; W: text colour; F: text colour |
| `color/text/secondary` | oblivion | S: text colour; T: text colour; M: text colour; W: text colour; F: text colour |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `radius/pill` | oblivion | calendar-item: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap |
| `space/gap/large` | oblivion | Months: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/extra-small` | oblivion | calendar-item: padding left; calendar-item: padding top; calendar-item: padding right; calendar-item: padding bottom; Days: padding bottom |
| `space/inset/large` | oblivion | Container: padding top |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom; Container: padding top |
| `typography/body/large/font-family` | oblivion | S: font family; T: font family; M: font family; W: font family; F: font family |
| `typography/body/large/font-size` | oblivion | S: font size; T: font size; M: font size; W: font size; F: font size |
| `typography/body/large/font-weight` | oblivion | S: font weight; T: font weight; M: font weight; W: font weight; F: font weight |
| `typography/body/large/line-height` | oblivion | S: line height; T: line height; M: line height; W: line height; F: line height |
| `typography/heading/small/font-family` | oblivion | S: font family; T: font family; M: font family; W: font family; F: font family |
| `typography/heading/small/font-size` | oblivion | S: font size; T: font size; M: font size; W: font size; F: font size |
| `typography/heading/small/font-weight` | oblivion | S: font weight; T: font weight; M: font weight; W: font weight; F: font weight |
| `typography/heading/small/line-height` | oblivion | S: line height; T: line height; M: line height; W: line height; F: line height |
| `typography/label/large/font-family` | oblivion | November 2024: font family; November - December 2024: font family; November 2024 - January 2025: font family |
| `typography/label/large/font-size` | oblivion | November 2024: font size; November - December 2024: font size; November 2024 - January 2025: font size |
| `typography/label/large/font-weight` | oblivion | November 2024: font weight; November - December 2024: font weight; November 2024 - January 2025: font weight |
| `typography/label/large/line-height` | oblivion | November 2024: line height; November - December 2024: line height; November 2024 - January 2025: line height |
| `typography/label/medium/font-family` | oblivion | S: font family; T: font family; M: font family; W: font family; F: font family |
| `typography/label/medium/font-size` | oblivion | S: font size; T: font size; M: font size; W: font size; F: font size |
| `typography/label/medium/font-weight` | oblivion | S: font weight; T: font weight; M: font weight; W: font weight; F: font weight |
| `typography/label/medium/line-height` | oblivion | S: line height; T: line height; M: line height; W: line height; F: line height |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Label/Large`, `Oblivion/Body/Large`, `Oblivion/Heading/Small` **[F]**

Built from: calendar-item (3150×), Button (180×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Calendar](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=2110-28665)
- Code: `import {Calendar} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
