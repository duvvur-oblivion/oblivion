---
component: Timeline
figma_page: "❖ Timeline"
component_sets: ["Timeline"]
variants_total: 40
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Timeline

Events in order with dates and icons or avatars. **[P]**

> Figma description: *A component that displays a sequence of events with dates, titles, icons or avatars.* **[F]**

## When to use

- Activity history, audit logs, version history. **[P]**

From the usage notes already in Figma **[F]**:
- Track the progress of a project or a multi-step process.
- View a history of user activity or an audit log.
- Understand the key milestones of a company's hist

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

40 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Orientation` | variant | Vertical, Horizontal | Vertical |
| `Size` | variant | Medium, Small, Extra small, Large, Extra large | Extra small |
| `Intent` | variant | Accent, Secondary, Danger, Neutral | Accent |

## Anatomy (default variant)

- **Container** (component, 365x456): vertical auto layout
  - **Timeline item** (instance): horizontal auto layout; → Timeline item / Orientation=Vertical, Active=True, Size=Extra small
  - **Timeline item** (instance): horizontal auto layout; → Timeline item / Orientation=Vertical, Active=True, Size=Extra small
  - **Timeline item** (instance): horizontal auto layout; → Timeline item / Orientation=Vertical, Active=True, Size=Extra small
  - **Timeline item** (instance): horizontal auto layout; → Timeline item / Orientation=Vertical, Active=False, Size=Extra small

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 488 | 0 0 0 0 | — | space/gap/small | — | — |
| Small | 460 | 0 0 0 0 | — | space/gap/small | — | — |
| Extra small | 456 | 0 0 0 0 | — | space/gap/small | — | — |
| Large | 492 | 0 0 0 0 | — | space/gap/small | — | — |
| Extra large | 524 | 0 0 0 0 | — | space/gap/small | — | — |

## Look by Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Accent | — | — | — | — | 1 |
| Secondary | — | — | — | — | 1 |
| Danger | — | — | — | — | 1 |
| Neutral | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `space/gap/medium` | oblivion | Timeline item: gap |
| `space/gap/small` | oblivion | container: gap |

Built from: Timeline item (160×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Timeline](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4209-64664)
- Code: `import {Timeline} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
