---
component: Toolbar
figma_page: "❖ Toolbar"
component_sets: ["Toolbar"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Toolbar

A bar under the top bar with page-level tools (filters, view options, actions). **[P]**

> Figma description: *A toolbar to display under the navbar in a dashboard.* **[F]**

## When to use

- Lists, tables and editors that need filtering or view controls. **[P]**

From the usage notes already in Figma **[F]**:
- Switch between different dashboard views or sections
- Access frequently used actions and controls
- Navigate between related content categories
- Manage dashboard settings and configurations

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Left slot` | instance swap | component swap | Navigation menu / Orientation=Horizontal, Highlight=False |
| `Right slot` | instance swap | component swap | Navigation menu / Orientation=Horizontal, Highlight=False |
| `Show right slot` | boolean | true / false | True |

## Anatomy (default variant)

- **Container** (component, 978x52): horizontal auto layout
  - **Navigation menu** (instance): horizontal auto layout; → Navigation menu / Orientation=Horizontal, Highlight=False; props: swap:Left slot
  - **Navigation menu** (instance): horizontal auto layout; → Navigation menu / Orientation=Horizontal, Highlight=False; props: shown by:Show right slot,swap:Right slot

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border |
| `space/gap/small` | oblivion | Navigation menu: gap |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding right |

Built from: Navigation menu (2×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Composition

- Buttons inside: Neutral Ghost/Soft, icon-only Square, one size for the whole toolbar. **[P]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Toolbar](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3985-299239)
- Code: `import {Toolbar} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
