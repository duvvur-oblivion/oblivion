---
component: Chat message
figma_page: "❖ Chat message"
component_sets: ["Chat message"]
variants_total: 20
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Chat message

One message bubble in a conversation with avatar/icon and actions. **[P]**

> Figma description: *Display a chat message with icon, avatar, and actions.* **[F]**

## When to use

- AI assistant and messaging threads. **[P]**

From the usage notes already in Figma **[F]**:
- Display conversational messages
- Distinguish between different speakers
- Show bot or system responses
- Present comments with user attribution
- Include actions within messages (e.g., copy, edit)

## When not to use

- Comments on documents (use a comment pattern built from Identity + text). **[P]**
## Properties

20 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Content` | text | text | Hello! Tell me more about building AI chatbots with Oblivion DS. |
| `Avatar` | instance swap | component swap | Avatar / Size=Medium, Appearance=Photo, Status=None |
| `Icon` | instance swap | component swap | user / Style=Linear |
| `Show actions` | boolean | true / false | True |
| `Appearance` | variant | Soft, Filled, Subtle, Outlined, Naked | Soft |
| `Compact` | variant | False, True | False |
| `Slot` | variant | Avatar, Icon | Avatar |

## Anatomy (default variant)

- **Container** (component, 431x114): horizontal auto layout
  - **Avatar** (instance): → Avatar / Size=Medium, Appearance=Photo, Status=None; props: swap:Avatar
  - **Frame 3** (frame): vertical auto layout
    - **content** (frame): horizontal auto layout
      - **Hello! Tell me more about building AI chatbots with Oblivion DS.** (text): props: text:Content; style Oblivion/Body/Small
    - **actions** (frame): horizontal auto layout; props: shown by:Show actions
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True; hidden by default
      - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True; hidden by default

## Look by Appearance × Compact

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Compact | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Soft | False | — | — | `color/text/secondary` | — | 1 |
| Soft | True | — | — | `color/text/secondary` | — | 1 |
| Filled | False | — | — | `color/text/inverse` | — | 1 |
| Filled | True | — | — | `color/text/inverse` | — | 1 |
| Subtle | False | — | — | `color/text/secondary` | — | 1 |
| Subtle | True | — | — | `color/text/secondary` | — | 1 |
| Outlined | False | — | — | `color/text/secondary` | — | 1 |
| Outlined | True | — | — | `color/text/secondary` | — | 1 |
| Naked | False | — | — | `color/text/secondary` | — | 1 |
| Naked | True | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | content: border |
| `color/surface/canvas` | oblivion | content: fill |
| `color/surface/inverse` | oblivion | content: fill |
| `color/surface/raised` | oblivion | content: fill |
| `color/text/inverse` | oblivion | Hello! Tell me more about building AI chatbots with Oblivion DS.: text colour |
| `color/text/secondary` | oblivion | Hello! Tell me more about building AI chatbots with Oblivion DS.: text colour |
| `dimension/32` | oblivion | user: width |
| `radius/container` | oblivion | content: corner radius; Frame 3: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/2x-large` | oblivion | container: padding bottom |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom; content: padding top |
| `space/inset/large` | oblivion | content: padding left; content: padding right |
| `space/inset/medium` | oblivion | container: padding bottom; content: padding top; content: padding bottom |
| `space/inset/small` | oblivion | content: padding left; content: padding right |
| `typography/body/small/font-family` | oblivion | Hello! Tell me more about building AI chatbots with Oblivion DS.: font family |
| `typography/body/small/font-size` | oblivion | Hello! Tell me more about building AI chatbots with Oblivion DS.: font size |
| `typography/body/small/font-weight` | oblivion | Hello! Tell me more about building AI chatbots with Oblivion DS.: font weight |
| `typography/body/small/line-height` | oblivion | Hello! Tell me more about building AI chatbots with Oblivion DS.: line height |

Text styles: `Oblivion/Body/Small` **[F]**

Built from: Button (20×), Avatar (10×), user (10×) **[F]**

## Known issues

- 60 values without a token, e.g. Frame 3: gap 2 without token (20×); content: gap 10 without token (20×); actions: gap 2 without token (20×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Assistant panel (8), Chat thread (6) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Chat message](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4171-112893)
- Code: `import {ChatMessage} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
