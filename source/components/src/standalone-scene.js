/* standalone/scene.js is built from this file: the live scene for pages without React.
   Load three.js r158 (classic build) first, then this script. It starts every .ts-scene[data-scene] on the page.

   <div class="ts-scene" data-scene="pulsar" data-theme="dark" style="height:320px">
     <div class="ts-scene__fallback"> static SVG, shown without three.js or WebGL </div>
   </div>

   Attributes, read at start and watched afterwards:
     data-scene    "pulsar" (default) | "core"
     data-focus    0..1, horizontal position of the centre (default 0.5)
     data-density  "full" (default) | "light"
     data-paused   present = hold the current frame
   The light comes from --accent, so data-tint on the element or any ancestor tints the scene; changes are picked up.
   While the scene runs, the element carries data-scene-live and the stylesheet hides the fallback. */
import { startScene } from './scene.js';

const live = new Map();
let watch = null;

const read = (el) => {
  const f = parseFloat(el.getAttribute('data-focus'));
  return { variant: el.getAttribute('data-scene') === 'core' ? 'core' : 'pulsar', density: el.getAttribute('data-density') === 'light' ? 'light' : 'full',
    focus: f >= 0 && f <= 1 ? f : 0.5, paused: el.hasAttribute('data-paused') };
};

function retint() { live.forEach((x) => x.ctl.retint()); }

function unmount(el) {
  const x = live.get(el); if (!x) return;
  x.own.disconnect(); x.ctl.destroy(true); x.canvas.remove(); el.removeAttribute('data-scene-live'); live.delete(el);
  if (!live.size && watch) { watch.disconnect(); watch = null; }
}

function mount(el) {
  if (!el || !el.classList || !el.classList.contains('ts-scene')) return false;
  if (live.has(el)) return true;
  if (el.getAttribute('data-theme') !== 'dark') el.setAttribute('data-theme', 'dark');
  if (!el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', 'true');
  const opts = read(el), canvas = document.createElement('canvas');
  el.insertBefore(canvas, el.firstChild);
  const ctl = startScene(el, canvas, opts);
  if (!ctl) { canvas.remove(); return false; }
  el.setAttribute('data-scene-live', '');
  const own = new MutationObserver(() => {
    const next = read(el);
    if (next.variant !== opts.variant || next.density !== opts.density) { unmount(el); mount(el); } else ctl.set(next);
  });
  own.observe(el, { attributes: true, attributeFilter: ['data-scene', 'data-focus', 'data-density', 'data-paused'] });
  live.set(el, { ctl, canvas, own });
  if (!watch) { watch = new MutationObserver(retint); watch.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-tint', 'data-theme'] }); }
  return true;
}

function mountAll(root) {
  let n = 0;
  (root || document).querySelectorAll('.ts-scene[data-scene]').forEach((el) => { if (mount(el)) n++; });
  return n;
}

window.TSprockScene = { version: '1.0', mount, unmount, mountAll, retint };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mountAll()); else mountAll();
