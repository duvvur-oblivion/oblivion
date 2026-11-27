---
component: Alert
figma_page: "❖ Alert"
component_sets: ["Alert"]
variants_total: 224
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the legacy relink of 27 Nov 2026 (plugin v26)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Alert

An inline message inside the page that explains a situation and optionally offers actions. **[P]**

> Figma description: *A callout to draw user's attention.* **[F]**

## When to use

- Persistent, in-context information, success, warning or error about the current view or form. **[P]**

From the usage notes already in Figma **[F]**:
- Receive immediate feedback about an action or system state
- Understand important changes or updates in real-time
- Get contextual information without disrupting their workflow
- Respond to critical system notifications or warnings
- View confirmation me

## When not to use

- Temporary confirmations after an action (use Toast). **[P]**
- Site-wide announcements at the top of the app (use Banner). **[P]**
- Field-level errors (use Form field's error message). **[P]**

## Component rules

- Match the Alert intent to the message type; buttons inside use the same intent set (see Button). **[P]**
- Dismiss = Button Link + Square, no label, in the alert's intent. **[P]**
## Properties

224 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show close button` | boolean | true / false | True |
| `Icon` | instance swap | component swap | code / Style=Linear |
| `Show icon` | boolean | true / false | True |
| `Title` | text | text | Heads up! |
| `Description` | text | text | You can add components to your app using the cli. |
| `Intent` | variant | Accent, Success, Info, Warning, Danger, Secondary, Neutral | Neutral |
| `Appearance` | variant | Filled, Outlined, Soft, Subtle | Filled |
| `Leading content` | variant | Icon, Avatar | Avatar |
| `Show description` | variant | True, False | True |
| `Show action` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 384x128): horizontal auto layout
  - **Leading** (frame): horizontal auto layout
    - **Avatar** (instance): → Avatar / Size=2x large, Appearance=Photo, Status=None
    - **Content** (frame): vertical auto layout
      - **Title and description** (frame): vertical auto layout
      - **Actions** (frame): horizontal auto layout
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Link, Size=Extra small, State=Default, Slot=Icon, Square=True; props: shown by:Show close button

## Look by Intent × Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Accent | Filled | `color/accent/default` | — | `color/surface/canvas` | — | 1 |
| Success | Filled | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 1 |
| Info | Filled | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 1 |
| Warning | Filled | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 1 |
| Danger | Filled | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 1 |
| Secondary | Filled | `color/text/secondary` | — | `color/surface/canvas` | — | 1 |
| Neutral | Filled | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Neutral | Outlined | `color/surface/canvas` | `color/border/default` (1px) | `color/text/primary` | — | 1 |
| Neutral | Soft | `color/surface/raised` | — | `color/text/primary` | — | 1 |
| Neutral | Subtle | `color/surface/raised` | `color/border/strong` (1px) | `color/text/primary` | — | 1 |
| Accent | Outlined | — | `color/accent/subtle` @0.16 (1px) | `color/accent/text` | — | 1 |
| Success | Outlined | — | `color/feedback/success/border` @0.4 (1px) | `color/feedback/success/text` | — | 1 |
| Info | Outlined | — | `color/feedback/info/border` @0.4 (1px) | `color/feedback/info/text` | — | 1 |
| Warning | Outlined | — | `color/feedback/warning/border` @0.4 (1px) | `color/feedback/warning/text` | — | 1 |
| Danger | Outlined | — | `color/feedback/danger/border` @0.4 (1px) | `color/feedback/danger/text` | — | 1 |
| Secondary | Outlined | — | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Accent | Soft | `color/accent/subtle` @0.16 | — | `color/accent/text` | — | 1 |
| Success | Soft | `color/feedback/success/fill-subtle` @0.16 | — | `color/feedback/success/text` | — | 1 |
| Info | Soft | `color/feedback/info/fill-subtle` @0.16 | — | `color/feedback/info/text` | — | 1 |
| Warning | Soft | `color/feedback/warning/fill-subtle` @0.16 | — | `color/feedback/warning/text` | — | 1 |
| Danger | Soft | `color/feedback/danger/fill-subtle` @0.16 | — | `color/feedback/danger/text` | — | 1 |
| Secondary | Soft | `color/surface/hover` | — | `color/text/secondary` | — | 1 |
| Accent | Subtle | `color/accent/subtle` @0.16 | `color/accent/subtle` @0.16 (1px) | `color/accent/text` | — | 1 |
| Success | Subtle | `color/feedback/success/fill-subtle` @0.16 | `color/feedback/success/border` @0.4 (1px) | `color/feedback/success/text` | — | 1 |
| Info | Subtle | `color/feedback/info/fill-subtle` @0.16 | `color/feedback/info/border` @0.4 (1px) | `color/feedback/info/text` | — | 1 |
| Warning | Subtle | `color/feedback/warning/fill-subtle` @0.16 | `color/feedback/warning/border` @0.4 (1px) | `color/feedback/warning/text` | — | 1 |
| Danger | Subtle | `color/feedback/danger/fill-subtle` @0.16 | `color/feedback/danger/border` @0.4 (1px) | `color/feedback/danger/text` | — | 1 |
| Secondary | Subtle | `color/surface/hover` | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Button / Primary: fill; container: fill |
| `color/accent/hover` | oblivion | You can add components to your app using the cli.: text colour |
| `color/accent/subtle` | oblivion | container: border (layer opacity 0.16); container: fill (layer opacity 0.16) |
| `color/accent/text` | oblivion | Heads up!: text colour |
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Button / Neutral: border; container: border |
| `color/feedback/danger/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/danger/fill` | oblivion | container: fill |
| `color/feedback/danger/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/danger/text` | oblivion | Heads up!: text colour; You can add components to your app using the cli.: text colour |
| `color/feedback/info/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/info/fill` | oblivion | container: fill |
| `color/feedback/info/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/info/text` | oblivion | Heads up!: text colour; You can add components to your app using the cli.: text colour |
| `color/feedback/success/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/success/fill` | oblivion | container: fill |
| `color/feedback/success/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/success/text` | oblivion | Heads up!: text colour; You can add components to your app using the cli.: text colour |
| `color/feedback/warning/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/warning/fill` | oblivion | container: fill |
| `color/feedback/warning/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/warning/text` | oblivion | Heads up!: text colour; You can add components to your app using the cli.: text colour |
| `color/surface/canvas` | oblivion | Heads up!: text colour; Button / Neutral: fill; You can add components to your app using the cli.: text colour; container: fill |
| `color/surface/hover` | oblivion | container: border; container: fill |
| `color/surface/inverse` | oblivion | Button / Neutral: fill; container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/text/primary` | oblivion | Heads up!: text colour; You can add components to your app using the cli.: text colour |
| `color/text/secondary` | oblivion | Heads up!: text colour; You can add components to your app using the cli.: text colour; container: fill |
| `radius/container` | oblivion | container: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius; Button / Primary: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap; Title and description: gap; Button / Primary: gap |
| `space/gap/medium` | oblivion | Leading: gap; container: gap |
| `space/gap/small` | oblivion | Content: gap; Actions: gap; Trailing : gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding top |
| `space/inset/large` | oblivion | container: padding left; container: padding top; container: padding right; container: padding bottom |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding left; Button / Primary: padding right |
| `typography/body/medium/font-family` | oblivion | You can add components to your app using the cli.: font family |
| `typography/body/medium/font-size` | oblivion | You can add components to your app using the cli.: font size |
| `typography/body/medium/font-weight` | oblivion | You can add components to your app using the cli.: font weight |
| `typography/body/medium/line-height` | oblivion | You can add components to your app using the cli.: line height |
| `typography/label/large/font-family` | oblivion | Heads up!: font family |
| `typography/label/large/font-size` | oblivion | Heads up!: font size |
| `typography/label/large/font-weight` | oblivion | Heads up!: font weight |
| `typography/label/large/line-height` | oblivion | Heads up!: line height |
| `external variable (not in this file)` | external | Trailing : gap |
| `external variable (not in this file)` | external | container: gap; Leading: gap |

Text styles: `Oblivion/Label/Large`, `Oblivion/Body/Medium` **[F]**

Built from: Button (392×), code (112×), Avatar (112×) **[F]**

## Known issues

- 27 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- **Double transparency**: `color/accent/subtle`, `color/feedback/danger/border`, `color/feedback/danger/fill-subtle`, `color/feedback/info/border`, `color/feedback/info/fill-subtle`, `color/feedback/success/border`, `color/feedback/success/fill-subtle`, `color/feedback/warning/border`, `color/feedback/warning/fill-subtle` already contain transparency, and the component adds a layer opacity on top, so these fills/borders are much fainter than the token intends (see Button D1). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
