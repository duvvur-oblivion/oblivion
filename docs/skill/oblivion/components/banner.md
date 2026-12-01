---
component: Banner
figma_page: "❖ Banner"
component_sets: ["Banner"]
variants_total: 28
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Banner

A full-width strip at the top of the app or page for an important, app-wide message. **[P]**

> Figma description: *Display a banner at the top of your website to inform users about important information.* **[F]**

## When to use

- Announcements, maintenance notices, trial or account warnings that apply everywhere. **[P]**

From the usage notes already in Figma **[F]**:
- See important announcements
- View promotional content
- Get informed about updates
- Read critical information

## When not to use

- Messages about one section or form (use Alert). **[P]**
- Short confirmations (use Toast). **[P]**

## Component rules

- At most one Banner visible at a time. **[P]**
## Properties

28 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Leading icon` | instance swap | component swap | information / Style=Linear |
| `Show leading icon` | boolean | true / false | True |
| `Show action1` | boolean | true / false | True |
| `Show close` | boolean | true / false | True |
| `Title` | text | text | Oblivion DS v3-alpha has been released! |
| `Show action2` | boolean | true / false | True |
| `Intent` | variant | Neutral, Accent, Secondary, Success, Info, Warning, Danger | Neutral |
| `Breakpoint` | variant | Desktop, Mobile | Desktop |
| `State` | variant | Default, Hover | Default |

## Anatomy (default variant)

- **Container** (component, 1440x48): wrap auto layout
  - **information** (instance): → information / Style=Linear; props: shown by:Show leading icon,swap:Leading icon
  - **Oblivion DS v3-alpha has been released!** (text): props: text:Title; style Oblivion/Label/Large
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Outlined, Size=Extra small, State=Default, Slot=Icon, Square=False; props: shown by:Show action1
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Filled, Size=Extra small, State=Default, Slot=Icon, Square=False; props: shown by:Show action2
  - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Ghost, Size=Medium, State=Default, Slot=Icon, Square=True; props: shown by:Show close

## Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Neutral | Hover | `color/surface/inverse` | — | `color/surface/canvas` | — | 1 |
| Accent | Default | `color/accent/default` | — | `color/surface/canvas` | — | 1 |
| Accent | Hover | `color/accent/hover` | — | `color/surface/canvas` | — | 1 |
| Secondary | Default | `color/text/secondary` | — | `color/surface/canvas` | — | 1 |
| Secondary | Hover | `color/text/secondary` | — | `color/surface/canvas` | — | 1 |
| Success | Default | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 1 |
| Success | Hover | `color/feedback/success/fill` | — | `color/surface/canvas` | — | 1 |
| Info | Default | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 1 |
| Info | Hover | `color/feedback/info/fill` | — | `color/surface/canvas` | — | 1 |
| Warning | Default | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 1 |
| Warning | Hover | `color/feedback/warning/fill` | — | `color/surface/canvas` | — | 1 |
| Danger | Default | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 1 |
| Danger | Hover | `color/feedback/danger/fill` | — | `color/surface/canvas` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: fill |
| `color/accent/hover` | oblivion | container: fill |
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/feedback/danger/fill` | oblivion | container: fill |
| `color/feedback/info/fill` | oblivion | container: fill |
| `color/feedback/success/fill` | oblivion | container: fill |
| `color/feedback/warning/fill` | oblivion | container: fill |
| `color/surface/canvas` | oblivion | Oblivion DS v3-alpha has been released!: text colour; Button / Neutral: fill |
| `color/surface/inverse` | oblivion | Button / Neutral: fill; container: fill |
| `color/text/secondary` | oblivion | container: fill |
| `dimension/112` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | Button / Neutral: corner radius |
| `space/gap/extra-small` | oblivion | Button / Neutral: gap |
| `space/gap/small` | oblivion | container: gap; Button / Neutral: gap |
| `space/inset/extra-small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom |
| `space/inset/large` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right; Button / Neutral: padding top; Button / Neutral: padding bottom |
| `typography/label/large/font-family` | oblivion | Oblivion DS v3-alpha has been released!: font family |
| `typography/label/large/font-size` | oblivion | Oblivion DS v3-alpha has been released!: font size |
| `typography/label/large/font-weight` | oblivion | Oblivion DS v3-alpha has been released!: font weight |
| `typography/label/large/line-height` | oblivion | Oblivion DS v3-alpha has been released!: line height |

Text styles: `Oblivion/Label/Large` **[F]**

Built from: Button (56×), information (28×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Banner](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3540-221570)
- Code: `import {Banner} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/feedback.tsx))
