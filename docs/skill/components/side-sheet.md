---
component: Side sheet
figma_page: "❖ Side sheet"
component_sets: ["Side sheet"]
variants_total: 8
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Side sheet

A panel that slides in from the side over the page. **[P]**

> Figma description: *A dialog that slides in from any side of the screen.* **[F]**

## When to use

- Details, editing or filters for an item while keeping the list visible. **[P]**

From the usage notes already in Figma **[F]**:
- Access secondary content while maintaining context
- View details without leaving the current page
- Complete tasks in a side panel
- Access tools or controls

## When not to use

- Short confirmations (use Dialog). **[P]**
## Properties

8 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Body slot` | instance swap | component swap | Slot |
| `Footer slot` | instance swap | component swap | Slot |
| `Appearance` | variant | Right, Left, Top, Bottom | Bottom |
| `Show overlay` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 1440x800): vertical auto layout
  - **Slideover** (frame): vertical auto layout
    - **Header** (frame): horizontal auto layout
      - **Title and description** (frame): vertical auto layout
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True
    - **Body** (frame): horizontal auto layout
      - **Slot** (instance): vertical auto layout; → Slot; props: swap:Body slot
    - **Footer** (frame): horizontal auto layout
      - **Slot** (instance): vertical auto layout; → Slot; props: swap:Footer slot

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Right | `color/surface/sunken` | — | `color/text/primary` | — | 1 |
| Left | `color/surface/sunken` | — | `color/text/primary` | — | 1 |
| Top | `color/surface/sunken` | — | `color/text/primary` | — | 1 |
| Bottom | `color/surface/sunken` | — | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Header: border; Footer: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/canvas` | oblivion | Slideover: fill |
| `color/surface/sunken` | oblivion | Slot: fill; container: fill |
| `color/text/primary` | oblivion | Title: text colour |
| `color/text/tertiary` | oblivion | This is a description.: text colour |
| `dimension/20` | oblivion | Header: padding top; Header: padding bottom |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/extra-small` | oblivion | Title and description: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/extra-large` | oblivion | Header: padding left; Header: padding right; Body: padding left; Body: padding top; Body: padding right |
| `space/inset/large` | oblivion | Footer: padding top; Footer: padding bottom |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom |
| `typography/body/large/font-family` | oblivion | Title: font family |
| `typography/body/large/font-size` | oblivion | Title: font size |
| `typography/body/large/font-weight` | oblivion | Title: font weight |
| `typography/body/large/line-height` | oblivion | Title: line height |
| `typography/body/medium/font-family` | oblivion | This is a description.: font family |
| `typography/body/medium/font-size` | oblivion | This is a description.: font size |
| `typography/body/medium/font-weight` | oblivion | This is a description.: font weight |
| `typography/body/medium/line-height` | oblivion | This is a description.: line height |

Text styles: `Oblivion/Body/Large`, `Oblivion/Body/Medium` **[F]**

Effect styles: `Oblivion/Elevation/Floating` **[F]**

Built from: Slot (16×), Button (8×) **[F]**

## Known issues

- 2 values without a token, e.g. container: padding 0 0 384 0 without token (1×); container: padding 384 0 0 0 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Header (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Side sheet](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1719-6414)
- Code: `import {SideSheet} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
