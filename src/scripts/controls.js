/* The floating controls in the bottom right corner (Controls.astro): opens and
   closes the switches, and runs "Back to top". What each switch does is in
   Controls.astro (theme, animation) and site.js (currency). */
const root = document.documentElement;
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const LEAVE = 280; // ms after the mouse leaves, so a slip outside does not close it

export function controls() {
  const fab = document.querySelector('[data-fab]');
  if (!fab) return;
  const pill = fab.querySelector('.fab__pill');
  const button = fab.querySelector('.fab__main');
  const row = fab.querySelector('.fab__row');
  const top = fab.querySelector('[data-to-top]');

  let open = false;
  let kept = false; // opened on purpose (click, tap, Enter): leaving with the mouse does not close it
  let timer = 0;

  const show = (on, keep = false) => {
    clearTimeout(timer);
    open = on;
    kept = on && keep;
    fab.classList.toggle('is-open', on);
    button.setAttribute('aria-expanded', String(on));
  };

  const leave = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      // While the theme spreads over the page the pointer counts as outside it: look again after.
      let changing = false;
      try {
        changing = root.matches(':active-view-transition');
      } catch {
        /* a browser without that selector */
      }
      if (changing) leave();
      else if (!kept && !fab.matches(':hover') && !fab.querySelector(':focus-visible')) show(false);
    }, LEAVE);
  };

  pill.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer);
    if (!open) show(true);
  });
  /* "Back to top" counts as inside from here on: beside the pill on phones
     and tablets, it moves when the pill closes, and would slip out from under
     the finger that is pressing it. */
  fab.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && open && !kept) leave();
  });

  // Already open under the mouse, a click keeps it open; the next one closes it.
  button.addEventListener('click', () => (open && kept ? show(false) : show(true, true)));

  document.addEventListener('pointerdown', (e) => {
    if (open && !fab.contains(e.target)) show(false);
  });
  fab.addEventListener('focusout', (e) => {
    if (open && e.relatedTarget && !fab.contains(e.relatedTarget)) show(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !open) return;
    if (row.contains(document.activeElement)) button.focus({ preventScroll: true });
    show(false);
  });

  /* Back to top shows once the first screen has gone by. The focus goes up
     with the page, to the name in the bar, ringed only for the keyboard. */
  const look = () => fab.classList.toggle('is-down', window.scrollY > window.innerHeight * 0.7);
  window.addEventListener('scroll', look, { passive: true });
  look();
  top.addEventListener('click', (e) => {
    const still = lessMotion.matches || root.classList.contains('motion-off');
    window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
    const home = document.querySelector('.site-header .wordmark');
    show(false);
    if (home) home.focus({ preventScroll: true, focusVisible: e.detail === 0 });
  });
}
