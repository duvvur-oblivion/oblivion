---
component: Assistant panel
figma_page: "❖ Assistant panel"
component_sets: ["Assistant panel"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Assistant panel

A side panel combining a chat thread and composer for an AI assistant. **[P]**

> Figma description: *Assistant panel (Oblivion). Properties: Show background (False, True). Uses Oblivion tokens only. Code: <AssistantPanel />* **[F]**

## When to use

- Docked AI assistant inside the app (e.g. 'Ask Oblivion'). **[P]**

From the usage notes already in Figma **[F]**:
- It is the right choice when you need to:
- Quickly assemble a standar

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show background` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 645x380): vertical auto layout
  - **default** (frame): vertical auto layout
    - **Chat thread** (instance): vertical auto layout; → Chat thread
  - **prompt** (frame): vertical auto layout
    - **Chat composer** (instance): vertical auto layout; → Chat composer / Appearance=Outlined

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | prompt: border |
| `color/surface/canvas` | oblivion | Chat composer: fill; container: fill; ChatPalette: fill |
| `color/surface/raised` | oblivion | container: fill |
| `radius/control` | oblivion | container: corner radius; prompt: corner radius; ChatPalette: corner radius |
| `space/gap/small` | oblivion | Chat composer: gap |
| `space/inset/large` | oblivion | default: padding left; default: padding top; default: padding right; default: padding bottom |
| `space/inset/medium` | oblivion | Chat composer: padding left; Chat composer: padding right |
| `space/inset/small` | oblivion | Chat composer: padding top; Chat composer: padding bottom |

Effect styles: `Oblivion/Elevation/Floating` **[F]**

Built from: Chat thread (2×), Chat composer (2×) **[F]**

## Known issues

- 2 values without a token, e.g. default: gap 10 without token (2×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Assistant panel](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4200-41965)
- Code: `import {AssistantPanel} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
