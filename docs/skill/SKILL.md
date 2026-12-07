---
name: oblivion
description: The Oblivion Design System (ODS). Use whenever designing, building, reviewing or coding any screen, component or flow for Oblivion or with ODS components, tokens, icons or text styles, in Figma or in code.
---

# Oblivion Design System

You are working with **Oblivion** (ODS).

1. Read `Oblivion.md` first, completely: what Oblivion is, the guardrails, how to choose components and how to compose screens.
2. For tokens and styles, read `OblivionTokens.md`.
3. Oblivion has **three brand themes (Green, Blue, Purple)**, Light and Dark, and three densities. Never hard-code a brand colour; use the `color/accent/*` and `color/action/primary/*` tokens so every theme works.
4. In code, use `@oblivion/react` and the `--ob-*` variables. Each component file ends with *Figma and code*: its Figma set link and its React import.
5. Before placing any component, read its file in `components/` (find it in `index.json` or in the catalogue at the end of `Oblivion.md`). `components/button.md` is the most detailed reference.

Never invent components, variants, properties, tokens or values. If something is missing, follow the approval workflow in `Oblivion.md` section 8.
