---
component: Dialog
figma_page: "❖ Dialog"
component_sets: ["Dialog"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Dialog

A modal window that blocks the page until the user responds. **[P]**

> Figma description: *A dialog window that can be used to display a message or request user input.* **[F]**

## When to use

- Confirmations (especially destructive), short focused tasks, required decisions. **[P]**

From the usage notes already in Figma **[F]**:
- Complete focused tasks without distractions
- Make important decisions or confirmations
- View detailed information in context
- Enter data in a focused environment
- Respond to system alerts or prompts

## When not to use

- Long forms or complex flows (use a page or Side sheet). **[P]**
- Non-blocking information (use Popover, Toast or Alert). **[P]**

## Component rules

- Footer: at most one Filled Button; destructive = Danger Filled + Neutral Outlined Cancel; close = Neutral Link Square, top-right. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Header slot` | instance swap | component swap | Slot |
| `Body slot` | instance swap | component swap | Slot |
| `Footer slot` | instance swap | component swap | Slot |
| `Show header` | boolean | true / false | True |
| `Show body` | boolean | true / false | True |
| `Show footer` | boolean | true / false | True |
| `Show background` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 645x380): vertical auto layout
  - **HeaderSlot** (frame): vertical auto layout; props: shown by:Show header
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Header slot
  - **BodySlot** (frame): vertical auto layout; props: shown by:Show body
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Body slot
  - **FooterSlot** (frame): vertical auto layout; props: shown by:Show footer
    - **Slot** (instance): vertical auto layout; → Slot; props: swap:Footer slot

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border; Modal: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/canvas` | oblivion | container: fill; Modal: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `radius/container` | oblivion | Slot: corner radius; Modal: corner radius |
| `radius/control` | oblivion | container: corner radius |
| `space/gap/large` | oblivion | container: gap; Modal: gap |
| `space/inset/large` | oblivion | container: padding left; container: padding top; container: padding right; container: padding bottom; Modal: padding left |

Effect styles: `Oblivion/Elevation/Floating` **[F]**

Built from: Slot (6×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Header (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Dialog](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-71268)
- Code: `import {Dialog} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
