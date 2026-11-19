# @oblivion/tokens

The Oblivion design tokens for code. One source, two outputs.

```
Figma (Oblivion 1–4 collections)
   │  plugin → Audit tab → "Export new tokens (JSON)"
   ▼
oblivion.tokens.json      ← the source. Never edit by hand.
   │  npm run build -w packages/tokens   (or: node build.mjs)
   ▼
dist/tokens.css           ← CSS variables: --ob-color-surface-canvas …
dist/tokens.ts            ← the same names in TypeScript + resolved Light/Dark values
```

## How to update a token

1. Change it in Figma (in the Oblivion collections).
2. Plugin → Audit tab → **Export new tokens (JSON)**.
3. Replace `oblivion.tokens.json` here with the downloaded file.
4. Run `npm run build -w packages/tokens`.
5. Commit all three files together.

## How to use it

```css
@import '@oblivion/tokens/tokens.css';

.card {
  background: var(--ob-color-surface-raised);
  border: var(--ob-border-width-default) solid var(--ob-color-border-default);
  border-radius: var(--ob-radius-card);
  padding: var(--ob-space-inset-large);
  box-shadow: var(--ob-elevation-raised);
}
```

Dark theme: `<html data-theme="dark">`. Without the attribute, it follows the system setting.

## Rules

- Use **purpose** tokens (`color-*`, `space-*`, `size-*`, `radius-*`, `typography-*`, `motion-*`).
- Never use primitives (`palette-*`, `dimension-*`, `font-size-*` …) in components. They only feed purpose tokens.
- Never type a hex value or a pixel value in a component.
- If a token you need doesn't exist, add it in Figma first. Don't invent one in code.

## Layers

| Layer | Figma collection | Example | Who uses it |
| --- | --- | --- | --- |
| Primitive | Oblivion 1 · Primitives | `palette/green/53` = #15803D | Only other tokens |
| Theme | Oblivion 2 · Theme (Light, Dark) | `color/accent/default` | Components |
| Scale | Oblivion 3 · Scale | `radius/control` = 8 | Components |
| Layout | Oblivion 4 · Layout (Compact, Medium, Expanded) | `space/layout/gutter` = 16 / 24 / 32 | Page layouts |

Colour names say how light a colour is: `palette/green/53` is 53 out of 100 on a perceptual lightness scale (OKLCH), so 53 and 81 tell you which is darker without seeing them.
