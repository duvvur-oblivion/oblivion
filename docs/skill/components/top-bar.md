---
component: Top bar
figma_page: "❖ Top bar"
component_sets: ["Top bar"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Top bar

The app's top navigation bar in dashboard layouts (title, search, actions, account). **[P]**

> Figma description: *A responsive navbar to display in a dashboard.* **[F]**

## When to use

- Top of every app screen; once per screen. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate between key dashboard sections
- Access important user settings and controls
- Monitor notifications and alerts

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**

## Component rules

- Contains global actions only; page actions go in Page header or Toolbar. **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title` | text | text | Inbox |
| `Show badge` | boolean | true / false | True |
| `Show default slot` | boolean | true / false | True |
| `Show right slot` | boolean | true / false | True |
| `Default slot` | instance swap | component swap | Slot |
| `Right slot` | instance swap | component swap | Slot |

## Anatomy (default variant)

- **Container** (component, 732x64): horizontal auto layout
  - **LeftSlot** (frame): horizontal auto layout
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Small, State=Default, Slot=Icon, Square=True
    - **Inbox** (text): props: text:Title; style Oblivion/Body/Large
    - **Badge** (instance): horizontal auto layout; → Badge / Intent=Accent, Appearance=Subtle, Size=Medium, Fully rounded=False; props: shown by:Show badge
  - **Slots** (frame): horizontal auto layout
    - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show default slot,swap:Default slot
    - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show right slot,swap:Right slot

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/subtle` | oblivion | Badge: fill; Badge: border |
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | Inbox: text colour |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius; Badge: corner radius |
| `space/gap/extra-small` | oblivion | Badge: gap |
| `space/gap/small` | oblivion | LeftSlot: gap; Button / Neutral: gap; Slots: gap |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | Badge: padding top; Badge: padding bottom |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom; Badge: padding left |
| `typography/body/large/font-family` | oblivion | Inbox: font family |
| `typography/body/large/font-size` | oblivion | Inbox: font size |
| `typography/body/large/font-weight` | oblivion | Inbox: font weight |
| `typography/body/large/line-height` | oblivion | Inbox: line height |

Text styles: `Oblivion/Body/Large` **[F]**

Built from: Slot (2×), Button (1×), Badge (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Top bar](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3975-15941)
- Code: `import {TopBar} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
