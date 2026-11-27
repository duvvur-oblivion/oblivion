---
component: Combobox
figma_page: "❖ Combobox"
component_sets: ["Combobox / Input", "Combobox / Select"]
variants_total: 10
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the legacy relink of 27 Nov 2026 (plugin v26)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Combobox

A text input that filters a list of options as the user types (Input and Select forms). **[P]**

> Figma description: *An autocomplete input with real-time suggestions.* **[F]**

## When to use

- Choosing from long lists (10+ options) or when typing is faster than scrolling. **[P]**

From the usage notes already in Figma **[F]**:
- Choose from a customizable list of options
- Select items with rich formatting
- View detailed option information
- Search through multiple choices

## When not to use

- Short lists (use Select or Radio group). **[P]**

## Combobox / Input


### Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Open` | boolean | true / false | True |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |

### Anatomy (default variant)

- **Container** (component, 192x24): vertical auto layout
  - **Text field / Outlined** (instance): horizontal auto layout; → Text field / Outlined / Intent=Neutral, Size=Extra small, State=Default, Leading content=Icon, Trailing content=Icon
  - **InputMenu** (frame): vertical auto layout; props: shown by:Open
    - **Title** (frame): horizontal auto layout
      - **Label** (text): style Oblivion/Label/Medium
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon
    - **Input menu item** (instance): horizontal auto layout; → Input menu item / Size=Extra small, State=Default, Leading content=Icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium` |
| Small | 32 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium` |
| Medium | 36 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium` |
| Large | 36 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium` |
| Extra large | 40 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Large` |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Text field / Outlined: border; InputMenu: border |
| `color/surface/canvas` | oblivion | Text field / Outlined: fill; InputMenu: fill |
| `color/text/primary` | oblivion | Label: text colour |
| `radius/control` | oblivion | Input menu item: corner radius; Text field / Outlined: corner radius; InputMenu: corner radius |
| `space/gap/extra-small` | oblivion | Input menu item: gap |
| `space/gap/small` | oblivion | Input menu item: gap; container: gap |
| `space/inset/extra-small` | oblivion | Input menu item: padding left; Input menu item: padding top; Input menu item: padding right; Input menu item: padding bottom; InputMenu: padding left |
| `space/inset/medium` | oblivion | Text field / Outlined: padding left; Text field / Outlined: padding right |
| `space/inset/small` | oblivion | Input menu item: padding left; Input menu item: padding top; Input menu item: padding right; Input menu item: padding bottom; Text field / Outlined: padding top |
| `typography/label/large/font-family` | oblivion | Label: font family |
| `typography/label/large/font-size` | oblivion | Label: font size |
| `typography/label/large/font-weight` | oblivion | Label: font weight |
| `typography/label/large/line-height` | oblivion | Label: line height |
| `typography/label/medium/font-family` | oblivion | Label: font family |
| `typography/label/medium/font-size` | oblivion | Label: font size |
| `typography/label/medium/font-weight` | oblivion | Label: font weight |
| `typography/label/medium/line-height` | oblivion | Label: line height |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Label/Large` **[F]**

Effect styles: `shadows/drop-shadow-lg` **[F]**

Built from: Input menu item (40×), Text field (5×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used


## Combobox / Select

> *An advanced searchable select element.*

### Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Open` | boolean | true / false | True |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Medium |

### Anatomy (default variant)

- **Container** (component, 192x32): vertical auto layout
  - **Select / Outlined** (instance): horizontal auto layout; → Select / Outlined / Intent=Neutral, Size=Medium, State=Default, Leading content=Icon
  - **SelectMenu** (frame): vertical auto layout; props: shown by:Open
    - **Input** (instance): horizontal auto layout; → Input / ◆ Variant=None
    - **Container** (frame): vertical auto layout
      - **Title** (frame): horizontal auto layout
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon
      - **Select menu item** (instance): horizontal auto layout; → Select menu item / Size=Medium, State=Default, Leading content=Icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium` |
| Small | 28 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium` |
| Medium | 32 | 0 0 0 0 | — | space/gap/small | — | `old?` |
| Large | 36 | 0 0 0 0 | — | space/gap/small | — | `old?` |
| Extra large | 40 | 0 0 0 0 | — | space/gap/small | — | `old?` |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | SelectMenu: border; Container: border |
| `color/border/strong` | oblivion | Select / Outlined: border |
| `color/surface/canvas` | oblivion | Select / Outlined: fill; SelectMenu: fill |
| `color/text/primary` | oblivion | Label: text colour |
| `radius/control` | oblivion | Select menu item: corner radius; Select / Outlined: corner radius; SelectMenu: corner radius |
| `space/gap/extra-small` | oblivion | Select menu item: gap |
| `space/gap/small` | oblivion | Select menu item: gap; container: gap |
| `space/inset/extra-small` | oblivion | Select menu item: padding left; Select menu item: padding top; Select menu item: padding right; Select menu item: padding bottom; Container: padding left |
| `space/inset/medium` | oblivion | Select / Outlined: padding left; Select / Outlined: padding right |
| `space/inset/small` | oblivion | Select menu item: padding left; Select menu item: padding top; Select menu item: padding right; Select menu item: padding bottom; Select / Outlined: padding top |
| `typography/label/medium/font-family` | oblivion | Label: font family |
| `typography/label/medium/font-size` | oblivion | Label: font size |
| `typography/label/medium/font-weight` | oblivion | Label: font weight |
| `typography/label/medium/line-height` | oblivion | Label: line height |
| `external variable (not in this file)` | external | Title: padding left; Title: padding top; Title: padding right; Title: padding bottom |

Text styles: `Oblivion/Label/Medium`, `old?` **[F]**

Effect styles: `shadows/drop-shadow-lg` **[F]**

Built from: Select menu item (40×), Select (5×), Input (5×) **[F]**

### Known issues

- 8 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Table (3), Theme switcher / Select (1), Language select (1) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
