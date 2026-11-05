// ─────────────────────────────────────────────────────────────
// Oblivion shared rules
// These describe what a design system looks like inside Oblivion.
// Both the desktop app and the Figma plugin use these, so they
// always agree with each other.
// ─────────────────────────────────────────────────────────────

/** The kinds of tokens Oblivion understands (they match Figma variable types). */
export type TokenType = 'color' | 'number' | 'string' | 'boolean'

/** A value can be a raw value ("#0F766E", 16) or point to another token ("{color.teal.500}"). */
export type TokenValue = string | number | boolean

/** A theme, e.g. Light, Dark, High contrast. In Figma these are variable "modes". */
export interface Mode {
  id: string
  name: string
}

/** One design token, e.g. "color/primary/bg". It can have a different value per mode. */
export interface Token {
  id: string
  name: string            // e.g. "color/primary/bg" (same name as in Figma)
  type: TokenType
  values: Record<string, TokenValue> // modeId → value
  description?: string
  figmaVariableId?: string // set by the plugin when the token is linked to Figma
}

/** A group of tokens. Usually: Primitives, Semantic, Component. Matches a Figma variable collection. */
export interface Collection {
  id: string
  name: string
  modes: Mode[]
  tokens: Token[]
}

/** One adjustable option on a component, mirroring Figma's component properties. */
export interface ComponentProperty {
  name: string                                   // e.g. "Size"
  kind: 'variant' | 'boolean' | 'text' | 'instance' // Figma: variant / boolean / text / instance swap
  options?: string[]                             // e.g. ["SM", "MD", "LG"] for variants
  defaultValue?: string | boolean
}

/** A component registered from Figma, e.g. Button. */
export interface ComponentSpec {
  id: string
  name: string
  category?: string        // e.g. "Basic", "Data entry"
  properties: ComponentProperty[]
  tokensUsed: string[]     // token names this component is bound to
  figmaKey?: string        // links this spec to the Figma component set
  description?: string
}

/** A saved, approved version of a design system (semantic versioning: 1.4.0). */
export interface Release {
  version: string
  createdAt: string        // date + time
  notes: string
  by: string
}

/** A whole design system, e.g. "Northwind Bank". */
export interface DesignSystem {
  id: string
  name: string
  client?: string
  basedOn?: 'ODS' | 'blank'
  collections: Collection[]
  components: ComponentSpec[]
  releases: Release[]
}

/**
 * Follows a token that points to another token until it reaches a real value.
 * Example: "{color.teal.500}" → "#0F766E".
 * Stops after 20 steps so a token pointing at itself can never freeze the app.
 */
export function resolveToken(
  value: TokenValue,
  modeId: string,
  lookup: (name: string) => Token | undefined
): TokenValue | undefined {
  let current: TokenValue | undefined = value
  for (let step = 0; step < 20; step++) {
    if (typeof current !== 'string' || !current.startsWith('{') || !current.endsWith('}')) return current
    const target = lookup(current.slice(1, -1).replaceAll('.', '/'))
    if (!target) return undefined
    current = target.values[modeId] ?? Object.values(target.values)[0]
  }
  return undefined
}
