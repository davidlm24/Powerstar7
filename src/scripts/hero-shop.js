/* The home hero's drawing (David, 2026-12-22): a small shop front whose window
   is a browser window, seen straight on, with a plant beside its door. "Your
   business, open online".

   Fine dots (1 CSS px), everything measured in whole printed dots; `u` is one
   unit of the arrangement. "still" holds the front and prints once. Two parts
   of the picture move, so they have layers of their own, and "still" leaves
   those places empty: "plant" (the leaves sway) and "hem" (the awning's
   scallops grow a little shallower one after another, as in a breeze). Both
   print the wall behind them as well; they lie on the same 8-dot screen as
   "still", so no seam shows. "page" lies over the window's white paper and
   prints only the page's own ink: when the page changes, its words and
   pictures break into characters and the paper stays white. "floor" is the
   soft shadow, which thins out into characters.

   The drawing stands on the page itself, in both themes. On the dark page its
   inks are white, sky and the brand's blue. On the light one white would
   vanish, so the light ink is sky, the dark one deep teal, and the window's
   paper is a white plate behind the layer.

   The printer and the brush come from main.js (window.DA), which every page
   loads first: importing them here would split them into a third file that
   the browser only finds once this one has arrived. */
var mount = window.DA.mount,
  R = window.DA.draw,
  ink = R.ink,
  CUT = R.CUT,
  lin = R.lin,
  rad = R.rad,
  line = R.line,
  round = Math.round,
  max = Math.max,
  min = Math.min;
var CW = 7,
  CH = 11; // a character cell, in dots
// A trace of the other inks (too little to print) keeps a curve's soft edge from rounding down to a bare dot.
var WHITE = ink(1, 0.024, 0.004),
  SKY = ink(0, 1, 0.004),
  DARK = ink(0, 0, 1),
  BLUE = ink(1, 0, 0);
var pale = function () {
  return document.documentElement.classList.contains('theme-light');
};
var INKS = function () {
  return pale() ? ['#a6d6ff', '#3f8df2', '#06283d'] : ['#ffffff', '#9fd8ff', '#1363df'];
};
var ONPAPER = function () {
  return ['#1363df', '#9fd8ff', '#06283d'];
}; // the page in the window; there CUT is the paper
// The awning's other stripe, and the window's paper: on the light page nothing is printed on the plate but a trace of shade.
var STRIPE = function () {
    return pale() ? SKY : DARK;
  },
  BLANK = function () {
    return pale() ? CUT : WHITE;
  };
var SHADE = function (v) {
    return pale() ? ink(0.24, 0, 0) : v;
  },
  BAR = function (v) {
    return pale() ? ink(0.62, 0, 0) : v;
  };

// Two arrangements, in units. Everything stands on `ground`; the sign, the awning and the window are counted from the wall's top.
var WIDE = {
  vw: 668,
  vh: 490,
  ground: 446,
  wall: { x: 46, y: 12, w: 520, r: 30 },
  sign: { y: 15, h: 36, w: 0.31 },
  awn: { over: 20, y: 69, slope: 48, hang: 31, drop: 12, n: 7 },
  scr: { x: 78, w: 305, h: 192 },
  bar: 31,
  sill: 48,
  lip: 7,
  door: { x: 420, w: 102 },
  pot: { x: 584, w: 80, h: 65 },
  plant: 0.66,
  bleed: [40, 26, 24, 22],
};
var SMALL = {
  vw: 540,
  vh: 428,
  ground: 396,
  wall: { x: 28, y: 10, w: 430, r: 26 },
  sign: { y: 14, h: 32, w: 0.34 },
  awn: { over: 16, y: 63, slope: 42, hang: 28, drop: 10, n: 5 },
  scr: { x: 54, w: 245, h: 166 },
  bar: 29,
  sill: 44,
  lip: 5,
  door: { x: 332, w: 87 },
  pot: { x: 475, w: 70, h: 58 },
  plant: 0.6,
  bleed: [14, 13, 8, 6],
};

// cw: the column's width; left, right: the room between it and the panel's edges; high: the most the drawing may add to the panel's height.
function plan(cw, dpr, left, right, high) {
  var L = cw >= 580 ? WIDE : SMALL,
    px = max(1, round(dpr)) / dpr,
    b = L.bleed.slice(),
    G = { L: L, px: px, bleed: b };
  b[0] = max(0, min(b[0], left - 12));
  b[1] = max(0, min(b[1], right));
  var room = cw + b[0] + b[1];
  G.W = Math.floor(min(room, ((high + b[2] + b[3]) * L.vw) / L.vh) / px);
  G.H = Math.ceil((G.W * L.vh) / L.vw);
  G.shift = Math.floor((room - G.W * px) / 2 / px) * px;
  var u = (G.u = G.W / L.vw),
    cols = function (v) {
      return round((v * u) / CW) * CW;
    },
    rows = function (v) {
      return round((v * u) / CH) * CH;
    },
    d = function (v) {
      return round(v * u);
    };
  G.gap = max(2, d(3.4));
  G.floor = d(L.ground);
  var a = (G.wall = { x: d(L.wall.x), y: d(L.wall.y), w: d(L.wall.w), r: d(L.wall.r) });
  a.h = G.floor - a.y;
  var si = d(17);
  G.sign = { x: a.x + si, y: a.y + d(L.sign.y), w: a.w - 2 * si, h: d(L.sign.h) };
  // the awning: a slope that comes towards you, and the hem that hangs from it, in stripes of whole dots
  var o = L.awn,
    n = o.n,
    k = round((a.w + 2 * o.over * u) / n),
    w = (G.awn = { n: n, k: k, w: k * n, y: a.y + d(o.y), slope: d(o.slope), hang: d(o.hang), rail: max(2, d(6)) });
  w.x = a.x + round((a.w - w.w) / 2);
  w.lean = a.x - w.x;
  w.fold = w.y + w.slope;
  w.low = w.fold + w.hang;
  w.drop = d(o.drop);
  // the window: a browser's bar, and the page under it on whole character cells
  var bez = (G.bez = max(3, d(9))),
    s = (G.scr = { x: d(L.scr.x), w: cols(L.scr.w), bar: d(L.bar) });
  s.h = s.bar + rows(L.scr.h - L.bar);
  G.sill = { y: G.floor - d(L.sill), h: max(4, d(11)) };
  s.y = G.sill.y - bez - s.h;
  s.r = max(2, d(4));
  G.page = { x: s.x, y: s.y + s.bar, w: s.w, h: s.h - s.bar };
  G.fr = { x: s.x - bez, y: s.y - bez, w: s.w + 2 * bez, h: s.h + 2 * bez, r: s.r + d(6) };
  G.sill.x = G.fr.x - d(L.lip);
  G.sill.w = G.fr.w + 2 * d(L.lip);
  // one long step carries the front; the door is as high as the window
  G.step = { x: a.x - d(9), w: a.w + 2 * d(9), h: max(5, d(13)) };
  G.step.y = G.floor - G.step.h + d(2);
  G.door = { x: d(L.door.x), y: G.fr.y, w: d(L.door.w) };
  G.door.h = G.step.y - G.door.y;
  var p = L.pot;
  G.pot = { w: d(p.w), h: d(p.h), x: d(p.x - p.w / 2) };
  G.pot.y = G.floor + d(5) - G.pot.h;
  // the layers' own places
  G.body = { x: 0, y: a.y - 4, w: G.W };
  G.body.h = min(G.H, G.floor + d(14)) - G.body.y;
  var on8 = function (v, from) {
    return from + Math.floor((v - from) / 8) * 8;
  };
  G.hem = { x: on8(w.x, 0), y: on8(w.fold - 1, G.body.y) };
  G.hem.w = w.x + w.w + 1 - G.hem.x;
  G.hem.h = Math.ceil((w.low + w.drop + 1 - G.hem.y) / 8) * 8;
  var under = G.hem.y + G.hem.h;
  G.leafy = min(L.plant * u, (G.pot.y - under) / 322); // the plant stays under the awning
  G.leaf = { x: on8(G.pot.x - d(34), 0), y: under };
  G.leaf.w = min(G.W, G.pot.x + G.pot.w + d(34)) - G.leaf.x;
  G.leaf.h = G.body.y + G.body.h - under;
  G.air = { x: 0, w: G.W, y: G.floor - 2 * CH };
  G.air.h = G.H - G.air.y; // the ground lies between two rows of characters
  return G;
}
// One unit = one dot, counted from the layer's corner. Browser tools that imitate another screen can hand out a smaller canvas; then it is all scaled to fit.
var fit = function (c, b) {
  var k = c.canvas.width / b.w;
  if (Math.abs(k - 1) < 0.02) k = 1;
  c.setTransform(k, 0, 0, k, -b.x * k, -b.y * k);
};

// Boxes, discs and stripes are laid row by row in whole dots, so their edges are clean at any size; other curves are
// filled more than once, which closes up their soft edge. Z = dots per unit while a page is drawn.
var Z = 1;
var at = function (v) {
  return round(v * Z) / Z;
};
var fill = function (c, f) {
  c.fillStyle = f;
  c.fill();
  c.fill();
  c.fill();
};
var box = function (c, x, y, w, h, r, f) {
  var a = at(x),
    b = at(y),
    e = max(a + 1 / Z, at(x + w)),
    g = max(b + 1 / Z, at(y + h));
  c.fillStyle = f;
  if (r) rounded(c, a, b, e, g, r, true);
  else c.fillRect(a, b, e - a, g - b);
};
// The rows of a rounded box from (a, b) to (e, g); r = one radius, or four (top left, top right, bottom right, bottom left). inside: the box, else only its corners.
function rounded(c, a, b, e, g, r, inside) {
  var w = round((e - a) * Z),
    h = round((g - b) * Z),
    most = min(w, h) / 2,
    q = (typeof r === 'number' ? [r, r, r, r] : r).map(function (v) {
      return min(round(v * Z), most);
    });
  var cut = function (v, i) {
      var d = v - i - 0.5;
      return d > 0 ? round(v - Math.sqrt(max(0, v * v - d * d))) : 0;
    },
    top = Math.ceil(max(q[0], q[1])),
    low = h - Math.ceil(max(q[2], q[3])),
    i,
    l,
    m;
  for (i = 0; i < h; i++) {
    if (i === top && low > top) {
      if (inside) c.fillRect(a, b + i / Z, e - a, (low - top) / Z);
      i = low;
      if (i >= h) break;
    }
    l = max(cut(q[0], i), cut(q[3], h - 1 - i));
    m = max(cut(q[1], i), cut(q[2], h - 1 - i));
    if (inside) c.fillRect(a + l / Z, b + i / Z, (w - l - m) / Z, 1 / Z);
    else {
      if (l) c.fillRect(a, b + i / Z, l / Z, 1 / Z);
      if (m) c.fillRect(e - m / Z, b + i / Z, m / Z, 1 / Z);
    }
  }
}
var disc = function (c, x, y, r, f) {
  var R = round(r * Z),
    i,
    w;
  x = at(x);
  y = at(y);
  c.fillStyle = f;
  for (i = -R; i < R; i++) {
    w = max(1, round(Math.sqrt(R * R - (i + 0.5) * (i + 0.5))));
    c.fillRect(x - w / Z, y + i / Z, (2 * w) / Z, 1 / Z);
  }
};
var poly = function (c, p, f) {
  c.beginPath();
  p.forEach(function (q, i) {
    i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]);
  });
  c.closePath();
  if (f) fill(c, f);
};

/* ---- the front ---- */

// Light comes from the top left. Only the plant leans it towards the pointer.
var light = { x: 0, was: 0 };
var lit = function (c, x, y, w, h, stops, lean) {
  var a = -2.2 + (lean || 0) * 0.75,
    k = Math.hypot(w, h) / 2,
    mx = x + w / 2,
    my = y + h / 2,
    dx = Math.cos(a) * k,
    dy = Math.sin(a) * k;
  return lin(c, mx + dx, my + dy, mx - dx, my - dy, stops);
};

// A slab, light on top, with a clear line around it: the sill and the step.
function ledge(c, G, b) {
  var g = G.gap,
    m = round(b.h * 0.55),
    r = 2 * G.u;
  box(c, b.x - g, b.y - g, b.w + 2 * g, b.h + 2 * g, r + g, CUT);
  box(c, b.x, b.y, b.w, b.h, r, SKY);
  box(c, b.x, b.y, b.w, m, [r, r, 0, 0], WHITE);
}
function wall(c, G) {
  var a = G.wall,
    u = G.u,
    s = G.sign,
    w = round(s.w * G.L.sign.w),
    t = round(13 * u);
  box(
    c,
    a.x,
    a.y,
    a.w,
    a.h,
    [a.r, a.r, 0, 0],
    lin(c, a.x, a.y, a.x + a.w * 0.8, a.y + a.h, [WHITE, WHITE, ink(0.89, 0.13, 0), ink(0.61, 0.41, 0)]),
  );
  box(c, s.x, s.y, s.w, s.h, 13 * u, DARK);
  box(c, s.x + round((s.w - w) / 2), s.y + round((s.h - t) / 2), w, t, t / 2, WHITE); // the sign
}
// The awning's hem in scallops, moved by `side` and `down`. lift(i) makes one shallower; the points between them stay where they are.
function scallops(c, G, side, down, lift, f) {
  var w = G.awn,
    k = w.k,
    y = w.low - round(w.hang * 0.62) + down,
    i,
    j,
    x,
    r,
    h;
  for (i = 0; i < w.n; i++) {
    x = w.x + side + i * k;
    r = w.hang * 0.62 - lift(i);
    c.fillStyle = f(i);
    c.fillRect(x, w.fold, k, y - w.fold);
    for (j = 0; j + 0.5 < r; j++) {
      h = round((k / 2) * (1 - Math.sqrt(1 - ((j + 0.5) * (j + 0.5)) / r / r)));
      c.fillRect(x + h, y + j, k - 2 * h, 1);
    }
  }
}
function slope(c, G) {
  // light at the top, in its own shade towards the fold; a white band holds the stripes together
  var w = G.awn,
    i,
    y,
    t,
    x,
    x1,
    n = w.n,
    k = w.k,
    tk = (w.w - 2 * w.lean) / n,
    y0 = w.y,
    edge = function (i) {
      return round(w.x + (w.lean + i * tk) * (1 - t) + i * k * t);
    };
  c.fillStyle = CUT;
  c.fillRect(G.wall.x, y0 - G.gap, G.wall.w, G.gap);
  for (i = 0; i < n; i++) {
    c.fillStyle = lin(c, 0, y0, 0, w.fold, i % 2 ? [STRIPE(), STRIPE()] : [WHITE, WHITE, ink(0.43, 0.59, 0)]);
    for (y = 0; y < w.slope; y++) {
      t = (y + 0.5) / w.slope;
      x = edge(i);
      x1 = edge(i + 1);
      c.fillRect(x, y0 + y, x1 - x, 1);
    }
  }
  c.fillStyle = WHITE;
  for (y = 0; y < w.rail; y++) {
    t = (y + 0.5) / w.slope;
    x = edge(0);
    c.fillRect(x, y0 + y, edge(n) - x, 1);
  }
}
function hang(c, G, t) {
  // the hem, and its shadow on the wall
  var w = G.awn,
    u = G.u,
    a = G.wall,
    shade = lin(c, 0, w.fold, 0, w.low + w.drop, [
      ink(0.05, 1, 0),
      ink(0.05, 1, 0),
      ink(0.13, 0.89, 0),
      ink(0.43, 0.59, 0),
    ]);
  // A breeze: a slow wave that runs along the hem and leaves it at rest in between.
  var lift = function (i) {
    var v = max(0, Math.sin(t * 0.85 - i * 0.6));
    return v * v * 5 * u;
  };
  c.save();
  c.beginPath();
  c.rect(a.x, w.fold, a.w, 200 * u);
  c.clip();
  scallops(
    c,
    G,
    round(7 * u),
    w.drop,
    function (i) {
      return lift(i) * 0.5;
    },
    function () {
      return shade;
    },
  );
  c.restore();
  scallops(c, G, 0, 0, lift, function (i) {
    return i % 2 ? STRIPE() : WHITE;
  });
}
function shopWindow(c, G) {
  // the laptop's browser, in a shop window's frame
  var f = G.fr,
    s = G.scr,
    l = G.sill,
    u = G.u,
    i,
    y = s.y + s.bar / 2;
  box(c, f.x, f.y, f.w, f.h, [f.r, f.r, 0, 0], DARK);
  box(
    c,
    s.x,
    s.y,
    s.w,
    s.h,
    s.r,
    lin(c, s.x + s.w * 0.2, s.y + s.h * 0.2, s.x + s.w * 0.94, s.y + s.h * 1.14, [
      BLANK(),
      BLANK(),
      BLANK(),
      SHADE(ink(0.79, 0.23, 0)),
    ]),
  );
  c.save();
  c.beginPath();
  c.rect(s.x, s.y, s.w, s.bar);
  c.clip();
  box(c, s.x, s.y, s.w, s.h, s.r, BAR(ink(0.51, 0.51, 0)));
  c.restore();
  for (i = 0; i < 3; i++) disc(c, s.x + (22 + i * 16) * u, y, 5.2 * u, i ? CUT : DARK);
  box(c, s.x + s.w * 0.3, y - 7 * u, s.w * 0.42, 14 * u, 7 * u, BLANK());
  box(c, f.x, l.y, f.w, G.step.y - l.y, 0, DARK);
  ledge(c, G, l); // the panel below the glass, and the light sill between them
}
function door(c, G) {
  var d = G.door,
    u = G.u,
    q = round(21 * u),
    x = d.x + q,
    y = d.y + round(19 * u),
    w = d.w - 2 * q,
    h = G.sill.y - G.bez - y,
    g = function (at, k) {
      c.fillStyle = WHITE;
      for (var i = 0, a; i < h; i++) {
        a = round(x + w * at - i * 0.5);
        c.fillRect(a, y + i, round(w * k), 1);
      }
    };
  box(c, d.x, d.y, d.w, d.h, [G.fr.r, G.fr.r, 0, 0], DARK);
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  box(c, x, y, w, h, 0, SKY);
  g(0.82, 0.42);
  g(1.46, 0.17);
  c.restore();
  c.fillStyle = DARK;
  rounded(c, x, y, x + w, y + h, 7 * u); // light on the glass, dot by dot
  disc(c, d.x + q / 2, d.y + d.h * 0.58, 5 * u, WHITE);
}
function front(c, G) {
  wall(c, G);
  slope(c, G);
  shopWindow(c, G);
  door(c, G);
  ledge(c, G, G.step);
}
// What stands still behind a moving part is painted once and kept.
function behind(c, G, b, more) {
  var k = b.kept;
  if (!k) {
    k = b.kept = document.createElement('canvas');
    k.width = b.w;
    k.height = b.h;
    var x = k.getContext('2d', { willReadFrequently: true });
    x.fillStyle = CUT;
    x.fillRect(0, 0, b.w, b.h);
    fit(x, b);
    front(x, G);
    if (more) more(x);
  }
  fit(c, b);
  c.drawImage(k, b.x, b.y);
}
// The moving layers' places are left empty but for one dot along their edges: on screens at 125 or 150% a seam would show there.
function still(c, s, G) {
  fit(c, G.body);
  front(c, G);
  c.fillStyle = CUT;
  [G.leaf, G.hem].forEach(function (p) {
    c.fillRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
  });
}
function hem(c, s, G) {
  behind(c, G, G.hem);
  hang(c, G, s.t);
}

/* ---- the plant: The desk's, smaller ---- */

// A leaf on its stalk: a curved spine with a rounded blade, one half in the light. edge: only its outline, cut out of what is behind.
function leaf(c, x, y, a, u, turn, edge) {
  var spin = function (px, py, k) {
    var s = Math.sin(turn * k),
      o = Math.cos(turn * k);
    return [x + (px * o - py * s) * u, y + (px * s + py * o) * u];
  };
  var A = [x, y],
    B = spin(a.c[0], a.c[1], 0.5),
    T = spin(a.t[0], a.t[1], 1),
    at = function (t) {
      var m = 1 - t;
      return [m * m * A[0] + 2 * m * t * B[0] + t * t * T[0], m * m * A[1] + 2 * m * t * B[1] + t * t * T[1]];
    };
  var from = a.from || 0.34,
    N = 34,
    l = [],
    r = [],
    mid = [],
    stalk = [],
    i,
    v,
    p,
    q,
    nx,
    ny,
    n,
    w,
    thick = max(2, 5 * u);
  for (i = 0; i <= 8; i++) stalk.push(at((from * 1.04 * i) / 8));
  for (i = 0; i <= N; i++) {
    v = i / N;
    p = at(from + (1 - from) * v);
    q = at(min(1, from + (1 - from) * v + 0.01));
    if (i === N) {
      q = p;
      p = at(0.99);
    }
    nx = q[0] - p[0];
    ny = q[1] - p[1];
    n = Math.hypot(nx, ny) || 1;
    if (i === N) p = q;
    w = a.w * u * Math.pow(v, 0.62) * Math.pow(1 - v, 0.5) * 2.24;
    l.push([p[0] + (ny / n) * w, p[1] - (nx / n) * w]);
    r.push([p[0] - (ny / n) * w, p[1] + (nx / n) * w]);
    mid.push(p);
  }
  var all = l.concat(r.slice().reverse()),
    back = mid.slice().reverse();
  if (edge) {
    line(c, stalk, thick + 2 * edge, CUT);
    poly(c, all);
    c.lineWidth = 2 * edge;
    c.lineJoin = 'round';
    c.strokeStyle = CUT;
    c.stroke();
    c.stroke();
    return;
  }
  line(c, stalk, thick, a.back ? DARK : SKY);
  line(c, stalk, thick, a.back ? DARK : SKY);
  var ex = min(A[0], T[0]) - a.w * u,
    ey = min(A[1], T[1]),
    ew = Math.abs(A[0] - T[0]) + 2 * a.w * u,
    eh = Math.abs(A[1] - T[1]),
    rib = mid.slice(1, N - 5);
  if (a.back) {
    poly(c, all, lit(c, ex, ey, ew, eh, [ink(0, 0, 0.9), DARK, DARK], light.x));
    line(c, rib, max(1.4, 3 * u), CUT);
    line(c, rib, max(1.4, 3 * u), CUT);
    return;
  }
  poly(c, l.concat(back), lit(c, ex, ey, ew, eh, [WHITE, WHITE, ink(0.61, 0.41, 0)], light.x));
  poly(c, r.concat(back), lit(c, ex, ey, ew, eh, [ink(0.41, 0.61, 0), SKY, SKY], light.x));
  line(c, rib, max(1.4, 3 * u), CUT);
  line(c, rib, max(1.4, 3 * u), CUT);
}
// Leaves from the pot's mouth, back to front: c = where the spine bends, t = tip, w = half width.
var LEAVES = [
  { c: [2, -120], t: [-46, -232], w: 28, back: 1, at: 1.9 },
  { c: [12, -160], t: [66, -262], w: 24, from: 0.5, back: 1, at: 0.4 },
  { c: [-20, -62], t: [-56, -128], w: 25, from: 0.3, at: 3.1 },
  { c: [2, -150], t: [10, -308], w: 34, from: 0.4, at: 0 },
  { c: [22, -60], t: [60, -148], w: 26, from: 0.3, at: 4.4 },
];
function potPath(c, G) {
  // a round bowl
  var o = G.pot,
    u = o.w / 112,
    w = o.w,
    h = o.h,
    x = o.x,
    y = o.y;
  c.beginPath();
  c.moveTo(x + 5 * u, y + 10 * u);
  c.bezierCurveTo(x - 4 * u, y + h * 0.62, x + w * 0.16, y + h, x + w * 0.32, y + h);
  c.lineTo(x + w * 0.68, y + h);
  c.bezierCurveTo(x + w * 0.84, y + h, x + w + 4 * u, y + h * 0.62, x + w - 5 * u, y + 10 * u);
  c.closePath();
}
function pot(c, G) {
  var o = G.pot,
    u = o.w / 112,
    x = o.x,
    y = o.y,
    w = o.w,
    h = o.h;
  potPath(c, G);
  fill(c, lit(c, x, y, w, h, [WHITE, ink(0.76, 0.26, 0), SKY, SKY]));
  box(c, x + 7 * u, y + 20 * u, w - 14 * u, max(2, 5 * u), 0, DARK); // the rim's own shadow
  box(c, x, y, w, 20 * u, 9 * u, lit(c, x, y, w, 20 * u, [WHITE, WHITE, ink(0.46, 0.56, 0)]));
}
function plant(c, s, G) {
  var o = G.pot,
    u = G.u,
    g = G.gap,
    k = G.leafy,
    x = o.x + o.w / 2,
    r = o.w / 112,
    i,
    e,
    b,
    q = o.kept;
  if (!q) {
    q = o.kept = document.createElement('canvas');
    q.width = G.leaf.w;
    q.height = G.leaf.h;
    b = q.getContext('2d', { willReadFrequently: true });
    fit(b, G.leaf);
    pot(b, G);
  }
  behind(c, G, G.leaf, function (x) {
    potPath(x, G);
    x.lineWidth = 2 * g;
    x.strokeStyle = CUT;
    x.stroke();
    x.stroke();
    box(x, o.x - g, o.y - g, o.w + 2 * g, 20 * r + 2 * g, 9 * r + g, CUT);
  }); // the pot's clear line; the stalks come out of the pot in front of it
  for (i = 0; i < 2; i++) {
    e = i ? 0 : g;
    LEAVES.forEach(function (a) {
      leaf(
        c,
        x + (a.t[0] > 0 ? 4 : -4) * u,
        o.y + 6 * u,
        a,
        k,
        Math.sin(s.t * 0.62 + a.at) * 0.026 + light.x * 0.05,
        e,
      );
    });
  }
  c.drawImage(q, G.leaf.x, G.leaf.y);
}

var pool = function (c, x, y, rx, ry, k) {
  c.save();
  c.translate(x, y);
  c.scale(1, ry / rx);
  R.dot(
    c,
    0,
    0,
    rx,
    rad(
      c,
      0,
      0,
      rx,
      k.map(function (v) {
        return ink(0, 0, 1, v);
      }),
    ),
  );
  c.restore();
};
// One soft shadow under everything, and a small dark one where each thing touches the ground. It slides away from the light.
function floor(c, s, G) {
  var u = G.u,
    o = G.pot,
    p = G.step,
    x = light.x * 5 * u,
    mid = G.W * 0.5,
    touch = [0.95, 0.85, 0.4, 0];
  fit(c, G.air);
  R.shade(c, mid - light.x * 10 * u, G.floor + 9 * u, G.W * 0.5, 28 * u, 0.9);
  pool(c, p.x + p.w / 2 - x, p.y + p.h, p.w * 0.53, 12 * u, [0.9, 0.9, 0.8, 0]);
  pool(c, o.x + o.w / 2 - x, o.y + o.h, o.w * 0.62, 10 * u, touch);
  c.fillStyle = CUT;
  c.fillRect(p.x, G.air.y, p.w, G.floor - G.air.y);
}

// The front stands on the shadow: above the ground nothing of it shows through the front's clear lines.
var hole = function (G) {
  var a = G.step,
    b = G.air,
    k = G.px,
    h = (G.floor - b.y) * k;
  return (
    'path(evenodd,"M0 0H' +
    b.w * k +
    'V' +
    b.h * k +
    'H0ZM' +
    a.x * k +
    ' 0h' +
    a.w * k +
    'v' +
    h +
    'h' +
    -a.w * k +
    'z")'
  );
};

/* ---- the page in the window, three ways: a home page, products, a booking ----
     340 units wide and H high, which follows the window's own shape. */
function picture(c, x, y, w, h, r) {
  // sky, sun, two hills
  var a = at(x),
    b = at(y),
    e = at(x + w),
    g = at(y + h),
    m = min(w, h);
  w = e - a;
  h = g - b;
  c.save();
  c.beginPath();
  c.rect(a, b, w, h);
  c.clip();
  c.fillStyle = lin(c, a, b, a, g, [ink(0, 0.5, 0), SKY]);
  c.fillRect(a, b, w, h);
  disc(c, a + w * 0.3, b + h * 0.32, m * 0.17, CUT);
  var hill = function (from, half, top, f) {
    var p = a + w * from,
      k = w * half,
      t = b + h * top;
    c.beginPath();
    c.moveTo(p - k, g + 2);
    c.bezierCurveTo(p - k * 0.52, g, p - k * 0.44, t, p, t);
    c.bezierCurveTo(p + k * 0.44, t, p + k * 0.52, g, p + k, g + 2);
    c.closePath();
    fill(c, f);
  };
  hill(0.3, 0.56, 0.62, BLUE);
  hill(0.8, 0.66, 0.5, DARK);
  c.restore();
  c.fillStyle = CUT;
  rounded(c, a, b, e, g, r);
}
function days(c, x, y, nx, ny, s, d, on) {
  // a month with one day taken
  var i,
    j,
    a,
    b,
    k = 0;
  for (j = 0; j < ny; j++)
    for (i = 0; i < nx; i++, k++) {
      a = x + i * (s + d);
      b = y + j * (s + d);
      box(c, a, b, s, s, s * 0.3, k === on ? DARK : ink(0, 0.6, 0));
      if (k !== on) continue;
      R.check(c, at(a) + s / 2, at(b) + s / 2, s * 0.56, 1, CUT);
      R.check(c, at(a) + s / 2, at(b) + s / 2, s * 0.56, 1, CUT);
    }
}
function tile(c, k, x, y, w, h, r) {
  // three products
  var m = min(w, h),
    mx = at(x + w / 2),
    my = at(y + h / 2),
    i,
    q = m * 0.23;
  box(c, x, y, w, h, r, k === 1 ? DARK : SKY);
  if (k === 0) disc(c, mx, my, m * 0.27, CUT);
  if (k === 1) box(c, mx - q, y + h * 0.26, 2 * q, h * 0.74, [q, q, 0, 0], SKY);
  if (k === 2) {
    for (i = 0; i < 6; i++)
      disc(c, mx + Math.sin(i * 1.0472) * m * 0.2, my + Math.cos(i * 1.0472) * m * 0.2, m * 0.125, CUT);
    disc(c, mx, my, m * 0.16, CUT);
    disc(c, mx, my, m * 0.1, BLUE);
  }
}
var button = function (c, x, y, w, h) {
  box(c, x, y, w, h, h / 2, BLUE);
  box(c, x + w * 0.28, y + h * 0.39, w * 0.44, h * 0.22, h * 0.11, CUT);
};
var PAGES = [
  function (c, H) {
    box(c, 0, 0, 152, 24, 12, DARK);
    box(c, 0, 32, 110, 24, 12, DARK);
    box(c, 0, 71, 138, 10, 5, SKY);
    box(c, 0, 88, 104, 10, 5, SKY);
    button(c, 0, H - 41, 108, 41);
    picture(c, 176, 0, 164, H, 30);
  },
  function (c, H) {
    box(c, 0, 0, 118, 24, 12, DARK);
    for (var i = 0; i < 3; i++) {
      tile(c, i, i * 117.5, 38, 105, H - 62, 26);
      box(c, i * 117.5, H - 12, i === 1 ? 82 : 66, 12, 6, SKY);
    }
  },
  function (c, H) {
    var s = (H - 38 - 18) / 3,
      n = s > 38 ? 4 : 5;
    box(c, 0, 0, 118, 24, 12, DARK);
    days(c, 0, 38, n, 3, s, 9, n + 2);
    box(c, 246, 40, 94, 11, 5.5, SKY);
    box(c, 246, 59, 66, 11, 5.5, SKY);
    button(c, 246, H - 42, 94, 42);
  },
];
function page(c, s, G) {
  var b = G.page,
    side = 22 * G.u,
    top = 19 * G.u,
    H;
  fit(c, { x: 0, y: 0, w: b.w, h: b.h });
  H = max(150, min(190, (340 * (b.h - 2 * top)) / (b.w - 2 * side)));
  Z = min((b.w - 2 * side) / 340, (b.h - 2 * top) / H);
  c.translate(round((b.w - 340 * Z) / 2), round((b.h - H * Z) / 2));
  c.scale(Z, Z);
  PAGES[s.i](c, H);
  Z = 1;
}

// The window's paper on the light page: a white plate behind the front's layer, b = that layer's corner.
var plate = function (cv, k, b, w) {
  cv.style.background = pale()
    ? 'linear-gradient(#fff,#fff) ' +
      (w.x - b.x) * k +
      'px ' +
      (w.y - b.y) * k +
      'px / ' +
      w.w * k +
      'px ' +
      w.h * k +
      'px no-repeat'
    : '';
};

function shop(el) {
  var hero = el.closest('.hero') || el,
    out = document.createElement('div'),
    G,
    tidy,
    cv = {},
    apis = {};
  var stop = function () {
    clearTimeout(tidy);
    Object.keys(apis).forEach(function (k) {
      apis[k].destroy();
    });
    apis = {};
    cv = {};
    out.textContent = '';
  };
  var spot = function () {
    return { floor: G.air, hem: G.hem, plant: G.leaf, still: G.body, page: G.page };
  };
  // The drawing's corner on a whole screen pixel; else, at 125 or 150%, two layers can be rounded apart.
  var snap = function () {
    var d = window.devicePixelRatio || 1,
      off = function (v) {
        return round(v * d) / d - v + 'px';
      },
      q;
    out.style.left = out.style.top = '0';
    q = out.getBoundingClientRect();
    out.style.left = off(q.left + scrollX);
    out.style.top = off(q.top + scrollY);
  };
  var place = function () {
    var b = G.bleed,
      at = spot();
    out.style.cssText =
      'position:relative;pointer-events:none;width:' +
      G.W * G.px +
      'px;height:' +
      G.H * G.px +
      'px;margin:' +
      -b[2] +
      'px 0 ' +
      -b[3] +
      'px ' +
      (G.shift - b[0]) +
      'px';
    Object.keys(cv).forEach(function (n) {
      var p = at[n];
      cv[n].style.cssText =
        'position:absolute;max-inline-size:none;left:' +
        p.x * G.px +
        'px;top:' +
        p.y * G.px +
        'px;width:' +
        p.w * G.px +
        'px;height:' +
        p.h * G.px +
        'px';
    });
    cv.floor.style.clipPath = hole(G);
    snap();
    plate(cv.still, G.px, G.body, G.scr);
  };
  var add = function (n, draw, o) {
    apis[n] = mount(
      cv[n],
      Object.assign(
        {
          vw: 100,
          vh: 100,
          dot: 1,
          gw: CW,
          gh: CH,
          spark: 0,
          tail: 0,
          inks: INKS,
          draw: function (c, s) {
            draw(c, s, G);
          },
        },
        o,
      ),
    );
  };
  // The plant has the pointer; the shadow goes with it.
  var lean = function (c, s) {
    light.x = s.px;
    plant(c, s, G);
    if (Math.abs(light.x - light.was) > 0.02) {
      light.was = light.x;
      if (apis.floor) apis.floor.redraw();
    }
  };
  var build = function () {
    stop();
    light.x = light.was = 0;
    ['floor', 'still', 'hem', 'plant', 'page'].forEach(function (n) {
      var c = (cv[n] = document.createElement('canvas'));
      c.dataset.shop = n;
      c.setAttribute('aria-hidden', 'true');
      out.appendChild(c);
    });
    place();
    add('floor', floor, { tail: 0.13, fps: 8 });
    add('still', still, { live: false });
    add('hem', hem, { fps: 20 });
    add('plant', lean, { pointer: hero, fps: 20 });
    add('page', page, { frames: 3, move: 1400, live: false, hold: 4600, inks: ONPAPER });
  };
  var lay = function () {
    var w = el.clientWidth,
      was = G,
      a = el.getBoundingClientRect(),
      p = hero.getBoundingClientRect(),
      cs = getComputedStyle(hero);
    if (!w) return;
    // Beside the text the panel's height follows the window (560 px in a 900 px window, 500 in 720), so the row below it shows; a taller text may be matched.
    var two = cs.gridTemplateColumns.split(' ').length > 1,
      high = 1e4;
    if (two) {
      high = max(330, innerHeight / 3 + 260 - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
      [].forEach.call(hero.children, function (n) {
        if (!n.contains(el) && getComputedStyle(n).position !== 'absolute') high = max(high, n.offsetHeight);
      });
    }
    G = plan(w, window.devicePixelRatio || 1, a.left - p.left, p.right - a.right, high);
    if (!was || was.L !== G.L) return build();
    if (was.W === G.W && was.px === G.px && was.shift === G.shift && was.bleed.join() === G.bleed.join())
      return snap();
    place();
    clearTimeout(tidy);
    tidy = setTimeout(function () {
      Object.keys(apis).forEach(function (k) {
        apis[k].redraw();
      });
    }, 160); // a layer that kept its size
  };
  // The other theme has other inks, and what was kept was painted for this one. It is printed at once: the theme's
  // picture is taken as the event returns (Controls.astro).
  var repaint = function () {
    if (!G) return;
    G.hem.kept = G.leaf.kept = G.pot.kept = null;
    plate(cv.still, G.px, G.body, G.scr);
    Object.keys(apis).forEach(function (k) {
      apis[k].recolour();
    });
  };
  el.appendChild(out);
  lay();
  var ro = new ResizeObserver(function () {
    requestAnimationFrame(lay);
  });
  ro.observe(el);
  ro.observe(hero);
  addEventListener('resize', lay);
  addEventListener('themechange', repaint);
}

var here = document.querySelector('[data-hero-shop]');
if (here) shop(here);
