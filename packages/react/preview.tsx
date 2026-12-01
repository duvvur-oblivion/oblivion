import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as O from '../react/src';
const intents: O.Intent[] = ['primary', 'secondary', 'neutral', 'success', 'info', 'warning', 'danger'];
const apps: O.Appearance[] = ['filled', 'outlined', 'subtle', 'soft', 'ghost', 'link'];
function App() {
  const [on, setOn] = useState(true); const [n, setN] = useState(3); const [v, setV] = useState(40); const [r, setR] = useState('a');
  return (
    <div style={{padding: 32, display: 'grid', gap: 24, background: 'var(--ob-color-surface-canvas)', color: 'var(--ob-color-text-primary)', minHeight: '100vh', fontFamily: 'Inter'}}>
      <div className="ob-text-heading-large">Oblivion React · batch 1</div>
      <div style={{display: 'grid', gap: 8}}>{apps.map((a) => <div key={a} style={{display: 'flex', gap: 8}}>{intents.map((i) => <O.Button key={i} intent={i} appearance={a}>{i}</O.Button>)}</div>)}</div>
      <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>{(['xs','sm','md','lg','xl'] as O.Size[]).map((s) => <O.Button key={s} size={s} leading="+">Size {s}</O.Button>)}<O.Button loading>Saving</O.Button><O.Button disabled>Disabled</O.Button></div>
      <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>{intents.map((i) => <O.Badge key={i} intent={i} dot>{i}</O.Badge>)}<O.Avatar name="Ada Lovelace" status="online" /><O.AvatarGroup people={[{name: 'A B'}, {name: 'C D'}, {name: 'E F'}, {name: 'G H'}, {name: 'I J'}, {name: 'K L'}]} /><O.StatusDot status="away" label="Away" /><O.KeyboardKey>⌘K</O.KeyboardKey><O.Link href="#">Link</O.Link></div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
        <O.TextField label="Email" placeholder="you@company.com" hint="We never share it." />
        <O.TextField label="Password" type="password" error="At least 8 characters." defaultValue="abc" />
        <O.Select label="Role" options={[{value: 'd', label: 'Designer'}, {value: 'e', label: 'Engineer'}]} defaultValue="d" />
        <O.NumberField label="Seats" value={n} onChange={setN} min={1} />
        <O.Slider label="Volume" showValue value={v} onChange={setV} />
        <O.ProgressBar label="Upload" showValue value={64} />
      </div>
      <div style={{display: 'flex', gap: 24, alignItems: 'flex-start'}}>
        <O.Checkbox label="Remember me" defaultChecked /><O.Checkbox label="Indeterminate" indeterminate /><O.Switch checked={on} onChange={setOn} label="Notifications" />
        <O.RadioGroup name="r" value={r} onChange={setR} options={[{value: 'a', label: 'Monthly'}, {value: 'b', label: 'Yearly', description: 'Save 20%'}]} />
        <O.Tooltip content="Copy link"><O.Button appearance="outlined" intent="neutral" square aria-label="Copy">⧉</O.Button></O.Tooltip>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
        {(['success', 'info', 'warning', 'danger'] as O.Intent[]).map((i) => <O.Alert key={i} intent={i} title={`${i} alert`} description="Something happened that you should know about." onClose={() => {}} />)}
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
        <O.Card title="Card title" description="Raised card with a footer." footer={<><O.Button appearance="ghost" intent="neutral">Cancel</O.Button><O.Button>Save</O.Button></>} />
        <O.Card interactive elevation="floating" title="Interactive" description="Hover me." />
        <O.Panel title="Panel" actions={<O.Button size="xs" appearance="ghost" intent="neutral">Edit</O.Button>}><O.Skeleton /><div style={{height: 8}} /><O.Skeleton width="60%" /></O.Panel>
      </div>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
