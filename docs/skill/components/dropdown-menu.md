---
component: Dropdown menu
figma_page: "❖ Dropdown menu"
component_sets: ["Dropdown menu"]
variants_total: 100
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Dropdown menu

A list of actions or links that opens from a trigger. **[P]**

> Figma description: *A menu to display actions when clicking on an element.* **[F]**

## When to use

- Secondary actions ('More' menu), account menus, sort options. **[P]**

From the usage notes already in Figma **[F]**:
- Access additional options or actions
- Navigate through hierarchical menus
- Organize commands in a space-efficient way

## When not to use

- Choosing a form value (use Select). **[P]**
- Primary actions (show them as Buttons). **[P]**

## Component rules

- Destructive items last, separated by a Divider. **[P]**
## Properties

100 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Open` | boolean | true / false | True |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra large |
| `Appearance` | variant | Button, Avatar | Button |
| `Alignment` | variant | Bottom-start, Top-start, Right, Left, Bottom-end | Bottom-start |
| `Show arrow` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 98x40): vertical auto layout
  - **Button + arrow** (frame): vertical auto layout
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra large, State=Default, Slot=Icon, Square=False
    - **Arrow** (vector): props: shown by:Open
  - **DropdownMenu** (frame): vertical auto layout; props: shown by:Open
    - **Container** (frame): vertical auto layout
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
    - **Container** (frame): vertical auto layout
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
    - **Container** (frame): vertical auto layout
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
    - **Container** (frame): vertical auto layout
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default
      - **Dropdown menu item** (instance): horizontal auto layout; → Dropdown menu item / Size=Extra large, State=Default, Leading content=Icon, Trailing content=None; hidden by default

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 0 0 0 0 | — | 0 | — | — |
| Small | 28 | 0 0 0 0 | — | 0 | — | — |
| Medium | 32 | 0 0 0 0 | — | 0 | — | — |
| Large | 36 | 0 0 0 0 | — | 0 | — | — |
| Extra large | 40 | 0 0 0 0 | — | 0 | — | — |

## Look by Appearance × Alignment

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Alignment | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Button | Bottom-start | — | — | — | — | 1 |
| Button | Top-start | — | — | — | — | 1 |
| Button | Right | — | — | — | — | 1 |
| Button | Left | — | — | — | — | 1 |
| Button | Bottom-end | — | — | — | — | 1 |
| Avatar | Bottom-start | — | — | — | — | 1 |
| Avatar | Top-start | — | — | — | — | 1 |
| Avatar | Right | — | — | — | — | 1 |
| Avatar | Left | — | — | — | — | 1 |
| Avatar | Bottom-end | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Container: border; DropdownMenu: border; Arrow: fill |
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/surface/canvas` | oblivion | DropdownMenu: fill; Button / Neutral: fill |
| `radius/control` | oblivion | Dropdown menu item: corner radius; DropdownMenu: corner radius; Button / Neutral: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Dropdown menu item: gap; Button / Neutral: gap |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | Dropdown menu item: gap; container: gap; Button / Neutral: gap; Avatar + arrow: gap; Button + arrow: gap |
| `space/inset/extra-small` | oblivion | Container: padding left; Container: padding top; Container: padding right; Container: padding bottom; Dropdown menu item: padding left |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Dropdown menu item: padding left; Dropdown menu item: padding top; Dropdown menu item: padding right; Dropdown menu item: padding bottom; Button / Neutral: padding top |

Effect styles: `Oblivion/Elevation/Floating`, `style?` **[F]**

Built from: Dropdown menu item (1200×), Button (50×), Avatar (50×) **[F]**

## Known issues

- 7 values without a token, e.g. Button + arrow: gap 8 without token (5×); Avatar + arrow: gap 8 without token (2×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Breadcrumb  (10) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Dropdown menu](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1717-7787)
- Code: `import {DropdownMenu} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
