---
component: Chat thread
figma_page: "❖ Chat thread"
component_sets: ["Chat thread"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Chat thread

A scrollable list of Chat messages. **[P]**

> Figma description: *Chat thread (Oblivion). Uses Oblivion tokens only. Code: <ChatThread />* **[F]**

## When to use

- The conversation area of an assistant or chat view. **[P]**

From the usage notes already in Figma **[F]**:
- Build entire conversational threads
- Distinguish between different speakers
- Construct complete comment sections or activity feeds
- Display a chronological sequence of events or alerts

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

No properties.

## Anatomy (default variant)

- **Container** (component, 750x440): vertical auto layout
  - **Chat message** (instance): horizontal auto layout; → Chat message / Appearance=Soft, Compact=False, Slot=Avatar
  - **Chat message** (instance): horizontal auto layout; → Chat message / Appearance=Soft, Compact=False, Slot=Avatar
  - **Chat message** (instance): horizontal auto layout; → Chat message / Appearance=Soft, Compact=False, Slot=Avatar
  - **Chat message** (instance): horizontal auto layout; → Chat message / Appearance=Soft, Compact=False, Slot=Avatar
  - **Chat message** (instance): horizontal auto layout; → Chat message / Appearance=Soft, Compact=False, Slot=Avatar; hidden by default
  - **Chat message** (instance): horizontal auto layout; → Chat message / Appearance=Soft, Compact=False, Slot=Avatar; hidden by default

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `space/gap/medium` | oblivion | Chat message: gap |
| `space/inset/2x-large` | oblivion | Chat message: padding bottom |

Built from: Chat message (4×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Assistant panel (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Chat thread](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4180-27685)
- Code: `import {ChatThread} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
