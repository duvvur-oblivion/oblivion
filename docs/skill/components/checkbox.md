---
component: Checkbox
figma_page: "❖ Checkbox"
component_sets: ["Checkbox"]
variants_total: 60
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Checkbox

Turns one independent option on or off, or selects several items. **[P]**

> Figma description: *An input element to toggle between checked and unchecked states.* **[F]**

## When to use

- Multiple selection in lists; opt-ins; settings that apply on Save. **[P]**

From the usage notes already in Figma **[F]**:
- Select multiple options from a list
- Toggle features or settings on/off
- Accept terms or agreements
- Manage preferences or permissions
- Complete tasks in a checklist

## When not to use

- Instant on/off settings (use Switch). **[P]**
- Choosing one of several options (use Radio group). **[P]**
## Properties

60 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Required` | boolean | true / false | True |
| `Show description` | boolean | true / false | True |
| `Description` | text | text | This is a description |
| `Label` | text | text | Check me |
| `Icon` | instance swap | component swap | check / Style=Linear |
| `Intent` | variant | Neutral, Accent, Danger | Neutral |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `State` | variant | Default, Disabled, Checked, Focused | Default |

## Anatomy (default variant)

- **Container** (component, 131x32): horizontal auto layout
  - **Container** (frame)
    - **Checkbox** (frame)
  - **Label + Description** (frame): vertical auto layout
    - **Label + required** (frame): horizontal auto layout
      - **Check me** (text): props: text:Label; style Oblivion/Label/Medium
      - ***** (text): props: shown by:Required; style Oblivion/Label/Medium
    - **This is a description** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Small

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 36 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Large`, `Oblivion/Body/Small` |
| Large | 40 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Extra large | 48 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Body/Large` |
| Small | 32 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Extra small | 32 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |

## Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | — | — | `color/text/secondary` | — | 1 |
| Accent | Default | — | — | `color/text/secondary` | — | 1 |
| Danger | Default | — | — | `color/text/secondary` | — | 1 |
| Neutral | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Accent | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Danger | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Neutral | Checked | — | — | `color/text/secondary` | — | 1 |
| Accent | Checked | — | — | `color/text/secondary` | — | 1 |
| Danger | Checked | — | — | `color/text/secondary` | — | 1 |
| Neutral | Focused | — | — | `color/text/secondary` | — | 1 |
| Accent | Focused | — | — | `color/text/secondary` | — | 1 |
| Danger | Focused | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Checkbox: fill; Checkbox: border |
| `color/border/strong` | oblivion | Checkbox: border |
| `color/feedback/danger/fill` | oblivion | Checkbox: fill |
| `color/feedback/danger/text` | oblivion | *: text colour |
| `color/surface/canvas` | oblivion | Checkbox: fill |
| `color/surface/inverse` | oblivion | Checkbox: fill |
| `color/text/secondary` | oblivion | Check me: text colour |
| `color/text/tertiary` | oblivion | This is a description: text colour |
| `radius/control` | oblivion | Checkbox: corner radius |
| `space/gap/small` | oblivion | container: gap |
| `typography/body/large/font-family` | oblivion | Check me: font family; *: font family; This is a description: font family |
| `typography/body/large/font-size` | oblivion | Check me: font size; *: font size; This is a description: font size |
| `typography/body/large/font-weight` | oblivion | Check me: font weight; *: font weight; This is a description: font weight |
| `typography/body/large/line-height` | oblivion | Check me: line height; *: line height; This is a description: line height |
| `typography/body/medium/font-family` | oblivion | This is a description: font family |
| `typography/body/medium/font-size` | oblivion | This is a description: font size |
| `typography/body/medium/font-weight` | oblivion | This is a description: font weight |
| `typography/body/medium/line-height` | oblivion | This is a description: line height |
| `typography/body/small/font-family` | oblivion | This is a description: font family |
| `typography/body/small/font-size` | oblivion | This is a description: font size |
| `typography/body/small/font-weight` | oblivion | This is a description: font weight |
| `typography/body/small/line-height` | oblivion | This is a description: line height |
| `typography/label/large/font-family` | oblivion | Check me: font family; *: font family |
| `typography/label/large/font-size` | oblivion | Check me: font size; *: font size |
| `typography/label/large/font-weight` | oblivion | Check me: font weight; *: font weight |
| `typography/label/large/line-height` | oblivion | Check me: line height; *: line height |
| `typography/label/medium/font-family` | oblivion | Check me: font family; *: font family |
| `typography/label/medium/font-size` | oblivion | Check me: font size; *: font size |
| `typography/label/medium/font-weight` | oblivion | Check me: font weight; *: font weight |
| `typography/label/medium/line-height` | oblivion | Check me: line height; *: line height |

Text styles: `Oblivion/Label/Large`, `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large`, `Oblivion/Label/Medium` **[F]**

Effect styles: `Oblivion/Focus/Neutral`, `Oblivion/Focus/Primary`, `Oblivion/Focus/Error` **[F]**

Built from: check (30×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Table (16), Table body item (1), Sign-in form (1), Table head item (1) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Checkbox](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1762-41526)
- Code: `import {Checkbox} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/forms.tsx))
