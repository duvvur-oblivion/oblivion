---
component: Tag field
figma_page: "❖ Tag field"
component_sets: ["Tag field / Outlined", "Tag field / Soft", "Tag field / Subtle", "Tag field / Ghost", "Tag field / Plain"]
variants_total: 500
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Tag field

An input that holds several values as tags. **[P]**

> Figma description: *Tag field / Outlined (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content; Trailing content 2. Uses Oblivion tokens only. Code: <TagField />* **[F]**

## When to use

- Multiple free or suggested values (labels, recipients). **[P]**

## When not to use

- A single value (use Text field). **[P]**

## Tag field / Outlined


### Properties

100 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show leading content` | boolean | true / false | True |
| `Show trailing content` | boolean | true / false | True |
| `Trailing content 2` | instance swap | component swap | Avatar / Size=2x small, Appearance=Photo, Status=None |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `Leading content` | variant | Icon, False, Avatar | Icon |
| `Trailing content` | variant | Icon, False | Icon |
| `Highlight` | variant | False, True | False |
| `Intent` | variant | Default, Accent, Danger, Neutral | Default |

### Anatomy (default variant)

- **Container** (component, 320x32): wrap auto layout
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **trailing** (frame): horizontal auto layout; props: shown by:Show trailing content
    - **search-normal** (instance): → search-normal / Style=Linear
  - **leading** (frame): horizontal auto layout; props: shown by:Show leading content
    - **search-normal** (instance): → search-normal / Style=Linear

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 40 | 8 36 8 36 | dimension/36 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Large | 40 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra large | 44 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Small | 40 | 8 32 8 32 | space/inset/2x-large / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra small | 32 | 4 28 4 28 | dimension/28 / space/inset/extra-small | space/gap/extra-small | radius/control | `Oblivion/Body/Small` |

### Look by Highlight × Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Highlight | Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| False | Default | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| True | Accent | `color/surface/canvas` | `color/accent/default` (1px) | `color/text/secondary` | — | 1 |
| True | Danger | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/secondary` | — | 1 |
| True | Neutral | `color/surface/canvas` | `color/text/primary` (1px) | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/strong` | oblivion | item: border; container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/raised` | oblivion | item: fill |
| `color/text/primary` | oblivion | container: border |
| `color/text/secondary` | oblivion | itemText: text colour |
| `dimension/14` | oblivion | itemDelete: width; itemDelete: height |
| `dimension/28` | oblivion | container: padding left; container: padding right |
| `dimension/36` | oblivion | container: padding left; container: padding right |
| `dimension/40` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | item: corner radius; container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | item: gap; container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/2x-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | item: padding top; item: padding bottom; container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | leading: padding left; trailing: padding right; container: padding right; container: padding left |
| `space/inset/small` | oblivion | item: padding left; item: padding right; container: padding top; container: padding bottom; leading: padding left |
| `typography/body/medium/font-family` | oblivion | itemText: font family |
| `typography/body/medium/font-size` | oblivion | itemText: font size |
| `typography/body/medium/font-weight` | oblivion | itemText: font weight |
| `typography/body/medium/line-height` | oblivion | itemText: line height |
| `typography/body/small/font-family` | oblivion | itemText: font family |
| `typography/body/small/font-size` | oblivion | itemText: font size |
| `typography/body/small/font-weight` | oblivion | itemText: font weight |
| `typography/body/small/line-height` | oblivion | itemText: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

Built from: x (300×), search-normal (100×), Avatar (40×) **[F]**

### Known issues

- 140 values without a token, e.g. leading: gap 10 without token (80×); trailing: gap 10 without token (60×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used


## Tag field / Soft

> *Tag field / Soft (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />*

### Properties

100 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show leading content` | boolean | true / false | True |
| `Show trailing content` | boolean | true / false | True |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `Leading content` | variant | Icon, False, Avatar | Icon |
| `Trailing content` | variant | Icon, False | Icon |
| `Highlight` | variant | False, True | False |
| `Intent` | variant | Default, Accent, Danger, Neutral | Default |

### Anatomy (default variant)

- **Container** (component, 320x32): wrap auto layout
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **trailing** (frame): horizontal auto layout; props: shown by:Show trailing content
    - **search-normal** (instance): → search-normal / Style=Linear
  - **leading** (frame): horizontal auto layout; props: shown by:Show leading content
    - **search-normal** (instance): → search-normal / Style=Linear

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 40 | 8 36 8 36 | dimension/36 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Large | 40 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra large | 44 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Small | 40 | 8 32 8 32 | space/inset/2x-large / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra small | 32 | 4 28 4 28 | dimension/28 / space/inset/extra-small | space/gap/extra-small | radius/control | `Oblivion/Body/Small` |

### Look by Highlight × Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Highlight | Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| False | Default | `color/surface/raised` | — | `color/text/secondary` | — | 1 |
| True | Accent | `color/surface/raised` | `color/accent/default` (1px) | `color/text/secondary` | — | 1 |
| True | Danger | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/secondary` | — | 1 |
| True | Neutral | `color/surface/raised` | `color/text/primary` (1px) | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/strong` | oblivion | item: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/raised` | oblivion | item: fill; container: fill |
| `color/text/primary` | oblivion | container: border |
| `color/text/secondary` | oblivion | itemText: text colour |
| `dimension/14` | oblivion | itemDelete: width; itemDelete: height |
| `dimension/28` | oblivion | container: padding left; container: padding right |
| `dimension/36` | oblivion | container: padding left; container: padding right |
| `dimension/40` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | item: corner radius; container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | item: gap; container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/2x-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | item: padding top; item: padding bottom; container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | leading: padding left; trailing: padding right; container: padding right; container: padding left |
| `space/inset/small` | oblivion | item: padding left; item: padding right; container: padding top; container: padding bottom; leading: padding left |
| `typography/body/medium/font-family` | oblivion | itemText: font family |
| `typography/body/medium/font-size` | oblivion | itemText: font size |
| `typography/body/medium/font-weight` | oblivion | itemText: font weight |
| `typography/body/medium/line-height` | oblivion | itemText: line height |
| `typography/body/small/font-family` | oblivion | itemText: font family |
| `typography/body/small/font-size` | oblivion | itemText: font size |
| `typography/body/small/font-weight` | oblivion | itemText: font weight |
| `typography/body/small/line-height` | oblivion | itemText: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

Built from: x (300×), search-normal (100×), Avatar (40×) **[F]**

### Known issues

- 140 values without a token, e.g. leading: gap 10 without token (80×); trailing: gap 10 without token (60×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Tag field / Subtle

> *Tag field / Subtle (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />*

### Properties

100 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show leading content` | boolean | true / false | True |
| `Show trailing content` | boolean | true / false | True |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `Leading content` | variant | Icon, False, Avatar | Icon |
| `Trailing content` | variant | Icon, False | Icon |
| `Highlight` | variant | False, True | False |
| `Intent` | variant | Default, Accent, Danger, Neutral | Default |

### Anatomy (default variant)

- **Container** (component, 320x32): wrap auto layout
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **trailing** (frame): horizontal auto layout; props: shown by:Show trailing content
    - **search-normal** (instance): → search-normal / Style=Linear
  - **leading** (frame): horizontal auto layout; props: shown by:Show leading content
    - **search-normal** (instance): → search-normal / Style=Linear

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 40 | 8 36 8 36 | dimension/36 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Large | 40 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra large | 44 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Small | 40 | 8 32 8 32 | space/inset/2x-large / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra small | 32 | 4 28 4 28 | dimension/28 / space/inset/extra-small | space/gap/extra-small | radius/control | `Oblivion/Body/Small` |

### Look by Highlight × Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Highlight | Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| False | Default | `color/surface/raised` | `color/border/strong` (1px) | `color/text/secondary` | — | 1 |
| True | Accent | `color/surface/raised` | `color/accent/default` (1px) | `color/text/secondary` | — | 1 |
| True | Danger | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/secondary` | — | 1 |
| True | Neutral | `color/surface/raised` | `color/text/primary` (1px) | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/strong` | oblivion | item: border; container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/raised` | oblivion | item: fill; container: fill |
| `color/text/primary` | oblivion | container: border |
| `color/text/secondary` | oblivion | itemText: text colour |
| `dimension/14` | oblivion | itemDelete: width; itemDelete: height |
| `dimension/28` | oblivion | container: padding left; container: padding right |
| `dimension/36` | oblivion | container: padding left; container: padding right |
| `dimension/40` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | item: corner radius; container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | item: gap; container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/2x-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | item: padding top; item: padding bottom; container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | leading: padding left; trailing: padding right; container: padding right; container: padding left |
| `space/inset/small` | oblivion | item: padding left; item: padding right; container: padding top; container: padding bottom; leading: padding left |
| `typography/body/medium/font-family` | oblivion | itemText: font family |
| `typography/body/medium/font-size` | oblivion | itemText: font size |
| `typography/body/medium/font-weight` | oblivion | itemText: font weight |
| `typography/body/medium/line-height` | oblivion | itemText: line height |
| `typography/body/small/font-family` | oblivion | itemText: font family |
| `typography/body/small/font-size` | oblivion | itemText: font size |
| `typography/body/small/font-weight` | oblivion | itemText: font weight |
| `typography/body/small/line-height` | oblivion | itemText: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

Built from: x (300×), search-normal (100×), Avatar (40×) **[F]**

### Known issues

- 140 values without a token, e.g. leading: gap 10 without token (80×); trailing: gap 10 without token (60×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Tag field / Ghost

> *Tag field / Ghost (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />*

### Properties

100 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show leading content` | boolean | true / false | True |
| `Show trailing content` | boolean | true / false | True |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `Leading content` | variant | Icon, False, Avatar | Icon |
| `Trailing content` | variant | Icon, False | Icon |
| `Highlight` | variant | False, True | False |
| `Intent` | variant | Default, Accent, Danger, Neutral | Default |

### Anatomy (default variant)

- **Container** (component, 320x32): wrap auto layout
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **trailing** (frame): horizontal auto layout; props: shown by:Show trailing content
    - **search-normal** (instance): → search-normal / Style=Linear
  - **leading** (frame): horizontal auto layout; props: shown by:Show leading content
    - **search-normal** (instance): → search-normal / Style=Linear

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 40 | 8 36 8 36 | dimension/36 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Large | 40 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra large | 44 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Small | 40 | 8 32 8 32 | space/inset/2x-large / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra small | 32 | 4 28 4 28 | dimension/28 / space/inset/extra-small | space/gap/extra-small | radius/control | `Oblivion/Body/Small` |

### Look by Highlight × Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Highlight | Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| False | Default | — | — | `color/text/secondary` | — | 1 |
| True | Accent | — | `color/accent/default` (1px) | `color/text/secondary` | — | 1 |
| True | Danger | — | `color/feedback/danger/fill` (1px) | `color/text/secondary` | — | 1 |
| True | Neutral | — | `color/text/primary` (1px) | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/strong` | oblivion | item: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/raised` | oblivion | item: fill |
| `color/text/primary` | oblivion | container: border |
| `color/text/secondary` | oblivion | itemText: text colour |
| `dimension/14` | oblivion | itemDelete: width; itemDelete: height |
| `dimension/28` | oblivion | container: padding left; container: padding right |
| `dimension/36` | oblivion | container: padding left; container: padding right |
| `dimension/40` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | item: corner radius; container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | item: gap; container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/2x-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | item: padding top; item: padding bottom; container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | leading: padding left; trailing: padding right; container: padding right; container: padding left |
| `space/inset/small` | oblivion | item: padding left; item: padding right; container: padding top; container: padding bottom; leading: padding left |
| `typography/body/medium/font-family` | oblivion | itemText: font family |
| `typography/body/medium/font-size` | oblivion | itemText: font size |
| `typography/body/medium/font-weight` | oblivion | itemText: font weight |
| `typography/body/medium/line-height` | oblivion | itemText: line height |
| `typography/body/small/font-family` | oblivion | itemText: font family |
| `typography/body/small/font-size` | oblivion | itemText: font size |
| `typography/body/small/font-weight` | oblivion | itemText: font weight |
| `typography/body/small/line-height` | oblivion | itemText: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

Built from: x (300×), search-normal (100×), Avatar (40×) **[F]**

### Known issues

- 140 values without a token, e.g. leading: gap 10 without token (80×); trailing: gap 10 without token (60×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Tag field / Plain

> *Tag field / Plain (Oblivion). Properties: Size (Medium, Extra small, Small, Large, Extra large); Leading content (Icon, Avatar, False); Trailing content (Icon, False); Highlight (False, True); Intent (Default, Accent, Danger, Neutral); Show leading content; Show trailing content. Uses Oblivion tokens only. Code: <TagField />*

### Properties

100 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show leading content` | boolean | true / false | True |
| `Show trailing content` | boolean | true / false | True |
| `Size` | variant | Medium, Large, Extra large, Small, Extra small | Extra small |
| `Leading content` | variant | Icon, False, Avatar | Icon |
| `Trailing content` | variant | Icon, False | Icon |
| `Highlight` | variant | False, True | False |
| `Intent` | variant | Default, Accent, Danger, Neutral | Default |

### Anatomy (default variant)

- **Container** (component, 320x32): wrap auto layout
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **item** (frame): horizontal auto layout
    - **itemText** (text): style Oblivion/Body/Small
    - **itemDelete** (instance): → x
  - **trailing** (frame): horizontal auto layout; props: shown by:Show trailing content
    - **search-normal** (instance): → search-normal / Style=Linear
  - **leading** (frame): horizontal auto layout; props: shown by:Show leading content
    - **search-normal** (instance): → search-normal / Style=Linear

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Medium | 40 | 8 36 8 36 | dimension/36 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Large | 40 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra large | 44 | 8 40 8 40 | dimension/40 / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Medium` |
| Small | 40 | 8 32 8 32 | space/inset/2x-large / space/inset/small | space/gap/small | radius/control | `Oblivion/Body/Small` |
| Extra small | 32 | 4 28 4 28 | dimension/28 / space/inset/extra-small | space/gap/extra-small | radius/control | `Oblivion/Body/Small` |

### Look by Highlight × Intent

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Highlight | Intent | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| False | Default | — | — | `color/text/secondary` | — | 1 |
| True | Accent | — | `color/accent/default` (1px) | `color/text/secondary` | — | 1 |
| True | Danger | — | `color/feedback/danger/fill` (1px) | `color/text/secondary` | — | 1 |
| True | Neutral | — | `color/text/primary` (1px) | `color/text/secondary` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/strong` | oblivion | item: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/raised` | oblivion | item: fill |
| `color/text/primary` | oblivion | container: border |
| `color/text/secondary` | oblivion | itemText: text colour |
| `dimension/14` | oblivion | itemDelete: width; itemDelete: height |
| `dimension/28` | oblivion | container: padding left; container: padding right |
| `dimension/36` | oblivion | container: padding left; container: padding right |
| `dimension/40` | oblivion | container: padding left; container: padding right |
| `radius/control` | oblivion | item: corner radius; container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | item: gap; container: gap |
| `space/gap/small` | oblivion | container: gap |
| `space/inset/2x-large` | oblivion | container: padding left; container: padding right |
| `space/inset/extra-small` | oblivion | item: padding top; item: padding bottom; container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | leading: padding left; trailing: padding right; container: padding right; container: padding left |
| `space/inset/small` | oblivion | item: padding left; item: padding right; container: padding top; container: padding bottom; leading: padding left |
| `typography/body/medium/font-family` | oblivion | itemText: font family |
| `typography/body/medium/font-size` | oblivion | itemText: font size |
| `typography/body/medium/font-weight` | oblivion | itemText: font weight |
| `typography/body/medium/line-height` | oblivion | itemText: line height |
| `typography/body/small/font-family` | oblivion | itemText: font family |
| `typography/body/small/font-size` | oblivion | itemText: font size |
| `typography/body/small/font-weight` | oblivion | itemText: font weight |
| `typography/body/small/line-height` | oblivion | itemText: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium` **[F]**

Built from: x (300×), search-normal (100×), Avatar (40×) **[F]**

### Known issues

- 140 values without a token, e.g. leading: gap 10 without token (80×); trailing: gap 10 without token (60×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Tag field / Outlined](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4198-90028)
- Figma: [Tag field / Soft](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4199-90118)
- Figma: [Tag field / Subtle](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4199-91799)
- Figma: [Tag field / Ghost](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4199-93480)
- Figma: [Tag field / Plain](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4199-95161)
- Code: `import {TagField} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
