---
component: Hero section
figma_page: "❖ Hero section"
component_sets: ["Hero section"]
variants_total: 4
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Hero section

The large opening section of a marketing page. **[P]**

> Figma description: *A responsive hero for your pages.* **[F]**

## When to use

- Landing pages; once per page. **[P]**

From the usage notes already in Figma **[F]**:
- Create impactful page introductions
- Display main value propositions
- Showcase primary content
- Present landing page headlines
- Highlight key messages

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

4 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show headline` | boolean | true / false | True |
| `Title` | text | text | The ultimate Vue UI library |
| `Show description` | boolean | true / false | True |
| `Description` | text | text | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications. |
| `Show links` | boolean | true / false | True |
| `Show slot` | boolean | true / false | True |
| `Slot` | instance swap | component swap | Slot |
| `Orientation` | variant | Vertical, Horizontal | Vertical |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |

## Anatomy (default variant)

- **Container** (component, 1440x1353): vertical auto layout
  - **Top** (frame): vertical auto layout
    - **Badge** (instance): horizontal auto layout; → Badge / Intent=Accent, Appearance=Subtle, Size=Medium, Fully rounded=True; props: shown by:Show headline
    - **Content** (frame): vertical auto layout
      - **Title and description** (frame): vertical auto layout
      - **Links** (frame): horizontal auto layout; props: shown by:Show links
  - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show slot,swap:Slot

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Button / Primary: fill |
| `color/accent/subtle` | oblivion | Badge: fill; Badge: border |
| `color/border/strong` | oblivion | Button / Neutral: border; Slot: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | The ultimate Vue UI library: text colour |
| `color/text/tertiary` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: text colour |
| `dimension/112` | oblivion | container: padding left; container: padding right |
| `dimension/128` | oblivion | container: padding top; container: padding bottom |
| `dimension/40` | oblivion | Content: gap |
| `dimension/64` | oblivion | container: gap |
| `dimension/96` | oblivion | container: gap; container: padding top; container: padding bottom |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Primary: corner radius; Button / Neutral: corner radius |
| `radius/pill` | oblivion | Badge: corner radius |
| `space/gap/extra-large` | oblivion | Title and description: gap; Links: gap |
| `space/gap/extra-small` | oblivion | Badge: gap |
| `space/gap/large` | oblivion | Top: gap |
| `space/gap/small` | oblivion | Button / Primary: gap; Button / Neutral: gap |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | Badge: padding top; Badge: padding bottom |
| `space/inset/medium` | oblivion | Button / Primary: padding left; Button / Primary: padding right; Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Badge: padding left; Badge: padding right; Button / Primary: padding top; Button / Primary: padding bottom; Button / Neutral: padding top |
| `typography/body/large/font-family` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: font family |
| `typography/body/large/font-size` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: font size |
| `typography/body/large/font-weight` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: font weight |
| `typography/body/large/line-height` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: line height |
| `typography/display/large/font-family` | oblivion | The ultimate Vue UI library: font family |
| `typography/display/large/font-size` | oblivion | The ultimate Vue UI library: font size |
| `typography/display/large/font-weight` | oblivion | The ultimate Vue UI library: font weight |
| `typography/display/large/line-height` | oblivion | The ultimate Vue UI library: line height |
| `typography/display/medium/font-family` | oblivion | The ultimate Vue UI library: font family |
| `typography/display/medium/font-size` | oblivion | The ultimate Vue UI library: font size |
| `typography/display/medium/font-weight` | oblivion | The ultimate Vue UI library: font weight |
| `typography/display/medium/line-height` | oblivion | The ultimate Vue UI library: line height |
| `typography/heading/small/font-family` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: font family |
| `typography/heading/small/font-size` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: font size |
| `typography/heading/small/font-weight` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: font weight |
| `typography/heading/small/line-height` | oblivion | A comprehensive, Oblivion-integrated UI library providing a rich set of fully-styled, accessible and highly customizable components for building modern web applications.: line height |

Text styles: `Oblivion/Display/Large`, `Oblivion/Heading/Small`, `Oblivion/Display/Medium`, `Oblivion/Body/Large` **[F]**

Built from: Button (8×), Badge (4×), Slot (4×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Hero section](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3685-48287)
- Code: `import {HeroSection} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
