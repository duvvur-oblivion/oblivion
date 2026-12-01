import React from 'react';
import {Appearance, Intent, Size, cx, intentClass} from '../utils';

// ---------- Button ----------
// 7 intents × 6 appearances × 5 sizes × states (hover, focus-visible, active, disabled) · leading/trailing icon or avatar · square.
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  intent?: Intent;
  appearance?: Appearance;
  size?: Size;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  /** Icon-only, square button. Give it an aria-label. */
  square?: boolean;
  loading?: boolean;
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {intent = 'primary', appearance = 'filled', size = 'md', leading, trailing, square, loading, className, children, disabled, ...rest},
  ref,
) {
  return (
    <button
      ref={ref}
      className={cx('ob-btn', intentClass(intent), `ob-a-${appearance}`, `ob-btn--${size}`, square && 'ob-btn--square', loading && 'ob-btn--loading', className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="ob-spinner" aria-hidden /> : leading}
      {!square && children != null && <span className="ob-btn__label">{children}</span>}
      {square && !leading && children}
      {trailing}
    </button>
  );
});

// ---------- Button group ----------
export const ButtonGroup: React.FC<React.HTMLAttributes<HTMLDivElement> & {attached?: boolean}> = ({attached, className, ...rest}) => (
  <div role="group" className={cx('ob-btn-group', attached && 'ob-btn-group--attached', className)} {...rest} />
);

// ---------- Link ----------
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  intent?: Intent;
  external?: boolean;
}
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link({intent = 'primary', external, className, children, ...rest}, ref) {
  return (
    <a ref={ref} className={cx('ob-link', intentClass(intent), className)} {...(external ? {target: '_blank', rel: 'noreferrer'} : {})} {...rest}>
      {children}
      {external && <span aria-hidden className="ob-link__ext">↗</span>}
    </a>
  );
});

// ---------- Keyboard key ----------
export const KeyboardKey: React.FC<React.HTMLAttributes<HTMLElement> & {size?: 'sm' | 'md'}> = ({size = 'md', className, ...rest}) => (
  <kbd className={cx('ob-kbd', `ob-kbd--${size}`, className)} {...rest} />
);

// ---------- Divider ----------
export const Divider: React.FC<{orientation?: 'horizontal' | 'vertical'; label?: React.ReactNode; className?: string}> = ({orientation = 'horizontal', label, className}) =>
  label ? (
    <div role="separator" className={cx('ob-divider', 'ob-divider--label', className)}>
      <span>{label}</span>
    </div>
  ) : (
    <hr role="separator" aria-orientation={orientation} className={cx('ob-divider', `ob-divider--${orientation}`, className)} />
  );
