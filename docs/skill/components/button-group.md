---
component: Button group
figma_page: "❖ Button group"
component_sets: ["Button group"]
variants_total: 20
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Button group

Several buttons joined into one control. **[P]**

> Figma description: *Group multiple button-like elements together.* **[F]**

## When to use

- Closely related actions or a compact toggle set (view switch, text alignment). **[P]**

From the usage notes already in Figma **[F]**:
- Combine input fields with action buttons
- Toggle between different states or views
- Handle search or filter combinations

## When not to use

- Unrelated actions (place separate Buttons with space/gap/small). **[P]**
- Choosing one value in a form (use Radio group or Tabs). **[P]**
## Properties

20 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Appearance` | variant | Buttons, Input + button | Buttons |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |

## Anatomy (default variant)

- **Container** (component, 163x24): horizontal auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False; hidden by default
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False; hidden by default
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False; hidden by default
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 0 0 0 0 | — | -1 | — | — |
| Small | 32 | 0 0 0 0 | — | -1 | — | — |
| Medium | 36 | 0 0 0 0 | — | -1 | — | — |
| Large | 36 | 0 0 0 0 | — | -1 | — | — |
| Extra large | 40 | 0 0 0 0 | — | -1 | — | — |

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Buttons | — | — | — | — | 1 |
| Input + button | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/surface/canvas` | oblivion | Button / Neutral: fill |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Neutral: padding left; Button / Neutral: padding right |

Built from: Button (35×), Input (10×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Button group](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1762-39292)
- Code: `import {ButtonGroup} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/actions.tsx))
