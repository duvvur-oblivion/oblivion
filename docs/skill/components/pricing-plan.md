---
component: Pricing plan
figma_page: "❖ Pricing plan"
component_sets: ["Pricing plan"]
variants_total: 24
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Pricing plan

One plan card with price, features and action. **[P]**

> Figma description: *A customizable pricing plan to display in a pricing page.* **[F]**

## When to use

- Pricing pages. **[P]**

From the usage notes already in Figma **[F]**:
- View subscription options
- Compare pricing tiers
- See plan features
- Understand service offerings
- Make purchase decisions

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

24 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title` | text | text | Title |
| `Show badge` | boolean | true / false | True |
| `Description` | text | text | For bootstrappers and indie hackers. |
| `Discount` | text | text | $249 |
| `Show discount` | boolean | true / false | True |
| `Price` | text | text | $199 |
| `Show billing period` | boolean | true / false | True |
| `Show billing cycle` | boolean | true / false | True |
| `Show features` | boolean | true / false | True |
| `Tagline` | text | text | Pay once, own it forever |
| `Show tagline` | boolean | true / false | True |
| `Terms` | text | text | Invoices and receipts available. |
| `Show terms` | boolean | true / false | True |
| `Appearance` | variant | Outlined, Soft, Subtle, Filled | Outlined |
| `Orientation` | variant | Vertical, Horizontal, Horizontal (mobile) | Vertical |
| `Highlight` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 384x484): vertical auto layout
  - **Header** (frame): vertical auto layout
    - **Title + description** (frame): vertical auto layout
      - **Title + badge** (frame): horizontal auto layout
      - **For bootstrappers and indie hackers.** (text): props: text:Description; style Oblivion/Body/Large
    - **PricingInfos** (frame): horizontal auto layout
      - **$249** (text): props: shown by:Show discount,text:Discount; style Oblivion/Heading/Small
      - **$199** (text): props: text:Price; style Oblivion/Heading/Large
      - **BillingInfos** (frame): vertical auto layout
  - **Features** (frame): vertical auto layout; props: shown by:Show features
    - **Feature 1** (frame): horizontal auto layout
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 2** (frame): horizontal auto layout
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 3** (frame): horizontal auto layout
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 4** (frame): horizontal auto layout
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 5** (frame): horizontal auto layout
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 6** (frame): horizontal auto layout; hidden by default
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 7** (frame): horizontal auto layout; hidden by default
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 8** (frame): horizontal auto layout; hidden by default
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 9** (frame): horizontal auto layout; hidden by default
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
    - **Feature 10** (frame): horizontal auto layout; hidden by default
      - **tick-circle** (instance): → tick-circle / Style=Linear
      - **One developer** (text): style Oblivion/Body/Medium
  - **Footer** (frame): vertical auto layout
    - **Pay once, own it forever** (text): props: shown by:Show tagline,text:Tagline; style Oblivion/Body/Large
    - **Button / Primary** (instance): horizontal auto layout; → Button / Primary / Appearance=Filled, Size=Large, State=Default, Slot=Icon, Square=False
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Large, State=Default, Slot=Icon, Square=False; hidden by default
    - **Invoices and receipts available.** (text): props: shown by:Show terms,text:Terms; style Oblivion/Body/Small

## Look by Appearance × Highlight

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Highlight | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Outlined | False | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Soft | False | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Subtle | False | `color/surface/raised` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Subtle | True | `color/surface/raised` | `color/accent/default` (2px) | `color/text/primary` | — | 1 |
| Soft | True | `color/surface/raised` | `color/accent/default` (2px) | `color/text/primary` | — | 1 |
| Filled | False | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Filled | True | `color/surface/inverse` | `color/accent/default` (2px) | `color/surface/canvas` | — | 1 |
| Outlined | True | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Button / Primary: fill; container: border |
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Badge: border; container: border |
| `color/surface/canvas` | oblivion | container: fill; Title: text colour; Badge: fill; Pay once, own it forever: text colour; $199: text colour |
| `color/surface/inverse` | oblivion | Badge: fill; container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | One developer: text colour; For bootstrappers and indie hackers.: text colour; $249: text colour; billed annually: text colour; /month: text colour |
| `color/text/primary` | oblivion | Title: text colour; $199: text colour |
| `color/text/secondary` | oblivion | One developer: text colour; billed annually: text colour; Pay once, own it forever: text colour; For bootstrappers and indie hackers.: text colour |
| `color/text/tertiary` | oblivion | One developer: text colour; $249: text colour; /month: text colour; Invoices and receipts available.: text colour; For bootstrappers and indie hackers.: text colour |
| `dimension/384` | oblivion | container: width |
| `radius/card` | oblivion | container: corner radius |
| `radius/control` | oblivion | Badge: corner radius; Button / Primary: corner radius |
| `space/gap/3x-large` | oblivion | Left: gap |
| `space/gap/extra-large` | oblivion | container: gap; Header: gap |
| `space/gap/extra-small` | oblivion | Badge: gap; PricingInfos: gap |
| `space/gap/medium` | oblivion | Title + badge: gap; Features: gap; Divider: gap; Right: gap; Footer: gap |
| `space/gap/small` | oblivion | Title + description: gap; Feature 1: gap; Feature 2: gap; Feature 3: gap; Feature 4: gap |
| `space/inset/2x-large` | oblivion | container: padding left; container: padding top; container: padding right; container: padding bottom |
| `space/inset/extra-large` | oblivion | Right: padding left; Right: padding top; Right: padding right; Right: padding bottom |
| `space/inset/extra-small` | oblivion | Badge: padding top; Badge: padding bottom; Badge: padding left; Badge: padding right |
| `space/inset/medium` | oblivion | Button / Primary: padding left; Button / Primary: padding right |
| `space/inset/small` | oblivion | Button / Primary: padding top; Button / Primary: padding bottom; Badge: padding left; Badge: padding right |
| `typography/body/large/font-family` | oblivion | For bootstrappers and indie hackers.: font family; Pay once, own it forever: font family |
| `typography/body/large/font-size` | oblivion | For bootstrappers and indie hackers.: font size; Pay once, own it forever: font size |
| `typography/body/large/font-weight` | oblivion | For bootstrappers and indie hackers.: font weight; Pay once, own it forever: font weight |
| `typography/body/large/line-height` | oblivion | For bootstrappers and indie hackers.: line height; Pay once, own it forever: line height |
| `typography/body/medium/font-family` | oblivion | One developer: font family |
| `typography/body/medium/font-size` | oblivion | One developer: font size |
| `typography/body/medium/font-weight` | oblivion | One developer: font weight |
| `typography/body/medium/line-height` | oblivion | One developer: line height |
| `typography/body/small/font-family` | oblivion | Invoices and receipts available.: font family |
| `typography/body/small/font-size` | oblivion | Invoices and receipts available.: font size |
| `typography/body/small/font-weight` | oblivion | Invoices and receipts available.: font weight |
| `typography/body/small/line-height` | oblivion | Invoices and receipts available.: line height |
| `typography/heading/large/font-family` | oblivion | $199: font family |
| `typography/heading/large/font-size` | oblivion | $199: font size |
| `typography/heading/large/font-weight` | oblivion | $199: font weight |
| `typography/heading/large/line-height` | oblivion | $199: line height |
| `typography/heading/medium/font-family` | oblivion | Title: font family |
| `typography/heading/medium/font-size` | oblivion | Title: font size |
| `typography/heading/medium/font-weight` | oblivion | Title: font weight |
| `typography/heading/medium/line-height` | oblivion | Title: line height |
| `typography/heading/small/font-family` | oblivion | $249: font family |
| `typography/heading/small/font-size` | oblivion | $249: font size |
| `typography/heading/small/font-weight` | oblivion | $249: font weight |
| `typography/heading/small/line-height` | oblivion | $249: line height |
| `typography/label/medium/font-family` | oblivion | billed annually: font family; /month: font family |
| `typography/label/medium/font-size` | oblivion | billed annually: font size; /month: font size |
| `typography/label/medium/font-weight` | oblivion | billed annually: font weight; /month: font weight |
| `typography/label/medium/line-height` | oblivion | billed annually: line height; /month: line height |

Text styles: `Oblivion/Heading/Medium`, `Oblivion/Body/Large`, `Oblivion/Heading/Small`, `Oblivion/Heading/Large`, `Oblivion/Label/Medium`, `Oblivion/Body/Medium`, `Oblivion/Body/Small` **[F]**

Built from: tick-circle (240×), Badge (24×), Button (24×), Divider (16×) **[F]**

## Known issues

- 15 values without a token, e.g. BillingInfos: gap 4 without token (15×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Pricing plans (21) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Pricing plan](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3631-52790)
- Code: `import {PricingPlan} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
