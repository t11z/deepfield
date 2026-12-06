import { React, cx, reg, TintContext, tintStyle, useTintStyle } from './util.js';

export function Tint({ tint = 'o', theme, as: Tag = 'div', className, style, children, ...rest }) {
  return (
    <TintContext.Provider value={tint}>
      <Tag className={cx('ts-tint', className)} data-theme={theme} style={{ ...tintStyle(tint), ...style }} {...rest}>{children}</Tag>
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
        <button key={t} type="button" className="ts-tintpick__opt" style={tintStyle(t)} aria-pressed={t === current} aria-label={'Tint ' + t.toUpperCase() + ', ' + TINT_NAMES[t]}
          title={TINT_NAMES[t]} onClick={() => { setInner(t); if (onChange) onChange(t); }}><i /></button>
      ))}
    </div>
  );
}

export function Register({ value = 'stage', as: Tag = 'div', className, children, ...rest }) {
  return <Tag className={cx(reg(value), className)} {...rest}>{children}</Tag>;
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
    return [g.cx + x * Math.cos(t) - y * Math.sin(t), g.cy + x * Math.sin(t) + y * Math.cos(t)];
  };
  return (
    <svg className={cx('ts-motif', className)} width={g.w} height={g.h} viewBox={`0 0 ${g.w} ${g.h}`} fill="none" aria-hidden="true" {...rest}>
      {list.map((o, i) => (
        <ellipse key={i} className="ts-motif__orbit" cx={g.cx} cy={g.cy} rx={o[0]} ry={o[1]} transform={`rotate(${o[2] === undefined ? g.tilt : o[2]} ${g.cx} ${g.cy})`} />
      ))}
      <circle className="ts-motif__core" cx={g.cx} cy={g.cy} r={g.core} />
      <circle className="ts-motif__spec" cx={g.cx - g.core * 0.32} cy={g.cy - g.core * 0.32} r={g.core * 0.26} />
      {sats.map((s, i) => {
        const p = at(s);
        if (s.tone === 'alert') return <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="none" stroke="var(--alert)" strokeWidth="1.5" />;
        if (s.tone === 'ok') return <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="var(--ok)" />;
        return <circle key={i} className={cx('ts-motif__sat', s.tone === 'counter' && 'ts-motif__sat--counter')} cx={p[0]} cy={p[1]} r="3" />;
      })}
    </svg>
  );
}

// Any CSS colour (hex, rgb(), oklch()) to [r, g, b] in 0..1, via a 1px canvas.
function rgbOf(css) {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 1;
    const x = c.getContext('2d'); x.fillStyle = '#8fc1ff'; x.fillStyle = css; x.fillRect(0, 0, 1, 1);
    const d = x.getImageData(0, 0, 1, 1).data; return [d[0] / 255, d[1] / 255, d[2] / 255];
  } catch (e) { return [0.56, 0.76, 1]; }
}
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const DUST_VS = 'uniform float uPx; attribute float aS; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=clamp(aS*.55,.5,1.); gl_PointSize=max(aS*uPx*10./(-mv.z),1.); gl_Position=projectionMatrix*mv; }';
const DUST_FS = 'uniform vec3 uC; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.05,d); gl_FragColor=vec4(uC*a*vA,a*vA); }';
function dustCloud(T, n, place, px) {
  const pos = new Float32Array(n * 3), sz = new Float32Array(n);
  for (let i = 0; i < n; i++) { place(i, pos); sz[i] = Math.random() < 0.035 ? 2.4 + Math.random() * 1.4 : 0.75 + Math.random(); }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('aS', new T.BufferAttribute(sz, 1));
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: DUST_VS, fragmentShader: DUST_FS, uniforms: { uPx: { value: px }, uC: { value: new T.Color() } } });
  return new T.Points(geo, mat);
}
const shell = (r0, r1) => (i, pos) => { const u = Math.random() * 2 - 1, p = Math.random() * Math.PI * 2, rr = r0 + Math.random() * (r1 - r0), s = Math.sqrt(1 - u * u);
  pos[i * 3] = s * Math.cos(p) * rr; pos[i * 3 + 1] = u * rr; pos[i * 3 + 2] = s * Math.sin(p) * rr; };

const CORE_VS = [
  'uniform float uT; varying vec3 vN; varying vec3 vV;',
  'float d(vec3 n){ return .17*sin(2.6*n.x+uT*.5)*sin(2.1*n.y-uT*.37)+.11*sin(3.1*n.z+1.7*n.x-uT*.44)+.06*sin(4.3*n.y+2.2*n.z+uT*.3); }',
  'vec3 P(vec3 n){ return n*(1.32+d(n)); }',
  'void main(){ vec3 n=normalize(position);',
  ' vec3 t=normalize(cross(n,abs(n.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.))); vec3 b=cross(n,t); float e=.03;',
  ' vec3 p0=P(n), p1=P(normalize(n+t*e)), p2=P(normalize(n+b*e));',
  ' vec4 mv=modelViewMatrix*vec4(p0,1.); vN=normalize(normalMatrix*normalize(cross(p1-p0,p2-p0))); vV=normalize(-mv.xyz);',
  ' gl_Position=projectionMatrix*mv; }'].join('\n');
const CORE_FS = [
  'uniform vec3 uTint; uniform vec3 uRim; varying vec3 vN; varying vec3 vV;',
  'void main(){ vec3 n=normalize(vN), v=normalize(vV); float f=pow(1.-max(dot(n,v),0.),2.4);',
  ' vec3 rf=reflect(-v,n);',
  ' float h1=pow(max(dot(rf,normalize(vec3(.45,.75,.5))),0.),70.);',
  ' float h2=pow(max(dot(rf,normalize(vec3(-.7,.25,.65))),0.),18.)*.35;',
  ' float band=smoothstep(.35,.95,sin(rf.y*4.+rf.x*2.5)*.5+.5)*.45+smoothstep(.8,1.,sin(rf.x*7.-rf.z*3.)*.5+.5)*.5;',
  ' vec3 col=uTint*(.2+band)+uRim*f*.95+vec3(1.)*(h1*1.5+h2);',
  ' gl_FragColor=vec4(col,clamp(.5+f*.65+h1+h2,0.,1.)); }'].join('\n');

/* Variant "core": glass core, tilted dust disc with a sparse halo, three hairline orbits. */
function buildCore(T, g, pr, light) {
  const coreMat = new T.ShaderMaterial({ transparent: true, vertexShader: CORE_VS, fragmentShader: CORE_FS, uniforms: { uT: { value: 0 }, uTint: { value: new T.Color() }, uRim: { value: new T.Color() } } });
  const core = new T.Mesh(new T.IcosahedronGeometry(1, 40), coreMat); core.renderOrder = 2; g.add(core);
  const rings = [[2.35, 1.25, 0.35, 0.55, 0.1], [2.9, 0.5, -0.9, 0.32, -0.07], [3.7, 1.42, 0.18, 0.2, 0.04]].map((d) => {
    const pts = []; for (let i = 0; i < 256; i++) { const a = (i / 256) * Math.PI * 2; pts.push(new T.Vector3(Math.cos(a) * d[0], 0, Math.sin(a) * d[0])); }
    const l = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: 0xd3deee, transparent: true, opacity: d[3] }));
    l.rotation.set(d[1], 0, d[2]); l.userData.v = d[4]; g.add(l); return l;
  });
  const N = light ? 3000 : 7600, disc = Math.round(N * 0.88), halo = shell(2.4, 5.8);
  const dust = dustCloud(T, N, (i, pos) => {
    if (i >= disc) return halo(i, pos);
    const rad = 1.9 + Math.pow(Math.random(), 1.5) * 3.6, a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * rad; pos[i * 3 + 1] = gauss() * (0.06 + rad * 0.035); pos[i * 3 + 2] = Math.sin(a) * rad;
  }, pr * 1.45);
  dust.rotation.set(0.32, 0, 0.28); g.add(dust);
  return {
    update(t) { coreMat.uniforms.uT.value = t; core.rotation.y = t * 0.12; dust.rotation.y = t * 0.035; rings.forEach((l) => { l.rotation.y = t * l.userData.v; }); },
    tint(col, white, navy) { coreMat.uniforms.uRim.value.copy(col).lerp(white, 0.42); coreMat.uniforms.uTint.value.copy(col).lerp(navy, 0.72); dust.material.uniforms.uC.value.copy(col).lerp(white, 0.7); },
    scale(k) { dust.material.uniforms.uPx.value = pr * 1.45 * k; },
    dispose() { core.geometry.dispose(); coreMat.dispose(); dust.geometry.dispose(); dust.material.dispose(); rings.forEach((l) => { l.geometry.dispose(); l.material.dispose(); }); },
  };
}

const STAR_VS = 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }';
const STAR_FS = 'uniform vec3 uC; uniform float uP; varying vec3 vN; varying vec3 vV; void main(){ float f=max(dot(normalize(vN),normalize(vV)),0.); vec3 col=mix(uC,vec3(1.),.12+.62*f*f)*(.92+.5*uP); gl_FragColor=vec4(col,1.); }';
const BEAM_VS = 'varying vec3 vN; varying vec3 vV; varying float vT; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); vT=uv.y; gl_Position=projectionMatrix*mv; }';
const BEAM_FS = 'uniform vec3 uC; uniform float uP; varying vec3 vN; varying vec3 vV; varying float vT; void main(){ float through=pow(abs(dot(normalize(vN),normalize(vV))),1.6); float along=pow(1.-vT,1.7); gl_FragColor=vec4(uC,through*along*(.34+.5*uP)); }';
const JET_VS = [
  'uniform float uT,uPx; attribute float aT,aA,aR,aSide,aS; varying float vA;',
  'void main(){ float t=fract(aT+uT*.16); float y=.5+t*4.1; float rad=(.05+.5*t)*aR;',
  ' vec4 mv=modelViewMatrix*vec4(cos(aA)*rad,aSide*y,sin(aA)*rad,1.); vA=(1.-t)*(1.-t);',
  ' gl_PointSize=max(aS*uPx*10./(-mv.z),1.); gl_Position=projectionMatrix*mv; }'].join('\n');
const JET_FS = 'uniform vec3 uC; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.05,d)*vA; gl_FragColor=vec4(uC*a,a); }';

/* Variant "pulsar": the logo in three dimensions. A dense star spins about its rotation axis; the magnetic axis is inclined to it,
   so the dipole field lines and the two beams sweep round like a lighthouse, and the star flares when a beam passes the viewer. */
function buildPulsar(T, g, pr, light) {
  const made = [];
  const keep = (o) => { made.push(o); return o; };
  const frame = new T.Group(); frame.rotation.set(0.44, 0, -0.16); g.add(frame);   // rotation axis, leaning towards the viewer
  const spin = new T.Group(); frame.add(spin);
  const mag = new T.Group(); mag.rotation.z = (35 * Math.PI) / 180; spin.add(mag);  // magnetic axis = local y

  const starMat = keep(new T.ShaderMaterial({ vertexShader: STAR_VS, fragmentShader: STAR_FS, uniforms: { uC: { value: new T.Color() }, uP: { value: 0 } } }));
  mag.add(new T.Mesh(keep(new T.SphereGeometry(0.42, 40, 28)), starMat));

  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const cx2 = cv.getContext('2d'), gr = cx2.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(0.25, 'rgba(255,255,255,.3)'); gr.addColorStop(0.6, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  cx2.fillStyle = gr; cx2.fillRect(0, 0, 128, 128);
  const glowMat = keep(new T.SpriteMaterial({ map: keep(new T.CanvasTexture(cv)), blending: T.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false }));
  const glow = new T.Sprite(glowMat); g.add(glow);

  const lineMats = [0.5, 0.34, 0.2].map((op) => keep(new T.LineBasicMaterial({ transparent: true, opacity: op })));
  [1.45, 2.3, 3.3].forEach((L, li) => {
    for (let k = 0; k < 8; k++) {
      const phi = (k / 8) * Math.PI * 2 + li * 0.2, pts = [];
      for (let i = 0; i <= 72; i++) { const th = (i / 72) * Math.PI, r = L * Math.sin(th) * Math.sin(th), rho = r * Math.sin(th); pts.push(new T.Vector3(rho * Math.cos(phi), r * Math.cos(th), rho * Math.sin(phi))); }
      mag.add(new T.Line(keep(new T.BufferGeometry().setFromPoints(pts)), lineMats[li]));
    }
  });

  const beamGeo = keep(new T.CylinderGeometry(0.58, 0.06, 4.2, 40, 1, true)); beamGeo.translate(0, 2.6, 0);
  const beams = [1, -1].map((side) => {
    const m = keep(new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, uniforms: { uC: { value: new T.Color() }, uP: { value: 0 } } }));
    const b = new T.Mesh(beamGeo, m); if (side < 0) b.rotation.z = Math.PI; mag.add(b); return m;
  });

  const N = light ? 700 : 1800, jet = keep(new T.BufferGeometry());
  const P = new Float32Array(N * 3), aT = new Float32Array(N), aA = new Float32Array(N), aR = new Float32Array(N), aSide = new Float32Array(N), aS = new Float32Array(N);
  for (let i = 0; i < N; i++) { aT[i] = Math.random(); aA[i] = Math.random() * Math.PI * 2; aR[i] = Math.sqrt(Math.random()); aSide[i] = i % 2 ? 1 : -1; aS[i] = 0.6 + Math.random() * 1.1; }
  jet.setAttribute('position', new T.BufferAttribute(P, 3)); jet.setAttribute('aT', new T.BufferAttribute(aT, 1)); jet.setAttribute('aA', new T.BufferAttribute(aA, 1));
  jet.setAttribute('aR', new T.BufferAttribute(aR, 1)); jet.setAttribute('aSide', new T.BufferAttribute(aSide, 1)); jet.setAttribute('aS', new T.BufferAttribute(aS, 1));
  const jetMat = keep(new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: JET_VS, fragmentShader: JET_FS, uniforms: { uT: { value: 0 }, uPx: { value: pr * 1.3 }, uC: { value: new T.Color() } } }));
  const jets = new T.Points(jet, jetMat); jets.frustumCulled = false; mag.add(jets);

  const halo = dustCloud(T, light ? 900 : 2200, shell(2.2, 6.4), pr * 1.3); g.add(halo);
  const axis = new T.Vector3(), eye = new T.Vector3(), q = new T.Quaternion();
  return {
    update(t, cam) {
      spin.rotation.y = t * 0.15625;   // one turn in about 40 s halo.rotation.y = t * 0.02; jetMat.uniforms.uT.value = t;
      mag.getWorldQuaternion(q); axis.set(0, 1, 0).applyQuaternion(q);
      mag.getWorldPosition(eye); eye.subVectors(cam.position, eye).normalize();
      const d = axis.dot(eye), up = Math.pow(Math.max(0, (d - 0.5) / 0.5), 2), dn = Math.pow(Math.max(0, (-d - 0.5) / 0.5), 2), p = Math.max(up, dn);
      beams[0].uniforms.uP.value = up; beams[1].uniforms.uP.value = dn; starMat.uniforms.uP.value = p;
      const s = 2.3 + p * 2.6; glow.scale.set(s, s, 1); glowMat.opacity = 0.5 + p * 0.5;
    },
    tint(col, white) {
      starMat.uniforms.uC.value.copy(col).lerp(white, 0.3); glowMat.color.copy(col).lerp(white, 0.35);
      lineMats.forEach((m) => m.color.copy(col).lerp(white, 0.45));
      beams.forEach((m) => m.uniforms.uC.value.copy(col).lerp(white, 0.3)); jetMat.uniforms.uC.value.copy(col).lerp(white, 0.55);
      halo.material.uniforms.uC.value.copy(col).lerp(white, 0.75);
    },
    scale(k) { jetMat.uniforms.uPx.value = pr * 1.3 * k; halo.material.uniforms.uPx.value = pr * 1.3 * k; },
    dispose() { made.forEach((o) => o.dispose()); halo.geometry.dispose(); halo.material.dispose(); },
  };
}

/* The live scene of the brand, in two variants: "core" (glass core, dust disc, orbits) and "pulsar" (the logo in three dimensions).
   Needs window.THREE (r158, classic build) on the page; without it, or without WebGL, a static SVG stands in. */
export function Scene({ variant = 'core', tint, focus = 0.5, density = 'full', paused = false, className, style, children, ...rest }) {
  const box = React.useRef(null), canvas = React.useRef(null), api = React.useRef(null);
  const [live, setLive] = React.useState(true);
  const tStyle = useTintStyle(tint);

  React.useEffect(() => {
    const T = window.THREE, el = box.current, cv = canvas.current;
    if (!T || !el || !cv) { setLive(false); return undefined; }
    let r;
    try { r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { setLive(false); return undefined; }
    const pr = Math.min(window.devicePixelRatio || 1, 1.5);
    r.setPixelRatio(pr);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 100);
    cam.position.set(0, 0, 10);
    const g = new T.Group(); scene.add(g);
    const impl = (variant === 'pulsar' ? buildPulsar : buildCore)(T, g, pr, density === 'light');
    const white = new T.Color('#ffffff'), navy = new T.Color('#0a1120');
    const retint = () => { const c = rgbOf(getComputedStyle(el).getPropertyValue('--accent').trim() || '#8fc1ff'); impl.tint(new T.Color(c[0], c[1], c[2]), white, navy); };
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { raf: 0, seen: true, paused: false, focus: 0.5, t0: performance.now() };
    const draw = () => { g.updateMatrixWorld(true); impl.update((performance.now() - state.t0) / 1000, cam); r.render(scene, cam); };
    const loop = () => { state.raf = 0; draw(); if (!still && state.seen && !state.paused && !document.hidden) state.raf = requestAnimationFrame(loop); };
    const kick = () => { if (!state.raf) state.raf = requestAnimationFrame(loop); };
    const fit = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      g.position.x = (state.focus - 0.5) * 2 * 10 * Math.tan((15 * Math.PI) / 180) * (w / h);
      impl.scale(Math.max(0.6, Math.min(1.4, h / 440))); kick();
    };
    api.current = { retint: () => { retint(); kick(); }, state, fit };
    retint(); fit();
    const ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (ro) ro.observe(el);
    const io = window.IntersectionObserver ? new IntersectionObserver((e) => { state.seen = e[0].isIntersecting; if (state.seen) kick(); }) : null; if (io) io.observe(el);
    const vis = () => kick(); document.addEventListener('visibilitychange', vis);
    return () => {
      cancelAnimationFrame(state.raf); if (ro) ro.disconnect(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', vis);
      api.current = null; impl.dispose(); r.dispose();
    };
  }, [density, variant]);

  React.useEffect(() => { if (api.current) api.current.retint(); }, [tint, tStyle && tStyle['--accent'], variant]);
  React.useEffect(() => { if (api.current) { api.current.state.focus = focus; api.current.state.paused = paused; api.current.fit(); } }, [focus, paused, variant]);

  return (
    <div ref={box} className={cx('ts-scene', className)} data-theme="dark" style={{ ...tStyle, ...style }} aria-hidden="true" {...rest}>
      {live ? <canvas ref={canvas} key={variant} /> : <div className="ts-scene__fallback">{variant === 'pulsar' ? <Glyph size={160} form="full" /> : <OrbitMotif variant="cross" />}</div>}
      {children}
    </div>
  );
}
