import { React, cx, reg } from './util.js';
import { OrbitMotif } from './brand.jsx';

export function StatusDot({ tone = 'neutral', className, children, ...rest }) {
  return <span className={cx('ts-status', 'ts-status--' + tone, className)} {...rest}><i className="ts-status__dot" aria-hidden="true" />{children}</span>;
}

export function Chip({ tone, selected, count, onClick, size, className, children, ...rest }) {
  const Tag = onClick ? 'button' : 'span';
  const body = tone ? <StatusDot tone={tone}>{children}</StatusDot> : children;
  return (
    <Tag className={cx('ts-chip', selected && 'ts-chip--selected', reg(size), className)} type={onClick ? 'button' : undefined}
      aria-pressed={onClick ? !!selected : undefined} onClick={onClick} {...rest}>
      {body}{count !== undefined ? <span className="ts-chip__count">{count}</span> : null}
    </Tag>
  );
}

export function Kbd({ className, children, ...rest }) { return <kbd className={cx('ts-kbd', className)} {...rest}>{children}</kbd>; }

export function Avatar({ name = '', size, className, ...rest }) {
  const initials = name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return <span className={cx('ts-avatar', size === 'lg' && 'ts-avatar--lg', className)} role="img" aria-label={name} {...rest}>{initials}</span>;
}

const RingIcon = ({ hollow }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" />{hollow ? null : <circle cx="8" cy="8" r="2" fill="currentColor" />}</svg>
);

export function Callout({ tone = 'info', title, size, className, children, ...rest }) {
  return (
    <div className={cx('ts-callout', tone !== 'info' && 'ts-callout--' + tone, reg(size), className)} role={tone === 'alert' ? 'alert' : 'note'} {...rest}>
      <span className="ts-callout__icon"><RingIcon hollow={tone === 'alert'} /></span>
      <span>{title ? <b className="ts-callout__title">{title}</b> : null}{children}</span>
    </div>
  );
}

export function Toast({ tone = 'ok', action, onClose, className, children, ...rest }) {
  return (
    <div className={cx('ts-toast ts-compact', className)} role="status" {...rest}>
      <StatusDot tone={tone} />
      <span className="ts-toast__msg">{children}</span>
      {action}
      {onClose ? <button type="button" className="ts-iconbtn" style={{ width: 26, height: 26, borderColor: 'transparent' }} aria-label="Dismiss" onClick={onClose}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
      </button> : null}
    </div>
  );
}

export function Progress({ value = 0, max = 100, label, valueLabel, tone, inline, className, ...rest }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const text = valueLabel !== undefined ? valueLabel : Math.round(pct) + ' %';
  const track = (
    <div className="ts-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={typeof label === 'string' ? label : undefined}>
      <div className="ts-progress__fill" style={{ width: pct + '%' }} />
    </div>
  );
  if (inline) return <span className={cx('ts-progress ts-progress--inline', tone && 'ts-progress--' + tone, className)} {...rest}>{track}{text}</span>;
  return (
    <div className={cx('ts-progress', tone && 'ts-progress--' + tone, className)} {...rest}>
      {label || valueLabel !== undefined ? <div className="ts-progress__meta"><span>{label}</span><b>{text}</b></div> : null}
      {track}
    </div>
  );
}

export function RingGauge({ value = 0, max = 100, size = 84, variant = 'stage', display, label, tone, className, ...rest }) {
  const pct = Math.max(0, Math.min(1, value / max)), c = size / 2, r = c - 6, len = 2 * Math.PI * r;
  const a = pct * 2 * Math.PI - Math.PI / 2, compact = variant === 'compact';
  return (
    <span className={cx('ts-ring', tone && 'ts-ring--' + tone, className)} style={{ width: size, height: size }}
      role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={typeof label === 'string' ? label : undefined} {...rest}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ts-ring__track" cx={c} cy={c} r={r} />
        <circle className="ts-ring__arc" cx={c} cy={c} r={r} strokeWidth={compact ? 2 : 1.5} strokeDasharray={`${pct * len} ${len}`} transform={`rotate(-90 ${c} ${c})`} />
        {compact || pct <= 0 ? null : <circle className="ts-ring__end" cx={c + r * Math.cos(a)} cy={c + r * Math.sin(a)} r="3" />}
      </svg>
      <span className="ts-ring__inner">
        <span className="ts-ring__value" style={size < 72 ? { fontSize: 16, lineHeight: '20px' } : undefined}>{display !== undefined ? display : Math.round(pct * 100) + '%'}</span>
        {label ? <span className="ts-ring__label" style={{ fontSize: 9 }}>{label}</span> : null}
      </span>
    </span>
  );
}

export function Spinner({ size = 16, label = 'Loading', className, ...rest }) {
  return (
    <span className={cx('ts-spinner', className)} role="status" aria-label={label} {...rest}>
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity=".3" /><circle cx="8" cy="1.5" r="1.5" fill="currentColor" />
      </svg>
    </span>
  );
}

export function EmptyState({ title, text, action, motif, size, className, ...rest }) {
  return (
    <div className={cx('ts-empty', reg(size), className)} {...rest}>
      {motif === null ? null : motif || <OrbitMotif satellites={[{ orbit: 2, angle: -40 }]} />}
      <h3 className="ts-empty__title">{title}</h3>
      {text ? <p className="ts-empty__text">{text}</p> : null}
      {action}
    </div>
  );
}

export function Tooltip({ label, open, className, children, ...rest }) {
  const id = React.useId();
  const child = React.isValidElement(children) ? React.cloneElement(children, { 'aria-describedby': id }) : children;
  return <span className={cx('ts-tip', open && 'ts-tip--open', className)} {...rest}>{child}<span id={id} role="tooltip" className="ts-tip__bubble">{label}</span></span>;
}
