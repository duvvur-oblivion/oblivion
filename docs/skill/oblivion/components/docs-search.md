---
component: Docs search
figma_page: "❖ Docs search"
component_sets: ["Docs search"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Docs search

Search across documentation pages. **[P]**

> Figma description: *Docs search (Oblivion). Uses Oblivion tokens only. Code: <DocsSearch />* **[F]**

## When to use

- Docs sites; opened from Docs search button. **[P]**

From the usage notes already in Figma **[F]**:
- Search through documentation
- Find specific content quickly
- Access command-like search
- Navigate site content
- Filter through sections

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 1440x800): vertical auto layout
  - **Command palette** (instance): → Command palette / Open=Modal

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/surface/raised` | oblivion | Command palette: fill |

Built from: Command palette (1×) **[F]**

## Known issues

- 1 values without a token, e.g. container: gap 10 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Docs search](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3660-11856)
- Code: `import {DocsSearch} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/overlays.tsx))
