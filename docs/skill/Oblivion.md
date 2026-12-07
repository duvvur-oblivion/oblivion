---
title: Oblivion Design System
version: 1.3 (6 Dec 2026, launch version: matches the Figma file after the final cleanup; only Oblivion collections and styles remain)
source: read-only exports of the Figma file "Oblivion Design System V1" (plugins v23, v24, v29, v30). Facts are tagged [F]; proposals [P].
files: Oblivion.md (this file) · OblivionTokens.md · components/<name>.md + components/<name>.json · index.json
---

# Oblivion Design System

> Read this file completely before designing anything. Then open `OblivionTokens.md` for token details and only the component files you need (`components/<name>.md`). If anything here conflicts with an explicit instruction from the human you are working with, follow the human and say so.

## 1. What Oblivion is

**Oblivion** is a desktop app (Mac and Windows) that runs design systems: you register a Figma library, preview components live, change tokens, themes, variants and sizes by AI or by hand, approve, and push the result back to Figma. Its rule is *nothing changes without preview and approval; every change is versioned and undoable; the AI never publishes on its own.* Its tagline is **"Change it once. Forget it."**

**ODS, the Oblivion Design System**, is the design system the app itself is built with, and the system this skill describes. It is an independent system with its own tokens, its own component names, Iconsax icons, vector portrait avatars and Oblivion text styles.

### The character of Oblivion

- **Dark first.** Pages are set to the Dark theme; the canvas is near-black (`color/surface/canvas`, Dark = neutral 15). Every token also has a checked Light value.
- **One accent, three brand themes.** The accent (`color/accent/default`) is "the one accent": main actions and selected states only. It comes from the **Brand** collection, which has three modes: **Green** (default, *Oblivion green*: #15803D Light, #5BE36B Dark), **Blue** (#346AB9 / #68A5FF) and **Purple** (#7855AD / #B688FF). All three sit at the same lightness steps and pass WCAG AAA as accent text on the Dark canvas (Green 11.9:1, Blue 8.2:1, Purple 7.7:1). Only one brand is active on a screen. Secondary colours are neutral grey on purpose so that the accent stays the only accent. The accent is a signal, not decoration.
- **Quiet surfaces, clear hierarchy.** Interfaces are made of layered neutral surfaces (canvas → sunken / raised → overlay) with thin borders, and text in three strengths (primary, secondary, tertiary). Emphasis comes from hierarchy and spacing, not from colour.
- **Typography.** Urbanist (SemiBold) for display and large headings (24 px and up); Inter for headings small, body, labels and captions; 12 role styles, nothing else.
- **Icons.** Iconsax: one set, six styles (Linear default, Outline, Bold for selected, Bulk, Broken, Twotone). One-colour icons are a single shape named "Icon" coloured by `color/icon/primary`; components colour them with their own label token.
- **Shape.** Radius in multiples of 4: controls 8, containers 12, cards and overlays 16, pills fully round.
- **Accessible by default.** Text and accent pairs are checked to WCAG AA in both themes (e.g. Dark accent text 11.9:1). Feedback text tokens are AA on neutral and subtle backgrounds.
- **Visual signature of the Oblivion app** (for app screens and brand surfaces): black dot-grid canvas, dark framed cards with corner brackets, neon-green connector lines, Urbanist headings.

### Who uses this file

Designers and AI agents creating or reviewing screens with ODS, in Figma or in code. The goal: anyone can build a consistent Oblivion interface **without inventing styles or making design decisions the system has already made**.

## 2. How the system is organised

| Part | Where | Notes |
|---|---|---|
| Components | Figma pages named `❖ <Component>`; 89 documented components, ~12,000 variants | One file per component in `components/`. Button is the most detailed reference (`components/button.md`). [F] |
| Tokens | 5 Oblivion variable collections, 336 tokens | Primitives → **Brand (Green/Blue/Purple)** → Theme (Light/Dark) → Scale (Default/Compact/Comfortable) → Layout (Compact/Medium/Expanded). See `OblivionTokens.md`. [F] |
| Code | `@oblivion/tokens` (CSS variables + JSON) and `@oblivion/react` (90 components) in the repo `packages/` | Same names as Figma. Each component file lists its React import and links to its Figma set and source (section *Figma and code*). [F] |
| Text styles | 12 `Oblivion/*` styles | Display L/M, Heading L/M/S, Body L/M/S, Label L/M, Caption M, Code M. [F] |
| Effect styles | `Oblivion/Elevation/Raised`, `/Floating`, `/Overlay` | Shadow colour from `color/shadow`. [F] |
| Icons | `❖ Icons` page | 999 Iconsax icons × 6 styles, grouped by category. [F] |
| Effect styles | `Oblivion/Elevation/Raised`, `/Floating`, `/Overlay` and 7 `Oblivion/Focus/*` focus rings | Elevation for surfaces, Focus only on Focused states. [F] |

**Property vocabulary** used across components (learn it once): `Intent` (Accent/Primary, Neutral, Secondary, Success, Info, Warning, Danger) = what the colour means · `Appearance` (Filled, Outlined, Subtle, Soft, Ghost, Link, Plain) = how much visual weight · `Size` (Extra small → Extra large) = scale · `State` (Default, Hover, Focused, Disabled, …) = interaction · `Show …` booleans = optional parts · instance-swap properties = icons, avatars, slots. [F]

Some components are split into several sets by appearance or intent (`Button / Primary`, `Text field / Outlined`, `Select / Ghost`, `Tag field / Soft`). Choose the set first, then the properties. [F]

## 3. How to work (every task)

1. **Understand the need** in plain words: what the user must see, decide or do on this screen.
2. **Pick components** with the map in section 4. Open each chosen component's file and read *When to use*, *When not to use*, *Component rules* and *Known issues*.
3. **Pick variants by meaning**: Intent (what it means) → Appearance (how important) → Size (density of the surroundings) → optional parts → State (Default or Disabled only in real screens).
4. **Compose the screen** with the layout rules in section 5 and the screen-building tokens in `OblivionTokens.md`.
5. **Self-check** with the checklist in section 7 before handing over.
6. **If something is missing** (component, variant, property or token), follow section 8. Never invent.

## 4. Component map: what to use for what

| Need | Use | Not |
|---|---|---|
| Start an action | **Button** (`button.md`) | Link (navigation in text only) |
| Several attached actions or a compact toggle set | **Button group** | separate Buttons glued together |
| Navigate inside text | **Link** | Button |
| Main app navigation | **Sidebar** (+ **Top bar**) | Tabs |
| Section / site navigation | **Navigation menu**, **Breadcrumb** (depth > 2) | Sidebar for 3 links |
| Peer views of one object | **Tabs** | Stepper, Navigation menu |
| Multi-step process | **Stepper** | Tabs, Progress bar |
| Page title + page actions | **Page header** | custom text frames |
| Page-level filters / view controls | **Toolbar** | Top bar |
| Short text input | **Text field** (Outlined by default) | Text area |
| Long text | **Text area** | Text field |
| Number with steppers | **Number field** | Slider (exact values) |
| Approximate value / range | **Slider** | Number field |
| One option, 2–6 visible | **Radio group** | Select |
| One option, many | **Select**; searchable → **Combobox** | Radio group |
| Several free values | **Tag field** | Text field |
| Instant on/off setting | **Switch** | Checkbox |
| Option applied on save / multi-select | **Checkbox** | Switch |
| Date / range | **Calendar** (in a Popover) | — |
| One-time code | **Code field** | Text field |
| Label + help + error around any input | **Form field** | hand-made labels |
| Blocking decision / confirmation | **Dialog** | Popover, Toast |
| Item details while keeping the list | **Side sheet** (desktop), **Bottom sheet** (mobile sizes) | Dialog for long content |
| Small floating content or controls | **Popover** | Dialog |
| Hint on hover / name of an icon button | **Tooltip** | Popover for interactive content |
| Secondary actions behind a trigger | **Dropdown menu** | Select |
| Search everything / commands | **Command palette**, **Search dialog** | — |
| In-page message about this view | **Alert** | Toast, Banner |
| Temporary confirmation after an action | **Toast** | Alert |
| App-wide announcement | **Banner** | Alert |
| Status label / category / count | **Badge**; presence dot or unread count → **Status dot** | Button |
| Task progress | **Progress bar**; content loading → **Skeleton** | Stepper |
| Grouped content of one object | **Card** | nested Cards |
| Structured data | **Table** (+ **Pagination**) | Card grid for many attributes |
| History / activity | **Timeline** | Table |
| Hierarchy | **Tree** | nested lists |
| Expand sections | **Accordion** (several), **Collapsible** (one) | Tabs |
| Separate groups | **Divider** or spacing | borders on every item |
| A person | **Avatar** (+ name → **Identity**; several → **Avatar group**) | Portrait components directly |
| Keyboard shortcut | **Keyboard key** | — |
| AI assistant / chat | **Assistant panel** = **Chat thread** of **Chat message** + **Chat composer** | Text area |
| Theme or language choice | **Theme switcher**, **Language select** | — |
| Colour value | **Color picker** | — |
| Marketing / docs pages | Hero section, Feature section, Page feature, Page card, Page grid, Page columns, Call-to-action section, Logo strip, Pricing plan(s), Pricing table, FAQ, Blog post(s), Changelog version(s), Header, Footer, Footer columns, Docs navigation, Docs search (button), Table of contents, Page anchors, Page aside, Page links, Previous and next links, Error page, Sign-in form | app components inside marketing pages without need |

Full catalogue with descriptions: section 10 and `index.json`.

## 5. Composition rules (all screens)

**Layout and spacing** [F tokens · P tiers]
- Page: margin `space/layout/page-margin`; between page sections `space/layout/section`; between columns `space/layout/gutter`. These grow with the Layout mode (Compact 16/32/16 → Medium 32/48/24 → Expanded 48/64/32).
- Inside containers: padding `space/inset/*`, spacing between children `space/gap/*`. Typical rhythm: 8 between tightly related items (a label and its field, buttons in a row), 16 between groups, 24 between blocks inside a card, `space/layout/section` between page sections. [P]
- Everything is auto layout. Use Hug for content, Fill container to stretch; no absolute positioning except overlays and badges on avatars/icons.
- Align to a shared left edge; one alignment per column. [P]

**Hierarchy** [P]
- One focal point per screen region: one Primary Filled Button, one heading level 1.
- Emphasis order for actions: Primary Filled › Neutral Filled › Neutral Outlined / Subtle › Soft › Ghost › Link.
- Text strength order: `color/text/primary` (headings) › `secondary` (body) › `tertiary` (meta). Do not use green for text emphasis except links.
- Colour = meaning. Feedback colours only for their states. Accent only for main actions and selection.

**Density** [P]
- Three density modes on the Scale collection (and `data-density` in code): **Default**, **Compact** (controls 24/32/40, rows 32) for data-heavy tools, **Comfortable** (controls 32/40/48, rows 48) for touch and reading. Pick one mode per screen; never mix modes inside one region.
- Dense areas (tables, toolbars, alerts, menus): Extra small / Small controls.
- Forms and dialogs: Medium controls. Hero / marketing CTAs: Extra large.
- Controls side by side always share one Size and one Appearance family.

**Surfaces** [T]
- Canvas → Raised (cards) → Overlay (menus, dialogs). Never put a Raised card inside another Raised card; use spacing or a Divider instead.
- Shadows only through `Oblivion/Elevation/*`.

**Charts** [F]
- Use only `color/chart/*`: `categorical/1–6` (+ `other`) for separate series, `sequential/1–5` for amounts, `diverging/*` for above/below a midpoint, `grid`, `axis`, `label` for the frame. Series 1 is always green, whatever the brand theme. Never colour a series with a feedback or accent token.

**Motion** [F]
- Durations: `motion/duration/quick` (hover, press) · `moderate` (menus, popovers) · `slow` (dialogs, sheets) · `deliberate` (400 ms, large panels) · `page` (600 ms, page transitions). Easings: `motion/easing/standard` (most movement) · `enter` · `exit` · `emphasized` (one hero moment per screen) · `linear` (progress only). No looping or pulsing animation. Reduced motion sets every duration to 0.

**Responsive** [F]
- Breakpoint tokens: `breakpoint/compact|medium|expanded|wide`; Layout mode switches page spacing. Components have no responsive variants except where a property says so (e.g. Table of contents → Breakpoint Desktop/Mobile). Mobile layouts use Bottom sheet instead of Side sheet / Dialog for large content.

## 6. Guardrails (binding for every agent)

1. **Use what exists.** Always place an instance of an existing component and variant. Never draw a component from frames, shapes or text, and never copy a component's look by hand.
2. **Never create, rename, change or delete** variables, styles, components, variants or properties. This includes "small" additions like a new colour or a new size.
3. **No raw values.** Every colour, spacing, radius, border width, shadow and text on frames *you* create comes from an Oblivion token or style (`OblivionTokens.md`). Never a hex code, a raw number or a font set by hand.
4. **Never override a component instance's** fill, stroke, effect, radius, padding, gap, text style, font or opacity. Allowed: its component properties, icon/avatar/slot swaps, text content, and its layout sizing (Hug / Fill container) in the parent.
5. **Never detach** an instance.
6. **Only Oblivion tokens and styles exist.** The old collections, `shadows/*` styles and `--ui-*` names were removed on 6 Dec 2026. If you meet one in an old file or screenshot, map it to the Oblivion token with the same role; never recreate it. Never copy values from components' *Known issues* sections.
7. **Choose by meaning, not looks**: Intent by what it means, Appearance by importance, Size by density.
8. **Respect each component file**: its *When not to use*, *Component rules* and *Known issues* override general preferences.
9. **Real screens use State = Default** (or Disabled). Hover / Focused / Pressed states only appear in spec frames that illustrate interaction.
10. **Placeholders must be replaced**: placeholder icons (`shapes`, `line-arrow-right`), placeholder text ("Button", "Label", lorem ipsum) and placeholder slots.
11. **If it does not exist, stop and flag it** (section 8). Never improvise a workaround that looks like a new component.
12. **Never hard-code a brand colour.** Use `color/accent/*`, `color/action/primary/*`, `color/border/focus`, `color/focus/ring` and `color/text/link`; they follow the active brand theme. Never bind `brand/*` or a palette colour directly, and never mix two brand themes on one screen.
13. **Charts use `color/chart/*` only; motion uses `motion/*` only.** No raw hex in a chart, no raw milliseconds or cubic-beziers in code.
14. **In code, use `@oblivion/react` components and `--ob-*` variables.** Never restyle a component with raw CSS values; theme, brand and density switch through `data-theme`, `data-brand` and `data-density` on `<html>`.
15. **Figma and this skill are the authority.** The Oblivion token descriptions in Figma win over anything else, including any older guide you may find elsewhere.
16. Rules marked **[P]** are approved conventions for now but may change; facts marked **[F]** describe the file as it is.

## 7. Self-check before handing over

- [ ] Every element is an Oblivion component instance or a frame using only Oblivion tokens and styles.
- [ ] No detached instances, no overrides of colours, spacing, radius, text styles or effects.
- [ ] Each component choice matches its file's *When to use* and avoids *When not to use*.
- [ ] One Primary Filled action per region; destructive actions use Danger; feedback colours match their message.
- [ ] Controls in a row share Size and Appearance family; gaps use `space/gap/*`, page spacing uses `space/layout/*`.
- [ ] Text uses the 12 `Oblivion/*` styles with `color/text/primary|secondary|tertiary` by role.
- [ ] No placeholder icons, labels or slots left.
- [ ] Icon-only buttons have a real Label value (accessible name); interactive targets are at least 24 × 24.
- [ ] Works in Dark (primary) and Light: nothing relies on a colour that exists in only one theme.
- [ ] Works in all three brand themes (Green, Blue, Purple): no hard-coded green anywhere.
- [ ] One density mode per screen; charts use `color/chart/*`; motion uses `motion/*` and nothing pulses or loops.
- [ ] Anything missing has been flagged, not invented.

## 8. When something is missing: the approval workflow

An agent may never add to the system on its own. When a need is not covered:

1. **Stop and identify** what is missing and why: "Need a date-range preset picker; Calendar has no preset list."
2. **Check the system again**: another component, a property, a composition of existing components (e.g. Popover + Calendar + Button group) may already solve it. If so, use that and explain the composition.
3. **If it is truly missing, research** 3–5 reference implementations in established design systems (e.g. Material 3, Apple HIG, Carbon, Atlassian, Radix) and summarise the common anatomy, states and accessibility needs.
4. **Draft a proposal that follows ODS architecture**: same property vocabulary (Intent, Appearance, Size, State, Show …), existing tokens only, anatomy, variants, a documentation file in the same format as `components/*.md`. If a token seems missing, list it separately as a *token request* with its purpose; do not create it.
5. **Hand it to a human for review.** Nothing is added to Figma, code or this skill until a human approves it. Mark everything in the proposal as "proposed".
6. In the current screen, use the closest existing solution and leave a visible note naming the gap.

## 9. State of the file and known issues

**Cleaned for launch on 6 Dec 2026** (cleanup and finish plugins; a version was saved before each run) [F]
- Old pages removed: Presets, Getting Started, README, Templates, Typography and the old icons page.
- 8,072 layers moved from old variables to Oblivion tokens (7,371 with the identical value, 701 to the nearest token).
- 5,402 old shadows moved to `Oblivion/Elevation/*` (sm and default → Raised, md and lg → Floating, xl and 2xl → Overlay); the 6 `shadows/*` styles were removed.
- The 7 focus rings were kept and renamed `Oblivion/Focus/Neutral|Primary|Secondary|Success|Info|Warning|Error`. Their colours are fixed values for now (no token); binding them to `color/focus/ring` and the feedback tokens is an open token request.
- All 14 old variable collections removed, including the stray `Oblivion · Primitives`. Only `Oblivion 1 · Primitives`, `1b · Brand`, `2 · Theme`, `3 · Scale` and `4 · Layout` remain.

**Added on 30 Nov – 1 Dec 2026** (plugins v29 and v30, each token group approved by a human) [F]
- **Brand collection** `Oblivion 1b · Brand` with modes Green, Blue, Purple (`brand/accent/{dark,light}/{base,hover,strong,subtle}`, `brand/font/{display,body}`). 13 Theme tokens now point to it: `color/accent/*`, `color/action/primary/fill/*`, `color/action/text/label/*`, `color/border/focus`, `color/focus/ring`, `color/text/link`.
- **Density**: Scale modes Compact and Comfortable, plus `size/row/medium`.
- **Motion**: `motion/duration/deliberate`, `motion/duration/page`, `motion/easing/*` (5).
- **Charts**: 20 `color/chart/*` tokens and primitives `palette/violet/55|72`, `palette/teal/60|79`.
- **Code**: `@oblivion/tokens` and `@oblivion/react` (all 90 components), a docs site, and a Figma ↔ code map (`figma-map.json`). Native Figma Code Connect needs an Organization or Enterprise plan, so the links live in this skill and the docs instead.

**Fixed on 27 Nov 2026** (plugins v25–v28) [F]
- Every component set carries a Figma description (Use for / Not for / spec file).
- 923 paddings, gaps, radii and fonts moved from external and old variables to the Oblivion token with the same value; the last 6 px and 10 px values were rounded to 8 px (`space/gap/small`, `space/inset/small`).
- Double transparency removed everywhere (Soft, Subtle, Outlined, Ghost-hover now show their token at its intended strength).
- Badge Extra small text now uses `Oblivion/Label/Medium` (Badge Extra small is 24 px tall).
- Button: Soft and Ghost have a 2 px focus border; sizes are 24 · 32 · 36 · 40 · 48 (Large and Extra large are no longer duplicates).
- The old "Tokens - Light/Dark" demo sections were removed from the documentation pages.

**Still open** — documented, needs a human decision; agents work around them and never "repair" them on instances.
- **No visible hover** in several Button combinations (most Filled, Soft and Subtle in colour intents): fixing it needs hover tokens that do not exist yet. Token request, not an agent task.
- **No Pressed / Loading state** in Button.
- **Deliberate exceptions without tokens:** Switch knob inset (2 px), Keyboard key symbols (SF Pro), Status dot numbers (too small for any text style), Portrait illustrations (artwork colours).
- **A few external variables** remain in Bottom sheet, Chat composer and Command palette (radii with no exact Oblivion value). Listed in those files.
- **80 Oblivion tokens are defined but not yet used by components** (`color/action/*`, `color/icon/*`, `size/*`, `motion/*`, …). Valid for screens and code; do not rewire components to them.

## 10. Component catalogue

| Component | File | Variants | What it is (Figma description) |
|---|---|---|---|
| Accordion | `components/accordion.md` | 1 | A stacked set of collapsible panels. |
| Alert | `components/alert.md` | 224 | A callout to draw user's attention. |
| Assistant panel | `components/assistant-panel.md` | 2 | Assistant panel (Oblivion). Properties: Show background (False, True). Uses Oblivion tokens only. Code: <AssistantPanel /> |
| Avatar | `components/avatar.md` | 151 | Avatar: a person as a vector portrait (Photo), Initials or an Icon. Sizes 3x small (16) to 3x large (48). Status puts a presence dot in a corner. Change the face with the Portrait property (16 original Oblivion portraits), the letters with Initials. Code: <Avatar size="medium" appearance="photo" status="bottom-right" /> |
| Avatar group | `components/avatar-group.md` | 9 | Avatar group: overlapping avatars of one size. Change a face by selecting that avatar and picking a Portrait. Code: <AvatarGroup size="medium" max={4} /> |
| Badge | `components/badge.md` | 280 | A short text to represent a status or a category. |
| Banner | `components/banner.md` | 28 | Display a banner at the top of your website to inform users about important information. |
| Blog post | `components/blog-post.md` | 40 | A customizable article to display in a blog. |
| Blog posts | `components/blog-posts.md` | 2 | Display a list of blog posts horizontally or vertically. |
| Bottom sheet | `components/bottom-sheet.md` | 8 | A drawer that smoothly slides in & out of the screen. |
| Breadcrumb | `components/breadcrumb.md` | 20 | A hierarchy of links to navigate through a website. |
| Foundations (building blocks) | `components/foundations.md` | 1733 | Parts other components are built from (items, cells, tabs). Do not place on their own. |
| Button | `components/button.md` | 3360 | A button element that can act as a link or trigger an action. 7 sets by intent (Primary, Neutral, Secondary, Danger, Success, Info, Warning). |
| Button group | `components/button-group.md` | 20 | Group multiple button-like elements together. |
| Calendar | `components/calendar.md` | 45 | A calendar component for selecting single dates, multiple dates or date ranges. |
| Call-to-action section | `components/call-to-action-section.md` | 40 | A call to action section to display in your pages. |
| Card | `components/card.md` | 1 | Display content in a card with a header, body and footer. |
| Carousel | `components/carousel.md` | 12 | A carousel with motion and swipe built using Embla. |
| Changelog version | `components/changelog-version.md` | 2 | A customizable article to display in a changelog. |
| Changelog versions | `components/changelog-versions.md` | 2 | Display a list of changelog versions in a timeline. |
| Chat composer | `components/chat-composer.md` | 4 | Chat composer (Oblivion). Properties: Appearance (Naked, Outlined, Soft, Subtle); Show header; Show footer; Show leading; Chat prompt submit; Text. Uses Oblivion tokens only. Code: <ChatComposer /> |
| Chat message | `components/chat-message.md` | 20 | Display a chat message with icon, avatar, and actions. |
| Chat thread | `components/chat-thread.md` | 1 | Chat thread (Oblivion). Uses Oblivion tokens only. Code: <ChatThread /> |
| Checkbox | `components/checkbox.md` | 60 | An input element to toggle between checked and unchecked states. |
| Code field | `components/code-field.md` | 425 | An input element to enter a pin. |
| Collapsible | `components/collapsible.md` | 5 | A collapsible element to toggle visibility of its content. |
| Color picker | `components/color-picker.md` | 10 | A component to select a color. |
| Combobox | `components/combobox.md` | 10 | An autocomplete input with real-time suggestions. |
| Command palette | `components/command-palette.md` | 3 | A command palette to search and execute commands with full-text search. |
| Dialog | `components/dialog.md` | 2 | A dialog window that can be used to display a message or request user input. |
| Divider | `components/divider.md` | 180 | Separates content horizontally or vertically. |
| Docs navigation | `components/docs-navigation.md` | 1 | An accordion-style navigation component for organizing page links. |
| Docs search | `components/docs-search.md` | 1 | Docs search (Oblivion). Uses Oblivion tokens only. Code: <DocsSearch /> |
| Docs search button | `components/docs-search-button.md` | 1 | A pre-styled Button to open the ContentSearch modal. |
| Dropdown menu | `components/dropdown-menu.md` | 100 | A menu to display actions when clicking on an element. |
| Error page | `components/error-page.md` | 1 | A pre-built error component with OblivionError support. |
| FAQ | `components/faq.md` | 1 | A pre-styled Accordion to display in your pages. |
| Feature section | `components/feature-section.md` | 6 | A responsive section for your pages. |
| Footer | `components/footer.md` | 2 | A responsive footer component. |
| Footer columns | `components/footer-columns.md` | 2 | A list of links as columns to display in your Footer. |
| Form field | `components/form-field.md` | 80 | A wrapper for form elements that provides validation and error handling. |
| Header | `components/header.md` | 10 | A responsive header component. |
| Hero section | `components/hero-section.md` | 4 | A responsive hero for your pages. |
| Identity | `components/identity.md` | 36 | Identity: an avatar with a name and an optional description (role, email). Horizontal or vertical. Code: <Identity name="Alex Morgan" description="Product designer" size="medium" /> |
| Keyboard key | `components/keyboard-key.md` | 135 | A kbd element to display a keyboard key. |
| Language select | `components/language-select.md` | 1 | Language select (Oblivion). Uses Oblivion tokens only. Code: <LanguageSelect /> |
| Link | `components/link.md` | 6 | A wrapper around with extra props. |
| Logo strip | `components/logo-strip.md` | 4 | A list of logos or images to display on your pages. |
| Navigation menu | `components/navigation-menu.md` | 4 | A list of links that can be displayed horizontally or vertically. |
| Number field | `components/number-field.md` | 690 | Input numerical values with a customizable range. |
| Page anchors | `components/page-anchors.md` | 1 | A list of anchors to be displayed in the page. |
| Page aside | `components/page-aside.md` | 1 | A sticky aside to display your page navigation. |
| Page card | `components/page-card.md` | 44 | A pre-styled card component that displays a title, description and optional link. |
| Page columns | `components/page-columns.md` | 2 | A responsive multi-column layout system for organizing content side-by-side. |
| Page feature | `components/page-feature.md` | 2 | A component to showcase key features of your application. |
| Page grid | `components/page-grid.md` | 4 | A responsive grid system for displaying content in a flexible layout. |
| Page header | `components/page-header.md` | 2 | A responsive page header with title, description and actions. |
| Page links | `components/page-links.md` | 1 | A list of links to be displayed in the page. |
| Pagination | `components/pagination.md` | 5 | A list of buttons or links to navigate through pages. |
| Panel | `components/panel.md` | 1 | A resizable panel to display in a dashboard. |
| Popover | `components/popover.md` | 40 | A non-modal dialog that floats around a trigger element. |
| Previous and next links | `components/previous-and-next-links.md` | 1 | Previous and next links (Oblivion). Uses Oblivion tokens only. Code: <PreviousAndNextLinks /> |
| Pricing plan | `components/pricing-plan.md` | 24 | A customizable pricing plan to display in a pricing page. |
| Pricing plans | `components/pricing-plans.md` | 3 | Display a list of pricing plans in a responsive grid layout. |
| Pricing table | `components/pricing-table.md` | 1 | Pricing table (Oblivion). Uses Oblivion tokens only. Code: <PricingTable /> |
| Progress bar | `components/progress-bar.md` | 490 | An indicator showing the progress of a task. |
| Radio group | `components/radio-group.md` | 150 | A set of radio buttons to select a single option from a list. |
| Search button | `components/search-button.md` | 1 | A pre-styled Button to open the ContentSearch modal. |
| Search dialog | `components/search-dialog.md` | 1 | Search dialog (Oblivion). Uses Oblivion tokens only. Code: <SearchDialog /> |
| Select | `components/select.md` | 840 | A select element to choose from a list of options. |
| Side sheet | `components/side-sheet.md` | 8 | A dialog that slides in from any side of the screen. |
| Sidebar | `components/sidebar.md` | 5 | A resizable and collapsible sidebar to display in a dashboard. |
| Sign-in form | `components/sign-in-form.md` | 1 | A customizable Form to create login, register or password reset forms. |
| Skeleton | `components/skeleton.md` | 2 | A placeholder to show while content is loading. |
| Slider | `components/slider.md` | 300 | An input to select a numeric value within a range. |
| Status dot | `components/status-dot.md` | 108 | An indicator of a numeric value or a state. |
| Stepper | `components/stepper.md` | 210 | A set of steps that are used to indicate progress through a multi-step process. |
| Switch | `components/switch.md` | 140 | A control that toggles between two states. |
| Table | `components/table.md` | 3 | A responsive table element to display data in rows and columns. |
| Table of contents | `components/table-of-contents.md` | 2 | Table of contents (Oblivion). Properties: Breakpoint (Desktop, Mobile); Title. Uses Oblivion tokens only. Code: <TableOfContents /> |
| Tabs | `components/tabs.md` | 40 | A set of tab panels that are displayed one at a time. |
| Tag field | `components/tag-field.md` | 500 | Tag field / Outlined (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content; Trailing content 2. Uses Oblivion tokens only. Code: <TagField /> |
| Text area | `components/text-area.md` | 270 | A textarea element to input multi-line text. |
| Text field | `components/text-field.md` | 2310 | An input element to enter text. |
| Theme switcher | `components/theme-switcher.md` | 3 | A Select to switch between system, dark & light mode. |
| Timeline | `components/timeline.md` | 40 | A component that displays a sequence of events with dates, titles, icons or avatars. |
| Toast | `components/toast.md` | 168 | A succinct message to provide information or feedback to the user. |
| Toolbar | `components/toolbar.md` | 1 | A toolbar to display under the navbar in a dashboard. |
| Tooltip | `components/tooltip.md` | 5 | A popup that reveals information when hovering over an element. |
| Top bar | `components/top-bar.md` | 1 | A responsive navbar to display in a dashboard. |
| Tree | `components/tree.md` | 15 | A tree view component to display and interact with hierarchical data structures. |

## 11. Files in this skill

| File | What it holds | Read when |
|---|---|---|
| `SKILL.md` | Entry point for skill-aware agents | automatically |
| `Oblivion.md` | This file: what Oblivion is, rules, workflow, catalogue | always first |
| `OblivionTokens.md` | Every token and style, values, descriptions, which components use them | choosing tokens for frames you create |
| `components/<name>.md` | One component: when to use / not, properties, anatomy, sizes, looks, tokens, issues, usage | before placing that component |
| `components/<name>.json` | The same data, machine-readable | tools and code generation |
| `index.json` | List of all component files, with Figma set links and React imports | finding a file |
| `figma-map.json` | Every Figma component set (node id, key, URL) mapped to its React component, import line and source | going from Figma to code or back |
