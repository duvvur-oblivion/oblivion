---
component: Toast
figma_page: "❖ Toast"
component_sets: ["Toast"]
variants_total: 168
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the legacy relink of 27 Nov 2026 (plugin v26)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Toast

A short, temporary message after an action. **[P]**

> Figma description: *A succinct message to provide information or feedback to the user.* **[F]**

## When to use

- Confirming that something happened ('Saved', 'Pushed to Figma'), with an optional Undo. **[P]**

From the usage notes already in Figma **[F]**:
- Receive brief, non-intrusive notifications
- See confirmation of actions
- Get quick status updates
- View temporary feedback
- Receive system alerts

## When not to use

- Errors the user must act on (use Alert or Dialog). **[P]**
- Persistent information (use Alert or Banner). **[P]**

## Component rules

- Intent matches the message type; dismiss = Link Square button. **[P]**
## Properties

168 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Title` | text | text | Notification |
| `Description` | text | text | This is a notification |
| `Leading icon` | instance swap | component swap | tick-circle / Style=Linear |
| `Intent` | variant | Accent, Secondary, Success, Info, Warning, Danger, Neutral | Accent |
| `Leading content` | variant | Icon, None, Avatar | None |
| `Show description` | variant | True, False | True |
| `Show actions` | variant | False, True | False |
| `Progress` | variant | 100, 0 | 100 |

## Anatomy (default variant)

- **Container** (component, 766x76): horizontal auto layout
  - **Title + Description** (frame): vertical auto layout
    - **Notification** (text): props: text:Title; style Oblivion/Label/Large
    - **This is a notification** (text): props: text:Description; style Oblivion/Body/Medium
  - **Progress** (rectangle)
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Extra small, State=Default, Slot=Icon, Square=True

## Look by Intent × Progress

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Progress | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Accent | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Secondary | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Success | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Info | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Warning | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Danger | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Neutral | 100 | `color/surface/canvas` | `color/border/default` (mixedpx) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Accent | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Secondary | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Success | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Info | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Warning | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Danger | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |
| Neutral | 0 | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | shadows/drop-shadow-lg | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Progress: fill; Button / Primary: fill |
| `color/accent/subtle` | oblivion | Button / Primary: border (layer opacity 0.16) |
| `color/border/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | Progress: fill |
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/feedback/danger/border` | oblivion | Button / Danger: border (layer opacity 0.4) |
| `color/feedback/danger/fill` | oblivion | Progress: fill; Button / Danger: fill |
| `color/feedback/info/border` | oblivion | Button / Info: border (layer opacity 0.4) |
| `color/feedback/info/fill` | oblivion | Progress: fill; Button / Info: fill |
| `color/feedback/success/border` | oblivion | Button / Success: border (layer opacity 0.4) |
| `color/feedback/success/fill` | oblivion | Progress: fill; Button / Success: fill |
| `color/feedback/warning/border` | oblivion | Button / Warning: border (layer opacity 0.4) |
| `color/feedback/warning/fill` | oblivion | Progress: fill; Button / Warning: fill |
| `color/surface/canvas` | oblivion | container: fill; Button / Neutral: fill |
| `color/surface/hover` | oblivion | Button / Secondary: border |
| `color/surface/inverse` | oblivion | Button / Neutral: fill |
| `color/surface/sunken` | oblivion | Button / Neutral: fill |
| `color/text/primary` | oblivion | Notification: text colour |
| `color/text/secondary` | oblivion | Progress: fill; Button / Secondary: fill |
| `color/text/tertiary` | oblivion | This is a notification: text colour |
| `radius/container` | oblivion | container: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius; Button / Primary: corner radius; Button / Secondary: corner radius; Button / Success: corner radius; Button / Info: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap; Title + Description: gap; Title + description: gap; Ttitle + Description: gap |
| `space/gap/medium` | oblivion | Actions + Icon: gap; Icon + Content: gap; Content: gap; Avatar + Content: gap; Icon + Title: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; Actions: gap; Button / Primary: gap; Button / Secondary: gap; Button / Success: gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding top; Button / Neutral: padding right; Button / Neutral: padding bottom |
| `space/inset/large` | oblivion | container: padding left; container: padding top; container: padding right; container: padding bottom |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding left; Button / Primary: padding right; Button / Secondary: padding left |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Primary: padding top; Button / Primary: padding bottom; Button / Secondary: padding top |
| `typography/body/medium/font-family` | oblivion | This is a notification: font family |
| `typography/body/medium/font-size` | oblivion | This is a notification: font size |
| `typography/body/medium/font-weight` | oblivion | This is a notification: font weight |
| `typography/body/medium/line-height` | oblivion | This is a notification: line height |
| `typography/label/large/font-family` | oblivion | Notification: font family |
| `typography/label/large/font-size` | oblivion | Notification: font size |
| `typography/label/large/font-weight` | oblivion | Notification: font weight |
| `typography/label/large/line-height` | oblivion | Notification: line height |

Text styles: `Oblivion/Label/Large`, `Oblivion/Body/Medium` **[F]**

Effect styles: `shadows/drop-shadow-lg` **[F]**

Built from: Button (336×), tick-circle (56×), Avatar (56×) **[F]**

## Known issues

- **Double transparency**: `color/accent/subtle`, `color/feedback/danger/border`, `color/feedback/info/border`, `color/feedback/success/border`, `color/feedback/warning/border` already contain transparency, and the component adds a layer opacity on top, so these fills/borders are much fainter than the token intends (see Button D1). **[!]**
- 49 values without a token, e.g. container: gap 12 without token (35×); Content: gap 12 without token (14×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
