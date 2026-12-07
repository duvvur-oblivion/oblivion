---
component: Table
figma_page: "❖ Table"
component_sets: ["Table"]
variants_total: 3
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Table

Rows and columns of structured data. **[P]**

> Figma description: *A responsive table element to display data in rows and columns.* **[F]**

## When to use

- Comparing many items across the same attributes. **[P]**

From the usage notes already in Figma **[F]**:
- View structured data in rows and columns
- Compare data across multiple records
- Sort and organize tabular information
- Scan through data sets efficiently
- Analyze related data points

## When not to use

- Few items with rich content (use Card list). **[P]**
## Properties

3 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show header slot` | boolean | true / false | True |
| `Show input` | boolean | true / false | True |
| `Show footer slot` | boolean | true / false | True |
| `Show indicator` | boolean | true / false | True |
| `Appearance` | variant | Default, Empty State 1, Empty State 2 | Default |

## Anatomy (default variant)

- **Container** (component, 772x484): vertical auto layout
  - **HeaderSlot** (frame): horizontal auto layout; props: shown by:Show header slot
    - **Text field / Outlined** (instance): horizontal auto layout; → Text field / Outlined / Intent=Neutral, Size=Medium, State=Default, Leading content=None, Trailing content=None; props: shown by:Show input
    - **Combobox / Select** (instance): vertical auto layout; → Combobox / Select / Size=Medium
  - **Table** (frame): horizontal auto layout
    - **Row 1** (frame): vertical auto layout
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Checkbox
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Checkbox; hidden by default
      - … 2 more layers
    - **Row 2** (frame): vertical auto layout
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - … 2 more layers
    - **Row 3** (frame): vertical auto layout
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Badge; hidden by default
      - … 2 more layers
    - **Row 4** (frame): vertical auto layout
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Sortable
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - … 2 more layers
    - **Row 5** (frame): vertical auto layout
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Text; hidden by default
      - … 2 more layers
    - **Row 6** (frame): vertical auto layout
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - … 2 more layers
    - **Row 7** (frame): vertical auto layout; hidden by default
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - … 2 more layers
    - **Row 8** (frame): vertical auto layout; hidden by default
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - … 2 more layers
    - **Row 9** (frame): vertical auto layout; hidden by default
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - … 2 more layers
    - **Row 10** (frame): vertical auto layout; hidden by default
      - **Table head item** (instance): horizontal auto layout; → Table head item / Appearance=Text
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - **Table body item** (instance): horizontal auto layout; → Table body item / Appearance=Dropdown Menu; hidden by default
      - … 2 more layers
  - **FooterSlot** (frame): horizontal auto layout; props: shown by:Show footer slot
    - **0 of 20 row(s) selected.** (text): props: shown by:Show indicator; style Oblivion/Body/Medium
    - **Pagination** (instance): horizontal auto layout; → Pagination / Size=Small

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Default | `color/surface/canvas` | `color/border/default` (1px) | `color/text/tertiary` | — | 1 |
| Empty State 1 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Empty State 2 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Table body item: border; container: border; Table: border |
| `color/border/strong` | oblivion | Table head item: border; Text field / Outlined: border |
| `color/surface/canvas` | oblivion | container: fill; Text field / Outlined: fill |
| `color/surface/inverse` | oblivion | Button / Neutral: fill |
| `color/text/primary` | oblivion | No items.: text colour |
| `color/text/tertiary` | oblivion | 0 of 20 row(s) selected.: text colour |
| `radius/control` | oblivion | container: corner radius; Text field / Outlined: corner radius; Button / Neutral: corner radius |
| `space/gap/extra-small` | oblivion | Pagination: gap; Button / Neutral: gap |
| `space/gap/large` | oblivion | Table: gap |
| `space/gap/medium` | oblivion | Table body item: gap |
| `space/gap/small` | oblivion | Text field / Outlined: gap; Combobox / Select: gap; Table: gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `space/inset/large` | oblivion | Table body item: padding left; Table body item: padding top; Table body item: padding bottom; Table body item: padding right; Table head item: padding top |
| `space/inset/medium` | oblivion | Text field / Outlined: padding left; Text field / Outlined: padding right |
| `space/inset/small` | oblivion | Text field / Outlined: padding top; Text field / Outlined: padding bottom; Table head item: padding left; Table head item: padding right; Button / Neutral: padding left |
| `typography/body/medium/font-family` | oblivion | 0 of 20 row(s) selected.: font family |
| `typography/body/medium/font-size` | oblivion | 0 of 20 row(s) selected.: font size |
| `typography/body/medium/font-weight` | oblivion | 0 of 20 row(s) selected.: font weight |
| `typography/body/medium/line-height` | oblivion | 0 of 20 row(s) selected.: line height |
| `typography/label/large/font-family` | oblivion | No items.: font family |
| `typography/label/large/font-size` | oblivion | No items.: font size |
| `typography/label/large/font-weight` | oblivion | No items.: font weight |
| `typography/label/large/line-height` | oblivion | No items.: line height |

Text styles: `Oblivion/Body/Medium`, `Oblivion/Label/Large` **[F]**

Built from: Table body item (50×), Table head item (10×), Text field (3×), Combobox (3×), Pagination (3×), data (1×), Button (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Composition

- Row actions: Button Ghost or Link, Extra small, icon-only. **[P]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Table](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1944-54437)
- Code: `import {Table} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
