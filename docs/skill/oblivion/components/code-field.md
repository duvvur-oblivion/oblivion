---
component: Code field
figma_page: "❖ Code field"
component_sets: ["Code field", "_Part / Code field / Cell"]
variants_total: 425
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Code field

Separate cells for entering a one-time code or PIN. **[P]**

> Figma description: *An input element to enter a pin.* **[F]**

## When to use

- Verification codes. **[P]**

From the usage notes already in Figma **[F]**:
- Enter verification codes
- Input MFA tokens
- Provide secure access codes
- Enter numerical sequences
- Submit one-time passwords (OTP)

## When not to use

- No specific rule yet. Follow the selection rules in `Oblivion.md` and ask a human if two components seem to fit. **[P]**

## Code field


### Properties

5 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |

### Anatomy (default variant)

- **Container** (component, 152x24): horizontal auto layout
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False; hidden by default
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False; hidden by default
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False; hidden by default
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False; hidden by default
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False; hidden by default
  - **_Part / Code field / Cell** (instance): vertical auto layout; → _Part / Code field / Cell / Intent=Neutral, Size=Extra small, Appearance=Outlined, State=Default, Highlight=False; hidden by default

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 0 0 0 0 | — | space/gap/small | — | — |
| Small | 28 | 0 0 0 0 | — | space/gap/small | — | — |
| Medium | 32 | 0 0 0 0 | — | space/gap/small | — | — |
| Large | 36 | 0 0 0 0 | — | space/gap/small | — | — |
| Extra large | 40 | 0 0 0 0 | — | space/gap/small | — | — |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/border/strong` | oblivion | _Part / Code field / Cell: border |
| `color/surface/canvas` | oblivion | _Part / Code field / Cell: fill |
| `radius/control` | oblivion | _Part / Code field / Cell: corner radius |
| `space/gap/small` | oblivion | container: gap |

Built from: _Part (25×) **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Form field (20) **[F]**

## _Part / Code field / Cell

> *_Part / Code field / Cell (Oblivion). Properties: Intent (Neutral, Accent, Danger); Size (Extra small, Small, Medium, Large, Extra large); Appearance (Outlined, Soft, Subtle, Ghost, None); State (Default, Disabled, Focused); Highlight (False, True); Placeholder; Show placeholder; Completed; Completed text; Show mask. Uses Oblivion tokens only. Code: <CodeField />*

### Properties

420 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Placeholder` | text | text | ○ |
| `Show placeholder` | boolean | true / false | True |
| `Completed` | boolean | true / false | False |
| `Completed text` | text | text | ○ |
| `Show mask` | boolean | true / false | False |
| `Intent` | variant | Neutral, Accent, Danger | Neutral |
| `Size` | variant | Extra small, Small, Medium, Large, Extra large | Extra small |
| `Appearance` | variant | Outlined, Subtle, Soft, Ghost, None | Outlined |
| `State` | variant | Default, Focused, Disabled | Default |
| `Highlight` | variant | False, True | False |

### Anatomy (default variant)

- **Container** (component, 24x24): vertical auto layout
  - **○** (text): props: shown by:Show placeholder,text:Placeholder; style Oblivion/Body/Small
  - **○** (text): props: shown by:Completed,text:Completed text; style Oblivion/Body/Small; hidden by default
  - **•** (text): props: shown by:Show mask; style Oblivion/Body/Small; hidden by default

### Sizes

| Size | Height | Padding (T R B L) | Padding tokens | Gap | Radius | Text styles |
|---|---|---|---|---|---|---|
| Extra small | 24 | 0 0 0 0 | — | 0 | radius/control | `Oblivion/Body/Small` |
| Small | 28 | 0 0 0 0 | — | 0 | radius/control | `Oblivion/Body/Small` |
| Medium | 32 | 0 0 0 0 | — | 0 | radius/control | `Oblivion/Body/Medium` |
| Large | 36 | 0 0 0 0 | — | 0 | radius/control | `Oblivion/Body/Medium` |
| Extra large | 40 | 0 0 0 0 | — | 0 | radius/control | `Oblivion/Body/Large` |

### Look by Intent × Appearance × State × Highlight

Container and first visible text of each combination. Identical across sizes unless the Sizes table says otherwise. **[F]**

| Intent | Appearance | State | Highlight | Container fill | Border | Text colour | Effect | Opacity |
|---|---|---|---|---|---|---|---|---|
| Neutral | Outlined | Default | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Default | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Default | False | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Neutral | None | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Default | True | `color/surface/canvas` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Focused | True | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Default | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Focused | True | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Outlined | Disabled | True | `color/surface/canvas` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Subtle | Disabled | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Soft | Default | True | `color/surface/raised` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Focused | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Default | True | — | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | None | Default | True | — | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Ghost | Focused | True | `color/surface/sunken` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 1 |
| Neutral | Soft | Disabled | True | `color/surface/raised` | `color/border/inverse` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Ghost | Disabled | True | — | `color/border/inverse` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | None | Disabled | True | — | `color/border/inverse` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Outlined | Disabled | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Subtle | Disabled | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Neutral | Soft | Disabled | False | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Neutral | Ghost | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Neutral | None | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Accent | Outlined | Default | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Default | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Soft | Default | False | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Accent | None | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Accent | Soft | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Default | True | `color/surface/canvas` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Focused | True | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Default | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Focused | True | `color/surface/sunken` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Disabled | True | `color/surface/canvas` | `color/accent/default` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Soft | Default | True | `color/surface/raised` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Disabled | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Soft | Focused | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Default | True | — | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | None | Default | True | — | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Ghost | Focused | True | `color/surface/sunken` | `color/accent/default` (1px) | `color/text/placeholder` | — | 1 |
| Accent | Soft | Disabled | True | `color/surface/raised` | `color/accent/default` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Ghost | Disabled | True | — | `color/accent/default` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | None | Disabled | True | — | `color/accent/default` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Outlined | Default | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Default | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Default | False | `color/surface/raised` | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Danger | None | Default | False | — | — | `color/text/placeholder` | — | 1 |
| Danger | Soft | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Focused | False | `color/surface/sunken` | — | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Default | True | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Focused | True | `color/surface/canvas` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Default | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Focused | True | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Default | True | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Disabled | True | `color/surface/canvas` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Subtle | Disabled | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Soft | Focused | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Default | True | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | None | Default | True | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Ghost | Focused | True | `color/surface/sunken` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 1 |
| Danger | Soft | Disabled | True | `color/surface/raised` | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Ghost | Disabled | True | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | None | Disabled | True | — | `color/feedback/danger/fill` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Outlined | Disabled | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Subtle | Disabled | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Accent | Soft | Disabled | False | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Accent | Ghost | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Accent | None | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | Outlined | Disabled | False | `color/surface/canvas` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Subtle | Disabled | False | `color/surface/sunken` | `color/border/strong` (1px) | `color/text/placeholder` | — | 0.75 |
| Danger | Soft | Disabled | False | `color/surface/raised` | — | `color/text/placeholder` | — | 0.75 |
| Danger | Ghost | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Danger | None | Disabled | False | — | — | `color/text/placeholder` | — | 0.75 |
| Neutral | Outlined | Focused | False | `color/surface/canvas` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Neutral | Subtle | Focused | False | `color/surface/sunken` | `color/border/inverse` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Outlined | Focused | False | `color/surface/canvas` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Accent | Subtle | Focused | False | `color/surface/sunken` | `color/accent/default` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Outlined | Focused | False | `color/surface/canvas` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |
| Danger | Subtle | Focused | False | `color/surface/sunken` | `color/feedback/danger/fill` (2px) | `color/text/placeholder` | — | 1 |

### Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | container: border |
| `color/border/inverse` | oblivion | container: border |
| `color/border/strong` | oblivion | container: border |
| `color/feedback/danger/fill` | oblivion | container: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/raised` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | container: fill |
| `color/text/placeholder` | oblivion | ○: text colour |
| `radius/control` | oblivion | container: corner radius |
| `typography/body/large/font-family` | oblivion | ○: font family |
| `typography/body/large/font-size` | oblivion | ○: font size |
| `typography/body/large/font-weight` | oblivion | ○: font weight |
| `typography/body/large/line-height` | oblivion | ○: line height |
| `typography/body/medium/font-family` | oblivion | ○: font family |
| `typography/body/medium/font-size` | oblivion | ○: font size |
| `typography/body/medium/font-weight` | oblivion | ○: font weight |
| `typography/body/medium/line-height` | oblivion | ○: line height |
| `typography/body/small/font-family` | oblivion | ○: font family |
| `typography/body/small/font-size` | oblivion | ○: font size |
| `typography/body/small/font-weight` | oblivion | ○: font weight |
| `typography/body/small/line-height` | oblivion | ○: line height |

Text styles: `Oblivion/Body/Small`, `Oblivion/Body/Medium`, `Oblivion/Body/Large` **[F]**

### Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

### Where it is used

Inside: Form field (70), Code field (55) (sampled) **[F]**

## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Code field](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=2096-297591)
- Figma: [_Part / Code field / Cell](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=2082-2)
- Code: `import {CodeField} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/data.tsx))
