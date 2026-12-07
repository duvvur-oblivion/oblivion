---
component: Command palette
figma_page: "❖ Command palette"
component_sets: ["Command palette"]
variants_total: 3
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Command palette

A searchable list of commands and destinations opened with a shortcut (Cmd/Ctrl+K). **[P]**

> Figma description: *A command palette to search and execute commands with full-text search.* **[F]**

## When to use

- Power-user navigation and actions across the app. **[P]**

From the usage notes already in Figma **[F]**:
- Quickly access application features
- Search through available commands
- Navigate complex interfaces efficiently
- Execute actions without menu navigation
- Access keyboard-first interactions

## When not to use

- As the only way to reach a feature. **[P]**
## Properties

3 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Open` | variant | Drawer, Modal, Default | Modal |

## Anatomy (default variant)

- **Container** (component, 1440x800)
  - **CommandPalette** (frame): vertical auto layout
    - **Text field / Plain** (instance): horizontal auto layout; → Text field / Plain / Intent=Neutral, Size=Medium, State=Default, Leading content=Icon, Trailing content=None
    - **Container1** (frame): vertical auto layout
      - **Title** (frame): horizontal auto layout
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
    - **Container2** (frame): vertical auto layout
      - **Title** (frame): horizontal auto layout
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
      - **Command palette item** (instance): horizontal auto layout; → Command palette item / State=Default, Leading content=Icon, Trailing content=None
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True

## Look by Open

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Open | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Drawer | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Modal | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Default | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Text field / Plain: border; Container1: border; CommandPalette: border; Drawer: border; container: border |
| `color/surface/canvas` | oblivion | CommandPalette: fill; Drawer: fill; container: fill |
| `color/surface/hover` | oblivion | Drawer: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/text/primary` | oblivion | Label: text colour |
| `radius/container` | oblivion | container: corner radius |
| `radius/control` | oblivion | Command palette item: corner radius; Button / Neutral: corner radius; Text field / Plain: corner radius; CommandPalette: corner radius |
| `radius/pill` | oblivion | Drawer: corner radius |
| `space/gap/small` | oblivion | Command palette item: gap; Text field / Plain: gap; Button / Neutral: gap |
| `space/inset/extra-small` | oblivion | Container1: padding left; Container1: padding top; Container1: padding right; Container1: padding bottom; Container2: padding left |
| `space/inset/large` | oblivion | Drawer: padding top; Drawer: padding bottom |
| `space/inset/medium` | oblivion | Text field / Plain: padding left; Text field / Plain: padding right |
| `space/inset/small` | oblivion | Command palette item: padding left; Command palette item: padding top; Command palette item: padding right; Command palette item: padding bottom; Title: padding left |
| `typography/label/medium/font-family` | oblivion | Label: font family |
| `typography/label/medium/font-size` | oblivion | Label: font size |
| `typography/label/medium/font-weight` | oblivion | Label: font weight |
| `typography/label/medium/line-height` | oblivion | Label: line height |
| `external variable (not in this file)` | external | Drawer: corner radius |

Text styles: `Oblivion/Label/Medium` **[F]**

Effect styles: `Oblivion/Elevation/Raised`, `Oblivion/Elevation/Raised` **[F]**

Built from: Command palette item (36×), Text field (3×), Button (2×) **[F]**

## Known issues

- 2 bindings still point to **external variables that are not in this file**. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Docs search (1), Search dialog (1) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Command palette](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1717-40351)
- Code: `import {CommandPalette} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
