---
component: Select
figma_page: "❖ Select"
component_sets: ["Select / Ghost", "Select / Plain", "Select / Subtle", "Select / Soft", "Select / Outlined"]
variants_total: 840
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Select

Choose one option from a list in a dropdown. Five appearance sets. **[P]**

> Figma description: *A select element to choose from a list of options.* **[F]**

## When to use

- 7+ options, or when space is tight. **[P]**

From the usage notes already in Figma **[F]**:
- Choose from a predefined list of options
- Select a single value from multiple choices
- Filter content by category
- Change settings or preferences
- Make structured choices

## When not to use

- Fewer than 5 options that fit on screen (use Radio group). **[P]**
- Searching long lists (use Combobox). **[P]**

## Component rules

- Same appearance and size as the other fields in the form. **[P]**

## Select / Ghost


### Properties

180 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | arrow-down / Style=Linear |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Hover | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **arrow-down** (instance): → arrow-down / Style=Linear; props: swap:Trailing icon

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
| Neutral | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | Disabled | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Neutral | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Hover | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour; 🇫🇷: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/gap/small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: arrow-down (180×), search-normal (45×), Avatar (45×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Select (1) (sampled) **[F]**

## Select / Plain


### Properties

120 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | arrow-down / Style=Linear |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **arrow-down** (instance): → arrow-down / Style=Linear; props: swap:Trailing icon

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
| Neutral | Disabled | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | Disabled | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Disabled | — | — | `color/text/placeholder` | — | 0.75 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/text/placeholder` | oblivion | Placeholder: text colour; 🇫🇷: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/gap/small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: arrow-down (120×), search-normal (30×), Avatar (30×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Select (1) (sampled) **[F]**

## Select / Subtle


### Properties

180 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | arrow-down / Style=Linear |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Focused | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **arrow-down** (instance): → arrow-down / Style=Linear; props: swap:Trailing icon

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
| Neutral | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Disabled | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Disabled | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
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
| `color/text/placeholder` | oblivion | Placeholder: text colour; 🇫🇷: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/gap/small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: arrow-down (180×), search-normal (45×), Avatar (45×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Select (1) (sampled) **[F]**

## Select / Soft


### Properties

180 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | arrow-down / Style=Linear |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Hover | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **arrow-down** (instance): → arrow-down / Style=Linear; props: swap:Trailing icon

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
| Neutral | Default | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Danger | Default | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Default | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Neutral | Disabled | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Danger | Disabled | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Disabled | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Neutral | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Hover | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Hover | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | Placeholder: text colour; 🇫🇷: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/gap/small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: arrow-down (180×), search-normal (45×), Avatar (45×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Select (1) (sampled) **[F]**

## Select / Outlined


### Properties

180 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | Placeholder |
| `Show placeholder` | boolean | true / false | True |
| `Completed label` | text | text | Completed |
| `Completed` | boolean | true / false | False |
| `Leading icon` | instance swap | component swap | search-normal / Style=Linear |
| `Trailing icon` | instance swap | component swap | arrow-down / Style=Linear |
| `Intent` | variant | Neutral, Danger, Accent | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `State` | variant | Default, Disabled, Focused | Default |
| `Leading content` | variant | Icon, Text, Avatar, None | Icon |

### Anatomy (default variant)

- **Container** (component, 192x24): horizontal auto layout
  - **Icon + Label** (frame): horizontal auto layout
    - **search-normal** (instance): → search-normal / Style=Linear; props: swap:Leading icon
    - **Placeholder** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
    - **Completed** (text): props: shown by:Completed,text:Completed label; style Oblivion/Body/Small; hidden by default
  - **arrow-down** (instance): → arrow-down / Style=Linear; props: swap:Trailing icon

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
| Neutral | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Disabled | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Disabled | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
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
| `color/text/placeholder` | oblivion | Placeholder: text colour; 🇫🇷: text colour |
| `radius/control` | oblivion | container: corner radius |
| `radius/pill` | oblivion | Avatar: corner radius |
| `space/gap/extra-small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/gap/small` | oblivion | Icon + Label: gap; Span + Label: gap; Avatar + Label: gap |
| `space/inset/extra-small` | oblivion | container: padding top; container: padding bottom |
| `space/inset/medium` | oblivion | container: padding left; container: padding right |
| `space/inset/small` | oblivion | container: padding top; container: padding bottom; container: padding left; container: padding right |
| `typography/body/large/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/large/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/large/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/large/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/medium/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/medium/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/medium/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/medium/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |
| `typography/body/small/font-family` | oblivion | Placeholder: font family; 🇫🇷: font family |
| `typography/body/small/font-size` | oblivion | Placeholder: font size; 🇫🇷: font size |
| `typography/body/small/font-weight` | oblivion | Placeholder: font weight; 🇫🇷: font weight |
| `typography/body/small/line-height` | oblivion | Placeholder: line height; 🇫🇷: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

Built from: arrow-down (180×), search-normal (45×), Avatar (45×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Combobox / Select (2), Select (1) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Select / Ghost](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1706-6282)
- Figma: [Select / Plain](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1706-8053)
- Figma: [Select / Subtle](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1706-4415)
- Figma: [Select / Soft](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1706-2548)
- Figma: [Select / Outlined](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=1706-681)
- Code: `import {Select} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/forms.tsx))
