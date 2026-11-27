---
component: Badge
figma_page: "❖ Badge"
component_sets: ["Badge"]
variants_total: 280
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Badge

A small non-interactive label for status, category or count. **[P]**

> Figma description: *A short text to represent a status or a category.* **[F]**

## When to use

- Status (Active, Draft), categories, counts, 'New' markers next to an item. **[P]**

From the usage notes already in Figma **[F]**:
- See status indicators or counts at a glance
- Highlight new or updated content
- Display notification counters
- Indicate item categories or tags
- Show status or progress states

## When not to use

- Anything clickable (use Button or a filter chip pattern). **[P]**
- Long text (keep to 1–2 words). **[P]**
- Presence dots (use Status dot). **[P]**

## Component rules

- Intent carries meaning: Success/Warning/Danger/Info only for those states; Neutral for categories; Accent sparingly. **[P]**
- Badge size should be one step smaller than the text it sits next to. **[P]**
## Properties

280 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show leading icon` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | line-arrow-right / Style=Linear |
| `Show trailing icon` | boolean | true / false | False |
| `Trailing icon` | instance swap | component swap | line-arrow-right / Style=Linear |
| `Label` | text | text | Badge |
| `Intent` | variant | Accent, Secondary, Success, Info, Warning, Danger, Neutral | Neutral |
| `Appearance` | variant | Filled, Soft, Subtle, Outlined | Filled |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Fully rounded` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 33x20): horizontal auto layout
  - **line-arrow-right** (instance): → line-arrow-right / Style=Linear; props: shown by:Show leading icon,swap:Leading icon; hidden by default
  - **Badge** (text): props: text:Label; style none:Inter Medium 8
  - **line-arrow-right** (instance): → line-arrow-right / Style=Linear; props: shown by:Show trailing icon,swap:Trailing icon; hidden by default

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 20 | 4 4 4 4 | space/inset/extra-small | space/gap/extra-small | radius/control | `none:Inter Medium 8` |
| Small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | space/gap/extra-small | radius/control | `Oblivion/Label/Medium` |
| Medium | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | space/gap/extra-small | radius/control | `Oblivion/Label/Medium` |
| Large | 28 | 4 8 4 8 | space/inset/extra-small / space/inset/small | space/gap/small | radius/control | `Oblivion/Label/Large` |
| Extra large | 32 | 4 12 4 12 | space/inset/extra-small / space/inset/medium | space/gap/small | radius/control | `Oblivion/Body/Large` |

## Look by Intent × Appearance

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Appearance | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Accent | Filled | `color/accent/default` | — | `color/surface/canvas` | — | 1 |
| Secondary | Filled | `color/text/secondary` | — | `color/surface/canvas` | — | 1 |
| Success | Filled | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 1 |
| Info | Filled | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 1 |
| Warning | Filled | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 1 |
| Danger | Filled | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 1 |
| Neutral | Filled | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Accent | Soft | `color/accent/subtle` @0.16 | — | `color/accent/text` | — | 1 |
| Secondary | Soft | `color/surface/hover` | — | `color/text/secondary` | — | 1 |
| Success | Soft | `color/feedback/success/fill-subtle` @0.16 | — | `color/feedback/success/text` | — | 1 |
| Info | Soft | `color/feedback/info/fill-subtle` @0.16 | — | `color/feedback/info/text` | — | 1 |
| Warning | Soft | `color/feedback/warning/fill-subtle` @0.16 | — | `color/feedback/warning/text` | — | 1 |
| Danger | Soft | `color/feedback/danger/fill-subtle` @0.16 | — | `color/feedback/danger/text` | — | 1 |
| Neutral | Soft | `color/surface/sunken` | — | `color/text/secondary` | — | 1 |
| Accent | Subtle | `color/accent/subtle` @0.16 | `color/accent/subtle` @0.16 (1px) | `color/accent/text` | — | 1 |
| Secondary | Subtle | `color/surface/hover` | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Success | Subtle | `color/feedback/success/fill-subtle` @0.16 | `color/feedback/success/border` @0.4 (1px) | `color/feedback/success/text` | — | 1 |
| Info | Subtle | `color/feedback/info/fill-subtle` @0.16 | `color/feedback/info/border` @0.4 (1px) | `color/feedback/info/text` | — | 1 |
| Warning | Subtle | `color/feedback/warning/fill-subtle` @0.16 | `color/feedback/warning/border` @0.4 (1px) | `color/feedback/warning/text` | — | 1 |
| Danger | Subtle | `color/feedback/danger/fill-subtle` @0.16 | `color/feedback/danger/border` @0.4 (1px) | `color/feedback/danger/text` | — | 1 |
| Neutral | Subtle | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| Accent | Outlined | — | `color/accent/subtle` @0.16 (1px) | `color/accent/text` | — | 1 |
| Secondary | Outlined | — | `color/surface/hover` (1px) | `color/text/secondary` | — | 1 |
| Success | Outlined | — | `color/feedback/success/border` @0.4 (1px) | `color/feedback/success/text` | — | 1 |
| Info | Outlined | — | `color/feedback/info/border` @0.4 (1px) | `color/feedback/info/text` | — | 1 |
| Warning | Outlined | — | `color/feedback/warning/border` @0.4 (1px) | `color/feedback/warning/text` | — | 1 |
| Danger | Outlined | — | `color/feedback/danger/border` @0.4 (1px) | `color/feedback/danger/text` | — | 1 |
| Neutral | Outlined | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: fill |
| `color/accent/subtle` | oblivion | container: fill (layer opacity 0.16); container: border (layer opacity 0.16) |
| `color/accent/text` | oblivion | Badge: text colour |
| `color/border/strong` | oblivion | container: border |
| `color/feedback/danger/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/danger/fill` | oblivion | container: fill |
| `color/feedback/danger/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/danger/text` | oblivion | Badge: text colour |
| `color/feedback/info/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/info/fill` | oblivion | container: fill |
| `color/feedback/info/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/info/text` | oblivion | Badge: text colour |
| `color/feedback/success/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/success/fill` | oblivion | container: fill |
| `color/feedback/success/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/success/text` | oblivion | Badge: text colour |
| `color/feedback/warning/border` | oblivion | container: border (layer opacity 0.4) |
| `color/feedback/warning/fill` | oblivion | container: fill |
| `color/feedback/warning/fill-subtle` | oblivion | container: fill (layer opacity 0.16) |
| `color/feedback/warning/text` | oblivion | Badge: text colour |
| `color/surface/canvas` | oblivion | Badge: text colour; container: fill |
| `color/surface/hover` | oblivion | container: fill; container: border |
| `color/surface/inverse` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/secondary` | oblivion | Badge: text colour; container: fill |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | container: corner radius |
| `space/gap/extra-small` | oblivion | container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Badge: font family |
| `typography/body/large/font-size` | oblivion | Badge: font size |
| `typography/body/large/font-weight` | oblivion | Badge: font weight |
| `typography/body/large/line-height` | oblivion | Badge: line height |
| `typography/label/large/font-family` | oblivion | Badge: font family |
| `typography/label/large/font-size` | oblivion | Badge: font size |
| `typography/label/large/font-weight` | oblivion | Badge: font weight |
| `typography/label/large/line-height` | oblivion | Badge: line height |
| `typography/label/medium/font-family` | oblivion | Badge: font family |
| `typography/label/medium/font-size` | oblivion | Badge: font size |
| `typography/label/medium/font-weight` | oblivion | Badge: font weight |
| `typography/label/medium/line-height` | oblivion | Badge: line height |
| `font-family/font-family` | legacy | Badge: font family |
| `font-weight/medium` | legacy | Badge: font weight |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Label/Large`, `Oblivion/Body/Large` **[F]**

## Known issues

- Uses **legacy variables**: `font-family/font-family`, `font-weight/medium`. Not Oblivion tokens; do not reuse. **[!]**
- **Double transparency**: `color/accent/subtle`, `color/feedback/danger/border`, `color/feedback/danger/fill-subtle`, `color/feedback/info/border`, `color/feedback/info/fill-subtle`, `color/feedback/success/border`, `color/feedback/success/fill-subtle`, `color/feedback/warning/border`, `color/feedback/warning/fill-subtle` already contain transparency, and the component adds a layer opacity on top, so these fills/borders are much fainter than the token intends (see Button D1). **[!]**
- 56 values without a token, e.g. Badge: text without a style (Inter Medium 8) (56×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Pricing plan (12), Pricing plans (6) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
