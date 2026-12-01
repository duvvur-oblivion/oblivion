// Shared types and helpers. Every visual value comes from @oblivion/tokens CSS variables;
// components never hard-code colours, spacing, radius or type.

export type Intent = 'primary' | 'secondary' | 'neutral' | 'success' | 'info' | 'warning' | 'danger';
export type Appearance = 'filled' | 'outlined' | 'subtle' | 'soft' | 'ghost' | 'link';
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Join class names, skipping falsy values. */
export const cx = (...c: Array<string | false | null | undefined | 0>) => c.filter(Boolean).join(' ');

/** Intent class: sets --i-fill / --i-on / --i-text / --i-subtle / --i-border for the component. */
export const intentClass = (i: Intent = 'primary') => `ob-i-${i}`;
