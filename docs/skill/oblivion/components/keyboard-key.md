---
component: Keyboard key
figma_page: "❖ Keyboard key"
component_sets: ["Keyboard key"]
variants_total: 135
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Keyboard key

Shows a keyboard key or shortcut. **[P]**

> Figma description: *A kbd element to display a keyboard key.* **[F]**

## When to use

- Shortcut hints in menus, tooltips, command palette. **[P]**

From the usage notes already in Figma **[F]**:
- View keyboard shortcuts
- Understand key combinations
- Follow keyboard instructions
- Reference system commands

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

135 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | Small, Medium, Large | Small |
| `Appearance` | variant | Outlined, Subtle, Filled | Outlined |
| `Label` | variant | ⌘, ⇧, ⌃, ⌥, ⎇, ⌦, ⌫, ⎋, ⇪, ↑, →, ↓, ←, ↖, ↘ | ⌘ |

## Anatomy (default variant)

- **Container** (component, 16x16): vertical auto layout
  - **⌘** (text): style none:SF Pro Regular 10

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Small | 16 | 0 4 0 4 | space/inset/extra-small | 0 | radius/control | `none:SF Pro Regular 10` |
| Medium | 20 | 0 4 0 4 | space/inset/extra-small | 0 | radius/control | `none:SF Pro Regular 11` |
| Large | 24 | 0 4 0 4 | space/inset/extra-small | 0 | radius/control | `none:SF Pro Regular 12` |

## Look by Appearance × Label

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Label | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Outlined | ⌘ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⌘ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⌘ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⇧ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⇧ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⇧ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⌃ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⌃ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⌃ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⌥ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⌥ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⌥ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⎇ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⎇ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⎇ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⌦ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⌦ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⌦ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⌫ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⌫ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⌫ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⎋ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⎋ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⎋ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ⇪ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ⇪ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ⇪ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ↑ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ↑ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ↑ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | → | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | → | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | → | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ↓ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ↓ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ↓ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ← | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ← | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ← | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ↖ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ↖ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ↖ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Outlined | ↘ | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | ↘ | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Filled | ↘ | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill; ⌘: text colour; ⇧: text colour; ⌃: text colour; ⌥: text colour |
| `color/surface/inverse` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/primary` | oblivion | ⌘: text colour; ⇧: text colour; ⌃: text colour; ⌥: text colour; ⎇: text colour |
| `color/text/secondary` | oblivion | ⌘: text colour; ⇧: text colour; ⌃: text colour; ⌥: text colour; ⎇: text colour |
| `radius/control` | oblivion | container: corner radius |
| `space/inset/extra-small` | oblivion | container: padding left; container: padding right |

Text styles:  **[F]**

## Known issues

- 135 values without a token, e.g. ⌘: text without a style (SF Pro Regular 10) (3×); ⇧: text without a style (SF Pro Regular 10) (3×); ⌃: text without a style (SF Pro Regular 10) (3×); ⌥: text without a style (SF Pro Regular 10) (3×); ⎇: text without a style (SF Pro Regular 10) (3×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Dropdown menu item (72), Tooltip (10), Page aside (2), Docs search button (2), Sidebar (2), Search button (2) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Keyboard key](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-71849)
- Code: `import {KeyboardKey} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/actions.tsx))
