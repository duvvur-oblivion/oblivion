import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { isAlias, resolveToken, type Collection, type DesignSystem, type Token } from '@oblivion/shared'
import { applyTheme, pickOblivionSystem, savedMode, saveMode, themeFrom, type Mode } from './theme'
import { Home, SystemsPage, accent, initials } from './Home'
import { Icon, Mark as LogoMark } from './icons'
import './home.css'

// ─── Small pieces ────────────────────────────────────────────

function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="glow">
      <circle cx="12" cy="12" r="8" fill="none" style={{ stroke: 'var(--ui-text-highlighted)' }} strokeWidth="2.2"
        strokeDasharray="40 10.3" transform="rotate(-50 12 12)" />
      <circle cx="12" cy="12" r="2.6" style={{ fill: 'var(--ui-primary)' }} />
    </svg>
  )
}

const tokenCount = (ds: DesignSystem) => ds.collections.reduce((n, c) => n + c.tokens.length, 0)
const modeCount = (ds: DesignSystem) =>
  Math.max(0, ...ds.collections.filter((c) => c.kind === 'variables').map((c) => c.modes.length))
const timeAgo = (iso?: string) => {
  if (!iso) return ''
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  return hrs < 24 ? `${hrs} h ago` : new Date(iso).toLocaleDateString()
}
const looksLikeColor = (v: unknown) =>
  typeof v === 'string' && (/^#([0-9a-f]{3,8})$/i.test(v) || v.startsWith('rgb') || v.startsWith('hsl'))

// ─── Empty state ─────────────────────────────────────────────

function Empty({ listening }: { listening: boolean | null }) {
  const steps = [
    'Open your design system file in the Figma desktop app',
    'Plugins → Development → Oblivion',
    'Click Register. It appears here instantly'
  ]
  return (
    <div className="empty">
      <section className="node">
        <div className="brand">
          <Mark size={44} />
          <div>
            <h1>Register your first design system</h1>
            <p>Oblivion reads your tokens, themes and components straight from Figma.</p>
          </div>
        </div>
        <div className="list">
          {steps.map((s, i) => (
            <div className="row" key={s}>
              <span><b className="num">{i + 1}</b>{s}</span>
            </div>
          ))}
        </div>
        <p className="foot">
          <span className={`dot ${listening ? 'on' : 'off'}`} />
          {listening === null ? 'Starting…' : listening ? 'Listening for the Figma plugin' : 'Not listening: is Oblivion open twice?'}
        </p>
      </section>
    </div>
  )
}

// ─── Tokens ──────────────────────────────────────────────────

function Value({ token, modeId, lookup }: { token: Token; modeId: string; lookup: (n: string) => Token | undefined }) {
  const raw = token.values[modeId] ?? Object.values(token.values)[0]
  const resolved = resolveToken(raw, modeId, lookup)
  const color = looksLikeColor(resolved) ? (resolved as string) : null
  return (
    <span className="val">
      {color && <i className="sw" style={{ background: color }} />}
      {isAlias(raw) ? (
        <><span className="alias">{(raw as string).slice(1, -1)}</span>{color && <span className="hex">{color}</span>}</>
      ) : (
        <span>{String(raw)}</span>
      )}
    </span>
  )
}

function CollectionCard({ c, query, lookup }: { c: Collection; query: string; lookup: (n: string) => Token | undefined }) {
  const tokens = c.tokens.filter((t) => t.name.toLowerCase().includes(query))
  const [limit, setLimit] = useState(200)
  if (!tokens.length) return null
  return (
    <section className="panel">
      <header className="ph">
        <div>
          <h3>{c.name}</h3>
          <p>{c.tokens.length} tokens · {c.modes.map((m) => m.name).join(' · ')}</p>
        </div>
        <span className="chip">{c.kind === 'variables' ? 'Variables' : 'Styles'}</span>
      </header>
      <table>
        <thead>
          <tr><th>Token</th>{c.modes.map((m) => <th key={m.id}>{m.name}</th>)}</tr>
        </thead>
        <tbody>
          {tokens.slice(0, limit).map((t) => (
            <tr key={t.id}>
              <td className="tn">{t.name}</td>
              {c.modes.map((m) => <td key={m.id}><Value token={t} modeId={m.id} lookup={lookup} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {tokens.length > limit && (
        <button className="more" onClick={() => setLimit(limit + 400)}>Show more ({tokens.length - limit} left)</button>
      )}
    </section>
  )
}

// ─── Components ──────────────────────────────────────────────

function Components({ ds, query }: { ds: DesignSystem; query: string }) {
  const list = ds.components.filter(
    (c) => c.name.toLowerCase().includes(query) || (c.category ?? '').toLowerCase().includes(query)
  )
  if (!list.length) return <p className="muted pad">No components match.</p>
  return (
    <div className="grid">
      {list.map((c) => (
        <article className="card" key={c.id}>
          <div className="ch">
            <b>{c.name}</b>
            <small>{c.category} · {c.variantCount} variant{c.variantCount === 1 ? '' : 's'}</small>
          </div>
          <div className="props">
            {c.properties.length === 0 && <span className="muted small">No properties</span>}
            {c.properties.map((p) => (
              <span className="prop" key={p.name} title={p.options?.join(', ')}>
                <em>{p.kind}</em>{p.name}{p.options ? ` · ${p.options.length}` : ''}
              </span>
            ))}
          </div>
          <div className="cf">{c.tokensUsed.length} token{c.tokensUsed.length === 1 ? '' : 's'} bound</div>
        </article>
      ))}
    </div>
  )
}

// ─── One design system ───────────────────────────────────────

function SystemView({ ds, query }: { ds: DesignSystem; query: string }) {
  const [tab, setTab] = useState<'tokens' | 'components'>('tokens')
  const byName = useMemo(() => {
    const m = new Map<string, Token>()
    ds.collections.forEach((c) => c.tokens.forEach((t) => m.set(t.name, t)))
    return m
  }, [ds])
  const lookup = (n: string) => byName.get(n)
  const q = query.trim().toLowerCase()

  return (
    <div className="view">
      <header className="vh">
        <div>
          <h1>{ds.name}</h1>
          <p>Registered from Figma · {timeAgo(ds.source?.registeredAt)}</p>
        </div>
        <div className="stats">
          <div><b>{tokenCount(ds)}</b><span>Tokens</span></div>
          <div><b>{modeCount(ds) || '–'}</b><span>Themes</span></div>
          <div><b>{ds.components.length}</b><span>Components</span></div>
        </div>
      </header>
      <div className="bar">
        <div className="tabs">
          <button className={tab === 'tokens' ? 'on' : ''} onClick={() => setTab('tokens')}>Tokens</button>
          <button className={tab === 'components' ? 'on' : ''} onClick={() => setTab('components')}>Components</button>
        </div>
        {query.trim() && <span className="filtering">Showing matches for “{query.trim()}”</span>}
      </div>
      {tab === 'tokens' ? (
        ds.collections.length ? (
          ds.collections.map((c) => <CollectionCard key={c.id} c={c} query={q} lookup={lookup} />)
        ) : (
          <p className="muted pad">This file has no variables or styles yet.</p>
        )
      ) : (
        <Components ds={ds} query={q} />
      )}
    </div>
  )
}

// ─── The app ─────────────────────────────────────────────────

type NavItem = { id: string; label: string; icon: ReactNode; badge?: number; soon?: boolean }

export function App() {
  const [systems, setSystems] = useState<DesignSystem[]>([])
  const [selected, setSelected] = useState<string>('home')
  const [listening, setListening] = useState<boolean | null>(null)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const load = () => window.oblivion.listSystems().then((list) => { setSystems(list); return list })
    load()
    window.oblivion.bridgeStatus().then((s) => setListening(s.listening))
    const t = setTimeout(() => window.oblivion.bridgeStatus().then((s) => setListening(s.listening)), 1500)
    const off = window.oblivion.onSystemsChanged((id) => { load(); setSelected(id) })
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); searchRef.current?.focus() } }
    window.addEventListener('keydown', key)
    return () => { off(); clearTimeout(t); window.removeEventListener('keydown', key) }
  }, [])

  const current = systems.find((s) => s.id === selected)

  // The app's own look comes from the registered Oblivion DS (Light / Dark)
  const [mode, setMode] = useState<Mode>(savedMode())
  const theme = useMemo(() => themeFrom(pickOblivionSystem(systems)), [systems])
  useEffect(() => { applyTheme(theme, mode); saveMode(mode) }, [theme, mode])

  const latest = [...systems].sort((a, b) => (b.source?.registeredAt ?? '').localeCompare(a.source?.registeredAt ?? ''))[0]
  const workspace: NavItem[] = [
    { id: 'home', label: 'Home', icon: Icon.home },
    { id: 'systems', label: 'Design systems', icon: Icon.layers, badge: systems.length || undefined },
    { id: 'approvals', label: 'Approvals', icon: Icon.check, soon: true },
    { id: 'versions', label: 'Versions', icon: Icon.clock, soon: true }
  ]
  const navBtn = (n: NavItem) => (
    <button key={n.id} className={`nav ${selected === n.id ? 'on' : ''} ${n.soon ? 'soon-nav' : ''}`} disabled={n.soon} title={n.soon ? 'Coming soon' : undefined} onClick={() => setSelected(n.id)}>
      {n.icon}<span className="nm">{n.label}</span>
      {n.badge !== undefined && <span className="badge">{n.badge}</span>}
      {n.soon && <span className="soon-tag">Soon</span>}
    </button>
  )
  const search = (e: FormEvent) => {
    e.preventDefault()
    if (!current && systems[0]) setSelected(systems[0].id)
  }

  return (
    <div className="shell">
      <div className="titlebar" />
      <aside className="side">
        <div className="logo"><span className="logo-box"><LogoMark size={22} /></span><b>Oblivion</b></div>
        <button className="ask-btn" onClick={() => setSelected('home')} title="AI mode is coming soon">{Icon.spark}Ask Oblivion</button>

        <div className="sec">WORKSPACE</div>
        {workspace.map(navBtn)}

        <div className="sec">LIBRARY</div>
        {systems.length === 0 && <p className="side-empty">Nothing registered yet</p>}
        {systems.map((s, i) => (
          <button key={s.id} className={`nav ${s.id === selected ? 'on' : ''}`} onClick={() => setSelected(s.id)} title={s.name}>
            <span className="lib-av" style={{ color: accent(i) }}>{initials(s.name)}</span><span className="nm">{s.name}</span>
          </button>
        ))}

        <div className="sec">ORGANISATION</div>
        {navBtn({ id: 'settings', label: 'Settings', icon: Icon.gear, soon: true })}

        <div className="sync-card">
          <div className="sync-top">
            <span className="sync-name">{Icon.figma}Figma sync</span>
            <span className={`live ${listening ? 'on' : ''}`}><i />{listening ? 'Live' : 'Off'}</span>
          </div>
          <div className="sync-bar"><i style={{ width: systems.length ? '100%' : '0%' }} /></div>
          <p>{systems.length ? `${systems.length} of ${systems.length} library file${systems.length === 1 ? '' : 's'} up to date` : 'No library files yet'}{latest && <> · {timeAgo(latest.source?.registeredAt)}</>}</p>
          <button className="sync-link" onClick={() => window.oblivion.revealSystemsFolder()}>{Icon.folder}Show files</button>
        </div>
      </aside>

      <main className="main">
        <header className="top">
          <form className="top-search" onSubmit={search}>
            {Icon.search}
            <input ref={searchRef} placeholder="Search tokens, components…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <kbd>⌘K</kbd>
          </form>
          <div className="top-right">
            <div className="theme-toggle" role="group" aria-label="Theme" title={theme.source ? `Styled by ${theme.source} tokens` : 'Built-in theme'}>
              <button className={mode === 'dark' ? 'on' : ''} onClick={() => setMode('dark')} aria-label="Dark">{Icon.moon}</button>
              <button className={mode === 'light' ? 'on' : ''} onClick={() => setMode('light')} aria-label="Light">{Icon.sun}</button>
            </div>
            <button className="icon-btn" title="Notifications · coming soon">{Icon.bell}</button>
            <button className="icon-btn" title="Settings · coming soon">{Icon.gear}</button>
            <span className="avatar">PD</span>
          </div>
        </header>
        <div className="content">
          {selected === 'home' ? <Home systems={systems} go={setSelected} mode={mode} />
            : selected === 'systems' ? (systems.length ? <SystemsPage systems={systems} open={setSelected} /> : <Empty listening={listening} />)
            : current ? <SystemView ds={current} query={query} /> : <Empty listening={listening} />}
        </div>
      </main>
    </div>
  )
}
