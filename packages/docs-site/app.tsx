import React, {useEffect, useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as O from '../react/src';
import TOK from '../tokens/v29/tokens.json';
import {DEMOS} from './demos';
import {PATTERNS} from './patterns';
import FMAP from './figma-map.json';
const FIG = Object.values((FMAP as unknown as {components: Record<string, {name?: string; react: string; import: string; code: string; figma: {set: string; url: string}[]}>}).components);

type Page = {slug: string; title: string; group: string; category?: string; description?: string; variants?: number; html: string; headings: {id: string; label: string; depth: number}[]};
type Content = {pages: Page[]; categories: string[]};
const tok = TOK as unknown as {theme: Record<string, {light: string; dark: string; desc: string}>; scale: Record<string, {value: string}>; styles: Record<string, {family: string; weight: number; size: number; lineHeight: number}>};
const v = (n: string) => `var(--ob-${n.replace(/\//g, '-')})`;
const tidy = (s: string) => s.replace(/^[→⇢]\s*/, '');

const FOUNDATIONS = [
  {slug: 'colour', title: 'Colour'}, {slug: 'typography', title: 'Typography'}, {slug: 'spacing-and-size', title: 'Spacing and size'},
  {slug: 'radius-and-elevation', title: 'Radius and elevation'}, {slug: 'motion', title: 'Motion'}, {slug: 'charts', title: 'Chart colours'}, {slug: 'themes-and-density', title: 'Themes and density'},
];

function useHash() {
  const [h, setH] = useState(() => location.hash.slice(1) || 'overview');
  useEffect(() => { const f = () => { setH(location.hash.slice(1) || 'overview'); document.querySelector('.docs-main')?.scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return h;
}
const store = {get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, val: string) => { try { localStorage.setItem(k, val); } catch { /* ignore */ } }};

// ---------- foundations pages, all live from the CSS variables ----------
const Swatches: React.FC<{prefix: string}> = ({prefix}) => (
  <div className="sw-grid">
    {Object.entries(tok.theme).filter(([k]) => k.startsWith(prefix)).map(([k, t]) => (
      <div key={k} className="sw">
        <span className="sw__chip" style={{background: v(k)}} />
        <code>{k}</code>
        <span className="ob-muted">{tidy(t.light)} · {tidy(t.dark)}</span>
      </div>
    ))}
  </div>
);
const Foundation: React.FC<{slug: string}> = ({slug}) => {
  if (slug === 'colour') return (
    <>
      <p className="ob-lead">93 Theme colours, each with a Light and a Dark value. Components use these, never the palette directly. Switch theme and brand in the top bar: every swatch below changes with it.</p>
      {[['Accent', 'color/accent'], ['Actions', 'color/action'], ['Surfaces', 'color/surface'], ['Text', 'color/text'], ['Icons', 'color/icon'], ['Borders', 'color/border'], ['Feedback', 'color/feedback'], ['Focus, overlay, selection', 'color/focus'], ['', 'color/overlay'], ['', 'color/selection']].map(([t, p]) => (
        <section key={p}>{t && <h2>{t}</h2>}<Swatches prefix={p} /></section>
      ))}
    </>
  );
  if (slug === 'charts') return (
    <>
      <p className="ob-lead">20 chart tokens. Series 1 is always Oblivion green; more than six series group into “other”. Never use colour as the only signal.</p>
      <h2>Categorical</h2><Swatches prefix="color/chart/categorical" />
      <h2>Sequential</h2><div className="ramp">{[1, 2, 3, 4, 5].map((i) => <span key={i} style={{background: v(`color/chart/sequential/${i}`)}} />)}</div>
      <h2>Diverging</h2><div className="ramp">{['neg-2', 'neg-1', 'mid', 'pos-1', 'pos-2'].map((i) => <span key={i} style={{background: v(`color/chart/diverging/${i}`)}} />)}</div>
      <h2>Structure</h2><Swatches prefix="color/chart/grid" /><Swatches prefix="color/chart/axis" /><Swatches prefix="color/chart/label" />
    </>
  );
  if (slug === 'typography') return (
    <>
      <p className="ob-lead">12 text styles. Urbanist for display and large headings, Inter for interface text, JetBrains Mono for code. Use the class, never set size or weight by hand.</p>
      <div className="type-list">
        {Object.entries(tok.styles).filter(([k]) => k.startsWith('text/')).map(([k, s]) => (
          <div key={k} className="type-row">
            <div className={`ob-${k.replace(/\//g, '-')}`}>Consistent by design</div>
            <code>.ob-{k.replace(/\//g, '-')}</code>
            <span className="ob-muted">{s.family} · {s.weight} · {s.size}/{s.lineHeight}</span>
          </div>
        ))}
      </div>
    </>
  );
  if (slug === 'spacing-and-size') return (
    <>
      <p className="ob-lead">Inset is padding inside a component; gap is space between items. Both follow density: switch to Compact or Comfortable above.</p>
      {['space/inset', 'space/gap', 'size/control', 'size/icon', 'size/avatar'].map((p) => (
        <section key={p}><h2>{p}</h2>
          <div className="bars">{Object.keys(tok.scale).filter((k) => k.startsWith(p + '/')).map((k) => (
            <div key={k} className="bar-row"><code>{k}</code><span className="bar" style={{width: v(k), height: p.startsWith('size') ? v(k) : 14}} /></div>
          ))}</div>
        </section>
      ))}
    </>
  );
  if (slug === 'radius-and-elevation') return (
    <>
      <h2>Radius</h2>
      <div className="tiles">{Object.keys(tok.scale).filter((k) => k.startsWith('radius/')).map((k) => <div key={k} className="tile" style={{borderRadius: v(k)}}><code>{k}</code></div>)}</div>
      <h2>Elevation</h2>
      <div className="tiles">{['raised', 'floating', 'overlay'].map((e) => <div key={e} className="tile" style={{boxShadow: `var(--ob-elevation-${e})`, background: 'var(--ob-color-surface-raised)'}}><code>Oblivion/Elevation/{e}</code></div>)}</div>
    </>
  );
  if (slug === 'motion') {
    const E: Record<string, number[]> = {standard: [0.2, 0, 0, 1], enter: [0, 0, 0, 1], exit: [0.3, 0, 1, 1], emphasized: [0.16, 1, 0.3, 1]};
    return (
      <>
        <p className="ob-lead">Seven durations and five easings. Hover uses quick + standard; menus open with moderate + enter and close with quick + exit; dialogs use slow + emphasized. Reduced motion drops every duration to 0.</p>
        <div className="tiles">{Object.entries(E).map(([n, [a, b, c, d]]) => (
          <div key={n} className="tile tile--curve">
            <svg viewBox="-10 -10 120 120" width="120" height="120"><rect x="0" y="0" width="100" height="100" fill="none" stroke="var(--ob-color-border-subtle)" /><path d={`M0 100 C ${a * 100} ${100 - b * 100}, ${c * 100} ${100 - d * 100}, 100 0`} fill="none" stroke="var(--ob-color-accent-default)" strokeWidth="2.5" /></svg>
            <code>motion/easing/{n}</code><span className="ob-muted">cubic-bezier({a}, {b}, {c}, {d})</span>
            <div className="mover"><span style={{animationTimingFunction: v(`motion/easing/${n}`)}} /></div>
          </div>
        ))}</div>
        <h2>Durations</h2>
        <O.Table<{id: string; name: string; val: string}> columns={[{key: 'name', header: 'Token', render: (r) => <code>{r.name}</code>}, {key: 'val', header: 'Value'}]} rows={Object.entries(tok.scale).filter(([k]) => k.startsWith('motion/duration')).map(([k, s]) => ({id: k, name: k, val: tidy(s.value)}))} />
      </>
    );
  }
  return (
    <>
      <p className="ob-lead">Three switches on the root element change everything at once. Components never check them; they only read tokens.</p>
      <O.CodeField language="html" code={`<html data-theme="dark"     <!-- dark | light -->\n      data-brand="green"     <!-- green | blue | purple -->\n      data-density="default"> <!-- compact | default | comfortable -->`} />
      <div className="tiles" style={{marginTop: 24}}>
        {['green', 'blue', 'purple'].map((b) => (
          <div key={b} data-brand={b} className="tile" style={{alignItems: 'flex-start', gap: 10}}>
            <b style={{textTransform: 'capitalize'}}>{b}</b><O.Button size="sm">Release</O.Button><O.Switch checked onChange={() => {}} label="Synced" /><O.ProgressBar value={64} />
          </div>
        ))}
      </div>
    </>
  );
};

// ---------- overview ----------
const Overview = () => (
  <div className="overview">
    <div className="ob-eyebrow">Oblivion Design System</div>
    <h1 className="ob-text-display-large" style={{margin: 0}}>One system for every interface, written down so people and agents build the same way.</h1>
    <div className="stats">{[['90', 'components'], ['336', 'tokens'], ['11,798', 'variants'], ['999 × 6', 'icons'], ['3', 'brand themes'], ['13', 'agent guardrails']].map(([n, l]) => <div key={l}><b>{n}</b><span className="ob-muted">{l}</span></div>)}</div>
    <h2>Start</h2>
    <div className="ob-grid ob-grid--3">
      <O.PageCard href="#install" icon="⌘" title="Use it in code" description="Two CSS files and a React package. Switch theme, brand and density with three attributes." />
      <O.PageCard href="#colour" icon="◈" title="Foundations" description="Colour, type, spacing, radius, elevation, motion and chart colours, live." />
      <O.PageCard href="#rules-for-agents-and-people" icon="▣" title="For agents" description="The rulebook, 13 guardrails and the approval workflow every agent follows." />
    </div>
    <h2>Patterns</h2>
    <div className="ob-grid ob-grid--3">{PATTERNS.map((p) => <O.PageCard key={p.slug} href={`#${p.slug}`} title={p.title} description={p.note} />)}</div>
  </div>
);
const Install = () => (
  <>
    <p className="ob-lead">The tokens come from Figma; the components only read tokens. Change a value in Figma, rebuild the tokens, and every screen follows.</p>
    <h2>1 · Add the styles once</h2>
    <O.CodeField language="tsx" code={`import '@oblivion/tokens/oblivion.css';\nimport '@oblivion/react/styles.css';`} />
    <h2>2 · Use components with the same props as Figma</h2>
    <O.CodeField language="tsx" code={`import {Button, Dialog, TextField} from '@oblivion/react';\n\n<Button intent="danger" appearance="filled" size="md">Delete project</Button>`} />
    <h2>3 · Pick theme, brand and density</h2>
    <O.CodeField language="html" code={`<html data-theme="dark" data-brand="blue" data-density="compact">`} />
    <h2>4 · Rebuild tokens after a Figma change</h2>
    <O.CodeField language="bash" code={`cd packages/tokens/v29 && python3 build_tokens.py ../../../docs/skill/oblivion/OblivionTokens.md .`} />
  </>
);

// ---------- app ----------
function App() {
  const [content, setContent] = useState<Content | null>(null);
  const [err, setErr] = useState('');
  const route = useHash();
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => (store.get('ob-theme') as never) || 'system');
  const [brand, setBrand] = useState(() => store.get('ob-brand') || 'green');
  const [density, setDensity] = useState(() => store.get('ob-density') || 'default');
  const [cmd, setCmd] = useState(false);
  const [menu, setMenu] = useState(false);
  O.useCommandK(setCmd);
  useEffect(() => setMenu(false), [route]);
  useEffect(() => { const inl = (window as unknown as {__OB_CONTENT__?: Content}).__OB_CONTENT__; if (inl) { setContent(inl); return; } fetch('content.json').then((r) => r.json()).then(setContent).catch(() => setErr('The component docs could not load. Reload the page.')); }, []);
  useEffect(() => {
    const r = document.documentElement;
    if (theme === 'system') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', theme);
    r.setAttribute('data-brand', brand); r.setAttribute('data-density', density);
    store.set('ob-theme', theme); store.set('ob-brand', brand); store.set('ob-density', density);
  }, [theme, brand, density]);

  const comps = useMemo(() => (content?.pages ?? []).filter((p) => p.group === 'Components'), [content]);
  const page = content?.pages.find((p) => p.slug === route);
  const pattern = PATTERNS.find((p) => p.slug === route);
  const found = FOUNDATIONS.find((f) => f.slug === route);
  const nav = (slug: string, label: string, badge?: React.ReactNode) => ({label, href: `#${slug}`, active: route === slug, badge});
  const sections = [
    {title: 'Start', items: [nav('overview', 'Overview'), nav('install', 'Install')]},
    {title: 'Foundations', items: [...FOUNDATIONS.map((f) => nav(f.slug, f.title)), nav('token-reference', 'Token reference')]},
    ...(content?.categories ?? []).map((c) => ({title: c, items: comps.filter((p) => p.category === c).map((p) => nav(p.slug, p.title))})),
    {title: 'Patterns', items: PATTERNS.map((p) => nav(p.slug, p.title))},
    {title: 'Agents', items: [nav('rules-for-agents-and-people', 'Rules and guardrails')]},
  ];
  const commands = [
    ...FOUNDATIONS.map((f) => ({id: f.slug, group: 'Foundations', label: f.title, onRun: () => { location.hash = f.slug; }})),
    ...comps.map((p) => ({id: p.slug, group: 'Components', label: p.title, onRun: () => { location.hash = p.slug; }})),
    ...PATTERNS.map((p) => ({id: p.slug, group: 'Patterns', label: p.title, onRun: () => { location.hash = p.slug; }})),
    ...(['green', 'blue', 'purple'] as const).map((b) => ({id: 'brand-' + b, group: 'Theme', label: `Brand: ${b}`, onRun: () => setBrand(b)})),
  ];
  const title = page?.title ?? pattern?.title ?? found?.title ?? (route === 'install' ? 'Install' : route === 'overview' ? '' : 'Not found');
  const Demo = page && DEMOS[page.title];
  return (
    <div className={menu ? 'docs docs--nav' : 'docs'}>
      <O.TopBar
        className="docs-top"
        brand={<span style={{display: 'flex', alignItems: 'center', gap: 8}}><button type="button" className="ob-icon-btn docs-menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button><a href="#overview" className="docs-brand"><svg width="22" height="22" viewBox="0 0 64 64" aria-hidden><path d="M 38.8 14.2 A 20 20 0 1 1 25.2 14.2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /><circle cx="32" cy="33" r="6.5" fill="var(--ob-color-accent-default)" /></svg>Oblivion</a></span>}
        actions={<>
          <O.SearchButton onClick={() => setCmd(true)} label="Search docs" />
          <div role="radiogroup" aria-label="Brand" className="ob-segment">{['green', 'blue', 'purple'].map((b) => <button key={b} type="button" role="radio" aria-checked={brand === b} aria-label={b} className="ob-segment__opt" onClick={() => setBrand(b)}><span className="brand-dot" data-brand={b} /></button>)}</div>
          <select aria-label="Density" className="docs-select" value={density} onChange={(e) => setDensity(e.target.value)}><option value="compact">Compact</option><option value="default">Default</option><option value="comfortable">Comfortable</option></select>
          <O.ThemeSwitcher value={theme} onChange={setTheme} />
        </>}
      />
      <div className="docs-body">
        <O.Sidebar className="docs-side" sections={sections} />
        <main className="docs-main">
          <div className="docs-content">
            {err && <O.Alert intent="danger" title={err} />}
            {title && (
              <header className="docs-head">
                {page?.category && <div className="ob-eyebrow">{page.category}</div>}
                <h1 className="ob-text-display-medium">{title}</h1>
                {page?.description && <p className="ob-lead">{page.description}{page.variants ? ` ${page.variants.toLocaleString()} variants in Figma.` : ''}</p>}
                {pattern && <p className="ob-lead">{pattern.note}</p>}
                {page && (() => { const f = FIG.find((x) => x.name === page.title); return f ? (
                  <div className="docs-links">
                    <a className="ob-btn ob-i-neutral ob-a-outlined ob-btn--sm" href={f.figma[0].url} target="_blank" rel="noreferrer">Open in Figma{f.figma.length > 1 ? ` (${f.figma.length} sets)` : ''}</a>
                    <a className="ob-btn ob-i-neutral ob-a-outlined ob-btn--sm" href={f.code} target="_blank" rel="noreferrer">View code</a>
                    <code className="docs-import">{f.import}</code>
                  </div>) : null; })()}
              </header>
            )}
            {route === 'overview' && <Overview />}
            {route === 'install' && <Install />}
            {found && <Foundation slug={found.slug} />}
            {pattern && <pattern.render />}
            {Demo && <section className="demo"><div className="demo__label">Live · React</div><div className="demo__stage"><Demo /></div></section>}
            {page && <article className="prose" dangerouslySetInnerHTML={{__html: page.html}} />}
            {!content && !err && route !== 'overview' && route !== 'install' && !found && !pattern && <O.Skeleton height={200} shape="rect" />}
          </div>
          {page && page.headings.length > 2 && <div className="docs-toc" onClickCapture={(e) => { const a = (e.target as HTMLElement).closest('a'); if (a && a.getAttribute('href')?.startsWith('#')) { e.preventDefault(); document.getElementById(a.getAttribute('href')!.slice(1))?.scrollIntoView({behavior: 'smooth', block: 'start'}); } }}><O.TableOfContents items={page.headings.slice(0, 30)} /></div>}
        </main>
      </div>
      <O.CommandPalette open={cmd} onClose={() => setCmd(false)} commands={commands} placeholder="Search components, foundations, patterns…" />
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
