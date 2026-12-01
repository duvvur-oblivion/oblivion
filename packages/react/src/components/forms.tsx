import React, {useId} from 'react';
import {cx} from '../utils';

type FieldSize = 'sm' | 'md' | 'lg';

// ---------- Form field (label + control + hint/error) ----------
export interface FormFieldProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  children: (id: string, describedBy?: string) => React.ReactNode;
  className?: string;
}
export const FormField: React.FC<FormFieldProps> = ({label, hint, error, required, children, className}) => {
  const id = useId();
  const msgId = hint || error ? `${id}-msg` : undefined;
  return (
    <div className={cx('ob-field', error && 'ob-field--error', className)}>
      {label && (
        <label htmlFor={id} className="ob-field__label">
          {label}
          {required && <span className="ob-field__req" aria-hidden> *</span>}
        </label>
      )}
      {children(id, msgId)}
      {(error || hint) && (
        <div id={msgId} className="ob-field__msg" role={error ? 'alert' : undefined}>
          {error || hint}
        </div>
      )}
    </div>
  );
};

// ---------- Text field ----------
export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  size?: FieldSize;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField({label, hint, error, size = 'md', leading, trailing, required, className, ...rest}, ref) {
  return (
    <FormField label={label} hint={hint} error={error} required={required} className={className}>
      {(id, d) => (
        <div className={cx('ob-input', `ob-input--${size}`, rest.disabled && 'ob-input--disabled')}>
          {leading && <span className="ob-input__adorn">{leading}</span>}
          <input ref={ref} id={id} aria-describedby={d} aria-invalid={!!error || undefined} required={required} {...rest} />
          {trailing && <span className="ob-input__adorn">{trailing}</span>}
        </div>
      )}
    </FormField>
  );
});

// ---------- Text area ----------
export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {label?: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode}
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea({label, hint, error, required, className, rows = 4, ...rest}, ref) {
  return (
    <FormField label={label} hint={hint} error={error} required={required} className={className}>
      {(id, d) => (
        <div className={cx('ob-input', 'ob-input--area', rest.disabled && 'ob-input--disabled')}>
          <textarea ref={ref} id={id} rows={rows} aria-describedby={d} aria-invalid={!!error || undefined} required={required} {...rest} />
        </div>
      )}
    </FormField>
  );
});

// ---------- Number field ----------
export interface NumberFieldProps extends Omit<TextFieldProps, 'type' | 'value' | 'onChange'> {value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number}
export const NumberField: React.FC<NumberFieldProps> = ({value, onChange, min = -Infinity, max = Infinity, step = 1, ...rest}) => {
  const set = (v: number) => onChange(Math.min(max, Math.max(min, v)));
  return (
    <TextField
      {...rest}
      type="number"
      inputMode="decimal"
      value={Number.isFinite(value) ? value : ''}
      onChange={(e) => set(parseFloat(e.target.value))}
      trailing={
        <span className="ob-stepper-btns">
          <button type="button" aria-label="Decrease" onClick={() => set(value - step)} disabled={rest.disabled || value <= min}>−</button>
          <button type="button" aria-label="Increase" onClick={() => set(value + step)} disabled={rest.disabled || value >= max}>+</button>
        </span>
      }
    />
  );
};

// ---------- Select (native, styled) ----------
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  size?: FieldSize;
  options: Array<{value: string; label: string; disabled?: boolean}>;
  placeholder?: string;
}
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select({label, hint, error, size = 'md', options, placeholder, required, className, ...rest}, ref) {
  return (
    <FormField label={label} hint={hint} error={error} required={required} className={className}>
      {(id, d) => (
        <div className={cx('ob-input', 'ob-input--select', `ob-input--${size}`, rest.disabled && 'ob-input--disabled')}>
          <select ref={ref} id={id} aria-describedby={d} aria-invalid={!!error || undefined} required={required} {...rest}>
            {placeholder && <option value="" disabled>{placeholder}</option>}
            {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
          </select>
          <span className="ob-input__chev" aria-hidden>▾</span>
        </div>
      )}
    </FormField>
  );
});

// ---------- Checkbox ----------
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {label?: React.ReactNode; description?: React.ReactNode; indeterminate?: boolean}
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({label, description, indeterminate, className, ...rest}, ref) {
  const inner = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  React.useEffect(() => { if (inner.current) inner.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return (
    <label className={cx('ob-check', rest.disabled && 'ob-check--disabled', className)}>
      <input ref={inner} type="checkbox" {...rest} />
      <span className="ob-check__box" aria-hidden />
      {(label || description) && (
        <span className="ob-check__text">
          {label}
          {description && <span className="ob-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
});

// ---------- Radio group ----------
export interface RadioGroupProps {
  name: string;
  value?: string;
  onChange?: (v: string) => void;
  options: Array<{value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean}>;
  label?: React.ReactNode;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}
export const RadioGroup: React.FC<RadioGroupProps> = ({name, value, onChange, options, label, orientation = 'vertical', className}) => (
  <fieldset className={cx('ob-radio-group', `ob-radio-group--${orientation}`, className)}>
    {label && <legend className="ob-field__label">{label}</legend>}
    {options.map((o) => (
      <label key={o.value} className={cx('ob-check', 'ob-check--radio', o.disabled && 'ob-check--disabled')}>
        <input type="radio" name={name} value={o.value} checked={value === o.value} disabled={o.disabled} onChange={() => onChange?.(o.value)} />
        <span className="ob-check__box" aria-hidden />
        <span className="ob-check__text">
          {o.label}
          {o.description && <span className="ob-check__desc">{o.description}</span>}
        </span>
      </label>
    ))}
  </fieldset>
);

// ---------- Switch ----------
export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {checked: boolean; onChange: (v: boolean) => void; label?: React.ReactNode; size?: 'sm' | 'md'}
export const Switch: React.FC<SwitchProps> = ({checked, onChange, label, size = 'md', className, ...rest}) => (
  <label className={cx('ob-switch-row', className)}>
    <button type="button" role="switch" aria-checked={checked} className={cx('ob-switch', `ob-switch--${size}`)} onClick={() => onChange(!checked)} {...rest}>
      <span className="ob-switch__thumb" />
    </button>
    {label && <span>{label}</span>}
  </label>
);

// ---------- Slider ----------
export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; label?: React.ReactNode; showValue?: boolean}
export const Slider: React.FC<SliderProps> = ({value, onChange, min = 0, max = 100, step = 1, label, showValue, className, ...rest}) => {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={cx('ob-slider', className)}>
      {(label || showValue) && (
        <div className="ob-progress__head">
          <span>{label}</span>
          {showValue && <span>{value}</span>}
        </div>
      )}
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} style={{['--pct' as string]: `${pct}%`}} {...rest} />
    </div>
  );
};
