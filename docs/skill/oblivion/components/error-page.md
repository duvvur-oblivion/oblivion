---
component: Error page
figma_page: "❖ Error page"
component_sets: ["Error page"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Error page

A full-page error state (404, 500) with message and recovery action. **[P]**

> Figma description: *A pre-built error component with OblivionError support.* **[F]**

## When to use

- Route-level errors. **[P]**

From the usage notes already in Figma **[F]**:
- See error state feedback
- Understand page not found situations
- View system error messages
- Get redirected from broken links

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Status code` | text | text | 404 |
| `Status message` | text | text | Page not found |
| `Error message` | text | text | The page you are looking for does not exist. |

## Anatomy (default variant)

- **Container** (component, 364x176): vertical auto layout
  - **Content** (frame): vertical auto layout
    - **Status code + Status message** (frame): vertical auto layout
      - **404** (text): props: text:Status code; style Oblivion/Body/Large
      - **Page not found** (text): props: text:Status message; style Oblivion/Heading/Large
    - **The page you are looking for does not exist.** (text): props: text:Error message; style Oblivion/Body/Large
  - **Button / Primary** (instance): horizontal auto layout; → Button / Primary / Appearance=Filled, Size=Large, State=Default, Slot=Icon, Square=False

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Button / Primary: fill |
| `color/accent/text` | oblivion | 404: text colour |
| `color/text/primary` | oblivion | Page not found: text colour |
| `color/text/tertiary` | oblivion | The page you are looking for does not exist.: text colour |
| `radius/control` | oblivion | Button / Primary: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/large` | oblivion | Content: gap |
| `space/gap/small` | oblivion | Status code + Status message: gap; Button / Primary: gap |
| `space/inset/medium` | oblivion | Button / Primary: padding left; Button / Primary: padding right |
| `space/inset/small` | oblivion | Button / Primary: padding top; Button / Primary: padding bottom |
| `typography/body/large/font-family` | oblivion | 404: font family; The page you are looking for does not exist.: font family |
| `typography/body/large/font-size` | oblivion | 404: font size; The page you are looking for does not exist.: font size |
| `typography/body/large/font-weight` | oblivion | 404: font weight; The page you are looking for does not exist.: font weight |
| `typography/body/large/line-height` | oblivion | 404: line height; The page you are looking for does not exist.: line height |
| `typography/heading/large/font-family` | oblivion | Page not found: font family |
| `typography/heading/large/font-size` | oblivion | Page not found: font size |
| `typography/heading/large/font-weight` | oblivion | Page not found: font weight |
| `typography/heading/large/line-height` | oblivion | Page not found: line height |

Text styles: `Oblivion/Body/Large`, `Oblivion/Heading/Large` **[F]**

Built from: Button (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Error page](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=3620-1054)
- Code: `import {ErrorPage} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
