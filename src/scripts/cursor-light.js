/* A very soft light under the cursor (David, 2026-12-22): a little lighter
   than the ground in the dark theme, a light gray in the light one.

   One layer, fixed behind the whole page and moved with a transform, so
   nothing else is repainted. The grid's cells have no ground of their own
   (grid.css), so it shows through them; photographs and the blue panels
   cover it. The colours are in themes.css (--cursor-light).

   It trails the cursor slightly and comes to rest with it. There is none on
   touch screens, under reduced motion, or with the Animation switch
   off (global.css hides the layer). */
const TRAIL = 140; // ms to close about two thirds of the distance

export function cursorLight() {
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!mouse.matches || lessMotion.matches) return;

  const root = document.documentElement;
  const layer = document.createElement('div');
  layer.className = 'cursor-light';
  layer.setAttribute('aria-hidden', 'true');
  document.body.prepend(layer);

  const at = { x: 0, y: 0 };
  const to = { x: 0, y: 0 };
  let shown = false;
  let frame = 0;
  let last = 0;

  const step = (now) => {
    frame = 0;
    const dt = last ? Math.min(now - last, 64) : 16;
    last = now;
    const k = 1 - Math.exp(-dt / TRAIL);
    at.x += (to.x - at.x) * k;
    at.y += (to.y - at.y) * k;
    const there = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.4;
    if (there) Object.assign(at, to);
    layer.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0)`;
    if (there) last = 0;
    else frame = requestAnimationFrame(step);
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || root.classList.contains('motion-off')) return;
      to.x = e.clientX;
      to.y = e.clientY;
      if (!shown) {
        // It comes up where the cursor is, rather than travelling there.
        shown = true;
        Object.assign(at, to);
        layer.classList.add('is-on');
      }
      if (!frame) frame = requestAnimationFrame(step);
    },
    { passive: true },
  );
  root.addEventListener('pointerleave', () => {
    shown = false;
    layer.classList.remove('is-on');
  });
}
