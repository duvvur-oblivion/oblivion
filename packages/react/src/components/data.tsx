import React, {useMemo, useRef, useState} from 'react';
import {cx} from '../utils';
import {useDismiss} from './overlays';
import {Avatar} from './display';
import {Button} from './actions';

// ---------- Table (sortable columns, selectable rows, density follows tokens) ----------
export interface Column<T> {key: keyof T & string; header: React.ReactNode; render?: (row: T) => React.ReactNode; sortable?: boolean; align?: 'left' | 'right'; width?: number | string}
export function Table<T extends {id: string | number}>({columns, rows, selectable, selected, onSelect, empty = 'Nothing here yet', caption}: {
  columns: Column<T>[]; rows: T[]; selectable?: boolean; selected?: Set<T['id']>; onSelect?: (s: Set<T['id']>) => void; empty?: React.ReactNode; caption?: string;
}) {
  const [sort, setSort] = useState<{key: string; dir: 1 | -1} | null>(null);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    return [...rows].sort((a, b) => {
      const x = (a as Record<string, unknown>)[sort.key] as never, y = (b as Record<string, unknown>)[sort.key] as never;
      return (x > y ? 1 : x < y ? -1 : 0) * sort.dir;
    });
  }, [rows, sort]);
  const sel = selected ?? new Set<T['id']>();
  const toggle = (id: T['id']) => { const n = new Set(sel); n.has(id) ? n.delete(id) : n.add(id); onSelect?.(n); };
  const all = rows.length > 0 && rows.every((r) => sel.has(r.id));
  return (
    <div className="ob-table-wrap">
      <table className="ob-table">
        {caption && <caption className="ob-sr">{caption}</caption>}
        <thead>
          <tr>
            {selectable && (
              <th className="ob-table__check"><input type="checkbox" aria-label="Select all" checked={all} onChange={() => onSelect?.(all ? new Set() : new Set(rows.map((r) => r.id)))} /></th>
            )}
            {columns.map((c) => (
              <th key={c.key} style={{width: c.width, textAlign: c.align}} aria-sort={sort?.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined}>
                {c.sortable ? (
                  <button type="button" className="ob-table__sort" onClick={() => setSort((s) => (s?.key === c.key ? {key: c.key, dir: s.dir === 1 ? -1 : 1} : {key: c.key, dir: 1}))}>
                    {c.header}<span aria-hidden>{sort?.key === c.key ? (sort.dir === 1 ? '↑' : '↓') : '↕'}</span>
                  </button>
                ) : c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 && <tr><td colSpan={columns.length + (selectable ? 1 : 0)} className="ob-table__empty">{empty}</td></tr>}
          {sorted.map((r) => (
            <tr key={r.id} aria-selected={selectable ? sel.has(r.id) : undefined}>
              {selectable && <td className="ob-table__check"><input type="checkbox" aria-label={`Select row ${r.id}`} checked={sel.has(r.id)} onChange={() => toggle(r.id)} /></td>}
              {columns.map((c) => <td key={c.key} style={{textAlign: c.align}}>{c.render ? c.render(r) : String((r as Record<string, unknown>)[c.key] ?? '')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Calendar (month grid, keyboard arrows) ----------
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();
export const Calendar: React.FC<{value?: Date | null; onChange?: (d: Date) => void; min?: Date; max?: Date; locale?: string}> = ({value, onChange, min, max, locale = 'en-GB'}) => {
  const [view, setView] = useState(() => { const d = value ?? new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const days = useMemo(() => {
    const start = new Date(view); const off = (start.getDay() + 6) % 7; start.setDate(1 - off);
    return Array.from({length: 42}, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  }, [view]);
  const today = new Date();
  const wk = Array.from({length: 7}, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, {weekday: 'narrow'}));
  const out = (d: Date) => (min && d < min) || (max && d > max);
  return (
    <div className="ob-cal">
      <div className="ob-cal__head">
        <button type="button" className="ob-icon-btn" aria-label="Previous month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}>‹</button>
        <b>{view.toLocaleDateString(locale, {month: 'long', year: 'numeric'})}</b>
        <button type="button" className="ob-icon-btn" aria-label="Next month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}>›</button>
      </div>
      <div className="ob-cal__grid" role="grid">
        {wk.map((w, i) => <span key={i} className="ob-cal__wk">{w}</span>)}
        {days.map((d) => (
          <button key={d.toISOString()} type="button" role="gridcell" disabled={!!out(d)} aria-selected={same(d, value)} aria-current={same(d, today) ? 'date' : undefined}
            className={cx('ob-cal__day', d.getMonth() !== view.getMonth() && 'ob-cal__day--out')} onClick={() => onChange?.(d)}>
            {d.getDate()}
          </button>
        ))}
      </div>
    </div>
  );
};

// ---------- Combobox (filterable, arrow keys) ----------
export interface Option {value: string; label: string; description?: string}
export const Combobox: React.FC<{options: Option[]; value?: string; onChange?: (v: string) => void; placeholder?: string; label?: string}> = ({options, value, onChange, placeholder = 'Search…', label}) => {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, open, () => setOpen(false));
  const id = React.useId();
  const cur = options.find((o) => o.value === value);
  const hits = options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase()));
  const pick = (o?: Option) => { if (!o) return; onChange?.(o.value); setQ(''); setOpen(false); };
  return (
    <div ref={ref} className="ob-field ob-pop-anchor" style={{display: 'flex'}}>
      {label && <label htmlFor={id} className="ob-field__label">{label}</label>}
      <div className="ob-input ob-input--md ob-input--select">
        <input id={id} role="combobox" aria-expanded={open} aria-controls={`${id}-l`} aria-autocomplete="list" value={open ? q : cur?.label ?? ''} placeholder={cur?.label ?? placeholder}
          onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); setHi(0); }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setHi((h) => Math.min(hits.length - 1, h + 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
            if (e.key === 'Enter') { e.preventDefault(); pick(hits[hi]); }
          }} />
        <span className="ob-input__chev" aria-hidden>▾</span>
      </div>
      {open && (
        <div id={`${id}-l`} role="listbox" className="ob-popover ob-menu" style={{width: '100%', top: label ? 'calc(100% + 4px)' : undefined}}>
          {hits.length === 0 && <div className="ob-cmd__empty">No match</div>}
          {hits.map((o, i) => (
            <div key={o.value} role="option" aria-selected={o.value === value} className={cx('ob-menu__item', i === hi && 'ob-menu__item--active')} onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); pick(o); }}>
              <span>{o.label}</span>
              {o.value === value && <span className="ob-menu__kbd">✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------- Tag field ----------
export const TagField: React.FC<{value: string[]; onChange: (v: string[]) => void; label?: string; placeholder?: string; max?: number}> = ({value, onChange, label, placeholder = 'Add and press Enter', max}) => {
  const [q, setQ] = useState('');
  const id = React.useId();
  const add = () => { const t = q.trim(); if (t && !value.includes(t) && (!max || value.length < max)) onChange([...value, t]); setQ(''); };
  return (
    <div className="ob-field">
      {label && <label htmlFor={id} className="ob-field__label">{label}</label>}
      <div className="ob-input ob-input--tags">
        {value.map((t) => (
          <span key={t} className="ob-tag">{t}<button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}>×</button></span>
        ))}
        <input id={id} value={q} placeholder={value.length ? '' : placeholder} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); } if (e.key === 'Backspace' && !q && value.length) onChange(value.slice(0, -1)); }} />
      </div>
    </div>
  );
};

// ---------- Tree ----------
export interface TreeNode {id: string; label: React.ReactNode; icon?: React.ReactNode; children?: TreeNode[]}
export const Tree: React.FC<{nodes: TreeNode[]; selected?: string; onSelect?: (id: string) => void; defaultOpen?: string[]}> = ({nodes, selected, onSelect, defaultOpen = []}) => {
  const [open, setOpen] = useState(new Set(defaultOpen));
  const flip = (id: string) => { const n = new Set(open); n.has(id) ? n.delete(id) : n.add(id); setOpen(n); };
  const render = (ns: TreeNode[], depth: number): React.ReactNode => ns.map((n) => {
    const kids = !!n.children?.length; const o = open.has(n.id);
    return (
      <li key={n.id} role="treeitem" aria-expanded={kids ? o : undefined} aria-selected={n.id === selected}>
        <div className="ob-tree__row" style={{paddingLeft: 8 + depth * 16}} onClick={() => { if (kids) flip(n.id); onSelect?.(n.id); }}>
          <span className="ob-tree__chev" aria-hidden>{kids ? (o ? '▾' : '▸') : ''}</span>
          {n.icon && <span className="ob-nav__icon">{n.icon}</span>}
          <span>{n.label}</span>
        </div>
        {kids && o && <ul role="group">{render(n.children!, depth + 1)}</ul>}
      </li>
    );
  });
  return <ul role="tree" className="ob-tree">{render(nodes, 0)}</ul>;
};

// ---------- Timeline ----------
export const Timeline: React.FC<{items: Array<{title: React.ReactNode; time?: string; description?: React.ReactNode; intent?: 'primary' | 'neutral' | 'success' | 'warning' | 'danger'}>}> = ({items}) => (
  <ol className="ob-timeline">
    {items.map((it, i) => (
      <li key={i} className={cx('ob-timeline__item', `ob-i-${it.intent ?? 'neutral'}`)}>
        <span className="ob-timeline__dot" aria-hidden />
        <div className="ob-timeline__body">
          <div className="ob-timeline__top"><b>{it.title}</b>{it.time && <time className="ob-muted">{it.time}</time>}</div>
          {it.description && <div className="ob-muted">{it.description}</div>}
        </div>
      </li>
    ))}
  </ol>
);

// ---------- Code field ----------
export const CodeField: React.FC<{code: string; language?: string; label?: string; copy?: boolean}> = ({code, language, label, copy = true}) => {
  const [done, setDone] = useState(false);
  return (
    <figure className="ob-code">
      {(label || language || copy) && (
        <figcaption className="ob-code__head">
          <span>{label ?? language}</span>
          {copy && <button type="button" className="ob-icon-btn" aria-label="Copy code" onClick={() => { navigator.clipboard?.writeText(code); setDone(true); setTimeout(() => setDone(false), 1500); }}>{done ? '✓' : '⧉'}</button>}
        </figcaption>
      )}
      <pre><code>{code}</code></pre>
    </figure>
  );
};

// ---------- Color picker (swatches + hex) ----------
export const ColorPicker: React.FC<{value: string; onChange: (hex: string) => void; swatches?: string[]; label?: string}> = ({value, onChange, swatches = [], label}) => (
  <div className="ob-field">
    {label && <span className="ob-field__label">{label}</span>}
    <div className="ob-swatches" role="radiogroup" aria-label={label ?? 'Colour'}>
      {swatches.map((s) => <button key={s} type="button" role="radio" aria-checked={s.toLowerCase() === value.toLowerCase()} aria-label={s} className="ob-swatch" style={{background: s}} onClick={() => onChange(s)} />)}
    </div>
    <div className="ob-input ob-input--sm" style={{width: 160}}>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Pick a colour" className="ob-colorwell" />
      <input value={value.toUpperCase()} onChange={(e) => /^#[0-9a-f]{6}$/i.test(e.target.value) && onChange(e.target.value)} aria-label="Hex value" />
    </div>
  </div>
);

// ---------- Carousel (scroll-snap) ----------
export const Carousel: React.FC<{children: React.ReactNode; label: string}> = ({children, label}) => {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({left: d * ref.current.clientWidth * 0.8, behavior: 'smooth'});
  return (
    <section className="ob-carousel" aria-roledescription="carousel" aria-label={label}>
      <div ref={ref} className="ob-carousel__track">{React.Children.map(children, (c) => <div className="ob-carousel__slide">{c}</div>)}</div>
      <div className="ob-carousel__nav">
        <Button square appearance="outlined" intent="neutral" size="sm" aria-label="Previous" onClick={() => go(-1)}>‹</Button>
        <Button square appearance="outlined" intent="neutral" size="sm" aria-label="Next" onClick={() => go(1)}>›</Button>
      </div>
    </section>
  );
};

// ---------- Identity (avatar + name + meta) ----------
export const Identity: React.FC<{name: string; meta?: React.ReactNode; src?: string; size?: 'sm' | 'md' | 'lg'}> = ({name, meta, src, size = 'md'}) => (
  <span className="ob-identity">
    <Avatar name={name} src={src} size={size} />
    <span className="ob-identity__text"><b>{name}</b>{meta && <span className="ob-muted">{meta}</span>}</span>
  </span>
);

// ---------- Chat: message, thread, composer, assistant panel ----------
export const ChatMessage: React.FC<{from: 'user' | 'assistant'; name?: string; time?: string; children: React.ReactNode}> = ({from, name, time, children}) => (
  <div className={cx('ob-msg', `ob-msg--${from}`)}>
    {from === 'assistant' && <span className="ob-msg__avatar" aria-hidden><span /></span>}
    <div className="ob-msg__bubble">
      {(name || time) && <div className="ob-msg__meta">{name}{time && <span> · {time}</span>}</div>}
      <div>{children}</div>
    </div>
  </div>
);
export const ChatThread: React.FC<{children: React.ReactNode}> = ({children}) => <div className="ob-thread" role="log" aria-live="polite">{children}</div>;
export const ChatComposer: React.FC<{onSend: (text: string) => void; placeholder?: string; disabled?: boolean}> = ({onSend, placeholder = 'Ask about a token or a component…', disabled}) => {
  const [t, setT] = useState('');
  const send = () => { if (t.trim()) { onSend(t.trim()); setT(''); } };
  return (
    <div className="ob-composer">
      <textarea rows={1} value={t} placeholder={placeholder} aria-label="Message" disabled={disabled} onChange={(e) => setT(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} />
      <Button square size="sm" aria-label="Send" disabled={disabled || !t.trim()} onClick={send}>↑</Button>
    </div>
  );
};
export const AssistantPanel: React.FC<{title?: string; children: React.ReactNode; composer: React.ReactNode; onClose?: () => void}> = ({title = 'Assistant', children, composer, onClose}) => (
  <aside className="ob-assistant">
    <header className="ob-panel__head"><b className="ob-text-label-large">{title}</b><div className="ob-panel__actions">{onClose && <button type="button" className="ob-icon-btn" aria-label="Close" onClick={onClose}>×</button>}</div></header>
    <div className="ob-assistant__body">{children}</div>
    <div className="ob-assistant__foot">{composer}</div>
  </aside>
);
