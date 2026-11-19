// ─────────────────────────────────────────────────────────────
// The app's look comes from the registered Oblivion DS.
// Colours (Light + Dark), fonts and radius are read from its tokens;
// if no Oblivion DS is registered yet, the built-in values below are used
// (they are the same values the Figma plugin wrote).
// ─────────────────────────────────────────────────────────────
import { resolveToken, type DesignSystem, type Token } from '@oblivion/shared'

export type Mode = 'light' | 'dark'
export interface AppTheme {
  source: string | null
  light: Record<string, string>
  dark: Record<string, string>
  fontBody: string
  fontHeading: string
  radius: number
}

const BUILT_IN: AppTheme = {
  source: null,
  light: {
    '--ui-bg': '#FFFFFF', '--ui-bg-muted': '#FAFAFA', '--ui-bg-elevated': '#F4F4F4', '--ui-bg-accented': '#E6E6E6', '--ui-bg-inverted': '#0B0B0B',
    '--ui-border': '#E6E6E6', '--ui-border-muted': '#F4F4F4', '--ui-border-accented': '#8C8C8C', '--ui-border-inverted': '#0B0B0B',
    '--ui-text-dimmed': '#6E6E6E', '--ui-text-muted': '#5C5C5C', '--ui-text-toned': '#404040', '--ui-text': '#262626',
    '--ui-text-highlighted': '#0B0B0B', '--ui-text-inverted': '#FFFFFF',
    '--ui-primary': '#15803D', '--ui-success': '#15803D', '--ui-error': '#DC2626', '--ui-warning': '#B45309', '--ui-info': '#2563EB'
  },
  dark: {
    '--ui-bg': '#0B0B0B', '--ui-bg-muted': '#111111', '--ui-bg-elevated': '#161616', '--ui-bg-accented': '#262626', '--ui-bg-inverted': '#EDEDED',
    '--ui-border': '#262626', '--ui-border-muted': '#1D1D1D', '--ui-border-accented': '#666666', '--ui-border-inverted': '#EDEDED',
    '--ui-text-dimmed': '#858585', '--ui-text-muted': '#929292', '--ui-text-toned': '#B0B0B0', '--ui-text': '#D4D4D4',
    '--ui-text-highlighted': '#EDEDED', '--ui-text-inverted': '#0B0B0B',
    '--ui-primary': '#5BE36B', '--ui-success': '#5BE36B', '--ui-error': '#FF6B5B', '--ui-warning': '#F5B544', '--ui-info': '#7C9CFF'
  },
  fontBody: 'Inter',
  fontHeading: 'Urbanist',
  radius: 6
}

const last = (name: string) => name.split('/').pop()!.trim()
const isColor = (v: unknown): v is string => typeof v === 'string' && (/^#[0-9a-f]{3,8}$/i.test(v) || v.startsWith('rgb'))

/** Finds the registered Oblivion design system (by name), if any. */
export function pickOblivionSystem(systems: DesignSystem[]): DesignSystem | undefined {
  return systems.find((s) => /oblivion/i.test(s.name) && s.collections.some((c) => c.tokens.some((t) => last(t.name) === '--ui-bg')))
}

/** Reads colours, fonts and radius out of a registered design system. */
export function themeFrom(ds?: DesignSystem): AppTheme {
  if (!ds) return BUILT_IN
  const byName = new Map<string, Token>()
  ds.collections.forEach((c) => c.tokens.forEach((t) => byName.set(t.name, t)))
  const lookup = (n: string) => byName.get(n)

  const theme: AppTheme = { ...BUILT_IN, light: { ...BUILT_IN.light }, dark: { ...BUILT_IN.dark }, source: ds.name }
  const semantic = ds.collections.find((c) => c.tokens.some((t) => last(t.name) === '--ui-bg'))
  if (semantic) {
    const light = semantic.modes.find((m) => /light/i.test(m.name)) ?? semantic.modes[0]
    const dark = semantic.modes.find((m) => /dark/i.test(m.name)) ?? light
    semantic.tokens.forEach((t) => {
      const key = last(t.name)
      if (!/^--ui-[a-z-]+$/.test(key) || t.type !== 'color') return
      const l = resolveToken(t.values[light.id], light.id, lookup)
      const d = resolveToken(t.values[dark.id], dark.id, lookup)
      if (isColor(l)) theme.light[key] = l
      if (isColor(d)) theme.dark[key] = d
    })
  }
  const all = [...byName.values()]
  const body = all.find((t) => /font-?family$/i.test(t.name) && !/heading/i.test(t.name))
  const heading = all.find((t) => /font-?family\/heading$/i.test(t.name))
  const radius = all.find((t) => last(t.name) === '--ui-radius')
  const first = (t?: Token) => (t ? Object.values(t.values)[0] : undefined)
  if (typeof first(body) === 'string') theme.fontBody = first(body) as string
  if (typeof first(heading) === 'string') theme.fontHeading = first(heading) as string
  if (typeof first(radius) === 'number') theme.radius = first(radius) as number
  return theme
}

/** Puts the theme onto the page as CSS variables. */
export function applyTheme(theme: AppTheme, mode: Mode): void {
  const root = document.documentElement
  const colors = mode === 'dark' ? theme.dark : theme.light
  Object.entries(colors).forEach(([k, v]) => root.style.setProperty(k, v))
  root.style.setProperty('--font-body', `'${theme.fontBody}', -apple-system, system-ui, sans-serif`)
  root.style.setProperty('--font-heading', `'${theme.fontHeading}', '${theme.fontBody}', -apple-system, system-ui, sans-serif`)
  root.style.setProperty('--ui-radius', `${theme.radius}px`)
  root.dataset.theme = mode
}

export function savedMode(): Mode {
  try { return localStorage.getItem('oblivion-mode') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}
export function saveMode(mode: Mode): void {
  try { localStorage.setItem('oblivion-mode', mode) } catch { /* not available: fine */ }
}
