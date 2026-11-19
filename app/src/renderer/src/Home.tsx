import { useMemo, useState, type CSSProperties } from 'react'
import type { DesignSystem } from '@oblivion/shared'
import { pickOblivionSystem, themeFrom, type Mode } from './theme'
import { Icon } from './icons'

// ─── helpers (all numbers come from the registered systems) ──
export const tokenCount = (ds: DesignSystem) => ds.collections.reduce((n, c) => n + c.tokens.length, 0)
export const themeCount = (ds: DesignSystem) => Math.max(1, ...ds.collections.filter((c) => c.kind === 'variables').map((c) => c.modes.length))
export const plural = (n: number, word: string) => `${n.toLocaleString()} ${word}${n === 1 ? '' : 's'}`
export const initials = (name: string) => name.replace(/\(.*?\)/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
export const ago = (iso?: string) => {
  if (!iso) return '–'
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs} h ago`
  const days = Math.round(hrs / 24)
  if (days === 1) return 'Yesterday'
  return days < 7 ? `${days} days ago` : new Date(iso).toLocaleDateString()
}
const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening' }
const version = (ds: DesignSystem) => ds.releases?.length ? 'v' + ds.releases[ds.releases.length - 1].version.replace(/^v/, '') : 'Draft'
// accent per design system: primary, info, warning, error…
const ACCENTS = ['--ui-primary', '--ui-info', '--ui-warning', '--ui-error', '--ui-text-toned']
export const accent = (i: number) => `var(${ACCENTS[i % ACCENTS.length]})`

// ─── Hero: greeting, Ask box, three stat cards ───────────────
function Hero({ systems, go }: { systems: DesignSystem[]; go: (v: string) => void }) {
  const components = systems.reduce((n, s) => n + s.components.length, 0)
  const suggestions = systems.length
    ? [`Create a dark theme for ${systems[0].name.split(' ')[0]}`, `Make ${systems[systems.length - 1].name.split(' ')[0]} buttons rounder`, 'Which components use --ui-primary?']
    : ['Create a dark theme', 'Make buttons rounder', 'Which components use primary?']
  return (
    <section className="box hero">
      <h1>{greeting()}, Praneeth</h1>
      <p className="lede">Change it once. Oblivion takes care of the rest.</p>

      <div className="ask" title="AI mode is coming soon">
        <div className="ask-row">
          <span className="ask-ic">{Icon.spark}</span>
          <span className="ask-ph">Ask Oblivion to change anything across your design systems…</span>
          <span className="soon">Coming soon</span>
          <button className="ask-go" disabled aria-label="Send">{Icon.arrowR}</button>
        </div>
        <div className="chips">{suggestions.map((s) => <span className="chip-s" key={s}>{s}</span>)}</div>
      </div>

      <div className="stats3">
        <button className="stat" onClick={() => go('systems')}>
          <span className="stat-top"><span><b>Design systems</b><small>Registered from Figma</small></span><span className="round">{Icon.arrowUR}</span></span>
          <span className="stat-val">{systems.length}</span>
        </button>
        <button className="stat" onClick={() => systems[0] && go(systems[0].id)}>
          <span className="stat-top"><span><b>Components</b><small>Across {plural(systems.length, 'system')}</small></span><span className="round">{Icon.arrowUR}</span></span>
          <span className="stat-val">{components.toLocaleString()}</span>
        </button>
        <div className="stat dim" title="Approvals arrive with editing">
          <span className="stat-top"><span><b>Approvals</b><small>Waiting for you</small></span><span className="round">{Icon.arrowUR}</span></span>
          <span className="stat-val">0<em>Coming soon</em></span>
        </div>
      </div>
    </section>
  )
}

// ─── Recent changes: built from what was registered ──────────
type Kind = 'Tokens' | 'Components' | 'Themes'
function RecentChanges({ systems, open }: { systems: DesignSystem[]; open: (id: string) => void }) {
  const [tab, setTab] = useState<'All' | Kind>('All')
  const rows = useMemo(() => systems.flatMap((s, i) => {
    const t = themeFrom(s)
    const when = s.source?.registeredAt
    return [
      { id: s.id + 't', ds: s, i, kind: 'Tokens' as Kind, when, swatch: <i className="sw-tile" style={{ background: t.dark['--ui-primary'] }} />,
        title: `${plural(tokenCount(s), 'token')} registered`, sub: `From Figma · ${s.source?.fileName ?? s.name}`, impact: [s.collections.length, 'collection'] as const },
      { id: s.id + 'c', ds: s, i, kind: 'Components' as Kind, when, swatch: <i className="sw-tile ic">{Icon.layers}</i>,
        title: `${plural(s.components.length, 'component')} registered`, sub: `From Figma · ${ago(when)}`, impact: [s.components.reduce((n, c) => n + c.variantCount, 0), 'variant'] as const },
      { id: s.id + 'm', ds: s, i, kind: 'Themes' as Kind, when, swatch: <i className="sw-tile split" style={{ '--a': t.light['--ui-bg'], '--b': t.dark['--ui-bg'] } as CSSProperties} />,
        title: `${plural(themeCount(s), 'theme')}: ${s.collections.flatMap((c) => c.kind === 'variables' && c.modes.length > 1 ? c.modes.map((m) => m.name) : []).slice(0, 2).join(' + ') || 'Default'}`, sub: `From Figma · ${ago(when)}`, impact: [themeCount(s), 'mode'] as const }
    ]
  }).sort((a, b) => (b.when ?? '').localeCompare(a.when ?? '')), [systems])
  const week = rows.filter((r) => r.when && Date.now() - new Date(r.when).getTime() < 7 * 864e5).length
  const shown = rows.filter((r) => tab === 'All' || r.kind === tab).slice(0, 6)

  return (
    <section className="box recent">
      <div className="sec-head">
        <div>
          <h3>Recent changes {week > 0 && <span className="count">{week} this week</span>}</h3>
          <p>Where each change reached, and what's pending</p>
        </div>
        <div className="tabs-s">{(['All', 'Tokens', 'Components', 'Themes'] as const).map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      </div>
      {shown.length ? (
        <table className="tbl">
          <thead><tr><th>Change</th><th>Design system</th><th>Impact</th><th className="r">Status</th></tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} onClick={() => open(r.ds.id)}>
                <td><div className="chg">{r.swatch}<div><b>{r.title}</b><small>{r.sub}</small></div></div></td>
                <td><span className="dsn"><i style={{ background: accent(r.i) }} />{r.ds.name}</span></td>
                <td><span className="imp"><b>{r.impact[0].toLocaleString()}</b><small>{r.impact[1]}{r.impact[0] === 1 ? '' : 's'}</small></span></td>
                <td className="r"><span className="status ok"><i />Registered</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="none">Nothing yet. Register a design system from the Figma plugin and it shows up here.</div>
      )}
    </section>
  )
}

// ─── Highlight card (tilted banner, like the reference) ──────
function Highlight({ systems }: { systems: DesignSystem[] }) {
  const tokens = systems.reduce((n, s) => n + tokenCount(s), 0)
  const latest = [...systems].sort((a, b) => (b.source?.registeredAt ?? '').localeCompare(a.source?.registeredAt ?? ''))[0]
  return (
    <section className="box hl">
      <div className="banner">
        <span className="b-ic"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeDasharray="34 10" transform="rotate(-50 12 12)" /></svg></span>
        <b>{tokens.toLocaleString()}</b><span>Tokens under control</span>
      </div>
      <div className="hl-row">
        <span className="hl-ic">{Icon.clock}</span>
        <b>{ago(latest?.source?.registeredAt)}</b>
        <span>Last registered<br />from Figma</span>
      </div>
    </section>
  )
}

// ─── Live preview ────────────────────────────────────────────
function LivePreview({ ds, open, appMode }: { ds?: DesignSystem; open: (id: string) => void; appMode: Mode }) {
  // starts in the opposite mode of the app, so you always see the other theme
  const [mode, setMode] = useState<Mode>(appMode === 'dark' ? 'light' : 'dark')
  const [on, setOn] = useState(true)
  const theme = useMemo(() => themeFrom(ds), [ds])
  const colors = mode === 'dark' ? theme.dark : theme.light
  const vars = { ...colors, '--ui-radius': `${theme.radius}px`, '--font-body': `'${theme.fontBody}', system-ui, sans-serif` } as CSSProperties
  return (
    <section className="box">
      <div className="sec-head">
        <div><h3>Live preview</h3><p>{ds ? `${ds.name} · ${version(ds)}` : 'Built-in theme'}</p></div>
        <div className="tabs-s sm">
          <button className={mode === 'light' ? 'on' : ''} onClick={() => setMode('light')}>Light</button>
          <button className={mode === 'dark' ? 'on' : ''} onClick={() => setMode('dark')}>Dark</button>
        </div>
      </div>
      <div className="pv" style={vars}>
        <div className="pv-row">
          <button className="pv-btn solid">Publish</button>
          <button className="pv-btn soft">Cancel</button>
          <button className="pv-btn outline">Details</button>
        </div>
        <label className="pv-label">Token name</label>
        <div className="pv-input">color/primary/bg<span className="caret" /></div>
        <div className="pv-row">
          <button className={`pv-toggle ${on ? 'on' : ''}`} onClick={() => setOn(!on)} aria-pressed={on} aria-label="Toggle"><i /></button>
          <span className="pv-badge ok">Synced</span><span className="pv-badge warn">Pending</span>
          <button className="pv-btn danger">Delete</button>
        </div>
      </div>
      <div className="tokens-line">
        <span><i style={{ background: colors['--ui-primary'] }} />--ui-primary <b>{colors['--ui-primary']}</b></span>
        <span><i className="rad" />radius <b>{theme.radius}px</b></span>
      </div>
      <div className="pv-foot">
        <button className="ghost" disabled title="Coming next">Open playground <em>Next</em></button>
        <button className="outline-btn" onClick={() => ds && open(ds.id)} disabled={!ds}>View tokens</button>
      </div>
    </section>
  )
}

// ─── Design systems list ─────────────────────────────────────
function Systems({ systems, open }: { systems: DesignSystem[]; open: (id: string) => void }) {
  const total = systems.reduce((n, s) => n + Math.max(1, s.components.length), 0)
  return (
    <section className="box">
      <div className="sec-head"><div><h3>Design systems</h3><p>Share of components, latest version</p></div></div>
      {systems.length > 0 && (
        <div className="seg-bar">{systems.map((s, i) => <i key={s.id} style={{ flex: Math.max(1, s.components.length) / total, background: accent(i) }} />)}</div>
      )}
      <div className="ds-list">
        {systems.length === 0 && <p className="none">No design systems yet.</p>}
        {systems.slice(0, 5).map((s, i) => (
          <button className="ds-row" key={s.id} onClick={() => open(s.id)}>
            <span className="av" style={{ color: accent(i), background: `color-mix(in srgb, ${accent(i)} 14%, transparent)` }}>{initials(s.name)}</span>
            <span className="ds-main"><b>{s.name}</b><small>{plural(s.components.length, 'component')} · {plural(themeCount(s), 'theme')}</small></span>
            <span className="ver">{version(s)}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

// ─── Home ────────────────────────────────────────────────────
export function Home({ systems, go, mode }: { systems: DesignSystem[]; go: (view: string) => void; mode: Mode }) {
  const preview = pickOblivionSystem(systems) ?? systems[0]
  return (
    <div className="home">
      <div className="h-left">
        <Hero systems={systems} go={go} />
        <RecentChanges systems={systems} open={go} />
      </div>
      <div className="h-right">
        <Highlight systems={systems} />
        <LivePreview ds={preview} open={go} appMode={mode} />
        <Systems systems={systems} open={go} />
      </div>
    </div>
  )
}

// ─── All design systems (sidebar → Design systems) ───────────
export function SystemsPage({ systems, open }: { systems: DesignSystem[]; open: (id: string) => void }) {
  return (
    <div className="view">
      <header className="vh"><div><h1>Design systems</h1><p>{plural(systems.length, 'system')} registered from Figma</p></div></header>
      <div className="sys-grid">
        {systems.map((s, i) => (
          <button className="box sys-card" key={s.id} onClick={() => open(s.id)}>
            <span className="sys-top"><span className="av" style={{ color: accent(i), background: `color-mix(in srgb, ${accent(i)} 14%, transparent)` }}>{initials(s.name)}</span><span className="ver">{version(s)}</span></span>
            <b>{s.name}</b>
            <small>Registered {ago(s.source?.registeredAt)}</small>
            <span className="sys-stats"><span><b>{tokenCount(s).toLocaleString()}</b>Tokens</span><span><b>{s.components.length}</b>Components</span><span><b>{themeCount(s)}</b>Themes</span></span>
          </button>
        ))}
      </div>
    </div>
  )
}
