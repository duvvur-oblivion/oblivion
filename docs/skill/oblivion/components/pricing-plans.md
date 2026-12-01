---
component: Pricing plans
figma_page: "❖ Pricing plans"
component_sets: ["Pricing plans"]
variants_total: 3
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Pricing plans

A grid of Pricing plan cards. **[P]**

> Figma description: *Display a list of pricing plans in a responsive grid layout.* **[F]**

## When to use

- Pricing pages. **[P]**

From the usage notes already in Figma **[F]**:
- Compare multiple subscription options
- View different pricing tiers side-by-side
- Understand plan differences
- Make informed purchase decisions
- See feature comparisons

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

3 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `Compact` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 1216x1000): vertical auto layout
  - **Row1** (frame): horizontal auto layout
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False; hidden by default
  - **Row2** (frame): horizontal auto layout
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False; hidden by default
  - **Row3** (frame): horizontal auto layout; hidden by default
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False
    - **Pricing plan** (instance): vertical auto layout; → Pricing plan / Appearance=Outlined, Orientation=Vertical, Highlight=False; hidden by default

## Look by Compact

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Compact | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| False | — | — | — | — | 1 |
| True | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Pricing plan: border |
| `color/surface/canvas` | oblivion | Pricing plan: fill |
| `dimension/384` | oblivion | Pricing plan: width |
| `dimension/44` | oblivion | Pricing plan: padding top; Pricing plan: padding bottom |
| `radius/card` | oblivion | Pricing plan: corner radius |
| `space/gap/2x-large` | oblivion | container: gap; Row1: gap; Row2: gap |
| `space/gap/extra-large` | oblivion | Pricing plan: gap |
| `space/inset/2x-large` | oblivion | Pricing plan: padding left; Pricing plan: padding right; Pricing plan: padding top; Pricing plan: padding bottom |

Built from: Pricing plan (18×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Pricing plans](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3633-33181)
- Code: `import {PricingPlans} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
