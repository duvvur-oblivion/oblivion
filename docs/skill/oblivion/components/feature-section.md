---
component: Feature section
figma_page: "❖ Feature section"
component_sets: ["Feature section"]
variants_total: 6
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Feature section

A responsive section presenting several features. **[P]**

> Figma description: *A responsive section for your pages.* **[F]**

## When to use

- Marketing pages. **[P]**

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

6 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Headline` | text | text | Features |
| `Show headline` | boolean | true / false | True |
| `Icon` | instance swap | component swap | shapes / Style=Linear |
| `Title` | text | text | Kickstart with Oblivion DS in seconds |
| `Description` | text | text | Oblivion DS is designed to be used with Oblivion and Vue. It comes with a set of components that are fully styled and accessible out of the box. |
| `Show features` | boolean | true / false | True |
| `Slot` | instance swap | component swap | Slot |
| `Show slot` | boolean | true / false | True |
| `Show links` | boolean | true / false | True |
| `Show icon` | boolean | true / false | False |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `Reverse` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 1440x844): horizontal auto layout
  - **Left** (frame): vertical auto layout
    - **Content** (frame): vertical auto layout
      - **Header** (frame): vertical auto layout
      - **Features** (frame): vertical auto layout; props: shown by:Show features
    - **Links** (frame): horizontal auto layout; props: shown by:Show links
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Filled, Size=Large, State=Default, Slot=Icon, Square=False
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Large, State=Default, Slot=Icon, Square=False
  - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show slot,swap:Slot

## Look by Reverse

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Reverse | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| False | — | — | `color/accent/text` | — | 1 |
| True | — | — | `color/accent/text` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/text` | oblivion | Features: text colour |
| `color/border/strong` | oblivion | Button / Neutral: border; Slot: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill |
| `color/surface/inverse` | oblivion | Button / Neutral: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | Kickstart with Oblivion DS in seconds: text colour |
| `color/text/tertiary` | oblivion | Oblivion DS is designed to be used with Oblivion and Vue. It comes with a set of components that are fully styled and accessible out of the box.: text colour |
| `dimension/112` | oblivion | container: padding left; container: padding right |
| `dimension/128` | oblivion | container: padding top; container: padding bottom |
| `dimension/64` | oblivion | container: gap; Content: gap; container: padding top; container: padding bottom |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/2x-large` | oblivion | Page grid: gap; Content: gap; Top: gap; Features + links: gap; Left: gap |
| `space/gap/extra-large` | oblivion | Title and description: gap; Links: gap |
| `space/gap/large` | oblivion | Features: gap |
| `space/gap/medium` | oblivion | Header: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/large` | oblivion | container: padding left; container: padding right |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `typography/body/large/font-family` | oblivion | Features: font family; Oblivion DS is designed to be used with Oblivion and Vue. It comes with a set of components that are fully styled and accessible out of the box.: font family |
| `typography/body/large/font-size` | oblivion | Features: font size; Oblivion DS is designed to be used with Oblivion and Vue. It comes with a set of components that are fully styled and accessible out of the box.: font size |
| `typography/body/large/font-weight` | oblivion | Features: font weight; Oblivion DS is designed to be used with Oblivion and Vue. It comes with a set of components that are fully styled and accessible out of the box.: font weight |
| `typography/body/large/line-height` | oblivion | Features: line height; Oblivion DS is designed to be used with Oblivion and Vue. It comes with a set of components that are fully styled and accessible out of the box.: line height |
| `typography/display/medium/font-family` | oblivion | Kickstart with Oblivion DS in seconds: font family |
| `typography/display/medium/font-size` | oblivion | Kickstart with Oblivion DS in seconds: font size |
| `typography/display/medium/font-weight` | oblivion | Kickstart with Oblivion DS in seconds: font weight |
| `typography/display/medium/line-height` | oblivion | Kickstart with Oblivion DS in seconds: line height |
| `typography/heading/large/font-family` | oblivion | Kickstart with Oblivion DS in seconds: font family |
| `typography/heading/large/font-size` | oblivion | Kickstart with Oblivion DS in seconds: font size |
| `typography/heading/large/font-weight` | oblivion | Kickstart with Oblivion DS in seconds: font weight |
| `typography/heading/large/line-height` | oblivion | Kickstart with Oblivion DS in seconds: line height |

Text styles: `Oblivion/Body/Large`, `Oblivion/Display/Medium`, `Oblivion/Heading/Large` **[F]**

Built from: Button (12×), Page grid (6×), Slot (6×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Feature section](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3644-279361)
- Code: `import {FeatureSection} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
