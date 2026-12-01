import React from 'react';
import {Appearance, Intent, cx, intentClass} from '../utils';

const ICON: Record<Intent, string> = {primary: '●', secondary: '●', neutral: 'i', success: '✓', info: 'i', warning: '!', danger: '!'};

// ---------- Alert ----------
export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  intent?: Intent;
  appearance?: Exclude<Appearance, 'ghost' | 'link'>;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode | false;
  action?: React.ReactNode;
  onClose?: () => void;
}
export const Alert: React.FC<AlertProps> = ({intent = 'neutral', appearance = 'soft', title, description, icon, action, onClose, className, ...rest}) => (
  <div role={intent === 'danger' || intent === 'warning' ? 'alert' : 'status'} className={cx('ob-alert', intentClass(intent), `ob-a-${appearance}`, className)} {...rest}>
    {icon !== false && <span className="ob-alert__icon" aria-hidden>{icon ?? ICON[intent]}</span>}
    <div className="ob-alert__text">
      <div className="ob-text-label-large">{title}</div>
      {description && <div className="ob-text-body-medium ob-alert__desc">{description}</div>}
    </div>
    {action && <div className="ob-alert__action">{action}</div>}
    {onClose && (
      <button type="button" className="ob-icon-btn" aria-label="Dismiss" onClick={onClose}>×</button>
    )}
  </div>
);

// ---------- Banner (full-width page message) ----------
export const Banner: React.FC<Omit<AlertProps, 'appearance'>> = (p) => <Alert {...p} appearance="filled" className={cx('ob-banner', p.className)} />;

// ---------- Toast ----------
export interface ToastProps extends Omit<AlertProps, 'appearance'> {duration?: number}
export const Toast: React.FC<ToastProps> = ({duration = 5000, onClose, ...p}) => {
  React.useEffect(() => {
    if (!onClose || !duration) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);
  return <Alert {...p} onClose={onClose} appearance="outlined" className={cx('ob-toast', p.className)} />;
};
/** Fixed stack for toasts (bottom-right). */
export const ToastRegion: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div className="ob-toast-region" aria-live="polite">{children}</div>
);

// ---------- Tooltip (CSS, shows on hover and keyboard focus) ----------
export const Tooltip: React.FC<{content: React.ReactNode; side?: 'top' | 'bottom' | 'left' | 'right'; children: React.ReactElement}> = ({content, side = 'top', children}) => {
  const id = React.useId();
  return (
    <span className={cx('ob-tooltip', `ob-tooltip--${side}`)}>
      {React.cloneElement(children, {'aria-describedby': id})}
      <span role="tooltip" id={id} className="ob-tooltip__bubble">{content}</span>
    </span>
  );
};
