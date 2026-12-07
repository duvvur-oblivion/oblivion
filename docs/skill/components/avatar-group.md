---
component: Avatar group
figma_page: "❖ Avatar group"
component_sets: ["Avatar group"]
variants_total: 9
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Avatar group

Overlapping avatars of one size to show several people compactly. **[P]**

> Figma description: *Avatar group: overlapping avatars of one size. Change a face by selecting that avatar and picking a Portrait. Code: <AvatarGroup size="medium" max={4} />* **[F]**

## When to use

- Showing participants, assignees or members when names are secondary. **[P]**

From the usage notes already in Figma **[F]**:
- View multiple team members or participants at a glance
- Display participant lists with space constraints

## When not to use

- When each person must be identified by name (use a list of Identity). **[P]**
## Properties

9 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | 3x small, 2x small, Extra small, Small, Medium, Large, Extra large, 2x large, 3x large | 3x small |

## Anatomy (default variant)

- **Container** (component, 40x16): horizontal auto layout
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): vertical auto layout; → Avatar / Size=3x small, Appearance=Photo, Status=None; hidden by default
  - **Avatar** (instance): horizontal auto layout; → Avatar / Size=3x small, Appearance=Initials, Status=None

## Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| 3x small | 16 | 0 0 0 0 | — | -4 | — | — |
| 2x small | 20 | 0 0 0 0 | — | -4 | — | — |
| Extra small | 24 | 0 0 0 0 | — | -6 | — | — |
| Small | 28 | 0 0 0 0 | — | -6 | — | — |
| Medium | 32 | 0 0 0 0 | — | -6 | — | — |
| Large | 36 | 0 0 0 0 | — | -7 | — | — |
| Extra large | 40 | 0 0 0 0 | — | -8 | — | — |
| 2x large | 44 | 0 0 0 0 | — | -8 | — | — |
| 3x large | 48 | 0 0 0 0 | — | -8 | — | — |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/surface/canvas` | oblivion | Avatar: border |
| `color/surface/raised` | oblivion | Avatar: fill |
| `radius/pill` | oblivion | Avatar: corner radius |

Built from: Avatar (27×) **[F]**

## Known issues

- 9 values without a token, e.g. Avatar: image fill (9×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Blog posts (24), Blog post (20) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Avatar group](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1701-57125)
- Code: `import {AvatarGroup} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
