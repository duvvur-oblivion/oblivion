import React, {useEffect, useRef, useState} from 'react';
import {cx} from '../utils';

/** Close when clicking outside `ref` or pressing Escape. */
export function useDismiss(ref: React.RefObject<HTMLElement>, open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); };
  }, [open, onClose, ref]);
}

// ---------- Dialog (native <dialog>: focus trap, Esc, backdrop for free) ----------
export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** sheet = slides in from the right; bottom = slides up from the bottom */
  variant?: 'dialog' | 'sheet' | 'bottom';
  /** Hide the title row (title stays for screen readers). */
  bare?: boolean;
  children?: React.ReactNode;
}
export const Dialog: React.FC<DialogProps> = ({open, onClose, title, description, footer, size = 'md', variant = 'dialog', bare, children}) => {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { d.showModal?.(); if (!d.querySelector('[autofocus]')) panel.current?.focus(); }
    if (!open && d.open) d.close();
  }, [open]);
  const id = React.useId();
  return (
    <dialog
      ref={ref}
      className={cx('ob-dialog', `ob-dialog--${variant}`, `ob-dialog--${size}`)}
      aria-labelledby={`${id}-t`}
      aria-describedby={description ? `${id}-d` : undefined}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div ref={panel} tabIndex={-1} className="ob-dialog__panel">
        <header className={cx('ob-dialog__head', bare && 'ob-sr')}>
          <div>
            <h2 id={`${id}-t`} className="ob-text-heading-medium">{title}</h2>
            {description && <p id={`${id}-d`} className="ob-text-body-medium ob-muted">{description}</p>}
          </div>
          <button type="button" className="ob-icon-btn" aria-label="Close" onClick={onClose}>×</button>
        </header>
        {children && <div className="ob-dialog__body">{children}</div>}
        {footer && <footer className="ob-dialog__foot">{footer}</footer>}
      </div>
    </dialog>
  );
};
export const SideSheet: React.FC<Omit<DialogProps, 'variant'>> = (p) => <Dialog {...p} variant="sheet" />;
export const BottomSheet: React.FC<Omit<DialogProps, 'variant'>> = (p) => <Dialog {...p} variant="bottom" />;

// ---------- Popover ----------
export const Popover: React.FC<{trigger: React.ReactElement; children: React.ReactNode; align?: 'start' | 'end'; open?: boolean; onOpenChange?: (o: boolean) => void}> = ({trigger, children, align = 'start', open: controlled, onOpenChange}) => {
  const [own, setOwn] = useState(false);
  const open = controlled ?? own;
  const set = (o: boolean) => { setOwn(o); onOpenChange?.(o); };
  const ref = useRef<HTMLSpanElement>(null);
  useDismiss(ref, open, () => set(false));
  return (
    <span ref={ref} className="ob-pop-anchor">
      {React.cloneElement(trigger, {'aria-expanded': open, 'aria-haspopup': 'dialog', onClick: () => set(!open)})}
      {open && <div role="dialog" className={cx('ob-popover', `ob-popover--${align}`)}>{children}</div>}
    </span>
  );
};

// ---------- Dropdown menu (arrow keys, Home/End, Esc, type-ahead free) ----------
export type MenuItem = {label: string; onSelect?: () => void; shortcut?: string; icon?: React.ReactNode; danger?: boolean; disabled?: boolean} | 'separator';
export const DropdownMenu: React.FC<{trigger: React.ReactElement; items: MenuItem[]; align?: 'start' | 'end'}> = ({trigger, items, align = 'start'}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useDismiss(ref, open, () => setOpen(false));
  useEffect(() => { if (open) list.current?.querySelector<HTMLElement>('[role=menuitem]:not([disabled])')?.focus(); }, [open]);
  const onKey = (e: React.KeyboardEvent) => {
    const els = Array.from(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not([disabled])') ?? []);
    const i = els.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => { e.preventDefault(); els[(n + els.length) % els.length]?.focus(); };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(els.length - 1);
  };
  return (
    <span ref={ref} className="ob-pop-anchor">
      {React.cloneElement(trigger, {'aria-expanded': open, 'aria-haspopup': 'menu', onClick: () => setOpen(!open)})}
      {open && (
        <div ref={list} role="menu" className={cx('ob-popover', 'ob-menu', `ob-popover--${align}`)} onKeyDown={onKey}>
          {items.map((it, k) =>
            it === 'separator' ? (
              <div key={k} role="separator" className="ob-menu__sep" />
            ) : (
              <button key={k} role="menuitem" type="button" disabled={it.disabled} className={cx('ob-menu__item', it.danger && 'ob-menu__item--danger')} onClick={() => { it.onSelect?.(); setOpen(false); }}>
                {it.icon && <span className="ob-menu__icon">{it.icon}</span>}
                <span>{it.label}</span>
                {it.shortcut && <kbd className="ob-menu__kbd">{it.shortcut}</kbd>}
              </button>
            ),
          )}
        </div>
      )}
    </span>
  );
};

// ---------- Command palette / Search dialog ----------
export interface Command {id: string; label: string; group?: string; hint?: string; onRun: () => void}
export const CommandPalette: React.FC<{open: boolean; onClose: () => void; commands: Command[]; placeholder?: string}> = ({open, onClose, commands, placeholder = 'Type a command or search…'}) => {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const hits = commands.filter((c) => (c.label + ' ' + (c.group ?? '')).toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => { if (!open) setQ(''); }, [open]);
  const run = (c?: Command) => { if (c) { c.onRun(); onClose(); } };
  const groups = Array.from(new Set(hits.map((h) => h.group ?? '')));
  return (
    <Dialog open={open} onClose={onClose} title="Command palette" size="md" bare>
      <div className="ob-cmd" onKeyDown={(e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(hits.length - 1, s + 1)); }
        if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
        if (e.key === 'Enter') { e.preventDefault(); run(hits[sel]); }
      }}>
        <div className="ob-input ob-input--lg">
          <span className="ob-input__adorn">⌕</span>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Search commands" />
          <kbd className="ob-kbd ob-kbd--sm">Esc</kbd>
        </div>
        <div className="ob-cmd__list" role="listbox">
          {hits.length === 0 && <div className="ob-cmd__empty">No results for "{q}"</div>}
          {groups.map((g) => (
            <div key={g}>
              {g && <div className="ob-cmd__group">{g}</div>}
              {hits.filter((h) => (h.group ?? '') === g).map((c) => {
                const i = hits.indexOf(c);
                return (
                  <div key={c.id} role="option" aria-selected={i === sel} className={cx('ob-menu__item', i === sel && 'ob-menu__item--active')} onMouseEnter={() => setSel(i)} onClick={() => run(c)}>
                    <span>{c.label}</span>
                    {c.hint && <kbd className="ob-menu__kbd">{c.hint}</kbd>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </Dialog>
  );
};
export const SearchDialog = CommandPalette;

/** Opens the palette with ⌘K / Ctrl+K. */
export function useCommandK(setOpen: (o: boolean) => void) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); } };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [setOpen]);
}
export const SearchButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & {label?: string}> = ({label = 'Search', className, ...rest}) => (
  <button type="button" className={cx('ob-search-btn', className)} {...rest}>
    <span aria-hidden>⌕</span>
    <span className="ob-search-btn__label">{label}</span>
    <kbd className="ob-kbd ob-kbd--sm">⌘K</kbd>
  </button>
);
export const DocsSearchButton = SearchButton;
export const DocsSearch = CommandPalette;
