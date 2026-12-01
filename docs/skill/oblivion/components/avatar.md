---
component: Avatar
figma_page: "❖ Avatar"
component_sets: ["Avatar", "Portrait 01", "Portrait 02", "Portrait 03", "Portrait 04", "Portrait 05", "Portrait 06", "Portrait 07", "Portrait 08", "Portrait 09", "Portrait 10", "Portrait 11", "Portrait 12", "Portrait 13", "Portrait 14", "Portrait 15", "Portrait 16"]
variants_total: 151
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Avatar

A person shown as a portrait, initials or icon, with optional status. The 16 Portrait components are the faces used inside it. **[P]**

> Figma description: *Avatar: a person as a vector portrait (Photo), Initials or an Icon. Sizes 3x small (16) to 3x large (48). Status puts a presence dot in a corner. Change the face with the Portrait property (16 original Oblivion portraits), the letters with Initials. Code: <Avatar size="medium" appearance="photo" status="bottom-right" />* **[F]**

## When to use

- Representing a person or account next to their name or content. **[P]**

From the usage notes already in Figma **[F]**:
- Identify users or entities in a visual and recognizable way
- Display profile representations in compact spaces
- Add a personal touch to user-generated content
- Create visual hierarchies in user lists or comments
- Indicate presence or status in colla

## When not to use

- Logos or product images (use an image). **[P]**
- Placing a Portrait component directly: always place Avatar and choose the face through its Portrait property. **[P]**

## Component rules

- Avatar sizes follow the surrounding control size; Button and Identity pick them automatically. **[P]**
- Portrait components contain raw illustration colours on purpose; they are artwork, not tokens. **[P]**

## Avatar


### Properties

135 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Icon` | instance swap | component swap | gallery / Style=Linear |
| `Portrait` | instance swap | component swap | Portrait 01 |
| `Initials` | text | text | BC |
| `Size` | variant | 3x small, 2x small, Extra small, Small, Medium, Large, Extra large, 2x large, 3x large | 3x small |
| `Appearance` | variant | Icon, Photo, Initials | Photo |
| `Status` | variant | None, Top right, Top left, Bottom left, Bottom right | None |

### Anatomy (default variant)

- **Container** (component, 16x16): vertical auto layout
  - **Photo** (frame)
    - **Portrait** (instance): → Portrait 01; props: swap:Portrait

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| 3x small | 16 | 0 0 0 0 | — | 0 | radius/pill | — |
| 2x small | 20 | — | — | — | radius/pill | — |
| Extra small | 24 | — | — | — | radius/pill | — |
| Small | 28 | — | — | — | radius/pill | — |
| Medium | 32 | — | — | — | radius/pill | — |
| Large | 36 | — | — | — | radius/pill | — |
| Extra large | 40 | — | — | — | radius/pill | — |
| 2x large | 44 | — | — | — | radius/pill | — |
| 3x large | 48 | — | — | — | radius/pill | — |

### Look by Appearance × Status

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Appearance | Status | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Photo | None | — | — | — | — | 1 |
| Icon | None | `color/surface/raised` | — | — | — | 1 |
| Icon | Top right | `color/surface/raised` | — | — | — | 1 |
| Icon | Top left | `color/surface/raised` | — | — | — | 1 |
| Icon | Bottom left | `color/surface/raised` | — | — | — | 1 |
| Icon | Bottom right | `color/surface/raised` | — | — | — | 1 |
| Initials | None | `color/surface/raised` | — | `color/text/tertiary` | — | 1 |
| Initials | Top right | `color/surface/raised` | — | `color/text/tertiary` | — | 1 |
| Initials | Top left | `color/surface/raised` | — | `color/text/tertiary` | — | 1 |
| Initials | Bottom left | `color/surface/raised` | — | `color/text/tertiary` | — | 1 |
| Initials | Bottom right | `color/surface/raised` | — | `color/text/tertiary` | — | 1 |
| Photo | Top right | — | — | — | — | 1 |
| Photo | Top left | — | — | — | — | 1 |
| Photo | Bottom left | — | — | — | — | 1 |
| Photo | Bottom right | — | — | — | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Status dot: fill |
| `color/surface/canvas` | oblivion | Status dot: border |
| `color/surface/raised` | oblivion | container: fill |
| `color/text/tertiary` | oblivion | BC: text colour |
| `radius/pill` | oblivion | container: corner radius; Status dot: corner radius; Photo: corner radius |
| `typography/body/large/font-family` | oblivion | BC: font family |
| `typography/body/large/font-size` | oblivion | BC: font size |
| `typography/body/large/font-weight` | oblivion | BC: font weight |
| `typography/body/large/line-height` | oblivion | BC: line height |
| `typography/heading/medium/font-family` | oblivion | BC: font family |
| `typography/heading/medium/font-size` | oblivion | BC: font size |
| `typography/heading/medium/font-weight` | oblivion | BC: font weight |
| `typography/heading/medium/line-height` | oblivion | BC: line height |
| `typography/heading/small/font-family` | oblivion | BC: font family |
| `typography/heading/small/font-size` | oblivion | BC: font size |
| `typography/heading/small/font-weight` | oblivion | BC: font weight |
| `typography/heading/small/line-height` | oblivion | BC: line height |
| `typography/label/large/font-family` | oblivion | BC: font family |
| `typography/label/large/font-size` | oblivion | BC: font size |
| `typography/label/large/font-weight` | oblivion | BC: font weight |
| `typography/label/large/line-height` | oblivion | BC: line height |
| `typography/label/medium/font-family` | oblivion | BC: font family |
| `typography/label/medium/font-size` | oblivion | BC: font size |
| `typography/label/medium/font-weight` | oblivion | BC: font weight |
| `typography/label/medium/line-height` | oblivion | BC: line height |

Text styles: `Oblivion/Label/Medium`, `Oblivion/Label/Large`, `Oblivion/Body/Large`, `Oblivion/Heading/Small`, `Oblivion/Heading/Medium` **[F]**

Built from: Status dot (108×), Portrait 01 (45×), gallery (45×) **[F]**

### Known issues

- 5 values without a token, e.g. BC: text without a style (Inter Medium 8) (5×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Outline (86), Button / Danger (82), Subtle (68), Button / Info (68), Button / Warning (64), Soft (62), Ghost (55), Tab (53), Button / Secondary (50), Button / Success (46), None (40), Button / Neutral (32) (sampled) **[F]**

## Portrait 01

> *Oblivion portrait 01: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #ddb797 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #4d6577 (1×); Vector: raw fill #cfab8d (1×); Vector: raw fill #f1c7a5 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Info (25), Button / Danger (25), Button / Success (24), Button / Primary (22), Button / Neutral (22), Button / Secondary (21), Button / Warning (19), Avatar (16), Text field / Outlined (10), Tabs (9), Tab (8), Text field / Plain (5) **[F]**

## Portrait 02

> *Oblivion portrait 02: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 8 values without a token, e.g. Vector: raw fill #8a5a35 (2×); Vector: raw fill #533222 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #3f6e5b (1×); Vector: raw fill #4e2f20 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Danger (30), Button / Success (30), Button / Info (29), Button / Warning (28), Button / Neutral (27), Button / Primary (26), Button / Secondary (24), Tabs (17), Text field / Ghost (8), Text field / Soft (6), Alert (6), Text field / Outlined (6) **[F]**

## Portrait 03

> *Oblivion portrait 03: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 8 values without a token, e.g. Vector: raw fill #c9a06a (2×); Vector: raw fill #70442e (2×); Vector: gradient_linear fill (1×); Vector: raw fill #2e4a7a (1×); Vector: raw fill #683f2b (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Secondary (26), Button / Warning (25), Button / Info (24), Button / Danger (23), Button / Primary (23), Button / Neutral (22), Button / Success (19), Tabs (15), Text field / Subtle (13), Text field / Soft (10), Text field / Outlined (9), Text field / Ghost (7) **[F]**

## Portrait 04

> *Oblivion portrait 04: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - … 3 more layers

### Tokens used

No variables bound.

### Known issues

- 17 values without a token, e.g. Vector: raw fill #1a1a1a (11×); Vector: raw fill #936044 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #b5543c (1×); Vector: raw fill #895a3f (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Primary (21), Button / Danger (15), Button / Success (15), Table (14), Button / Secondary (13), Blog posts (13), Button / Warning (12), Button / Neutral (11), Button / Info (11), Blog post (9), Text field / Outlined (5), Text field / Soft (4) **[F]**

## Portrait 05

> *Oblivion portrait 05: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #b67d5b (2×); Vector: gradient_linear fill (1×); Vector: raw fill #6b5ca5 (1×); Vector: raw fill #aa7455 (1×); Vector: raw fill #c68863 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Blog post (23), Button / Primary (18), Button / Warning (18), Button / Danger (17), Button / Success (17), Blog posts (17), Button / Info (16), Button / Neutral (13), Button / Secondary (12), Tabs (9), Changelog versions (9), Text field / Soft (8) **[F]**

## Portrait 06

> *Oblivion portrait 06: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #ce9e7d (2×); Vector: gradient_linear fill (1×); Vector: raw fill #8c3b52 (1×); Vector: raw fill #c09374 (1×); Vector: raw fill #e0ac88 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Primary (30), Button / Info (30), Button / Danger (26), Button / Success (26), Button / Secondary (25), Button / Warning (24), Button / Neutral (24), Alert (11), Text field / Ghost (8), Avatar group (8), Tab (6), Identity (6) **[F]**

## Portrait 07

> *Oblivion portrait 07: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 8 values without a token, e.g. Vector: raw fill #4a3426 (2×); Vector: raw fill #ddb797 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #2f2f2f (1×); Vector: raw fill #cfab8d (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Secondary (30), Button / Primary (29), Button / Neutral (28), Button / Danger (27), Button / Warning (26), Button / Info (26), Button / Success (25), Tabs (15), Text field / Outlined (10), Text field / Subtle (9), Tab (8), Text field / Ghost (7) **[F]**

## Portrait 08

> *Oblivion portrait 08: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #533222 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #c08a2e (1×); Vector: raw fill #4e2f20 (1×); Vector: raw fill #5b3726 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Warning (31), Button / Primary (30), Button / Danger (28), Button / Info (28), Button / Success (28), Button / Neutral (28), Button / Secondary (27), Tab (9), Text field / Outlined (9), Text field / Subtle (7), Dropdown menu item (7), Avatar group (7) **[F]**

## Portrait 09

> *Oblivion portrait 09: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - … 3 more layers

### Tokens used

No variables bound.

### Known issues

- 17 values without a token, e.g. Vector: raw fill #c9a06a (11×); Vector: raw fill #70442e (2×); Vector: gradient_linear fill (1×); Vector: raw fill #4d6577 (1×); Vector: raw fill #683f2b (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Warning (31), Button / Secondary (28), Button / Primary (27), Button / Danger (26), Button / Neutral (25), Button / Success (25), Button / Info (21), Text field / Subtle (12), Tab (11), Tabs (10), Text field / Ghost (9), Text field / Outlined (8) **[F]**

## Portrait 10

> *Oblivion portrait 10: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 8 values without a token, e.g. Vector: raw fill #1a1a1a (2×); Vector: raw fill #936044 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #3f6e5b (1×); Vector: raw fill #895a3f (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Secondary (26), Button / Success (26), Button / Warning (26), Button / Neutral (25), Button / Info (23), Button / Primary (23), Button / Danger (22), Tab (12), Text field / Outlined (8), Text field / Ghost (8), Text field / Soft (8), Text field / Subtle (7) **[F]**

## Portrait 11

> *Oblivion portrait 11: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #b67d5b (2×); Vector: gradient_linear fill (1×); Vector: raw fill #2e4a7a (1×); Vector: raw fill #aa7455 (1×); Vector: raw fill #c68863 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Secondary (30), Button / Warning (27), Button / Success (27), Button / Neutral (26), Button / Danger (25), Button / Info (25), Button / Primary (24), Tabs (14), Text field / Outlined (11), Tab (9), Alert (8), Text field / Ghost (7) **[F]**

## Portrait 12

> *Oblivion portrait 12: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #ce9e7d (2×); Vector: gradient_linear fill (1×); Vector: raw fill #b5543c (1×); Vector: raw fill #c09374 (1×); Vector: raw fill #e0ac88 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Secondary (27), Button / Info (27), Button / Primary (26), Button / Success (26), Button / Danger (25), Button / Warning (24), Button / Neutral (23), Tabs (23), Tab (11), Text field / Soft (8), Text field / Plain (8), Alert (7) **[F]**

## Portrait 13

> *Oblivion portrait 13: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 8 values without a token, e.g. Vector: raw fill #4a3426 (2×); Vector: raw fill #ddb797 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #6b5ca5 (1×); Vector: raw fill #cfab8d (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Success (28), Button / Danger (27), Button / Info (27), Button / Primary (26), Button / Secondary (26), Button / Neutral (26), Button / Warning (24), Tabs (12), Text field / Subtle (11), Tab (11), Text field / Soft (8), Text field / Outlined (8) **[F]**

## Portrait 14

> *Oblivion portrait 14: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #533222 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #8c3b52 (1×); Vector: raw fill #4e2f20 (1×); Vector: raw fill #5b3726 (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Secondary (26), Button / Warning (26), Button / Primary (26), Button / Success (26), Button / Danger (25), Button / Neutral (25), Button / Info (25), Tabs (24), Tab (11), Text field / Ghost (9), Text field / Subtle (6), Text field / Outlined (6) **[F]**

## Portrait 15

> *Oblivion portrait 15: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - … 3 more layers

### Tokens used

No variables bound.

### Known issues

- 17 values without a token, e.g. Vector: raw fill #c9a06a (11×); Vector: raw fill #70442e (2×); Vector: gradient_linear fill (1×); Vector: raw fill #2f2f2f (1×); Vector: raw fill #683f2b (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Danger (28), Button / Neutral (26), Button / Primary (25), Button / Warning (24), Button / Success (24), Button / Secondary (22), Button / Info (22), Tabs (17), Text field / Subtle (12), Text field / Soft (9), Tab (9), Alert (7) **[F]**

## Portrait 16

> *Oblivion portrait 16: original vector illustration, free to use with Oblivion. Used by Avatar → Portrait.*

### Properties

1 variant(s). **[F]**

No properties.

### Anatomy (default variant)

- **Container** (component, 64x64)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)
  - **Vector** (vector)

### Tokens used

No variables bound.

### Known issues

- 7 values without a token, e.g. Vector: raw fill #936044 (2×); Vector: gradient_linear fill (1×); Vector: raw fill #c08a2e (1×); Vector: raw fill #895a3f (1×); Vector: raw fill #a0694a (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Button / Info (28), Button / Success (28), Button / Primary (27), Button / Danger (26), Button / Neutral (25), Tabs (22), Button / Secondary (22), Button / Warning (22), Text field / Soft (10), Text field / Subtle (9), Toast (9), Text field / Ghost (7) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Avatar](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1701-56179)
- Code: `import {Avatar} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/display.tsx))
