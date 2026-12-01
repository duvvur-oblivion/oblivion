---
component: Language select
figma_page: "❖ Language select"
component_sets: ["Language select"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Language select

Chooses the interface language. **[P]**

> Figma description: *Language select (Oblivion). Uses Oblivion tokens only. Code: <LanguageSelect />* **[F]**

## When to use

- Settings, footer or header, once per app. **[P]**

From the usage notes already in Figma **[F]**:
- Switch between different languages
- Change application locale
- Select regional preferences
- Access multilingual content
- Choose display language

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 192x32): vertical auto layout
  - **Combobox / Select** (instance): vertical auto layout; → Combobox / Select / Size=Medium

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `space/gap/small` | oblivion | Combobox / Select: gap |

Built from: Combobox (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Language select](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3584-16890)
- Code: `import {LanguageSelect} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/navigation.tsx))
