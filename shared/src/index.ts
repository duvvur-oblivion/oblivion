// ─────────────────────────────────────────────────────────────
// Oblivion shared rules
// These describe what a design system looks like inside Oblivion.
// Both the desktop app and the Figma plugin follow them, so they
// always agree with each other.
// ─────────────────────────────────────────────────────────────

/** Kinds of tokens. The first four match Figma variable types; the last two come from Figma styles. */
export type TokenType = 'color' | 'number' | 'string' | 'boolean' | 'typography' | 'effect'

/** A raw value ("#0F766E", 16) or a pointer to another token, written "{color/teal/500}". */
export type TokenValue = string | number | boolean

/** A theme, e.g. Light, Dark. In Figma these are variable "modes". */
export interface Mode {
  id: string
  name: string
}

/** One design token, e.g. "color/primary/bg". It can have a different value per mode. */
export interface Token {
  id: string
  name: string
  type: TokenType
  values: Record<string, TokenValue> // modeId → value
  description?: string
  figmaVariableId?: string
}

/** A group of tokens (Primitives, Semantic…). Matches a Figma variable collection. */
export interface Collection {
  id: string
  name: string
  kind: 'variables' | 'styles'
  modes: Mode[]
  tokens: Token[]
}

/** One adjustable option on a component, mirroring Figma's component properties. */
export interface ComponentProperty {
  name: string
  kind: 'variant' | 'boolean' | 'text' | 'instance'
  options?: string[]
  defaultValue?: string | boolean
}

/** A component registered from Figma, e.g. Button. */
export interface ComponentSpec {
  id: string
  name: string
  category?: string
  properties: ComponentProperty[]
  variantCount: number
  tokensUsed: string[]
  figmaKey?: string
  description?: string
}

/** A saved, approved version (semantic versioning: 1.4.0). */
export interface Release {
  version: string
  createdAt: string
  notes: string
  by: string
}

/** Where a design system came from. */
export interface Source {
  tool: 'figma'
  fileName: string
  fileKey?: string | null
  registeredAt: string
}

/** A whole design system, e.g. "Northwind Bank". */
export interface DesignSystem {
  id: string
  name: string
  client?: string
  basedOn?: 'ODS' | 'blank'
  source?: Source
  collections: Collection[]
  components: ComponentSpec[]
  releases: Release[]
}

/**
 * Follows a token that points to another token until it reaches a real value.
 * Example: "{color/teal/500}" → "#0F766E".
 * Stops after 20 steps so a token pointing at itself can never freeze the app.
 */
export function resolveToken(
  value: TokenValue,
  modeId: string,
  lookup: (name: string) => Token | undefined
): TokenValue | undefined {
  let current: TokenValue | undefined = value
  for (let step = 0; step < 20; step++) {
    if (!isAlias(current)) return current
    const target = lookup((current as string).slice(1, -1))
    if (!target) return undefined
    current = target.values[modeId] ?? Object.values(target.values)[0]
  }
  return undefined
}

export function isAlias(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('{') && value.endsWith('}')
}

// ─────────────────────────────────────────────────────────────
// What the Figma plugin sends when you click Register
// ─────────────────────────────────────────────────────────────

export interface FigmaRegisterPayload {
  plugin: 'oblivion'
  version: 1
  fileName: string
  fileKey?: string | null
  registeredAt: string
  collections: {
    id: string
    name: string
    modes: { id: string; name: string }[]
    variables: {
      id: string
      name: string
      type: 'COLOR' | 'FLOAT' | 'STRING' | 'BOOLEAN'
      description: string
      values: Record<string, string | number | boolean | { alias: string | null }>
    }[]
  }[]
  styles: {
    paint: { id: string; name: string; value: string; description: string }[]
    text: { id: string; name: string; value: string; description: string }[]
    effect: { id: string; name: string; value: string; description: string }[]
  }
  components: {
    id: string
    key: string
    name: string
    page: string
    description: string
    properties: { name: string; type: string; defaultValue?: string | boolean; options?: string[] }[]
    variantCount: number
    tokensUsed: string[]
  }[]
}

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'design-system'

const typeMap: Record<string, TokenType> = { COLOR: 'color', FLOAT: 'number', STRING: 'string', BOOLEAN: 'boolean' }
const kindMap: Record<string, ComponentProperty['kind']> = {
  VARIANT: 'variant', BOOLEAN: 'boolean', TEXT: 'text', INSTANCE_SWAP: 'instance'
}

/** Turns what the plugin sends into an Oblivion design system. */
export function fromFigma(p: FigmaRegisterPayload, previous?: DesignSystem): DesignSystem {
  if (!p || p.plugin !== 'oblivion') throw new Error('This data did not come from the Oblivion plugin.')

  const collections: Collection[] = p.collections.map((c) => ({
    id: c.id,
    name: c.name,
    kind: 'variables',
    modes: c.modes,
    tokens: c.variables.map((v) => ({
      id: v.id,
      name: v.name,
      type: typeMap[v.type] ?? 'string',
      description: v.description || undefined,
      figmaVariableId: v.id,
      values: Object.fromEntries(
        Object.entries(v.values).map(([mode, val]) => [
          mode,
          typeof val === 'object' && val !== null ? (val.alias ? `{${val.alias}}` : '(missing link)') : val
        ])
      )
    }))
  }))

  const styleGroup = (name: string, type: TokenType, items: FigmaRegisterPayload['styles']['paint']) => {
    if (!items.length) return
    collections.push({
      id: `styles-${type}`,
      name,
      kind: 'styles',
      modes: [{ id: 'default', name: 'Default' }],
      tokens: items.map((s) => ({
        id: s.id, name: s.name, type, description: s.description || undefined, values: { default: s.value }
      }))
    })
  }
  styleGroup('Colour styles', 'color', p.styles.paint)
  styleGroup('Text styles', 'typography', p.styles.text)
  styleGroup('Effect styles', 'effect', p.styles.effect)

  return {
    id: previous?.id ?? slug(p.fileName),
    name: previous?.name ?? p.fileName,
    client: previous?.client,
    basedOn: previous?.basedOn,
    source: { tool: 'figma', fileName: p.fileName, fileKey: p.fileKey, registeredAt: p.registeredAt },
    collections,
    components: p.components.map((c) => ({
      id: c.id,
      name: c.name,
      category: c.page,
      description: c.description || undefined,
      figmaKey: c.key,
      variantCount: c.variantCount,
      tokensUsed: c.tokensUsed,
      properties: c.properties.map((pr) => ({
        name: pr.name,
        kind: kindMap[pr.type] ?? 'text',
        options: pr.options,
        defaultValue: pr.defaultValue
      }))
    })),
    releases: previous?.releases ?? []
  }
}
