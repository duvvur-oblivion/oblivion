# @oblivion/tokens

All 336 Oblivion tokens (291 + 45 added in v29) as CSS custom properties and JSON, generated from the Figma export.

```html
<link rel="stylesheet" href="oblivion.css">
<html data-theme="dark" data-brand="green" data-density="default">
```

| Attribute | Values | Default |
|---|---|---|
| `data-theme` | `dark`, `light` | dark |
| `data-brand` | `green`, `blue`, `purple` | green |
| `data-density` | `compact`, `default`, `comfortable` | default |

Variables are `--ob-<token-name>` with `/` → `-`, e.g. `color/accent/default` → `--ob-color-accent-default`.
Use Theme, Scale and Layout tokens in components; Primitives (`--ob-palette-*`, `--ob-dimension-*`) are for the token file only.
Text styles are classes: `.ob-text-heading-large`, `.ob-text-body-medium`, …  Reduced motion zeroes every motion duration.

Rebuild after a Figma change: `npm run build` (reads `docs/skill/oblivion/OblivionTokens.md`).
