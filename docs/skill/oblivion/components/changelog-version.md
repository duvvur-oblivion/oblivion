---
component: Changelog version
figma_page: "❖ Changelog version"
component_sets: ["Changelog version"]
variants_total: 2
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Changelog version

One release entry: version, date, notes. **[P]**

> Figma description: *A customizable article to display in a changelog.* **[F]**

## When to use

- Changelog / release notes pages. **[P]**

From the usage notes already in Figma **[F]**:
- Announce a new software version or feature release.
- Present a single blog post summary in a feed.
- Showcase a company milestone

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**
## Properties

2 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Show badge` | boolean | true / false | True |
| `Show date` | boolean | true / false | True |
| `Show image` | boolean | true / false | True |
| `Show body` | boolean | true / false | True |
| `Show actions` | boolean | true / false | False |
| `Show authors` | boolean | true / false | True |
| `Show footer` | boolean | true / false | True |
| `Show meta` | boolean | true / false | True |
| `Title` | text | text | Announcing Oblivion 4.0 |
| `Description` | text | text | Oblivion 4.0 is here! A thoughtful evolution focused on developer experience, with better project organization, smarter data fetching, and improved type safety. |
| `Date` | text | text |  July 15, 2025 |
| `Indicator` | variant | True, False | True |

## Anatomy (default variant)

- **Container** (component, 706x1135): horizontal auto layout
  - **indicator** (frame): horizontal auto layout
    - **date** (text): props: text:Date; style Oblivion/Body/Medium
    - **dot** (frame): horizontal auto layout
      - **dotInner** (ellipse)
  - **container** (frame): vertical auto layout
    - **meta** (frame): horizontal auto layout; props: shown by:Show meta
      - **badge** (instance): horizontal auto layout; → Badge / Intent=Neutral, Appearance=Filled, Size=Medium, Fully rounded=False; props: shown by:Show badge
      - **date** (text): style Oblivion/Body/Medium; hidden by default
    - **title** (text): props: text:Title; style Oblivion/Heading/Small
    - **description** (frame): horizontal auto layout
      - **description** (text): props: text:Description; style Oblivion/Body/Large
    - **imageWrapper** (frame): vertical auto layout; props: shown by:Show image
      - **image** (rectangle)
    - **body** (frame): horizontal auto layout; props: shown by:Show body
      - **Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.** (text): style mixed
    - **footer** (frame): vertical auto layout; props: shown by:Show footer
      - **authors** (frame): horizontal auto layout; props: shown by:Show authors
      - **actions** (frame): horizontal auto layout; props: shown by:Show actions; hidden by default

## Look by Indicator

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Indicator | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|
| True | — | — | `color/text/secondary` | — | 1 |
| False | — | — | `color/text/secondary` | — | 1 |

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | dotInner: fill |
| `color/border/default` | oblivion | footer: border; dot: border |
| `color/border/strong` | oblivion | Slot: border |
| `color/surface/canvas` | oblivion | dot: fill |
| `color/surface/inverse` | oblivion | badge: fill |
| `color/surface/sunken` | oblivion | Slot: fill |
| `color/text/primary` | oblivion | title: text colour |
| `color/text/secondary` | oblivion | date: text colour; Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.: textRangeFills; Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.: text colour |
| `color/text/tertiary` | oblivion | description: text colour |
| `dimension/16` | oblivion | dot: width; dot: height |
| `dimension/20` | oblivion | imageWrapper: padding top; body: padding bottom; footer: padding top |
| `dimension/8` | oblivion | dotInner: width; dotInner: height |
| `radius/container` | oblivion | image: corner radius |
| `radius/control` | oblivion | badge: corner radius; Slot: corner radius |
| `radius/pill` | oblivion | dot: corner radius |
| `space/gap/2x-large` | oblivion | container: gap |
| `space/gap/extra-small` | oblivion | badge: gap |
| `space/gap/large` | oblivion | authors: gap |
| `space/gap/medium` | oblivion | meta: gap; indicator: gap |
| `space/gap/small` | oblivion | Identity: gap |
| `space/inset/extra-small` | oblivion | badge: padding top; badge: padding bottom; description: padding top |
| `space/inset/medium` | oblivion | body: padding top |
| `space/inset/small` | oblivion | meta: padding bottom; badge: padding left; badge: padding right; authors: padding top; authors: padding bottom |
| `typography/body/large/font-family` | oblivion | description: font family |
| `typography/body/large/font-size` | oblivion | description: font size |
| `typography/body/large/font-weight` | oblivion | description: font weight |
| `typography/body/large/line-height` | oblivion | description: line height |
| `typography/body/medium/font-family` | oblivion | date: font family |
| `typography/body/medium/font-size` | oblivion | date: font size |
| `typography/body/medium/font-weight` | oblivion | date: font weight |
| `typography/body/medium/line-height` | oblivion | date: line height |
| `typography/heading/small/font-family` | oblivion | title: font family |
| `typography/heading/small/font-size` | oblivion | title: font size |
| `typography/heading/small/font-weight` | oblivion | title: font weight |
| `typography/heading/small/line-height` | oblivion | title: line height |
| `font-family/font-family` | legacy | Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.: font family |
| `font-size/text-base` | legacy | Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.: font size |
| `font-weight/normal` | legacy | Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.: font weight |
| `line-height/text-base` | legacy | Oblivion 4.0 is here! 🎉 After a year of real-world testing, we're excited to announce the official release of Oblivion 4. This is a stability-focused major release, introducing a few thoughtful breaking changes in order to improve development experience. If you've been following along, you'll recognize many of these features and changes — and if you're new to them, we hope you'll welcome them. 🔥 What's new? Oblivion 4 is all about making your development experience smoother: Cleaner project organization with the new app/ directory structure Smarter data fetching - we've taken the opportunity to address some inconsistencies and improve performance with the data layer Better TypeScript support with project-based separation between the different contexts in your project - app code, server code, shared/ folder, and configuration Faster CLI and development with adoption of internal sockets and a faster CLI Why these features in particular? Mostly because these kind of improvements have required making changes that are technically breaking.: line height |

Text styles: `Oblivion/Body/Medium`, `Oblivion/Heading/Small`, `Oblivion/Body/Large`, `mixed` **[F]**

Built from: Identity (6×), Badge (2×), Slot (2×) **[F]**

## Known issues

- Uses **legacy variables**: `font-family/font-family`, `font-size/text-base`, `font-weight/normal`, `line-height/text-base`. Not Oblivion tokens; do not reuse. **[!]**
- 10 values without a token, e.g. description: gap 10 without token (2×); imageWrapper: gap 10 without token (2×); image: image fill (2×); body: gap 10 without token (2×); dot: padding 4 4 4 4 without token (1×). **[!]**
- Agents: use the component as it is; never reproduce these values elsewhere and never "fix" them on an instance. **[!]**

## Where it is used

Inside: Changelog versions (6) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Changelog version](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4201-36612)
- Code: `import {ChangelogVersion} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
