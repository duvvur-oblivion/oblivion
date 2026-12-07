---
component: Tooltip
figma_page: "❖ Tooltip"
component_sets: ["Tooltip"]
variants_total: 5
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Tooltip

A short label on hover or focus. **[P]**

> Figma description: *A popup that reveals information when hovering over an element.* **[F]**

## When to use

- Naming icon-only buttons; brief hints. **[P]**

From the usage notes already in Figma **[F]**:
- Get additional information about elements
- View brief explanations or hints
- Understand icon meanings
- Learn about available actions
- See extended labels

## When not to use

- Essential information or interactive content (use Popover). **[P]**
## Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Label` | text | text | Tooltip example ·  |
| `Arrow placement` | variant | None, Left, Right, Bottom, Top | None |

## Anatomy (default variant)

- **Container** (component, 151x24): horizontal auto layout
  - **Tooltip example ·** (text): props: text:Label; style Oblivion/Body/Small
  - **Kbd** (frame): horizontal auto layout
    - **Keyboard key** (instance): vertical auto layout; → Keyboard key / Size=Small, Appearance=Outlined, Label=⌘
    - **Keyboard key** (instance): vertical auto layout; → Keyboard key / Size=Small, Appearance=Outlined, Label=⌘

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Tooltip: border; container: border |
| `color/border/strong` | oblivion | Keyboard key: border |
| `color/surface/canvas` | oblivion | Keyboard key: fill; Tooltip: fill; container: fill |
| `color/surface/hover` | oblivion | Arrow: fill |
| `color/text/primary` | oblivion | Tooltip example ·: text colour |
| `radius/control` | oblivion | Keyboard key: corner radius; container: corner radius |
| `radius/fine` | oblivion | Arrow: corner radius |
| `radius/small` | oblivion | Tooltip: corner radius |
| `space/inset/extra-small` | oblivion | Keyboard key: padding left; Keyboard key: padding right |
| `typography/body/small/font-family` | oblivion | Tooltip example ·: font family |
| `typography/body/small/font-size` | oblivion | Tooltip example ·: font size |
| `typography/body/small/font-weight` | oblivion | Tooltip example ·: font weight |
| `typography/body/small/line-height` | oblivion | Tooltip example ·: line height |

Text styles: `Oblivion/Body/Small` **[F]**

Effect styles: `Oblivion/Elevation/Raised` **[F]**

Built from: Keyboard key (10×) **[F]**

## Known issues

- 15 values without a token, e.g. Kbd: gap 2 without token (5×); Tooltip: padding 4 8 4 8 without token (4×); Tooltip: gap 4 without token (4×); container: padding 4 8 4 8 without token (1×); container: gap 4 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Tooltip](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1815-29303)
- Code: `import {Tooltip} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/feedback.tsx))
