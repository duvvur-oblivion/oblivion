---
component: Header
figma_page: "❖ Header"
component_sets: ["Header"]
variants_total: 10
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Header

Responsive site header (logo, navigation, actions) for marketing/docs pages. **[P]**

> Figma description: *A responsive header component.* **[F]**

## When to use

- Websites and docs; in the app use Top bar. **[P]**

From the usage notes already in Figma **[F]**:
- Access primary navigation
- View brand identity
- Use main actions
- Navigate between sections
- Access key features

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

10 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show left slot` | boolean | true / false | True |
| `Title` | text | text | Oblivion DS |
| `Default` | boolean | true / false | True |
| `Show right slot` | boolean | true / false | True |
| `Mode` | variant | Desktop, Slideover, Mobile, Drawer, Modal | Desktop |
| `Appearance` | variant | Title, Logo | Title |

## Anatomy (default variant)

- **Container** (component, 1440x64): horizontal auto layout
  - **Oblivion DS** (text): props: shown by:Show left slot,text:Title; style Oblivion/Heading/Small
  - **Default** (frame): horizontal auto layout; props: shown by:Default
    - **Navigation menu** (instance): horizontal auto layout; → Navigation menu / Orientation=Horizontal, Highlight=False
  - **RightSlot** (frame): horizontal auto layout; props: shown by:Show right slot
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True; hidden by default
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True; hidden by default

## Look by Mode × Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Mode | Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Desktop | Title | — | `color/border/default` (mixedpx) | `color/text/primary` | — | 1 |
| Desktop | Logo | — | `color/border/default` (mixedpx) | — | — | 1 |
| Slideover | Logo | `color/surface/canvas` | — | — | — | 1 |
| Mobile | Logo | `color/surface/canvas` | — | — | — | 1 |
| Drawer | Title | — | — | `color/text/primary` | — | 1 |
| Drawer | Logo | — | — | — | — | 1 |
| Modal | Logo | `color/surface/canvas` | — | — | — | 1 |
| Modal | Title | `color/surface/canvas` | — | `color/text/primary` | — | 1 |
| Slideover | Title | `color/surface/canvas` | — | `color/text/primary` | — | 1 |
| Mobile | Title | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Header: border; container: border |
| `color/surface/canvas` | oblivion | container: fill; Dialog: fill |
| `color/surface/raised` | oblivion | Bottom sheet: fill |
| `color/surface/sunken` | oblivion | Side sheet: fill |
| `color/text/primary` | oblivion | Oblivion DS: text colour |
| `dimension/112` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/large` | oblivion | Dialog: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; RightSlot: gap; Navigation menu: gap |
| `space/inset/large` | oblivion | Header: padding left; Header: padding right; container: padding left; container: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom; Dialog: padding top |
| `typography/heading/small/font-family` | oblivion | Oblivion DS: font family |
| `typography/heading/small/font-size` | oblivion | Oblivion DS: font size |
| `typography/heading/small/font-weight` | oblivion | Oblivion DS: font weight |
| `typography/heading/small/line-height` | oblivion | Oblivion DS: line height |

Text styles: `Oblivion/Heading/Small` **[F]**

Built from: Button (28×), Oblivion Logo (5×), Navigation menu (2×), Side sheet (2×), Bottom sheet (2×), Dialog (2×) **[F]**

## Known issues

- 7 values without a token, e.g. Oblivion Logo: gap 7 without token (5×); Bottom sheet: padding 72 0 0 0 without token (2×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Header](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3622-16298)
- Code: `import {Header} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
