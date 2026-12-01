---
component: Changelog versions
figma_page: "❖ Changelog versions"
component_sets: ["Changelog versions"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Changelog versions

A timeline of Changelog version entries. **[P]**

> Figma description: *Display a list of changelog versions in a timeline.* **[F]**

## When to use

- Release notes index. **[P]**

From the usage notes already in Figma **[F]**:
- Create a dedicated "What's New" or "Releases" page.
- Display a full changelog for a pr

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Indicator` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 706x2576): vertical auto layout
  - **Line 1** (line)
  - **Changelog version** (instance): horizontal auto layout; → Changelog version / Indicator=True
  - **Changelog version** (instance): horizontal auto layout; → Changelog version / Indicator=True
  - **Changelog version** (instance): horizontal auto layout; → Changelog version / Indicator=True

## Look by Indicator

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Indicator | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| True | — | — | — | — | 1 |
| False | — | — | — | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/default` | oblivion | Line 1: border |
| `dimension/64` | oblivion | container: gap |
| `space/gap/2x-large` | oblivion | Changelog version: gap |

Built from: Changelog version (6×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Changelog versions](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4201-101939)
- Code: `import {ChangelogVersions} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
