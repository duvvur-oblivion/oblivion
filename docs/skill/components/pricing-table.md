---
component: Pricing table
figma_page: "❖ Pricing table"
component_sets: ["Pricing table"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Pricing table

A feature comparison table across plans. **[P]**

> Figma description: *Pricing table (Oblivion). Uses Oblivion tokens only. Code: <PricingTable />* **[F]**

## When to use

- Pricing pages under the plan cards. **[P]**

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 1536x636): horizontal auto layout
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=False
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=False
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=True
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=False
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=False; hidden by default
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=False; hidden by default
  - **Pricing table column** (instance): vertical auto layout; → Pricing table column / Highlight=False; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Pricing table column: border |
| `color/surface/sunken` | oblivion | Pricing table column: fill |
| `radius/container` | oblivion | Pricing table column: corner radius |

Built from: Pricing table column (4×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Pricing table](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4090-14727)
- Code: `import {PricingTable} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
