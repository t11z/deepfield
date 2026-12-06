import { React, cx, useTintStyle } from './util.js';

export function BigNumber({ value, unit, caption, className, ...rest }) {
  return (
    <div className={className} {...rest}>
      <div className="ts-bignum">{value}{unit ? <span className="ts-bignum__unit">{unit}</span> : null}</div>
      {caption ? <span className="ts-bignum__caption ts-label">{caption}</span> : null}
    </div>
  );
}

export function Slide({ layout = 'title', kicker, title, text, number, unit, footer = 'tsprock.dev', page, art, theme, tint, className, style, children, ...rest }) {
  const tStyle = useTintStyle(tint);
  return (
    <section className={cx('ts-slide', 'ts-slide--' + layout, className)} data-theme={theme} style={{ ...(theme || tint ? tStyle : null), ...style }} {...rest}>
      {art ? <div className="ts-slide__art">{art}</div> : null}
      <div className="ts-slide__in">
        {kicker ? <div className="ts-slide__kicker">{kicker}</div> : null}
        {layout === 'number' && number !== undefined ? <BigNumber className="ts-slide__num" value={number} unit={unit} /> : null}
        {title ? <h2 className="ts-slide__title">{title}</h2> : null}
        {text ? <p className="ts-slide__text">{text}</p> : null}
        {children ? <div className="ts-slide__body">{children}</div> : null}
      </div>
      <div className="ts-slide__foot"><span>{footer}</span>{page !== undefined ? <span>{page}</span> : null}</div>
    </section>
  );
}
