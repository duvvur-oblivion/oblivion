import React, {useState} from 'react';
import * as O from '../react/src';

// Live examples shown at the top of each component page. Content uses Oblivion's own world
// (client design systems, tokens, releases) so every example is something this system would really render.

const I: O.Intent[] = ['primary', 'secondary', 'neutral', 'success', 'info', 'warning', 'danger'];
const row = (gap = 8): React.CSSProperties => ({display: 'flex', flexWrap: 'wrap', gap, alignItems: 'center'});

function Stateful<T>({init, children}: {init: T; children: (v: T, set: (v: T) => void) => React.ReactNode}) {
  const [v, set] = useState(init);
  return <>{children(v, set)}</>;
}

export const DEMOS: Record<string, () => React.ReactNode> = {
  Button: () => (
    <div style={{display: 'grid', gap: 10}}>
      {(['filled', 'outlined', 'subtle', 'soft', 'ghost', 'link'] as O.Appearance[]).map((a) => (
        <div key={a} style={row()}>{I.map((i) => <O.Button key={i} intent={i} appearance={a} size="sm">{i}</O.Button>)}</div>
      ))}
      <div style={row()}>{(['xs', 'sm', 'md', 'lg', 'xl'] as O.Size[]).map((s) => <O.Button key={s} size={s} leading="+">Publish</O.Button>)}<O.Button loading>Publishing</O.Button><O.Button disabled>Disabled</O.Button><O.Button square aria-label="Add" appearance="outlined" intent="neutral">+</O.Button></div>
    </div>
  ),
  'Button group': () => <div style={row(16)}><O.ButtonGroup attached><O.Button appearance="outlined" intent="neutral">Light</O.Button><O.Button appearance="outlined" intent="neutral">Dark</O.Button></O.ButtonGroup><O.ButtonGroup><O.Button appearance="ghost" intent="neutral">Cancel</O.Button><O.Button>Release v3.2.0</O.Button></O.ButtonGroup></div>,
  Link: () => <p>Read <O.Link href="#token-reference">the token reference</O.Link> or open <O.Link href="https://www.figma.com" external>the Figma file</O.Link>.</p>,
  'Keyboard key': () => <div style={row()}><O.KeyboardKey>⌘</O.KeyboardKey><O.KeyboardKey>K</O.KeyboardKey><span className="ob-muted">opens search</span></div>,
  Divider: () => <div style={{display: 'grid', gap: 16}}><O.Divider /><O.Divider label="or continue with" /></div>,
  Toolbar: () => <O.Toolbar label="Text"><O.Button size="sm" appearance="ghost" intent="neutral">B</O.Button><O.Button size="sm" appearance="ghost" intent="neutral">I</O.Button><O.Divider orientation="vertical" /><O.Button size="sm" appearance="ghost" intent="neutral">Link</O.Button></O.Toolbar>,
  Badge: () => <div style={row()}>{I.map((i) => <O.Badge key={i} intent={i} dot>{i}</O.Badge>)}<O.Badge appearance="outlined">v29</O.Badge></div>,
  Avatar: () => <div style={row()}>{(['xs', 'sm', 'md', 'lg', 'xl'] as O.Size[]).map((s) => <O.Avatar key={s} size={s} name="Praneeth Duvvur" />)}<O.Avatar name="Helix Team" shape="square" status="busy" /></div>,
  'Avatar group': () => <O.AvatarGroup people={['Ana Ruiz', 'Ben Ito', 'Chen Wu', 'Dara Okafor', 'Eli Park', 'Fay Moss'].map((n) => ({name: n}))} />,
  'Status dot': () => <div style={row(20)}><O.StatusDot status="online" label="Synced with Figma" /><O.StatusDot status="away" label="Draft" /><O.StatusDot status="busy" label="Contrast fails" /><O.StatusDot status="offline" label="Archived" /></div>,
  Skeleton: () => <div style={{display: 'flex', gap: 12, alignItems: 'center', width: 360}}><O.Skeleton shape="circle" width={40} height={40} /><div style={{flex: 1, display: 'grid', gap: 8}}><O.Skeleton /><O.Skeleton width="60%" /></div></div>,
  'Progress bar': () => <div style={{display: 'grid', gap: 16, maxWidth: 420}}><O.ProgressBar label="Relinking instances" showValue value={72} /><O.ProgressBar label="Checking contrast" intent="info" /></div>,
  Card: () => <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16}}><O.Card title="Northwind" description="v3.1.0 · 42 components changed" footer={<O.Button size="sm">Review</O.Button>} /><O.Card interactive elevation="floating" title="Helix" description="v1.8.2 · in sync" /></div>,
  Panel: () => <O.Panel title="Proposed change" actions={<O.Button size="xs" appearance="ghost" intent="neutral">Edit</O.Button>}>primary-500 → teal · 0 contrast issues</O.Panel>,
  'Text field': () => <div style={{display: 'grid', gap: 16, maxWidth: 380}}><O.TextField label="Client name" placeholder="Northwind" hint="Shown in release notes." /><O.TextField label="Version" defaultValue="3.2" error="Use semantic versioning, like 3.2.0." /></div>,
  'Form field': () => <O.FormField label="Release note" hint="Plain words, one line.">{(id) => <div className="ob-input ob-input--md"><input id={id} placeholder="Rebrand to teal" /></div>}</O.FormField>,
  'Text area': () => <div style={{maxWidth: 420}}><O.TextArea label="Why this change?" defaultValue="Northwind moves its accent to teal for the Q1 relaunch." /></div>,
  'Number field': () => <Stateful init={4}>{(v, s) => <div style={{maxWidth: 200}}><O.NumberField label="Seats" value={v} onChange={s} min={1} max={20} /></div>}</Stateful>,
  Select: () => <div style={{maxWidth: 300}}><O.Select label="Brand theme" defaultValue="green" options={[{value: 'green', label: 'Green'}, {value: 'blue', label: 'Blue'}, {value: 'purple', label: 'Purple'}]} /></div>,
  Combobox: () => <Stateful init="dialog">{(v, s) => <div style={{maxWidth: 300}}><O.Combobox label="Component" value={v} onChange={s} options={['Dialog', 'Drawer', 'Dropdown menu', 'Popover', 'Toast'].map((n) => ({value: n.toLowerCase(), label: n}))} /></div>}</Stateful>,
  Checkbox: () => <div style={{display: 'grid', gap: 12}}><O.Checkbox label="Push to Figma after approval" defaultChecked /><O.Checkbox label="Notify the team" description="Activity log · who and when" /><O.Checkbox label="Select all" indeterminate /></div>,
  'Radio group': () => <Stateful init="minor">{(v, s) => <O.RadioGroup name="bump" label="Release as" value={v} onChange={s} options={[{value: 'patch', label: 'Patch', description: '3.1.1 · fixes only'}, {value: 'minor', label: 'Minor', description: '3.2.0 · new tokens'}, {value: 'major', label: 'Major', description: '4.0.0 · breaking'}]} />}</Stateful>,
  Switch: () => <Stateful init={true}>{(v, s) => <O.Switch checked={v} onChange={s} label="Agents may propose tokens" />}</Stateful>,
  Slider: () => <Stateful init={16}>{(v, s) => <div style={{maxWidth: 380}}><O.Slider label="Corner radius" showValue value={v} onChange={s} min={0} max={24} step={4} /></div>}</Stateful>,
  'Tag field': () => <Stateful init={['tokens', 'button']}>{(v, s) => <div style={{maxWidth: 420}}><O.TagField label="Affected areas" value={v} onChange={s} /></div>}</Stateful>,
  'Color picker': () => <Stateful init="#68a5ff">{(v, s) => <O.ColorPicker label="Brand accent" value={v} onChange={s} swatches={['#5be36b', '#68a5ff', '#b688ff']} />}</Stateful>,
  'Code field': () => <O.CodeField language="tsx" code={`<html data-theme="dark" data-brand="purple" data-density="compact">`} />,
  Calendar: () => <Stateful<Date | null> init={new Date(2026, 11, 3)}>{(v, s) => <O.Calendar value={v} onChange={s} />}</Stateful>,
  Alert: () => <div style={{display: 'grid', gap: 10}}><O.Alert intent="warning" title="2 tokens fail contrast in Light" description="color/chart/categorical/3 on surface/default is 2.6:1." action={<O.Button size="sm" appearance="outlined" intent="warning">Review</O.Button>} /><O.Alert intent="success" appearance="filled" title="Northwind v3.2.0 released" onClose={() => {}} /></div>,
  Banner: () => <O.Banner intent="info" title="Oblivion v29 is out: chart colours, motion and Brand themes." />,
  Toast: () => <div style={{maxWidth: 420}}><O.Toast intent="success" title="Pushed to Figma" description="42 components updated." /></div>,
  Tooltip: () => <O.Tooltip content="Copy token name"><O.Button square appearance="outlined" intent="neutral" aria-label="Copy">⧉</O.Button></O.Tooltip>,
  Dialog: () => <Stateful init={false}>{(v, s) => <><O.Button onClick={() => s(true)}>Open dialog</O.Button><O.Dialog open={v} onClose={() => s(false)} title="Release Northwind v3.2.0?" description="13 tokens and 42 components change." footer={<><O.Button appearance="ghost" intent="neutral" onClick={() => s(false)}>Cancel</O.Button><O.Button onClick={() => s(false)}>Release</O.Button></>} /></>}</Stateful>,
  'Side sheet': () => <Stateful init={false}>{(v, s) => <><O.Button appearance="outlined" intent="neutral" onClick={() => s(true)}>Open side sheet</O.Button><O.SideSheet open={v} onClose={() => s(false)} title="Token details">color/accent/default → brand/accent/dark/base</O.SideSheet></>}</Stateful>,
  'Bottom sheet': () => <Stateful init={false}>{(v, s) => <><O.Button appearance="outlined" intent="neutral" onClick={() => s(true)}>Open bottom sheet</O.Button><O.BottomSheet open={v} onClose={() => s(false)} title="Share release">Copy link · Email the team</O.BottomSheet></>}</Stateful>,
  Popover: () => <O.Popover trigger={<O.Button appearance="outlined" intent="neutral">Contrast</O.Button>}><div style={{padding: 8, fontSize: 14}}>12.3 : 1 on canvas · AAA</div></O.Popover>,
  'Dropdown menu': () => <O.DropdownMenu trigger={<O.Button appearance="outlined" intent="neutral">Release ▾</O.Button>} items={[{label: 'Preview changes', shortcut: '⌘P'}, {label: 'Push to Figma'}, 'separator', {label: 'Discard draft', danger: true}]} />,
  'Command palette': () => <Stateful init={false}>{(v, s) => <><O.SearchButton onClick={() => s(true)} /><O.CommandPalette open={v} onClose={() => s(false)} commands={[{id: '1', group: 'Tokens', label: 'color/accent/default', onRun: () => {}}, {id: '2', group: 'Actions', label: 'Switch brand to Blue', onRun: () => {}}]} /></>}</Stateful>,
  'Search button': () => <O.SearchButton />,
  Tabs: () => <div style={{display: 'grid', gap: 20}}><O.Tabs items={[{id: 't', label: 'Tokens', badge: 13, content: '13 changed'}, {id: 'c', label: 'Components', badge: 42, content: '42 affected'}, {id: 'x', label: 'Contrast', badge: 0, content: 'All pass'}]} /><O.Tabs appearance="pill" items={[{id: 'l', label: 'Light'}, {id: 'd', label: 'Dark'}]} /></div>,
  Breadcrumb: () => <O.Breadcrumb items={[{label: 'Clients', href: '#'}, {label: 'Northwind', href: '#'}, {label: 'Release 3.2.0'}]} />,
  Pagination: () => <Stateful init={4}>{(v, s) => <O.Pagination page={v} total={18} onChange={s} />}</Stateful>,
  'Previous and next links': () => <O.PrevNextLinks prev={{label: 'Scale tokens', href: '#'}} next={{label: 'Brand themes', href: '#'}} />,
  Stepper: () => <O.Stepper current={2} steps={[{label: 'Connect', description: 'Figma file'}, {label: 'Change', description: 'Ask or edit'}, {label: 'Approve', description: 'Preview first'}, {label: 'Release'}]} />,
  Accordion: () => <O.Accordion items={[{title: 'Why did 42 components change?', content: 'They bind color/accent/default, which now resolves through Brand.'}, {title: 'Can I undo a release?', content: 'Every release saves a Figma version first.'}]} />,
  Collapsible: () => <O.Collapsible title="Show the 13 re-pointed tokens">color/accent/default, color/accent/hover, color/accent/pressed…</O.Collapsible>,
  'Navigation menu': () => <O.NavigationMenu items={[{label: 'Tokens', active: true}, {label: 'Components'}, {label: 'Releases', badge: 2}]} />,
  Tree: () => <O.Tree defaultOpen={['s', 'c']} selected="b" nodes={[{id: 's', label: 'oblivion/', children: [{id: 'a', label: 'SKILL.md'}, {id: 'b', label: 'Oblivion.md'}, {id: 'c', label: 'components/', children: [{id: 'd', label: 'button.md'}, {id: 'e', label: 'dialog.md'}]}]}]} />,
  'Theme switcher': () => <Stateful<'light' | 'dark' | 'system'> init="dark">{(v, s) => <O.ThemeSwitcher value={v} onChange={s} />}</Stateful>,
  'Language select': () => <Stateful init="en">{(v, s) => <O.LanguageSelect value={v} onChange={s} languages={[{code: 'en', label: 'English'}, {code: 'te', label: 'తెలుగు'}, {code: 'de', label: 'Deutsch'}]} />}</Stateful>,
  Table: () => <O.Table<{id: string; name: string; v: string; used: number}> columns={[{key: 'name', header: 'Token', sortable: true}, {key: 'v', header: 'Dark'}, {key: 'used', header: 'Used by', sortable: true, align: 'right'}]} rows={[{id: '1', name: 'color/accent/default', v: 'brand/accent/dark/base', used: 31}, {id: '2', name: 'color/border/focus', v: 'brand/accent/dark/base', used: 12}, {id: '3', name: 'color/surface/raised', v: 'neutral/18', used: 44}]} />,
  Identity: () => <O.Identity name="Praneeth Duvvur" meta="Design lead · approves releases" />,
  Timeline: () => <O.Timeline items={[{title: 'v29 · new tokens', time: '30 Nov', intent: 'primary'}, {title: 'v28 · final run', time: '27 Nov', intent: 'success'}, {title: 'v27 · Button fixes', time: '27 Nov'}]} />,
  Carousel: () => <O.Carousel label="Client systems">{['Northwind', 'Helix', 'Cartly', 'Oblivion'].map((n) => <O.Card key={n} title={n} description="Independent design system" style={{width: 220}} />)}</O.Carousel>,
  'Chat message': () => <O.ChatThread><O.ChatMessage from="user">Which token is the focused border?</O.ChatMessage><O.ChatMessage from="assistant" name="Oblivion skill">color/border/focus. It follows the Brand theme.</O.ChatMessage></O.ChatThread>,
  'Chat composer': () => <div style={{maxWidth: 520}}><O.ChatComposer onSend={() => {}} /></div>,
  'Sign-in form': () => <O.SignInForm onSubmit={() => {}} />,
  'Pricing plan': () => <div style={{maxWidth: 320}}><O.PricingPlan plan={{name: 'File + skill', price: 'Free', featured: true, badge: 'Agent-ready', features: ['SKILL.md + docs', '13 guardrails'], cta: 'Download skill'}} /></div>,
  'Changelog version': () => <O.ChangelogVersion release={{version: 'v29', date: '30 Nov 2026', title: 'New tokens', changes: [{type: 'added', text: 'Chart colours, motion, Brand themes'}, {type: 'changed', text: 'Theme accent points at Brand'}]}} />,
  'Error page': () => <O.ErrorPage code={404} title="This token doesn’t exist" description="Agents stop here too, then ask." actions={<O.Button>Back to tokens</O.Button>} />,
  'Logo strip': () => <O.LogoStrip title="Systems built on Oblivion" logos={[{name: 'Northwind'}, {name: 'Helix'}, {name: 'Cartly'}]} />,
};
DEMOS['Banner'] = DEMOS['Banner'];
DEMOS['Header'] = () => <O.TopBar brand={<b>Oblivion</b>} nav={[{label: 'Tokens', active: true}, {label: 'Components'}]} actions={<O.Button size="sm">Get started</O.Button>} />;
DEMOS['Top bar'] = DEMOS['Header'];
DEMOS['Search dialog'] = DEMOS['Command palette'];
DEMOS['Docs search'] = DEMOS['Command palette'];
DEMOS['Docs search button'] = DEMOS['Search button'];
DEMOS['Chat thread'] = DEMOS['Chat message'];
DEMOS['Avatar group'] = DEMOS['Avatar group'];
