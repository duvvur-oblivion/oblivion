---
component: Progress bar
figma_page: "❖ Progress bar"
component_sets: ["Progress bar"]
variants_total: 490
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Progress bar

Shows completion of a task (determinate or indeterminate). **[P]**

> Figma description: *An indicator showing the progress of a task.* **[F]**

## When to use

- Uploads, multi-step processing, quotas. **[P]**

From the usage notes already in Figma **[F]**:
- Track completion status of operations
- Visualize process advancement
- Monitor upload/download progress
- Display task completion percentages

## When not to use

- Steps the user moves through (use Stepper). **[P]**
- Content loading placeholders (use Skeleton). **[P]**
## Properties

490 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show indicator` | boolean | true / false | True |
| `Intent` | variant | Accent, Secondary, Success, Info, Warning, Danger, Neutral | Accent |
| `Size` | variant | 2x small, Extra small, Small, Medium, Large, Extra large, 2x large | 2x small |
| `Orientation` | variant | Vertical, Horizontal | Horizontal |
| `Value` | variant | 0%, 25%, 50%, 75%, 100% | 0% |

## Anatomy (default variant)

- **Container** (component, 192x21): vertical auto layout
  - **0%** (text): props: shown by:Show indicator; style Oblivion/Body/Small
  - **BG** (rectangle)

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| 2x small | 192 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Body/Small` |
| Extra small | 192 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Body/Small` |
| Small | 192 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Body/Small` |
| Medium | 192 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Body/Small` |
| Large | 192 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Body/Small` |
| Extra large | 192 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Body/Medium` |
| 2x large | 192 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Body/Medium` |

## Look by Intent × Value

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Value | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Accent | 0% | — | — | `color/text/placeholder` | — | 1 |
| Secondary | 0% | — | — | `color/text/placeholder` | — | 1 |
| Success | 0% | — | — | `color/text/placeholder` | — | 1 |
| Info | 0% | — | — | `color/text/placeholder` | — | 1 |
| Warning | 0% | — | — | `color/text/placeholder` | — | 1 |
| Danger | 0% | — | — | `color/text/placeholder` | — | 1 |
| Neutral | 0% | — | — | `color/text/placeholder` | — | 1 |
| Accent | 25% | — | — | `color/text/placeholder` | — | 1 |
| Secondary | 25% | — | — | `color/text/placeholder` | — | 1 |
| Success | 25% | — | — | `color/text/placeholder` | — | 1 |
| Info | 25% | — | — | `color/text/placeholder` | — | 1 |
| Warning | 25% | — | — | `color/text/placeholder` | — | 1 |
| Danger | 25% | — | — | `color/text/placeholder` | — | 1 |
| Neutral | 25% | — | — | `color/text/placeholder` | — | 1 |
| Accent | 50% | — | — | `color/text/placeholder` | — | 1 |
| Secondary | 50% | — | — | `color/text/placeholder` | — | 1 |
| Success | 50% | — | — | `color/text/placeholder` | — | 1 |
| Info | 50% | — | — | `color/text/placeholder` | — | 1 |
| Warning | 50% | — | — | `color/text/placeholder` | — | 1 |
| Danger | 50% | — | — | `color/text/placeholder` | — | 1 |
| Neutral | 50% | — | — | `color/text/placeholder` | — | 1 |
| Accent | 75% | — | — | `color/text/placeholder` | — | 1 |
| Secondary | 75% | — | — | `color/text/placeholder` | — | 1 |
| Success | 75% | — | — | `color/text/placeholder` | — | 1 |
| Info | 75% | — | — | `color/text/placeholder` | — | 1 |
| Warning | 75% | — | — | `color/text/placeholder` | — | 1 |
| Danger | 75% | — | — | `color/text/placeholder` | — | 1 |
| Neutral | 75% | — | — | `color/text/placeholder` | — | 1 |
| Accent | 100% | — | — | `color/text/placeholder` | — | 1 |
| Secondary | 100% | — | — | `color/text/placeholder` | — | 1 |
| Success | 100% | — | — | `color/text/placeholder` | — | 1 |
| Info | 100% | — | — | `color/text/placeholder` | — | 1 |
| Warning | 100% | — | — | `color/text/placeholder` | — | 1 |
| Danger | 100% | — | — | `color/text/placeholder` | — | 1 |
| Neutral | 100% | — | — | `color/text/placeholder` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Progress: fill |
| `color/feedback/danger/fill` | oblivion | Progress: fill |
| `color/feedback/info/fill` | oblivion | Progress: fill |
| `color/feedback/success/fill` | oblivion | Progress: fill |
| `color/feedback/warning/fill` | oblivion | Progress: fill |
| `color/surface/hover` | oblivion | BG: fill |
| `color/surface/inverse` | oblivion | Progress: fill |
| `color/text/placeholder` | oblivion | 0%: text colour; 25%: text colour; 50%: text colour; 75%: text colour; 100%: text colour |
| `color/text/secondary` | oblivion | Progress: fill |
| `radius/pill` | oblivion | BG: corner radius; Progress: corner radius |
| `space/gap/extra-small` | oblivion | container: gap |
| `space/gap/small` | oblivion | container: gap |
| `typography/body/medium/font-family` | oblivion | 0%: font family; 25%: font family; 50%: font family; 75%: font family; 100%: font family |
| `typography/body/medium/font-size` | oblivion | 0%: font size; 25%: font size; 50%: font size; 75%: font size; 100%: font size |
| `typography/body/medium/font-weight` | oblivion | 0%: font weight; 25%: font weight; 50%: font weight; 75%: font weight; 100%: font weight |
| `typography/body/medium/line-height` | oblivion | 0%: line height; 25%: line height; 50%: line height; 75%: line height; 100%: line height |
| `typography/body/small/font-family` | oblivion | 0%: font family; 25%: font family; 50%: font family; 75%: font family; 100%: font family |
| `typography/body/small/font-size` | oblivion | 0%: font size; 25%: font size; 50%: font size; 75%: font size; 100%: font size |
| `typography/body/small/font-weight` | oblivion | 0%: font weight; 25%: font weight; 50%: font weight; 75%: font weight; 100%: font weight |
| `typography/body/small/line-height` | oblivion | 0%: line height; 25%: line height; 50%: line height; 75%: line height; 100%: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Progress bar](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1806-93187)
- Code: `import {ProgressBar} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
