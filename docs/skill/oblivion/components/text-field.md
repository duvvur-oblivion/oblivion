---
component: Text field
figma_page: "❖ Text field"
component_sets: ["Text field / Subtle", "Text field / Ghost", "Text field / Plain", "Text field / Soft", "Text field / Outlined"]
variants_total: 2310
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the legacy relink of 27 Nov 2026 (plugin v26)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Text field

A single-line text input. Five appearance sets (Outlined, Subtle, Soft, Ghost, Plain). **[P]**

> Figma description: *An input element to enter text.* **[F]**

## When to use

- Short free text: names, emails, search, URLs. **[P]**

From the usage notes already in Figma **[F]**:
- Enter text or numeric data
- Provide searchable content
- Submit form information
- Enter passwords securely
- Input specific data formats (email, phone, etc.)

## When not to use

- Multi-line text (Text area), numbers with steppers (Number field), choosing from options (Select / Combobox), several values (Tag field). **[P]**

## Component rules

- Outlined is the default appearance in forms; Ghost/Plain only inside other components (table cells, toolbars). **[P]**
- Same appearance and size for every field in one form. **[P]**

## Text field / Subtle


### Properties

495 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | search-normal / Style=Linear |
| `Text` | text | text | EUR |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Focused | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |
| `Trailing content` | variant | Icon, Text, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Trailing icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Small | 32 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Medium | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Large` |

### Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Default | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Default | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/tertiary` | — | 0.75 |
| Danger | Disabled | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/tertiary` | — | 0.75 |
| Accent | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/tertiary` | — | 0.75 |
| Neutral | Focused | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Focused | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Focused | `color/surface/sunken` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | container: border |
| `color/border/strong` | oblivion | container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour |
| `color/text/tertiary` | oblivion | EUR: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/gap/small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `external variable (not in this file)` | external | container: gap |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: search-normal (315×), Avatar (141×) **[F]**

### Known issues

- 18 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Input (1) (sampled) **[F]**

## Text field / Ghost


### Properties

495 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | search-normal / Style=Linear |
| `Text` | text | text | EUR |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Hover | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |
| `Trailing content` | variant | Icon, Text, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Trailing icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Small | 32 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Medium | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Large` |

### Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | — | — | `color/text/placeholder` | — | 1 |
| Danger | Default | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Default | — | — | `color/text/placeholder` | — | 1 |
| Neutral | Disabled | — | — | `color/text/tertiary` | — | 0.75 |
| Danger | Disabled | — | `color/feedback/danger/fill` (1px) | `color/text/tertiary` | — | 0.75 |
| Accent | Disabled | — | — | `color/text/tertiary` | — | 0.75 |
| Neutral | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Hover | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour |
| `color/text/tertiary` | oblivion | EUR: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/gap/small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `external variable (not in this file)` | external | container: gap |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: search-normal (315×), Avatar (141×) **[F]**

### Known issues

- 18 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Input (1) (sampled) **[F]**

## Text field / Plain


### Properties

330 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | search-normal / Style=Linear |
| `Text` | text | text | EUR |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |
| `Trailing content` | variant | Icon, Text, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Trailing icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Small | 32 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `old?` |
| Medium | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Large` |

### Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | — | — | `color/text/placeholder` | — | 1 |
| Danger | Default | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Default | — | — | `color/text/placeholder` | — | 1 |
| Neutral | Disabled | — | — | `color/text/tertiary` | — | 0.75 |
| Danger | Disabled | — | `color/feedback/danger/fill` (1px) | `color/text/tertiary` | — | 0.75 |
| Accent | Disabled | — | — | `color/text/tertiary` | — | 0.75 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/text/placeholder` | oblivion | Placeholder: text colour |
| `color/text/tertiary` | oblivion | EUR: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/gap/small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `external variable (not in this file)` | external | container: gap |

Text styles: `Oblivion/Body/Small`, `old?`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: search-normal (210×), Avatar (93×) **[F]**

### Known issues

- 12 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Input (1), Combobox / Select (1) (sampled) **[F]**

## Text field / Soft


### Properties

495 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | search-normal / Style=Linear |
| `Text` | text | text | EUR |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Hover | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |
| `Trailing content` | variant | Icon, Text, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style old?
    - **Completed** (text): props: shown by:Completed,text:Completed label; style old?; hidden by default
  - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Trailing icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | auto | radius/control | `old?` |
| Small | 32 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Medium | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Large` |

### Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Danger | Default | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Default | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Neutral | Disabled | `color/surface/raised` | — | `color/text/tertiary` | — | 0.75 |
| Danger | Disabled | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/tertiary` | — | 0.75 |
| Accent | Disabled | `color/surface/raised` | — | `color/text/tertiary` | — | 0.75 |
| Neutral | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Hover | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour |
| `color/text/tertiary` | oblivion | EUR: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/gap/small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `external variable (not in this file)` | external | container: gap |

Text styles: `old?`, `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: search-normal (315×), Avatar (141×) **[F]**

### Known issues

- 18 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Input (1) (sampled) **[F]**

## Text field / Outlined


### Properties

495 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | search-normal / Style=Linear |
| `Text` | text | text | EUR |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Focused | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |
| `Trailing content` | variant | Icon, Text, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Trailing icon

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 4 8 4 8 | space/inset/extra-small / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Small | 32 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Small` |
| Medium | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 8 12 8 12 | space/inset/medium / space/inset/small | auto | radius/control | `Oblivion/Body/Large` |

### Look by Intent × State

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | State | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|
| Neutral | Default | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Default | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Default | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/tertiary` | — | 0.75 |
| Danger | Disabled | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/tertiary` | — | 0.75 |
| Accent | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/tertiary` | — | 0.75 |
| Neutral | Focused | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Focused | `color/surface/canvas` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Focused | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | container: border |
| `color/border/strong` | oblivion | container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour |
| `color/text/tertiary` | oblivion | EUR: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/gap/small` | oblivion | container: gap; Icon + Label: gap; Avatar + Label: gap; Span + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; EUR: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; EUR: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; EUR: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; EUR: line height |
| `external variable (not in this file)` | external | container: gap |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: search-normal (315×), Avatar (141×) **[F]**

### Known issues

- 18 bindings still point to **external variables that are not in this file** (left over from the original library). The 27 Nov relink moved every value that has an exact Oblivion token; these remaining ones have none (2px, 6px or 10px spacing). A human must decide whether to round them to an Oblivion token. Agents must not copy these values. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

### Where it is used

Inside: Form field (4), Button group (2), Input (1), Combobox / Input (1) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
