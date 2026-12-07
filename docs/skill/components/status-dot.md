---
component: Status dot
figma_page: "❖ Status dot"
component_sets: ["Status dot"]
variants_total: 108
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Status dot

A small dot (optionally with a number) showing status or an unread count on another element. **[P]**

> Figma description: *An indicator of a numeric value or a state.* **[F]**

## When to use

- Presence (online), unread counts on icons or avatars. **[P]**

From the usage notes already in Figma **[F]**:
- Display selected filters or tags
- Show compact status indicators
- Display multiple selections in limited space

## When not to use

- Status with text (use Badge). **[P]**
## Properties

108 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Label` | text | text | Label |
| `Intent` | variant | Accent, Secondary, Success, Info, Warning, Danger | Accent |
| `Size` | variant | 3x small, 2x small, Extra small, Small, Medium, Large, Extra large, 2x large, 3x large | 3x small |
| `Show label` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 4x4)

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| 3x small | 4 | — | — | — | radius/pill | — |
| 2x small | 5 | — | — | — | radius/pill | — |
| Extra small | 6 | — | — | — | radius/pill | — |
| Small | 7 | — | — | — | radius/pill | — |
| Medium | 8 | — | — | — | radius/pill | — |
| Large | 9 | — | — | — | radius/pill | — |
| Extra large | 10 | — | — | — | radius/pill | — |
| 2x large | 11 | — | — | — | radius/pill | — |
| 3x large | 12 | — | — | — | radius/pill | — |

## Look by Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Accent | `color/accent/default` | `color/surface/canvas` (1px) | — | — | 1 |
| Secondary | `color/text/secondary` | `color/surface/canvas` (1px) | — | — | 1 |
| Success | `color/feedback/success/fill` | `color/surface/canvas` (1px) | — | — | 1 |
| Info | `color/feedback/info/fill` | `color/surface/canvas` (1px) | — | — | 1 |
| Warning | `color/feedback/warning/fill` | `color/surface/canvas` (1px) | — | — | 1 |
| Danger | `color/feedback/danger/fill` | `color/surface/canvas` (1px) | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: fill |
| `color/feedback/danger/fill` | oblivion | container: fill |
| `color/feedback/info/fill` | oblivion | container: fill |
| `color/feedback/success/fill` | oblivion | container: fill |
| `color/feedback/warning/fill` | oblivion | container: fill |
| `color/surface/canvas` | oblivion | container: border; Label: text colour |
| `color/text/secondary` | oblivion | container: fill |
| `radius/pill` | oblivion | container: corner radius |
| `typography/body/small/font-family` | oblivion | Label: font family |
| `typography/body/small/font-size` | oblivion | Label: font size |
| `typography/body/small/font-weight` | oblivion | Label: font weight |
| `typography/body/small/line-height` | oblivion | Label: line height |
| `typography/label/medium/font-family` | oblivion | Label: font family |

Text styles: `Oblivion/Body/Small` **[F]**

## Known issues

- 90 values without a token, e.g. container: padding 0 1 0 1 without token (54×); Label: text without a style (Inter Regular 4) (6×); Label: text without a style (Inter Regular 5) (6×); Label: text without a style (Inter Regular 6) (6×); Label: text without a style (Inter Regular 7) (6×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: calendar-item (120), Avatar (96), Calendar (30), Identity (8) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Status dot](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1702-31068)
- Code: `import {StatusDot} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
