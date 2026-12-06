import { React, cx, reg } from './util.js';

export function Field({ label, hint, error, size, className, children }) {
  const id = React.useId(), noteId = id + '-note';
  const child = React.isValidElement(children)
    ? React.cloneElement(children, { id: children.props.id || id, invalid: children.props.invalid || !!error, 'aria-describedby': hint || error ? noteId : undefined })
    : children;
  return (
    <div className={cx('ts-field', reg(size), className)}>
      {label ? <label className="ts-field__label" htmlFor={(React.isValidElement(children) && children.props.id) || id}>{label}</label> : null}
      {child}
      {error ? <div id={noteId} className="ts-field__error">{error}</div> : hint ? <div id={noteId} className="ts-field__hint">{hint}</div> : null}
    </div>
  );
}

export function Input({ prefix, suffix, invalid, disabled, size, className, style, ...rest }) {
  return (
    <div className={cx('ts-input', invalid && 'ts-input--invalid', disabled && 'ts-input--disabled', reg(size), className)} style={style}>
      {prefix ? <span className="ts-input__affix">{prefix}</span> : null}
      <input className="ts-input__el" disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      {suffix ? <span className="ts-input__affix">{suffix}</span> : null}
    </div>
  );
}

export function Textarea({ invalid, disabled, size, rows = 3, className, style, ...rest }) {
  return (
    <div className={cx('ts-input ts-input--area', invalid && 'ts-input--invalid', disabled && 'ts-input--disabled', reg(size), className)} style={style}>
      <textarea className="ts-input__el" rows={rows} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
    </div>
  );
}

export function Select({ options, invalid, disabled, size, className, style, children, ...rest }) {
  return (
    <div className={cx('ts-input ts-select', invalid && 'ts-input--invalid', disabled && 'ts-input--disabled', reg(size), className)} style={style}>
      <select className="ts-input__el" disabled={disabled} aria-invalid={invalid || undefined} {...rest}>
        {options ? options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>) : children}
      </select>
      <span className="ts-input__affix" aria-hidden="true">
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </div>
  );
}

const Tick = () => <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true"><path d="M1 4l2.6 2.6L9 1.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export function Checkbox({ label, disabled, size, className, children, ...rest }) {
  return (
    <label className={cx('ts-check', disabled && 'ts-check--disabled', reg(size), className)}>
      <input type="checkbox" disabled={disabled} {...rest} />
      <span className="ts-check__box"><Tick /></span>
      {label || children}
    </label>
  );
}

export function Radio({ label, disabled, size, className, children, ...rest }) {
  return (
    <label className={cx('ts-check ts-check--radio', disabled && 'ts-check--disabled', reg(size), className)}>
      <input type="radio" disabled={disabled} {...rest} />
      <span className="ts-check__box" />
      {label || children}
    </label>
  );
}

export function RadioGroup({ legend, name, options = [], value, defaultValue, onChange, row, size, className }) {
  const auto = React.useId();
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  return (
    <fieldset className={cx('ts-radiogroup', row && 'ts-radiogroup--row', reg(size), className)}>
      {legend ? <legend className="ts-field__label" style={{ padding: 0, marginBottom: 8 }}>{legend}</legend> : null}
      {options.map((o) => (
        <Radio key={o.value} name={name || auto} value={o.value} label={o.label} disabled={o.disabled} checked={current === o.value}
          onChange={() => { setInner(o.value); if (onChange) onChange(o.value); }} />
      ))}
    </fieldset>
  );
}

export function Switch({ label, disabled, size, className, children, ...rest }) {
  return (
    <label className={cx('ts-switch', disabled && 'ts-switch--disabled', reg(size), className)}>
      <input type="checkbox" role="switch" disabled={disabled} {...rest} />
      <span className="ts-switch__track" />
      {label || children}
    </label>
  );
}
