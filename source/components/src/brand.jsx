import { React, cx, reg, TintContext, useTint } from './util.js';
import { startScene } from './scene.js';

export function Tint({ tint = 'o', theme, as: Tag = 'div', className, style, children, ...rest }) {
  return (
    <TintContext.Provider value={tint}>
      <Tag className={className} data-tint={tint} data-theme={theme} style={style} {...rest}>{children}</Tag>
    </TintContext.Provider>
  );
}

const TINT_NAMES = { o: 'Blue', b: 'Ice', a: 'Silver', g: 'Gold', k: 'Amber', m: 'Red' };

export function TintPicker({ value, defaultValue = 'o', onChange, label = true, className, ...rest }) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  return (
    <div className={cx('ts-tintpick', className)} role="group" aria-label="Project tint" {...rest}>
      {label ? <span className="ts-label">{label === true ? 'Tint ' + current.toUpperCase() : label}</span> : null}
      {Object.keys(TINT_NAMES).map((t) => (
        <button key={t} type="button" className="ts-tintpick__opt" data-tint={t} aria-pressed={t === current} aria-label={'Tint ' + t.toUpperCase() + ', ' + TINT_NAMES[t]}
          title={TINT_NAMES[t]} onClick={() => { setInner(t); if (onChange) onChange(t); }}><i /></button>
      ))}
    </div>
  );
}

export function Register({ value = 'stage', as: Tag = 'div', className, children, ...rest }) {
  return <Tag className={className} data-register={value === 'compact' ? 'compact' : 'stage'} {...rest}>{children}</Tag>;
}

// The mark: a neutron star's dipole field. Field lines close around the core, the beams leave at the poles of the tilted magnetic axis.
const MARK_FULL = {"loops": "M32 32L32.0 31.9L31.9 31.7L31.8 31.3L31.8 30.7L31.8 30.1L31.9 29.2L32.2 28.3L32.5 27.4L33.1 26.4L33.8 25.4L34.6 24.4L35.6 23.6L36.7 22.9L37.9 22.3L39.1 21.9L40.4 21.8L41.7 21.8L42.9 22.1L44.0 22.5L45.0 23.2L45.8 24.0L46.4 25.0L46.8 26.1L46.9 27.2L46.8 28.4L46.5 29.5L46.0 30.6L45.2 31.7L44.3 32.6L43.2 33.3L42.1 33.9L40.8 34.4L39.6 34.6L38.3 34.7L37.1 34.6L36.0 34.4L35.0 34.1L34.1 33.8L33.4 33.3L32.9 32.9L32.4 32.6L32.2 32.3L32.0 32.1ZM32 32L32.0 31.9L31.8 31.7L31.6 31.4L31.1 31.1L30.6 30.7L29.9 30.2L29.0 29.9L28.0 29.6L26.9 29.4L25.7 29.3L24.4 29.4L23.2 29.6L21.9 30.1L20.8 30.7L19.7 31.4L18.8 32.3L18.0 33.4L17.5 34.5L17.2 35.6L17.1 36.8L17.2 37.9L17.6 39.0L18.2 40.0L19.0 40.8L20.0 41.5L21.1 41.9L22.3 42.2L23.6 42.2L24.9 42.1L26.1 41.7L27.3 41.1L28.4 40.4L29.4 39.6L30.2 38.6L30.9 37.6L31.5 36.6L31.8 35.7L32.1 34.8L32.2 33.9L32.2 33.3L32.2 32.7L32.1 32.3L32.0 32.1ZM32 32L31.9 31.9L31.8 31.5L31.7 30.8L31.6 29.8L31.7 28.6L31.9 27.2L32.3 25.6L33.0 23.9L33.9 22.1L35.1 20.4L36.6 18.8L38.3 17.3L40.2 16.0L42.3 15.1L44.5 14.4L46.7 14.1L48.9 14.2L51.0 14.6L53.0 15.4L54.7 16.6L56.1 18.0L57.2 19.7L57.8 21.6L58.1 23.6L58.0 25.7L57.4 27.7L56.5 29.6L55.2 31.4L53.5 33.0L51.7 34.3L49.6 35.4L47.5 36.1L45.2 36.6L43.0 36.7L40.9 36.6L39.0 36.2L37.2 35.7L35.7 35.1L34.5 34.4L33.5 33.6L32.8 33.0L32.3 32.5L32.1 32.1ZM32 32L31.9 31.9L31.7 31.5L31.2 31.0L30.5 30.4L29.5 29.6L28.3 28.9L26.8 28.3L25.0 27.8L23.1 27.4L21.0 27.3L18.8 27.4L16.5 27.9L14.4 28.6L12.3 29.7L10.5 31.0L8.8 32.6L7.5 34.4L6.6 36.3L6.0 38.3L5.9 40.4L6.2 42.4L6.8 44.3L7.9 46.0L9.3 47.4L11.0 48.6L13.0 49.4L15.1 49.8L17.3 49.9L19.5 49.6L21.7 48.9L23.8 48.0L25.7 46.7L27.4 45.2L28.9 43.6L30.1 41.9L31.0 40.1L31.7 38.4L32.1 36.8L32.3 35.4L32.4 34.2L32.3 33.2L32.2 32.5L32.1 32.1Z", "sw": 2.2, "beams": "M27.7 24.7L16.4 5.2A31 31 0 0 1 20.5 3.2L28.8 24.1A8.5 8.5 0 0 0 27.7 24.7ZM36.3 39.3L47.6 58.8A31 31 0 0 1 43.5 60.8L35.2 39.9A8.5 8.5 0 0 0 36.3 39.3Z", "core": 5};
const MARK_SMALL = {"loops": "M32 32L32.0 31.9L31.8 31.5L31.7 30.9L31.7 30.0L31.7 28.8L31.9 27.5L32.3 26.0L32.9 24.5L33.8 22.8L34.9 21.2L36.2 19.7L37.8 18.3L39.6 17.2L41.6 16.3L43.6 15.7L45.7 15.4L47.7 15.5L49.7 15.9L51.5 16.6L53.1 17.7L54.4 19.0L55.4 20.6L56.0 22.3L56.3 24.2L56.1 26.1L55.6 28.0L54.7 29.8L53.5 31.5L52.0 32.9L50.3 34.2L48.4 35.1L46.4 35.8L44.3 36.2L42.3 36.4L40.3 36.3L38.5 35.9L36.9 35.5L35.5 34.9L34.3 34.2L33.4 33.5L32.7 32.9L32.3 32.4L32.1 32.1ZM32 32L31.9 31.9L31.7 31.6L31.3 31.1L30.6 30.5L29.7 29.8L28.5 29.1L27.1 28.5L25.5 28.1L23.7 27.7L21.7 27.6L19.7 27.8L17.6 28.2L15.6 28.9L13.7 29.8L12.0 31.1L10.5 32.5L9.3 34.2L8.4 36.0L7.9 37.9L7.7 39.8L8.0 41.7L8.6 43.4L9.6 45.0L10.9 46.3L12.5 47.4L14.3 48.1L16.3 48.5L18.3 48.6L20.4 48.3L22.4 47.7L24.4 46.8L26.2 45.7L27.8 44.3L29.1 42.8L30.2 41.2L31.1 39.5L31.7 38.0L32.1 36.5L32.3 35.2L32.3 34.0L32.3 33.1L32.2 32.5L32.0 32.1Z", "sw": 4.2, "beams": "M27.2 25.0L14.7 6.3A31 31 0 0 1 22.4 2.5L29.4 23.9A8.5 8.5 0 0 0 27.2 25.0ZM36.8 39.0L49.3 57.7A31 31 0 0 1 41.6 61.5L34.6 40.1A8.5 8.5 0 0 0 36.8 39.0Z", "core": 7};

export function Glyph({ size = 20, form = 'auto', title, className, ...rest }) {
  const m = form === 'small' || (form !== 'full' && size < 24) ? MARK_SMALL : MARK_FULL;
  return (
    <svg className={cx('ts-glyph', className)} width={size} height={size} viewBox="0 0 64 64" fill="currentColor" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} {...rest}>
      <path d={m.loops} fill="none" stroke="currentColor" strokeWidth={m.sw} strokeLinejoin="round" />
      <path d={m.beams} />
      <circle cx="32" cy="32" r={m.core} />
    </svg>
  );
}

const BELT = { w: 320, h: 120, cx: 160, cy: 60, core: 13, tilt: -10, orbits: [[54, 14], [100, 26], [150, 40]] };
const CROSS = { w: 240, h: 200, cx: 120, cy: 100, core: 30, tilt: 0, orbits: [[104, 36, -22], [66, 88, 18]] };

export function OrbitMotif({ variant = 'belt', orbits, satellites, className, ...rest }) {
  const g = variant === 'cross' ? CROSS : BELT;
  const list = g.orbits.slice(0, orbits || g.orbits.length);
  const sats = satellites || (variant === 'cross'
    ? [{ orbit: 1, angle: 160, tone: 'counter' }, { orbit: 2, angle: -60 }]
    : [{ orbit: 1, angle: 200 }, { orbit: 2, angle: -40 }, { orbit: 3, angle: 150, tone: 'counter' }]);
  const at = (s) => {
    const o = list[Math.min(list.length, Math.max(1, s.orbit || 1)) - 1];
    const a = (s.angle || 0) * Math.PI / 180, t = ((o[2] === undefined ? g.tilt : o[2]) * Math.PI) / 180;
    const x = o[0] * Math.cos(a), y = o[1] * Math.sin(a);
    return [Math.round((g.cx + x * Math.cos(t) - y * Math.sin(t)) * 10) / 10, Math.round((g.cy + x * Math.sin(t) + y * Math.cos(t)) * 10) / 10];
  };
  return (
    <svg className={cx('ts-motif', className)} width={g.w} height={g.h} viewBox={`0 0 ${g.w} ${g.h}`} fill="none" aria-hidden="true" {...rest}>
      {list.map((o, i) => (
        <ellipse key={i} className="ts-motif__orbit" cx={g.cx} cy={g.cy} rx={o[0]} ry={o[1]} transform={`rotate(${o[2] === undefined ? g.tilt : o[2]} ${g.cx} ${g.cy})`} />
      ))}
      <circle className="ts-motif__core" cx={g.cx} cy={g.cy} r={g.core} />
      <circle className="ts-motif__spec" cx={Math.round((g.cx - g.core * 0.32) * 10) / 10} cy={Math.round((g.cy - g.core * 0.32) * 10) / 10} r={Math.round(g.core * 2.6) / 10} />
      {sats.map((s, i) => {
        const p = at(s);
        if (s.tone === 'alert') return <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="none" stroke="var(--alert)" strokeWidth="1.5" />;
        if (s.tone === 'ok') return <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="var(--ok)" />;
        return <circle key={i} className={cx('ts-motif__sat', s.tone === 'counter' && 'ts-motif__sat--counter')} cx={p[0]} cy={p[1]} r="3" />;
      })}
    </svg>
  );
}

/* The live scene of the brand, in two variants: "pulsar" (the logo in three dimensions, the default) and "core" (glass core, dust disc,
   orbits). Needs window.THREE (r158, classic build) on the page; without it, or without WebGL, a static SVG stands in.
   Pages without React run the same scene through standalone/scene.js. */
export function Scene({ variant = 'pulsar', tint, focus = 0.5, density = 'full', paused = false, className, style, children, ...rest }) {
  const box = React.useRef(null), canvas = React.useRef(null), api = React.useRef(null);
  const [live, setLive] = React.useState(true);
  const t = useTint(tint);

  React.useEffect(() => {
    const ctl = startScene(box.current, canvas.current, { variant, density, focus, paused });
    if (!ctl) { setLive(false); return undefined; }
    api.current = ctl;
    return () => { api.current = null; ctl.destroy(); };
  }, [density, variant]);

  React.useEffect(() => { if (api.current) api.current.retint(); }, [t, variant]);
  React.useEffect(() => { if (api.current) api.current.set({ focus, paused }); }, [focus, paused, variant]);

  return (
    <div ref={box} className={cx('ts-scene', className)} data-theme="dark" data-tint={t} style={style} aria-hidden="true" {...rest}>
      {live ? <canvas ref={canvas} key={variant} /> : <div className="ts-scene__fallback">{variant === 'core' ? <OrbitMotif variant="cross" /> : <Glyph size={160} form="full" />}</div>}
      {children}
    </div>
  );
}
