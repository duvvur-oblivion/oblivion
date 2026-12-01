---
component: Logo strip
figma_page: "❖ Logo strip"
component_sets: ["Logo strip"]
variants_total: 4
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Logo strip

A row of customer or partner logos. **[P]**

> Figma description: *A list of logos or images to display on your pages.* **[F]**

## When to use

- Marketing pages. **[P]**

From the usage notes already in Figma **[F]**:
- Display partner logos
- Showcase social media presence
- Present brand associations
- Show trusted companies
- Highlight platform integrations

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

4 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Slot1` | instance swap | component swap | Slot |
| `Slot2` | instance swap | component swap | Slot |
| `Slot3` | instance swap | component swap | Slot |
| `Slot4` | instance swap | component swap | Slot |
| `Slot5` | instance swap | component swap | Slot |
| `Slot6` | instance swap | component swap | Slot |
| `Slot7` | instance swap | component swap | Slot |
| `Slot8` | instance swap | component swap | Slot |
| `Show title` | boolean | true / false | True |
| `Title` | text | text | Trusted by the best front-end teams |
| `Appearance` | variant | Icons, Logos | Icons |
| `Show overlay` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 1216x108): vertical auto layout
  - **Trusted by the best front-end teams** (text): props: shown by:Show title,text:Title; style Oblivion/Heading/Small
  - **Icons** (frame): wrap auto layout
    - **global** (instance): → global / Style=Linear; hidden by default
    - **global** (instance): → global / Style=Linear
    - **global** (instance): → global / Style=Linear
    - **global** (instance): → global / Style=Linear
    - **global** (instance): → global / Style=Linear; hidden by default
    - **instagram** (instance): → instagram / Style=Linear
    - **global** (instance): → global / Style=Linear; hidden by default
    - **global** (instance): → global / Style=Linear
    - **global** (instance): → global / Style=Linear; hidden by default
    - **facebook** (instance): → facebook / Style=Linear
    - **global** (instance): → global / Style=Linear; hidden by default

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Icons | — | — | `color/text/primary` | — | 1 |
| Logos | — | — | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | Trusted by the best front-end teams: text colour |
| `dimension/40` | oblivion | container: gap |
| `dimension/64` | oblivion | Icons: gap; Logos: gap |
| `radius/container` | oblivion | Slot: corner radius |
| `typography/heading/small/font-family` | oblivion | Trusted by the best front-end teams: font family |
| `typography/heading/small/font-size` | oblivion | Trusted by the best front-end teams: font size |
| `typography/heading/small/font-weight` | oblivion | Trusted by the best front-end teams: font weight |
| `typography/heading/small/line-height` | oblivion | Trusted by the best front-end teams: line height |

Text styles: `Oblivion/Heading/Small` **[F]**

Built from: Slot (14×), global (13×), instagram (2×), facebook (2×) **[F]**

## Known issues

- 4 values without a token, e.g. GradientLeft: gradient_linear fill (2×); GradientRight: gradient_linear fill (2×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Logo strip](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3814-158981)
- Code: `import {LogoStrip} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
