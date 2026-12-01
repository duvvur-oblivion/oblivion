---
component: Identity
figma_page: "❖ Identity"
component_sets: ["Identity"]
variants_total: 36
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Identity

An avatar with a name and optional description (role, email). **[P]**

> Figma description: *Identity: an avatar with a name and an optional description (role, email). Horizontal or vertical. Code: <Identity name="Alex Morgan" description="Product designer" size="medium" />* **[F]**

## When to use

- Showing who a person is in lists, comments, assignee fields. **[P]**

From the usage notes already in Figma **[F]**:
- Display profile information
- Show user identity and status
- Present team member details
- Indicate online presence
- Represent user accounts

## When not to use

- Avatar alone when the name matters. **[P]**
## Properties

36 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Name` | text | text | John Doe |
| `Description` | text | text | Software Engineer |
| `Show description` | boolean | true / false | True |
| `Size` | variant | 3x small, 2x small, Extra small, Small, Medium, Large, Extra large, 2x large, 3x large | 3x small |
| `Orientation` | variant | Horizontal, Vertical | Horizontal |
| `Show status` | variant | False, True | False |

## Anatomy (default variant)

- **Container** (component, 184x16): horizontal auto layout
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None
  - **Name + description** (frame): horizontal auto layout
    - **John Doe** (text): props: text:Name; style Oblivion/Label/Medium
    - **Software Engineer** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Small

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| 3x small | 16 | 0 0 0 0 | — | space/gap/extra-small | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| 2x small | 20 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Extra small | 24 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Small | 32 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Medium`, `Oblivion/Body/Small` |
| Medium | 36 | 0 0 0 0 | — | space/gap/small | — | `Oblivion/Label/Large`, `Oblivion/Body/Small` |
| Large | 40 | 0 0 0 0 | — | space/gap/medium | — | `Oblivion/Label/Large`, `Oblivion/Body/Medium` |
| Extra large | 44 | 0 0 0 0 | — | space/gap/medium | — | `Oblivion/Body/Large`, `Oblivion/Body/Medium` |
| 2x large | 48 | 0 0 0 0 | — | space/gap/medium | — | `Oblivion/Body/Large` |
| 3x large | 48 | 0 0 0 0 | — | space/gap/medium | — | `Oblivion/Body/Large` |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/text/primary` | oblivion | John Doe: text colour |
| `color/text/tertiary` | oblivion | Software Engineer: text colour |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Name + description: gap |
| `space/gap/medium` | oblivion | container: gap |
| `space/gap/small` | oblivion | container: gap; Name + description: gap |
| `typography/body/large/font-family` | oblivion | John Doe: font family; Software Engineer: font family |
| `typography/body/large/font-size` | oblivion | John Doe: font size; Software Engineer: font size |
| `typography/body/large/font-weight` | oblivion | John Doe: font weight; Software Engineer: font weight |
| `typography/body/large/line-height` | oblivion | John Doe: line height; Software Engineer: line height |
| `typography/body/medium/font-family` | oblivion | Software Engineer: font family |
| `typography/body/medium/font-size` | oblivion | Software Engineer: font size |
| `typography/body/medium/font-weight` | oblivion | Software Engineer: font weight |
| `typography/body/medium/line-height` | oblivion | Software Engineer: line height |
| `typography/body/small/font-family` | oblivion | Software Engineer: font family |
| `typography/body/small/font-size` | oblivion | Software Engineer: font size |
| `typography/body/small/font-weight` | oblivion | Software Engineer: font weight |
| `typography/body/small/line-height` | oblivion | Software Engineer: line height |
| `typography/label/large/font-family` | oblivion | John Doe: font family |
| `typography/label/large/font-size` | oblivion | John Doe: font size |
| `typography/label/large/font-weight` | oblivion | John Doe: font weight |
| `typography/label/large/line-height` | oblivion | John Doe: line height |
| `typography/label/medium/font-family` | oblivion | John Doe: font family |
| `typography/label/medium/font-size` | oblivion | John Doe: font size |
| `typography/label/medium/font-weight` | oblivion | John Doe: font weight |
| `typography/label/medium/line-height` | oblivion | John Doe: line height |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Body/Small`, `Oblivion/Label/Large`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: Avatar (36×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used

Inside: Blog post (20), Changelog versions (14), Changelog version (6), Table body item (1) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Identity](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3570-10005)
- Code: `import {Identity} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
