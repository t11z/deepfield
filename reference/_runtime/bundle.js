/* @ds-bundle: {"format":4,"namespace":"TSprock","components":[{"name":"Tint"},{"name":"TintPicker"},{"name":"Register"},{"name":"Glyph"},{"name":"Brand"},{"name":"OrbitMotif"},{"name":"Scene"},{"name":"Button"},{"name":"IconButton"},{"name":"Link"},{"name":"SegmentedControl"},{"name":"Field"},{"name":"Input"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Radio"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"StatusDot"},{"name":"Chip"},{"name":"Kbd"},{"name":"Avatar"},{"name":"Callout"},{"name":"Toast"},{"name":"Progress"},{"name":"RingGauge"},{"name":"Spinner"},{"name":"EmptyState"},{"name":"Tooltip"},{"name":"Table"},{"name":"Stat"},{"name":"StatGroup"},{"name":"KeyValue"},{"name":"Sparkline"},{"name":"CodeBlock"},{"name":"InlineCode"},{"name":"Panel"},{"name":"Shell"},{"name":"Modal"},{"name":"Tabs"},{"name":"Disclosure"},{"name":"TopBar"},{"name":"SideNav"},{"name":"Breadcrumbs"},{"name":"Pagination"},{"name":"Toc"},{"name":"PrevNext"},{"name":"Kicker"},{"name":"Hero"},{"name":"FeatureCard"},{"name":"ProjectCard"},{"name":"Footer"},{"name":"Prose"},{"name":"Slide"},{"name":"BigNumber"}]} */
/* Thomas Sprock design system, components. MIT License, (c) 2026 Thomas Sprock. The name, the mark and the wordmark are not licensed. */
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // ../ds/project/components/src/brand.jsx
  var brand_exports = {};
  __export(brand_exports, {
    Glyph: () => Glyph,
    OrbitMotif: () => OrbitMotif,
    Register: () => Register,
    Scene: () => Scene,
    Tint: () => Tint,
    TintPicker: () => TintPicker
  });

  // ../ds/project/components/src/util.js
  var React = window.React;
  var cx = (...parts) => parts.filter(Boolean).join(" ");
  var reg = (size) => size === "compact" ? "ts-compact" : size === "stage" ? "ts-stage" : "";
  var TINTS = ["o", "b", "a", "g", "k", "m"];
  var TintContext = React.createContext(null);
  function useTint(own) {
    const inherited = React.useContext(TintContext), t = own || inherited;
    return TINTS.indexOf(t) >= 0 ? t : void 0;
  }

  // ../ds/project/components/src/scene.js
  function rgbOf(css) {
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 1;
      const x = c.getContext("2d");
      x.fillStyle = "#8fc1ff";
      x.fillStyle = css;
      x.fillRect(0, 0, 1, 1);
      const d = x.getImageData(0, 0, 1, 1).data;
      return [d[0] / 255, d[1] / 255, d[2] / 255];
    } catch (e) {
      return [0.56, 0.76, 1];
    }
  }
  var gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  var DUST_VS = "uniform float uPx; attribute float aS; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=clamp(aS*.55,.5,1.); gl_PointSize=max(aS*uPx*10./(-mv.z),1.); gl_Position=projectionMatrix*mv; }";
  var DUST_FS = "uniform vec3 uC; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.05,d); gl_FragColor=vec4(uC*a*vA,a*vA); }";
  function dustCloud(T, n, place, px) {
    const pos = new Float32Array(n * 3), sz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      place(i, pos);
      sz[i] = Math.random() < 0.035 ? 2.4 + Math.random() * 1.4 : 0.75 + Math.random();
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    geo.setAttribute("aS", new T.BufferAttribute(sz, 1));
    const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: DUST_VS, fragmentShader: DUST_FS, uniforms: { uPx: { value: px }, uC: { value: new T.Color() } } });
    return new T.Points(geo, mat);
  }
  var shell = (r0, r1) => (i, pos) => {
    const u = Math.random() * 2 - 1, p = Math.random() * Math.PI * 2, rr = r0 + Math.random() * (r1 - r0), s = Math.sqrt(1 - u * u);
    pos[i * 3] = s * Math.cos(p) * rr;
    pos[i * 3 + 1] = u * rr;
    pos[i * 3 + 2] = s * Math.sin(p) * rr;
  };
  var CORE_VS = [
    "uniform float uT; varying vec3 vN; varying vec3 vV;",
    "float d(vec3 n){ return .17*sin(2.6*n.x+uT*.5)*sin(2.1*n.y-uT*.37)+.11*sin(3.1*n.z+1.7*n.x-uT*.44)+.06*sin(4.3*n.y+2.2*n.z+uT*.3); }",
    "vec3 P(vec3 n){ return n*(1.32+d(n)); }",
    "void main(){ vec3 n=normalize(position);",
    " vec3 t=normalize(cross(n,abs(n.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.))); vec3 b=cross(n,t); float e=.03;",
    " vec3 p0=P(n), p1=P(normalize(n+t*e)), p2=P(normalize(n+b*e));",
    " vec4 mv=modelViewMatrix*vec4(p0,1.); vN=normalize(normalMatrix*normalize(cross(p1-p0,p2-p0))); vV=normalize(-mv.xyz);",
    " gl_Position=projectionMatrix*mv; }"
  ].join("\n");
  var CORE_FS = [
    "uniform vec3 uTint; uniform vec3 uRim; varying vec3 vN; varying vec3 vV;",
    "void main(){ vec3 n=normalize(vN), v=normalize(vV); float f=pow(1.-max(dot(n,v),0.),2.4);",
    " vec3 rf=reflect(-v,n);",
    " float h1=pow(max(dot(rf,normalize(vec3(.45,.75,.5))),0.),70.);",
    " float h2=pow(max(dot(rf,normalize(vec3(-.7,.25,.65))),0.),18.)*.35;",
    " float band=smoothstep(.35,.95,sin(rf.y*4.+rf.x*2.5)*.5+.5)*.45+smoothstep(.8,1.,sin(rf.x*7.-rf.z*3.)*.5+.5)*.5;",
    " vec3 col=uTint*(.2+band)+uRim*f*.95+vec3(1.)*(h1*1.5+h2);",
    " gl_FragColor=vec4(col,clamp(.5+f*.65+h1+h2,0.,1.)); }"
  ].join("\n");
  function buildCore(T, g, pr, light) {
    const coreMat = new T.ShaderMaterial({ transparent: true, vertexShader: CORE_VS, fragmentShader: CORE_FS, uniforms: { uT: { value: 0 }, uTint: { value: new T.Color() }, uRim: { value: new T.Color() } } });
    const core = new T.Mesh(new T.IcosahedronGeometry(1, 40), coreMat);
    core.renderOrder = 2;
    g.add(core);
    const rings = [[2.35, 1.25, 0.35, 0.55, 0.1], [2.9, 0.5, -0.9, 0.32, -0.07], [3.7, 1.42, 0.18, 0.2, 0.04]].map((d) => {
      const pts = [];
      for (let i = 0; i < 256; i++) {
        const a = i / 256 * Math.PI * 2;
        pts.push(new T.Vector3(Math.cos(a) * d[0], 0, Math.sin(a) * d[0]));
      }
      const l = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: 13885166, transparent: true, opacity: d[3] }));
      l.rotation.set(d[1], 0, d[2]);
      l.userData.v = d[4];
      g.add(l);
      return l;
    });
    const N = light ? 3e3 : 7600, disc = Math.round(N * 0.88), halo = shell(2.4, 5.8);
    const dust = dustCloud(T, N, (i, pos) => {
      if (i >= disc) return halo(i, pos);
      const rad = 1.9 + Math.pow(Math.random(), 1.5) * 3.6, a = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * rad;
      pos[i * 3 + 1] = gauss() * (0.06 + rad * 0.035);
      pos[i * 3 + 2] = Math.sin(a) * rad;
    }, pr * 1.45);
    dust.rotation.set(0.32, 0, 0.28);
    g.add(dust);
    return {
      update(t) {
        coreMat.uniforms.uT.value = t;
        core.rotation.y = t * 0.12;
        dust.rotation.y = t * 0.035;
        rings.forEach((l) => {
          l.rotation.y = t * l.userData.v;
        });
      },
      tint(col, white, navy) {
        coreMat.uniforms.uRim.value.copy(col).lerp(white, 0.42);
        coreMat.uniforms.uTint.value.copy(col).lerp(navy, 0.72);
        dust.material.uniforms.uC.value.copy(col).lerp(white, 0.7);
      },
      scale(k) {
        dust.material.uniforms.uPx.value = pr * 1.45 * k;
      },
      dispose() {
        core.geometry.dispose();
        coreMat.dispose();
        dust.geometry.dispose();
        dust.material.dispose();
        rings.forEach((l) => {
          l.geometry.dispose();
          l.material.dispose();
        });
      }
    };
  }
  var STAR_VS = "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }";
  var STAR_FS = "uniform vec3 uC; uniform float uP; varying vec3 vN; varying vec3 vV; void main(){ float f=max(dot(normalize(vN),normalize(vV)),0.); vec3 col=mix(uC,vec3(1.),.12+.62*f*f)*(.92+.5*uP); gl_FragColor=vec4(col,1.); }";
  var BEAM_VS = "varying vec3 vN; varying vec3 vV; varying float vT; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); vT=uv.y; gl_Position=projectionMatrix*mv; }";
  var BEAM_FS = "uniform vec3 uC; uniform float uP; varying vec3 vN; varying vec3 vV; varying float vT; void main(){ float through=pow(abs(dot(normalize(vN),normalize(vV))),1.6); float along=pow(1.-vT,1.7); gl_FragColor=vec4(uC,through*along*(.34+.5*uP)); }";
  var JET_VS = [
    "uniform float uT,uPx; attribute float aT,aA,aR,aSide,aS; varying float vA;",
    "void main(){ float t=fract(aT+uT*.16); float y=.5+t*4.1; float rad=(.05+.5*t)*aR;",
    " vec4 mv=modelViewMatrix*vec4(cos(aA)*rad,aSide*y,sin(aA)*rad,1.); vA=(1.-t)*(1.-t);",
    " gl_PointSize=max(aS*uPx*10./(-mv.z),1.); gl_Position=projectionMatrix*mv; }"
  ].join("\n");
  var JET_FS = "uniform vec3 uC; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.05,d)*vA; gl_FragColor=vec4(uC*a,a); }";
  function buildPulsar(T, g, pr, light) {
    const made = [];
    const keep = (o) => {
      made.push(o);
      return o;
    };
    const frame = new T.Group();
    frame.rotation.set(0.44, 0, -0.16);
    g.add(frame);
    const spin = new T.Group();
    frame.add(spin);
    const mag = new T.Group();
    mag.rotation.z = 35 * Math.PI / 180;
    spin.add(mag);
    const starMat = keep(new T.ShaderMaterial({ vertexShader: STAR_VS, fragmentShader: STAR_FS, uniforms: { uC: { value: new T.Color() }, uP: { value: 0 } } }));
    mag.add(new T.Mesh(keep(new T.SphereGeometry(0.42, 40, 28)), starMat));
    const cv = document.createElement("canvas");
    cv.width = cv.height = 128;
    const cx2 = cv.getContext("2d"), gr = cx2.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,.9)");
    gr.addColorStop(0.25, "rgba(255,255,255,.3)");
    gr.addColorStop(0.6, "rgba(255,255,255,.06)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    cx2.fillStyle = gr;
    cx2.fillRect(0, 0, 128, 128);
    const glowMat = keep(new T.SpriteMaterial({ map: keep(new T.CanvasTexture(cv)), blending: T.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false }));
    const glow = new T.Sprite(glowMat);
    g.add(glow);
    const lineMats = [0.5, 0.34, 0.2].map((op) => keep(new T.LineBasicMaterial({ transparent: true, opacity: op })));
    [1.45, 2.3, 3.3].forEach((L, li) => {
      for (let k = 0; k < 8; k++) {
        const phi = k / 8 * Math.PI * 2 + li * 0.2, pts = [];
        for (let i = 0; i <= 72; i++) {
          const th = i / 72 * Math.PI, r = L * Math.sin(th) * Math.sin(th), rho = r * Math.sin(th);
          pts.push(new T.Vector3(rho * Math.cos(phi), r * Math.cos(th), rho * Math.sin(phi)));
        }
        mag.add(new T.Line(keep(new T.BufferGeometry().setFromPoints(pts)), lineMats[li]));
      }
    });
    const beamGeo = keep(new T.CylinderGeometry(0.58, 0.06, 4.2, 40, 1, true));
    beamGeo.translate(0, 2.6, 0);
    const beams = [1, -1].map((side) => {
      const m = keep(new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, uniforms: { uC: { value: new T.Color() }, uP: { value: 0 } } }));
      const b = new T.Mesh(beamGeo, m);
      if (side < 0) b.rotation.z = Math.PI;
      mag.add(b);
      return m;
    });
    const N = light ? 700 : 1800, jet = keep(new T.BufferGeometry());
    const P = new Float32Array(N * 3), aT = new Float32Array(N), aA = new Float32Array(N), aR = new Float32Array(N), aSide = new Float32Array(N), aS = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      aT[i] = Math.random();
      aA[i] = Math.random() * Math.PI * 2;
      aR[i] = Math.sqrt(Math.random());
      aSide[i] = i % 2 ? 1 : -1;
      aS[i] = 0.6 + Math.random() * 1.1;
    }
    jet.setAttribute("position", new T.BufferAttribute(P, 3));
    jet.setAttribute("aT", new T.BufferAttribute(aT, 1));
    jet.setAttribute("aA", new T.BufferAttribute(aA, 1));
    jet.setAttribute("aR", new T.BufferAttribute(aR, 1));
    jet.setAttribute("aSide", new T.BufferAttribute(aSide, 1));
    jet.setAttribute("aS", new T.BufferAttribute(aS, 1));
    const jetMat = keep(new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: JET_VS, fragmentShader: JET_FS, uniforms: { uT: { value: 0 }, uPx: { value: pr * 1.3 }, uC: { value: new T.Color() } } }));
    const jets = new T.Points(jet, jetMat);
    jets.frustumCulled = false;
    mag.add(jets);
    const halo = dustCloud(T, light ? 900 : 2200, shell(2.2, 6.4), pr * 1.3);
    g.add(halo);
    const axis = new T.Vector3(), eye = new T.Vector3(), q = new T.Quaternion();
    return {
      update(t, cam) {
        spin.rotation.y = t * 0.15625;
        halo.rotation.y = t * 0.02;
        jetMat.uniforms.uT.value = t;
        mag.getWorldQuaternion(q);
        axis.set(0, 1, 0).applyQuaternion(q);
        mag.getWorldPosition(eye);
        eye.subVectors(cam.position, eye).normalize();
        const d = axis.dot(eye), up = Math.pow(Math.max(0, (d - 0.5) / 0.5), 2), dn = Math.pow(Math.max(0, (-d - 0.5) / 0.5), 2), p = Math.max(up, dn);
        beams[0].uniforms.uP.value = up;
        beams[1].uniforms.uP.value = dn;
        starMat.uniforms.uP.value = p;
        const s = 2.3 + p * 2.6;
        glow.scale.set(s, s, 1);
        glowMat.opacity = 0.5 + p * 0.5;
      },
      tint(col, white) {
        starMat.uniforms.uC.value.copy(col).lerp(white, 0.3);
        glowMat.color.copy(col).lerp(white, 0.35);
        lineMats.forEach((m) => m.color.copy(col).lerp(white, 0.45));
        beams.forEach((m) => m.uniforms.uC.value.copy(col).lerp(white, 0.3));
        jetMat.uniforms.uC.value.copy(col).lerp(white, 0.55);
        halo.material.uniforms.uC.value.copy(col).lerp(white, 0.75);
      },
      scale(k) {
        jetMat.uniforms.uPx.value = pr * 1.3 * k;
        halo.material.uniforms.uPx.value = pr * 1.3 * k;
      },
      dispose() {
        made.forEach((o) => o.dispose());
        halo.geometry.dispose();
        halo.material.dispose();
      }
    };
  }
  function startScene(el, canvas, opts) {
    const T = window.THREE, o = opts || {};
    if (!T || !el || !canvas) return null;
    let r;
    try {
      r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) {
      return null;
    }
    const pr = Math.min(window.devicePixelRatio || 1, 1.5);
    r.setPixelRatio(pr);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 100);
    cam.position.set(0, 0, 10);
    const g = new T.Group();
    scene.add(g);
    const impl = (o.variant === "core" ? buildCore : buildPulsar)(T, g, pr, o.density === "light");
    const white = new T.Color("#ffffff"), navy = new T.Color("#0a1120");
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { raf: 0, seen: true, paused: !!o.paused, focus: typeof o.focus === "number" ? o.focus : 0.5, t0: performance.now(), dead: false };
    const draw = () => {
      g.updateMatrixWorld(true);
      impl.update((performance.now() - state.t0) / 1e3, cam);
      r.render(scene, cam);
    };
    const loop = () => {
      state.raf = 0;
      if (state.dead) return;
      draw();
      if (!still && state.seen && !state.paused && !document.hidden) state.raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!state.raf && !state.dead) state.raf = requestAnimationFrame(loop);
    };
    const retint = () => {
      const c = rgbOf(getComputedStyle(el).getPropertyValue("--accent").trim() || "#8fc1ff");
      impl.tint(new T.Color(c[0], c[1], c[2]), white, navy);
      kick();
    };
    const fit = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      r.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      g.position.x = (state.focus - 0.5) * 2 * 10 * Math.tan(15 * Math.PI / 180) * (w / h);
      impl.scale(Math.max(0.6, Math.min(1.4, h / 440)));
      kick();
    };
    retint();
    fit();
    const ro = window.ResizeObserver ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(el);
    const io = window.IntersectionObserver ? new IntersectionObserver((e) => {
      state.seen = e[0].isIntersecting;
      if (state.seen) kick();
    }) : null;
    if (io) io.observe(el);
    const vis = () => kick();
    document.addEventListener("visibilitychange", vis);
    return {
      set(next) {
        if (next && typeof next.focus === "number") state.focus = next.focus;
        if (next && "paused" in next) state.paused = !!next.paused;
        fit();
      },
      retint,
      destroy(loseContext) {
        state.dead = true;
        cancelAnimationFrame(state.raf);
        if (ro) ro.disconnect();
        if (io) io.disconnect();
        document.removeEventListener("visibilitychange", vis);
        impl.dispose();
        r.dispose();
        if (loseContext && r.forceContextLoss) r.forceContextLoss();
      }
    };
  }

  // ../ds/project/components/src/brand.jsx
  function Tint({ tint = "o", theme, as: Tag = "div", className, style, children, ...rest }) {
    return /* @__PURE__ */ React.createElement(TintContext.Provider, { value: tint }, /* @__PURE__ */ React.createElement(Tag, { className, "data-tint": tint, "data-theme": theme, style, ...rest }, children));
  }
  var TINT_NAMES = { o: "Blue", b: "Ice", a: "Silver", g: "Gold", k: "Amber", m: "Red" };
  function TintPicker({ value, defaultValue = "o", onChange, label = true, className, ...rest }) {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value !== void 0 ? value : inner;
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-tintpick", className), role: "group", "aria-label": "Project tint", ...rest }, label ? /* @__PURE__ */ React.createElement("span", { className: "ts-label" }, label === true ? "Tint " + current.toUpperCase() : label) : null, Object.keys(TINT_NAMES).map((t) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: t,
        type: "button",
        className: "ts-tintpick__opt",
        "data-tint": t,
        "aria-pressed": t === current,
        "aria-label": "Tint " + t.toUpperCase() + ", " + TINT_NAMES[t],
        title: TINT_NAMES[t],
        onClick: () => {
          setInner(t);
          if (onChange) onChange(t);
        }
      },
      /* @__PURE__ */ React.createElement("i", null)
    )));
  }
  function Register({ value = "stage", as: Tag = "div", className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement(Tag, { className, "data-register": value === "compact" ? "compact" : "stage", ...rest }, children);
  }
  var MARK_FULL = { "loops": "M32 32L32.0 31.9L31.9 31.7L31.8 31.3L31.8 30.7L31.8 30.1L31.9 29.2L32.2 28.3L32.5 27.4L33.1 26.4L33.8 25.4L34.6 24.4L35.6 23.6L36.7 22.9L37.9 22.3L39.1 21.9L40.4 21.8L41.7 21.8L42.9 22.1L44.0 22.5L45.0 23.2L45.8 24.0L46.4 25.0L46.8 26.1L46.9 27.2L46.8 28.4L46.5 29.5L46.0 30.6L45.2 31.7L44.3 32.6L43.2 33.3L42.1 33.9L40.8 34.4L39.6 34.6L38.3 34.7L37.1 34.6L36.0 34.4L35.0 34.1L34.1 33.8L33.4 33.3L32.9 32.9L32.4 32.6L32.2 32.3L32.0 32.1ZM32 32L32.0 31.9L31.8 31.7L31.6 31.4L31.1 31.1L30.6 30.7L29.9 30.2L29.0 29.9L28.0 29.6L26.9 29.4L25.7 29.3L24.4 29.4L23.2 29.6L21.9 30.1L20.8 30.7L19.7 31.4L18.8 32.3L18.0 33.4L17.5 34.5L17.2 35.6L17.1 36.8L17.2 37.9L17.6 39.0L18.2 40.0L19.0 40.8L20.0 41.5L21.1 41.9L22.3 42.2L23.6 42.2L24.9 42.1L26.1 41.7L27.3 41.1L28.4 40.4L29.4 39.6L30.2 38.6L30.9 37.6L31.5 36.6L31.8 35.7L32.1 34.8L32.2 33.9L32.2 33.3L32.2 32.7L32.1 32.3L32.0 32.1ZM32 32L31.9 31.9L31.8 31.5L31.7 30.8L31.6 29.8L31.7 28.6L31.9 27.2L32.3 25.6L33.0 23.9L33.9 22.1L35.1 20.4L36.6 18.8L38.3 17.3L40.2 16.0L42.3 15.1L44.5 14.4L46.7 14.1L48.9 14.2L51.0 14.6L53.0 15.4L54.7 16.6L56.1 18.0L57.2 19.7L57.8 21.6L58.1 23.6L58.0 25.7L57.4 27.7L56.5 29.6L55.2 31.4L53.5 33.0L51.7 34.3L49.6 35.4L47.5 36.1L45.2 36.6L43.0 36.7L40.9 36.6L39.0 36.2L37.2 35.7L35.7 35.1L34.5 34.4L33.5 33.6L32.8 33.0L32.3 32.5L32.1 32.1ZM32 32L31.9 31.9L31.7 31.5L31.2 31.0L30.5 30.4L29.5 29.6L28.3 28.9L26.8 28.3L25.0 27.8L23.1 27.4L21.0 27.3L18.8 27.4L16.5 27.9L14.4 28.6L12.3 29.7L10.5 31.0L8.8 32.6L7.5 34.4L6.6 36.3L6.0 38.3L5.9 40.4L6.2 42.4L6.8 44.3L7.9 46.0L9.3 47.4L11.0 48.6L13.0 49.4L15.1 49.8L17.3 49.9L19.5 49.6L21.7 48.9L23.8 48.0L25.7 46.7L27.4 45.2L28.9 43.6L30.1 41.9L31.0 40.1L31.7 38.4L32.1 36.8L32.3 35.4L32.4 34.2L32.3 33.2L32.2 32.5L32.1 32.1Z", "sw": 2.2, "beams": "M27.7 24.7L16.4 5.2A31 31 0 0 1 20.5 3.2L28.8 24.1A8.5 8.5 0 0 0 27.7 24.7ZM36.3 39.3L47.6 58.8A31 31 0 0 1 43.5 60.8L35.2 39.9A8.5 8.5 0 0 0 36.3 39.3Z", "core": 5 };
  var MARK_SMALL = { "loops": "M32 32L32.0 31.9L31.8 31.5L31.7 30.9L31.7 30.0L31.7 28.8L31.9 27.5L32.3 26.0L32.9 24.5L33.8 22.8L34.9 21.2L36.2 19.7L37.8 18.3L39.6 17.2L41.6 16.3L43.6 15.7L45.7 15.4L47.7 15.5L49.7 15.9L51.5 16.6L53.1 17.7L54.4 19.0L55.4 20.6L56.0 22.3L56.3 24.2L56.1 26.1L55.6 28.0L54.7 29.8L53.5 31.5L52.0 32.9L50.3 34.2L48.4 35.1L46.4 35.8L44.3 36.2L42.3 36.4L40.3 36.3L38.5 35.9L36.9 35.5L35.5 34.9L34.3 34.2L33.4 33.5L32.7 32.9L32.3 32.4L32.1 32.1ZM32 32L31.9 31.9L31.7 31.6L31.3 31.1L30.6 30.5L29.7 29.8L28.5 29.1L27.1 28.5L25.5 28.1L23.7 27.7L21.7 27.6L19.7 27.8L17.6 28.2L15.6 28.9L13.7 29.8L12.0 31.1L10.5 32.5L9.3 34.2L8.4 36.0L7.9 37.9L7.7 39.8L8.0 41.7L8.6 43.4L9.6 45.0L10.9 46.3L12.5 47.4L14.3 48.1L16.3 48.5L18.3 48.6L20.4 48.3L22.4 47.7L24.4 46.8L26.2 45.7L27.8 44.3L29.1 42.8L30.2 41.2L31.1 39.5L31.7 38.0L32.1 36.5L32.3 35.2L32.3 34.0L32.3 33.1L32.2 32.5L32.0 32.1Z", "sw": 4.2, "beams": "M27.2 25.0L14.7 6.3A31 31 0 0 1 22.4 2.5L29.4 23.9A8.5 8.5 0 0 0 27.2 25.0ZM36.8 39.0L49.3 57.7A31 31 0 0 1 41.6 61.5L34.6 40.1A8.5 8.5 0 0 0 36.8 39.0Z", "core": 7 };
  function Glyph({ size = 20, form = "auto", title, className, ...rest }) {
    const m = form === "small" || form !== "full" && size < 24 ? MARK_SMALL : MARK_FULL;
    return /* @__PURE__ */ React.createElement("svg", { className: cx("ts-glyph", className), width: size, height: size, viewBox: "0 0 64 64", fill: "currentColor", role: title ? "img" : void 0, "aria-label": title, "aria-hidden": title ? void 0 : true, ...rest }, /* @__PURE__ */ React.createElement("path", { d: m.loops, fill: "none", stroke: "currentColor", strokeWidth: m.sw, strokeLinejoin: "round" }), /* @__PURE__ */ React.createElement("path", { d: m.beams }), /* @__PURE__ */ React.createElement("circle", { cx: "32", cy: "32", r: m.core }));
  }
  var BELT = { w: 320, h: 120, cx: 160, cy: 60, core: 13, tilt: -10, orbits: [[54, 14], [100, 26], [150, 40]] };
  var CROSS = { w: 240, h: 200, cx: 120, cy: 100, core: 30, tilt: 0, orbits: [[104, 36, -22], [66, 88, 18]] };
  function OrbitMotif({ variant = "belt", orbits, satellites, className, ...rest }) {
    const g = variant === "cross" ? CROSS : BELT;
    const list = g.orbits.slice(0, orbits || g.orbits.length);
    const sats = satellites || (variant === "cross" ? [{ orbit: 1, angle: 160, tone: "counter" }, { orbit: 2, angle: -60 }] : [{ orbit: 1, angle: 200 }, { orbit: 2, angle: -40 }, { orbit: 3, angle: 150, tone: "counter" }]);
    const at = (s) => {
      const o = list[Math.min(list.length, Math.max(1, s.orbit || 1)) - 1];
      const a = (s.angle || 0) * Math.PI / 180, t = (o[2] === void 0 ? g.tilt : o[2]) * Math.PI / 180;
      const x = o[0] * Math.cos(a), y = o[1] * Math.sin(a);
      return [Math.round((g.cx + x * Math.cos(t) - y * Math.sin(t)) * 10) / 10, Math.round((g.cy + x * Math.sin(t) + y * Math.cos(t)) * 10) / 10];
    };
    return /* @__PURE__ */ React.createElement("svg", { className: cx("ts-motif", className), width: g.w, height: g.h, viewBox: `0 0 ${g.w} ${g.h}`, fill: "none", "aria-hidden": "true", ...rest }, list.map((o, i) => /* @__PURE__ */ React.createElement("ellipse", { key: i, className: "ts-motif__orbit", cx: g.cx, cy: g.cy, rx: o[0], ry: o[1], transform: `rotate(${o[2] === void 0 ? g.tilt : o[2]} ${g.cx} ${g.cy})` })), /* @__PURE__ */ React.createElement("circle", { className: "ts-motif__core", cx: g.cx, cy: g.cy, r: g.core }), /* @__PURE__ */ React.createElement("circle", { className: "ts-motif__spec", cx: Math.round((g.cx - g.core * 0.32) * 10) / 10, cy: Math.round((g.cy - g.core * 0.32) * 10) / 10, r: Math.round(g.core * 2.6) / 10 }), sats.map((s, i) => {
      const p = at(s);
      if (s.tone === "alert") return /* @__PURE__ */ React.createElement("circle", { key: i, cx: p[0], cy: p[1], r: "3.5", fill: "none", stroke: "var(--alert)", strokeWidth: "1.5" });
      if (s.tone === "ok") return /* @__PURE__ */ React.createElement("circle", { key: i, cx: p[0], cy: p[1], r: "3.5", fill: "var(--ok)" });
      return /* @__PURE__ */ React.createElement("circle", { key: i, className: cx("ts-motif__sat", s.tone === "counter" && "ts-motif__sat--counter"), cx: p[0], cy: p[1], r: "3" });
    }));
  }
  function Scene({ variant = "pulsar", tint, focus = 0.5, density = "full", paused = false, className, style, children, ...rest }) {
    const box = React.useRef(null), canvas = React.useRef(null), api = React.useRef(null);
    const [live, setLive] = React.useState(true);
    const t = useTint(tint);
    React.useEffect(() => {
      const ctl = startScene(box.current, canvas.current, { variant, density, focus, paused });
      if (!ctl) {
        setLive(false);
        return void 0;
      }
      api.current = ctl;
      return () => {
        api.current = null;
        ctl.destroy();
      };
    }, [density, variant]);
    React.useEffect(() => {
      if (api.current) api.current.retint();
    }, [t, variant]);
    React.useEffect(() => {
      if (api.current) api.current.set({ focus, paused });
    }, [focus, paused, variant]);
    return /* @__PURE__ */ React.createElement("div", { ref: box, className: cx("ts-scene", className), "data-theme": "dark", "data-tint": t, style, "aria-hidden": "true", ...rest }, live ? /* @__PURE__ */ React.createElement("canvas", { ref: canvas, key: variant }) : /* @__PURE__ */ React.createElement("div", { className: "ts-scene__fallback" }, variant === "core" ? /* @__PURE__ */ React.createElement(OrbitMotif, { variant: "cross" }) : /* @__PURE__ */ React.createElement(Glyph, { size: 160, form: "full" })), children);
  }

  // ../ds/project/components/src/actions.jsx
  var actions_exports = {};
  __export(actions_exports, {
    Button: () => Button,
    IconButton: () => IconButton,
    Link: () => Link,
    SegmentedControl: () => SegmentedControl
  });

  // ../ds/project/components/src/status.jsx
  var status_exports = {};
  __export(status_exports, {
    Avatar: () => Avatar,
    Callout: () => Callout,
    Chip: () => Chip,
    EmptyState: () => EmptyState,
    Kbd: () => Kbd,
    Progress: () => Progress,
    RingGauge: () => RingGauge,
    Spinner: () => Spinner,
    StatusDot: () => StatusDot,
    Toast: () => Toast,
    Tooltip: () => Tooltip
  });
  function StatusDot({ tone = "neutral", className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("span", { className: cx("ts-status", "ts-status--" + tone, className), ...rest }, /* @__PURE__ */ React.createElement("i", { className: "ts-status__dot", "aria-hidden": "true" }), children);
  }
  function Chip({ tone, selected, count, onClick, size, className, children, ...rest }) {
    const Tag = onClick ? "button" : "span";
    const body = tone ? /* @__PURE__ */ React.createElement(StatusDot, { tone }, children) : children;
    return /* @__PURE__ */ React.createElement(
      Tag,
      {
        className: cx("ts-chip", selected && "ts-chip--selected", reg(size), className),
        type: onClick ? "button" : void 0,
        "aria-pressed": onClick ? !!selected : void 0,
        onClick,
        ...rest
      },
      body,
      count !== void 0 ? /* @__PURE__ */ React.createElement("span", { className: "ts-chip__count" }, count) : null
    );
  }
  function Kbd({ className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("kbd", { className: cx("ts-kbd", className), ...rest }, children);
  }
  function Avatar({ name = "", size, className, ...rest }) {
    const initials = name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    return /* @__PURE__ */ React.createElement("span", { className: cx("ts-avatar", size === "lg" && "ts-avatar--lg", className), role: "img", "aria-label": name, ...rest }, initials);
  }
  var RingIcon = ({ hollow }) => /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("circle", { cx: "8", cy: "8", r: "7", stroke: "currentColor" }), hollow ? null : /* @__PURE__ */ React.createElement("circle", { cx: "8", cy: "8", r: "2", fill: "currentColor" }));
  function Callout({ tone = "info", title, size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-callout", tone !== "info" && "ts-callout--" + tone, reg(size), className), role: tone === "alert" ? "alert" : "note", ...rest }, /* @__PURE__ */ React.createElement("span", { className: "ts-callout__icon" }, /* @__PURE__ */ React.createElement(RingIcon, { hollow: tone === "alert" })), /* @__PURE__ */ React.createElement("span", null, title ? /* @__PURE__ */ React.createElement("b", { className: "ts-callout__title" }, title) : null, children));
  }
  function Toast({ tone = "ok", action, onClose, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-toast ts-compact", className), role: "status", ...rest }, /* @__PURE__ */ React.createElement(StatusDot, { tone }), /* @__PURE__ */ React.createElement("span", { className: "ts-toast__msg" }, children), action, onClose ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "ts-iconbtn", style: { width: 26, height: 26, borderColor: "transparent" }, "aria-label": "Dismiss", onClick: onClose }, /* @__PURE__ */ React.createElement("svg", { width: "10", height: "10", viewBox: "0 0 10 10", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M1 1l8 8M9 1L1 9", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }))) : null);
  }
  function Progress({ value = 0, max = 100, label, valueLabel, tone, inline, className, ...rest }) {
    const pct = Math.max(0, Math.min(100, value / max * 100));
    const text = valueLabel !== void 0 ? valueLabel : Math.round(pct) + " %";
    const track = /* @__PURE__ */ React.createElement("div", { className: "ts-progress__track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, "aria-label": typeof label === "string" ? label : void 0 }, /* @__PURE__ */ React.createElement("div", { className: "ts-progress__fill", style: { width: pct + "%" } }));
    if (inline) return /* @__PURE__ */ React.createElement("span", { className: cx("ts-progress ts-progress--inline", tone && "ts-progress--" + tone, className), ...rest }, track, text);
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-progress", tone && "ts-progress--" + tone, className), ...rest }, label || valueLabel !== void 0 ? /* @__PURE__ */ React.createElement("div", { className: "ts-progress__meta" }, /* @__PURE__ */ React.createElement("span", null, label), /* @__PURE__ */ React.createElement("b", null, text)) : null, track);
  }
  function RingGauge({ value = 0, max = 100, size = 84, variant = "stage", display, label, tone, className, ...rest }) {
    const pct = Math.max(0, Math.min(1, value / max)), c = size / 2, r = c - 6, len = 2 * Math.PI * r;
    const a = pct * 2 * Math.PI - Math.PI / 2, compact = variant === "compact";
    return /* @__PURE__ */ React.createElement(
      "span",
      {
        className: cx("ts-ring", tone && "ts-ring--" + tone, className),
        style: { width: size, height: size },
        role: "meter",
        "aria-valuemin": 0,
        "aria-valuemax": max,
        "aria-valuenow": value,
        "aria-label": typeof label === "string" ? label : void 0,
        ...rest
      },
      /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: `0 0 ${size} ${size}`, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("circle", { className: "ts-ring__track", cx: c, cy: c, r }), /* @__PURE__ */ React.createElement("circle", { className: "ts-ring__arc", cx: c, cy: c, r, strokeWidth: compact ? 2 : 1.5, strokeDasharray: `${pct * len} ${len}`, transform: `rotate(-90 ${c} ${c})` }), compact || pct <= 0 ? null : /* @__PURE__ */ React.createElement("circle", { className: "ts-ring__end", cx: c + r * Math.cos(a), cy: c + r * Math.sin(a), r: "3" })),
      /* @__PURE__ */ React.createElement("span", { className: "ts-ring__inner" }, /* @__PURE__ */ React.createElement("span", { className: "ts-ring__value", style: size < 72 ? { fontSize: 16, lineHeight: "20px" } : void 0 }, display !== void 0 ? display : Math.round(pct * 100) + "%"), label ? /* @__PURE__ */ React.createElement("span", { className: "ts-ring__label", style: { fontSize: 9 } }, label) : null)
    );
  }
  function Spinner({ size = 16, label = "Loading", className, ...rest }) {
    return /* @__PURE__ */ React.createElement("span", { className: cx("ts-spinner", className), role: "status", "aria-label": label, ...rest }, /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("circle", { cx: "8", cy: "8", r: "6.5", stroke: "currentColor", strokeOpacity: ".3" }), /* @__PURE__ */ React.createElement("circle", { cx: "8", cy: "1.5", r: "1.5", fill: "currentColor" })));
  }
  function EmptyState({ title, text, action, motif, size, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-empty", reg(size), className), ...rest }, motif === null ? null : motif || /* @__PURE__ */ React.createElement(OrbitMotif, { satellites: [{ orbit: 2, angle: -40 }] }), /* @__PURE__ */ React.createElement("h3", { className: "ts-empty__title" }, title), text ? /* @__PURE__ */ React.createElement("p", { className: "ts-empty__text" }, text) : null, action);
  }
  function Tooltip({ label, open, className, children, ...rest }) {
    const id = React.useId();
    const child = React.isValidElement(children) ? React.cloneElement(children, { "aria-describedby": id }) : children;
    return /* @__PURE__ */ React.createElement("span", { className: cx("ts-tip", open && "ts-tip--open", className), ...rest }, child, /* @__PURE__ */ React.createElement("span", { id, role: "tooltip", className: "ts-tip__bubble" }, label));
  }

  // ../ds/project/components/src/actions.jsx
  function Button({ variant = "secondary", size, block, loading, disabled, href, iconLeft, iconRight, className, children, ...rest }) {
    const cls = cx("ts-btn", variant !== "secondary" && "ts-btn--" + variant, block && "ts-btn--block", loading && "ts-btn--loading", reg(size), className);
    const inner = /* @__PURE__ */ React.createElement(React.Fragment, null, loading ? /* @__PURE__ */ React.createElement(Spinner, { size: 14 }) : iconLeft, children, iconRight);
    if (href && !disabled) return /* @__PURE__ */ React.createElement("a", { className: cls, href, ...rest }, inner);
    return /* @__PURE__ */ React.createElement("button", { type: "button", className: cls, disabled, "aria-busy": loading || void 0, ...rest, onClick: loading ? void 0 : rest.onClick }, inner);
  }
  function IconButton({ label, size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("button", { type: "button", className: cx("ts-iconbtn", reg(size), className), "aria-label": label, title: label, ...rest }, children);
  }
  function Link({ href, quiet, external, className, children, ...rest }) {
    const ext = external ? { target: "_blank", rel: "noreferrer" } : null;
    return /* @__PURE__ */ React.createElement("a", { className: cx("ts-link", quiet && "ts-link--quiet", className), href, ...ext, ...rest }, children, external ? " \u2197" : null);
  }
  function SegmentedControl({ options = [], value, defaultValue, onChange, size, className, ...rest }) {
    const [inner, setInner] = React.useState(defaultValue !== void 0 ? defaultValue : options[0] && options[0].value);
    const current = value !== void 0 ? value : inner;
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-seg", reg(size), className), role: "group", ...rest }, options.map((o) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: o.value,
        type: "button",
        className: "ts-seg__opt",
        "aria-pressed": o.value === current,
        onClick: () => {
          setInner(o.value);
          if (onChange) onChange(o.value);
        }
      },
      o.label
    )));
  }

  // ../ds/project/components/src/forms.jsx
  var forms_exports = {};
  __export(forms_exports, {
    Checkbox: () => Checkbox,
    Field: () => Field,
    Input: () => Input,
    Radio: () => Radio,
    RadioGroup: () => RadioGroup,
    Select: () => Select,
    Switch: () => Switch,
    Textarea: () => Textarea
  });
  function Field({ label, hint, error, size, className, children }) {
    const id = React.useId(), noteId = id + "-note";
    const child = React.isValidElement(children) ? React.cloneElement(children, { id: children.props.id || id, invalid: children.props.invalid || !!error, "aria-describedby": hint || error ? noteId : void 0 }) : children;
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-field", reg(size), className) }, label ? /* @__PURE__ */ React.createElement("label", { className: "ts-field__label", htmlFor: React.isValidElement(children) && children.props.id || id }, label) : null, child, error ? /* @__PURE__ */ React.createElement("div", { id: noteId, className: "ts-field__error" }, error) : hint ? /* @__PURE__ */ React.createElement("div", { id: noteId, className: "ts-field__hint" }, hint) : null);
  }
  function Input({ prefix, suffix, invalid, disabled, size, className, style, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-input", invalid && "ts-input--invalid", disabled && "ts-input--disabled", reg(size), className), style }, prefix ? /* @__PURE__ */ React.createElement("span", { className: "ts-input__affix" }, prefix) : null, /* @__PURE__ */ React.createElement("input", { className: "ts-input__el", disabled, "aria-invalid": invalid || void 0, ...rest }), suffix ? /* @__PURE__ */ React.createElement("span", { className: "ts-input__affix" }, suffix) : null);
  }
  function Textarea({ invalid, disabled, size, rows = 3, className, style, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-input ts-input--area", invalid && "ts-input--invalid", disabled && "ts-input--disabled", reg(size), className), style }, /* @__PURE__ */ React.createElement("textarea", { className: "ts-input__el", rows, disabled, "aria-invalid": invalid || void 0, ...rest }));
  }
  function Select({ options, invalid, disabled, size, className, style, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-input ts-select", invalid && "ts-input--invalid", disabled && "ts-input--disabled", reg(size), className), style }, /* @__PURE__ */ React.createElement("select", { className: "ts-input__el", disabled, "aria-invalid": invalid || void 0, ...rest }, options ? options.map((o) => /* @__PURE__ */ React.createElement("option", { key: o.value, value: o.value }, o.label)) : children), /* @__PURE__ */ React.createElement("span", { className: "ts-input__affix", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("svg", { width: "10", height: "6", viewBox: "0 0 10 6", fill: "none" }, /* @__PURE__ */ React.createElement("path", { d: "M1 1l4 4 4-4", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }))));
  }
  var Tick = () => /* @__PURE__ */ React.createElement("svg", { width: "10", height: "8", viewBox: "0 0 10 8", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M1 4l2.6 2.6L9 1.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }));
  function Checkbox({ label, disabled, size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("label", { className: cx("ts-check", disabled && "ts-check--disabled", reg(size), className) }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", disabled, ...rest }), /* @__PURE__ */ React.createElement("span", { className: "ts-check__box" }, /* @__PURE__ */ React.createElement(Tick, null)), label || children);
  }
  function Radio({ label, disabled, size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("label", { className: cx("ts-check ts-check--radio", disabled && "ts-check--disabled", reg(size), className) }, /* @__PURE__ */ React.createElement("input", { type: "radio", disabled, ...rest }), /* @__PURE__ */ React.createElement("span", { className: "ts-check__box" }), label || children);
  }
  function RadioGroup({ legend, name, options = [], value, defaultValue, onChange, row, size, className }) {
    const auto = React.useId();
    const [inner, setInner] = React.useState(defaultValue);
    const current = value !== void 0 ? value : inner;
    return /* @__PURE__ */ React.createElement("fieldset", { className: cx("ts-radiogroup", row && "ts-radiogroup--row", reg(size), className) }, legend ? /* @__PURE__ */ React.createElement("legend", { className: "ts-field__label", style: { padding: 0, marginBottom: 8 } }, legend) : null, options.map((o) => /* @__PURE__ */ React.createElement(
      Radio,
      {
        key: o.value,
        name: name || auto,
        value: o.value,
        label: o.label,
        disabled: o.disabled,
        checked: current === o.value,
        onChange: () => {
          setInner(o.value);
          if (onChange) onChange(o.value);
        }
      }
    )));
  }
  function Switch({ label, disabled, size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("label", { className: cx("ts-switch", disabled && "ts-switch--disabled", reg(size), className) }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", disabled, ...rest }), /* @__PURE__ */ React.createElement("span", { className: "ts-switch__track" }), label || children);
  }

  // ../ds/project/components/src/data.jsx
  var data_exports = {};
  __export(data_exports, {
    CodeBlock: () => CodeBlock,
    InlineCode: () => InlineCode,
    KeyValue: () => KeyValue,
    Sparkline: () => Sparkline,
    Stat: () => Stat,
    StatGroup: () => StatGroup,
    Table: () => Table
  });
  function Table({ columns = [], rows = [], rowKey = "id", selectedKey, onSelect, caption, size, className, ...rest }) {
    const cell = (c) => cx(c.lead && "ts-table__lead", c.mono && "ts-table__mono", c.align === "right" && "ts-table__right");
    return /* @__PURE__ */ React.createElement("table", { className: cx("ts-table", onSelect && "ts-table--selectable", reg(size), className), ...rest }, caption ? /* @__PURE__ */ React.createElement("caption", { className: "ts-sr" }, caption) : null, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, columns.map((c) => /* @__PURE__ */ React.createElement("th", { key: c.key, scope: "col", className: c.align === "right" ? "ts-table__right" : void 0, style: c.width ? { width: c.width } : void 0 }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((row, i) => {
      const k = row[rowKey] !== void 0 ? row[rowKey] : i, sel = selectedKey !== void 0 && selectedKey === k;
      return /* @__PURE__ */ React.createElement(
        "tr",
        {
          key: k,
          "aria-selected": selectedKey !== void 0 ? sel : void 0,
          tabIndex: onSelect ? 0 : void 0,
          onClick: onSelect ? () => onSelect(k, row) : void 0,
          onKeyDown: onSelect ? (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(k, row);
            }
          } : void 0
        },
        columns.map((c) => /* @__PURE__ */ React.createElement("td", { key: c.key, className: cell(c) || void 0 }, c.render ? c.render(row[c.key], row) : row[c.key]))
      );
    })));
  }
  function Stat({ label, value, unit, delta, deltaTone, size, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-stat", reg(size), className), ...rest }, /* @__PURE__ */ React.createElement("div", { className: "ts-label" }, label), /* @__PURE__ */ React.createElement("div", { className: "ts-stat__value" }, value, unit ? /* @__PURE__ */ React.createElement("span", { className: "ts-stat__unit" }, unit) : null), delta ? /* @__PURE__ */ React.createElement("div", { className: cx("ts-stat__delta", deltaTone && "ts-stat__delta--" + deltaTone) }, delta) : null);
  }
  function StatGroup({ size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-statgroup", reg(size), className), ...rest }, children);
  }
  function KeyValue({ items = [], className, ...rest }) {
    return /* @__PURE__ */ React.createElement("dl", { className: cx("ts-kv", className), ...rest }, items.map((it, i) => {
      const k = Array.isArray(it) ? it[0] : it.label, v = Array.isArray(it) ? it[1] : it.value;
      return /* @__PURE__ */ React.createElement(React.Fragment, { key: i }, /* @__PURE__ */ React.createElement("dt", null, k), /* @__PURE__ */ React.createElement("dd", null, v));
    }));
  }
  function Sparkline({ values = [], width = 96, height = 28, end = true, label, className, ...rest }) {
    if (values.length < 2) return null;
    const min = Math.min.apply(null, values), max = Math.max.apply(null, values), span = max - min || 1, pad = 3;
    const pts = values.map((v, i) => [pad + i / (values.length - 1) * (width - pad * 2), pad + (1 - (v - min) / span) * (height - pad * 2)]);
    const last = pts[pts.length - 1];
    return /* @__PURE__ */ React.createElement("svg", { className: cx("ts-spark", className), width, height, viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": label || "Trend", ...rest }, /* @__PURE__ */ React.createElement("polyline", { className: "ts-spark__line", points: pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ") }), end ? /* @__PURE__ */ React.createElement("circle", { className: "ts-spark__end", cx: last[0], cy: last[1], r: "2.2" }) : null);
  }
  function paint(line, lang, i) {
    const c = /^(\s*)(#|\/\/)(.*)$/.exec(line);
    if (c) return /* @__PURE__ */ React.createElement("span", { key: i, className: "ts-code__c" }, line + "\n");
    if (lang === "yaml" || lang === "json") {
      const m = /^(\s*-?\s*)("?[\w.-]+"?)(\s*:)(.*)$/.exec(line);
      if (m) return /* @__PURE__ */ React.createElement("span", { key: i }, m[1], /* @__PURE__ */ React.createElement("span", { className: "ts-code__k" }, m[2]), m[3], m[4].trim() ? /* @__PURE__ */ React.createElement("span", { className: "ts-code__s" }, m[4]) : m[4], "\n");
    }
    if (lang === "bash" || lang === "sh") {
      const m = /^(\s*\$?\s*)(\S+)(.*)$/.exec(line);
      if (m) return /* @__PURE__ */ React.createElement("span", { key: i }, m[1], /* @__PURE__ */ React.createElement("span", { className: "ts-code__k" }, m[2]), m[3], "\n");
    }
    return /* @__PURE__ */ React.createElement("span", { key: i }, line + "\n");
  }
  function CodeBlock({ title, lang = "text", code = "", copy = true, className, ...rest }) {
    const [done, setDone] = React.useState(false);
    const onCopy = () => {
      try {
        navigator.clipboard.writeText(code);
      } catch (e) {
      }
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    };
    const lines = code.replace(/\n$/, "").split("\n");
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-code", className), ...rest }, title || copy ? /* @__PURE__ */ React.createElement("div", { className: "ts-code__head" }, /* @__PURE__ */ React.createElement("span", { className: "ts-label" }, title || lang), copy ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "ts-code__copy ts-label", onClick: onCopy }, done ? "Copied" : "Copy") : null) : null, /* @__PURE__ */ React.createElement("pre", null, /* @__PURE__ */ React.createElement("code", null, lines.map((l, i) => paint(l, lang, i)))));
  }
  function InlineCode({ className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("code", { className: cx("ts-icode", className), ...rest }, children);
  }

  // ../ds/project/components/src/surfaces.jsx
  var surfaces_exports = {};
  __export(surfaces_exports, {
    Disclosure: () => Disclosure,
    Modal: () => Modal,
    Panel: () => Panel,
    Shell: () => Shell,
    Tabs: () => Tabs
  });
  function Panel({ title, actions, footer, flush, size, as: Tag = "section", className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement(Tag, { className: cx("ts-panel", flush && "ts-panel--flush", reg(size), className), ...rest }, title || actions ? /* @__PURE__ */ React.createElement("header", { className: "ts-panel__head" }, title ? /* @__PURE__ */ React.createElement("h3", { className: "ts-panel__title" }, title) : null, actions ? /* @__PURE__ */ React.createElement("div", { className: "ts-panel__actions" }, actions) : null) : null, /* @__PURE__ */ React.createElement("div", { className: "ts-panel__body" }, children), footer ? /* @__PURE__ */ React.createElement("footer", { className: "ts-panel__foot" }, footer) : null);
  }
  function Shell({ layout = "app", side, sideFooter, top, header, aside, sideWidth, asideWidth, className, style, children, ...rest }) {
    const vars = { ...sideWidth ? { "--ts-shell-side": typeof sideWidth === "number" ? sideWidth + "px" : sideWidth } : null, ...asideWidth ? { "--ts-shell-aside": typeof asideWidth === "number" ? asideWidth + "px" : asideWidth } : null, ...style };
    if (layout === "docs") {
      return /* @__PURE__ */ React.createElement("div", { className: cx("ts-shell ts-shell--docs", className), style: vars, ...rest }, /* @__PURE__ */ React.createElement("div", { className: "ts-shell__top" }, top), /* @__PURE__ */ React.createElement("div", { className: "ts-shell__side" }, side), /* @__PURE__ */ React.createElement("main", { className: "ts-shell__content" }, children), /* @__PURE__ */ React.createElement("aside", { className: "ts-shell__aside" }, aside));
    }
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-shell", !side && "ts-shell--bare", className), style: vars, ...rest }, side ? /* @__PURE__ */ React.createElement("div", { className: "ts-shell__side" }, side, sideFooter ? /* @__PURE__ */ React.createElement("div", { className: "ts-shell__sidefoot" }, sideFooter) : null) : null, /* @__PURE__ */ React.createElement("div", { className: "ts-shell__main" }, top, header ? /* @__PURE__ */ React.createElement("div", { className: "ts-shell__header" }, header) : null, /* @__PURE__ */ React.createElement("div", { className: cx("ts-shell__body", aside && "ts-shell__body--aside") }, /* @__PURE__ */ React.createElement("main", { className: "ts-shell__content" }, children), aside ? /* @__PURE__ */ React.createElement("aside", null, aside) : null)));
  }
  function Modal({ open = true, title, actions, onClose, inline, className, children, ...rest }) {
    const id = React.useId();
    React.useEffect(() => {
      if (!open || !onClose || inline) return void 0;
      const key = (e) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", key);
      return () => document.removeEventListener("keydown", key);
    }, [open, onClose, inline]);
    if (!open) return null;
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-modal__scrim", inline && "ts-modal__scrim--inline"), onClick: onClose ? (e) => {
      if (e.target === e.currentTarget) onClose();
    } : void 0 }, /* @__PURE__ */ React.createElement("div", { className: cx("ts-modal", className), role: "dialog", "aria-modal": inline ? void 0 : true, "aria-labelledby": title ? id : void 0, ...rest }, title ? /* @__PURE__ */ React.createElement("h2", { id, className: "ts-modal__title" }, title) : null, /* @__PURE__ */ React.createElement("div", { className: "ts-modal__body" }, children), actions ? /* @__PURE__ */ React.createElement("div", { className: "ts-modal__actions" }, actions) : null));
  }
  function Tabs({ tabs = [], value, defaultValue, onChange, size, className, ...rest }) {
    const base = React.useId();
    const [inner, setInner] = React.useState(defaultValue !== void 0 ? defaultValue : tabs[0] && tabs[0].id);
    const current = value !== void 0 ? value : inner, active = tabs.filter((t) => t.id === current)[0];
    const pick = (id) => {
      setInner(id);
      if (onChange) onChange(id);
    };
    const onKey = (e) => {
      const i = tabs.findIndex((t) => t.id === current), d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      pick(n.id);
      const el = document.getElementById(base + "-t-" + n.id);
      if (el) el.focus();
    };
    return /* @__PURE__ */ React.createElement("div", { className: cx("ts-tabs", reg(size), className), ...rest }, /* @__PURE__ */ React.createElement("div", { className: "ts-tabs__list", role: "tablist", onKeyDown: onKey }, tabs.map((t) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: t.id,
        id: base + "-t-" + t.id,
        type: "button",
        role: "tab",
        className: "ts-tabs__tab",
        "aria-selected": t.id === current,
        "aria-controls": base + "-p-" + t.id,
        tabIndex: t.id === current ? 0 : -1,
        onClick: () => pick(t.id)
      },
      t.label
    ))), active && active.content !== void 0 ? /* @__PURE__ */ React.createElement("div", { id: base + "-p-" + active.id, role: "tabpanel", "aria-labelledby": base + "-t-" + active.id, className: "ts-tabs__panel" }, active.content) : null);
  }
  function Disclosure({ title, defaultOpen, size, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("details", { className: cx("ts-disc", reg(size), className), open: defaultOpen || void 0, ...rest }, /* @__PURE__ */ React.createElement("summary", null, title), /* @__PURE__ */ React.createElement("div", { className: "ts-disc__body" }, children));
  }

  // ../ds/project/components/src/navigation.jsx
  var navigation_exports = {};
  __export(navigation_exports, {
    Brand: () => Brand,
    Breadcrumbs: () => Breadcrumbs,
    Pagination: () => Pagination,
    PrevNext: () => PrevNext,
    SideNav: () => SideNav,
    Toc: () => Toc,
    TopBar: () => TopBar
  });
  function Brand({ name = "Thomas Sprock", sub, glyph = true, href, className, ...rest }) {
    const Tag = href ? "a" : "span";
    return /* @__PURE__ */ React.createElement(Tag, { className: cx("ts-brand", className), href, ...rest }, glyph ? /* @__PURE__ */ React.createElement(Glyph, { size: 18 }) : null, name, sub ? /* @__PURE__ */ React.createElement("span", { className: "ts-brand__sub" }, sub) : null);
  }
  function TopBar({ brand, links = [], linksAlign, value, onSelect, end, bare, size, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("header", { className: cx("ts-topbar", bare && "ts-topbar--bare", linksAlign === "end" && "ts-topbar--linksend", reg(size), className), ...rest }, brand, links.length ? /* @__PURE__ */ React.createElement("nav", { className: "ts-topbar__links", "aria-label": "Primary" }, links.map((l) => /* @__PURE__ */ React.createElement("a", { key: l.id, className: "ts-topbar__link", href: l.href, "aria-current": l.id === value ? "page" : void 0, onClick: onSelect ? () => onSelect(l.id) : void 0 }, l.label))) : null, end ? /* @__PURE__ */ React.createElement("div", { className: "ts-topbar__end" }, end) : null);
  }
  function SideNav({ sections = [], value, onSelect, size, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("nav", { className: cx("ts-sidenav", reg(size), className), ...rest }, sections.map((s, i) => /* @__PURE__ */ React.createElement(React.Fragment, { key: i }, s.label ? /* @__PURE__ */ React.createElement("div", { className: "ts-sidenav__label ts-label" }, s.label) : null, s.items.map((it) => {
      const Tag = it.href ? "a" : "button";
      return /* @__PURE__ */ React.createElement(
        Tag,
        {
          key: it.id,
          className: "ts-sidenav__item",
          href: it.href,
          type: it.href ? void 0 : "button",
          "aria-current": it.id === value ? "page" : void 0,
          onClick: onSelect ? () => onSelect(it.id) : void 0
        },
        /* @__PURE__ */ React.createElement("i", { className: "ts-sidenav__dot", "aria-hidden": "true" }),
        it.label,
        it.badge !== void 0 ? /* @__PURE__ */ React.createElement("span", { className: "ts-sidenav__badge" }, it.badge) : null
      );
    }))));
  }
  function Breadcrumbs({ items = [], size, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("nav", { "aria-label": "Breadcrumb", className: cx(reg(size), className), ...rest }, /* @__PURE__ */ React.createElement("ol", { className: "ts-crumbs" }, items.map((it, i) => /* @__PURE__ */ React.createElement("li", { key: i, "aria-current": i === items.length - 1 ? "page" : void 0 }, it.href && i < items.length - 1 ? /* @__PURE__ */ React.createElement("a", { href: it.href }, it.label) : it.label))));
  }
  var Chevron = ({ flip }) => /* @__PURE__ */ React.createElement("svg", { width: "7", height: "12", viewBox: "0 0 7 12", fill: "none", "aria-hidden": "true", style: flip ? { transform: "scaleX(-1)" } : void 0 }, /* @__PURE__ */ React.createElement("path", { d: "M1 1l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }));
  function Pagination({ page = 1, pageCount = 1, onChange, summary, className, ...rest }) {
    const go = (p) => {
      if (onChange && p >= 1 && p <= pageCount && p !== page) onChange(p);
    };
    const pages = [];
    for (let p = 1; p <= pageCount; p++) if (p === 1 || p === pageCount || Math.abs(p - page) <= 1) pages.push(p);
    return /* @__PURE__ */ React.createElement("nav", { className: cx("ts-pager", className), "aria-label": "Pagination", ...rest }, summary ? /* @__PURE__ */ React.createElement("span", { style: { marginRight: "auto" } }, summary) : null, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ts-iconbtn", "aria-label": "Previous page", disabled: page <= 1, onClick: () => go(page - 1) }, /* @__PURE__ */ React.createElement(Chevron, { flip: true })), /* @__PURE__ */ React.createElement("span", { className: "ts-pager__pages" }, pages.map((p, i) => /* @__PURE__ */ React.createElement(React.Fragment, { key: p }, i > 0 && p - pages[i - 1] > 1 ? /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { alignSelf: "center", padding: "0 2px" } }, "\u2026") : null, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ts-pager__page", "aria-current": p === page ? "page" : void 0, onClick: () => go(p) }, p)))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "ts-iconbtn", "aria-label": "Next page", disabled: page >= pageCount, onClick: () => go(page + 1) }, /* @__PURE__ */ React.createElement(Chevron, null)));
  }
  function Toc({ title = "On this page", items = [], value, onSelect, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("nav", { className: cx("ts-toc", className), "aria-label": title, ...rest }, /* @__PURE__ */ React.createElement("div", { className: "ts-label" }, title), items.map((it) => /* @__PURE__ */ React.createElement(
      "a",
      {
        key: it.id,
        className: cx("ts-toc__link", it.level === 2 && "ts-toc__link--sub"),
        href: it.href || "#" + it.id,
        "aria-current": it.id === value ? "location" : void 0,
        onClick: onSelect ? () => onSelect(it.id) : void 0
      },
      it.label
    )));
  }
  function PrevNext({ prev, next, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("nav", { className: cx("ts-prevnext", className), "aria-label": "Pages", ...rest }, prev ? /* @__PURE__ */ React.createElement("a", { className: "ts-prevnext__card", href: prev.href }, /* @__PURE__ */ React.createElement("span", { className: "ts-label" }, "Previous"), /* @__PURE__ */ React.createElement("span", { className: "ts-prevnext__title" }, prev.label)) : null, next ? /* @__PURE__ */ React.createElement("a", { className: "ts-prevnext__card ts-prevnext__card--next", href: next.href }, /* @__PURE__ */ React.createElement("span", { className: "ts-label" }, "Next"), /* @__PURE__ */ React.createElement("span", { className: "ts-prevnext__title" }, next.label)) : null);
  }

  // ../ds/project/components/src/marketing.jsx
  var marketing_exports = {};
  __export(marketing_exports, {
    FeatureCard: () => FeatureCard,
    Footer: () => Footer,
    Hero: () => Hero,
    Kicker: () => Kicker,
    ProjectCard: () => ProjectCard
  });
  function Kicker({ plain, as: Tag = "div", className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement(Tag, { className: cx("ts-kicker", plain && "ts-kicker--plain", className), ...rest }, children);
  }
  function Hero({ kicker, title, text, actions, art, nav, corner, theme = "dark", className, style, children, ...rest }) {
    const t = useTint();
    return /* @__PURE__ */ React.createElement("section", { className: cx("ts-hero", className), "data-theme": theme, "data-tint": t, "data-register": "stage", style, ...rest }, art ? /* @__PURE__ */ React.createElement("div", { className: "ts-hero__art" }, art) : null, nav ? /* @__PURE__ */ React.createElement("div", { className: "ts-hero__nav" }, nav) : null, corner ? /* @__PURE__ */ React.createElement("div", { className: "ts-hero__corner" }, corner) : null, /* @__PURE__ */ React.createElement("div", { className: "ts-hero__copy" }, kicker ? /* @__PURE__ */ React.createElement(Kicker, null, kicker) : null, /* @__PURE__ */ React.createElement("h1", { className: "ts-hero__title" }, title), text ? /* @__PURE__ */ React.createElement("p", { className: "ts-hero__text" }, text) : null, actions ? /* @__PURE__ */ React.createElement("div", { className: "ts-hero__actions" }, actions) : null, children));
  }
  function FeatureCard({ index, title, text, link, className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("article", { className: cx("ts-feature", className), ...rest }, index !== void 0 ? /* @__PURE__ */ React.createElement("div", { className: "ts-feature__index" }, index) : null, /* @__PURE__ */ React.createElement("h3", { className: "ts-feature__title" }, title), text ? /* @__PURE__ */ React.createElement("p", { className: "ts-feature__text" }, text) : null, children, link ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Link, { href: link.href, quiet: true }, link.label)) : null);
  }
  function ProjectCard({ org, langs = [], name, text, links = [], tint, className, ...rest }) {
    const body = /* @__PURE__ */ React.createElement("article", { className: cx("ts-project", className), ...rest }, /* @__PURE__ */ React.createElement(Kicker, { plain: true }, [org].concat(langs).filter(Boolean).join(" \xB7 ")), /* @__PURE__ */ React.createElement("h2", { className: "ts-project__name" }, /* @__PURE__ */ React.createElement(Glyph, { size: 30 }), name), text ? /* @__PURE__ */ React.createElement("p", { className: "ts-project__text" }, text) : null, links.length ? /* @__PURE__ */ React.createElement("div", { className: "ts-project__links" }, links.map((l, i) => /* @__PURE__ */ React.createElement(Link, { key: i, href: l.href, quiet: true, external: true }, l.label))) : null);
    return tint ? /* @__PURE__ */ React.createElement(Tint, { tint }, body) : body;
  }
  function Footer({ note, links = [], className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement("footer", { className: cx("ts-footer", className), ...rest }, /* @__PURE__ */ React.createElement("span", { className: "ts-footer__note" }, note), children, links.length ? /* @__PURE__ */ React.createElement("nav", { className: "ts-footer__links", "aria-label": "Footer" }, links.map((l, i) => /* @__PURE__ */ React.createElement("a", { key: i, href: l.href }, l.label))) : null);
  }

  // ../ds/project/components/src/docs.jsx
  var docs_exports = {};
  __export(docs_exports, {
    Prose: () => Prose
  });
  function Prose({ as: Tag = "article", className, children, ...rest }) {
    return /* @__PURE__ */ React.createElement(Tag, { className: cx("ts-prose", className), ...rest }, children);
  }

  // ../ds/project/components/src/slides.jsx
  var slides_exports = {};
  __export(slides_exports, {
    BigNumber: () => BigNumber,
    Slide: () => Slide
  });
  function BigNumber({ value, unit, caption, className, ...rest }) {
    return /* @__PURE__ */ React.createElement("div", { className, ...rest }, /* @__PURE__ */ React.createElement("div", { className: "ts-bignum" }, value, unit ? /* @__PURE__ */ React.createElement("span", { className: "ts-bignum__unit" }, unit) : null), caption ? /* @__PURE__ */ React.createElement("span", { className: "ts-bignum__caption ts-label" }, caption) : null);
  }
  function Slide({ layout = "title", kicker, title, text, number, unit, footer = "tsprock.dev", page, art, theme, tint, className, style, children, ...rest }) {
    const t = useTint(tint);
    return /* @__PURE__ */ React.createElement("section", { className: cx("ts-slide", "ts-slide--" + layout, className), "data-theme": theme, "data-tint": theme || tint ? t : void 0, style, ...rest }, art ? /* @__PURE__ */ React.createElement("div", { className: "ts-slide__art" }, art) : null, /* @__PURE__ */ React.createElement("div", { className: "ts-slide__in" }, kicker ? /* @__PURE__ */ React.createElement("div", { className: "ts-slide__kicker" }, kicker) : null, layout === "number" && number !== void 0 ? /* @__PURE__ */ React.createElement(BigNumber, { className: "ts-slide__num", value: number, unit }) : null, title ? /* @__PURE__ */ React.createElement("h2", { className: "ts-slide__title" }, title) : null, text ? /* @__PURE__ */ React.createElement("p", { className: "ts-slide__text" }, text) : null, children ? /* @__PURE__ */ React.createElement("div", { className: "ts-slide__body" }, children) : null), /* @__PURE__ */ React.createElement("div", { className: "ts-slide__foot" }, /* @__PURE__ */ React.createElement("span", null, footer), page !== void 0 ? /* @__PURE__ */ React.createElement("span", null, page) : null));
  }

  // ../ds/project/components/src/index.jsx
  window.TSprock = Object.assign(window.TSprock || {}, brand_exports, actions_exports, forms_exports, status_exports, data_exports, surfaces_exports, navigation_exports, marketing_exports, docs_exports, slides_exports);
})();
