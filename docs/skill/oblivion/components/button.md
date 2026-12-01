---
component: Button
figma_page: "❖ Button"
figma_sets: ["Button / Primary", "Button / Neutral", "Button / Secondary", "Button / Danger", "Button / Success", "Button / Info", "Button / Warning"]
variants_per_set: 480
total_variants: 3360
spec_version: 1.1 (27 Nov 2026: final fixes applied)
source: Read-only export of "Oblivion Design System V1", 26 Nov 2026 (plugin v23). Every token, value and count below was read from the file; nothing is assumed.
machine_readable: button.json (same folder)
read_first: ../Oblivion.md
status: approved 27 Nov 2026. Rules marked [P] are approved conventions; [F] describe the file as it is.
---

# Button

> **How to read this file.** Each rule carries a source tag:
> **[F]** read directly from the Figma file (component structure, token bindings, real usage).
> **[T]** derived from the existing token's own name and description in the Figma Variables panel.
> **[P]** convention (approved 27 Nov 2026): not encoded in the Figma file itself, but binding for agents.
> **[!]** a known defect or limitation in the current component. Agents must work around it as described and must not fix it themselves.

---

## Layer 1 · Parent component

### 1.1 Overview

The Button is the clickable control that starts an action (submit, confirm, open, close, navigate to a step). It is a single horizontal row: optional leading element, optional label, optional trailing element, all inside one container with a fill, an optional border and rounded corners. **[F]**

It exists so every action in an Oblivion interface looks and behaves the same way: one height per size, one corner radius, one set of colours per intent, and the same hover, focus and disabled treatment everywhere. Building an action by hand (a frame with text) breaks all of these. **[F]**

### 1.2 Where it lives and how it is organised

The Button is **seven component sets**, one per colour intent, all on the page `❖ Button`. Each set has the same five variant axes and the same properties. **[F]**

| Component set | Intent (what the colour means) | Colour family (from the token descriptions) |
|---|---|---|
| `Button / Primary` | The main action of a view or step | `color/accent/*`: "Oblivion green: the one accent. Main actions and selected states." **[T]** |
| `Button / Neutral` | Actions without brand emphasis; utility controls | `color/surface/*`, `color/text/*`, `color/border/*` **[T]** |
| `Button / Secondary` | Low-emphasis alternative actions | `color/surface/hover`, `color/text/secondary` **[F]** |
| `Button / Danger` | Destructive or irreversible actions | `color/feedback/danger/*` **[T]** |
| `Button / Success` | Actions inside a success context (e.g. a success alert or toast) | `color/feedback/success/*` **[T]** |
| `Button / Info` | Actions inside an informational context | `color/feedback/info/*` **[T]** |
| `Button / Warning` | Actions inside a warning context | `color/feedback/warning/*` **[T]** |

480 variants per set = 6 Appearance × 5 Size × 4 State × 2 Slot × 2 Square. 3,360 variants in total. Every combination exists in every set. **[F]**

### 1.3 Properties

| Property | Type | Values | Default | What it does |
|---|---|---|---|---|
| `Appearance` | Variant | Filled, Outlined, Subtle, Soft, Ghost, Link | Filled | Visual weight: how much fill and border the button has. **[F]** |
| `Size` | Variant | Extra small, Small, Medium, Large, Extra large | Extra small | Height, padding, gap, label style and icon size. **[F]** |
| `State` | Variant | Default, Hover, Focused, Disabled | Default | Interaction state. There is **no Pressed / Active state**. **[F][!]** |
| `Slot` | Variant | Icon, Avatar | Icon | Whether the leading/trailing elements are icons or avatars. **[F]** |
| `Square` | Variant | False, True | False | True makes horizontal padding equal to vertical padding (for icon-only buttons). It does **not** hide the label. **[F]** |
| `Label` | Text | any | "Button" | The label text. **[F]** |
| `Show label` | Boolean | true / false | true | Shows or hides the label. Set to false for icon-only buttons. **[F]** |
| `Show leading icon` | Boolean | true / false | true | Shows the icon before the label (Slot = Icon). **[F]** |
| `Leading icon` | Instance swap | any Iconsax icon | `shapes / Style=Linear` | Which icon is shown before the label. **[F]** |
| `Show trailing icon` | Boolean | true / false | false | Shows the icon after the label (Slot = Icon). **[F]** |
| `Trailing icon` | Instance swap | any Iconsax icon | `shapes / Style=Linear` | Which icon is shown after the label. **[F]** |
| `Show leading avatar` | Boolean | true / false | true | Shows the avatar before the label (Slot = Avatar). **[F]** |
| `Show trailing avatar` | Boolean | true / false | false | Shows the avatar after the label (Slot = Avatar). **[F]** |

Note: the `Show label` property has a different internal key in `Button / Neutral` (`Show label#48:0`) than in the other six sets (`Show label#45:0`). Agents must match properties by their name before the `#`, never by the full key. **[F][!]**

Note: the default instance is `Extra small` + `Show leading icon = true` with the placeholder `shapes` icon. An agent must always set Size explicitly and either swap the icon for a meaningful one or turn `Show leading icon` off. Leaving the `shapes` placeholder visible is never correct. **[F]**

### 1.4 Anatomy

```
┌─ Container (the component itself) ──────────────────────────────┐
│  auto layout · horizontal · hug × hug · items centred vertically │
│  fill · border (some appearances) · radius/control corners      │
│                                                                  │
│  [Leading element]   Label   [Trailing element]                  │
│   icon or avatar     text    icon or avatar                      │
└──────────────────────────────────────────────────────────────────┘
```

| Layer | Type | Controlled by | Tokens |
|---|---|---|---|
| Container | Component frame, auto layout horizontal, hug width and height | Appearance, State, Size, Square | fill, border, `radius/control`, `space/inset/*` padding, `space/gap/*` gap **[F]** |
| Leading icon (`shapes`) | Iconsax icon instance, fixed 16 / 20 / 24 px | `Show leading icon`, `Leading icon` | Its single "Icon" layer is filled with the same colour token as the label **[F]** |
| Leading avatar | Avatar instance (Photo) | `Show leading avatar` (Slot = Avatar) | `radius/pill` **[F]** |
| Label (`Button`) | Text, hug, left-aligned, single line | `Show label`, `Label` | Oblivion text style per size (below) + label colour token **[F]** |
| Trailing icon / avatar | as leading | `Show trailing icon` / `Show trailing avatar` | as leading **[F]** |

Icons: every icon is an Iconsax set with six styles (Linear, Outline, Bold, Bulk, Broken, Twotone). The Button overrides the icon's "Icon" layer with its own label colour token, so the icon always matches the label, in every style and theme. **[F]**

### 1.5 Size scale

| Size | Height | Padding X / Y (standard) | Padding (Square) | Gap | Label text style | Icon | Avatar |
|---|---|---|---|---|---|---|---|
| Extra small | 24 | 8 `space/inset/small` / 4 `space/inset/extra-small` | 4 `space/inset/extra-small` | 4 `space/gap/extra-small` | `Oblivion/Label/Medium` (12/16, 500) | 16 | Avatar 3x small |
| Small | 32 | 12 `space/inset/medium` / 8 `space/inset/small` | 8 `space/inset/small` | 8 `space/gap/small` | `Oblivion/Label/Medium` (12/16, 500) | 16 | Avatar 3x small |
| Medium | 36 | 12 `space/inset/medium` / 8 `space/inset/small` | 8 `space/inset/small` | 8 `space/gap/small` | `Oblivion/Label/Large` (14/20, 500) | 20 | Avatar 2x small |
| Large | 40 | 12 `space/inset/medium` / 8 `space/inset/small` | 8 `space/inset/small` | 8 `space/gap/small` | `Oblivion/Body/Large` (16/24, **400**) | 24 | Avatar Extra small |
| Extra large | 48 | 16 `space/inset/large` / 12 `space/inset/medium` | 12 `space/inset/medium` | 8 `space/gap/small` | `Oblivion/Body/Large` (16/24, **400**) | 24 | Avatar Extra small |

All sizes use `radius/control` (8 px) for all four corners. **[F]**

Since 27 Nov 2026 every size has its own height: 24 · 32 · 36 · 40 · 48. (Large used to equal Medium; it now uses what was Extra large, and Extra large grew to 48.) **[F]**

**[!] Extra large drops to weight 400** (`Oblivion/Body/Large`), while every other size uses a 500-weight label style. This is the current component; do not override the text style. **[F]**

### 1.6 Colour by appearance

The appearance decides which *roles* are used; the intent decides the colour family. For Primary and the four feedback intents the pattern is identical; Neutral and Secondary use neutral roles. **[F]**

| Appearance | Container | Border | Label + icon | Visual weight |
|---|---|---|---|---|
| Filled | solid intent fill (`…/fill`, `accent/default`) | none | `color/surface/canvas` (inverted text on the solid fill) | Highest |
| Outlined | none (Neutral: `surface/canvas`) | 1px intent border | intent text colour | Medium |
| Subtle | soft intent fill | 1px intent border | intent text colour | Medium |
| Soft | soft intent fill | none | intent text colour | Medium-low |
| Ghost | none; soft fill only on hover/focus | none | intent text colour | Low |
| Link | none | none (2px only when focused) | intent text colour | Lowest; text-like |

The complete per-intent, per-state token tables are in section 3.3 (and in `button.json → colors`).

### 1.7 Behaviour and interaction

- **Hover** changes fill (and sometimes label) as listed in 3.3. **[F]** **[!]** In several combinations Hover is identical to Default, so there is no visible hover: Filled in Neutral, Secondary, Success, Info, Warning and Danger; Soft and Subtle in Primary, Secondary and all feedback intents; Link in Secondary and all feedback intents. Only Primary Filled (`accent/hover`), Ghost, Outlined and some Neutral variants change on hover.
- **Focused** shows a focus indicator. Filled uses the effect style `focus/<intent>` (a double ring: spread 2 + 4). Outlined, Subtle, Soft, Ghost and Link use a 2px border in the intent's strong colour (Soft and Ghost got it on 27 Nov 2026). **[F]**
- **Disabled** is the same colours at **75% layer opacity**. No disabled token is used (`color/text/disabled` exists but the Button does not use it). **[F]** **[!]** 75% is a weak signal; disabled buttons can look enabled.
- **Pressed / Active**: not available. **[F][!]**
- **Loading**: not available (no spinner property or variant). **[F][!]**
- **Width**: always hugs its content. There is no full-width variant; the instance can be set to Fill container in a parent auto layout (that is a layout setting of the instance, not a style override, and is allowed). **[F]**
- **Label**: single line, never wraps (auto-resize width and height). **[F]**

### 1.8 Accessibility

| Topic | Rule | Source |
|---|---|---|
| Target size | Extra small is 24 × 24 at minimum, the WCAG 2.2 AA minimum (2.5.8). Prefer Small (32) or larger for primary touch targets. | [F] heights · [P] preference |
| Icon-only buttons | Need an accessible name. Keep `Label` filled with the action name even when `Show label = false`, so developers have the text for `aria-label`. | [P] |
| Contrast, Filled | Label uses `color/surface/canvas` on the intent fill. The token descriptions guarantee AA only for `…/text` tokens on neutral or subtle backgrounds; the Filled pairing is not described as AA-checked. | [T] |
| Contrast, other appearances | Label uses `color/accent/text` or `color/feedback/*/text`: "AA in both themes" / "(AA)". | [T] |
| Focus visible | Present on every appearance (Filled: effect style; all others: 2px border). | [F] |
| Disabled | Opacity-only. Never rely on a disabled button alone to explain why an action is unavailable; add helper text nearby. | [F][P] |
| Colour meaning | Danger / Success / Warning / Info colour must be backed by the label text (e.g. "Delete project"), never by colour alone. | [P] |

### 1.9 Composition and dependencies

- Depends on: Iconsax icon sets (`❖ Icons`), `Avatar` (`❖ Avatar`), Oblivion text styles, Oblivion 2 · Theme and Oblivion 3 · Scale variables. **[F]**
- Used inside (from Figma's own instance list for `Button / Neutral`): Alert, Toast, Number field, Table, Calendar, File upload, Pagination, Banner, Button group, Popover, Dropdown menu, Chat message, Form field, Collapsible, Header, Footer and more, ~7,100 instances. **[F]**
- The most common real uses are icon-only utility buttons: `Link + Square` (close / dismiss, ~3,500) and `Ghost + Square` (~1,000); followed by `Outlined` text buttons (~1,300). **[F]**
- For two or more buttons that must look attached, use the existing **Button group** component instead of placing buttons edge to edge. **[F]** (Button group exists with 65+ uses.)

### 1.10 Known defects in the current component [!]

These are documented, not fixed: this is a documentation exercise. Each needs a human decision before the component changes.

| # | Defect | Effect | Agent rule until fixed |
|---|---|---|---|
| D1 | ~~Double transparency~~ **Fixed 27 Nov 2026.** The extra layer opacity was removed; Soft, Subtle, Outlined and Ghost-hover now show their token at its intended strength. | — | — |
| D2 | `Button / Secondary` Filled uses `color/text/secondary` (a text token) as its fill. | Works visually, but the token role is wrong. | Use as is. Never copy this pairing into new components. |
| D3 | No visible hover in many combinations (list in 1.7). | Users get no hover feedback. | Nothing to do in design files; note it in handoff. |
| D4 | ~~No focus ring on Soft and Ghost~~ **Fixed 27 Nov 2026** (2px border, same token as Subtle). | — | — |
| D5 | Disabled = 75% opacity only, no disabled token. | Weak disabled signal. | Pair a disabled button with helper text explaining why. |
| D6 | ~~Medium = Large~~ **Fixed 27 Nov 2026**: Large = 40, Extra large = 48. | — | — |
| D7 | No Pressed, Loading or full-width variant. | — | Do not imitate them with overrides. Flag the need. |
| D8 | The old documentation frames on this page (`Button - Usage`, `- Structure`, `- Documentation`) still use the old Nuxt names: "Solid", "Outline", "Focus", `--ui-bg-inverted`, "3-TOKENS". The real values are Filled, Outlined, Focused, Oblivion tokens. | Conflicting docs. | This file and the new Figma documentation frames win. |
| D9 | The legacy style-guide pages (`〰️ Presets`, `〰️ Getting Started`) describe the old Nuxt colour collections (switchable Primary green/sky/purple/teal). The Button uses only Oblivion 2 · Theme and Oblivion 3 · Scale. | Conflicting docs. | The Oblivion collections and their descriptions are authoritative. |
| D10 | A collection named `Oblivion · Primitives` (40 variables) exists next to `Oblivion 1 · Primitives` (120). Its own descriptions say it only feeds the old `--ui-*` roles. | Legacy. | Never use it; see `OblivionTokens.md`. |

---

## Layer 2 · Variants

There are 3,360 variants, but they come from five independent choices. An agent selects a variant by answering five questions in this order: **Intent → Appearance → Size → Slot/Square → State**. Every combination exists in every set, so any answer is valid; the guidance below says which answer is *correct* for a situation.

### 2.1 Intent (which component set)

#### Button / Primary
- **Purpose:** the main action of the current view, dialog or step. Uses Oblivion green, "the one accent" **[T]**.
- **Use when:** the action completes the user's task (Save, Create, Continue, Send, Confirm a non-destructive action).
- **Do not use when:** the action is destructive (→ Danger); there is already a Primary Filled in the same view or region **[P]**; the action is a utility (close, more, copy) (→ Neutral).
- **Typical appearances:** Filled for the main action; Link for an inline accent action; Soft or Subtle for a quieter accent action.

#### Button / Neutral
- **Purpose:** actions without brand emphasis and all utility controls.
- **Use when:** secondary actions next to a Primary (Cancel, Back), toolbar actions, icon-only utility buttons (close, more, expand), actions inside neutral containers. It is the most-used set in the file **[F]**.
- **Do not use when:** the action is the main action of the view (→ Primary) or destructive (→ Danger).
- **Notes:** Neutral Filled is a high-emphasis *inverse* button (`color/surface/inverse` container); use it only when a strong action must not use the accent **[P]**. Neutral Outlined has a canvas fill (`color/surface/canvas`), so it stays opaque on any background.

#### Button / Secondary
- **Purpose:** a low-emphasis neutral alternative (grey fill on hover/soft).
- **Use when:** you need a quieter alternative to Neutral Outlined, e.g. a tertiary action inside a card **[P]**.
- **Do not use when:** Neutral fits; the two sets overlap heavily. When unsure, choose Neutral **[P]**.
- **Notes:** see D2.

#### Button / Danger
- **Purpose:** destructive or irreversible actions (Delete, Remove, Revoke, Discard).
- **Use when:** the action deletes data or cannot be undone. Filled for the confirming action in a confirmation dialog; Ghost or Link for a destructive action inside a list or menu row **[P]**.
- **Do not use when:** the action is merely negative but safe (Cancel, Close) (→ Neutral).

#### Button / Success · Button / Info · Button / Warning
- **Purpose:** actions that belong to a feedback message of the same type: an action inside a success / info / warning Alert, Banner or Toast **[T]** (tokens are named `color/feedback/<type>/*` and described as fills for "badges, banners, toasts").
- **Use when:** the button sits inside a container of the same feedback type, so its colour matches the message.
- **Do not use when:** outside a feedback container; never to mean "positive action" (Success is not a second Primary) **[P]**.

### 2.2 Appearance

| Appearance | Purpose | Use when | Do not use when |
|---|---|---|---|
| **Filled** | Highest emphasis. Solid intent fill, inverted label (`color/surface/canvas`). | The single most important action in a region (Primary), a destructive confirmation (Danger), the action of a feedback message (Success/Info/Warning). | More than one Filled of the same intent in one region **[P]**; dense lists or table rows. |
| **Outlined** | Medium emphasis with a clear edge. | Secondary action next to a Filled (Neutral Outlined is the default "Cancel") **[P]**; standalone actions on busy backgrounds (Neutral Outlined is opaque). | Two Outlined buttons as the only actions of a dialog (one must lead). **[P]** |
| **Subtle** | Medium emphasis: soft fill + border. | Neutral Subtle for a secondary action that needs a filled look; Primary Subtle for a quieter accent action. | More than one Subtle group competing with a Filled. |
| **Soft** | Medium-low emphasis: soft fill, no border. | Toolbars, chips-like actions, quiet accent actions **[P]**. | The single main action of a view. |
| **Ghost** | Low emphasis; no fill until hover. | Toolbars, icon-only actions inside components, row actions, repeated actions. ~1,000 real uses as icon-only **[F]**. | As the main action. |
| **Link** | Lowest emphasis; looks like text, no underline. | Icon-only dismiss / close (`Link + Square` is the file's most common button, ~3,500 uses, mostly close buttons in Alert, Toast, Banner) **[F]**; inline "Learn more" style actions **[P]**. | Navigation to another page inside body text: use a text link, not a Button **[P]**. |

### 2.3 Size

| Size | Height | Use when |
|---|---|---|
| Extra small | 24 | Inside dense components: alerts, toasts, table rows, chips, calendar, input adornments. Matches the real usage **[F]**. |
| Small | 32 | Compact forms, card actions, toolbars **[P]**. |
| Medium | 36 | Default for page-level and dialog actions **[P]**. |
| Large | 40 | Prominent actions in roomy layouts (empty states, onboarding) **[P]**. |
| Extra large | 48 | Hero / marketing call-to-action sections; never in dense UI **[P]**. |

Rule: buttons placed side by side must have the **same Size** **[P]**.

### 2.4 Slot and Square

| Need | Slot | Square | Show label | Leading / trailing |
|---|---|---|---|---|
| Text only | Icon | False | true | both icons off |
| Icon + text | Icon | False | true | leading icon on (trailing for "next", "open", "external") |
| Icon only | Icon | **True** | **false** | leading icon on; trailing off |
| Person / account action (e.g. "Assigned to Ana") | Avatar | False | true | leading avatar on |
| Avatar only | Avatar | True | false | leading avatar on |

**[F]** values; the pairing of Square = True with Show label = false is required because Square only changes padding.

### 2.5 State

States are **for documentation and prototypes only**. In a real screen an agent places `State = Default`, or `State = Disabled` when the action is unavailable. `Hover` and `Focused` are placed only in a spec that illustrates interaction states **[P]**.

### 2.6 Full token map per intent × appearance × state

Read from every variant at Medium / Icon / Square = False. Colours are identical across all sizes, slots and square options (verified: 0 differences across all 3,360 variants) **[F]**. Since 27 Nov 2026 no layer opacity is added on top of the tokens.

#### Primary

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/accent/default` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/accent/hover` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/accent/default` | — | `color/surface/canvas` | effect style `focus/primary` | 1 |
| Filled | Disabled | `color/accent/default` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | — | `color/accent/subtle` (1px) | `color/accent/text` | — | 1 |
| Outlined | Hover | `color/accent/subtle` | `color/accent/subtle` (1px) | `color/accent/text` | — | 1 |
| Outlined | Focused | — | `color/accent/default` (2px) | `color/accent/text` | 2px border | 1 |
| Outlined | Disabled | — | `color/accent/subtle` (1px) | `color/accent/text` | — | 0.75 |
| Subtle | Default | `color/accent/subtle` | `color/accent/subtle` (1px) | `color/accent/text` | — | 1 |
| Subtle | Hover | `color/accent/subtle` | `color/accent/subtle` (1px) | `color/accent/text` | — | 1 |
| Subtle | Focused | `color/accent/subtle` | `color/accent/default` (2px) | `color/accent/text` | 2px border | 1 |
| Subtle | Disabled | `color/accent/subtle` | `color/accent/subtle` (1px) | `color/accent/text` | — | 0.75 |
| Soft | Default | `color/accent/subtle` | — | `color/accent/text` | — | 1 |
| Soft | Hover | `color/accent/subtle` | — | `color/accent/text` | — | 1 |
| Soft | Focused | `color/accent/subtle` | `color/accent/default` (2px) | `color/accent/text` | 2px border | 1 |
| Soft | Disabled | `color/accent/subtle` | — | `color/accent/text` | — | 0.75 |
| Ghost | Default | — | — | `color/accent/text` | — | 1 |
| Ghost | Hover | `color/accent/subtle` | — | `color/accent/text` | — | 1 |
| Ghost | Focused | `color/accent/subtle` | `color/accent/default` (2px) | `color/accent/text` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/accent/text` | — | 0.75 |
| Link | Default | — | — | `color/accent/text` | — | 1 |
| Link | Hover | — | — | `color/accent/hover` | — | 1 |
| Link | Focused | — | `color/accent/default` (2px) | `color/accent/text` | 2px border | 1 |
| Link | Disabled | — | — | `color/accent/text` | — | 0.75 |

#### Neutral

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/surface/inverse` | — | `color/surface/canvas` | effect style `focus/neutral` | 1 |
| Filled | Disabled | `color/surface/inverse` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Outlined | Hover | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Outlined | Focused | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/secondary` | 2px border | 1 |
| Outlined | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/secondary` | — | 0.75 |
| Subtle | Default | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Subtle | Hover | `color/surface/hover` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Subtle | Focused | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/secondary` | 2px border | 1 |
| Subtle | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 0.75 |
| Soft | Default | `color/surface/sunken` | — | `color/text/secondary` | — | 1 |
| Soft | Hover | `color/surface/hover` | — | `color/text/secondary` | — | 1 |
| Soft | Focused | `color/surface/hover` | `color/border/inverse` (2px) | `color/text/secondary` | 2px border | 1 |
| Soft | Disabled | `color/surface/sunken` | — | `color/text/secondary` | — | 0.75 |
| Ghost | Default | — | — | `color/text/secondary` | — | 1 |
| Ghost | Hover | `color/surface/sunken` | — | `color/text/secondary` | — | 1 |
| Ghost | Focused | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/secondary` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Link | Default | — | — | `color/text/tertiary` | — | 1 |
| Link | Hover | — | — | `color/text/secondary` | — | 1 |
| Link | Focused | — | `color/border/inverse` (2px) | `color/text/tertiary` | 2px border | 1 |
| Link | Disabled | — | — | `color/text/tertiary` | — | 0.75 |

#### Secondary

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/text/secondary` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/text/secondary` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/text/secondary` | — | `color/surface/canvas` | effect style `focus/secondary` | 1 |
| Filled | Disabled | `color/text/secondary` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | — | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Outlined | Hover | `color/surface/hover` | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Outlined | Focused | — | `color/text/secondary` (2px) | `color/text/secondary` | 2px border | 1 |
| Outlined | Disabled | — | `color/surface/hover` (1px) | `color/text/secondary` | — | 0.75 |
| Subtle | Default | `color/surface/hover` | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Subtle | Hover | `color/surface/hover` | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Subtle | Focused | `color/surface/hover` | `color/text/secondary` (2px) | `color/text/secondary` | 2px border | 1 |
| Subtle | Disabled | `color/surface/hover` | `color/surface/hover` (1px) | `color/text/secondary` | — | 0.75 |
| Soft | Default | `color/surface/hover` | — | `color/text/secondary` | — | 1 |
| Soft | Hover | `color/surface/hover` | — | `color/text/secondary` | — | 1 |
| Soft | Focused | `color/surface/hover` | `color/text/secondary` (2px) | `color/text/secondary` | 2px border | 1 |
| Soft | Disabled | `color/surface/hover` | — | `color/text/secondary` | — | 0.75 |
| Ghost | Default | — | — | `color/text/secondary` | — | 1 |
| Ghost | Hover | `color/surface/hover` | — | `color/text/secondary` | — | 1 |
| Ghost | Focused | `color/surface/hover` | `color/text/secondary` (2px) | `color/text/secondary` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/text/secondary` | — | 0.75 |
| Link | Default | — | — | `color/text/secondary` | — | 1 |
| Link | Hover | — | — | `color/text/secondary` | — | 1 |
| Link | Focused | — | `color/text/secondary` (2px) | `color/text/secondary` | 2px border | 1 |
| Link | Disabled | — | — | `color/text/secondary` | — | 0.75 |

#### Danger

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/feedback/danger/fill` | — | `color/surface/canvas` | effect style `focus/error` | 1 |
| Filled | Disabled | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | — | `color/feedback/danger/border` (1px) | `color/feedback/danger/text` | — | 1 |
| Outlined | Hover | `color/feedback/danger/fill-subtle` | `color/feedback/danger/border` (1px) | `color/feedback/danger/text` | — | 1 |
| Outlined | Focused | — | `color/feedback/danger/fill` (2px) | `color/feedback/danger/text` | 2px border | 1 |
| Outlined | Disabled | — | `color/feedback/danger/border` (1px) | `color/feedback/danger/text` | — | 0.75 |
| Subtle | Default | `color/feedback/danger/fill-subtle` | `color/feedback/danger/border` (1px) | `color/feedback/danger/text` | — | 1 |
| Subtle | Hover | `color/feedback/danger/fill-subtle` | `color/feedback/danger/border` (1px) | `color/feedback/danger/text` | — | 1 |
| Subtle | Focused | `color/feedback/danger/fill-subtle` | `color/feedback/danger/fill` (2px) | `color/feedback/danger/text` | 2px border | 1 |
| Subtle | Disabled | `color/feedback/danger/fill-subtle` | `color/feedback/danger/border` (1px) | `color/feedback/danger/text` | — | 0.75 |
| Soft | Default | `color/feedback/danger/fill-subtle` | — | `color/feedback/danger/text` | — | 1 |
| Soft | Hover | `color/feedback/danger/fill-subtle` | — | `color/feedback/danger/text` | — | 1 |
| Soft | Focused | `color/feedback/danger/fill-subtle` | `color/feedback/danger/fill` (2px) | `color/feedback/danger/text` | 2px border | 1 |
| Soft | Disabled | `color/feedback/danger/fill-subtle` | — | `color/feedback/danger/text` | — | 0.75 |
| Ghost | Default | — | — | `color/feedback/danger/text` | — | 1 |
| Ghost | Hover | `color/feedback/danger/fill-subtle` | — | `color/feedback/danger/text` | — | 1 |
| Ghost | Focused | `color/feedback/danger/fill-subtle` | `color/feedback/danger/fill` (2px) | `color/feedback/danger/text` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/feedback/danger/text` | — | 0.75 |
| Link | Default | — | — | `color/feedback/danger/text` | — | 1 |
| Link | Hover | — | — | `color/feedback/danger/text` | — | 1 |
| Link | Focused | — | `color/feedback/danger/fill` (2px) | `color/feedback/danger/text` | 2px border | 1 |
| Link | Disabled | — | — | `color/feedback/danger/text` | — | 0.75 |

#### Success

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/feedback/success/fill` | — | `color/surface/canvas` | effect style `focus/success` | 1 |
| Filled | Disabled | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | — | `color/feedback/success/border` (1px) | `color/feedback/success/text` | — | 1 |
| Outlined | Hover | `color/feedback/success/fill-subtle` | `color/feedback/success/border` (1px) | `color/feedback/success/text` | — | 1 |
| Outlined | Focused | — | `color/feedback/success/fill` (2px) | `color/feedback/success/text` | 2px border | 1 |
| Outlined | Disabled | — | `color/feedback/success/border` (1px) | `color/feedback/success/text` | — | 0.75 |
| Subtle | Default | `color/feedback/success/fill-subtle` | `color/feedback/success/border` (1px) | `color/feedback/success/text` | — | 1 |
| Subtle | Hover | `color/feedback/success/fill-subtle` | `color/feedback/success/border` (1px) | `color/feedback/success/text` | — | 1 |
| Subtle | Focused | `color/feedback/success/fill-subtle` | `color/feedback/success/fill` (2px) | `color/feedback/success/text` | 2px border | 1 |
| Subtle | Disabled | `color/feedback/success/fill-subtle` | `color/feedback/success/border` (1px) | `color/feedback/success/text` | — | 0.75 |
| Soft | Default | `color/feedback/success/fill-subtle` | — | `color/feedback/success/text` | — | 1 |
| Soft | Hover | `color/feedback/success/fill-subtle` | — | `color/feedback/success/text` | — | 1 |
| Soft | Focused | `color/feedback/success/fill-subtle` | `color/feedback/success/fill` (2px) | `color/feedback/success/text` | 2px border | 1 |
| Soft | Disabled | `color/feedback/success/fill-subtle` | — | `color/feedback/success/text` | — | 0.75 |
| Ghost | Default | — | — | `color/feedback/success/text` | — | 1 |
| Ghost | Hover | `color/feedback/success/fill-subtle` | — | `color/feedback/success/text` | — | 1 |
| Ghost | Focused | `color/feedback/success/fill-subtle` | `color/feedback/success/fill` (2px) | `color/feedback/success/text` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/feedback/success/text` | — | 0.75 |
| Link | Default | — | — | `color/feedback/success/text` | — | 1 |
| Link | Hover | — | — | `color/feedback/success/text` | — | 1 |
| Link | Focused | — | `color/feedback/success/fill` (2px) | `color/feedback/success/text` | 2px border | 1 |
| Link | Disabled | — | — | `color/feedback/success/text` | — | 0.75 |

#### Info

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/feedback/info/fill` | — | `color/surface/canvas` | effect style `focus/info` | 1 |
| Filled | Disabled | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | — | `color/feedback/info/border` (1px) | `color/feedback/info/text` | — | 1 |
| Outlined | Hover | `color/feedback/info/fill-subtle` | `color/feedback/info/border` (1px) | `color/feedback/info/text` | — | 1 |
| Outlined | Focused | — | `color/feedback/info/fill` (2px) | `color/feedback/info/text` | 2px border | 1 |
| Outlined | Disabled | — | `color/feedback/info/border` (1px) | `color/feedback/info/text` | — | 0.75 |
| Subtle | Default | `color/feedback/info/fill-subtle` | `color/feedback/info/border` (1px) | `color/feedback/info/text` | — | 1 |
| Subtle | Hover | `color/feedback/info/fill-subtle` | `color/feedback/info/border` (1px) | `color/feedback/info/text` | — | 1 |
| Subtle | Focused | `color/feedback/info/fill-subtle` | `color/feedback/info/fill` (2px) | `color/feedback/info/text` | 2px border | 1 |
| Subtle | Disabled | `color/feedback/info/fill-subtle` | `color/feedback/info/border` (1px) | `color/feedback/info/text` | — | 0.75 |
| Soft | Default | `color/feedback/info/fill-subtle` | — | `color/feedback/info/text` | — | 1 |
| Soft | Hover | `color/feedback/info/fill-subtle` | — | `color/feedback/info/text` | — | 1 |
| Soft | Focused | `color/feedback/info/fill-subtle` | `color/feedback/info/fill` (2px) | `color/feedback/info/text` | 2px border | 1 |
| Soft | Disabled | `color/feedback/info/fill-subtle` | — | `color/feedback/info/text` | — | 0.75 |
| Ghost | Default | — | — | `color/feedback/info/text` | — | 1 |
| Ghost | Hover | `color/feedback/info/fill-subtle` | — | `color/feedback/info/text` | — | 1 |
| Ghost | Focused | `color/feedback/info/fill-subtle` | `color/feedback/info/fill` (2px) | `color/feedback/info/text` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/feedback/info/text` | — | 0.75 |
| Link | Default | — | — | `color/feedback/info/text` | — | 1 |
| Link | Hover | — | — | `color/feedback/info/text` | — | 1 |
| Link | Focused | — | `color/feedback/info/fill` (2px) | `color/feedback/info/text` | 2px border | 1 |
| Link | Disabled | — | — | `color/feedback/info/text` | — | 0.75 |

#### Warning

| Appearance | State | Container fill | Border | Label + icon | Focus | Opacity |
|---|---|---|---|---|---|---|
| Filled | Default | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Hover | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 1 |
| Filled | Focused | `color/feedback/warning/fill` | — | `color/surface/canvas` | effect style `focus/warning` | 1 |
| Filled | Disabled | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 0.75 |
| Outlined | Default | — | `color/feedback/warning/border` (1px) | `color/feedback/warning/text` | — | 1 |
| Outlined | Hover | `color/feedback/warning/fill-subtle` | `color/feedback/warning/border` (1px) | `color/feedback/warning/text` | — | 1 |
| Outlined | Focused | — | `color/feedback/warning/fill` (2px) | `color/feedback/warning/text` | 2px border | 1 |
| Outlined | Disabled | — | `color/feedback/warning/border` (1px) | `color/feedback/warning/text` | — | 0.75 |
| Subtle | Default | `color/feedback/warning/fill-subtle` | `color/feedback/warning/border` (1px) | `color/feedback/warning/text` | — | 1 |
| Subtle | Hover | `color/feedback/warning/fill-subtle` | `color/feedback/warning/border` (1px) | `color/feedback/warning/text` | — | 1 |
| Subtle | Focused | `color/feedback/warning/fill-subtle` | `color/feedback/warning/fill` (2px) | `color/feedback/warning/text` | 2px border | 1 |
| Subtle | Disabled | `color/feedback/warning/fill-subtle` | `color/feedback/warning/border` (1px) | `color/feedback/warning/text` | — | 0.75 |
| Soft | Default | `color/feedback/warning/fill-subtle` | — | `color/feedback/warning/text` | — | 1 |
| Soft | Hover | `color/feedback/warning/fill-subtle` | — | `color/feedback/warning/text` | — | 1 |
| Soft | Focused | `color/feedback/warning/fill-subtle` | `color/feedback/warning/fill` (2px) | `color/feedback/warning/text` | 2px border | 1 |
| Soft | Disabled | `color/feedback/warning/fill-subtle` | — | `color/feedback/warning/text` | — | 0.75 |
| Ghost | Default | — | — | `color/feedback/warning/text` | — | 1 |
| Ghost | Hover | `color/feedback/warning/fill-subtle` | — | `color/feedback/warning/text` | — | 1 |
| Ghost | Focused | `color/feedback/warning/fill-subtle` | `color/feedback/warning/fill` (2px) | `color/feedback/warning/text` | 2px border | 1 |
| Ghost | Disabled | — | — | `color/feedback/warning/text` | — | 0.75 |
| Link | Default | — | — | `color/feedback/warning/text` | — | 1 |
| Link | Hover | — | — | `color/feedback/warning/text` | — | 1 |
| Link | Focused | — | `color/feedback/warning/fill` (2px) | `color/feedback/warning/text` | 2px border | 1 |
| Link | Disabled | — | — | `color/feedback/warning/text` | — | 0.75 |

---

## Layer 3 · Design guidelines

### A. Usage

**Use a Button when** a click starts an action in the current context: submitting, confirming, creating, opening a dialog or menu, dismissing, toggling a panel, moving to the next step. **[P]**

**Do not use a Button when:**
- the click navigates to another page as part of running text → use a text link; **[P]**
- the control selects one value among options → Radio group, Tabs, Select or Segmented controls; **[P]**
- the control turns a setting on or off → Switch or Checkbox; **[P]**
- several attached actions form one control → Button group. **[F]** (component exists)

**Choosing the variant: decision procedure (in order)**

1. Is the action destructive or irreversible? → `Button / Danger`.
2. Is the button inside an Alert, Banner or Toast of type success / info / warning? → the matching set (`Success`, `Info`, `Warning`). Danger alerts → `Danger`.
3. Is it the single main action of this view, dialog or step? → `Button / Primary`, `Filled`.
4. Otherwise → `Button / Neutral`. Then pick Appearance by emphasis:
   - secondary action next to a main action → `Outlined`;
   - toolbar, row or repeated action → `Ghost`;
   - close / dismiss / tiny utility → `Link` + `Square = True` + `Show label = false`.
5. Size: the size of the surrounding controls (2.3). Same size for every button in a row.
6. State: `Default`, or `Disabled` if unavailable.

**Icons**
- Leading icon: reinforces the label's meaning (Add → `add`, Download → `document-download`). **[P]**
- Trailing icon: shows direction or what happens next (`arrow-right`, `arrow-down` for a menu, `export` for external). **[P]**
- Never show both a leading and a trailing icon unless the trailing one is a menu chevron. **[P]**
- Never leave the placeholder `shapes` icon. **[F]**
- Icon style: use the same Iconsax style as the rest of the screen (default Linear). Changing the icon's Style is allowed; its colour follows the button automatically. **[F]**
- Icon-only buttons must use icons whose meaning is universal (close, more, search, settings, add) and must keep a real `Label` value for accessibility. **[P]**

**Hierarchy**
- One `Primary / Filled` per region (page header, dialog footer, card, form). **[P]**
- Emphasis order: Primary Filled > Neutral Filled > Neutral Outlined / Subtle > Neutral Soft > Ghost > Link. **[F]** visual weight · **[P]** order
- A destructive Danger Filled replaces the Primary Filled in a confirmation dialog; never show both. **[P]**

### B. Composition

| Topic | Rule | Source |
|---|---|---|
| Gap between buttons | `space/gap/small` (8 px) between buttons in a row. This is what Alert and Banner use. | [F] |
| Gap, Extra small rows | `space/gap/small` (8) as above; `space/gap/extra-small` (4) only between icon-only Extra small buttons. | [P] |
| Order | Main action last (rightmost) in left-to-right layouts: `[Cancel] [Save]`. | [P] |
| Alignment | Dialog and form footers: right-aligned. Cards: left-aligned at the bottom. Toolbars: grouped by function, separated by a Divider. | [P] |
| Forms | Submit = Primary Filled, size matching the fields (Medium for Medium fields). Cancel / Back = Neutral Outlined, same size. Buttons below the last field, aligned to the field's left edge or right-aligned footer. | [P] |
| Dialogs | Footer with at most one Filled. Destructive dialogs: `Danger / Filled` + `Neutral / Outlined` Cancel. Close icon: `Neutral / Link`, Square, no label, top-right. | [P] |
| Cards | At most two actions; Small or Medium. | [P] |
| Alerts / Toasts / Banners | Actions: Extra small. Dismiss: `Link` + Square + no label, same intent as the alert (matches existing components). | [F] |
| Toolbars | Ghost or Soft (Neutral), icon-only Square, one size for the whole toolbar. | [P] |
| Tables | Row actions: Ghost or Link, Extra small, icon-only. | [F] usage · [P] rule |
| Attached groups | Use Button group, not adjacent Buttons. | [F] |
| Full width | Allowed on narrow screens or in a single-column form by setting the instance to **Fill container**; no other change. | [P] |
| Responsive | The Button has no responsive variants. `Oblivion 4 · Layout` (Compact / Medium / Expanded) holds layout tokens only; it does not change the Button. | [F] |

### C. Do and don't

| ✅ Do | ❌ Don't |
|---|---|
| Use one `Primary / Filled` + one `Neutral / Outlined` in a dialog footer. | Two `Primary / Filled` buttons side by side. |
| Use `Danger / Filled` to confirm a deletion. | Use `Primary` for Delete, or `Danger` for Cancel. |
| Switch the variant (Appearance / Size / intent set) to change the look. | Change an instance's fill, border, radius, padding or text style by hand. |
| Use `Show label = false` + `Square = True` for icon-only buttons. | Use `Square = True` and leave the label visible; or delete the label layer. |
| Swap the leading icon for a meaningful Iconsax icon. | Leave the `shapes` placeholder, or paste an icon as a loose vector. |
| Keep every button in a row the same Size. | Mix Small and Medium in one row. |
| Put 8 px (`space/gap/small`) between buttons. | Arbitrary gaps (6, 10, 12) or the legacy `Spacing / 1,5` variable (still used in some Alerts). |
| Use `Button / Success` only inside a success message. | Use Success as a "positive" main action. |
| Keep instances attached. | Detach a Button to restyle it. |

Visual examples for each row are built from real Button instances in the Figma documentation frame.

### D. Exceptions and edge cases

| Case | Rule |
|---|---|
| A needed variant does not exist (Pressed, Loading, full-width style, a new intent, a new size) | Do not build it. Use the closest existing variant and **flag the limitation** in the handoff. |
| Very long labels | The label never wraps. Shorten the label (verb + noun, ≤ 3 words); never resize the text. [P] |
| Two equal-weight actions (e.g. "Sign in with Google / with GitHub") | Two `Neutral / Outlined`, same size, full width in a column. [P] |
| Destructive action in a menu or row | `Danger / Ghost` or `Danger / Link`, then a confirmation dialog with `Danger / Filled`. [P] |
| Disabled buttons | Allowed only when the reason is visible nearby (helper text or tooltip). [P] |
| Showcase / spec frames | Hover and Focused states may be placed to illustrate interaction; never in production screens. [P] |

Restrictions agents must not override: token bindings, text styles, corner radius, padding, icon sizes, the 75% disabled opacity, the variant structure.

### E. AI agent guardrails (binding)

1. **Always** place an instance of one of the seven `Button / <Intent>` sets. Never draw a button from frames, rectangles or text.
2. **Never** create, rename or edit variables, styles, variants or component properties. If something is missing, stop and report: "Button: required <X> does not exist; closest available is <Y>."
3. **Never** override fill, stroke, effect, corner radius, padding, gap, text style, font, or opacity on a Button instance. The only allowed instance changes are: the component properties in 1.3, swapping the leading/trailing icon or avatar, and the instance's layout sizing in its parent (Hug / Fill container).
4. **Never** detach a Button instance.
5. Select the variant with the decision procedure in Layer 3 A, in order. Do not choose by appearance alone.
6. Set `Size` explicitly. Every button in a row uses the same Size.
7. Icon-only = `Square = True` + `Show label = false` + a real `Label` value.
8. Never leave the `shapes` placeholder icon visible.
9. At most one `Primary / Filled` per region. Never place `Primary / Filled` and `Danger / Filled` together.
10. Use `space/gap/small` between adjacent buttons. Never a raw number, never a legacy variable (`Spacing/*`, `Rounded/*`, `4 - Font/*`, `6 - Radius/*`, `0 - Oblivion DS Colors/*`, `1 - Primary/*` … `3 - Tokens/*`).
11. Treat the Oblivion collections (`Oblivion 1 · Primitives`, `Oblivion 2 · Theme`, `Oblivion 3 · Scale`, `Oblivion 4 · Layout`) and the `Oblivion/*` text and effect styles as the only source of design decisions. Legacy collections and the legacy style-guide pages are not authoritative.
12. Respect the defects table (1.10): avoid the combinations it lists; never "fix" them on an instance.
13. Rules tagged [P] are proposals until approved; if a [P] rule conflicts with an explicit human instruction, follow the human and note it.

---

## 3 · Token documentation

### 3.1 Tokens used by the Button (48)

All are **semantic (global) tokens** from the Oblivion collections, shared by many components. The Button has **no component-specific tokens** (no `button/*` variables exist). **[F]** `Oblivion 2 · Theme` tokens change between Light and Dark; `Oblivion 3 · Scale` tokens have one value. All alias primitives in `Oblivion 1 · Primitives`.

| Token | Collection | Light | Dark | Controls in Button | Current description |
|---|---|---|---|---|---|
| `color/accent/default` | Oblivion 2 · Theme | → palette/green/53 | → palette/green/81 | fill: Filled [Default/Focused/Disabled] (Primary) · border: Subtle [Focused] (Primary); Link [Focused] (Primary); Outlined [Focused] (Primary) | Oblivion green: the one accent. Main actions and selected states. |
| `color/accent/hover` | Oblivion 2 · Theme | → palette/green/45 | → palette/green/84 | fill: Filled [Hover] (Primary) · label + icon: Link [Hover] (Primary) | Accent under the pointer. |
| `color/accent/subtle` | Oblivion 2 · Theme | #15803d a0.12 | #5be36b a0.16 | fill: Soft (Primary); Subtle (Primary); Ghost [Hover/Focused] (Primary); Outlined [Hover] (Primary) · border: Subtle [Default/Hover/Disabled] (Primary); Outlined [Default/Hover/Disabled] (Primary) | Soft green fill behind selected or highlighted items. |
| `color/accent/text` | Oblivion 2 · Theme | → palette/green/53 | → palette/green/86 | label + icon: Soft (Primary); Subtle (Primary); Ghost (Primary); Link [Default/Focused/Disabled] (Primary); Outlined (Primary) | Green text on neutral surfaces (AA in both themes). |
| `color/border/inverse` | Oblivion 2 · Theme | → palette/neutral/15 | → palette/neutral/95 | border: Subtle [Focused] (Neutral); Link [Focused] (Neutral); Outlined [Focused] (Neutral) | Borders on inverse surfaces. |
| `color/border/strong` | Oblivion 2 · Theme | → palette/neutral/64 | → palette/neutral/51 | border: Subtle [Default/Hover/Disabled] (Neutral); Outlined [Default/Hover/Disabled] (Neutral) | Borders of inputs and controls (3:1 against the background). |
| `color/feedback/danger/border` | Oblivion 2 · Theme | #dc2626 a0.4 | #ff6b5b a0.4 | border: Subtle [Default/Hover/Disabled] (Danger); Outlined [Default/Hover/Disabled] (Danger) | Danger border. |
| `color/feedback/danger/fill` | Oblivion 2 · Theme | → palette/red/58 | → palette/red/71 | fill: Filled (Danger) · border: Subtle [Focused] (Danger); Link [Focused] (Danger); Outlined [Focused] (Danger) | Solid danger fill: badges, banners, toasts. |
| `color/feedback/danger/fill-subtle` | Oblivion 2 · Theme | #dc2626 a0.12 | #ff6b5b a0.16 | fill: Soft (Danger); Subtle (Danger); Ghost [Hover/Focused] (Danger); Outlined [Hover] (Danger) | Soft danger background. |
| `color/feedback/danger/text` | Oblivion 2 · Theme | → palette/red/58 | → palette/red/71 | label + icon: Soft (Danger); Subtle (Danger); Ghost (Danger); Link (Danger); Outlined (Danger) | Danger text on neutral or subtle backgrounds (AA). |
| `color/feedback/info/border` | Oblivion 2 · Theme | #2563eb a0.4 | #7c9cff a0.4 | border: Subtle [Default/Hover/Disabled] (Info); Outlined [Default/Hover/Disabled] (Info) | Info border. |
| `color/feedback/info/fill` | Oblivion 2 · Theme | → palette/blue/55 | → palette/blue/71 | fill: Filled (Info) · border: Subtle [Focused] (Info); Link [Focused] (Info); Outlined [Focused] (Info) | Solid info fill: badges, banners, toasts. |
| `color/feedback/info/fill-subtle` | Oblivion 2 · Theme | #2563eb a0.12 | #7c9cff a0.16 | fill: Soft (Info); Subtle (Info); Ghost [Hover/Focused] (Info); Outlined [Hover] (Info) | Soft info background. |
| `color/feedback/info/text` | Oblivion 2 · Theme | → palette/blue/55 | → palette/blue/71 | label + icon: Soft (Info); Subtle (Info); Ghost (Info); Link (Info); Outlined (Info) | Info text on neutral or subtle backgrounds (AA). |
| `color/feedback/success/border` | Oblivion 2 · Theme | #047857 a0.4 | #34d399 a0.4 | border: Subtle [Default/Hover/Disabled] (Success); Outlined [Default/Hover/Disabled] (Success) | Success border. |
| `color/feedback/success/fill` | Oblivion 2 · Theme | → palette/emerald/51 | → palette/emerald/77 | fill: Filled (Success) · border: Subtle [Focused] (Success); Link [Focused] (Success); Outlined [Focused] (Success) | Solid success fill: badges, banners, toasts. |
| `color/feedback/success/fill-subtle` | Oblivion 2 · Theme | #047857 a0.12 | #34d399 a0.16 | fill: Soft (Success); Subtle (Success); Ghost [Hover/Focused] (Success); Outlined [Hover] (Success) | Soft success background. |
| `color/feedback/success/text` | Oblivion 2 · Theme | → palette/emerald/51 | → palette/emerald/85 | label + icon: Soft (Success); Subtle (Success); Ghost (Success); Link (Success); Outlined (Success) | Success text on neutral or subtle backgrounds (AA). |
| `color/feedback/warning/border` | Oblivion 2 · Theme | #b45309 a0.4 | #f5b544 a0.4 | border: Subtle [Default/Hover/Disabled] (Warning); Outlined [Default/Hover/Disabled] (Warning) | Warning border. |
| `color/feedback/warning/fill` | Oblivion 2 · Theme | → palette/amber/56 | → palette/amber/81 | fill: Filled (Warning) · border: Subtle [Focused] (Warning); Link [Focused] (Warning); Outlined [Focused] (Warning) | Solid warning fill: badges, banners, toasts. |
| `color/feedback/warning/fill-subtle` | Oblivion 2 · Theme | #b45309 a0.12 | #f5b544 a0.16 | fill: Soft (Warning); Subtle (Warning); Ghost [Hover/Focused] (Warning); Outlined [Hover] (Warning) | Soft warning background. |
| `color/feedback/warning/text` | Oblivion 2 · Theme | → palette/amber/56 | → palette/amber/81 | label + icon: Soft (Warning); Subtle (Warning); Ghost (Warning); Link (Warning); Outlined (Warning) | Warning text on neutral or subtle backgrounds (AA). |
| `color/surface/canvas` | Oblivion 2 · Theme | → palette/neutral/100 | → palette/neutral/15 | label + icon: Filled (all intents) · fill: Outlined [Default/Focused/Disabled] (Neutral) | The page background. |
| `color/surface/hover` | Oblivion 2 · Theme | → palette/neutral/92 | → palette/neutral/27 | fill: Soft (Neutral, Secondary); Subtle (Neutral, Secondary); Ghost [Hover/Focused] (Secondary); Outlined [Hover] (Secondary) · border: Subtle [Default/Hover/Disabled] (Secondary); Outlined [Default/Hover/Disabled] (Secondary) | Background of an item under the pointer. |
| `color/surface/inverse` | Oblivion 2 · Theme | → palette/neutral/15 | → palette/neutral/95 | fill: Filled (Neutral) | Inverted surfaces: tooltips, inverted chips. |
| `color/surface/sunken` | Oblivion 2 · Theme | → palette/neutral/99 | → palette/neutral/18 | fill: Soft [Default/Disabled] (Neutral); Subtle [Default/Focused/Disabled] (Neutral); Ghost [Hover/Focused] (Neutral); Outlined [Hover] (Neutral) | Quiet, recessed areas: sidebars, wells. |
| `color/text/secondary` | Oblivion 2 · Theme | → palette/neutral/27 | → palette/neutral/87 | label + icon: Soft (Neutral, Secondary); Subtle (Neutral, Secondary); Ghost (Neutral, Secondary); Link (Neutral, Secondary); Outlined (Neutral, Secondary) · fill: Filled (Secondary) · border: Subtle [Focused] (Secondary); Link [Focused] (Secondary); Outlined [Focused] (Secondary) | Body copy. |
| `color/text/tertiary` | Oblivion 2 · Theme | → palette/neutral/47 | → palette/neutral/66 | label + icon: Link [Default/Focused/Disabled] (Neutral) | Labels, captions and supporting text. |
| `radius/control` | Oblivion 3 · Scale | → dimension/8 | same | Corner radius of the container, all sizes. | Buttons and fields. |
| `radius/pill` | Oblivion 3 · Scale | → dimension/999 | same | Corner radius of the avatar (Slot = Avatar). | Fully rounded: pills, avatars, switches. |
| `space/gap/extra-small` | Oblivion 3 · Scale | → dimension/4 | same | Gap between icon/avatar and label at Extra small. | Space between items inside a component (4px). |
| `space/gap/small` | Oblivion 3 · Scale | → dimension/8 | same | Gap between icon/avatar and label at Small–Extra large. | Space between items inside a component (8px). |
| `space/inset/extra-small` | Oblivion 3 · Scale | → dimension/4 | same | Vertical padding at Extra small; all padding at Extra small + Square. | Padding inside a component (4px). |
| `space/inset/large` | Oblivion 3 · Scale | → dimension/16 | same | Horizontal padding at Extra large (Square = False). | Padding inside a component (16px). |
| `space/inset/medium` | Oblivion 3 · Scale | → dimension/12 | same | Horizontal padding at Small–Large; vertical padding and Square padding at Extra large. | Padding inside a component (12px). |
| `space/inset/small` | Oblivion 3 · Scale | → dimension/8 | same | Horizontal padding at Extra small; vertical padding at Small–Extra large; all padding with Square at Small–Extra large. | Padding inside a component (8px). |
| `typography/body/large/font-family` | Oblivion 3 · Scale | → font-family/inter | same | Label font family at Extra large (through the text style). | Font of body large text. |
| `typography/body/large/font-size` | Oblivion 3 · Scale | → font-size/16 | same | Label font size at Extra large (through the text style). | Size of body large text. |
| `typography/body/large/font-weight` | Oblivion 3 · Scale | → font-weight/400 | same | Label font weight at Extra large (through the text style). | Weight of body large text. |
| `typography/body/large/line-height` | Oblivion 3 · Scale | → line-height/24 | same | Label line height at Extra large (through the text style). | Line height of body large text. |
| `typography/label/large/font-family` | Oblivion 3 · Scale | → font-family/inter | same | Label font family at Medium (through the text style). | Font of label large text. |
| `typography/label/large/font-size` | Oblivion 3 · Scale | → font-size/14 | same | Label font size at Medium (through the text style). | Size of label large text. |
| `typography/label/large/font-weight` | Oblivion 3 · Scale | → font-weight/500 | same | Label font weight at Medium (through the text style). | Weight of label large text. |
| `typography/label/large/line-height` | Oblivion 3 · Scale | → line-height/20 | same | Label line height at Medium (through the text style). | Line height of label large text. |
| `typography/label/medium/font-family` | Oblivion 3 · Scale | → font-family/inter | same | Label font family at Extra small and Small (through the text style). | Font of label medium text. |
| `typography/label/medium/font-size` | Oblivion 3 · Scale | → font-size/12 | same | Label font size at Extra small and Small (through the text style). | Size of label medium text. |
| `typography/label/medium/font-weight` | Oblivion 3 · Scale | → font-weight/500 | same | Label font weight at Extra small and Small (through the text style). | Weight of label medium text. |
| `typography/label/medium/line-height` | Oblivion 3 · Scale | → line-height/16 | same | Label line height at Extra small and Small (through the text style). | Line height of label medium text. |

**When to use.** On a Button these tokens are never applied by hand: they arrive with the chosen variant. The column "Controls in Button" is therefore also the rule for *when*: a token is correct on a Button only in the appearance / state / intent listed. Outside the Button, follow the token's own description. **Scope:** all 48 are global semantic tokens; none is Button-specific. [F]

### 3.2 Styles used by the Button

| Style | Type | Used for | Current description |
|---|---|---|---|
| `Oblivion/Label/Medium` | Text | Label, Extra small and Small | "Oblivion text style: label medium. Built from typography/label/medium/* tokens." |
| `Oblivion/Label/Large` | Text | Label, Medium | "… label large …" |
| `Oblivion/Body/Large` | Text | Label, Large and Extra large | "… body large …" |
| `focus/neutral`, `focus/primary`, `focus/secondary`, `focus/success`, `focus/info`, `focus/warning`, `focus/error` | Effect | Focus ring of Filled buttons (double ring: spread 2 and 4) | **empty** → will be filled (see 3.4). These are legacy styles from the original kit, still used by the Button. |

### 3.3 Variable descriptions: what will change in Figma

- **Oblivion 1–4 collections (331 variables):** every variable already has a meaningful description. They stay as they are: descriptions remain component-agnostic so they are true for every component, and the Button usage lives in this document and in `button.json`. **No Oblivion variable is changed.**
- **Legacy collections:** 51 variables have empty descriptions (`Rounded` 9, `Spacing` 5, `4 - Font` 36, `6 - Radius` 1). They will get: *"Legacy (original Nuxt UI kit). Not part of the Oblivion token set. Do not use in new work; use <Oblivion equivalent> instead."* with the exact Oblivion equivalent (e.g. `rounded-md` → `radius/control`). Values and names stay unchanged.
- **Effect styles:** the 7 `focus/*` and 6 `shadows/*` styles get descriptions (focus ring of Filled buttons per intent; legacy shadows → use `Oblivion/Elevation/*`).
- Nothing is created, renamed, deleted or revalued.

---

## 4 · Validation checklist

| Check | Status |
|---|---|
| Every variant documented | ✅ 7 sets × 480 variants, documented by axis (2.1–2.5) with the full token map (2.6); colours verified identical across sizes / slots / square |
| All tokens mapped | ✅ 48 variables + 3 text styles + 7 effect styles |
| No new tokens | ✅ none created; none renamed; no values changed |
| All variables have descriptions | ⏳ 51 legacy variables and 13 effect styles get descriptions in Figma run 2 |
| Documentation beside the Button | ⏳ Figma run 2 |
| Examples use real components | ⏳ Figma run 2 places real `Button / *` instances only |
| No contradiction with the Style Guide | ✅ with the Oblivion tokens; ⚠️ the legacy style-guide pages contradict them (D9) |
| Composition rules and exceptions | ✅ Layer 3 B and D; [P] rules await approval |

## Figma and code

- Figma: [Button / Neutral](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1701-64123)
- Figma: [Button / Primary](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1701-59037)
- Figma: [Button / Secondary](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1933-144929)
- Figma: [Button / Success](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1933-147810)
- Figma: [Button / Info](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1933-150691)
- Figma: [Button / Warning](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1933-153572)
- Figma: [Button / Danger](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1933-156453)
- Code: `import {Button} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/actions.tsx))
