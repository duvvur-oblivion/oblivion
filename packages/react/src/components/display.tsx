import React from 'react';
import {Appearance, Intent, Size, cx, intentClass} from '../utils';

// ---------- Badge ----------
export const Badge: React.FC<React.HTMLAttributes<HTMLSpanElement> & {intent?: Intent; appearance?: Exclude<Appearance, 'ghost' | 'link'>; size?: 'sm' | 'md'; dot?: boolean}> = ({
  intent = 'neutral', appearance = 'soft', size = 'md', dot, className, children, ...rest
}) => (
  <span className={cx('ob-badge', intentClass(intent), `ob-a-${appearance}`, `ob-badge--${size}`, className)} {...rest}>
    {dot && <span className="ob-badge__dot" aria-hidden />}
    {children}
  </span>
);

// ---------- Avatar ----------
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  name?: string;
  size?: Size;
  shape?: 'circle' | 'square';
  status?: 'online' | 'away' | 'busy' | 'offline';
}
const initials = (n = '') => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');
export const Avatar: React.FC<AvatarProps> = ({src, name, size = 'md', shape = 'circle', status, className, ...rest}) => (
  <span className={cx('ob-avatar', `ob-avatar--${size}`, `ob-avatar--${shape}`, className)} aria-label={name} role="img" {...rest}>
    {src ? <img src={src} alt="" /> : <span className="ob-avatar__initials">{initials(name)}</span>}
    {status && <StatusDot status={status} className="ob-avatar__status" />}
  </span>
);

// ---------- Avatar group ----------
export const AvatarGroup: React.FC<{people: AvatarProps[]; max?: number; size?: Size; className?: string}> = ({people, max = 4, size = 'md', className}) => {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <span className={cx('ob-avatar-group', className)}>
      {shown.map((p, i) => <Avatar key={i} size={size} {...p} />)}
      {rest > 0 && <span className={cx('ob-avatar', `ob-avatar--${size}`, 'ob-avatar--circle', 'ob-avatar--more')}>+{rest}</span>}
    </span>
  );
};

// ---------- Status dot ----------
const STATUS_INTENT = {online: 'success', away: 'warning', busy: 'danger', offline: 'neutral'} as const;
export const StatusDot: React.FC<{status?: keyof typeof STATUS_INTENT; label?: string; className?: string}> = ({status = 'online', label, className}) => (
  <span className={cx('ob-status', intentClass(STATUS_INTENT[status]), className)}>
    <span className="ob-status__dot" aria-hidden />
    {label && <span className="ob-status__label">{label}</span>}
  </span>
);

// ---------- Skeleton ----------
export const Skeleton: React.FC<{width?: number | string; height?: number | string; shape?: 'line' | 'rect' | 'circle'; className?: string}> = ({width = '100%', height = 12, shape = 'line', className}) => (
  <span aria-hidden className={cx('ob-skeleton', `ob-skeleton--${shape}`, className)} style={{width, height}} />
);

// ---------- Progress bar ----------
export const ProgressBar: React.FC<{value?: number; max?: number; intent?: Intent; label?: string; showValue?: boolean; className?: string}> = ({value, max = 100, intent = 'primary', label, showValue, className}) => {
  const pct = value == null ? undefined : Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cx('ob-progress', intentClass(intent), pct == null && 'ob-progress--indeterminate', className)}>
      {(label || showValue) && (
        <div className="ob-progress__head">
          <span>{label}</span>
          {showValue && pct != null && <span>{Math.round(pct)}%</span>}
        </div>
      )}
      <div className="ob-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
        <div className="ob-progress__bar" style={pct == null ? undefined : {width: `${pct}%`}} />
      </div>
    </div>
  );
};

// ---------- Card & Panel ----------
export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  elevation?: 'flat' | 'raised' | 'floating';
  interactive?: boolean;
  media?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
}
export const Card: React.FC<CardProps> = ({elevation = 'raised', interactive, media, title, description, footer, className, children, ...rest}) => (
  <div className={cx('ob-card', `ob-card--${elevation}`, interactive && 'ob-card--interactive', className)} tabIndex={interactive ? 0 : undefined} {...rest}>
    {media && <div className="ob-card__media">{media}</div>}
    <div className="ob-card__body">
      {title && <div className="ob-text-heading-small">{title}</div>}
      {description && <div className="ob-text-body-medium ob-muted">{description}</div>}
      {children}
    </div>
    {footer && <div className="ob-card__footer">{footer}</div>}
  </div>
);
export const Panel: React.FC<Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {title?: React.ReactNode; actions?: React.ReactNode}> = ({title, actions, className, children, ...rest}) => (
  <section className={cx('ob-panel', className)} {...rest}>
    {(title || actions) && (
      <header className="ob-panel__head">
        <div className="ob-text-label-large">{title}</div>
        <div className="ob-panel__actions">{actions}</div>
      </header>
    )}
    <div className="ob-panel__body">{children}</div>
  </section>
);
