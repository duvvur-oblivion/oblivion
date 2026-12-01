import React, {useRef, useState} from 'react';
import {cx} from '../utils';

// ---------- Tabs (roving focus, arrow keys) ----------
export interface TabItem {id: string; label: React.ReactNode; badge?: React.ReactNode; disabled?: boolean; content?: React.ReactNode}
export const Tabs: React.FC<{items: TabItem[]; value?: string; onChange?: (id: string) => void; appearance?: 'line' | 'pill'; className?: string}> = ({items, value, onChange, appearance = 'line', className}) => {
  const [own, setOwn] = useState(items[0]?.id);
  const cur = value ?? own;
  const set = (id: string) => { setOwn(id); onChange?.(id); };
  const ref = useRef<HTMLDivElement>(null);
  const uid = React.useId();
  const onKey = (e: React.KeyboardEvent) => {
    const en = items.filter((t) => !t.disabled);
    const i = en.findIndex((t) => t.id === cur);
    const to = e.key === 'ArrowRight' ? en[(i + 1) % en.length] : e.key === 'ArrowLeft' ? en[(i - 1 + en.length) % en.length] : e.key === 'Home' ? en[0] : e.key === 'End' ? en[en.length - 1] : null;
    if (to) { e.preventDefault(); set(to.id); ref.current?.querySelector<HTMLElement>(`[data-id="${to.id}"]`)?.focus(); }
  };
  const active = items.find((t) => t.id === cur);
  return (
    <div className={className}>
      <div ref={ref} role="tablist" className={cx('ob-tabs', `ob-tabs--${appearance}`)} onKeyDown={onKey}>
        {items.map((t) => (
          <button key={t.id} data-id={t.id} role="tab" type="button" id={`${uid}-${t.id}`} aria-selected={t.id === cur} aria-controls={`${uid}-p`} tabIndex={t.id === cur ? 0 : -1} disabled={t.disabled} className="ob-tabs__tab" onClick={() => set(t.id)}>
            {t.label}
            {t.badge != null && <span className="ob-tabs__badge">{t.badge}</span>}
          </button>
        ))}
      </div>
      {active?.content != null && <div role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-${cur}`} className="ob-tabs__panel">{active.content}</div>}
    </div>
  );
};

// ---------- Breadcrumb ----------
export const Breadcrumb: React.FC<{items: Array<{label: string; href?: string}>; className?: string}> = ({items, className}) => (
  <nav aria-label="Breadcrumb" className={cx('ob-crumbs', className)}>
    <ol>
      {items.map((it, i) => (
        <li key={i}>
          {i < items.length - 1 && it.href ? <a href={it.href}>{it.label}</a> : <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.label}</span>}
        </li>
      ))}
    </ol>
  </nav>
);

// ---------- Pagination ----------
const range = (page: number, total: number): Array<number | '…'> => {
  if (total <= 7) return Array.from({length: total}, (_, i) => i + 1);
  const s = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  const out: Array<number | '…'> = [];
  let last = 0;
  [...s].sort((a, b) => a - b).forEach((p) => { if (p - last > 1) out.push('…'); out.push(p); last = p; });
  return out;
};
export const Pagination: React.FC<{page: number; total: number; onChange: (p: number) => void; className?: string}> = ({page, total, onChange, className}) => (
  <nav aria-label="Pagination" className={cx('ob-pages', className)}>
    <button type="button" className="ob-pages__btn" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">‹</button>
    {range(page, total).map((p, i) => p === '…' ? <span key={'e' + i} className="ob-pages__gap">…</span> : (
      <button key={p} type="button" className="ob-pages__btn" aria-current={p === page ? 'page' : undefined} onClick={() => onChange(p)}>{p}</button>
    ))}
    <button type="button" className="ob-pages__btn" disabled={page >= total} onClick={() => onChange(page + 1)} aria-label="Next page">›</button>
  </nav>
);

// ---------- Previous / next links ----------
export const PrevNextLinks: React.FC<{prev?: {label: string; href: string}; next?: {label: string; href: string}}> = ({prev, next}) => (
  <nav className="ob-prevnext" aria-label="Pages">
    {prev ? <a className="ob-prevnext__card" href={prev.href}><span className="ob-muted">← Previous</span><b>{prev.label}</b></a> : <span />}
    {next ? <a className="ob-prevnext__card ob-prevnext__card--next" href={next.href}><span className="ob-muted">Next →</span><b>{next.label}</b></a> : <span />}
  </nav>
);

// ---------- Stepper ----------
export const Stepper: React.FC<{steps: Array<{label: string; description?: string}>; current: number; orientation?: 'horizontal' | 'vertical'}> = ({steps, current, orientation = 'horizontal'}) => (
  <ol className={cx('ob-stepper', `ob-stepper--${orientation}`)}>
    {steps.map((s, i) => {
      const st = i < current ? 'done' : i === current ? 'current' : 'todo';
      return (
        <li key={i} className={`ob-stepper__step ob-stepper__step--${st}`} aria-current={st === 'current' ? 'step' : undefined}>
          <span className="ob-stepper__dot">{st === 'done' ? '✓' : i + 1}</span>
          <span className="ob-stepper__text"><b>{s.label}</b>{s.description && <span className="ob-muted">{s.description}</span>}</span>
        </li>
      );
    })}
  </ol>
);

// ---------- Collapsible & Accordion ----------
export const Collapsible: React.FC<{title: React.ReactNode; defaultOpen?: boolean; children: React.ReactNode; className?: string}> = ({title, defaultOpen, children, className}) => (
  <details className={cx('ob-collapse', className)} open={defaultOpen}>
    <summary className="ob-collapse__head"><span>{title}</span><span className="ob-collapse__chev" aria-hidden>⌄</span></summary>
    <div className="ob-collapse__body">{children}</div>
  </details>
);
export const Accordion: React.FC<{items: Array<{title: React.ReactNode; content: React.ReactNode}>; single?: boolean}> = ({items, single = true}) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="ob-accordion">
      {items.map((it, i) => (
        <details key={i} className="ob-collapse" open={single ? open === i : undefined} onToggle={(e) => { if (single && (e.target as HTMLDetailsElement).open) setOpen(i); }}>
          <summary className="ob-collapse__head" onClick={(e) => { if (single) { e.preventDefault(); setOpen(open === i ? null : i); } }}><span>{it.title}</span><span className="ob-collapse__chev" aria-hidden>⌄</span></summary>
          <div className="ob-collapse__body">{it.content}</div>
        </details>
      ))}
    </div>
  );
};

// ---------- Toolbar ----------
export const Toolbar: React.FC<React.HTMLAttributes<HTMLDivElement> & {label: string}> = ({label, className, ...rest}) => <div role="toolbar" aria-label={label} className={cx('ob-toolbar', className)} {...rest} />;

// ---------- Navigation: top bar, header, sidebar, navigation menu ----------
export interface NavItem {label: string; href?: string; icon?: React.ReactNode; active?: boolean; badge?: React.ReactNode; children?: NavItem[]}
export const NavigationMenu: React.FC<{items: NavItem[]; orientation?: 'horizontal' | 'vertical'; label?: string}> = ({items, orientation = 'horizontal', label = 'Main'}) => (
  <nav aria-label={label}>
    <ul className={cx('ob-nav', `ob-nav--${orientation}`)}>
      {items.map((it, i) => (
        <li key={i}>
          <a href={it.href ?? '#'} className="ob-nav__item" aria-current={it.active ? 'page' : undefined}>
            {it.icon && <span className="ob-nav__icon">{it.icon}</span>}
            <span>{it.label}</span>
            {it.badge != null && <span className="ob-tabs__badge">{it.badge}</span>}
          </a>
          {it.children && orientation === 'vertical' && (
            <ul className="ob-nav ob-nav--vertical ob-nav--nested">
              {it.children.map((c, j) => <li key={j}><a href={c.href ?? '#'} className="ob-nav__item" aria-current={c.active ? 'page' : undefined}>{c.label}</a></li>)}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </nav>
);
export const TopBar: React.FC<{brand?: React.ReactNode; nav?: NavItem[]; actions?: React.ReactNode; className?: string}> = ({brand, nav, actions, className}) => (
  <header className={cx('ob-topbar', className)}>
    <div className="ob-topbar__brand">{brand}</div>
    {nav && <NavigationMenu items={nav} />}
    <div className="ob-topbar__actions">{actions}</div>
  </header>
);
export const Header = TopBar;
export const Sidebar: React.FC<{header?: React.ReactNode; sections: Array<{title?: string; items: NavItem[]}>; footer?: React.ReactNode; className?: string}> = ({header, sections, footer, className}) => (
  <aside className={cx('ob-sidebar', className)}>
    {header && <div className="ob-sidebar__head">{header}</div>}
    <div className="ob-sidebar__scroll">
      {sections.map((s, i) => (
        <div key={i} className="ob-sidebar__section">
          {s.title && <div className="ob-sidebar__title">{s.title}</div>}
          <NavigationMenu items={s.items} orientation="vertical" label={s.title ?? 'Sidebar'} />
        </div>
      ))}
    </div>
    {footer && <div className="ob-sidebar__foot">{footer}</div>}
  </aside>
);
export const DocsNavigation = Sidebar;

// ---------- Table of contents / page anchors (scroll-spy) ----------
export const TableOfContents: React.FC<{items: Array<{id: string; label: string; depth?: number}>; title?: string}> = ({items, title = 'On this page'}) => {
  const [active, setActive] = useState(items[0]?.id);
  React.useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((en) => { const v = en.find((e) => e.isIntersecting); if (v) setActive(v.target.id); }, {rootMargin: '0px 0px -70% 0px'});
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label={title} className="ob-toc">
      <div className="ob-sidebar__title">{title}</div>
      {items.map((i) => <a key={i.id} href={`#${i.id}`} className="ob-toc__link" style={{paddingLeft: 12 + (i.depth ?? 0) * 12}} aria-current={i.id === active ? 'location' : undefined}>{i.label}</a>)}
    </nav>
  );
};
export const PageAnchors = TableOfContents;

// ---------- Theme switcher & language select ----------
export const ThemeSwitcher: React.FC<{value: 'light' | 'dark' | 'system'; onChange: (v: 'light' | 'dark' | 'system') => void}> = ({value, onChange}) => (
  <div role="radiogroup" aria-label="Theme" className="ob-segment">
    {(['light', 'dark', 'system'] as const).map((v) => (
      <button key={v} type="button" role="radio" aria-checked={value === v} className="ob-segment__opt" onClick={() => onChange(v)}>{v === 'light' ? '☀ Light' : v === 'dark' ? '☾ Dark' : 'System'}</button>
    ))}
  </div>
);
export const LanguageSelect: React.FC<{value: string; onChange: (v: string) => void; languages: Array<{code: string; label: string}>}> = ({value, onChange, languages}) => (
  <div className="ob-input ob-input--select ob-input--sm" style={{width: 'auto'}}>
    <span className="ob-input__adorn" aria-hidden>🌐︎</span>
    <select aria-label="Language" value={value} onChange={(e) => onChange(e.target.value)}>
      {languages.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
    </select>
    <span className="ob-input__chev" aria-hidden>▾</span>
  </div>
);
export const PreviousAndNextLinks = PrevNextLinks;
