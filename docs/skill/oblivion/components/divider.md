---
component: Divider
figma_page: "❖ Divider"
component_sets: ["Divider"]
variants_total: 180
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Divider

A line that separates content. **[P]**

> Figma description: *Separates content horizontally or vertically.* **[F]**

## When to use

- Separating groups in menus, toolbars and long lists. **[P]**

From the usage notes already in Figma **[F]**:
- Visually divide content sections
- Create logical breaks in layouts
- Organize grouped content
- Establish visual hierarchy

## When not to use

- Separating every item (use spacing instead). **[P]**
## Properties

180 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Icon` | instance swap | component swap | home / Style=Linear |
| `Text` | text | text | This is a separator |
| `Intent` | variant | Neutral, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `Separator` | variant | Solid, Dashed, Dotted | Solid |
| `Slot` | variant | Avatar, Icon, Text | Avatar |

## Anatomy (default variant)

- **Container** (component, 600x20): horizontal auto layout
  - **Separator** (vector)
  - **Avatar** (instance): → Avatar / Size=2x small, Appearance=Photo, Status=None
  - **Separator** (vector)

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 20 | 0 0 0 0 | — | space/gap/medium | — | — |
| Small | 600 | 0 0 0 0 | — | space/gap/medium | — | — |
| Medium | 600 | 0 0 0 0 | — | space/gap/medium | — | — |
| Large | 600 | 0 0 0 0 | — | space/gap/medium | — | — |
| Extra large | 600 | 0 0 0 0 | — | space/gap/medium | — | — |

## Look by Intent × Separator

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Separator | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Solid | — | — | — | — | 1 |
| Accent | Solid | — | — | — | — | 1 |
| Neutral | Dashed | — | — | — | — | 1 |
| Neutral | Dotted | — | — | — | — | 1 |
| Accent | Dashed | — | — | — | — | 1 |
| Accent | Dotted | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Separator: border |
| `color/border/default` | oblivion | Separator: border |
| `color/text/secondary` | oblivion | This is a separator: text colour |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/medium` | oblivion | container: gap |
| `typography/body/medium/font-family` | oblivion | This is a separator: font family |
| `typography/body/medium/font-size` | oblivion | This is a separator: font size |
| `typography/body/medium/font-weight` | oblivion | This is a separator: font weight |
| `typography/body/medium/line-height` | oblivion | This is a separator: line height |

Text styles: `Oblivion/Body/Medium` **[F]**

Built from: Avatar (60×), home (60×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Pricing plan (16), Pricing plans (6) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Divider](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1705-24026)
- Code: `import {Divider} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/actions.tsx))
