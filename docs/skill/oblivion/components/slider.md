---
component: Slider
figma_page: "❖ Slider"
component_sets: ["Slider"]
variants_total: 300
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Slider

Selects a value or range by dragging. **[P]**

> Figma description: *An input to select a numeric value within a range.* **[F]**

## When to use

- Approximate values in a range (volume, opacity, price range). **[P]**

From the usage notes already in Figma **[F]**:
- Select a value from a continuous range
- Adjust numeric settings visually
- Control audio/video levels
- Set minimum/maximum ranges

## When not to use

- Exact values (use Number field). **[P]**
## Properties

300 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show indicator2` | boolean | true / false | False |
| `Intent` | variant | Accent, Danger, Neutral | Accent |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `State` | variant | Default, Disabled | Default |
| `Indicator position` | variant | 0, 25, 50, 75, 100 | 0 |

## Anatomy (default variant)

- **Container** (component, 192x12)
  - **Background** (rectangle)
  - **Slider indicator** (instance): → Slider indicator / Intent=Accent, Size=Extra small, State=Default

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 12 | — | — | — | — | — |
| Small | 15 | — | — | — | — | — |
| Medium | 16 | — | — | — | — | — |
| Large | 18 | — | — | — | — | — |
| Extra large | 20 | — | — | — | — | — |

## Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Accent | Default | — | — | — | — | 1 |
| Accent | Disabled | — | — | — | — | 0.75 |
| Danger | Default | — | — | — | — | 1 |
| Danger | Disabled | — | — | — | — | 0.75 |
| Neutral | Default | — | — | — | — | 1 |
| Neutral | Disabled | — | — | — | — | 0.75 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Slider indicator: border; Slider: fill; Rectangle 2: fill |
| `color/border/inverse` | oblivion | Slider indicator: border |
| `color/feedback/danger/fill` | oblivion | Slider indicator: border; Slider: fill |
| `color/surface/canvas` | oblivion | Slider indicator: fill |
| `color/surface/hover` | oblivion | Background: fill; Rectangle 1: fill; Slider: fill |
| `color/surface/inverse` | oblivion | Slider: fill; Rectangle 2: fill |
| `radius/pill` | oblivion | Slider indicator: corner radius; Background: corner radius; Slider: corner radius; Rectangle 1: corner radius; Rectangle 2: corner radius |

Built from: Slider indicator (300×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Slider](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1705-16781)
- Code: `import {Slider} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/forms.tsx))
