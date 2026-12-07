---
component: Radio group
figma_page: "❖ Radio group"
component_sets: ["Radio", "Radio group"]
variants_total: 150
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Radio group

Choose exactly one option from a short visible list. **[P]**

> Figma description: *A set of radio buttons to select a single option from a list.* **[F]**

## When to use

- 2–6 mutually exclusive options that should all be visible. **[P]**

From the usage notes already in Figma **[F]**:
- Select a single option from multiple choices
- Choose configuration settings
- Set preferences
- Make binary decisions

## When not to use

- Long lists (use Select or Combobox). **[P]**
- Instant mode switches (use Tabs or Button group). **[P]**

## Radio


### Properties

140 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Description` | text | text | Description 1 |
| `Show description` | boolean | true / false | True |
| `Label` | text | text | Option 1 |
| `Intent` | variant | Neutral, Accent, Secondary, Success, Info, Warning, Danger | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Selected, Focused | Default |

### Anatomy (default variant)

- **Container** (component, 94x32): horizontal auto layout
  - **Container** (frame)
    - **Radio** (frame)
  - **Label + description** (frame): vertical auto layout
    - **Option 1** (text): props: text:Label; style Oblivion/Label/Medium
    - **Description 1** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Small

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 32 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Small | 32 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Medium | 40 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Large | 40 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Extra large | 48 | 0 0 0 0 | — | 0 | — | `Oblivion/Body/Large` |

### Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | — | — | `color/text/secondary` | — | 1 |
| Neutral | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Accent | Default | — | — | `color/text/secondary` | — | 1 |
| Secondary | Default | — | — | `color/text/secondary` | — | 1 |
| Success | Default | — | — | `color/text/secondary` | — | 1 |
| Info | Default | — | — | `color/text/secondary` | — | 1 |
| Warning | Default | — | — | `color/text/secondary` | — | 1 |
| Accent | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Secondary | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Success | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Info | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Warning | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Danger | Default | — | — | `color/text/secondary` | — | 1 |
| Danger | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Neutral | Selected | — | — | `color/text/secondary` | — | 1 |
| Accent | Selected | — | — | `color/text/secondary` | — | 1 |
| Secondary | Selected | — | — | `color/text/secondary` | — | 1 |
| Success | Selected | — | — | `color/text/secondary` | — | 1 |
| Info | Selected | — | — | `color/text/secondary` | — | 1 |
| Warning | Selected | — | — | `color/text/secondary` | — | 1 |
| Danger | Selected | — | — | `color/text/secondary` | — | 1 |
| Neutral | Focused | — | — | `color/text/secondary` | — | 1 |
| Accent | Focused | — | — | `color/text/secondary` | — | 1 |
| Secondary | Focused | — | — | `color/text/secondary` | — | 1 |
| Success | Focused | — | — | `color/text/secondary` | — | 1 |
| Info | Focused | — | — | `color/text/secondary` | — | 1 |
| Warning | Focused | — | — | `color/text/secondary` | — | 1 |
| Danger | Focused | — | — | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Radio: fill |
| `color/border/strong` | oblivion | Radio: border |
| `color/feedback/danger/fill` | oblivion | Radio: fill |
| `color/feedback/info/fill` | oblivion | Radio: fill |
| `color/feedback/success/fill` | oblivion | Radio: fill |
| `color/feedback/warning/fill` | oblivion | Radio: fill |
| `color/surface/canvas` | oblivion | Radio: fill; Dot: fill |
| `color/surface/inverse` | oblivion | Radio: fill |
| `color/text/secondary` | oblivion | Option 1: text colour; Radio: fill |
| `color/text/tertiary` | oblivion | Description 1: text colour |
| `radius/pill` | oblivion | Radio: corner radius; Dot: corner radius |
| `space/inset/small` | oblivion | Label + description: padding left |
| `typography/body/large/font-family` | oblivion | Option 1: font family; Description 1: font family |
| `typography/body/large/font-size` | oblivion | Option 1: font size; Description 1: font size |
| `typography/body/large/font-weight` | oblivion | Option 1: font weight; Description 1: font weight |
| `typography/body/large/line-height` | oblivion | Option 1: line height; Description 1: line height |
| `typography/body/medium/font-family` | oblivion | Description 1: font family |
| `typography/body/medium/font-size` | oblivion | Description 1: font size |
| `typography/body/medium/font-weight` | oblivion | Description 1: font weight |
| `typography/body/medium/line-height` | oblivion | Description 1: line height |
| `typography/body/small/font-family` | oblivion | Description 1: font family |
| `typography/body/small/font-size` | oblivion | Description 1: font size |
| `typography/body/small/font-weight` | oblivion | Description 1: font weight |
| `typography/body/small/line-height` | oblivion | Description 1: line height |
| `typography/label/large/font-family` | oblivion | Option 1: font family |
| `typography/label/large/font-size` | oblivion | Option 1: font size |
| `typography/label/large/font-weight` | oblivion | Option 1: font weight |
| `typography/label/large/line-height` | oblivion | Option 1: line height |
| `typography/label/medium/font-family` | oblivion | Option 1: font family |
| `typography/label/medium/font-size` | oblivion | Option 1: font size |
| `typography/label/medium/font-weight` | oblivion | Option 1: font weight |
| `typography/label/medium/line-height` | oblivion | Option 1: line height |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Body/Small`, `Oblivion/Label/Large`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Effect styles: `Oblivion/Focus/Neutral`, `Oblivion/Focus/Primary`, `Oblivion/Focus/Secondary`, `Oblivion/Focus/Success`, `Oblivion/Focus/Info`, `Oblivion/Focus/Warning`, `Oblivion/Focus/Error` **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Radio group (60) (sampled) **[F]**

## Radio group


### Properties

10 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Required` | boolean | true / false | True |
| `Legend` | text | text | Legend |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Align` | variant | Vertical, Horizontal | Vertical |

### Anatomy (default variant)

- **Container** (component, 92x232): vertical auto layout
  - **Legend** (frame): horizontal auto layout
    - **Legend** (text): props: text:Legend; style Oblivion/Label/Medium
    - ***** (text): props: shown by:Required; style Oblivion/Label/Medium
  - **List** (frame): vertical auto layout
    - **Radio** (instance): horizontal auto layout; → Radio / Intent=Neutral, Size=Extra small, State=Default
    - **Radio** (instance): horizontal auto layout; → Radio / Intent=Neutral, Size=Extra small, State=Default
    - **Radio** (instance): horizontal auto layout; → Radio / Intent=Neutral, Size=Extra small, State=Default
    - **Radio** (instance): horizontal auto layout; → Radio / Intent=Neutral, Size=Extra small, State=Default
    - **Radio** (instance): horizontal auto layout; → Radio / Intent=Neutral, Size=Extra small, State=Default
    - **Radio** (instance): horizontal auto layout; → Radio / Intent=Neutral, Size=Extra small, State=Default

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 232 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Label/Medium` |
| Small | 236 | 0 0 0 0 | — | space/gap/extra-small | — | `old?` |
| Medium | 284 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Label/Large` |
| Large | 284 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Label/Large` |
| Extra large | 356 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Body/Large` |

### Look by Align

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Align | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Vertical | — | — | `color/text/secondary` | — | 1 |
| Horizontal | — | — | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/text` | oblivion | *: text colour |
| `color/text/secondary` | oblivion | Legend: text colour |
| `space/gap/extra-small` | oblivion | container: gap; List: gap |
| `space/gap/small` | oblivion | List: gap |
| `typography/body/large/font-family` | oblivion | Legend: font family; *: font family |
| `typography/body/large/font-size` | oblivion | Legend: font size; *: font size |
| `typography/body/large/font-weight` | oblivion | Legend: font weight; *: font weight |
| `typography/body/large/line-height` | oblivion | Legend: line height; *: line height |
| `typography/label/large/font-family` | oblivion | Legend: font family; *: font family |
| `typography/label/large/font-size` | oblivion | Legend: font size; *: font size |
| `typography/label/large/font-weight` | oblivion | Legend: font weight; *: font weight |
| `typography/label/large/line-height` | oblivion | Legend: line height; *: line height |
| `typography/label/medium/font-family` | oblivion | Legend: font family; *: font family |
| `typography/label/medium/font-size` | oblivion | Legend: font size; *: font size |
| `typography/label/medium/font-weight` | oblivion | Legend: font weight; *: font weight |
| `typography/label/medium/line-height` | oblivion | Legend: line height; *: line height |

Text styles: `Oblivion/Label/Medium`, `old?`, `Oblivion/Label/Large`, `Oblivion/Body/Large` **[F]**

Built from: Radio (60×) **[F]**

### Known issues

- 10 values without a token, e.g. Legend: gap 4 without token (10×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Radio](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-41261)
- Figma: [Radio group](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-41973)
- Code: `import {RadioGroup} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/forms.tsx))
