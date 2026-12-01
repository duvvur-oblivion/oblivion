import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as O from '../react/src';
const mode = new URLSearchParams(location.search).get('m');
function App() {
  const [tab, setTab] = useState('tokens'); const [page, setPage] = useState(4); const [dlg, setDlg] = useState(mode === 'dialog'); const [cmd, setCmd] = useState(mode === 'cmd'); const [th, setTh] = useState<'light' | 'dark' | 'system'>('dark');
  O.useCommandK(setCmd);
  return (
    <div style={{display: 'flex', height: '100vh', background: 'var(--ob-color-surface-canvas)', color: 'var(--ob-color-text-primary)', fontFamily: 'Inter'}}>
      <O.Sidebar header={<b>Northwind · v3.1.0</b>} sections={[{title: 'Library', items: [{label: 'Tokens', icon: '◈', active: true, badge: 336}, {label: 'Components', icon: '▦', badge: 90}, {label: 'Icons', icon: '✦'}]}, {title: 'Releases', items: [{label: 'Review queue', icon: '⧗', badge: 2}, {label: 'Version history', icon: '↺'}]}]} footer={<O.ThemeSwitcher value={th} onChange={setTh} />} />
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
        <O.TopBar brand={<O.Breadcrumb items={[{label: 'Clients', href: '#'}, {label: 'Northwind', href: '#'}, {label: 'Tokens'}]} />} actions={<><O.SearchButton onClick={() => setCmd(true)} /><O.DropdownMenu align="end" trigger={<O.Button appearance="outlined" intent="neutral">Release ▾</O.Button>} items={[{label: 'Preview changes', shortcut: '⌘P'}, {label: 'Push to Figma', shortcut: '⌘⇧P'}, 'separator', {label: 'Discard draft', danger: true}]} /><O.Button onClick={() => setDlg(true)}>Request review</O.Button></>} />
        <div style={{padding: 32, display: 'grid', gap: 28, overflow: 'auto'}}>
          <O.Stepper current={2} steps={[{label: 'Connect', description: 'Figma file'}, {label: 'Change', description: 'Rebrand to teal'}, {label: 'Approve', description: 'Before / after'}, {label: 'Release', description: 'Northwind v3.2.0'}]} />
          <O.Tabs value={tab} onChange={setTab} items={[{id: 'tokens', label: 'Changed tokens', badge: 13, content: <div className="ob-muted">13 Theme tokens now point at Brand · Purple.</div>}, {id: 'comp', label: 'Affected components', badge: 42}, {id: 'contrast', label: 'Contrast', badge: 0}]} />
          <O.Tabs appearance="pill" items={[{id: 'l', label: 'Light'}, {id: 'd', label: 'Dark'}]} />
          <O.Toolbar label="Format"><O.Button size="sm" appearance="ghost" intent="neutral">B</O.Button><O.Button size="sm" appearance="ghost" intent="neutral">I</O.Button><O.Divider orientation="vertical" /><O.Button size="sm" appearance="ghost" intent="neutral">↺</O.Button></O.Toolbar>
          <div style={{maxWidth: 640}}><O.Accordion items={[{title: 'Why did 42 components change?', content: 'They bind color/accent/default, which now resolves through the Brand collection.'}, {title: 'Can I undo a release?', content: 'Yes. Every release saves a version in Figma history first.'}]} /></div>
          <O.Pagination page={page} total={20} onChange={setPage} />
          <O.PrevNextLinks prev={{label: 'Scale tokens', href: '#'}} next={{label: 'Brand themes', href: '#'}} />
        </div>
      </div>
      <O.Dialog open={dlg} onClose={() => setDlg(false)} title="Request review" description="Northwind v3.2.0 · 13 tokens, 42 components" footer={<><O.Button appearance="ghost" intent="neutral" onClick={() => setDlg(false)}>Cancel</O.Button><O.Button onClick={() => setDlg(false)}>Send to reviewer</O.Button></>}>
        <div style={{display: 'grid', gap: 16}}><O.Select label="Reviewer" options={[{value: 'p', label: 'Praneeth (design lead)'}]} /><O.TextArea label="Note" defaultValue="Teal rebrand for Northwind. Contrast passes in both modes." /></div>
      </O.Dialog>
      <O.CommandPalette open={cmd} onClose={() => setCmd(false)} commands={[{id: '1', group: 'Tokens', label: 'Go to color/accent/default', onRun: () => {}}, {id: '2', group: 'Tokens', label: 'Go to motion/easing/enter', onRun: () => {}}, {id: '3', group: 'Actions', label: 'Switch brand to Purple', hint: '⌘3', onRun: () => {}}, {id: '4', group: 'Actions', label: 'Export tokens as CSS', onRun: () => {}}]} />
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
