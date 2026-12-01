---
component: Page feature
figma_page: "❖ Page feature"
component_sets: ["Page feature"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Page feature

One feature item (icon, title, text). **[P]**

> Figma description: *A component to showcase key features of your application.* **[F]**

## When to use

- Inside Feature section. **[P]**

From the usage notes already in Figma **[F]**:
- Highlight key product features
- Showcase important information
- Present section introductions
- Display value propositions
- Explain core benefits

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show icon` | boolean | true / false | True |
| `Icon` | instance swap | component swap | shapes / Style=Linear |
| `Title` | text | text | Title |
| `Description` | text | text | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec |
| `Show description` | boolean | true / false | True |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |

## Anatomy (default variant)

- **Container** (component, 400x88): horizontal auto layout
  - **LeadingIcon** (frame): horizontal auto layout; props: shown by:Show icon
    - **shapes** (instance): → shapes / Style=Linear; props: swap:Icon
  - **Title and description** (frame): vertical auto layout
    - **Title** (text): props: text:Title; style Oblivion/Body/Large
    - **Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Medium

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/text/primary` | oblivion | Title: text colour |
| `color/text/tertiary` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec: text colour |
| `space/gap/extra-small` | oblivion | Title and description: gap |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/extra-small` | oblivion | LeadingIcon: padding left; LeadingIcon: padding top; LeadingIcon: padding right; LeadingIcon: padding bottom |
| `typography/body/large/font-family` | oblivion | Title: font family |
| `typography/body/large/font-size` | oblivion | Title: font size |
| `typography/body/large/font-weight` | oblivion | Title: font weight |
| `typography/body/large/line-height` | oblivion | Title: line height |
| `typography/body/medium/font-family` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec: font family |
| `typography/body/medium/font-size` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec: font size |
| `typography/body/medium/font-weight` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec: font weight |
| `typography/body/medium/line-height` | oblivion | Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec: line height |

Text styles: `Oblivion/Body/Large`, `Oblivion/Body/Medium` **[F]**

Built from: shapes (2×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Feature section (30), Page grid (20) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Page feature](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3682-80068)
- Code: `import {PageFeature} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
