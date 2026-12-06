import { React, cx, reg } from './util.js';

export function Panel({ title, actions, footer, flush, size, as: Tag = 'section', className, children, ...rest }) {
  return (
    <Tag className={cx('ts-panel', flush && 'ts-panel--flush', reg(size), className)} {...rest}>
      {title || actions ? <header className="ts-panel__head">{title ? <h3 className="ts-panel__title">{title}</h3> : null}{actions ? <div className="ts-panel__actions">{actions}</div> : null}</header> : null}
      <div className="ts-panel__body">{children}</div>
      {footer ? <footer className="ts-panel__foot">{footer}</footer> : null}
    </Tag>
  );
}

export function Shell({ layout = 'app', side, sideFooter, top, header, aside, sideWidth, asideWidth, className, style, children, ...rest }) {
  const vars = { ...(sideWidth ? { '--ts-shell-side': typeof sideWidth === 'number' ? sideWidth + 'px' : sideWidth } : null), ...(asideWidth ? { '--ts-shell-aside': typeof asideWidth === 'number' ? asideWidth + 'px' : asideWidth } : null), ...style };
  if (layout === 'docs') {
    return (
      <div className={cx('ts-shell ts-shell--docs', className)} style={vars} {...rest}>
        <div className="ts-shell__top">{top}</div>
        <div className="ts-shell__side">{side}</div>
        <main className="ts-shell__content">{children}</main>
        <aside className="ts-shell__aside">{aside}</aside>
      </div>
    );
  }
  return (
    <div className={cx('ts-shell', !side && 'ts-shell--bare', className)} style={vars} {...rest}>
      {side ? <div className="ts-shell__side">{side}{sideFooter ? <div className="ts-shell__sidefoot">{sideFooter}</div> : null}</div> : null}
      <div className="ts-shell__main">
        {top}
        {header ? <div className="ts-shell__header">{header}</div> : null}
        <div className={cx('ts-shell__body', aside && 'ts-shell__body--aside')}>
          <main className="ts-shell__content">{children}</main>
          {aside ? <aside>{aside}</aside> : null}
        </div>
      </div>
    </div>
  );
}

export function Modal({ open = true, title, actions, onClose, inline, className, children, ...rest }) {
  const id = React.useId();
  React.useEffect(() => {
    if (!open || !onClose || inline) return undefined;
    const key = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key);
  }, [open, onClose, inline]);
  if (!open) return null;
  return (
    <div className={cx('ts-modal__scrim', inline && 'ts-modal__scrim--inline')} onClick={onClose ? (e) => { if (e.target === e.currentTarget) onClose(); } : undefined}>
      <div className={cx('ts-modal', className)} role="dialog" aria-modal={inline ? undefined : true} aria-labelledby={title ? id : undefined} {...rest}>
        {title ? <h2 id={id} className="ts-modal__title">{title}</h2> : null}
        <div className="ts-modal__body">{children}</div>
        {actions ? <div className="ts-modal__actions">{actions}</div> : null}
      </div>
    </div>
  );
}

export function Tabs({ tabs = [], value, defaultValue, onChange, size, className, ...rest }) {
  const base = React.useId();
  const [inner, setInner] = React.useState(defaultValue !== undefined ? defaultValue : tabs[0] && tabs[0].id);
  const current = value !== undefined ? value : inner, active = tabs.filter((t) => t.id === current)[0];
  const pick = (id) => { setInner(id); if (onChange) onChange(id); };
  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === current), d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return; e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n.id);
    const el = document.getElementById(base + '-t-' + n.id); if (el) el.focus();
  };
  return (
    <div className={cx('ts-tabs', reg(size), className)} {...rest}>
      <div className="ts-tabs__list" role="tablist" onKeyDown={onKey}>
        {tabs.map((t) => (
          <button key={t.id} id={base + '-t-' + t.id} type="button" role="tab" className="ts-tabs__tab" aria-selected={t.id === current}
            aria-controls={base + '-p-' + t.id} tabIndex={t.id === current ? 0 : -1} onClick={() => pick(t.id)}>{t.label}</button>
        ))}
      </div>
      {active && active.content !== undefined ? <div id={base + '-p-' + active.id} role="tabpanel" aria-labelledby={base + '-t-' + active.id} className="ts-tabs__panel">{active.content}</div> : null}
    </div>
  );
}

export function Disclosure({ title, defaultOpen, size, className, children, ...rest }) {
  return (
    <details className={cx('ts-disc', reg(size), className)} open={defaultOpen || undefined} {...rest}>
      <summary>{title}</summary>
      <div className="ts-disc__body">{children}</div>
    </details>
  );
}
