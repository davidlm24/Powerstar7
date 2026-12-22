/* The row of services on the Services page (Services.astro): a pill that
   stays under the header while the services go by, with a fill on the one in
   view. Without this script it is still a row of links that stays in place. */
const root = document.documentElement;
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const still = () => lessMotion.matches || root.classList.contains('motion-off');

export function jump() {
  const nav = document.querySelector('[data-jump]');
  if (!nav) return;
  const track = nav.querySelector('.svc-jump__track');
  const links = [...track.querySelectorAll('a')];
  const places = links.map((a) => document.getElementById(a.hash.slice(1)));

  let at = -1;
  let held = -1; // the one just clicked, while the page travels to it
  let timer = 0;
  let frame = 0;

  /* The fill under the current name; `jumping` puts it there without a slide. */
  const fill = (jumping) => {
    if (at < 0) return;
    if (jumping) nav.classList.add('is-jump');
    nav.style.setProperty('--x', `${links[at].offsetLeft}px`);
    nav.style.setProperty('--w', `${links[at].offsetWidth}px`);
    if (!jumping) return;
    void nav.offsetWidth;
    nav.classList.remove('is-jump');
  };

  const choose = (i) => {
    if (i === at) return;
    const first = at < 0;
    at = i;
    links.forEach((a, n) => (n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    fill(first);
    nav.classList.toggle('is-on', i >= 0);
    // Where the row is wider than the screen, the current name comes to its middle.
    const left = i < 0 ? 0 : links[i].offsetLeft - (track.clientWidth - links[i].offsetWidth) / 2;
    track.scrollTo({ left, behavior: still() ? 'instant' : 'smooth' });
  };

  const read = () => {
    frame = 0;
    if (held >= 0) return choose(held);
    const pill = nav.getBoundingClientRect();
    // Not under the header yet: the services have not started.
    if (pill.top > parseFloat(getComputedStyle(nav).top) + 1) return choose(-1);
    const near = Math.min(window.innerHeight * 0.3, 240);
    let i = 0;
    places.forEach((el, n) => {
      if (!el) return;
      // A service counts once it fills most of the screen. A part of one
      // (Online booking, inside Custom systems) only once it reaches the row:
      // otherwise arriving at the service would already mark its part.
      const part = !el.matches('section');
      const box = el.getBoundingClientRect();
      // Once the part has gone by, the mark is back on its service.
      if (part && box.bottom <= pill.bottom) return;
      if (box.top <= pill.bottom + (part ? 80 : near)) i = n;
    });
    choose(i);
  };
  const soon = () => {
    if (!frame) frame = requestAnimationFrame(read);
  };

  const release = () => {
    if (held < 0) return;
    clearTimeout(timer);
    held = -1;
    soon();
  };
  links.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      held = i;
      choose(i);
      clearTimeout(timer);
      timer = setTimeout(release, 1500);
    }),
  );
  document.addEventListener('scrollend', (e) => e.target === document && release());
  ['wheel', 'touchmove'].forEach((name) => window.addEventListener(name, release, { passive: true }));

  /* Where more of the row is waiting, that edge fades and shows an arrow,
     which a mouse can press. The keyboard has the links themselves. */
  const edges = () => {
    nav.classList.toggle('has-prev', track.scrollLeft > 4);
    nav.classList.toggle('has-next', track.scrollLeft < track.scrollWidth - track.clientWidth - 4);
  };
  track.addEventListener('scroll', edges, { passive: true });
  nav.querySelectorAll('[data-slide]').forEach((arrow) => {
    arrow.addEventListener('mousedown', (e) => e.preventDefault()); // it never takes the focus
    arrow.addEventListener('click', () => {
      const by = track.clientWidth * 0.6 * Number(arrow.dataset.slide);
      track.scrollBy({ left: by, behavior: still() ? 'instant' : 'smooth' });
    });
  });

  // A name reached with the keyboard is brought whole into the row.
  track.addEventListener('focusin', (e) => {
    const a = e.target;
    if (!a.matches('a:focus-visible')) return;
    track.scrollTo({ left: a.offsetLeft - (track.clientWidth - a.offsetWidth) / 2, behavior: 'instant' });
  });

  const settle = () => {
    fill(true);
    edges();
    soon();
  };
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', settle);
  if (document.fonts) document.fonts.ready.then(settle);
  settle();
}
