---
component: Chat composer
figma_page: "❖ Chat composer"
component_sets: ["Chat composer"]
variants_total: 4
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Chat composer

The input area where the user writes a chat message, with actions. **[P]**

> Figma description: *Chat composer (Oblivion). Properties: Appearance (Naked, Outlined, Soft, Subtle); Show header; Show footer; Show leading; Chat prompt submit; Text. Uses Oblivion tokens only. Code: <ChatComposer />* **[F]**

## When to use

- Bottom of a chat thread or assistant panel. **[P]**

From the usage notes already in Figma **[F]**:
- Compose and send messages in a chat
- Interact with an AI assistant or chatbot
- Write a reply in a comment thread
- Enter commands or queries in a dedicated input ar

## When not to use

- General multi-line text entry in forms (use Text area). **[P]**
## Properties

4 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show header` | boolean | true / false | False |
| `Show footer` | boolean | true / false | False |
| `Show leading` | boolean | true / false | False |
| `Chat prompt submit` | instance swap | component swap | ButtonPrimary / ◆ Variant=Solid, 📏 Size=xs, 🚦 State=Default, ◆ Slot=Icon, 👁️ Square=True |
| `Text` | text | text | Type your message here... |
| `Appearance` | variant | Outlined, Soft, Subtle, Naked | Outlined |

## Anatomy (default variant)

- **Container** (component, 473x40): vertical auto layout
  - **header** (frame): vertical auto layout; props: shown by:Show header; hidden by default
    - **HeaderSlot** (frame): horizontal auto layout
      - **Slot** (instance): vertical auto layout; → Slot
  - **body** (frame): horizontal auto layout
    - **textarea** (frame): horizontal auto layout
      - **leading** (frame): vertical auto layout; props: shown by:Show leading; hidden by default
      - **text** (text): props: text:Text; style Oblivion/Body/Large
    - **ChatPromptSubmit** (instance): horizontal auto layout; → ButtonPrimary / ◆ Variant=Solid, 📏 Size=xs, 🚦 State=Default, ◆ Slot=Icon, 👁️ Square=True; props: swap:Chat prompt submit
  - **footer** (frame): horizontal auto layout; props: shown by:Show footer; hidden by default
    - **FooterSlot** (frame): vertical auto layout
      - **Slot** (instance): vertical auto layout; → Slot

## Look by Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Outlined | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Soft | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Subtle | `color/surface/raised` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Naked | — | — | `color/text/primary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | text: text colour |
| `dimension/36` | oblivion | textarea: padding right |
| `radius/container` | oblivion | container: corner radius |
| `radius/control` | oblivion | Slot: corner radius |
| `space/gap/extra-small` | oblivion | ChatPromptSubmit: gap |
| `space/gap/small` | oblivion | container: gap; HeaderSlot: gap; textarea: gap |
| `space/inset/extra-small` | oblivion | ChatPromptSubmit: padding left; ChatPromptSubmit: padding top; ChatPromptSubmit: padding right; ChatPromptSubmit: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom |
| `typography/body/large/font-family` | oblivion | text: font family |
| `typography/body/large/font-size` | oblivion | text: font size |
| `typography/body/large/font-weight` | oblivion | text: font weight |
| `typography/body/large/line-height` | oblivion | text: line height |
| `missing` | legacy | ChatPromptSubmit: fill |
| `external variable (not in this file)` | external | ChatPromptSubmit: corner radius |

Text styles: `Oblivion/Body/Large` **[F]**

Built from: Slot (12×), ButtonPrimary (4×) **[F]**

## Known issues

- 16 bindings still point to **external variables that are not in this file**. Agents must not copy these values. **[!]**
- Uses **legacy variables**: `missing`. Not Oblivion tokens; do not reuse. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Assistant panel (2) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Chat composer](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4180-53742)
- Code: `import {ChatComposer} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
