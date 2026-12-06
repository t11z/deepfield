import { React, cx, useTintStyle } from './util.js';
import { Glyph, Tint } from './brand.jsx';
import { Link } from './actions.jsx';

export function Kicker({ plain, as: Tag = 'div', className, children, ...rest }) {
  return <Tag className={cx('ts-kicker', plain && 'ts-kicker--plain', className)} {...rest}>{children}</Tag>;
}

export function Hero({ kicker, title, text, actions, art, nav, corner, theme = 'dark', className, style, children, ...rest }) {
  const tStyle = useTintStyle();
  return (
    <section className={cx('ts-hero ts-stage', className)} data-theme={theme} style={{ ...tStyle, ...style }} {...rest}>
      {art ? <div className="ts-hero__art">{art}</div> : null}
      {nav ? <div className="ts-hero__nav">{nav}</div> : null}
      {corner ? <div className="ts-hero__corner">{corner}</div> : null}
      <div className="ts-hero__copy">
        {kicker ? <Kicker>{kicker}</Kicker> : null}
        <h1 className="ts-hero__title">{title}</h1>
        {text ? <p className="ts-hero__text">{text}</p> : null}
        {actions ? <div className="ts-hero__actions">{actions}</div> : null}
        {children}
      </div>
    </section>
  );
}

export function FeatureCard({ index, title, text, link, className, children, ...rest }) {
  return (
    <article className={cx('ts-feature', className)} {...rest}>
      {index !== undefined ? <div className="ts-feature__index">{index}</div> : null}
      <h3 className="ts-feature__title">{title}</h3>
      {text ? <p className="ts-feature__text">{text}</p> : null}
      {children}
      {link ? <div><Link href={link.href} quiet>{link.label}</Link></div> : null}
    </article>
  );
}

export function ProjectCard({ org, langs = [], name, text, links = [], tint, className, ...rest }) {
  const body = (
    <article className={cx('ts-project', className)} {...rest}>
      <Kicker plain>{[org].concat(langs).filter(Boolean).join(' · ')}</Kicker>
      <h2 className="ts-project__name"><Glyph size={30} />{name}</h2>
      {text ? <p className="ts-project__text">{text}</p> : null}
      {links.length ? <div className="ts-project__links">{links.map((l, i) => <Link key={i} href={l.href} quiet external>{l.label}</Link>)}</div> : null}
    </article>
  );
  return tint ? <Tint tint={tint}>{body}</Tint> : body;
}

export function Footer({ note, links = [], className, children, ...rest }) {
  return (
    <footer className={cx('ts-footer', className)} {...rest}>
      <span className="ts-footer__note">{note}</span>
      {children}
      {links.length ? <nav className="ts-footer__links" aria-label="Footer">{links.map((l, i) => <a key={i} href={l.href}>{l.label}</a>)}</nav> : null}
    </footer>
  );
}
