---
component: Tabs
figma_page: "❖ Tabs"
component_sets: ["Tabs"]
variants_total: 40
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Tabs

Switches between views of the same context, one visible at a time. **[P]**

> Figma description: *A set of tab panels that are displayed one at a time.* **[F]**

## When to use

- 2–6 peer views of one object (Overview, Activity, Settings). **[P]**

From the usage notes already in Figma **[F]**:
- Switch between related content views
- Navigate through different sections
- Organize content in a compact space
- Access different data views
- Group related information

## When not to use

- Sequential steps (use Stepper). **[P]**
- Navigating between unrelated pages (use Navigation menu or Sidebar). **[P]**
## Properties

40 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Intent` | variant | Neutral, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Appearance` | variant | Pill, Link | Pill |
| `Align` | variant | Horizontal, Vertical | Horizontal |

## Anatomy (default variant)

- **Container** (component, 384x36): horizontal auto layout
  - **Tab** (instance): horizontal auto layout; → Tab / Intent=Neutral, Appearance=Pill, Size=Extra small, State=Selected, Leading content=Avatar
  - **Tab** (instance): horizontal auto layout; → Tab / Intent=Neutral, Appearance=Pill, Size=Extra small, State=Default, Leading content=Avatar
  - **Tab** (instance): horizontal auto layout; → Tab / Intent=Neutral, Appearance=Pill, Size=Extra small, State=Default, Leading content=Avatar
  - **Tab** (instance): horizontal auto layout; → Tab / Intent=Neutral, Appearance=Pill, Size=Extra small, State=Default, Leading content=Avatar; hidden by default
  - **Tab** (instance): horizontal auto layout; → Tab / Intent=Neutral, Appearance=Pill, Size=Extra small, State=Default, Leading content=Avatar; hidden by default
  - **Tab** (instance): horizontal auto layout; → Tab / Intent=Neutral, Appearance=Pill, Size=Extra small, State=Default, Leading content=Avatar; hidden by default

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 36 | 4 4 4 4 | space/inset/extra-small | 0 | radius/container | — |
| Small | 44 | 4 4 4 4 | space/inset/extra-small | 0 | radius/container | — |
| Medium | 44 | 4 4 4 4 | space/inset/extra-small | 0 | radius/container | — |
| Large | 44 | 4 4 4 4 | space/inset/extra-small | 0 | radius/container | — |
| Extra large | 48 | 4 4 4 4 | space/inset/extra-small | 0 | radius/container | — |

## Look by Intent × Appearance × Align

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Appearance | Align | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|---|
| Neutral | Pill | Horizontal | `color/surface/sunken` | — | — | — | 1 |
| Neutral | Link | Horizontal | — | — | — | — | 1 |
| Neutral | Pill | Vertical | `color/surface/sunken` | — | — | — | 1 |
| Neutral | Link | Vertical | — | — | — | — | 1 |
| Accent | Pill | Horizontal | `color/surface/sunken` | — | — | — | 1 |
| Accent | Link | Horizontal | — | — | — | — | 1 |
| Accent | Pill | Vertical | `color/surface/sunken` | — | — | — | 1 |
| Accent | Link | Vertical | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Tab: fill; Tab: border |
| `color/border/default` | oblivion | Tab: border |
| `color/border/inverse` | oblivion | Tab: border |
| `color/border/strong` | oblivion | Tab: border |
| `color/surface/inverse` | oblivion | Tab: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `radius/container` | oblivion | container: corner radius |
| `radius/control` | oblivion | Tab: corner radius |
| `space/gap/extra-small` | oblivion | Tab: gap |
| `space/gap/small` | oblivion | Tab: gap |
| `space/inset/extra-small` | oblivion | Tab: padding bottom; container: padding left; container: padding top; container: padding right; container: padding bottom |
| `space/inset/medium` | oblivion | Tab: padding left; Tab: padding right |
| `space/inset/small` | oblivion | Tab: padding top; Tab: padding bottom; Tab: padding left; Tab: padding right |

Built from: Tab (120×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Tabs](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1703-3995)
- Code: `import {Tabs} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
