---
component: Theme switcher
figma_page: "❖ Theme switcher"
component_sets: ["Theme switcher / Select", "Theme switcher / Switch"]
variants_total: 3
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Theme switcher

Controls to switch between light, dark and system mode (as a Select or a Switch). **[P]**

> Figma description: *A Select to switch between system, dark & light mode.* **[F]**

## When to use

- App header, settings or footer, once per app. **[P]**

From the usage notes already in Figma **[F]**:
- Quickly toggle between light/dark modes
- Switch themes with a single click
- Access immediate theme changes
- Easily toggle color schemes
- Efficiently change visual modes

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**

## Theme switcher / Select


### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 105x32): vertical auto layout
  - **Combobox / Select** (instance): vertical auto layout; → Combobox / Select / Size=Medium

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `external variable (not in this file)` | external | Combobox / Select: gap |

Built from: Combobox (1×) **[F]**

### Known issues

- 1 bindings point to **external variables that are not in this file** (left over from the original library). The values still show, but they are not Oblivion tokens. Agents must not copy them. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used


## Theme switcher / Switch

> *Theme switcher / Switch (Oblivion). Properties: Color mode (Dark, Light). Uses Oblivion tokens only. Code: <ThemeSwitcher />*

### Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Color mode` | variant | Light, Dark | Light |

### Anatomy (default variant)

- **Container** (component, 28x16): horizontal auto layout
  - **Switch** (instance): horizontal auto layout; → Switch / Intent=Neutral, Size=Extra small, State=Default

### Look by Color mode

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Color mode | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Light | — | — | — | — | 1 |
| Dark | — | — | — | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `external variable (not in this file)` | external | Switch: gap |

Built from: Switch (2×) **[F]**

### Known issues

- 2 bindings point to **external variables that are not in this file** (left over from the original library). The values still show, but they are not Oblivion tokens. Agents must not copy them. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
