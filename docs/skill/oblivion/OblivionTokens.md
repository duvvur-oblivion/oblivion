---
title: Oblivion tokens
source: read-only export of "Oblivion Design System V1" (27 Nov 2026), plus the v29 additions approved and applied on 30 Nov 2026. Every name, value and description below is copied from the Figma Variables panel.
read_after: Oblivion.md
---

# Oblivion tokens

Tokens are named design decisions. **Only the five Oblivion collections are tokens** (336 tokens). Everything else in the Variables panel is legacy (see the end of this file) and must never be used.

## How the layers work

| Layer | Collection | Modes | What it holds | Bind directly? |
|---|---|---|---|---|
| 1 | `Oblivion 1 · Primitives` | one | Raw values: colours named by lightness (`palette/green/53` = 53% lightness), dimensions, font sizes, weights, durations. Hidden from publishing. | **Never.** Primitives only feed layers 2–4. |
| 1b | `Oblivion 1b · Brand` | Green, Blue, Purple | The brand accent family for each theme: `brand/accent/{dark,light}/{base,hover,strong,subtle}` and `brand/font/{display,body}`. | **Never.** Theme tokens point to it; switch the mode instead. |
| 2 | `Oblivion 2 · Theme` | Light, Dark | Colours by purpose: surfaces, text, icons, borders, accent, actions, feedback, focus, overlay. | Yes: every colour on a layer. |
| 3 | `Oblivion 3 · Scale` | Default, Compact, Comfortable | Spacing (`space/inset`, `space/gap`), sizes, radius, border widths, breakpoints, opacity, motion, typography parts. | Yes: padding, gap, radius, sizes. |
| 4 | `Oblivion 4 · Layout` | Compact, Medium, Expanded | Page-level spacing that grows with the window. | Yes: page margins, section and column spacing. |

Text is applied with the 12 `Oblivion/*` **text styles** (built from the `typography/*` tokens), never by setting font, size or weight by hand. Shadows use the 3 `Oblivion/Elevation/*` **effect styles**.

Dark is the primary theme of Oblivion (pages are set to Dark); every Theme token has a Light value too, and contrast is checked for both (WCAG AA).

## Choosing a token: rules

1. **Choose by purpose, not by colour.** Need page background → `color/surface/canvas`; need body text → `color/text/secondary`. Never pick a token because its colour "looks right".
2. **Inside a component instance, never bind anything.** The component already carries its tokens.
3. **When composing a screen** (frames around components), use the screen-building table below.
4. **Spacing:** `space/inset/*` = padding inside a container; `space/gap/*` = space between items inside a container; `space/layout/*` = page margins, between sections and columns.
5. **No raw values.** If no token fits, stop and report it (missing-token workflow in `Oblivion.md`). Never add a token.
6. A token's description in Figma is its definition. If this file and Figma disagree, Figma wins.

## Screen-building quick table

| You are making | Token(s) | From the token's description |
|---|---|---|
| Page background | `color/surface/canvas` | "The page background." |
| Card or panel on the page | `color/surface/raised` + `radius/card` (16) + `Oblivion/Elevation/Raised`; border `color/border/default` | "Cards and panels that sit above the page." · "Cards." · "Default dividers and card borders." |
| Component background flush with the page | `color/surface/default` | "Default background of components that sit on the page." |
| Recessed area (sidebar, well) | `color/surface/sunken` | "Quiet, recessed areas: sidebars, wells." |
| Menu, popover, small panel | `color/surface/overlay` + `radius/container` (12) + `Oblivion/Elevation/Floating` | "Floating layers…" · "Menus, popovers, small panels." |
| Dialog or sheet | `color/surface/overlay` + `radius/overlay` (16) + `Oblivion/Elevation/Overlay`; page behind dimmed with `color/overlay/scrim` | "Dialogs and sheets." · "Dims the page behind dialogs and sheets." |
| Hover / selected row | `color/surface/hover` / `color/surface/selected` | "…item under the pointer." · "…selected item or row." |
| Headings, most important text | `color/text/primary` + `Oblivion/Display/*` or `Oblivion/Heading/*` | "Headings and the most important text." |
| Body copy | `color/text/secondary` + `Oblivion/Body/*` | "Body copy." |
| Labels, captions, meta | `color/text/tertiary` + `Oblivion/Label/*` / `Oblivion/Caption/Medium` | "Labels, captions and supporting text." |
| Link inside text | `color/text/link` (or the Link component) | "Links inside text." |
| Quiet divider / default divider | `color/border/subtle` / `color/border/default` (prefer the Divider component) | "Very quiet dividers." · "Default dividers and card borders." |
| Page margin, between sections, between columns | `space/layout/page-margin`, `space/layout/section`, `space/layout/gutter` (grow with Compact / Medium / Expanded) | "Space between the page edge and content." etc. |
| Padding inside a card or panel | `space/inset/large` (16) or `space/inset/extra-large` (24) | "Padding inside a component." |
| Space between items in a stack | `space/gap/small` (8) tight · `space/gap/medium` (12) · `space/gap/large` (16) groups · `space/gap/extra-large` (24) blocks | "Space between items inside a component." |
| Focus ring on a custom focusable area | `color/focus/ring` + `border-width/focus` | "Focus ring around the focused control." |

Every row quotes the token's own description. The spacing tiers in the "stack" row are a proposed convention **[P]**.


## Brand themes (v29)

Switch the **Brand** mode (Figma) or `data-brand="green|blue|purple"` (code). These Theme tokens follow it: `color/accent/*`, `color/action/primary/fill/*`, `color/action/text/label/*`, `color/border/focus`, `color/focus/ring`, `color/text/link`. Everything else (surfaces, text, feedback, charts) stays the same in every brand.

| Brand | Light base | Light hover | Light strong | Dark base | Dark hover | Dark strong | Subtle |
|---|---|---|---|---|---|---|---|
| Green (default) | #15803D | palette/green/45 | palette/green/39 | #5BE36B | palette/green/84 | palette/green/86 | base at 12% (Light), 16% (Dark) |
| Blue | #346AB9 | #295392 | #234373 | #68A5FF | #7FB3FF | #9DC4FF | same rule |
| Purple | #7855AD | #5F4389 | #4C376C | #B688FF | #C09AFF | #CDB2FF | same rule |

All three share Green's lightness steps; text on the filled accent and accent text on the canvas pass AA in Light and AAA in Dark.

## Density modes (v29)

Scale modes. Default = the values listed in Layer 3. Only these tokens change:

| Token | Compact | Default | Comfortable |
|---|---|---|---|
| `size/control/small` | 24 | 28 | 32 |
| `size/control/medium` | 32 | 36 | 40 |
| `size/control/large` | 40 | 44 | 48 |
| `size/row/medium` | 32 | 40 | 48 |
| `space/inset/medium` | 8 | 12 | 16 |
| `space/inset/large` | 12 | 16 | 20 |
| `space/gap/medium` | 8 | 12 | 16 |
| `space/gap/large` | 12 | 16 | 20 |

## Motion (v29 additions)

| Token | Value | Use for |
|---|---|---|
| `motion/duration/deliberate` | → duration/400 | Large panels and side sheets. |
| `motion/duration/page` | → duration/600 (new primitive) | Page transitions. |
| `motion/easing/standard` | cubic-bezier(0.2, 0, 0, 1) | Most movement. |
| `motion/easing/enter` | cubic-bezier(0, 0, 0, 1) | Things appearing. |
| `motion/easing/exit` | cubic-bezier(0.3, 0, 1, 1) | Things leaving. |
| `motion/easing/emphasized` | cubic-bezier(0.16, 1, 0.3, 1) | One hero moment per screen. |
| `motion/easing/linear` | linear | Progress bars and spinners only. |

## Chart colours (v29, Theme collection)

| Token | Light | Dark | Use for |
|---|---|---|---|
| `color/chart/categorical/1` | palette/green/53 | palette/green/81 | Series 1 (always green, in every brand) |
| `color/chart/categorical/2` | palette/blue/55 | palette/blue/71 | Series 2 |
| `color/chart/categorical/3` | palette/amber/56 | palette/amber/81 | Series 3 |
| `color/chart/categorical/4` | palette/red/58 | palette/red/71 | Series 4 |
| `color/chart/categorical/5` | palette/violet/55 | palette/violet/72 | Series 5 |
| `color/chart/categorical/6` | palette/teal/60 | palette/teal/79 | Series 6 |
| `color/chart/categorical/other` | palette/neutral/54 | palette/neutral/66 | "Other" / grouped rest |
| `color/chart/sequential/1–5` | green 91 → 39 | green 39 → 91 | Amounts, low → high |
| `color/chart/diverging/neg-2, neg-1, mid, pos-1, pos-2` | red 58, red 71, neutral 87, green 66, green 53 | red 71, red 58, neutral 37, green 66, green 81 | Below / above a midpoint |
| `color/chart/grid` | palette/neutral/92 | palette/neutral/23 | Grid lines |
| `color/chart/axis` | palette/neutral/87 | palette/neutral/37 | Axis lines |
| `color/chart/label` | palette/neutral/47 | palette/neutral/76 | Axis and data labels |

More than 6 series: group the rest into `other`. Never use feedback or accent tokens for a series.

## In code

`@oblivion/tokens` gives every token as `--ob-<name>` (`/` → `-`), e.g. `color/accent/default` → `--ob-color-accent-default`. Set `data-theme`, `data-brand` and `data-density` on `<html>`. Text styles are classes (`.ob-text-heading-large`). Reduced motion sets every duration to 0.

## Layer 2 · Theme (colours)

`Oblivion 2 · Theme` · 73 variables · modes: Light, Dark


#### `color/accent`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/accent/default` | → palette/green/53 | → palette/green/81 | Oblivion green: the one accent. Main actions and selected states. | 31: Alert, Avatar, Badge, Banner, Blog post, Breadcrumb … |
| `color/accent/hover` | → palette/green/45 | → palette/green/84 | Accent under the pointer. | 4: Alert, Banner, Button, Link |
| `color/accent/pressed` | → palette/green/39 | → palette/green/86 | Accent while pressed. | — (not used by a component yet) |
| `color/accent/subtle` | #15803d a0.12 | #5be36b a0.16 | Soft green fill behind selected or highlighted items. | 6: Alert, Badge, Button, Hero section, Toast, Top bar |
| `color/accent/text` | → palette/green/53 | → palette/green/86 | Green text on neutral surfaces (AA in both themes). | 8: Alert, Badge, Button, Calendar, Error page, Feature section … |

#### `color/action`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/action/danger/fill/default` | → palette/red/58 | → palette/red/71 | Destructive button fill. Only for actions that delete or cannot be undone. | — (not used by a component yet) |
| `color/action/danger/label/default` | → palette/neutral/100 | → palette/neutral/15 | Destructive button label and icon. | — (not used by a component yet) |
| `color/action/danger/text/default` | → palette/red/58 | → palette/red/71 | Destructive label on secondary, tertiary and text buttons. | — (not used by a component yet) |
| `color/action/primary/fill/default` | → palette/green/53 | → palette/green/81 | Primary button fill. | — (not used by a component yet) |
| `color/action/primary/fill/disabled` | → palette/neutral/92 | → palette/neutral/27 | Primary button fill when disabled. | — (not used by a component yet) |
| `color/action/primary/fill/hover` | → palette/green/45 | → palette/green/84 | Primary button fill under the pointer. | — (not used by a component yet) |
| `color/action/primary/fill/pressed` | → palette/green/39 | → palette/green/86 | Primary button fill while pressed. | — (not used by a component yet) |
| `color/action/primary/label/default` | → palette/neutral/100 | → palette/neutral/15 | Primary button label and icon. | — (not used by a component yet) |
| `color/action/primary/label/disabled` | → palette/neutral/54 | → palette/neutral/62 | Primary button label when disabled. | — (not used by a component yet) |
| `color/action/secondary/fill/default` | → palette/neutral/92 | → palette/neutral/27 | Secondary button fill (neutral grey: green stays the only accent). | — (not used by a component yet) |
| `color/action/secondary/fill/hover` | → palette/neutral/87 | → palette/neutral/37 | Secondary button fill under the pointer. | — (not used by a component yet) |
| `color/action/secondary/fill/pressed` | → palette/neutral/76 | → palette/neutral/47 | Secondary button fill while pressed. | — (not used by a component yet) |
| `color/action/secondary/label/default` | → palette/neutral/15 | → palette/neutral/95 | Secondary button label and icon. | — (not used by a component yet) |
| `color/action/tertiary/border/default` | → palette/neutral/64 | → palette/neutral/51 | Tertiary (outlined) button border. | — (not used by a component yet) |
| `color/action/tertiary/fill/hover` | → palette/neutral/97 | → palette/neutral/20 | Tertiary button fill under the pointer. | — (not used by a component yet) |
| `color/action/tertiary/label/default` | → palette/neutral/15 | → palette/neutral/95 | Tertiary button label and icon. | — (not used by a component yet) |
| `color/action/text/label/default` | → palette/green/53 | → palette/green/81 | Text button label. | — (not used by a component yet) |
| `color/action/text/label/hover` | → palette/green/45 | → palette/green/84 | Text button label under the pointer. | — (not used by a component yet) |

#### `color/border`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/border/default` | → palette/neutral/92 | → palette/neutral/27 | Default dividers and card borders. | 40: Accordion, Alert, Assistant panel, Blog post, Blog posts, Bottom sheet … |
| `color/border/focus` | → palette/green/53 | → palette/green/81 | Border of a focused field. | — (not used by a component yet) |
| `color/border/inverse` | → palette/neutral/15 | → palette/neutral/95 | Borders on inverse surfaces. | 11: Button, Code field, Navigation menu, Number field, Page card, Select … |
| `color/border/strong` | → palette/neutral/64 | → palette/neutral/51 | Borders of inputs and controls (3:1 against the background). | 45: Alert, Badge, Banner, Blog post, Bottom sheet, Breadcrumb … |
| `color/border/subtle` | → palette/neutral/97 | → palette/neutral/23 | Very quiet dividers. | — (not used by a component yet) |

#### `color/feedback`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/feedback/danger/border` | #dc2626 a0.4 | #ff6b5b a0.4 | Danger border. | 4: Alert, Badge, Button, Toast |
| `color/feedback/danger/fill` | → palette/red/58 | → palette/red/71 | Solid danger fill: badges, banners, toasts. | 19: Alert, Badge, Banner, Button, Checkbox, Code field … |
| `color/feedback/danger/fill-subtle` | #dc2626 a0.12 | #ff6b5b a0.16 | Soft danger background. | 3: Alert, Badge, Button |
| `color/feedback/danger/icon` | → palette/red/58 | → palette/red/71 | Danger icon. | — (not used by a component yet) |
| `color/feedback/danger/text` | → palette/red/58 | → palette/red/71 | Danger text on neutral or subtle backgrounds (AA). | 7: Alert, Badge, Button, Checkbox, Form field, Radio group … |
| `color/feedback/info/border` | #2563eb a0.4 | #7c9cff a0.4 | Info border. | 4: Alert, Badge, Button, Toast |
| `color/feedback/info/fill` | → palette/blue/55 | → palette/blue/71 | Solid info fill: badges, banners, toasts. | 10: Alert, Badge, Banner, Button, Progress bar, Radio group … |
| `color/feedback/info/fill-subtle` | #2563eb a0.12 | #7c9cff a0.16 | Soft info background. | 3: Alert, Badge, Button |
| `color/feedback/info/icon` | → palette/blue/55 | → palette/blue/71 | Info icon. | — (not used by a component yet) |
| `color/feedback/info/text` | → palette/blue/55 | → palette/blue/71 | Info text on neutral or subtle backgrounds (AA). | 3: Alert, Badge, Button |
| `color/feedback/success/border` | #047857 a0.4 | #34d399 a0.4 | Success border. | 4: Alert, Badge, Button, Toast |
| `color/feedback/success/fill` | → palette/emerald/51 | → palette/emerald/77 | Solid success fill: badges, banners, toasts. | 10: Alert, Badge, Banner, Button, Progress bar, Radio group … |
| `color/feedback/success/fill-subtle` | #047857 a0.12 | #34d399 a0.16 | Soft success background. | 3: Alert, Badge, Button |
| `color/feedback/success/icon` | → palette/emerald/51 | → palette/emerald/85 | Success icon. | — (not used by a component yet) |
| `color/feedback/success/text` | → palette/emerald/51 | → palette/emerald/85 | Success text on neutral or subtle backgrounds (AA). | 3: Alert, Badge, Button |
| `color/feedback/warning/border` | #b45309 a0.4 | #f5b544 a0.4 | Warning border. | 4: Alert, Badge, Button, Toast |
| `color/feedback/warning/fill` | → palette/amber/56 | → palette/amber/81 | Solid warning fill: badges, banners, toasts. | 10: Alert, Badge, Banner, Button, Progress bar, Radio group … |
| `color/feedback/warning/fill-subtle` | #b45309 a0.12 | #f5b544 a0.16 | Soft warning background. | 3: Alert, Badge, Button |
| `color/feedback/warning/icon` | → palette/amber/56 | → palette/amber/81 | Warning icon. | — (not used by a component yet) |
| `color/feedback/warning/text` | → palette/amber/56 | → palette/amber/81 | Warning text on neutral or subtle backgrounds (AA). | 3: Alert, Badge, Button |

#### `color/focus`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/focus/ring` | → palette/green/53 | → palette/green/81 | Focus ring around the focused control (keyboard users). | — (not used by a component yet) |

#### `color/icon`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/icon/disabled` | → palette/neutral/54 | → palette/neutral/62 | Icons of disabled controls. | — (not used by a component yet) |
| `color/icon/inverse` | → palette/neutral/100 | → palette/neutral/15 | Icons on inverse surfaces. | — (not used by a component yet) |
| `color/icon/on-accent` | → palette/neutral/100 | → palette/neutral/15 | Icons on accent and danger fills. | — (not used by a component yet) |
| `color/icon/primary` | → palette/neutral/15 | → palette/neutral/95 | Default icon colour. | 1: Icons (every one-colour icon's "Icon" layer) |
| `color/icon/secondary` | → palette/neutral/47 | → palette/neutral/66 | Quiet icons: hints, decorations. | — (not used by a component yet) |

#### `color/overlay`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/overlay/scrim` | #050505 a0.48 | #050505 a0.64 | Dims the page behind dialogs and sheets. | — (not used by a component yet) |

#### `color/selection`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/selection/fill` | #15803d a0.24 | #5be36b a0.24 | Selected text and selected areas. | — (not used by a component yet) |

#### `color`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/shadow` | #050505 a0.08 | #050505 a0.48 | Colour of every elevation shadow. | — (not used by a component yet) |

#### `color/surface`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/surface/canvas` | → palette/neutral/100 | → palette/neutral/15 | The page background. | 56: Accordion, Alert, Assistant panel, Avatar, Avatar group, Badge … |
| `color/surface/default` | → palette/neutral/100 | → palette/neutral/15 | Default background of components that sit on the page. | — (not used by a component yet) |
| `color/surface/hover` | → palette/neutral/92 | → palette/neutral/27 | Background of an item under the pointer. | 12: Alert, Badge, Bottom sheet, Button, Command palette, Popover … |
| `color/surface/inverse` | → palette/neutral/15 | → palette/neutral/95 | Inverted surfaces: tooltips, inverted chips. | 24: Alert, Badge, Banner, Bottom sheet, Button, Calendar … |
| `color/surface/overlay` | → palette/neutral/97 | → palette/neutral/20 | Floating layers: menus, popovers, dialogs. | — (not used by a component yet) |
| `color/surface/raised` | → palette/neutral/97 | → palette/neutral/20 | Cards and panels that sit above the page. | 23: Alert, Assistant panel, Avatar, Avatar group, Blog post, Bottom sheet … |
| `color/surface/selected` | → palette/neutral/92 | → palette/neutral/27 | Background of a selected item or row. | — (not used by a component yet) |
| `color/surface/sunken` | → palette/neutral/99 | → palette/neutral/18 | Quiet, recessed areas: sidebars, wells. | 35: Badge, Blog post, Bottom sheet, Breadcrumb, Button, Call-to-action section … |

#### `color/text`

| Token | Light | Dark | Description | Used by components |
|---|---|---|---|---|
| `color/text/disabled` | → palette/neutral/54 | → palette/neutral/62 | Text of disabled controls. | — (not used by a component yet) |
| `color/text/inverse` | → palette/neutral/100 | → palette/neutral/15 | Text on inverse surfaces. | 1: Chat message |
| `color/text/link` | → palette/green/53 | → palette/green/81 | Links inside text. | — (not used by a component yet) |
| `color/text/on-accent` | → palette/neutral/100 | → palette/neutral/15 | Text on accent and danger fills. | — (not used by a component yet) |
| `color/text/placeholder` | → palette/neutral/54 | → palette/neutral/62 | Placeholder text in fields. Never for text a user must read. | 9: Call-to-action section, Code field, Number field, Page card, Pricing plan, Progress bar … |
| `color/text/primary` | → palette/neutral/15 | → palette/neutral/95 | Headings and the most important text. | 28: Alert, Blog post, Bottom sheet, Call-to-action section, Changelog version, Chat composer … |
| `color/text/secondary` | → palette/neutral/27 | → palette/neutral/87 | Body copy. | 24: Alert, Badge, Banner, Blog post, Button, Calendar … |
| `color/text/tertiary` | → palette/neutral/47 | → palette/neutral/66 | Labels, captions and supporting text. | 27: Avatar, Blog post, Bottom sheet, Breadcrumb, Button, Call-to-action section … |

## Layer 3 · Scale

`Oblivion 3 · Scale` · 95 variables · modes: Default


#### `border-width`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `border-width/default` | → dimension/1 | Default border. | — (not used by a component yet) |
| `border-width/focus` | → dimension/2 | Focus ring width. | — (not used by a component yet) |
| `border-width/strong` | → dimension/2 | Emphasised border. | — (not used by a component yet) |

#### `breakpoint`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `breakpoint/compact` | → dimension/0 | Phones (from 0px). | — (not used by a component yet) |
| `breakpoint/expanded` | → dimension/1024 | Laptops (from 1024px). | — (not used by a component yet) |
| `breakpoint/medium` | → dimension/600 | Tablets (from 600px). | — (not used by a component yet) |
| `breakpoint/wide` | → dimension/1440 | Large screens (from 1440px). | — (not used by a component yet) |

#### `motion/duration`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `motion/duration/instant` | → duration/0 | No animation. | — (not used by a component yet) |
| `motion/duration/moderate` | → duration/200 | Opening menus and popovers. | — (not used by a component yet) |
| `motion/duration/quick` | → duration/100 | Small feedback: hover, press. | — (not used by a component yet) |
| `motion/duration/slow` | → duration/300 | Dialogs and sheets entering. | — (not used by a component yet) |

#### `opacity`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `opacity/disabled` | → opacity/40 | Opacity of disabled content where a colour token is not used. | — (not used by a component yet) |
| `opacity/scrim` | → opacity/64 | Opacity of the page dimmer. | — (not used by a component yet) |

#### `radius`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `radius/card` | → dimension/16 | Cards. | 7: Call-to-action section, Page card, Page columns, Page grid, Pricing plan, Pricing plans … |
| `radius/container` | → dimension/12 | Menus, popovers, small panels. | 26: Accordion, Alert, Blog post, Blog posts, Bottom sheet, Call-to-action section … |
| `radius/control` | → dimension/8 | Buttons and fields. | 50: Alert, Assistant panel, Badge, Banner, Blog post, Bottom sheet … |
| `radius/fine` | → dimension/2 | Hairline-soft corners: tags, indicators. | — (not used by a component yet) |
| `radius/large` | → dimension/24 | Large hero surfaces. | — (not used by a component yet) |
| `radius/overlay` | → dimension/16 | Dialogs and sheets. | — (not used by a component yet) |
| `radius/pill` | → dimension/999 | Fully rounded: pills, avatars, switches. | 25: Alert, Avatar, Avatar group, Badge, Breadcrumb, Button … |
| `radius/small` | → dimension/4 | Checkboxes, badges. | — (not used by a component yet) |

#### `size/avatar`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `size/avatar/extra-large` | → dimension/56 | Profile avatar. | — (not used by a component yet) |
| `size/avatar/extra-small` | → dimension/20 | Avatar in dense lists. | — (not used by a component yet) |
| `size/avatar/large` | → dimension/40 | Avatar in headers and cards. | — (not used by a component yet) |
| `size/avatar/medium` | → dimension/32 | Default avatar. | — (not used by a component yet) |
| `size/avatar/small` | → dimension/24 | Avatar in menus and chips. | — (not used by a component yet) |

#### `size/control`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `size/control/large` | → dimension/44 | Height of large controls; meets the touch target. | — (not used by a component yet) |
| `size/control/medium` | → dimension/36 | Height of medium controls. | — (not used by a component yet) |
| `size/control/small` | → dimension/28 | Height of small controls (buttons, fields). | — (not used by a component yet) |

#### `size/icon`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `size/icon/large` | → dimension/24 | Large icons (the icons are drawn at 24). | — (not used by a component yet) |
| `size/icon/medium` | → dimension/20 | Default icon size inside controls. | — (not used by a component yet) |
| `size/icon/small` | → dimension/16 | Small icons. | — (not used by a component yet) |

#### `size/touch-target`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `size/touch-target/minimum` | → dimension/44 | Smallest tappable area on touch screens. | — (not used by a component yet) |

#### `space/gap`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `space/gap/2x-large` | → dimension/32 | Space between items inside a component (32px). | 16: Blog post, Blog posts, Call-to-action section, Carousel, Changelog version, Changelog versions … |
| `space/gap/3x-large` | → dimension/48 | Space between items inside a component (48px). | 1: Pricing plan |
| `space/gap/extra-large` | → dimension/24 | Space between items inside a component (24px). | 10: Call-to-action section, Carousel, Feature section, Footer columns, Hero section, Pricing plan … |
| `space/gap/extra-small` | → dimension/4 | Space between items inside a component (4px). | 34: Alert, Badge, Banner, Blog post, Bottom sheet, Button … |
| `space/gap/large` | → dimension/16 | Space between items inside a component (16px). | 19: Bottom sheet, Calendar, Carousel, Changelog version, Color picker, Dialog … |
| `space/gap/medium` | → dimension/12 | Space between items inside a component (12px). | 23: Alert, Call-to-action section, Carousel, Changelog version, Chat message, Chat thread … |
| `space/gap/small` | → dimension/8 | Space between items inside a component (8px). | 58: Alert, Assistant panel, Badge, Banner, Blog post, Bottom sheet … |

#### `space/inset`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `space/inset/2x-large` | → dimension/32 | Padding inside a component (32px). | 11: Bottom sheet, Chat message, Chat thread, Footer columns, Page aside, Page header … |
| `space/inset/3x-large` | → dimension/48 | Padding inside a component (48px). | 2: Call-to-action section, Footer columns |
| `space/inset/extra-large` | → dimension/24 | Padding inside a component (24px). | 18: Blog post, Call-to-action section, Footer, Footer columns, Hero section, Page aside … |
| `space/inset/extra-small` | → dimension/4 | Padding inside a component (4px). | 35: Alert, Badge, Banner, Blog post, Breadcrumb, Button … |
| `space/inset/large` | → dimension/16 | Padding inside a component (16px). | 18: Accordion, Alert, Assistant panel, Banner, Blog post, Bottom sheet … |
| `space/inset/medium` | → dimension/12 | Padding inside a component (12px). | 33: Assistant panel, Badge, Bottom sheet, Button, Button group, Call-to-action section … |
| `space/inset/small` | → dimension/8 | Padding inside a component (8px). | 49: Alert, Assistant panel, Badge, Banner, Blog post, Bottom sheet … |

#### `typography/body`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `typography/body/large/font-family` | → font-family/inter | Font of body large text. | 30: Avatar, Badge, Blog post, Bottom sheet, Button, Calendar … |
| `typography/body/large/font-size` | → font-size/16 | Size of body large text. | 30: Avatar, Badge, Blog post, Bottom sheet, Button, Calendar … |
| `typography/body/large/font-weight` | → font-weight/400 | Weight of body large text. | 30: Avatar, Badge, Blog post, Bottom sheet, Button, Calendar … |
| `typography/body/large/line-height` | → line-height/24 | Line height of body large text. | 30: Avatar, Badge, Blog post, Bottom sheet, Button, Calendar … |
| `typography/body/medium/font-family` | → font-family/inter | Font of body medium text. | 26: Alert, Blog post, Bottom sheet, Changelog version, Checkbox, Code field … |
| `typography/body/medium/font-size` | → font-size/14 | Size of body medium text. | 26: Alert, Blog post, Bottom sheet, Changelog version, Checkbox, Code field … |
| `typography/body/medium/font-weight` | → font-weight/400 | Weight of body medium text. | 26: Alert, Blog post, Bottom sheet, Changelog version, Checkbox, Code field … |
| `typography/body/medium/line-height` | → line-height/20 | Line height of body medium text. | 26: Alert, Blog post, Bottom sheet, Changelog version, Checkbox, Code field … |
| `typography/body/small/font-family` | → font-family/inter | Font of body small text. | 17: Chat message, Checkbox, Code field, Form field, Identity, Number field … |
| `typography/body/small/font-size` | → font-size/12 | Size of body small text. | 17: Chat message, Checkbox, Code field, Form field, Identity, Number field … |
| `typography/body/small/font-weight` | → font-weight/400 | Weight of body small text. | 17: Chat message, Checkbox, Code field, Form field, Identity, Number field … |
| `typography/body/small/line-height` | → line-height/16 | Line height of body small text. | 17: Chat message, Checkbox, Code field, Form field, Identity, Number field … |

#### `typography/caption`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `typography/caption/medium/font-family` | → font-family/inter | Font of caption medium text. | — (not used by a component yet) |
| `typography/caption/medium/font-size` | → font-size/12 | Size of caption medium text. | — (not used by a component yet) |
| `typography/caption/medium/font-weight` | → font-weight/400 | Weight of caption medium text. | — (not used by a component yet) |
| `typography/caption/medium/line-height` | → line-height/16 | Line height of caption medium text. | — (not used by a component yet) |

#### `typography/code`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `typography/code/medium/font-family` | → font-family/jetbrains-mono | Font of code medium text. | — (not used by a component yet) |
| `typography/code/medium/font-size` | → font-size/13 | Size of code medium text. | — (not used by a component yet) |
| `typography/code/medium/font-weight` | → font-weight/400 | Weight of code medium text. | — (not used by a component yet) |
| `typography/code/medium/line-height` | → line-height/20 | Line height of code medium text. | — (not used by a component yet) |

#### `typography/display`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `typography/display/large/font-family` | → font-family/urbanist | Font of display large text. | 1: Hero section |
| `typography/display/large/font-size` | → font-size/60 | Size of display large text. | 1: Hero section |
| `typography/display/large/font-weight` | → font-weight/600 | Weight of display large text. | 1: Hero section |
| `typography/display/large/line-height` | → line-height/72 | Line height of display large text. | 1: Hero section |
| `typography/display/medium/font-family` | → font-family/urbanist | Font of display medium text. | 2: Feature section, Hero section |
| `typography/display/medium/font-size` | → font-size/48 | Size of display medium text. | 2: Feature section, Hero section |
| `typography/display/medium/font-weight` | → font-weight/600 | Weight of display medium text. | 2: Feature section, Hero section |
| `typography/display/medium/line-height` | → line-height/56 | Line height of display medium text. | 2: Feature section, Hero section |

#### `typography/heading`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `typography/heading/large/font-family` | → font-family/urbanist | Font of heading large text. | 5: Call-to-action section, Error page, Feature section, Page header, Pricing plan |
| `typography/heading/large/font-size` | → font-size/30 | Size of heading large text. | 5: Call-to-action section, Error page, Feature section, Page header, Pricing plan |
| `typography/heading/large/font-weight` | → font-weight/600 | Weight of heading large text. | 5: Call-to-action section, Error page, Feature section, Page header, Pricing plan |
| `typography/heading/large/line-height` | → line-height/36 | Line height of heading large text. | 5: Call-to-action section, Error page, Feature section, Page header, Pricing plan |
| `typography/heading/medium/font-family` | → font-family/urbanist | Font of heading medium text. | 2: Avatar, Pricing plan |
| `typography/heading/medium/font-size` | → font-size/24 | Size of heading medium text. | 2: Avatar, Pricing plan |
| `typography/heading/medium/font-weight` | → font-weight/600 | Weight of heading medium text. | 2: Avatar, Pricing plan |
| `typography/heading/medium/line-height` | → line-height/32 | Line height of heading medium text. | 2: Avatar, Pricing plan |
| `typography/heading/small/font-family` | → font-family/inter | Font of heading small text. | 10: Avatar, Blog post, Calendar, Changelog version, Header, Hero section … |
| `typography/heading/small/font-size` | → font-size/20 | Size of heading small text. | 10: Avatar, Blog post, Calendar, Changelog version, Header, Hero section … |
| `typography/heading/small/font-weight` | → font-weight/600 | Weight of heading small text. | 10: Avatar, Blog post, Calendar, Changelog version, Header, Hero section … |
| `typography/heading/small/line-height` | → line-height/28 | Line height of heading small text. | 10: Avatar, Blog post, Calendar, Changelog version, Header, Hero section … |

#### `typography/label`

| Token | Default | Description | Used by components |
|---|---|---|---|
| `typography/label/large/font-family` | → font-family/inter | Font of label large text. | 21: Alert, Avatar, Badge, Banner, Breadcrumb, Button … |
| `typography/label/large/font-size` | → font-size/14 | Size of label large text. | 21: Alert, Avatar, Badge, Banner, Breadcrumb, Button … |
| `typography/label/large/font-weight` | → font-weight/500 | Weight of label large text. | 21: Alert, Avatar, Badge, Banner, Breadcrumb, Button … |
| `typography/label/large/line-height` | → line-height/20 | Line height of label large text. | 21: Alert, Avatar, Badge, Banner, Breadcrumb, Button … |
| `typography/label/medium/font-family` | → font-family/inter | Font of label medium text. | 13: Avatar, Badge, Button, Calendar, Checkbox, Combobox … |
| `typography/label/medium/font-size` | → font-size/12 | Size of label medium text. | 13: Avatar, Badge, Button, Calendar, Checkbox, Combobox … |
| `typography/label/medium/font-weight` | → font-weight/500 | Weight of label medium text. | 13: Avatar, Badge, Button, Calendar, Checkbox, Combobox … |
| `typography/label/medium/line-height` | → line-height/16 | Line height of label medium text. | 13: Avatar, Badge, Button, Calendar, Checkbox, Combobox … |

## Layer 4 · Layout

`Oblivion 4 · Layout` · 3 variables · modes: Compact, Medium, Expanded


#### `space/layout`

| Token | Compact | Medium | Expanded | Description | Used by components |
|---|---|---|---|---|---|
| `space/layout/gutter` | → dimension/16 | → dimension/24 | → dimension/32 | Space between page columns. | — (not used by a component yet) |
| `space/layout/page-margin` | → dimension/16 | → dimension/32 | → dimension/48 | Space between the page edge and content. | — (not used by a component yet) |
| `space/layout/section` | → dimension/32 | → dimension/48 | → dimension/64 | Space between page sections. | — (not used by a component yet) |

## Layer 1 · Primitives (reference only, never bind)

`Oblivion 1 · Primitives` · 120 variables · modes: Value


#### `dimension`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `dimension/0` | 0 | 0px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/1` | 1 | 1px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/10` | 10 | 10px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/1024` | 1024 | 1024px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/112` | 112 | 112px. Primitive; use space, size or radius tokens instead. | 6: Banner, Feature section, Footer, Footer columns, Header, Hero section |
| `dimension/12` | 12 | 12px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/128` | 128 | 128px. Primitive; use space, size or radius tokens instead. | 2: Feature section, Hero section |
| `dimension/14` | 14 | 14px. Primitive; use space, size or radius tokens instead. | 1: Tag field |
| `dimension/144` | 144 | 144px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/1440` | 1440 | 1440px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/16` | 16 | 16px. Primitive; use space, size or radius tokens instead. | 1: Changelog version |
| `dimension/176` | 176 | 176px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/192` | 192 | 192px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/2` | 2 | 2px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/20` | 20 | 20px. Primitive; use space, size or radius tokens instead. | 5: Changelog version, Side sheet, Sidebar, Sign-in form, Stepper |
| `dimension/208` | 208 | 208px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/224` | 224 | 224px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/24` | 24 | 24px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/240` | 240 | 240px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/256` | 256 | 256px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/28` | 28 | 28px. Primitive; use space, size or radius tokens instead. | 2: Stepper, Tag field |
| `dimension/288` | 288 | 288px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/32` | 32 | 32px. Primitive; use space, size or radius tokens instead. | 1: Chat message |
| `dimension/320` | 320 | 320px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/36` | 36 | 36px. Primitive; use space, size or radius tokens instead. | 2: Chat composer, Tag field |
| `dimension/384` | 384 | 384px. Primitive; use space, size or radius tokens instead. | 2: Pricing plan, Pricing plans |
| `dimension/4` | 4 | 4px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/40` | 40 | 40px. Primitive; use space, size or radius tokens instead. | 4: Hero section, Logo strip, Previous and next links, Tag field |
| `dimension/44` | 44 | 44px. Primitive; use space, size or radius tokens instead. | 1: Pricing plans |
| `dimension/48` | 48 | 48px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/56` | 56 | 56px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/6` | 6 | 6px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/600` | 600 | 600px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/64` | 64 | 64px. Primitive; use space, size or radius tokens instead. | 5: Call-to-action section, Changelog versions, Feature section, Hero section, Logo strip |
| `dimension/8` | 8 | 8px. Primitive; use space, size or radius tokens instead. | 1: Changelog version |
| `dimension/80` | 80 | 80px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |
| `dimension/96` | 96 | 96px. Primitive; use space, size or radius tokens instead. | 2: Call-to-action section, Hero section |
| `dimension/999` | 999 | 999px. Primitive; use space, size or radius tokens instead. | — (not used by a component yet) |

#### `duration`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `duration/0` | 0 | 0ms. Primitive. | — (not used by a component yet) |
| `duration/100` | 100 | 100ms. Primitive. | — (not used by a component yet) |
| `duration/150` | 150 | 150ms. Primitive. | — (not used by a component yet) |
| `duration/200` | 200 | 200ms. Primitive. | — (not used by a component yet) |
| `duration/300` | 300 | 300ms. Primitive. | — (not used by a component yet) |
| `duration/400` | 400 | 400ms. Primitive. | — (not used by a component yet) |

#### `font-family`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `font-family/inter` | Inter | Inter. Primitive. | — (not used by a component yet) |
| `font-family/jetbrains-mono` | JetBrains Mono | JetBrains Mono. Primitive. | — (not used by a component yet) |
| `font-family/urbanist` | Urbanist | Urbanist. Primitive. | — (not used by a component yet) |

#### `font-size`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `font-size/12` | 12 | 12px font size. Primitive. | — (not used by a component yet) |
| `font-size/13` | 13 | 13px font size. Primitive. | — (not used by a component yet) |
| `font-size/14` | 14 | 14px font size. Primitive. | — (not used by a component yet) |
| `font-size/16` | 16 | 16px font size. Primitive. | — (not used by a component yet) |
| `font-size/18` | 18 | 18px font size. Primitive. | — (not used by a component yet) |
| `font-size/20` | 20 | 20px font size. Primitive. | — (not used by a component yet) |
| `font-size/24` | 24 | 24px font size. Primitive. | — (not used by a component yet) |
| `font-size/30` | 30 | 30px font size. Primitive. | — (not used by a component yet) |
| `font-size/36` | 36 | 36px font size. Primitive. | — (not used by a component yet) |
| `font-size/48` | 48 | 48px font size. Primitive. | — (not used by a component yet) |
| `font-size/60` | 60 | 60px font size. Primitive. | — (not used by a component yet) |

#### `font-weight`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `font-weight/400` | 400 | Font weight 400. Primitive. | — (not used by a component yet) |
| `font-weight/500` | 500 | Font weight 500. Primitive. | — (not used by a component yet) |
| `font-weight/600` | 600 | Font weight 600. Primitive. | — (not used by a component yet) |
| `font-weight/700` | 700 | Font weight 700. Primitive. | — (not used by a component yet) |

#### `line-height`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `line-height/16` | 16 | 16px line height. Primitive. | — (not used by a component yet) |
| `line-height/20` | 20 | 20px line height. Primitive. | — (not used by a component yet) |
| `line-height/24` | 24 | 24px line height. Primitive. | — (not used by a component yet) |
| `line-height/28` | 28 | 28px line height. Primitive. | — (not used by a component yet) |
| `line-height/32` | 32 | 32px line height. Primitive. | — (not used by a component yet) |
| `line-height/36` | 36 | 36px line height. Primitive. | — (not used by a component yet) |
| `line-height/40` | 40 | 40px line height. Primitive. | — (not used by a component yet) |
| `line-height/56` | 56 | 56px line height. Primitive. | — (not used by a component yet) |
| `line-height/72` | 72 | 72px line height. Primitive. | — (not used by a component yet) |

#### `opacity`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `opacity/0` | 0 | 0% opacity. Primitive. | — (not used by a component yet) |
| `opacity/100` | 100 | 100% opacity. Primitive. | — (not used by a component yet) |
| `opacity/12` | 12 | 12% opacity. Primitive. | — (not used by a component yet) |
| `opacity/16` | 16 | 16% opacity. Primitive. | — (not used by a component yet) |
| `opacity/24` | 24 | 24% opacity. Primitive. | — (not used by a component yet) |
| `opacity/40` | 40 | 40% opacity. Primitive. | — (not used by a component yet) |
| `opacity/48` | 48 | 48% opacity. Primitive. | — (not used by a component yet) |
| `opacity/64` | 64 | 64% opacity. Primitive. | — (not used by a component yet) |
| `opacity/8` | 8 | 8% opacity. Primitive. | — (not used by a component yet) |

#### `palette/amber`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `palette/amber/56` | #b45309 | Oblivion primitive (#B45309). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/amber/81` | #f5b544 | Oblivion primitive (#F5B544). Feeds theme tokens only; never use directly. | — (not used by a component yet) |

#### `palette/blue`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `palette/blue/55` | #2563eb | Oblivion primitive (#2563EB). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/blue/71` | #7c9cff | Oblivion primitive (#7C9CFF). Feeds theme tokens only; never use directly. | — (not used by a component yet) |

#### `palette/emerald`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `palette/emerald/51` | #047857 | Oblivion primitive (#047857). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/emerald/77` | #34d399 | Oblivion primitive (#34D399). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/emerald/85` | #6ee7b7 | Oblivion primitive (#6EE7B7). Feeds theme tokens only; never use directly. | — (not used by a component yet) |

#### `palette/green`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `palette/green/27` | #072e14 | Oblivion primitive (#072E14). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/39` | #12512a | Oblivion primitive (#12512A). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/45` | #146530 | Oblivion primitive (#146530). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/53` | #15803d | Oblivion primitive (#15803D). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/66` | #22b03a | Oblivion primitive (#22B03A). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/81` | #5be36b | Oblivion primitive (#5BE36B). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/84` | #6fe97d | Oblivion primitive (#6FE97D). Feeds theme tokens only; never use directly. | 1: Color picker |
| `palette/green/86` | #86ee92 | Oblivion primitive (#86EE92). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/91` | #b0f4b9 | Oblivion primitive (#B0F4B9). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/95` | #d7fadc | Oblivion primitive (#D7FADC). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/green/98` | #eefdf0 | Oblivion primitive (#EEFDF0). Feeds theme tokens only; never use directly. | — (not used by a component yet) |

#### `palette/neutral`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `palette/neutral/100` | #ffffff | Oblivion primitive (#FFFFFF). Feeds theme tokens only; never use directly. | 1: Color picker |
| `palette/neutral/11` | #050505 | Oblivion primitive (#050505). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/15` | #0b0b0b | Oblivion primitive (#0B0B0B). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/18` | #111111 | Oblivion primitive (#111111). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/20` | #161616 | Oblivion primitive (#161616). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/23` | #1d1d1d | Oblivion primitive (#1D1D1D). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/27` | #262626 | Oblivion primitive (#262626). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/37` | #404040 | Oblivion primitive (#404040). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/47` | #5c5c5c | Oblivion primitive (#5C5C5C). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/51` | #666666 | Oblivion primitive (#666666). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/54` | #6e6e6e | Oblivion primitive (#6E6E6E). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/62` | #858585 | Oblivion primitive (#858585). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/64` | #8c8c8c | Oblivion primitive (#8C8C8C). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/66` | #929292 | Oblivion primitive (#929292). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/76` | #b0b0b0 | Oblivion primitive (#B0B0B0). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/87` | #d4d4d4 | Oblivion primitive (#D4D4D4). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/92` | #e6e6e6 | Oblivion primitive (#E6E6E6). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/95` | #ededed | Oblivion primitive (#EDEDED). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/97` | #f4f4f4 | Oblivion primitive (#F4F4F4). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/neutral/99` | #fafafa | Oblivion primitive (#FAFAFA). Feeds theme tokens only; never use directly. | — (not used by a component yet) |

#### `palette/red`

| Token | Value | Description | Used by components |
|---|---|---|---|
| `palette/red/58` | #dc2626 | Oblivion primitive (#DC2626). Feeds theme tokens only; never use directly. | — (not used by a component yet) |
| `palette/red/71` | #ff6b5b | Oblivion primitive (#FF6B5B). Feeds theme tokens only; never use directly. | — (not used by a component yet) |

## Styles

### Text styles

| Style | Font | Size / line height | Description |
|---|---|---|---|
| `Oblivion/Display/Large` | Urbanist SemiBold | 60 / 72 | Oblivion text style: display large. Built from typography/display/large/* tokens. |
| `Oblivion/Display/Medium` | Urbanist SemiBold | 48 / 56 | Oblivion text style: display medium. Built from typography/display/medium/* tokens. |
| `Oblivion/Heading/Large` | Urbanist SemiBold | 30 / 36 | Oblivion text style: heading large. Built from typography/heading/large/* tokens. |
| `Oblivion/Heading/Medium` | Urbanist SemiBold | 24 / 32 | Oblivion text style: heading medium. Built from typography/heading/medium/* tokens. |
| `Oblivion/Heading/Small` | Inter Semi Bold | 20 / 28 | Oblivion text style: heading small. Built from typography/heading/small/* tokens. |
| `Oblivion/Body/Large` | Inter Regular | 16 / 24 | Oblivion text style: body large. Built from typography/body/large/* tokens. |
| `Oblivion/Body/Medium` | Inter Regular | 14 / 20 | Oblivion text style: body medium. Built from typography/body/medium/* tokens. |
| `Oblivion/Body/Small` | Inter Regular | 12 / 16 | Oblivion text style: body small. Built from typography/body/small/* tokens. |
| `Oblivion/Label/Large` | Inter Medium | 14 / 20 | Oblivion text style: label large. Built from typography/label/large/* tokens. |
| `Oblivion/Label/Medium` | Inter Medium | 12 / 16 | Oblivion text style: label medium. Built from typography/label/medium/* tokens. |
| `Oblivion/Caption/Medium` | Inter Regular | 12 / 16 | Oblivion text style: caption medium. Built from typography/caption/medium/* tokens. |
| `Oblivion/Code/Medium` | JetBrains Mono Regular | 13 / 20 | Oblivion text style: code medium. Built from typography/code/medium/* tokens. |

### Effect styles

| Style | Effects | Description | Status |
|---|---|---|---|
| `shadows/drop-shadow-sm` | DROP_SHADOW blur 2 x 0 y 1 #000000 a0.05 | — | legacy: use `Oblivion/Elevation/*` |
| `shadows/drop-shadow` | DROP_SHADOW blur 2 x 0 y 1 #000000 a0.06; DROP_SHADOW blur 3 x 0 y 1 #000000 a0.1 | — | legacy: use `Oblivion/Elevation/*` |
| `shadows/drop-shadow-md` | DROP_SHADOW blur 4 x 0 y 2 spread -1 #000000 a0.06; DROP_SHADOW blur 6 x 0 y 4 spread -1 #000000 a0.1 | — | legacy: use `Oblivion/Elevation/*` |
| `shadows/drop-shadow-lg` | DROP_SHADOW blur 6 x 0 y 4 spread -2 #000000 a0.05; DROP_SHADOW blur 15 x 0 y 10 spread -3 #000000 a0.1 | — | legacy: use `Oblivion/Elevation/*` |
| `shadows/drop-shadow-xl` | DROP_SHADOW blur 10 x 0 y 10 spread -5 #000000 a0.04; DROP_SHADOW blur 25 x 0 y 20 spread -5 #000000 a0.1 | — | legacy: use `Oblivion/Elevation/*` |
| `shadows/drop-shadow-2xl` | DROP_SHADOW blur 50 x 0 y 25 spread -12 #000000 a0.25 | — | legacy: use `Oblivion/Elevation/*` |
| `focus/neutral` | DROP_SHADOW x 0 y 0 spread 4 #0b0b0b a1 token --ui-border-inverted; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `focus/primary` | DROP_SHADOW x 0 y 0 spread 4 #15803d a1 token --ui-primary; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `focus/secondary` | DROP_SHADOW x 0 y 0 spread 4 #404040 a1 token --ui-secondary; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `focus/info` | DROP_SHADOW x 0 y 0 spread 4 #2563eb a1 token --ui-info; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `focus/warning` | DROP_SHADOW x 0 y 0 spread 4 #b45309 a1 token --ui-warning; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `focus/success` | DROP_SHADOW x 0 y 0 spread 4 #047857 a1 token --ui-success; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `focus/error` | DROP_SHADOW x 0 y 0 spread 4 #dc2626 a1 token --ui-error; DROP_SHADOW x 0 y 0 spread 2 #ffffff a1 token --ui-bg | — | legacy, still used for the Focused state of Filled buttons |
| `Oblivion/Elevation/Raised` | DROP_SHADOW blur 3 x 0 y 1 #050505 a0.08 token color/shadow | Oblivion elevation: raised. Cards resting on the page. Shadow colour from color/shadow. | Oblivion |
| `Oblivion/Elevation/Floating` | DROP_SHADOW blur 24 x 0 y 8 #050505 a0.08 token color/shadow | Oblivion elevation: floating. Menus and popovers. Shadow colour from color/shadow. | Oblivion |
| `Oblivion/Elevation/Overlay` | DROP_SHADOW blur 48 x 0 y 16 #050505 a0.08 token color/shadow | Oblivion elevation: overlay. Dialogs and sheets. Shadow colour from color/shadow. | Oblivion |

## Known gaps in the token set

- **Defined but not used by any component yet** (80 tokens): e.g. `color/action/*` (button-specific fills incl. pressed states), `color/icon/*` except `color/icon/primary`, `color/focus/ring`, `color/text/disabled`, `size/*`, `radius/small|large|overlay|fine`, `border-width/*`, `opacity/*`, `motion/*`, `space/layout/*`. They are valid for composing screens and for code. Components currently use `color/accent/*`, `color/feedback/*`, `color/surface/*` and `color/text/*` instead. Agents must not "upgrade" a component to the action tokens.
- **No component-specific tokens** exist (no `button/*`, `card/*`). Components bind the shared semantic tokens directly.
- After the 27 Nov 2026 relink only three components still bind a few external variables (radii with no exact Oblivion value); each component file lists them under "Known issues".

## Legacy collections: never use

These came from the original Nuxt UI kit (and an early Oblivion draft). Their values may look useful, but they are not part of Oblivion.

| Collection | Variables | Use instead |
|---|---|---|
| `0 - Oblivion DS Colors` | 243 | `Oblivion 2 · Theme` colours |
| `Rounded` | 9 | `radius/*` |
| `Spacing` | 38 | `space/inset/*`, `space/gap/*`, `space/layout/*` |
| `4 - Font` | 38 | the `Oblivion/*` text styles |
| `3 - Tokens` | 80 | `Oblivion 2 · Theme` colours |
| `2 - Neutral` | 28 | `Oblivion 2 · Theme` (neutral roles) |
| `1 - Primary` | 25 | `color/accent/*` |
| `5 - Secondary` | 25 | `color/text/secondary`, `color/surface/hover` |
| `Success` | 23 | `color/feedback/success/*` |
| `Info` | 23 | `color/feedback/info/*` |
| `Warning` | 23 | `color/feedback/warning/*` |
| `Error` | 25 | `color/feedback/danger/*` |
| `6 - Radius` | 6 | `radius/*` |
| `Oblivion · Primitives` | 40 | nothing: its own description says it only feeds the old --ui-* roles; Oblivion 1 · Primitives replaced it |
