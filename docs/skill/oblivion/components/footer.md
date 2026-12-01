---
component: Footer
figma_page: "❖ Footer"
component_sets: ["Footer"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Footer

Page or site footer. **[P]**

> Figma description: *A responsive footer component.* **[F]**

## When to use

- Marketing and docs pages; rarely inside the app. **[P]**

From the usage notes already in Figma **[F]**:
- Access secondary navigation
- Find important links and information
- View legal content and policies
- Access contact information
- See site-wide relevant content

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show left slot` | boolean | true / false | True |
| `Show right slot` | boolean | true / false | True |
| `Default` | boolean | true / false | True |
| `Show top` | boolean | true / false | True |
| `Show bottom` | boolean | true / false | True |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |

## Anatomy (default variant)

- **Container** (component, 1440x80): horizontal auto layout
  - **LeftSlot** (frame): horizontal auto layout; props: shown by:Show left slot
    - **Copyright © 2025** (text): style Oblivion/Body/Medium
  - **Default** (frame): horizontal auto layout; props: shown by:Default
    - **Navigation menu** (instance): horizontal auto layout; → Navigation menu / Orientation=Horizontal, Highlight=False
  - **RightSlot** (frame): horizontal auto layout; props: shown by:Show right slot
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/text/tertiary` | oblivion | Copyright © 2025: text colour |
| `dimension/112` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/large` | oblivion | container: gap |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; Navigation menu: gap; RightSlot: gap |
| `space/inset/extra-large` | oblivion | container: padding top; container: padding bottom |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom |
| `typography/body/medium/font-family` | oblivion | Copyright © 2025: font family |
| `typography/body/medium/font-size` | oblivion | Copyright © 2025: font size |
| `typography/body/medium/font-weight` | oblivion | Copyright © 2025: font weight |
| `typography/body/medium/line-height` | oblivion | Copyright © 2025: line height |

Text styles: `Oblivion/Body/Medium` **[F]**

Built from: Button (6×), Navigation menu (2×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Footer](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3620-25846)
- Code: `import {Footer} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
