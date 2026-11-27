---
component: Form field
figma_page: "❖ Form field"
component_sets: ["Form field"]
variants_total: 80
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Form field

The wrapper around an input: label, hint, required mark, error message. **[P]**

> Figma description: *A wrapper for form elements that provides validation and error handling.* **[F]**

## When to use

- Every input in a form (Text field, Select, Text area, Number field…). **[P]**

From the usage notes already in Figma **[F]**:
- Input data with proper context and labels
- Understand input requirements clearly
- Receive validation feedback
- View helpful input descriptions

## When not to use

- Inputs in toolbars or search bars where a label is not shown (use the input alone with a placeholder and an accessible label). **[P]**

## Component rules

- Errors are shown by Form field, not by recolouring the input by hand. **[P]**
## Properties

80 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Label` | text | text | Label |
| `Required` | boolean | true / false | True |
| `Show hint` | boolean | true / false | True |
| `Hint` | text | text | This is a hint |
| `Show help` | boolean | true / false | True |
| `Help text` | text | text | Help! I need somebody! |
| `Show description` | boolean | true / false | True |
| `Description` | text | text | This is a description |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Input` | variant | Input, Textarea, PinInput, InputNumber | Input |
| `Orientation` | variant | Vertical, Horizontal | Vertical |
| `Error` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 192x84): vertical auto layout
  - **Label + description** (frame): vertical auto layout
    - **Label + hint** (frame): horizontal auto layout
      - **Label*** (frame): horizontal auto layout
      - **This is a hint** (text): props: shown by:Show hint,text:Hint; style Oblivion/Body/Small
    - **This is a description** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Small
  - **Input + help** (frame): vertical auto layout
    - **Text field / Outlined** (instance): horizontal auto layout; → Text field / Outlined / Intent=Neutral, Size=Extra small, State=Default, Leading content=None, Trailing content=None
    - **Help! I need somebody!** (text): props: shown by:Show help,text:Help text; style Oblivion/Body/Small

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 84 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Small | 92 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Medium | 112 | 0 0 0 0 | — | missing variable VariableID:cce0d0901747d04a01013b6b4b1d61c34726315f/13:149 | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Large | 112 | 0 0 0 0 | — | missing variable VariableID:cce0d0901747d04a01013b6b4b1d61c34726315f/13:149 | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Extra large | 128 | 0 0 0 0 | — | missing variable VariableID:cce0d0901747d04a01013b6b4b1d61c34726315f/13:149 | — | `Oblivion/Body/Large` |

## Look by Input × Error

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Input | Error | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Input | False | — | — | `color/text/secondary` | — | 1 |
| Textarea | False | — | — | `color/text/secondary` | — | 1 |
| PinInput | False | — | — | `color/text/secondary` | — | 1 |
| InputNumber | False | — | — | `color/text/secondary` | — | 1 |
| Input | True | — | — | `color/text/secondary` | — | 1 |
| Textarea | True | — | — | `color/text/secondary` | — | 1 |
| PinInput | True | — | — | `color/text/secondary` | — | 1 |
| InputNumber | True | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Text field / Outlined: border; Text area: border; Number field: border |
| `color/feedback/danger/fill` | oblivion | Text field / Outlined: border; Text area: border; Number field: border |
| `color/feedback/danger/text` | oblivion | *: text colour; Help! I need somebody!: text colour |
| `color/surface/canvas` | oblivion | Text field / Outlined: fill; Text area: fill; Number field: fill |
| `color/text/secondary` | oblivion | Label: text colour |
| `color/text/tertiary` | oblivion | This is a hint: text colour; This is a description: text colour; Help! I need somebody!: text colour |
| `radius/control` | oblivion | Text field / Outlined: corner radius; Text area: corner radius; Number field: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/extra-small` | oblivion | Number field: gap |
| `space/gap/small` | oblivion | Input + help: gap; Code field: gap; Number field: gap |
| `space/inset/extra-small` | oblivion | Input + help: padding top; Text field / Outlined: padding top; Text field / Outlined: padding bottom; Text area: padding top; Text area: padding bottom |
| `space/inset/medium` | oblivion | Text field / Outlined: padding left; Text field / Outlined: padding right; Text area: padding left; Text area: padding right; Number field: padding left |
| `space/inset/small` | oblivion | Text field / Outlined: padding top; Text field / Outlined: padding bottom; Text area: padding top; Text area: padding bottom; Number field: padding top |
| `typography/body/large/font-family` | oblivion | Label: font family; *: font family; This is a hint: font family; This is a description: font family; Help! I need somebody!: font family |
| `typography/body/large/font-size` | oblivion | Label: font size; *: font size; This is a hint: font size; This is a description: font size; Help! I need somebody!: font size |
| `typography/body/large/font-weight` | oblivion | Label: font weight; *: font weight; This is a hint: font weight; This is a description: font weight; Help! I need somebody!: font weight |
| `typography/body/large/line-height` | oblivion | Label: line height; *: line height; This is a hint: line height; This is a description: line height; Help! I need somebody!: line height |
| `typography/body/medium/font-family` | oblivion | This is a hint: font family; This is a description: font family; Help! I need somebody!: font family |
| `typography/body/medium/font-size` | oblivion | This is a hint: font size; This is a description: font size; Help! I need somebody!: font size |
| `typography/body/medium/font-weight` | oblivion | This is a hint: font weight; This is a description: font weight; Help! I need somebody!: font weight |
| `typography/body/medium/line-height` | oblivion | This is a hint: line height; This is a description: line height; Help! I need somebody!: line height |
| `typography/body/small/font-family` | oblivion | This is a hint: font family; This is a description: font family; Help! I need somebody!: font family |
| `typography/body/small/font-size` | oblivion | This is a hint: font size; This is a description: font size; Help! I need somebody!: font size |
| `typography/body/small/font-weight` | oblivion | This is a hint: font weight; This is a description: font weight; Help! I need somebody!: font weight |
| `typography/body/small/line-height` | oblivion | This is a hint: line height; This is a description: line height; Help! I need somebody!: line height |
| `typography/label/large/font-family` | oblivion | Label: font family; *: font family |
| `typography/label/large/font-size` | oblivion | Label: font size; *: font size |
| `typography/label/large/font-weight` | oblivion | Label: font weight; *: font weight |
| `typography/label/large/line-height` | oblivion | Label: line height; *: line height |
| `typography/label/medium/font-family` | oblivion | Label: font family; *: font family |
| `typography/label/medium/font-size` | oblivion | Label: font size; *: font size |
| `typography/label/medium/font-weight` | oblivion | Label: font weight; *: font weight |
| `typography/label/medium/line-height` | oblivion | Label: line height; *: line height |
| `external variable (not in this file)` | external | Text field / Outlined: gap |
| `external variable (not in this file)` | external | Text field / Outlined: gap |
| `external variable (not in this file)` | external | container: gap; Text field / Outlined: gap |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Body/Small`, `Oblivion/Label/Large`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: Text field (20×), Text area (20×), Code field (20×), Number field (20×) **[F]**

## Known issues

- 44 bindings point to **external variables that are not in this file** (left over from the original library). The values still show, but they are not Oblivion tokens. Agents must not copy them. **[!]**
- 2 values without a token, e.g. Input + help: gap 8 without token (2×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Sign-in form (3) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
