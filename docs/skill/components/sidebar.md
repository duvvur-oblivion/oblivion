---
component: Sidebar
figma_page: "❖ Sidebar"
component_sets: ["Sidebar"]
variants_total: 5
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Sidebar

The app's main vertical navigation; resizable and collapsible. **[P]**

> Figma description: *A resizable and collapsible sidebar to display in a dashboard.* **[F]**

## When to use

- Primary navigation with 5+ destinations in desktop apps. **[P]**

From the usage notes already in Figma **[F]**:
- Maintain consistent navigation across dashboard views
- Access key sections and features from any page
- Organize hierarchical navigation structures
- Keep important actions persistently available

## When not to use

- Page-level filters (use Panel or Toolbar). **[P]**
- Fewer than 4 destinations (consider Tabs or Navigation menu). **[P]**
## Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Header slot` | instance swap | component swap | Oblivion Logo |
| `Mode` | variant | Sidebar, Modal, Slideover, Drawer | Sidebar |
| `Collapsible` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 254x800): vertical auto layout
  - **Header** (frame): vertical auto layout
    - **Oblivion Logo** (instance): horizontal auto layout; → Oblivion Logo; props: swap:Header slot
  - **Default** (frame): vertical auto layout
    - **Top** (frame): vertical auto layout
      - **Search button** (instance): vertical auto layout; → Search button
      - **Navigation menu** (instance): vertical auto layout; → Navigation menu / Orientation=Vertical, Highlight=False
    - **Navigation menu** (instance): vertical auto layout; → Navigation menu / Orientation=Vertical, Highlight=False
  - **Footer** (frame): vertical auto layout
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Avatar, Square=False

## Look by Mode × Collapsible

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Mode | Collapsible | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Sidebar | False | — | `color/border/default` (mixedpx) | — | — | 1 |
| Sidebar | True | — | `color/border/default` (mixedpx) | — | — | 1 |
| Modal | False | `color/surface/canvas` | `color/border/default` (1px) | — | Oblivion/Elevation/Floating | 1 |
| Slideover | False | `color/surface/sunken` | — | — | — | 1 |
| Drawer | False | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border; Footer: border; Header: border |
| `color/surface/canvas` | oblivion | container: fill; Slideover: fill |
| `color/surface/raised` | oblivion | Bottom sheet: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `dimension/20` | oblivion | Header: padding top; Header: padding bottom |
| `radius/control` | oblivion | Button / Neutral: corner radius; container: corner radius |
| `space/gap/small` | oblivion | Button / Neutral: gap; Header: gap |
| `space/inset/extra-large` | oblivion | Header: padding left; Header: padding right; Default: padding left; Default: padding right; Body: padding left |
| `space/inset/large` | oblivion | Default: padding left; Default: padding right; Footer: padding left; Footer: padding right |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Default: padding top; Default: padding bottom; Button / Neutral: padding left |

Effect styles: `Oblivion/Elevation/Floating` **[F]**

Built from: Navigation menu (6×), Oblivion Logo (4×), Button (4×), Search button (2×), Bottom sheet (1×) **[F]**

## Known issues

- 9 values without a token, e.g. Oblivion Logo: gap 5.8333330154418945 without token (3×); Header: padding 16 16 16 16 without token (2×); Top: gap 16 without token (2×); Oblivion Logo: gap 7 without token (1×); Bottom sheet: padding 200 0 0 0 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Sidebar](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3984-199993)
- Code: `import {Sidebar} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
