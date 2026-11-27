---
component: Language select
figma_page: "❖ Language select"
component_sets: ["Language select"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026)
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
| `external variable (not in this file)` | external | Combobox / Select: gap |

Built from: Combobox (1×) **[F]**

## Known issues

- 1 bindings point to **external variables that are not in this file** (left over from the original library). The values still show, but they are not Oblivion tokens. Agents must not copy them. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
