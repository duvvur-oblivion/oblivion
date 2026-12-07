---
component: Link
figma_page: "❖  Link"
component_sets: ["Link"]
variants_total: 6
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Link

An inline text link. **[P]**

> Figma description: *A wrapper around with extra props.* **[F]**

## When to use

- Navigation inside running text. **[P]**

## When not to use

- Actions that change data (use Button). **[P]**
## Properties

6 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Label` | text | text | Label |
| `Intent` | variant | Neutral, Accent | Neutral |
| `State` | variant | Default, Disabled, Hover | Default |

## Anatomy (default variant)

- **Container** (component, 36x20): horizontal auto layout
  - **Label** (text): props: text:Label; style Oblivion/Body/Medium

## Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | — | — | `color/text/tertiary` | — | 1 |
| Accent | Default | — | — | `color/accent/text` | — | 1 |
| Neutral | Disabled | — | — | `color/text/tertiary` | — | 1 |
| Accent | Disabled | — | — | `color/accent/text` | — | 1 |
| Neutral | Hover | — | — | `color/text/secondary` | — | 1 |
| Accent | Hover | — | — | `color/accent/hover` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/hover` | oblivion | Label: text colour |
| `color/accent/text` | oblivion | Label: text colour |
| `color/text/secondary` | oblivion | Label: text colour |
| `color/text/tertiary` | oblivion | Label: text colour |
| `typography/body/medium/font-family` | oblivion | Label: font family |
| `typography/body/medium/font-size` | oblivion | Label: font size |
| `typography/body/medium/font-weight` | oblivion | Label: font weight |
| `typography/body/medium/line-height` | oblivion | Label: line height |

Text styles: `Oblivion/Body/Medium` **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Breadcrumb  (216), Breadcrumb /Dark/Span/Icon/False/True (3), Breadcrumb /Dark/Span/Icon/False/False (3), Breadcrumb /Dark/Span/Span/False/False (3), Breadcrumb /Dark/Span/Span/False/True (3) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Link](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1714-71399)
- Code: `import {Link} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/actions.tsx))
