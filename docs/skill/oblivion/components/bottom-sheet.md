---
component: Bottom sheet
figma_page: "❖ Bottom sheet"
component_sets: ["Bottom sheet"]
variants_total: 8
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Bottom sheet

A panel that slides up from the bottom. **[P]**

> Figma description: *A drawer that smoothly slides in & out of the screen.* **[F]**

## When to use

- Mobile-sized layouts: extra actions or details without leaving the screen. **[P]**

From the usage notes already in Figma **[F]**:
- Access secondary content without leaving the current context
- View or edit details in a side panel
- Perform actions while maintaining context

## When not to use

- Desktop layouts (use Dialog, Popover or Side sheet). **[P]**
## Properties

8 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show buttons` | boolean | true / false | True |
| `Title` | text | text | This is a title |
| `Show description` | boolean | true / false | True |
| `Description` | text | text | This is a description |
| `Container slot` | instance swap | component swap | Slot |
| `Show handle` | boolean | true / false | True |
| `Show heading` | boolean | true / false | True |
| `Direction` | variant | Bottom, Right, Left, Top | Bottom |
| `Show overlay` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 1440x800): vertical auto layout
  - **Drawer** (frame): vertical auto layout
    - **Handle** (frame): vertical auto layout; props: shown by:Show handle
      - **Handle** (rectangle)
    - **Container** (frame): vertical auto layout
      - **Title + Description** (frame): vertical auto layout; props: shown by:Show heading
      - **Slot** (instance): vertical auto layout; → Slot; props: swap:Container slot
      - **Buttons** (frame): vertical auto layout; props: shown by:Show buttons

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Drawer: border |
| `color/border/strong` | oblivion | Slot: border; Button / Neutral: border |
| `color/surface/canvas` | oblivion | Drawer: fill; Button / Neutral: fill |
| `color/surface/hover` | oblivion | Handle: fill |
| `color/surface/inverse` | oblivion | Button / Neutral: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | This is a title: text colour |
| `color/text/tertiary` | oblivion | This is a description: text colour |
| `radius/container` | oblivion | Slot: corner radius; Drawer: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `radius/pill` | oblivion | Handle: corner radius |
| `space/gap/extra-small` | oblivion | Title + Description: gap |
| `space/gap/large` | oblivion | Container: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; Buttons: gap |
| `space/inset/2x-large` | oblivion | Container: padding bottom |
| `space/inset/large` | oblivion | Handle: padding top; Handle: padding bottom; Container: padding left; Container: padding right; Container: padding top |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `typography/body/large/font-family` | oblivion | This is a title: font family |
| `typography/body/large/font-size` | oblivion | This is a title: font size |
| `typography/body/large/font-weight` | oblivion | This is a title: font weight |
| `typography/body/large/line-height` | oblivion | This is a title: line height |
| `typography/body/medium/font-family` | oblivion | This is a description: font family |
| `typography/body/medium/font-size` | oblivion | This is a description: font size |
| `typography/body/medium/font-weight` | oblivion | This is a description: font weight |
| `typography/body/medium/line-height` | oblivion | This is a description: line height |
| `external variable (not in this file)` | external | Drawer: corner radius |

Text styles: `Oblivion/Body/Large`, `Oblivion/Body/Medium` **[F]**

Built from: Button (16×), Slot (8×) **[F]**

## Known issues

- 6 bindings still point to **external variables that are not in this file**. Agents must not copy these values. **[!]**
- 9 values without a token, e.g. Container: gap 16 without token (4×); Drawer: padding 16 0 0 0 without token (2×); container: padding 200 0 0 0 without token (1×); container: padding 0 0 200 0 without token (1×); container: gap 10 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Header (2), Sidebar (1) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Bottom sheet](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1717-39905)
- Code: `import {BottomSheet} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
