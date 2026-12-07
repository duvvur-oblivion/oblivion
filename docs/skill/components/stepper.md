---
component: Stepper
figma_page: "❖ Stepper"
component_sets: ["Stepper"]
variants_total: 210
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Stepper

Shows the steps of a multi-step process and the current one. **[P]**

> Figma description: *A set of steps that are used to indicate progress through a multi-step process.* **[F]**

## When to use

- Wizards and onboarding with 3–7 steps. **[P]**

From the usage notes already in Figma **[F]**:
- Navigate through multi-step processes
- Track progress in workflows
- Complete sequential forms
- Follow guided procedures
- Understand process stages

## When not to use

- Progress of a background task (use Progress bar). **[P]**
## Properties

210 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title1` | text | text | Address |
| `Description1` | text | text | Add your address here |
| `Show description` | boolean | true / false | True |
| `Title2` | text | text | Address |
| `Title3` | text | text | Address |
| `Description2` | text | text | Add your address here |
| `Description3` | text | text | Add your address here |
| `Intent` | variant | Accent, Neutral, Secondary, Success, Info, Warning, Danger | Accent |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Step` | variant | 1, 2, 3 | 1 |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |

## Anatomy (default variant)

- **Container** (component, 816x64): horizontal auto layout
  - **Step1** (frame): vertical auto layout
    - **Stepper_Item** (instance): horizontal auto layout; → Stepper_Item / Size=Extra small, Intent=Accent, Appearance=Icon, State=Active
    - **Title + description** (frame): vertical auto layout
      - **Address** (text): props: text:Title1; style Oblivion/Label/Medium
      - **Add your address here** (text): props: shown by:Show description,text:Description1; style Oblivion/Body/Small
  - **Step2** (frame): vertical auto layout
    - **Stepper_Item** (instance): horizontal auto layout; → Stepper_Item / Size=Extra small, Intent=Accent, Appearance=Icon, State=Default
    - **Title + description** (frame): vertical auto layout
      - **Address** (text): props: text:Title2; style Oblivion/Label/Medium
      - **Add your address here** (text): props: shown by:Show description,text:Description2; style Oblivion/Body/Small
  - **Step3** (frame): vertical auto layout
    - **Stepper_Item** (instance): horizontal auto layout; → Stepper_Item / Size=Extra small, Intent=Accent, Appearance=Icon, State=Default
    - **Title + description** (frame): vertical auto layout
      - **Address** (text): props: text:Title3; style Oblivion/Label/Medium
      - **Add your address here** (text): props: shown by:Show description,text:Description3; style Oblivion/Body/Small
  - **Separator** (rectangle)
  - **Separator** (rectangle)

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 64 | 0 0 0 0 | — | 0 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Small | 136 | 0 0 0 0 | — | dimension/20 | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Medium | 168 | 0 0 0 0 | — | space/gap/extra-large | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Large | 200 | 0 0 0 0 | — | dimension/28 | — | `Oblivion/Body/Large` |
| Extra large | 220 | 0 0 0 0 | — | space/gap/2x-large | — | `Oblivion/Heading/Small`, `Oblivion/Body/Large` |

## Look by Intent × Step

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Step | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Accent | 1 | — | — | `color/text/secondary` | — | 1 |
| Neutral | 1 | — | — | `color/text/secondary` | — | 1 |
| Secondary | 1 | — | — | `color/text/secondary` | — | 1 |
| Success | 1 | — | — | `color/text/secondary` | — | 1 |
| Info | 1 | — | — | `color/text/secondary` | — | 1 |
| Warning | 1 | — | — | `color/text/secondary` | — | 1 |
| Danger | 1 | — | — | `color/text/secondary` | — | 1 |
| Accent | 2 | — | — | `color/text/secondary` | — | 1 |
| Neutral | 2 | — | — | `color/text/secondary` | — | 1 |
| Secondary | 2 | — | — | `color/text/secondary` | — | 1 |
| Success | 2 | — | — | `color/text/secondary` | — | 1 |
| Info | 2 | — | — | `color/text/secondary` | — | 1 |
| Warning | 2 | — | — | `color/text/secondary` | — | 1 |
| Danger | 2 | — | — | `color/text/secondary` | — | 1 |
| Accent | 3 | — | — | `color/text/secondary` | — | 1 |
| Neutral | 3 | — | — | `color/text/secondary` | — | 1 |
| Secondary | 3 | — | — | `color/text/secondary` | — | 1 |
| Success | 3 | — | — | `color/text/secondary` | — | 1 |
| Info | 3 | — | — | `color/text/secondary` | — | 1 |
| Warning | 3 | — | — | `color/text/secondary` | — | 1 |
| Danger | 3 | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Stepper_Item: fill; Separator: fill |
| `color/feedback/danger/fill` | oblivion | Stepper_Item: fill; Separator: fill |
| `color/feedback/info/fill` | oblivion | Stepper_Item: fill; Separator: fill |
| `color/feedback/success/fill` | oblivion | Stepper_Item: fill; Separator: fill |
| `color/feedback/warning/fill` | oblivion | Stepper_Item: fill; Separator: fill |
| `color/surface/hover` | oblivion | Separator: fill |
| `color/surface/inverse` | oblivion | Stepper_Item: fill; Separator: fill |
| `color/surface/sunken` | oblivion | Stepper_Item: fill |
| `color/text/secondary` | oblivion | Address: text colour; Stepper_Item: fill; Separator: fill |
| `color/text/tertiary` | oblivion | Add your address here: text colour |
| `dimension/20` | oblivion | container: gap |
| `dimension/28` | oblivion | container: gap |
| `radius/pill` | oblivion | Stepper_Item: corner radius; Separator: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/extra-large` | oblivion | container: gap |
| `space/gap/large` | oblivion | Step1: gap; Step2: gap; Step3: gap; container: gap |
| `space/gap/medium` | oblivion | Step1: gap; Step2: gap; Step3: gap |
| `space/gap/small` | oblivion | Step1: gap; Step2: gap; Step3: gap |
| `typography/body/large/font-family` | oblivion | Add your address here: font family; Address: font family |
| `typography/body/large/font-size` | oblivion | Add your address here: font size; Address: font size |
| `typography/body/large/font-weight` | oblivion | Add your address here: font weight; Address: font weight |
| `typography/body/large/line-height` | oblivion | Add your address here: line height; Address: line height |
| `typography/body/medium/font-family` | oblivion | Add your address here: font family |
| `typography/body/medium/font-size` | oblivion | Add your address here: font size |
| `typography/body/medium/font-weight` | oblivion | Add your address here: font weight |
| `typography/body/medium/line-height` | oblivion | Add your address here: line height |
| `typography/body/small/font-family` | oblivion | Add your address here: font family |
| `typography/body/small/font-size` | oblivion | Add your address here: font size |
| `typography/body/small/font-weight` | oblivion | Add your address here: font weight |
| `typography/body/small/line-height` | oblivion | Add your address here: line height |
| `typography/heading/small/font-family` | oblivion | Address: font family |
| `typography/heading/small/font-size` | oblivion | Address: font size |
| `typography/heading/small/font-weight` | oblivion | Address: font weight |
| `typography/heading/small/line-height` | oblivion | Address: line height |
| `typography/label/large/font-family` | oblivion | Address: font family |
| `typography/label/large/font-size` | oblivion | Address: font size |
| `typography/label/large/font-weight` | oblivion | Address: font weight |
| `typography/label/large/line-height` | oblivion | Address: line height |
| `typography/label/medium/font-family` | oblivion | Address: font family |
| `typography/label/medium/font-size` | oblivion | Address: font size |
| `typography/label/medium/font-weight` | oblivion | Address: font weight |
| `typography/label/medium/line-height` | oblivion | Address: line height |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Body/Small`, `Oblivion/Label/Large`, `Oblivion/Body/Medium`, `Oblivion/Body/Large`, `Oblivion/Heading/Small` **[F]**

Built from: Stepper_Item (630×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Stepper](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3599-18151)
- Code: `import {Stepper} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
