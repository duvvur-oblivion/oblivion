---
component: Navigation menu
figma_page: "❖ Navigation menu"
component_sets: ["Navigation menu"]
variants_total: 4
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Navigation menu

A horizontal or vertical list of navigation links. **[P]**

> Figma description: *A list of links that can be displayed horizontally or vertically.* **[F]**

## When to use

- Site or section navigation with a few destinations. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate between main sections of your application
- Access hierarchical content structure
- Browse through categorized content
- Switch between different views or pages
- Access important features quickly

## When not to use

- Main app navigation with many destinations (use Sidebar). **[P]**
## Properties

4 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `Highlight` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 644x56): horizontal auto layout
  - **Navigation menu item** (instance): horizontal auto layout; → Navigation menu item / Intent=Neutral, Orientation=Horizontal, Appearance=Link, State=Default, Active=True, Highlight=False, External=False
  - **Navigation menu item** (instance): horizontal auto layout; → Navigation menu item / Intent=Neutral, Orientation=Horizontal, Appearance=Link, State=Default, Active=False, Highlight=False, External=False
  - **Navigation menu item** (instance): horizontal auto layout; → Navigation menu item / Intent=Neutral, Orientation=Horizontal, Appearance=Link, State=Default, Active=False, Highlight=False, External=False
  - **Navigation menu item** (instance): horizontal auto layout; → Navigation menu item / Intent=Neutral, Orientation=Horizontal, Appearance=Link, State=Default, Active=False, Highlight=False, External=False
  - **Navigation menu item** (instance): horizontal auto layout; → Navigation menu item / Intent=Neutral, Orientation=Horizontal, Appearance=Link, State=Default, Active=False, Highlight=False, External=False; hidden by default
  - **Navigation menu item** (instance): horizontal auto layout; → Navigation menu item / Intent=Neutral, Orientation=Horizontal, Appearance=Link, State=Default, Active=False, Highlight=False, External=False; hidden by default

## Look by Highlight

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Highlight | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| False | — | — | — | — | 1 |
| True | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | Navigation menu item: border |
| `space/gap/small` | oblivion | Collapsible: gap; container: gap |
| `space/inset/small` | oblivion | Navigation menu item: padding top; Navigation menu item: padding bottom |

Built from: Collapsible (16×), Navigation menu item (8×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Header (8), Sidebar (7), Footer (2), Toolbar (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Navigation menu](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-64873)
- Code: `import {NavigationMenu} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
