import { React, cx, reg } from './util.js';
import { Glyph } from './brand.jsx';

export function Brand({ name = 'Thomas Sprock', sub, glyph = true, href, className, ...rest }) {
  const Tag = href ? 'a' : 'span';
  return <Tag className={cx('ts-brand', className)} href={href} {...rest}>{glyph ? <Glyph size={18} /> : null}{name}{sub ? <span className="ts-brand__sub">{sub}</span> : null}</Tag>;
}

export function TopBar({ brand, links = [], linksAlign, value, onSelect, end, bare, size, className, ...rest }) {
  return (
    <header className={cx('ts-topbar', bare && 'ts-topbar--bare', linksAlign === 'end' && 'ts-topbar--linksend', reg(size), className)} {...rest}>
      {brand}
      {links.length ? (
        <nav className="ts-topbar__links" aria-label="Primary">
          {links.map((l) => <a key={l.id} className="ts-topbar__link" href={l.href} aria-current={l.id === value ? 'page' : undefined} onClick={onSelect ? () => onSelect(l.id) : undefined}>{l.label}</a>)}
        </nav>
      ) : null}
      {end ? <div className="ts-topbar__end">{end}</div> : null}
    </header>
  );
}

export function SideNav({ sections = [], value, onSelect, size, className, ...rest }) {
  return (
    <nav className={cx('ts-sidenav', reg(size), className)} {...rest}>
      {sections.map((s, i) => (
        <React.Fragment key={i}>
          {s.label ? <div className="ts-sidenav__label ts-label">{s.label}</div> : null}
          {s.items.map((it) => {
            const Tag = it.href ? 'a' : 'button';
            return (
              <Tag key={it.id} className="ts-sidenav__item" href={it.href} type={it.href ? undefined : 'button'} aria-current={it.id === value ? 'page' : undefined}
                onClick={onSelect ? () => onSelect(it.id) : undefined}>
                <i className="ts-sidenav__dot" aria-hidden="true" />{it.label}
                {it.badge !== undefined ? <span className="ts-sidenav__badge">{it.badge}</span> : null}
              </Tag>
            );
          })}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function Breadcrumbs({ items = [], size, className, ...rest }) {
  return (
    <nav aria-label="Breadcrumb" className={cx(reg(size), className)} {...rest}>
      <ol className="ts-crumbs">
        {items.map((it, i) => <li key={i} aria-current={i === items.length - 1 ? 'page' : undefined}>{it.href && i < items.length - 1 ? <a href={it.href}>{it.label}</a> : it.label}</li>)}
      </ol>
    </nav>
  );
}

const Chevron = ({ flip }) => <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}><path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export function Pagination({ page = 1, pageCount = 1, onChange, summary, className, ...rest }) {
  const go = (p) => { if (onChange && p >= 1 && p <= pageCount && p !== page) onChange(p); };
  const pages = []; for (let p = 1; p <= pageCount; p++) if (p === 1 || p === pageCount || Math.abs(p - page) <= 1) pages.push(p);
  return (
    <nav className={cx('ts-pager', className)} aria-label="Pagination" {...rest}>
      {summary ? <span style={{ marginRight: 'auto' }}>{summary}</span> : null}
      <button type="button" className="ts-iconbtn" aria-label="Previous page" disabled={page <= 1} onClick={() => go(page - 1)}><Chevron flip /></button>
      <span className="ts-pager__pages">
        {pages.map((p, i) => (
          <React.Fragment key={p}>
            {i > 0 && p - pages[i - 1] > 1 ? <span aria-hidden="true" style={{ alignSelf: 'center', padding: '0 2px' }}>…</span> : null}
            <button type="button" className="ts-pager__page" aria-current={p === page ? 'page' : undefined} onClick={() => go(p)}>{p}</button>
          </React.Fragment>
        ))}
      </span>
      <button type="button" className="ts-iconbtn" aria-label="Next page" disabled={page >= pageCount} onClick={() => go(page + 1)}><Chevron /></button>
    </nav>
  );
}

export function Toc({ title = 'On this page', items = [], value, onSelect, className, ...rest }) {
  return (
    <nav className={cx('ts-toc', className)} aria-label={title} {...rest}>
      <div className="ts-label">{title}</div>
      {items.map((it) => (
        <a key={it.id} className={cx('ts-toc__link', it.level === 2 && 'ts-toc__link--sub')} href={it.href || '#' + it.id} aria-current={it.id === value ? 'location' : undefined}
          onClick={onSelect ? () => onSelect(it.id) : undefined}>{it.label}</a>
      ))}
    </nav>
  );
}

export function PrevNext({ prev, next, className, ...rest }) {
  return (
    <nav className={cx('ts-prevnext', className)} aria-label="Pages" {...rest}>
      {prev ? <a className="ts-prevnext__card" href={prev.href}><span className="ts-label">Previous</span><span className="ts-prevnext__title">{prev.label}</span></a> : null}
      {next ? <a className="ts-prevnext__card ts-prevnext__card--next" href={next.href}><span className="ts-label">Next</span><span className="ts-prevnext__title">{next.label}</span></a> : null}
    </nav>
  );
}
