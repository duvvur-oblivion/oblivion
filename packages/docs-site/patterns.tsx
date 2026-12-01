import React, {useState} from 'react';
import * as O from '../react/src';

// Patterns: whole screens built only from Oblivion components and tokens.
// The scenario is Oblivion's own product: one studio running design systems for several clients.

const Frame: React.FC<{children: React.ReactNode; height?: number}> = ({children, height = 640}) => (
  <div className="pattern-frame" style={{height}}>{children}</div>
);

// ---------- 1 · Sign in ----------
const SignIn = () => (
  <Frame>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%'}}>
      <div style={{display: 'grid', placeItems: 'center', background: 'var(--ob-color-surface-canvas)'}}><O.SignInForm onSubmit={() => {}} signUpHref="#" providers={<O.Button appearance="outlined" intent="neutral" size="lg">Continue with Figma</O.Button>} /></div>
      <div style={{background: 'var(--ob-color-surface-sunken)', borderLeft: '1px solid var(--ob-color-border-subtle)', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 16}}>
        <O.Badge intent="primary" dot>3 clients in sync</O.Badge>
        <div className="ob-text-heading-large">Change it once. Every client file follows.</div>
        <O.AvatarGroup people={['Northwind', 'Helix', 'Cartly'].map((n) => ({name: n}))} />
      </div>
    </div>
  </Frame>
);

// ---------- 2 · Account settings ----------
const AccountSettings = () => {
  const [n, setN] = useState({releases: true, comments: true, weekly: false});
  return (
    <Frame>
      <div style={{display: 'flex', height: '100%'}}>
        <O.Sidebar header={<b>Account</b>} sections={[{items: [{label: 'Profile', active: true}, {label: 'Notifications'}, {label: 'Security'}, {label: 'Connected files', badge: 3}]}]} />
        <div style={{flex: 1, overflow: 'auto', padding: 32, display: 'grid', gap: 24, alignContent: 'start', maxWidth: 720}}>
          <O.PageHeader title="Profile" description="Your name appears on every release you approve." />
          <div style={{display: 'flex', gap: 16, alignItems: 'center'}}><O.Avatar size="xl" name="Praneeth Duvvur" /><O.Button appearance="outlined" intent="neutral" size="sm">Change photo</O.Button></div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}><O.TextField label="Name" defaultValue="Praneeth Duvvur" /><O.TextField label="Role" defaultValue="Design lead" /></div>
          <O.Divider />
          <div className="ob-text-heading-small">Notify me when</div>
          <O.Switch checked={n.releases} onChange={(v) => setN({...n, releases: v})} label="A release waits for my approval" />
          <O.Switch checked={n.comments} onChange={(v) => setN({...n, comments: v})} label="Someone comments on a proposed change" />
          <O.Switch checked={n.weekly} onChange={(v) => setN({...n, weekly: v})} label="Weekly drift report (detached instances, raw values)" />
          <div style={{display: 'flex', gap: 8, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--ob-color-border-subtle)'}}><O.Button appearance="ghost" intent="neutral">Discard</O.Button><O.Button>Save changes</O.Button></div>
        </div>
      </div>
    </Frame>
  );
};

// ---------- 3 · Dashboard ----------
const bars = [{k: 'Northwind', v: 42}, {k: 'Helix', v: 18}, {k: 'Cartly', v: 27}, {k: 'Oblivion', v: 90}];
const Dashboard = () => (
  <Frame height={700}>
    <div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
      <O.TopBar brand={<b>Studio overview</b>} actions={<O.SearchButton />} />
      <div style={{padding: 28, display: 'grid', gap: 20, overflow: 'auto'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16}}>
          {[['Clients', '3', 'all in sync'], ['Pending approvals', '2', 'oldest: 2 days'], ['Detached instances', '0', 'down from 14'], ['Contrast issues', '0', 'Light and Dark']].map(([k, v, s]) => (
            <O.Card key={k} elevation="flat"><span className="ob-muted" style={{fontSize: 13}}>{k}</span><span className="ob-text-display-medium" style={{fontVariantNumeric: 'tabular-nums'}}>{v}</span><span className="ob-muted" style={{fontSize: 12}}>{s}</span></O.Card>
          ))}
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16}}>
          <O.Panel title="Components changed in the last release">
            <svg viewBox="0 0 420 180" width="100%" role="img" aria-label="Components changed per client">
              {[0, 30, 60, 90].map((t) => <g key={t}><line x1="70" x2="410" y1={160 - t * 1.5} y2={160 - t * 1.5} stroke="var(--ob-color-chart-grid)" /><text x="62" y={164 - t * 1.5} textAnchor="end" fontSize="11" fill="var(--ob-color-chart-label)">{t}</text></g>)}
              {bars.map((b, i) => <g key={b.k}><rect x={90 + i * 80} y={160 - b.v * 1.5} width="44" height={b.v * 1.5} rx="4" fill={`var(--ob-color-chart-categorical-${i + 1})`} /><text x={112 + i * 80} y="176" textAnchor="middle" fontSize="11" fill="var(--ob-color-chart-label)">{b.k}</text><text x={112 + i * 80} y={154 - b.v * 1.5} textAnchor="middle" fontSize="11" fill="var(--ob-color-text-primary)">{b.v}</text></g>)}
            </svg>
          </O.Panel>
          <O.Panel title="Activity"><O.Timeline items={[{title: 'Helix v1.8.2 released', time: '2 h ago', intent: 'success'}, {title: 'Northwind rebrand proposed', time: 'yesterday', intent: 'warning', description: 'Waiting for approval'}, {title: 'Cartly synced', time: 'Mon'}]} /></O.Panel>
        </div>
      </div>
    </div>
  </Frame>
);

// ---------- 4 · Empty states ----------
const Empty: React.FC<{icon: string; title: string; text: string; action: React.ReactNode}> = ({icon, title, text, action}) => (
  <div style={{display: 'grid', justifyItems: 'center', textAlign: 'center', gap: 10, padding: '40px 24px', border: '1px dashed var(--ob-color-border-default)', borderRadius: 'var(--ob-radius-card)'}}>
    <span className="ob-pagecard__icon" style={{width: 48, height: 48, fontSize: 20}}>{icon}</span>
    <b className="ob-text-heading-small">{title}</b>
    <span className="ob-muted" style={{maxWidth: 300, fontSize: 14}}>{text}</span>
    {action}
  </div>
);
const EmptyStates = () => (
  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16}}>
    <Empty icon="+" title="No clients yet" text="Duplicate Oblivion for your first client. It starts with all 336 tokens." action={<O.Button>Add a client</O.Button>} />
    <Empty icon="⌕" title="No token called “brand-blue”" text="Try “brand/accent”, or ask for a new token. Nothing is added until someone approves it." action={<O.Button appearance="outlined" intent="neutral">Request a token</O.Button>} />
    <Empty icon="!" title="Figma file not reachable" text="The plugin lost the connection. Your changes are saved in the draft." action={<O.Button appearance="outlined" intent="warning">Reconnect</O.Button>} />
  </div>
);

// ---------- 5 · Review queue (data table) ----------
type Change = {id: string; token: string; client: string; from: string; to: string; risk: string};
const CH: Change[] = [
  {id: '1', token: 'color/accent/default', client: 'Northwind', from: 'green/81', to: 'teal/79', risk: 'low'},
  {id: '2', token: 'color/focus/ring', client: 'Northwind', from: 'green/81', to: 'teal/79', risk: 'low'},
  {id: '3', token: 'radius/control', client: 'Helix', from: '8', to: '12', risk: 'medium'},
  {id: '4', token: 'color/chart/categorical/3', client: 'Cartly', from: 'amber/81', to: 'amber/56', risk: 'high'},
];
const ReviewQueue = () => {
  const [sel, setSel] = useState(new Set<string>(['1', '2']));
  const [page, setPage] = useState(1);
  return (
    <Frame>
      <div style={{padding: 28, display: 'grid', gap: 16, alignContent: 'start'}}>
        <div style={{display: 'flex', alignItems: 'end', gap: 12}}>
          <O.PageHeader title="Review queue" description="Proposed by agents and people. Nothing ships until approved." />
          <div style={{marginLeft: 'auto'}}><O.Tabs appearance="pill" items={[{id: 'p', label: 'Pending', badge: 4}, {id: 'd', label: 'Done'}]} /></div>
        </div>
        {sel.size > 0 && (
          <div className="ob-toolbar" style={{width: '100%', justifyContent: 'space-between'}}>
            <span style={{padding: '0 8px', fontSize: 14}}>{sel.size} selected</span>
            <div style={{display: 'flex', gap: 6}}><O.Button size="sm" appearance="ghost" intent="neutral">Request changes</O.Button><O.Button size="sm">Approve {sel.size}</O.Button></div>
          </div>
        )}
        <O.Table<Change> selectable selected={sel} onSelect={setSel} rows={CH} columns={[
          {key: 'token', header: 'Token', sortable: true, render: (r) => <code>{r.token}</code>},
          {key: 'client', header: 'Client', sortable: true},
          {key: 'from', header: 'Change', render: (r) => <span>{r.from} → <b>{r.to}</b></span>},
          {key: 'risk', header: 'Contrast risk', render: (r) => <O.Badge size="sm" intent={r.risk === 'high' ? 'danger' : r.risk === 'medium' ? 'warning' : 'success'}>{r.risk}</O.Badge>},
        ]} />
        <div style={{display: 'flex', justifyContent: 'flex-end'}}><O.Pagination page={page} total={3} onChange={setPage} /></div>
      </div>
    </Frame>
  );
};

export const PATTERNS = [
  {slug: 'pattern-sign-in', title: 'Sign in', note: 'Form on the left, proof on the right. One primary action; the provider button is outlined so it never competes.', render: SignIn},
  {slug: 'pattern-account-settings', title: 'Account settings', note: 'Sidebar for sections, one column of fields, switches for on/off choices, and a footer with Save as the only filled button.', render: AccountSettings},
  {slug: 'pattern-dashboard', title: 'Dashboard', note: 'Summary numbers first, then the chart (chart colour tokens, series 1 is always green), then activity.', render: Dashboard},
  {slug: 'pattern-empty-states', title: 'Empty states', note: 'Three reasons a screen is empty: first use, no results, and an error. Each says what happened and offers one way forward.', render: EmptyStates},
  {slug: 'pattern-review-queue', title: 'Review queue', note: 'The human approval step as a screen: selectable rows, a bulk-action bar that appears on selection, risk as a badge.', render: ReviewQueue},
];
