import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as O from '../react/src';
type Tok = {id: string; name: string; light: string; dark: string; used: number};
const toks: Tok[] = [
  {id: 'a', name: 'color/accent/default', light: 'brand/accent/light/base', dark: 'brand/accent/dark/base', used: 31},
  {id: 'b', name: 'color/chart/categorical/5', light: 'palette/violet/55', dark: 'palette/violet/72', used: 0},
  {id: 'c', name: 'color/border/focus', light: 'brand/accent/light/base', dark: 'brand/accent/dark/base', used: 12},
  {id: 'd', name: 'color/surface/raised', light: 'palette/neutral/100', dark: 'palette/neutral/18', used: 44},
];
function App() {
  const [sel, setSel] = useState(new Set<string>(['a'])); const [d, setD] = useState<Date | null>(new Date(2026, 11, 3)); const [c, setC] = useState('purple'); const [tags, setTags] = useState(['tokens', 'v29']); const [col, setCol] = useState('#b688ff'); const [bill, setBill] = useState<'monthly' | 'yearly'>('yearly');
  return (
    <div style={{background: 'var(--ob-color-surface-canvas)', color: 'var(--ob-color-text-primary)', fontFamily: 'Inter'}}>
      <O.HeroSection eyebrow="Oblivion Design System" title="291 tokens. 90 components. One set of rules." description="Built in Figma, written down for agents, shipped as CSS and React." actions={<><O.Button size="xl">Open in Figma</O.Button><O.Button size="xl" appearance="outlined" intent="neutral">Read the skill</O.Button></>} />
      <div style={{padding: '0 48px', display: 'grid', gap: 32}}>
        <O.Table<Tok> selectable selected={sel} onSelect={setSel} columns={[{key: 'name', header: 'Token', sortable: true, render: (r) => <code>{r.name}</code>}, {key: 'light', header: 'Light'}, {key: 'dark', header: 'Dark'}, {key: 'used', header: 'Used by', sortable: true, align: 'right'}]} rows={toks} />
        <div style={{display: 'grid', gridTemplateColumns: '300px 1fr 1fr', gap: 24, alignItems: 'start'}}>
          <O.Calendar value={d} onChange={setD} />
          <div style={{display: 'grid', gap: 16}}>
            <O.Combobox label="Brand theme" value={c} onChange={setC} options={[{value: 'green', label: 'Green'}, {value: 'blue', label: 'Blue'}, {value: 'purple', label: 'Purple'}]} />
            <O.TagField label="Labels" value={tags} onChange={setTags} />
            <O.ColorPicker label="Accent preview" value={col} onChange={setCol} swatches={['#5be36b', '#68a5ff', '#b688ff', '#f5b544', '#ff6b5b']} />
          </div>
          <O.Timeline items={[{title: 'v29 · new tokens', time: '30 Nov', intent: 'primary', description: 'Charts, motion, density, Brand themes'}, {title: 'v28 · final run', time: '27 Nov', intent: 'success'}, {title: 'v27 · Button fixes', time: '27 Nov', intent: 'neutral'}]} />
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>
          <O.CodeField language="css" code={`[data-brand="purple"] {\n  --ob-brand-accent-dark-base: #b688ff;\n}`} />
          <O.Tree defaultOpen={['s']} selected="b" nodes={[{id: 's', label: 'oblivion/', icon: '▣', children: [{id: 'a', label: 'SKILL.md'}, {id: 'b', label: 'Oblivion.md'}, {id: 'c', label: 'OblivionTokens.md'}, {id: 'd', label: 'components/', children: [{id: 'e', label: 'button.md'}]}]}]} />
        </div>
        <O.ChatThread><O.ChatMessage from="user" name="You">Which token do I use for a focused field border?</O.ChatMessage><O.ChatMessage from="assistant" name="Oblivion skill">Use <code>color/border/focus</code>. It follows the Brand theme, so it turns blue or purple with the rest.</O.ChatMessage></O.ChatThread>
        <O.ChatComposer onSend={() => {}} />
      </div>
      <O.PricingPlans billing={{value: bill, onChange: setBill}} plans={[{name: 'Figma file', price: 'Free', description: 'The library on Figma Community.', features: ['90 components', '336 tokens', 'Light & Dark'], cta: 'Duplicate'}, {name: 'File + skill', price: 'Free', featured: true, badge: 'Agent-ready', description: 'Everything an agent needs.', features: ['SKILL.md + docs', '13 guardrails', 'Approval workflow'], cta: 'Download skill'}, {name: 'For your team', price: 'Let’s talk', description: 'I build or adapt it for you.', features: ['Your brand as a theme', 'Code package', 'Handover'], cta: 'Get in touch'}]} />
      <div style={{padding: '0 48px'}}><O.ChangelogVersions releases={[{version: 'v29', date: '30 Nov 2026', title: 'New tokens', changes: [{type: 'added', text: '20 chart colours, 7 motion tokens, Brand themes'}, {type: 'changed', text: 'Theme accent now points at Brand'}]}, {version: 'v28', date: '27 Nov 2026', changes: [{type: 'removed', text: 'Light/Dark example sections on doc pages'}, {type: 'fixed', text: 'Button focus borders'}]}]} /></div>
      <O.CallToActionSection title="Use it on your next screen" description="Duplicate the file, drop the skill into your agent." actions={<O.Button size="lg">Get Oblivion</O.Button>} />
      <O.FAQ items={[{q: 'Is there a secondary colour?', a: 'Neutral is the secondary. Blue and Purple exist as whole-brand themes, not as a second accent.'}, {q: 'Can agents add tokens?', a: 'No. They flag the gap; a person approves.'}]} />
      <O.Footer brand={<b>Oblivion</b>} columns={[{title: 'System', links: [{label: 'Tokens', href: '#'}, {label: 'Components', href: '#'}]}, {title: 'Agents', links: [{label: 'SKILL.md', href: '#'}, {label: 'Guardrails', href: '#'}]}]} bottom={<><span>Made by Praneeth Duvvur</span><span>Figma Community · soon</span></>} />
      <div style={{display: 'flex', gap: 48, padding: 48, alignItems: 'center'}}><O.SignInForm onSubmit={() => {}} /><O.ErrorPage code={404} title="This token doesn’t exist" description="Agents stop here too, then ask." actions={<O.Button>Back to tokens</O.Button>} /></div>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
