/* The header's big menus (David, 2026-12-21). Header.astro draws everything
   in them; this opens, moves and closes it.

   Above 60rem every entry but Home has a small chevron button, and they all
   open ONE panel that hangs from the bar: moving along the bar slides the
   next content into that panel instead of closing one box and opening another.
   The entry itself is still a link to its page.

   At 60rem and below the menu button opens a full-height sheet: large rows
   that unfold in place to the same items. */

const root = document.documentElement;
const wide = window.matchMedia('(min-width: 60.01rem)');
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const still = () => lessMotion.matches || root.classList.contains('motion-off');

/* Focus never scrolls the page (its scroll-padding, meant for the sections
   under the bar, would push it), only the list the item is in. */
const focus = (el) => el && el.focus({ focusVisible: true, preventScroll: true });
const follow = (e) => {
  const box = e.target.closest('.mm__pane, .ms__scroll');
  if (!box) return;
  const a = e.target.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  if (a.top < b.top + 8) box.scrollTop -= b.top + 8 - a.top;
  else if (a.bottom > b.bottom - 8) box.scrollTop += a.bottom - b.bottom + 8;
};

/* mountIcon puts a drawing on its canvas (main.js). */
export function menus(mountIcon) {
  const bar = document.querySelector('.site-header');
  const nav = bar && bar.querySelector('.nav');
  const panel = nav && nav.querySelector('.mm');
  const sheet = document.querySelector('.ms');
  const button = bar && bar.querySelector('.menu-button');
  if (!panel || !sheet || !button) return;

  /* The big cards' drawings are put up in quiet moments, so opening a menu has
     nothing to wait for. Photographs only once someone goes near the menu. The
     items' line icons are in the page already. */
  const drawIcons = (box) => box.querySelectorAll('[data-icon]').forEach((cv) => mountIcon(cv));
  const loadPhotos = (box) =>
    box.querySelectorAll('img[data-photo]').forEach((img) => {
      img.src = img.dataset.photo;
      img.removeAttribute('data-photo');
    });
  const idle = window.requestIdleCallback
    ? (run) => window.requestIdleCallback(run, { timeout: 2500 })
    : (run) => setTimeout(run, 400);
  const prepare = (boxes) => {
    const next = () => {
      const box = boxes.shift();
      if (!box) return;
      drawIcons(box);
      idle(next);
    };
    idle(next);
  };

  const closeLanguages = languages();
  const closePanel = thePanel({ bar, nav, panel, drawIcons, loadPhotos, closeLanguages });
  const closeSheet = theSheet({ bar, sheet, button, loadPhotos });

  const ready = () => wide.matches && prepare([...panel.querySelectorAll('.mm__pane')]);
  wide.addEventListener('change', () => {
    closeLanguages();
    if (wide.matches) closeSheet();
    else closePanel();
    ready();
  });
  if (document.readyState === 'complete') ready();
  else window.addEventListener('load', ready);
}

/* === The language lists (LangMenu.astro) ====================================== */

/* They open and close by themselves (<details>); this closes them when the
   visitor turns to something else. */
function languages() {
  const lists = [...document.querySelectorAll('.lang')];
  const close = () => lists.forEach((list) => (list.open = false));

  document.addEventListener('pointerdown', (e) => {
    lists.forEach((list) => list.open && !list.contains(e.target) && (list.open = false));
  });
  // In the capture phase and stopped there: the phone's sheet behind it stays open.
  document.addEventListener(
    'keydown',
    (e) => {
      const list = e.key === 'Escape' && lists.find((l) => l.open);
      if (!list) return;
      e.preventDefault();
      e.stopPropagation();
      const inside = list.contains(document.activeElement);
      list.open = false;
      if (inside) focus(list.querySelector('.lang__btn'));
    },
    true,
  );
  lists.forEach((list) =>
    list.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !list.contains(e.relatedTarget)) list.open = false;
    }),
  );
  // Back to a page the browser kept as it was, with the list open.
  window.addEventListener('pageshow', (e) => e.persisted && close());

  return close;
}

/* === The bar and its one panel =============================================== */

function thePanel({ bar, nav, panel, drawIcons, loadPhotos, closeLanguages }) {
  const list = nav.querySelector('.nav__list');
  const dim = document.querySelector('.mm-dim');
  const entries = [...list.children].map((li) => {
    const chevron = li.querySelector('.mm-chev');
    return {
      li,
      link: li.querySelector('a'),
      chevron,
      pane: chevron && document.getElementById(chevron.getAttribute('aria-controls')),
    };
  });

  let current = -1;
  let how = ''; // 'hover', or 'pin' when it was opened on purpose: then leaving with the pointer does not close it
  let timer = 0;
  let closedAt = 0;
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, at: 0 };
  const cancel = () => clearTimeout(timer);

  /* The panel goes from line to line (menu.css), as tall as its content: the
     pane, and the panel's own bottom line. */
  const fit = (entry) => panel.style.setProperty('--h', `${entry.pane.offsetHeight + 1}px`);

  const open = (i, by) => {
    cancel();
    const entry = entries[i];
    if (!entry || !entry.pane || !wide.matches) return;
    how = by;
    if (i === current) return;
    closeLanguages();
    drawIcons(entry.pane);
    loadPhotos(entry.pane);

    const old = entries[current];
    const direction = old ? (i > current ? 1 : -1) : 0;
    // From closed it appears in place; from another menu it slides over.
    if (!old && performance.now() - closedAt > 150) panel.classList.add('is-jump');
    entry.pane.classList.add('is-jump');
    entry.pane.style.setProperty('--d', direction);
    fit(entry);
    void panel.offsetWidth;
    entry.pane.classList.remove('is-jump');
    panel.classList.remove('is-jump');

    if (old) {
      old.pane.style.setProperty('--d', -direction);
      old.pane.classList.remove('is-on');
      old.chevron.setAttribute('aria-expanded', 'false');
      old.li.classList.remove('is-open');
    }
    entry.pane.classList.add('is-on');
    entry.chevron.setAttribute('aria-expanded', 'true');
    entry.li.classList.add('is-open');
    current = i;
    panel.classList.add('is-open');
    bar.classList.add('mm-open');
    dim.classList.add('is-on');
  };

  const close = (back) => {
    cancel();
    if (current < 0) return;
    const entry = entries[current];
    current = -1;
    how = '';
    closedAt = performance.now();
    entry.chevron.setAttribute('aria-expanded', 'false');
    entry.li.classList.remove('is-open');
    entry.pane.classList.remove('is-on');
    entry.pane.style.setProperty('--d', 0);
    panel.classList.remove('is-open');
    bar.classList.remove('mm-open');
    dim.classList.remove('is-on');
    // Only if the focus was in the menu: Escape while typing in the page's form leaves the cursor there.
    const at = document.activeElement;
    if (back && (panel.contains(at) || entry.li.contains(at))) focus(entry.chevron);
  };

  /* --- The pointer: a short wait before opening, so crossing the bar opens
     nothing; and while it heads down to the panel, however slantwise, the
     entries it crosses on the way do not take over. The panel is as wide as
     the page, so the way to its far side is a long one. */
  document.addEventListener(
    'pointermove',
    (e) => {
      pointer.vx = pointer.vx * 0.6 + (e.clientX - pointer.x) * 0.4;
      pointer.vy = pointer.vy * 0.6 + (e.clientY - pointer.y) * 0.4;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.at = performance.now();
    },
    { passive: true },
  );
  const headingIn = () => {
    if (current < 0 || pointer.vy < 0.6) return false;
    const r = panel.getBoundingClientRect();
    const x = pointer.x + (pointer.vx / pointer.vy) * (r.top - pointer.y);
    return x > r.left - 20 && x < r.right + 20 && Math.abs(pointer.vx) < pointer.vy * 12;
  };
  const leave = () => {
    cancel();
    if (how === 'hover') timer = setTimeout(close, 260);
  };

  entries.forEach((entry, i) => {
    entry.li.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !wide.matches) return;
      cancel();
      if (i === current) return;
      const take = () => {
        if (!entry.li.matches(':hover')) return;
        if (headingIn() && performance.now() - pointer.at < 60) {
          // Still on its way down: ask again. Once it rests here, it means this entry.
          timer = setTimeout(take, 60);
        } else if (entry.pane) {
          open(i, 'hover');
        } else {
          close();
        }
      };
      timer = setTimeout(take, current < 0 ? 110 : headingIn() ? 240 : 45);
    });
    entry.li.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      leave();
    });
    entry.link.addEventListener('click', () => close());
    if (entry.chevron) {
      entry.chevron.addEventListener('click', () => {
        if (i !== current) open(i, 'pin');
        else if (how === 'hover') how = 'pin';
        else close();
      });
    }
  });
  nav.addEventListener('pointerenter', () => entries.forEach((e) => e.pane && loadPhotos(e.pane)), { once: true });
  panel.addEventListener('pointerenter', cancel);
  panel.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && leave());
  panel.addEventListener('focusin', follow);
  panel.addEventListener('click', (e) => e.target.closest('a') && close());
  document.addEventListener('pointerdown', (e) => {
    if (current >= 0 && !panel.contains(e.target) && !list.contains(e.target)) close();
  });

  /* --- The keyboard: the panel sits after the bar in the page, so Tab is led
     from the chevron into it, and out of it to the next entry. */
  const items = () => (current < 0 ? [] : [...entries[current].pane.querySelectorAll('a')]);

  /* The closest item in an arrow's direction. */
  const nearest = (all, from, key) => {
    const a = from.getBoundingClientRect();
    const ax = a.left + a.width / 2;
    const ay = a.top + a.height / 2;
    const sideways = key === 'ArrowLeft' || key === 'ArrowRight';
    const forward = key === 'ArrowRight' || key === 'ArrowDown';
    let best = null;
    let least = Infinity;
    all.forEach((item) => {
      if (item === from) return;
      const b = item.getBoundingClientRect();
      const beyond = sideways
        ? forward
          ? b.left >= a.right - 4
          : b.right <= a.left + 4
        : forward
          ? b.top >= a.bottom - 4
          : b.bottom <= a.top + 4;
      if (!beyond) return;
      const dx = Math.abs(b.left + b.width / 2 - ax);
      const dy = Math.abs(b.top + b.height / 2 - ay);
      const aside = sideways ? Math.max(0, b.top - ay, ay - b.bottom) : Math.max(0, b.left - ax, ax - b.right);
      const far = (sideways ? dx : dy) + aside * 3 + (sideways ? dy : dx) * 0.05;
      if (far < least) {
        least = far;
        best = item;
      }
    });
    return best;
  };

  panel.addEventListener('keydown', (e) => {
    const all = items();
    const at = all.indexOf(document.activeElement);
    if (at < 0) return;
    if (e.key === 'Tab') {
      if (e.shiftKey && at === 0) {
        e.preventDefault();
        focus(entries[current].chevron);
      } else if (!e.shiftKey && at === all.length - 1) {
        e.preventDefault();
        const next = entries[current + 1];
        close();
        focus(next ? next.link : nav.querySelector('.lang__btn'));
      }
      return;
    }
    let to = null;
    if (e.key === 'Home') to = all[0];
    else if (e.key === 'End') to = all[all.length - 1];
    else if (e.key.startsWith('Arrow')) to = nearest(all, all[at], e.key);
    else return;
    e.preventDefault();
    if (to) focus(to);
    else if (e.key === 'ArrowUp') focus(entries[current].chevron);
  });

  list.addEventListener('keydown', (e) => {
    const i = entries.findIndex((entry) => entry.li.contains(e.target));
    if (i < 0) return;
    const onChevron = !!e.target.closest('.mm-chev');
    if (e.key === 'ArrowDown' && entries[i].pane) {
      e.preventDefault();
      open(i, 'pin');
      focus(items()[0]);
    } else if (e.key === 'Tab' && !e.shiftKey && onChevron && current === i) {
      e.preventDefault();
      focus(items()[0]);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const next = entries[(i + step + entries.length) % entries.length];
      if (next.li.offsetWidth) focus((onChevron && next.chevron) || next.link);
    }
  });

  // One thing open at a time: open() closes the language list, and the list closes the panel.
  nav.querySelector('.lang').addEventListener('toggle', (e) => e.target.open && close());

  nav.addEventListener('focusout', (e) => {
    const to = e.relatedTarget;
    if (current >= 0 && to && !panel.contains(to) && !entries[current].li.contains(to)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || current < 0) return;
    e.preventDefault();
    close(true);
  });
  window.addEventListener('resize', () => {
    if (current < 0 || !wide.matches) return;
    panel.classList.add('is-jump');
    fit(entries[current]);
    void panel.offsetWidth;
    panel.classList.remove('is-jump');
  });

  return close;
}

/* === The phone's sheet ========================================================= */

function theSheet({ bar, sheet, button, loadPhotos }) {
  const scroll = sheet.querySelector('.ms__scroll');
  const rows = [...sheet.querySelectorAll('.ms__row')]
    .map((li) => ({ li, head: li.querySelector('.ms__top'), fold: li.querySelector('.ms__fold') }))
    .filter((row) => row.fold);
  let isOpen = false;
  let quiet = []; // what is inert while the sheet is open
  let frame = 0;

  const mark = (row, open) => {
    row.head.setAttribute('aria-expanded', String(open));
    row.li.classList.toggle('is-open', open);
  };

  /* One row open at a time. The row that was tapped never jumps: while the
     one above it folds away the sheet scrolls to match, and if its items
     would end below the screen it glides up just enough to show them. */
  const fold = (row, open) => {
    rows.forEach((other) => other !== row && mark(other, false));
    const start = row.head.getBoundingClientRect().top;
    const box = scroll.getBoundingClientRect();
    const need = row.head.offsetHeight + (open ? row.fold.firstElementChild.scrollHeight : 0) + 12;
    const end = Math.max(box.top + 8, Math.min(start, box.bottom - need));
    mark(row, open);
    if (open) {
      loadPhotos(row.fold);
    }
    cancelAnimationFrame(frame);
    const began = performance.now();
    const length = still() ? 0 : 300;
    const hold = (now) => {
      const p = length ? Math.min(1, Math.max(0, (now - began) / length)) : 1;
      const want = open ? start + (end - start) * (1 - Math.pow(1 - p, 3)) : start;
      scroll.scrollTop += row.head.getBoundingClientRect().top - want;
      if (p < 1) frame = requestAnimationFrame(hold);
    };
    if (length) frame = requestAnimationFrame(hold);
    else hold(began);
  };
  rows.forEach((row) =>
    row.head.addEventListener('click', () => fold(row, row.head.getAttribute('aria-expanded') !== 'true')),
  );

  const show = (open, back) => {
    if (open === isOpen) return;
    isOpen = open;
    sheet.classList.toggle('is-open', open);
    bar.classList.toggle('ms-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? button.dataset.labelClose : button.dataset.labelOpen);
    if (open) {
      if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
      root.style.overflow = 'hidden';
      scroll.scrollTop = 0;
      quiet = [...document.body.children].filter(
        (el) => el !== bar && el !== sheet && !el.inert && el.tagName !== 'SCRIPT',
      );
      quiet.forEach((el) => (el.inert = true));
      return;
    }
    root.style.overflow = '';
    root.style.scrollbarGutter = '';
    quiet.forEach((el) => (el.inert = false));
    quiet = [];
    rows.forEach((row) => mark(row, false));
    if (back) focus(button);
  };

  button.addEventListener('click', (e) => {
    show(!isOpen);
    // Opened from the keyboard (a click with no pointer): the focus goes in with it.
    if (isOpen && e.detail === 0) focus(sheet.querySelector('.ms__top'));
  });
  scroll.addEventListener('focusin', follow);
  sheet.addEventListener('click', (e) => e.target.closest('a') && show(false));

  /* The focus stays between the bar and the sheet while it is open. */
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      show(false, true);
      return;
    }
    if (e.key !== 'Tab') return;
    // The languages of a closed list still have a size: they are left out by name.
    const all = [bar, sheet]
      .flatMap((box) => [...box.querySelectorAll('a, button, summary')])
      .filter(
        (el) =>
          el.getClientRects().length &&
          getComputedStyle(el).visibility !== 'hidden' &&
          !el.matches('.lang:not([open]) a'),
      );
    const at = all.indexOf(document.activeElement);
    if (e.shiftKey ? at > 0 : at !== all.length - 1) return;
    e.preventDefault();
    focus(all[e.shiftKey ? all.length - 1 : 0]);
  });

  return () => show(false);
}
