---
component: Breadcrumb
figma_page: "❖ Breadcrumb"
component_sets: ["Breadcrumb "]
variants_total: 20
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Breadcrumb

The path from the top level to the current page, each level a link. **[P]**

> Figma description: *A hierarchy of links to navigate through a website.* **[F]**

## When to use

- Hierarchies deeper than two levels (projects › folder › file). **[P]**

From the usage notes already in Figma **[F]**:
- Understand their current location within a site hierarchy
- Navigate back to previous levels easily
- Access parent categories or sections quickly
- Maintain context in deep navigation structures

## When not to use

- Flat apps with one level. **[P]**
- As the only navigation. **[P]**

## Component rules

- The last item is the current page and is not a link. **[P]**
## Properties

20 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Separator icon` | instance swap | component swap | arrow-right / Style=Linear |
| `Separator` | text | text | / |
| `Icon 1` | instance swap | component swap | home / Style=Linear |
| `Icon 2` | instance swap | component swap | home / Style=Linear |
| `Icon 3` | instance swap | component swap | home / Style=Linear |
| `Leading content` | variant | None, Icon, Text | None |
| `Divider` | variant | Icon, Text | Icon |
| `Show background` | variant | False, True | False |
| `Show dropdown menu` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 243x24): horizontal auto layout
  - **Link** (instance): horizontal auto layout; → Link / Intent=Neutral, State=Default
  - **arrow-right** (instance): → arrow-right / Style=Linear; props: swap:Separator icon
  - **Dropdown menu** (instance): vertical auto layout; → Dropdown menu / Size=Extra small, Appearance=Button, Alignment=Bottom-start, Show arrow=False
  - **arrow-right** (instance): → arrow-right / Style=Linear; props: swap:Separator icon
  - **Link** (instance): horizontal auto layout; → Link / Intent=Neutral, State=Default
  - **arrow-right** (instance): → arrow-right / Style=Linear; props: swap:Separator icon
  - **Link** (instance): horizontal auto layout; → Link / Intent=Accent, State=Default

## Look by Divider

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Divider | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| Icon | — | — | — | — | 1 |
| Text | — | — | `color/text/tertiary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Link 3: fill; Link 5: fill; Span: fill |
| `color/border/strong` | oblivion | Link 1: border; Link 2: border; Link 4: border |
| `color/surface/sunken` | oblivion | Link 1: fill; Span: fill; Link 2: fill; Link 4: fill |
| `color/text/tertiary` | oblivion | /: text colour |
| `radius/pill` | oblivion | Link 1: corner radius; Link 2: corner radius; Link 3: corner radius; Link 4: corner radius; Link 5: corner radius |
| `space/gap/small` | oblivion | container: gap; Dropdown menu: gap |
| `space/inset/extra-small` | oblivion | Link 1: padding top; Link 1: padding bottom; Link 2: padding top; Link 2: padding bottom; Link 3: padding top |
| `space/inset/small` | oblivion | Link 1: padding left; Link 1: padding right; Link 2: padding left; Link 2: padding right; Link 3: padding left |
| `typography/label/large/font-family` | oblivion | /: font family |
| `typography/label/large/font-size` | oblivion | /: font size |
| `typography/label/large/font-weight` | oblivion | /: font weight |
| `typography/label/large/line-height` | oblivion | /: line height |
| `external variable (not in this file)` | external | Link 1: gap; Link 2: gap; Link 3: gap; Link 4: gap; Link 5: gap |
| `external variable (not in this file)` | external | Span: corner radius |
| `external variable (not in this file)` | external | Link 1: padding left; Link 1: padding right; Link 4: padding left; Link 4: padding right; Link 5: padding left |
| `external variable (not in this file)` | external | Link 1: padding top; Link 1: padding bottom; Link 4: padding top; Link 4: padding bottom; Link 5: padding top |

Text styles: `Oblivion/Label/Large` **[F]**

Built from: Link (72×), arrow-right (25×), home (24×), Dropdown menu (10×) **[F]**

## Known issues

- 132 bindings point to **external variables that are not in this file** (left over from the original library). The values still show, but they are not Oblivion tokens. Agents must not copy them. **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.
