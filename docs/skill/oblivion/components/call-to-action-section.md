---
component: Call-to-action section
figma_page: "❖ Call-to-action section"
component_sets: ["Call-to-action section"]
variants_total: 40
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Call-to-action section

A page section pushing one main action. **[P]**

> Figma description: *A call to action section to display in your pages.* **[F]**

## When to use

- End of marketing pages. **[P]**

From the usage notes already in Figma **[F]**:
- Convert visitors into actions
- Highlight key offerings
- Drive user engagement
- Showcase important messages
- Generate leads or signups

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**

## Component rules

- One Primary Filled Button per section. **[P]**
## Properties

40 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title` | text | text | Trusted and supported by our amazing community |
| `Description` | text | text | We've built a strong, lasting partnership. Their trust is 
our driving force, propelling us towards shared success. |
| `Show description` | boolean | true / false | True |
| `Show links` | boolean | true / false | True |
| `Show slot` | boolean | true / false | True |
| `Slot` | instance swap | component swap | Slot |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |
| `Appearance` | variant | Naked, Outlined, Filled, Soft, Subtle | Naked |
| `Orientation` | variant | Vertical, Horizontal | Vertical |
| `Reverse` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 741x813): vertical auto layout
  - **Content** (frame): vertical auto layout
    - **Title and description** (frame): vertical auto layout
      - **Trusted and supported by our amazing community** (text): props: text:Title; style Oblivion/Heading/Large
      - **We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Large
    - **Links** (frame): horizontal auto layout; props: shown by:Show links
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Filled, Size=Large, State=Default, Slot=Icon, Square=False
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Subtle, Size=Large, State=Default, Slot=Icon, Square=False
  - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show slot,swap:Slot

## Look by Appearance × Reverse

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Reverse | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Naked | False | — | — | `color/text/primary` | — | 1 |
| Outlined | False | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Filled | False | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Naked | True | — | — | `color/text/primary` | — | 1 |
| Outlined | True | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Filled | True | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Soft | True | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Subtle | True | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Soft | False | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Subtle | False | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Button / Neutral: border; Slot: border |
| `color/surface/canvas` | oblivion | container: fill; Trusted and supported by our amazing community: text colour |
| `color/surface/inverse` | oblivion | Button / Neutral: fill; container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Button / Neutral: fill; Slot: fill |
| `color/text/placeholder` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: text colour |
| `color/text/primary` | oblivion | Trusted and supported by our amazing community: text colour |
| `color/text/secondary` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: text colour |
| `color/text/tertiary` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: text colour |
| `dimension/64` | oblivion | container: gap; container: padding left; container: padding right |
| `dimension/96` | oblivion | container: padding top; container: padding bottom |
| `radius/card` | oblivion | container: corner radius |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/2x-large` | oblivion | Content: gap; container: gap |
| `space/gap/extra-large` | oblivion | Title and description: gap |
| `space/gap/medium` | oblivion | Links: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/3x-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding right |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `typography/body/large/font-family` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: font family |
| `typography/body/large/font-size` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: font size |
| `typography/body/large/font-weight` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: font weight |
| `typography/body/large/line-height` | oblivion | We've built a strong, lasting partnership. Their trust is our driving force, propelling us towards shared success.: line height |
| `typography/heading/large/font-family` | oblivion | Trusted and supported by our amazing community: font family |
| `typography/heading/large/font-size` | oblivion | Trusted and supported by our amazing community: font size |
| `typography/heading/large/font-weight` | oblivion | Trusted and supported by our amazing community: font weight |
| `typography/heading/large/line-height` | oblivion | Trusted and supported by our amazing community: line height |

Text styles: `Oblivion/Heading/Large`, `Oblivion/Body/Large` **[F]**

Built from: Button (80×), Slot (40×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Call-to-action section](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3762-87007)
- Code: `import {CallToActionSection} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
