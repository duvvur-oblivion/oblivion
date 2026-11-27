---
component: Switch
figma_page: "❖ Switch"
component_sets: ["Switch"]
variants_total: 140
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Switch

Turns a setting on or off immediately. **[P]**

> Figma description: *A control that toggles between two states.* **[F]**

## When to use

- Settings that apply instantly. **[P]**

From the usage notes already in Figma **[F]**:
- Toggle features on/off
- Enable/disable settings
- Change binary states
- Control feature activation
- Set immediate preferences

## When not to use

- Options applied on Save or in forms (use Checkbox). **[P]**
## Properties

140 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Default icon` | instance swap | component swap | close-circle / Style=Linear |
| `Show default icon` | boolean | true / false | True |
| `Active icon` | instance swap | component swap | check / Style=Linear |
| `Active icon 2` | boolean | true / false | True |
| `Required` | boolean | true / false | True |
| `Title` | text | text | Switch me |
| `Show description` | boolean | true / false | True |
| `Description` | text | text | This is a description |
| `Intent` | variant | Neutral, Accent, Secondary, Success, Info, Warning, Danger | Neutral |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `State` | variant | Default, Disabled, Active, Focused | Default |

## Anatomy (default variant)

- **Container** (component, 147x32): horizontal auto layout
  - **Switch** (frame): horizontal auto layout
    - **Button** (frame)
      - **close-circle** (instance): → close-circle / Style=Linear; props: shown by:Show default icon,swap:Default icon
  - **Label + Description** (frame): vertical auto layout
    - **Label + required** (frame): horizontal auto layout
      - **Switch me** (text): props: text:Title; style Oblivion/Label/Medium
      - ***** (text): props: shown by:Required; style Oblivion/Label/Medium
    - **This is a description** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Small

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 36 | 0 0 0 0 | — | missing variable VariableID:679aa20a9e306f17b1cbeef1d9a34a8ee77e9cdc/13:151 | — | `Oblivion/Label/Large`, `Oblivion/Body/Small` |
| Large | 40 | 0 0 0 0 | — | missing variable VariableID:679aa20a9e306f17b1cbeef1d9a34a8ee77e9cdc/13:151 | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Extra large | 48 | 0 0 0 0 | — | missing variable VariableID:679aa20a9e306f17b1cbeef1d9a34a8ee77e9cdc/13:151 | — | `Oblivion/Body/Large` |
| Small | 32 | 0 0 0 0 | — | missing variable VariableID:679aa20a9e306f17b1cbeef1d9a34a8ee77e9cdc/13:151 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Extra small | 32 | 0 0 0 0 | — | missing variable VariableID:679aa20a9e306f17b1cbeef1d9a34a8ee77e9cdc/13:151 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |

## Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | — | — | `color/text/secondary` | — | 1 |
| Accent | Default | — | — | `color/text/secondary` | — | 1 |
| Secondary | Default | — | — | `color/text/secondary` | — | 1 |
| Success | Default | — | — | `color/text/secondary` | — | 1 |
| Info | Default | — | — | `color/text/secondary` | — | 1 |
| Warning | Default | — | — | `color/text/secondary` | — | 1 |
| Danger | Default | — | — | `color/text/secondary` | — | 1 |
| Neutral | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Accent | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Secondary | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Success | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Info | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Warning | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Danger | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Neutral | Active | — | — | `color/text/secondary` | — | 1 |
| Accent | Active | — | — | `color/text/secondary` | — | 1 |
| Secondary | Active | — | — | `color/text/secondary` | — | 1 |
| Success | Active | — | — | `color/text/secondary` | — | 1 |
| Info | Active | — | — | `color/text/secondary` | — | 1 |
| Warning | Active | — | — | `color/text/secondary` | — | 1 |
| Danger | Active | — | — | `color/text/secondary` | — | 1 |
| Neutral | Focused | — | — | `color/text/secondary` | — | 1 |
| Accent | Focused | — | — | `color/text/secondary` | — | 1 |
| Secondary | Focused | — | — | `color/text/secondary` | — | 1 |
| Success | Focused | — | — | `color/text/secondary` | — | 1 |
| Info | Focused | — | — | `color/text/secondary` | — | 1 |
| Warning | Focused | — | — | `color/text/secondary` | — | 1 |
| Danger | Focused | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Switch: fill |
| `color/feedback/danger/fill` | oblivion | Switch: fill |
| `color/feedback/danger/text` | oblivion | *: text colour |
| `color/feedback/info/fill` | oblivion | Switch: fill |
| `color/feedback/success/fill` | oblivion | Switch: fill |
| `color/feedback/warning/fill` | oblivion | Switch: fill |
| `color/surface/canvas` | oblivion | Button: fill |
| `color/surface/hover` | oblivion | Switch: fill |
| `color/surface/inverse` | oblivion | Switch: fill |
| `color/text/secondary` | oblivion | Switch me: text colour; Switch: fill |
| `color/text/tertiary` | oblivion | This is a description: text colour |
| `radius/pill` | oblivion | Switch: corner radius; Button: corner radius |
| `typography/body/large/font-family` | oblivion | Switch me: font family; *: font family; This is a description: font family |
| `typography/body/large/font-size` | oblivion | Switch me: font size; *: font size; This is a description: font size |
| `typography/body/large/font-weight` | oblivion | Switch me: font weight; *: font weight; This is a description: font weight |
| `typography/body/large/line-height` | oblivion | Switch me: line height; *: line height; This is a description: line height |
| `typography/body/medium/font-family` | oblivion | This is a description: font family |
| `typography/body/medium/font-size` | oblivion | This is a description: font size |
| `typography/body/medium/font-weight` | oblivion | This is a description: font weight |
| `typography/body/medium/line-height` | oblivion | This is a description: line height |
| `typography/body/small/font-family` | oblivion | This is a description: font family |
| `typography/body/small/font-size` | oblivion | This is a description: font size |
| `typography/body/small/font-weight` | oblivion | This is a description: font weight |
| `typography/body/small/line-height` | oblivion | This is a description: line height |
| `typography/label/large/font-family` | oblivion | Switch me: font family; *: font family |
| `typography/label/large/font-size` | oblivion | Switch me: font size; *: font size |
| `typography/label/large/font-weight` | oblivion | Switch me: font weight; *: font weight |
| `typography/label/large/line-height` | oblivion | Switch me: line height; *: line height |
| `typography/label/medium/font-family` | oblivion | Switch me: font family; *: font family |
| `typography/label/medium/font-size` | oblivion | Switch me: font size; *: font size |
| `typography/label/medium/font-weight` | oblivion | Switch me: font weight; *: font weight |
| `typography/label/medium/line-height` | oblivion | Switch me: line height; *: line height |
| `external variable (not in this file)` | external | container: gap |
| `external variable (not in this file)` | external | Switch: padding left; Switch: padding top; Switch: padding right; Switch: padding bottom |

Text styles: `Oblivion/Label/Large`, `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large`, `Oblivion/Label/Medium` **[F]**

Effect styles: `raw:2`, `focus/neutral`, `focus/primary`, `focus/secondary`, `focus/success`, `focus/info`, `focus/warning`, `focus/error`, `style?` **[F]**

Built from: close-circle (70×), check (70×) **[F]**

## Known issues

- 700 bindings point to **external variables that are not in this file** (left over from the original library). The values still show, but they are not Oblivion tokens. Agents must not copy them. **[!]**
- 56 values without a token, e.g. Label + Description: padding 1 0 0 0 without token (56×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
