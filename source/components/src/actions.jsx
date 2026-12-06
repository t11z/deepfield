import { React, cx, reg } from './util.js';
import { Spinner } from './status.jsx';

export function Button({ variant = 'secondary', size, block, loading, disabled, href, iconLeft, iconRight, className, children, ...rest }) {
  const cls = cx('ts-btn', variant !== 'secondary' && 'ts-btn--' + variant, block && 'ts-btn--block', loading && 'ts-btn--loading', reg(size), className);
  const inner = <>{loading ? <Spinner size={14} /> : iconLeft}{children}{iconRight}</>;
  if (href && !disabled) return <a className={cls} href={href} {...rest}>{inner}</a>;
  return <button type="button" className={cls} disabled={disabled} aria-busy={loading || undefined} {...rest} onClick={loading ? undefined : rest.onClick}>{inner}</button>;
}

export function IconButton({ label, size, className, children, ...rest }) {
  return <button type="button" className={cx('ts-iconbtn', reg(size), className)} aria-label={label} title={label} {...rest}>{children}</button>;
}

export function Link({ href, quiet, external, className, children, ...rest }) {
  const ext = external ? { target: '_blank', rel: 'noreferrer' } : null;
  return <a className={cx('ts-link', quiet && 'ts-link--quiet', className)} href={href} {...ext} {...rest}>{children}{external ? ' ↗' : null}</a>;
}

export function SegmentedControl({ options = [], value, defaultValue, onChange, size, className, ...rest }) {
  const [inner, setInner] = React.useState(defaultValue !== undefined ? defaultValue : options[0] && options[0].value);
  const current = value !== undefined ? value : inner;
  return (
    <div className={cx('ts-seg', reg(size), className)} role="group" {...rest}>
      {options.map((o) => (
        <button key={o.value} type="button" className="ts-seg__opt" aria-pressed={o.value === current}
          onClick={() => { setInner(o.value); if (onChange) onChange(o.value); }}>{o.label}</button>
      ))}
    </div>
  );
}
