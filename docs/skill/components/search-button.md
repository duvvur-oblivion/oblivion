---
component: Search button
figma_page: "❖ Search button"
component_sets: ["Search button"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Search button

A button styled as a search field that opens Search dialog. **[P]**

> Figma description: *A pre-styled Button to open the ContentSearch modal.* **[F]**

## When to use

- Top bar or Sidebar. **[P]**

From the usage notes already in Figma **[F]**:
- Trigger search interfaces
- Access search functionality
- Open command palettes
- Launch search modals
- Start content discovery

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 174x32): vertical auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Medium, State=Default, Slot=Icon, Square=False
  - **Kbd** (frame): horizontal auto layout
    - **Keyboard key** (instance): vertical auto layout; → Keyboard key / Size=Small, Appearance=Outlined, Label=⌘
    - **Keyboard key** (instance): vertical auto layout; → Keyboard key / Size=Small, Appearance=Outlined, Label=↖

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | Keyboard key: border; Button / Neutral: border |
| `color/surface/canvas` | oblivion | Keyboard key: fill; Button / Neutral: fill |
| `radius/control` | oblivion | Keyboard key: corner radius; Button / Neutral: corner radius |
| `space/gap/small` | oblivion | Button / Neutral: gap |
| `space/inset/extra-small` | oblivion | Keyboard key: padding left; Keyboard key: padding right |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |

Built from: Keyboard key (2×), Button (1×) **[F]**

## Known issues

- 1 values without a token, e.g. Kbd: gap 4 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Sidebar (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Search button](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3981-35325)
- Code: `import {SearchButton} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
