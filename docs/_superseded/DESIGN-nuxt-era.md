---
name: Oblivion Design System
version: 0.1.0-draft
status: draft # items marked VERIFY need the Figma file to confirm
based_on: Nuxt UI v4 Figma kit (credit: Nuxt team)
code_target: "@nuxt/ui v4 (Vue / Nuxt)"
icons: Lucide
modes: [light, dark]

colors:
  light:
    bg: "#FFFFFF"            # --ui-bg
    bg-muted: "#FAFAFA"      # --ui-bg-muted
    bg-elevated: "#F4F4F4"   # --ui-bg-elevated
    bg-accented: "#E6E6E6"   # --ui-bg-accented
    bg-inverted: "#0B0B0B"   # --ui-bg-inverted
    border: "#E6E6E6"        # --ui-border
    border-muted: "#F4F4F4"  # --ui-border-muted
    border-accented: "#8C8C8C" # --ui-border-accented
    text-dimmed: "#6E6E6E"   # --ui-text-dimmed
    text-muted: "#5C5C5C"    # --ui-text-muted
    text-toned: "#404040"    # --ui-text-toned
    text: "#262626"          # --ui-text
    text-highlighted: "#0B0B0B" # --ui-text-highlighted
    text-inverted: "#FFFFFF" # --ui-text-inverted
    primary: "#15803D"       # --ui-primary
    secondary: "#404040"     # --ui-secondary (neutral grey: green stays the only accent)
    success: "#047857"       # --ui-success (its own green)
    info: "#2563EB"          # --ui-info
    warning: "#B45309"       # --ui-warning
    error: "#DC2626"         # --ui-error
  dark:
    bg: "#0B0B0B"
    bg-muted: "#111111"
    bg-elevated: "#161616"
    bg-accented: "#262626"
    bg-inverted: "#EDEDED"
    border: "#262626"
    border-muted: "#1D1D1D"
    border-accented: "#666666"
    text-dimmed: "#858585"
    text-muted: "#929292"
    text-toned: "#B0B0B0"
    text: "#D4D4D4"
    text-highlighted: "#EDEDED"
    text-inverted: "#0B0B0B"
    primary: "#5BE36B"
    secondary: "#D4D4D4"
    success: "#34D399"
    info: "#7C9CFF"
    warning: "#F5B544"
    error: "#FF6B5B"

typography:
  heading:
    fontFamily: Urbanist     # variable: font-family/heading
    use: "headings 24px and larger"
    weights: [400, 500, 600]
  body:
    fontFamily: Inter        # variable: font-family
    use: "all text below 24px, all UI"
    weights: [400, 500, 600]

shapes:
  radius-base: 6px           # --ui-radius
  radius-scale:              # VERIFY final names after the T7 rename
    xs: 4px
    sm: 6px
    md: 9px                  # calc(var(--ui-radius) * 1.5)
    lg: 12px                 # calc(var(--ui-radius) * 2)
    xl: 16px
    2xl: 24px
    full: 9999px

spacing:
  scale: tailwind            # 38 steps from 0.5 (2px) to 96 (384px); variable names are Tailwind steps, e.g. "1,5" = 6px
---

# Oblivion Design System

## Overview

Oblivion DS is the design system behind Oblivion, a tool for managing design systems. Its idea is in the tagline: **change it once, and every screen follows.** Every colour, font and radius is a token, every component reads those tokens, and Light and Dark are two modes of the same roles.

The look is quiet and precise: near-black surfaces, framed cards, one neon green for action. Green means "do this" or "this worked". Everything else is greyscale.

Principles:

1. **Tokens, not values.** If a value isn't a token, it isn't in the system.
2. **One accent.** Green is rare, so it means something.
3. **Both themes, always.** Nothing ships that only works in one mode.
4. **Readable first.** Every text colour passes WCAG AA (4.5:1) in both modes.
5. **Use what exists.** 110 components cover almost every need. Compose before you create.

## Colors

Use the **roles** (`--ui-*`), never the primitives behind them. Primitives (`neutral/*`, `green/*`, `red/*`, `amber/*`, `blue/*`) only feed roles and are hidden in Figma.

| Role | Use it for | Never |
| --- | --- | --- |
| `--ui-bg` | Page background | Cards on top of the page |
| `--ui-bg-muted` | Sidebars, quiet areas | Text |
| `--ui-bg-elevated` | Cards, popovers, menus | The page itself |
| `--ui-bg-accented` | Hover, selected rows, tracks | Large areas |
| `--ui-bg-inverted` | Tooltips, inverted chips | Body copy areas |
| `--ui-border` | Default dividers and card borders | Focus states |
| `--ui-border-accented` | Inputs and controls (meets 3:1) | Decorative dividers |
| `--ui-text-highlighted` | Headings, key numbers | Long paragraphs |
| `--ui-text` | Body copy | |
| `--ui-text-toned` / `-muted` | Secondary copy, labels | Primary actions |
| `--ui-text-dimmed` | Placeholders, hints | Anything a user must read to proceed |
| `--ui-text-inverted` | Text on primary or inverted fills | Text on `--ui-bg` |
| `--ui-primary` | The main action, links, focus rings, selected state | Body text on white, decoration |
| `--ui-secondary` | Secondary actions and badges (neutral grey) | Anything that needs to stand out |
| `--ui-success` | Success messages and badges (its own green, distinct from primary) | Primary actions |
| `--ui-warning` | Warnings, pending | Errors |
| `--ui-error` | Errors and destructive actions only | Emphasis |
| `--ui-info` | Neutral notices | Links |

Contrast (measured, vs `--ui-bg`):

| Pair | Light | Dark |
| --- | --- | --- |
| Body text | 15.1:1 | 13.3:1 |
| Muted text | 6.7:1 | 6.3:1 |
| Primary as text | 5.0:1 | 11.9:1 |
| Error as text | 4.8:1 | 7.0:1 |

## Typography

- **Urbanist** for headings at 24px and up. **Inter** for everything below 24px and all UI.
- Fonts come from the variables `font-family` and `font-family/heading`; text styles are bound to them. Swap the variable, not the style.
- Use the text styles in the file. Don't set sizes by hand.
- Headings use `--ui-text-highlighted`, body uses `--ui-text`.

## Layout

- Spacing follows Tailwind's 4px scale, like Nuxt UI. Prefer 4, 8, 12, 16, 24, 32.
- Use auto layout for every component and every screen section.
- Cards: `--ui-bg-elevated`, 1px `--ui-border`, radius `xl` or `2xl`, padding 16–24.

## Elevation & Depth

- Depth comes from surface steps (`bg` → `bg-muted` → `bg-elevated` → `bg-accented`), not from shadows.
- Shadows only for floating layers (popover, modal, toast). VERIFY effect tokens in the file.
- Glow (a soft green shadow) is reserved for brand moments, never for regular UI.

## Shapes

- One base: `--ui-radius` = 6px. Everything else is a multiple of it (see the YAML block).
- Buttons and inputs: `md`. Cards: `xl`–`2xl`. Pills and avatars: `full`.
- No corner value outside the scale.

## Components

165 components (110 topics) and 1,571 Lucide icons, from Nuxt UI v4. Names and props match the code library `@nuxt/ui`, so the Figma component **Button** is `<UButton>` in code.

| Group | Components |
| --- | --- |
| Elements | Button, ButtonGroup, Badge, Chip, Avatar, AvatarGroup, Kbd, Link, Separator, Skeleton, Icon, User |
| Feedback | Alert, Banner, Toast, Tooltip, Progress, Error |
| Forms | Input, Textarea, InputNumber, InputTags, InputMenu, PinInput, Select, SelectMenu, Checkbox, RadioGroup, Switch, Slider, ColorPicker, FileUpload, Form, FormField, AuthForm |
| Navigation | Breadcrumb, Tabs, Pagination, Stepper, NavigationMenu, DropdownMenu, ContextMenu, CommandPalette, Tree |
| Overlays | Modal, Slideover, Drawer, Popover |
| Layout | Container, Main, Header, Footer, FooterColumns, Page, PageBody, PageAside, PageColumns, PageGrid |
| Page blocks | PageHero, PageSection, PageCTA, PageCard, PageFeature, PageList, PageLinks, PageAnchors, PageHeader, PageLogos, PageMarquee, PageAccordion, BlogPost(s), ChangelogVersion(s), PricingPlan(s), PricingTable |
| Dashboard | DashboardSidebar, DashboardNavbar, DashboardPanel, DashboardGroup, DashboardToolbar, DashboardSearch, DashboardResizeHandle, DashboardSidebarCollapse, DashboardSidebarToggle |
| Content | ContentNavigation, ContentToc, ContentSurround, ContentSearch |
| Data | Accordion, Collapsible, Card, Carousel, Calendar, Table, Timeline |
| AI chat | ChatMessage(s), ChatPrompt, ChatPromptSubmit, ChatPalette |
| Colour mode, locale | ColorModeSwitch, ColorModeButton, ColorModeSelect, ColorModeAvatar, ColorModeImage, LocaleSelect |

### Button (the reference pattern)

- Figma: 7 component sets, one per colour (`Button / primary`, `/ secondary`, `/ success`, `/ info`, `/ warning`, `/ error`, `/ neutral`). VERIFY names after the C2 rename.
- Properties → code props:

| Figma property | Values | Code |
| --- | --- | --- |
| (component set) | primary … neutral | `color` |
| `variant` | solid, soft, outline, subtle, ghost, link | `variant` |
| `size` | xs, sm, md, lg, xl | `size` |
| `square` | true / false | `square` |
| `leading` | icon / avatar | `icon` or `avatar` |
| `state` | default, hover, focus, disabled | CSS states; `disabled` is a prop |

- Defaults: `color="primary"`, `variant="solid"`, `size="md"`.
- One `solid` primary per view. Secondary actions use `soft`, `outline` or `ghost`. Destructive actions use `color="error"`.

## Do's and Don'ts

Do:

- Use `--ui-*` roles for every colour.
- Pick an existing component and variant first.
- Check every screen in Light and Dark.
- Use Urbanist only at 24px and up.
- Pair status colours with an icon or word, never colour alone.

Don't:

- Don't use hex values or primitives (`green/500`, `neutral/800`) in components or screens.
- Don't put two solid primary buttons in one view.
- Don't use `--ui-error` for emphasis or `--ui-primary` for decoration.
- Don't use `--ui-text-dimmed` for anything a user must read.
- Don't detach components or invent new variants.
- Don't add icon packs; use Lucide.
- Don't set radius, font or size values by hand.

## Agent guardrails

Rules for AI agents designing or coding with Oblivion DS:

1. Read this file and `oblivion.tokens.json` before generating UI.
2. Use `--ui-*` roles only. Never a hex value, never a primitive.
3. Use an existing component before building a new one. Never invent a variant or a prop.
4. Prop names follow Nuxt UI (`color`, `variant`, `size`). Figma `state` is not a prop.
5. One solid primary button per view. `--ui-error` only for errors and destructive actions.
6. Text on a primary fill is `--ui-text-inverted`. All text passes 4.5:1 in both modes.
7. Urbanist for headings 24px and up; Inter for everything else.
8. Radius only from `--ui-radius` and its scale.
9. Every screen works in Light and Dark.
10. If a needed token or component doesn't exist, stop and ask. Don't guess.
