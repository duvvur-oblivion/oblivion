---
component: Panel
figma_page: "❖ Panel"
component_sets: ["Panel"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Panel

A resizable column of a dashboard layout. **[P]**

> Figma description: *A resizable panel to display in a dashboard.* **[F]**

## When to use

- Main content and secondary columns in app layouts. **[P]**

From the usage notes already in Figma **[F]**:
- Group related content in distinct sections
- Display focused workspace areas
- Create organized content containers

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show body` | boolean | true / false | True |
| `Show footer` | boolean | true / false | True |
| `Show header` | boolean | true / false | True |
| `Body slot` | instance swap | component swap | Slot |
| `Footer slot` | instance swap | component swap | Slot |
| `Title` | text | text | Inbox |

## Anatomy (default variant)

- **Container** (component, 252x582): vertical auto layout
  - **Header** (frame): horizontal auto layout; props: shown by:Show header
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Small, State=Default, Slot=Icon, Square=True
    - **Inbox** (text): props: text:Title; style Oblivion/Body/Large
  - **Container** (frame): vertical auto layout
    - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show body,swap:Body slot
    - **Slot** (instance): vertical auto layout; → Slot; props: shown by:Show footer,swap:Footer slot

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border; Header: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | Inbox: text colour |
| `radius/container` | oblivion | Slot: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/small` | oblivion | Header: gap; Button / Neutral: gap |
| `space/inset/extra-large` | oblivion | Header: padding left; Header: padding right; Container: padding left; Container: padding top; Container: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom |
| `typography/body/large/font-family` | oblivion | Inbox: font family |
| `typography/body/large/font-size` | oblivion | Inbox: font size |
| `typography/body/large/font-weight` | oblivion | Inbox: font weight |
| `typography/body/large/line-height` | oblivion | Inbox: line height |

Text styles: `Oblivion/Body/Large` **[F]**

Built from: Slot (2×), Button (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Panel](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3979-24542)
- Code: `import {Panel} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
