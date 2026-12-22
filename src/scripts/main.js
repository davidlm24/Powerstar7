/* What every page loads: the closing banner's drawings, the icons, the page
   heads' soft light, the header's menus, the light under the cursor, the
   floating controls and the row of services. The forms, the prices and the section entrances are in public/assets/js/site.js.

   Loaded from the head (Base.astro) as a module: it runs once the page is
   parsed, before the home hero's own script, which takes the printer and the
   brush from here. */
import { mount } from './dither.js';
import * as draw from './drawings.js';
import { drawIcon } from './icons.js';
import { menus } from './menu.js';
import { cursorLight } from './cursor-light.js';
import { controls } from './controls.js';
import { jump } from './jump.js';

window.DA = { mount, draw };

const root = document.documentElement;
const token = (name) => getComputedStyle(root).getPropertyValue(name).trim();

/* The three inks: on the blue panels white, sky and deep teal; on the page
   the text's own colour, the icons' purple and the accent blue. The "more"
   drawing lights its arrow with the third ink, straight on the ground: on
   blue that arrow stays white. */
const onBlue = () => ['#ffffff', '#9fd8ff', '#06283d'];
const moreOnBlue = () => ['#ffffff', '#9fd8ff', '#ffffff'];
const onPage = () => [token('--fg'), token('--glyph-accent'), token('--accent-fn')];

/* Each part on its own: one that fails never takes the next with it. */
const part = (run) => {
  try {
    run();
  } catch (error) {
    console.error(error);
  }
};

/* --- The changing drawing in "Start a project" ------------------------------ */
part(() => {
  document.querySelectorAll('[data-banner]').forEach((cv) => {
    mount(cv, {
      vw: 400,
      vh: 300,
      frames: draw.banner.length,
      hold: 3000,
      rest: 600,
      move: 1300,
      tail: 0,
      spark: 0,
      dot: 1,
      gw: 8,
      gh: 12,
      draw: (c, s) => draw.banner[s.i](c, s),
      inks: onBlue,
    });
  });
});

/* --- Icons ------------------------------------------------------------------- */
/* Still drawings of 100 x 100. Pointed at, or with the focus in their card,
   they rewrite themselves once into their answer, and back. */
const icon = (cv) => {
  if (cv.printer) return cv.printer;
  const small = Number(cv.dataset.size) <= 60;
  const printer = mount(cv, {
    vw: 100,
    vh: 100,
    frames: 2,
    auto: false,
    live: false,
    spark: 0,
    tail: 0,
    move: 620,
    dot: 1,
    gw: small ? 4 : 5,
    gh: small ? 5 : 7,
    draw: (c, s) => drawIcon(cv.dataset.icon, c, s.i === 1),
    inks: !cv.closest('.on-blue') ? onPage : cv.dataset.icon === 'more' ? moreOnBlue : onBlue,
  });
  cv.printer = printer;

  const zone = cv.closest('[data-glyph-zone], a, li') || cv;
  zone.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && printer.go(1));
  zone.addEventListener('pointerleave', () => printer.go(0));
  zone.addEventListener('focusin', () => printer.go(1));
  zone.addEventListener('focusout', () => printer.go(0));
  return printer;
};

part(() => document.querySelectorAll('#main [data-icon]').forEach(icon));

/* --- The soft light on the page heads and the price card ---------------------- */
/* Dither at its heart, thinning out into characters. x, y and r place it in
   the panel (r in px at a 1000px panel); narrow is for stacked panels, where
   the text runs the full width and the light keeps to the corner under it. */
const LIGHTS = {
  head: { x: 1.08, y: 0.5, r: 330, narrow: { x: 1, y: 1.12, r: 130 } },
  card: { x: 1.02, y: -0.04, r: 300, narrow: { x: 1.02, y: -0.04, r: 110 } },
};

part(() => {
  document.querySelectorAll('[data-field]').forEach((cv) => {
    const light = LIGHTS[cv.dataset.field];
    if (!light) return;
    mount(cv, {
      vw: 1000,
      vh: 300,
      fps: 11,
      dot: window.innerWidth < 700 ? 1 : 2,
      gw: 7,
      gh: 7,
      tail: 0.07,
      spark: 0,
      inks: onBlue,
      draw(c, s) {
        const { width: w, height: h } = c.canvas;
        const narrow = window.innerWidth < 960 || cv.clientWidth < 700;
        const at = narrow ? light.narrow : light;
        // A phone's corner stays a corner on a tablet: it never grows under the words.
        const unit = narrow ? (w / cv.clientWidth) * Math.min(cv.clientWidth / 420, 0.75) : w / 1000;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 3; i++) {
          const x = w * at.x + Math.sin(s.t * 0.23 + i * 2.1) * 46 * unit;
          const y = h * at.y + Math.cos(s.t * 0.19 + i * 1.7) * 30 * unit;
          c.fillStyle = draw.rad(c, x, y, at.r * unit * (0.62 + i * 0.22), [
            draw.ink(0.176, 0.096, 0),
            draw.ink(0.07, 0.051, 0),
            draw.ink(0, 0, 0),
          ]);
          c.fillRect(0, 0, w, h);
        }
      },
    });
  });
});

part(() => menus(icon));
part(cursorLight);
part(controls);
part(jump);
