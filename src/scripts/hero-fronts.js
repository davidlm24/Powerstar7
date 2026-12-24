/* The home hero's drawing (David, 2026-12-24): one large object at a time, each
   for a kind of work the studio does and printed in that work's own colour. It
   stands on a soft shadow, makes its gesture, holds, breaks into characters
   and becomes the next.

     brand     a round board hanging by a link from a bracket on a brick pillar.
               It sways to rest while a line draws the mark, the sun coming up
               behind a hill; then the colour rises in it.
     web       a shop window under a striped awning, with a web page behind the
               glass. It arrives blank and its page is built. This is also the
               picture at rest.
     booking   a calendar on its stand, with its rings. A day grows and gets a
               tick; the sheet's corner lifts.
     systems   a cabinet of pigeonholes and two drawers, with a screen on top.
               Three slips fly in, one hole lights, and the screen shows it too.
     seo       a map, folded and standing, with a big pin. The pin drops into
               it and a ring spreads.
     email     a mailbox on its post, door open. Once it stands there its flag
               goes up, and three envelopes leave; the next waits in the mouth.
     care      a plant and a watering can on a stool. The can tips, the soil is
               watered, a new leaf opens.

   Everything is drawn in units from one point: the middle of the ground (up is
   negative). Z = printed dots per unit; boxes, discs and stripes snap to whole
   dots, so the edges are clean at any size.

   Layers, back to front:
     floor   the soft shadow, which thins out into characters
     paper   only on the light page, where white is not one of the three inks:
             the same drawing once more, printing nothing but its white paper
     thing   the object: seven frames, changed with go() when the clock beats
     page    the page in the shop window, on the window's paper
   floor, paper and thing share one screen and change together. The inks run
   from one accent to the next in the middle of the change, when most of the
   picture is characters.

   A gesture is a function of the seconds its front has been in play (`a.g`),
   so the drawing keeps no state: 99 is "long over", which is what a leaving
   object, and the picture at rest, are drawn with.

   The line under the drawing names the front in play. It is an element of the
   page, not part of the drawing: it is real text, sharp at any size and in the
   page's language, and it is there before this script runs
   (HeroFronts.astro, which also hands over the names).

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
  min = Math.min,
  sin = Math.sin,
  cos = Math.cos;
var CW = 7,
  CH = 11, // a character cell, in dots
  MOVE = 900, // ms an object takes to become the next
  HOLD = 5200; // ms a front stays in play
var root = document.documentElement,
  mq = matchMedia('(prefers-reduced-motion: reduce)');
var pale = function () {
  return root.classList.contains('theme-light');
};
var still = function () {
  return mq.matches || root.classList.contains('motion-off');
};

/* ---- the seven fronts and their accents ---- */

// In the order they play.
var FRONTS = ['brand', 'web', 'booking', 'systems', 'seo', 'email', 'care'],
  WEB = 1; // the one that stands there at rest
/* An accent, as the printer wants it: three inks, light, mid and deep.
     dark  = on the dark page  (white, the accent's tint, the accent)
     light = on the light page (the tint, the accent, a deep shade), where white would vanish
     text  = the label's colour on the dark page and on the light one (4.5:1 or more)
   On both pages every accent is 3:1 or more as a shape. Blue is the brand's own. */
var ACCENTS = {
  brand: {
    // purple
    dark: ['#ffffff', '#d6ccff', '#8a63ff'],
    light: ['#d3c8ff', '#7c4dff', '#23104f'],
    text: ['#a98fff', '#6a3cf0'],
  },
  web: {
    // blue
    dark: ['#ffffff', '#9fd8ff', '#1363df'],
    light: ['#a6d6ff', '#3f8df2', '#06283d'],
    text: ['#47b5ff', '#1363df'],
  },
  booking: {
    // teal
    dark: ['#ffffff', '#a8efe2', '#14b8a0'],
    light: ['#a4eadc', '#0c9482', '#05363a'],
    text: ['#3fd4bd', '#087565'],
  },
  systems: {
    // indigo
    dark: ['#ffffff', '#c5cbff', '#5b68f7'],
    light: ['#c3c9ff', '#4553e6', '#151b5a'],
    text: ['#8f99ff', '#3d4bd8'],
  },
  seo: {
    // sky
    dark: ['#ffffff', '#c4ebff', '#47b5ff'],
    light: ['#b4e2ff', '#1689d2', '#06283d'],
    text: ['#6cc6ff', '#0b6fb0'],
  },
  email: {
    // orchid
    dark: ['#ffffff', '#f1c9f2', '#cf68d8'],
    light: ['#eec4f0', '#b14cc0', '#4a1454'],
    text: ['#e08be8', '#9a36aa'],
  },
  care: {
    // mint
    dark: ['#ffffff', '#bdf2cd', '#35c777'],
    light: ['#b6ecc6', '#1f9f58', '#0a3a22'],
    text: ['#5cdc93', '#137a41'],
  },
};
// The three inks of a front, for the page as it is now; at rest, the blues of the shop window.
var inksOf = function (i) {
  return ACCENTS[FRONTS[i < 0 ? WEB : i]][pale() ? 'light' : 'dark'];
};

/* The colours, as amounts of the three inks. use(false) sets them for the object, use(true) for the white
   paper under it on the light page, where everything but PAPER knocks out.
     WHITE, SKY, DARK   the light, the mid and the deep ink
     ACCENT   the front's own colour: the deep ink on the dark page, the mid one on the light page
     PAPER    white in both themes;  ONIT  a light tone that shows on it */
var WHITE, SKY, DARK, ACCENT, PAPER, ONIT, papers;
function tone(a, b, k) {
  return papers ? CUT : ink(a, b, k);
}
function use(p) {
  var l = pale();
  papers = p;
  // A trace of the other inks (too little to print) keeps a curve's soft edge from rounding down to a bare dot.
  WHITE = tone(1, 0.024, 0.004);
  SKY = tone(0, 1, 0.004);
  DARK = tone(0, 0, 1);
  ACCENT = l ? SKY : DARK;
  PAPER = p ? ink(1, 0, 0) : l ? CUT : WHITE;
  ONIT = l ? WHITE : tone(0.3, 0.72, 0);
}

var BLUE = ink(1, 0, 0); // on the page in the window

// Two arrangements: the same objects, a little closer to the edges and with less in them on a phone.
var WIDE = { vw: 640, vh: 488, ground: 446, bleed: [40, 26, 24, 8] };
var SMALL = { vw: 556, vh: 474, ground: 440, bleed: [14, 13, 8, 6], small: 1 };

// cw: the column's width; left, right: the room between it and the panel's edges; high: the most the drawing may add to the panel's height.
function plan(cw, dpr, left, right, high) {
  var L = cw >= 580 ? WIDE : SMALL,
    px = max(1, round(dpr)) / dpr,
    b = L.bleed.slice(),
    G = { L: L, px: px, bleed: b, small: !!L.small };
  b[0] = max(0, min(b[0], left - 12));
  b[1] = max(0, min(b[1], right));
  var room = cw + b[0] + b[1];
  G.W = Math.floor(min(room, ((high + b[2] + b[3]) * L.vw) / L.vh) / px);
  G.H = Math.ceil((G.W * L.vh) / L.vw);
  G.shift = Math.floor((room - G.W * px) / 2 / px) * px;
  var u = (G.u = G.W / L.vw),
    d = function (v) {
      return round(v * u);
    };
  G.gap = max(2, d(3.4)) / u; // the clear line where one thing stands in front of another
  G.cx = round(G.W / 2);
  G.floor = d(L.ground);
  G.body = { x: 0, y: 0, w: G.W, h: min(G.H, G.floor + d(12)) };
  G.air = { x: 0, w: G.W, y: Math.floor((G.floor - d(34)) / CH) * CH };
  G.air.h = G.H - G.air.y;
  // the window's glass: a browser's bar, and the page under it on whole character cells; counted from the middle of the ground
  var w = round((416 * u) / CW / 2) * CW * 2,
    h = Math.floor((188 * u) / CH) * CH, // never up into the awning's shadow: the frame's top stays whole
    bar = d(34);
  G.scr = { x: -w / 2 / u, w: w / u, bar: bar / u, y: -(d(68) + h + bar) / u, h: (h + bar) / u };
  G.page = { x: G.cx - w / 2, y: G.floor - d(68) - h, w: w, h: h };
  return G;
}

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

/* ---- shared by all seven ---- */

// Light comes from the top left, on every object. Only leaves lean it towards the pointer.
var light = { x: 0, was: 0 };
var lit = function (c, x, y, w, h, stops, lean) {
  var a = -2.2 + (lean || 0) * 0.75,
    k = Math.hypot(w, h) / 2,
    mx = x + w / 2,
    my = y + h / 2,
    dx = cos(a) * k,
    dy = sin(a) * k;
  return lin(c, mx + dx, my + dy, mx - dx, my - dy, stops);
};
// How far along something is between the seconds a and b: eased in and out, or arriving softly.
var along = function (g, a, b) {
  return max(0, min(1, (g - a) / (b - a)));
};
var ease = function (g, a, b) {
  var v = along(g, a, b);
  return v * v * (3 - 2 * v);
};
var land = function (g, a, b) {
  return 1 - Math.pow(1 - along(g, a, b), 3);
};
var mixed = function (a, b, v) {
  return a + (b - a) * v;
};
var GAP = 3; // units; set from the plan
// A solid part: its clear line, its own shape.
var part = function (c, x, y, w, h, r, f) {
  var q = typeof r === 'number' ? r + GAP : r.map(function (v) {
    return v ? v + GAP : 0;
  });
  box(c, x - GAP, y - GAP, w + 2 * GAP, h + 2 * GAP, q, CUT);
  box(c, x, y, w, h, r, f);
};
// A free shape: `path` lays the outline; gap = with a clear line around it.
var shape = function (c, path, f, gap) {
  c.beginPath();
  path(c);
  if (gap) {
    c.lineWidth = 2 * GAP;
    c.lineJoin = 'round';
    c.strokeStyle = CUT;
    c.stroke();
    c.stroke();
  }
  if (f) fill(c, f);
};
var circle = function (x, y, r) {
  return function (c) {
    c.arc(x, y, r, 0, 6.2832);
  };
};
var slab = function (x, y, w, h, r) {
  return function (c) {
    c.roundRect(x, y, w, h, r);
  };
};
var stroke = function (c, p, w, f) {
  line(c, p, w, f);
  line(c, p, w, f);
};
// The first v (0..1) of a line of points.
var some = function (p, v) {
  var l = [0],
    i,
    q,
    out;
  for (i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  q = l[p.length - 1] * v;
  out = [p[0]];
  for (i = 1; i < p.length; i++) {
    if (l[i] <= q) {
      out.push(p[i]);
      continue;
    }
    v = (q - l[i - 1]) / (l[i] - l[i - 1]);
    out.push([mixed(p[i - 1][0], p[i][0], v), mixed(p[i - 1][1], p[i][1], v)]);
    break;
  }
  return out;
};
// Points of a cubic curve.
var curve = function (a, b, d, e, n) {
  for (var i = 0, o = [], t, m; i <= n; i++) {
    t = i / n;
    m = 1 - t;
    o.push([0, 1].map(function (k) {
      return m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * d[k] + t * t * t * e[k];
    }));
  }
  return o;
};
var trace = function (c, p) {
  p.forEach(function (q, i) {
    i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]);
  });
};
// A plank, light on top: the sill, the step, every foot.
function ledge(c, x, y, w, h) {
  part(c, x, y, w, h, 2, SKY);
  box(c, x, y, w, h * 0.55, [2, 2, 0, 0], WHITE);
}
var body = function (c, x, y, w, h) {
  return lit(c, x, y, w, h, [WHITE, WHITE, tone(0.86, 0.16, 0), tone(0.55, 0.47, 0)]);
};

/* ---- 1. branding ---- */

// The mark: the sun coming up behind one broad hill, in a round badge. The hill is one line, which is drawn first.
var HILL = curve([-134, 84], [-92, 74], [-66, 20], [0, 20], 16).concat(curve([0, 20], [66, 20], [92, 74], [134, 84], 16).slice(1));
var SUN = { y: 10, r: 46, rays: [-1.36, -0.68, 0, 0.68, 1.36], from: 64, to: 88 };
function mark(c, r, g) {
  var draws = ease(g, 0.55, 1.15),
    sun = ease(g, 0.95, 1.35),
    rays = land(g, 1.2, 1.5),
    up = ease(g, 1.4, 2.15),
    arc = [],
    i;
  var ground = function (c) {
      trace(c, HILL);
      c.lineTo(140, 140);
      c.lineTo(-140, 140);
      c.closePath();
    },
    shine = function (v, f) {
      SUN.rays.forEach(function (a) {
        var x = sin(a),
          y = -cos(a),
          e = mixed(SUN.from, SUN.to, v);
        stroke(c, [[x * SUN.from, SUN.y + y * SUN.from], [x * e, SUN.y + y * e]], 12, f);
      });
    };
  c.save();
  c.beginPath();
  c.arc(0, 0, r, 0, 6.2832);
  c.clip();
  if (up < 1) {
    // still a line on a blank board
    for (i = 0; i <= 24; i++) arc.push([-SUN.r * cos((i * Math.PI) / 24), SUN.y - SUN.r * sin((i * Math.PI) / 24)]);
    if (sun > 0) stroke(c, some(arc, sun), 8, ACCENT);
    if (rays > 0) shine(rays, ACCENT);
    shape(c, ground, WHITE);
    if (draws > 0) stroke(c, some(HILL, draws), 8, ACCENT);
  }
  if (up > 0) {
    // then the colour rises from below
    c.beginPath();
    c.arc(0, r + 40, (2 * r + 60) * up, 0, 6.2832);
    c.clip();
    c.fillStyle = lin(c, 0, -r, 0, r, [ONIT, SKY, SKY]);
    if (pale()) c.fillStyle = lin(c, 0, -r, 0, r, [WHITE, WHITE, tone(0.55, 0.45, 0)]);
    c.fillRect(-r - 2, -r - 2, 2 * r + 4, 2 * r + 4);
    shine(1, PAPER);
    shape(c, circle(0, SUN.y, SUN.r), PAPER);
    shape(c, ground, DARK);
  }
  c.restore();
}
var ONBRICK = function () {
  return tone(0.35, 0.67, 0);
};
function brand(c, a) {
  var g = a.g,
    r = 140,
    // it arrives swinging and comes to rest
    turn = 0.075 * Math.exp(-g * 1.25) * sin(g * 3.4) - a.px * 0.03;
  // the pillar
  box(c, -246, -418, 108, 404, 0, body(c, -246, -418, 108, 404));
  [[-228, -348, 40], [-204, -326, 48], [-204, -196, 48], [-228, -174, 40], [-228, -72, 40]].forEach(function (b) {
    box(c, b[0], b[1], b[2], 15, 4, ONBRICK());
  }); // a few bricks show
  ledge(c, -258, -432, 132, 18);
  ledge(c, -258, -14, 132, 14);
  // the bracket, one piece of iron: a plate, an arm with a round end, a curved brace that runs into both
  part(c, -138, -398, 15, 134, 4, DARK);
  box(c, -130, -384, 342, 15, 0, DARK);
  stroke(c, curve([-130, -280], [-96, -292], [-50, -326], [-40, -376], 18), 12, DARK);
  part(c, 200, -391, 29, 29, 14.5, ACCENT);
  // the board, with an eye at its top
  c.save();
  c.translate(56, -372);
  c.rotate(turn);
  shape(c, circle(0, 36, 23), DARK, 1);
  shape(c, circle(0, 36 + r + 14, r), DARK);
  shape(c, circle(0, 36, 11), CUT);
  c.translate(0, 36 + r + 14);
  shape(c, circle(0, 0, r - 13), WHITE);
  mark(c, r - 13, g);
  c.strokeStyle = CUT;
  c.lineWidth = GAP;
  c.beginPath();
  c.arc(0, 0, r - 13, 0, 6.2832);
  c.stroke();
  c.stroke();
  c.restore();
  // the link, seen from its side: over the arm, down, and in at the eye
  c.save();
  c.translate(56, -372);
  c.rotate(turn);
  shape(c, slab(-6, -22, 12, 63, 6), WHITE, 1);
  c.restore();
}

/* ---- 2. web design: a shop window ---- */

var AWN = { n: 7, x: -273, k: 78, y: -402, slope: 52, hang: 36, drop: 11, lean: 24, rail: 6 };
function scallops(c, side, down, lift, f) {
  var w = AWN,
    y = at(w.y + w.slope + w.hang * 0.38 + down),
    fold = at(w.y + w.slope),
    i,
    j,
    x,
    k,
    r,
    h;
  for (i = 0; i < w.n; i++) {
    x = at(w.x + side + i * w.k);
    k = at(w.x + side + (i + 1) * w.k) - x;
    r = w.hang * 0.62 - lift(i);
    c.fillStyle = f(i);
    c.fillRect(x, fold, k, y - fold);
    for (j = 0; (j + 0.5) / Z < r; j++) {
      h = round((k * Z / 2) * (1 - Math.sqrt(1 - Math.pow((j + 0.5) / Z / r, 2)))) / Z;
      c.fillRect(x + h, y + j / Z, k - 2 * h, 1 / Z);
    }
  }
}
function awning(c, t) {
  var w = AWN,
    y0 = at(w.y),
    fold = at(w.y + w.slope),
    rows = round((fold - y0) * Z),
    i,
    y,
    v,
    x,
    x1,
    edge = function (i) {
      return at(w.x + (w.lean + (i * (w.k * w.n - 2 * w.lean)) / w.n) * (1 - v) + i * w.k * v);
    },
    // A breeze: a slow wave that runs along the hem and leaves it at rest in between.
    lift = function (i) {
      var v = max(0, sin(t * 0.85 - i * 0.6));
      return v * v * 5;
    };
  box(c, -250, w.y - GAP, 500, GAP, 0, CUT);
  for (i = 0; i < w.n; i++) {
    c.fillStyle = i % 2 ? ACCENT : lin(c, 0, y0, 0, fold, [WHITE, WHITE, tone(0.43, 0.59, 0)]);
    for (y = 0; y < rows; y++) {
      v = (y + 0.5) / rows;
      x = edge(i);
      x1 = edge(i + 1);
      c.fillRect(x, y0 + y / Z, x1 - x, 1 / Z);
    }
  }
  c.fillStyle = WHITE;
  for (y = 0; y < round(w.rail * Z); y++) {
    v = (y + 0.5) / rows;
    x = edge(0);
    c.fillRect(x, y0 + y / Z, edge(w.n) - x, 1 / Z);
  }
  // its shadow on the wall, then the hem
  var shade = lin(c, 0, fold, 0, w.y + w.slope + w.hang + w.drop, [tone(0.05, 1, 0), tone(0.05, 1, 0), tone(0.13, 0.89, 0), tone(0.43, 0.59, 0)]);
  c.save();
  c.beginPath();
  c.rect(at(-250), fold, at(250) - at(-250), 200);
  c.clip();
  scallops(c, 6, w.drop, function (i) {
    return lift(i) * 0.5;
  }, function () {
    return shade;
  });
  c.restore();
  scallops(c, 0, 0, lift, function (i) {
    return i % 2 ? ACCENT : WHITE;
  });
}
function web(c, a) {
  var s = a.G.scr,
    e = 10,
    i,
    y = s.y + s.bar / 2,
    fx = s.x - e,
    fw = s.w + 2 * e;
  box(c, -250, -437, 500, 425, [28, 28, 0, 0], lin(c, -250, -437, 150, -12, [WHITE, WHITE, tone(0.89, 0.13, 0), tone(0.61, 0.41, 0)]));
  box(c, fx, s.y - e, fw, -12 - s.y + e, [9, 9, 0, 0], DARK);
  box(c, s.x, s.y, s.w, s.h, 4, PAPER);
  if (!papers)
    box(c, s.x, s.y, s.w, s.h, 4, lin(c, s.x + s.w * 0.2, s.y + s.h * 0.2, s.x + s.w * 0.94, s.y + s.h * 1.14, [
      PAPER, PAPER, PAPER, pale() ? ink(0.24, 0, 0) : ink(0.79, 0.23, 0),
    ]));
  if (!papers) {
    c.save();
    c.beginPath();
    c.rect(s.x, s.y, s.w, s.bar);
    c.clip();
    box(c, s.x, s.y, s.w, s.h, 4, pale() ? ink(0.62, 0, 0) : ink(0.51, 0.51, 0));
    c.restore();
  }
  for (i = 0; i < 3; i++) disc(c, s.x + 22 + i * 17, y, 5.4, i ? (pale() ? PAPER : CUT) : DARK);
  box(c, s.x + s.w * 0.3, y - 7.5, s.w * 0.42, 15, 7.5, PAPER);
  ledge(c, fx - 8, s.y + s.h + e, fw + 16, 13);
  awning(c, a.t);
  ledge(c, -262, -14, 524, 15);
}

/* ---- 3. online booking: a calendar ---- */

function booking(c, a) {
  var g = a.g,
    x = -190,
    y = -386,
    w = 380,
    b = -50, // the top sheet's lower edge
    s = 45,
    d = 12.5,
    i,
    j,
    k,
    p,
    q,
    on = land(g, 0.45, 0.95),
    tick = ease(g, 0.8, 1.25),
    // the corner lifts, then lies down again, not quite flat
    l = 30 + 62 * ease(g, 1.2, 1.7) - 34 * ease(g, 1.7, 2.3) + a.px * 6;
  ledge(c, -160, -16, 320, 17);
  part(c, x - 17, y - 17, w + 34, -y + 17 - 18, 26, DARK);
  // the months to come lie under this one
  part(c, x + 5, b - 20, w - 10, 34, [0, 0, 8, 8], pale() ? WHITE : SKY);
  part(c, x + 2.5, b - 20, w - 5, 27, [0, 0, 8, 8], pale() ? WHITE : SKY);
  part(c, x, y, w, b - y, [14, 14, 8, 8], PAPER);
  if (!papers) box(c, x, y, w, b - y, [14, 14, 8, 8], lin(c, x + w * 0.3, y + 120, x + w, b + 30, [PAPER, PAPER, pale() ? ink(0.3, 0, 0) : ink(0.8, 0.22, 0)]));
  // the head of the sheet, torn off the block below its rings
  box(c, x, y, w, 72, [14, 14, 0, 0], ACCENT);
  box(c, x, y + 72, w, GAP, 0, CUT);
  box(c, -62, y + 39, 124, 15, 7.5, PAPER);
  // a month: two blank days, then the days
  for (j = 0; j < 4; j++)
    for (i = 0; i < 6; i++) {
      k = j * 6 + i;
      if (k < 2 || k > 21) continue;
      p = -164 + i * (s + d) - 0.2;
      q = -290 + j * (s + d);
      if (k !== 9) box(c, p, q, s, s, 13, k === 6 || k === 14 || k === 19 ? (pale() ? tone(0.5, 0.5, 0) : SKY) : ONIT);
    }
  // the corner: what is under it, then the sheet's own back, folded over
  var ex = x + w,
    m = l * 0.94;
  c.save();
  c.beginPath();
  c.moveTo(ex + 1, b - l);
  c.lineTo(ex - l, b + 1);
  c.lineTo(ex + 1, b + 1);
  c.closePath();
  c.clip();
  box(c, ex - l - 2, b - l - 2, l + 4, l + 4, 0, CUT);
  box(c, ex - l - 2, b - l - 2, l + 2, l + 2, [0, 0, 8, 0], tone(0, 0.75, 0.25));
  c.restore();
  c.save();
  c.beginPath();
  c.rect(x, y, w, b - y);
  c.clip();
  shape(c, function (c) {
    c.moveTo(ex, b - l);
    c.lineTo(ex - l, b);
    c.quadraticCurveTo(ex - m * 0.98, b - m * 0.6, ex - m * 0.92, b - m * 0.92);
    c.quadraticCurveTo(ex - m * 0.6, b - m * 0.98, ex, b - l);
    c.closePath();
  }, lin(c, ex - m, b - m, ex - l * 0.4, b - l * 0.4, [WHITE, WHITE, SKY]), 1);
  c.restore();
  // the day: it grows and gets its tick
  p = -164 + 3 * (s + d) + s / 2;
  q = -290 + (s + d) + s / 2;
  k = s + 27 * on;
  if (on > 0) box(c, p - k / 2 - GAP, q - k / 2 - GAP, k + 2 * GAP, k + 2 * GAP, 15 + 5 * on + GAP, PAPER);
  box(c, p - k / 2, q - k / 2, k, k, 13 + 6 * on, on > 0 ? ACCENT : ONIT);
  if (tick > 0) {
    R.check(c, p, q, k * 0.56, tick, PAPER);
    R.check(c, p, q, k * 0.56, tick, PAPER);
  }
  // the rings
  [-132, -44, 44, 132].forEach(function (v) {
    disc(c, v, y + 22, 10, CUT);
    part(c, v - 7, y - 42, 14, 68, 7, lin(c, 0, y - 42, 0, y + 26, [WHITE, WHITE, SKY]));
  });
}

/* ---- 4. custom systems: a cabinet of pigeonholes ---- */

var COL = [-196, -95.5, 5, 105.5],
  ROW = [-282, -192];
var HOLE = [90.5, 78];
// What stands in the holes: column, row, height of the card, and when it arrives (none: it was there).
var CARDS = [
  [0, 0, 56],
  [0, 1, 44, 0, 1],
  [2, 1, 58],
  [3, 0, 46],
  [2, 0, 54, 0.35],
  [1, 1, 50, 0.65],
  [3, 1, 58, 0.95],
];
function card(c, x, y, h, turn, back) {
  // a slip: paper with a heading and a line
  c.save();
  c.translate(at(x), at(y)); // on whole dots
  if (turn) c.rotate(turn);
  var w = 58,
    b = turn ? null : box;
  if (b) {
    part(c, -w / 2, -h, w, h, [8, 8, 2, 2], back ? SKY : PAPER);
    if (pale() && !back) {
      box(c, -w / 2 - GAP, -h - GAP, w + 2 * GAP, h + GAP, [11, 11, 2, 2], WHITE);
      box(c, -w / 2, -h, w, h, [8, 8, 2, 2], PAPER);
    }
    box(c, -w / 2 + 10, -h + 11, w * 0.42, 8, 4, back ? PAPER : ACCENT);
    box(c, -w / 2 + 10, -h + 25, w - 20, 6, 3, back ? PAPER : ONIT);
  } else {
    if (pale()) shape(c, slab(-w / 2 - GAP, -h - GAP, w + 2 * GAP, h + 2 * GAP, [11, 11, 5, 5]), WHITE); // white paper needs an edge there
    shape(c, slab(-w / 2, -h, w, h, [8, 8, 2, 2]), PAPER, !pale());
    shape(c, slab(-w / 2 + 10, -h + 11, w * 0.42, 8, 4), ACCENT);
    shape(c, slab(-w / 2 + 10, -h + 25, w - 20, 6, 3), ONIT);
  }
  c.restore();
}
function systems(c, a) {
  var g = a.g,
    lamp = land(g, 1.55, 1.95),
    i,
    j,
    x,
    y,
    v,
    e,
    fly = [];
  // the screen on top
  part(c, -128, -330, 76, 12, [5, 5, 0, 0], SKY);
  box(c, -101, -346, 22, 17, 0, SKY);
  part(c, -172, -434, 164, 92, 13, DARK);
  box(c, -162, -424, 144, 72, 5, PAPER);
  // the cabinet, on two feet
  box(c, -186, -20, 44, 20, [0, 0, 4, 4], DARK);
  box(c, 142, -20, 44, 20, [0, 0, 4, 4], DARK);
  part(c, -224, -318, 448, 18, [6, 6, 0, 0], WHITE);
  part(c, -214, -300, 428, 284, [0, 0, 8, 8], body(c, -214, -300, 428, 284));
  for (j = 0; j < 2; j++)
    for (i = 0; i < 4; i++) {
      x = COL[i];
      y = ROW[j];
      box(c, x, y, HOLE[0], HOLE[1], 9, DARK);
      if (i === 3 && j === 1 && lamp > 0) {
        // this one lights
        v = lamp;
        box(c, x + (HOLE[0] / 2) * (1 - v), y + (HOLE[1] / 2) * (1 - v), HOLE[0] * v, HOLE[1] * v, 9, SKY);
      }
      // the same hole on the screen
      e = CARDS.some(function (q) {
        return q[0] === i && q[1] === j && (!q[3] || g > q[3] + 0.6);
      });
      v = i === 3 && j === 1 && lamp > 0;
      box(c, -148 + i * 30, -410 + j * 26, 24, 19, 5, v ? ACCENT : pale() ? tone(e ? 0.95 : 0.4, 0, 0) : e ? SKY : tone(0.72, 0.3, 0));
    }
  CARDS.forEach(function (q) {
    var x = COL[q[0]] + HOLE[0] / 2,
      y = ROW[q[1]] + HOLE[1] - 4,
      v = q[3] ? ease(g, q[3], q[3] + 0.62) : 1;
    if (v >= 1) card(c, x, y, q[2], 0, q[4]);
    else if (v > 0) fly.push([q, x, y, v]);
  });
  // two drawers
  [-196, 5].forEach(function (x) {
    box(c, x, -102, 191, 68, 7, DARK);
    box(c, x + 4, -98, 183, 60, 4, body(c, x, -102, 191, 100));
    box(c, x + 65.5, -76, 60, 13, 6.5, DARK);
  });
  // slips on their way: in over the top from the right
  fly.forEach(function (f) {
    var q = f[0],
      v = f[3],
      m = 1 - v,
      sx = a.G.L.vw / 2 - 60, // the tilted slip's far corner stays on the sheet
      sy = -342,
      mx = mixed(f[1], sx, 0.35),
      my = -402;
    c.save();
    c.globalAlpha = min(1, v * 7);
    card(c, m * m * sx + 2 * m * v * mx + v * v * f[1], m * m * sy + 2 * m * v * my + v * v * f[2], q[2], 0.5 * m + 0.0001);
    c.restore();
  });
}

/* ---- 5. SEO: a pin in a map ---- */

function seo(c, a) {
  var g = a.g,
    top = -210,
    h = 209,
    fold = function (x) {
      // the map stands in four panels: every other fold comes towards you
      var v = ((((x + 236) / 118) % 2) + 2) % 2;
      return -22 * (v > 1 ? 2 - v : v);
    },
    onmap = function (p) {
      return p.map(function (q) {
        return [q[0], q[1] + fold(q[0])];
      });
    },
    i,
    x,
    q;
  // the panels
  for (i = 0; i < 4; i++) {
    x = -236 + i * 118;
    q = function (c) {
      c.moveTo(x, top + fold(x));
      c.lineTo(x + 118, top + fold(x + 118));
      c.lineTo(x + 118, top + h + fold(x + 118));
      c.lineTo(x, top + h + fold(x));
      c.closePath();
    };
    shape(c, q, i % 2 ? (pale() ? WHITE : ONIT) : PAPER, 1);
    // paper turning away from the light, towards the fold
    if (!papers && !(i % 2)) shape(c, q, lin(c, x, 0, x + 118, 0, pale() ? [ink(0.5, 0, 0), ink(0.1, 0, 0), CUT] : [ink(0.74, 0.28, 0), WHITE, WHITE]));
  }
  c.save();
  c.beginPath();
  trace(c, onmap([[-236, top], [-118, top], [0, top], [118, top], [236, top], [236, top + h], [118, top + h], [0, top + h], [-118, top + h], [-236, top + h]]));
  c.closePath();
  c.clip();
  if (pale()) {
    // white paper needs an edge on the light page
    c.lineWidth = 9;
    c.strokeStyle = WHITE;
    c.stroke();
    c.stroke();
  }
  // a river and two roads
  var river = curve([-250, -60], [-170, -20], [-150, -150], [-60, -230], 24);
  stroke(c, onmap(river), 34, pale() ? tone(0.55, 0.45, 0) : SKY);
  stroke(c, onmap([[-250, -150], [-118, -112], [0, -66], [118, -84], [250, -40]]), 11 + 2 * GAP, CUT);
  stroke(c, onmap([[-250, -150], [-118, -112], [0, -66], [118, -84], [250, -40]]), 11, ACCENT);
  stroke(c, onmap([[118, -84], [150, -150], [172, -240]]), 11, ACCENT);
  for (i = 1; i < 4; i++) {
    x = -236 + i * 118;
    line(c, [[x, top + fold(x)], [x, top + h + fold(x)]], GAP, CUT);
    line(c, [[x, top + fold(x)], [x, top + h + fold(x)]], GAP, CUT);
  }
  c.restore();
  // the pin
  var tx = 0,
    ty = -84,
    drop = along(g, 0.62, 1.02),
    lift = 54 * (1 - drop * drop) + 9 * sin(Math.PI * along(g, 1.02, 1.34)), // it falls, and gives once
    turn = a.px * 0.05,
    rr = 90;
  // rings on the map around the tip
  [1.02, 1.3].forEach(function (from, i) {
    var v = land(g, from, from + 1),
      r = i ? 20 + 34 * v : 20 + 92 * v,
      k = i ? 1 : 1 - along(g, from + 0.35, from + 1);
    if (g < from || k <= 0) return;
    c.beginPath();
    c.ellipse(tx, ty, r, r * 0.38, 0, 0, 6.2832);
    if (i) {
      fill(c, PAPER); // the spot is found: nothing else is in it
      c.strokeStyle = CUT;
      c.lineWidth = 8 + 2 * GAP;
      c.stroke();
      c.stroke();
    }
    c.strokeStyle = tone(1 - k, 0, k);
    c.lineWidth = 8;
    c.stroke();
    c.stroke();
  });
  shape(c, function (c) {
    c.ellipse(tx, ty, 15 - lift * 0.12, 6, 0, 0, 6.2832);
  }, DARK, 1);
  c.save();
  c.translate(tx, ty - lift);
  c.rotate(turn);
  var hy = -200;
  shape(c, function (c) {
    c.moveTo(0, 0);
    c.bezierCurveTo(-12, -50, -rr, -108, -rr, hy);
    c.arc(0, hy, rr, Math.PI, 0);
    c.bezierCurveTo(rr, -108, 12, -50, 0, 0);
    c.closePath();
  }, ACCENT, 1);
  // light on its left shoulder, and the eye
  shape(c, function (c) {
    c.arc(0, hy, rr - 13, 2.36, 5.5);
    c.arc(12, hy + 12, rr - 13, 5.25, 2.6, true);
    c.closePath();
  }, WHITE);
  shape(c, circle(0, hy, 36), PAPER, 1);
  c.restore();
}

/* ---- 6. email: a mailbox ---- */

function envelope(c, x, y, k, turn, o) {
  var w = 100,
    h = 66;
  c.save();
  c.globalAlpha *= o;
  c.translate(x, y);
  c.rotate(turn);
  c.scale(k, k);
  shape(c, slab(-w / 2, -h / 2, w, h, 8), WHITE, 1);
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, 8);
  c.clip();
  shape(c, function (c) {
    c.moveTo(-w / 2 - 4, -h / 2 - 2);
    c.lineTo(0, 10);
    c.lineTo(w / 2 + 4, -h / 2 - 2);
    c.closePath();
  }, SKY, 1);
  c.restore();
}
function email(c, a) {
  var g = a.g,
    x = -132,
    w = 300,
    top = -372,
    b = -200,
    m = 146, // the mouth's width
    e = pale() ? 14 : 18, // from the box's edge to where an envelope inside it ends
    s = pale() ? 0 : max(1, round(2 * Z)) / Z, // on the dark page that is the white rim: whole dots, and a thin dark line stays along it
    on = pale() ? Number : at,
    away = min(186, a.G.L.vw / 2 - 108), // how far an envelope flies: it is gone before the sheet's edge
    i,
    v,
    n,
    from;
  // the post, its foot and the shelf the box sits on
  ledge(c, -44, -14, 136, 16);
  box(c, 4, b, 40, -b - 14, 0, lin(c, 4, 0, 44, 0, [WHITE, WHITE, SKY]));
  box(c, 4, b + 14, 40, 14, 0, tone(0, 0.6, 0.4));
  part(c, -66, b, 180, 14, 3, DARK);
  // the box: its long side, then the round face
  part(c, x + m / 2, top, w - m / 2, b - top, [0, 62, 8, 0], lin(c, 0, top, 0, b, [WHITE, WHITE, tone(0.72, 0.3, 0), tone(0.3, 0.72, 0)]));
  box(c, x + 40, b - 26, w - 40, 9, 0, SKY);
  part(c, x, top, m, b - top, [m / 2, m / 2, 6, 6], ACCENT);
  box(c, x + 12, top + 12, m - 24, b - top - 24, [m / 2 - 12, m / 2 - 12, 3, 3], DARK);
  if (!pale()) {
    box(c, x + 12, top + 12, m - 24, b - top - 24, [m / 2 - 12, m / 2 - 12, 3, 3], WHITE);
    box(c, x + 18, top + 18, m - 36, b - top - 36, [m / 2 - 18, m / 2 - 18, 2, 2], CUT);
  }
  // the door hangs open below the mouth
  part(c, x + 2, b + 3, m - 4, 62, [4, 4, 56, 56], lin(c, x, b, x + m, b + 62, [WHITE, SKY, SKY]));
  box(c, x + m / 2 - 16, b + 42, 32, 9, 4.5, DARK);
  // envelopes: three leave, the fourth waits in the mouth
  for (i = 3; i >= 0; i--) {
    from = 0.98 + i * 0.27;
    v = i === 3 ? 0 : along(g, from, from + 0.72);
    n = i ? ease(g, from - 0.24, from) : 1; // it comes forward behind the one that leaves, and is there before it leaves itself
    if (v >= 1 || n <= 0) continue;
    v = v * v * (3 - 2 * v);
    c.save();
    if (v < 0.001 || n < 1) {
      c.beginPath();
      c.roundRect(on(x + e) + s, top + e + s, on(x + m - e) - on(x + e) - 2 * s, on(b - e) - top - e - 2 * s, [m / 2 - e - s, m / 2 - e - s, 2, 2]);
      c.clip();
    }
    envelope(c, x + m / 2 - away * v, b - 53 + 40 * (1 - n) - 128 * v * v - 10 * v, 1 - 0.3 * v * v, -0.22 * sin(v * Math.PI * 0.8), min(1, (1 - v) * 4));
    c.restore();
  }
  // the flag: down until the box has settled out of its characters, then up, and it gives once
  var up = ease(g, 0.68, 1.1),
    turn = (1 - up) * 1.5 - 0.07 * sin(ease(g, 1.04, 1.44) * Math.PI) + a.px * 0.05;
  c.save();
  c.translate(102, -282);
  c.rotate(turn);
  shape(c, function (c) {
    c.roundRect(-7, -146, 14, 152, 5);
    c.roundRect(-7, -146, 70, 46, 6);
  }, null, 1);
  shape(c, slab(-7, -146, 14, 152, 5), ACCENT);
  shape(c, slab(-7, -146, 70, 46, 6), ACCENT);
  shape(c, circle(0, 0, 15), DARK, 1);
  c.restore();
}

/* ---- 7. website care: a plant and a watering can ---- */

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
    poly(c, all, lit(c, ex, ey, ew, eh, [tone(0, 0, 0.9), DARK, DARK], light.x));
    line(c, rib, max(1.4, 3 * u), CUT);
    line(c, rib, max(1.4, 3 * u), CUT);
    return;
  }
  poly(c, l.concat(back), lit(c, ex, ey, ew, eh, [WHITE, WHITE, tone(0.61, 0.41, 0)], light.x));
  poly(c, r.concat(back), lit(c, ex, ey, ew, eh, [tone(0.41, 0.61, 0), SKY, SKY], light.x));
  line(c, rib, max(1.4, 3 * u), CUT);
  line(c, rib, max(1.4, 3 * u), CUT);
}
// Leaves from the pot's mouth, back to front: c = where the spine bends, t = tip, w = half width. `opens`: the new one.
var LEAVES = [
  { c: [2, -120], t: [-50, -232], w: 29, back: 1, at: 1.9 },
  { c: [12, -160], t: [66, -262], w: 25, from: 0.5, back: 1, at: 0.4 },
  { c: [-26, -66], t: [-84, -138], w: 28, from: 0.3, at: 3.1, opens: 1 },
  { c: [2, -150], t: [8, -306], w: 36, from: 0.4, at: 0 },
  { c: [16, -62], t: [46, -160], w: 24, from: 0.36, at: 4.4 },
];
function pot(c, x, y, w, h) {
  // a round bowl
  var u = w / 112;
  shape(c, function (c) {
    c.moveTo(x + 5 * u, y + 10 * u);
    c.bezierCurveTo(x - 4 * u, y + h * 0.62, x + w * 0.16, y + h, x + w * 0.32, y + h);
    c.lineTo(x + w * 0.68, y + h);
    c.bezierCurveTo(x + w * 0.84, y + h, x + w + 4 * u, y + h * 0.62, x + w - 5 * u, y + 10 * u);
    c.closePath();
  }, lit(c, x, y, w, h, [WHITE, tone(0.76, 0.26, 0), SKY, SKY]), 1);
  box(c, x + 7 * u, y + 20 * u, w - 14 * u, 6 * u, 0, DARK); // the rim's own shadow
  part(c, x, y, w, 20 * u, 9 * u, lit(c, x, y, w, 20 * u, [WHITE, WHITE, tone(0.46, 0.56, 0)]));
}
function care(c, a) {
  var g = a.g,
    px = -122,
    py = -122,
    k = 1.0,
    opens = land(g, 1.25, 2.2),
    i,
    // the can tips on the stool's edge, pours, and stands again
    tips = function (g) {
      return -0.4 * (ease(g, 0.3, 0.8) - ease(g, 1.55, 2.1));
    },
    tip = tips(g),
    ox = 98,
    oy = -152,
    v,
    n,
    q;
  // the water: drops in a soft arc from where the rose was when each one left it, behind the leaves and down behind the pot's rim
  for (i = 0; i < 9; i++) {
    v = (g - 0.72 - i * 0.09) / 0.42;
    if (v <= 0 || v >= 1) continue;
    q = tips(0.72 + i * 0.09);
    n = (i % 3) - 1;
    shape(c, slab(
      mixed(ox - 88 * cos(q) + 132 * sin(q) + n * 11, px + 38 + n * 12, v) - 4,
      mixed(oy - 132 * cos(q) - 88 * sin(q) + 19 + n * 5, py + 18, v * v) - 9, 8, 18, 4), SKY, 1);
  }
  for (i = 0; i < 2; i++)
    LEAVES.forEach(function (l) {
      var s = l.opens ? 0.12 + 0.88 * opens : 1;
      leaf(c, px + (l.t[0] > 0 ? 5 : -5), py + 8, l, k * s, sin(a.t * 0.62 + l.at) * 0.022 + light.x * 0.05 + (l.opens ? (1 - opens) * 0.5 : 0), i ? 0 : GAP);
    });
  pot(c, px - 72, py, 144, 124);
  // the stool
  stroke(c, [[104, -140], [90, -7]], 13, DARK);
  stroke(c, [[198, -140], [212, -7]], 13, DARK);
  stroke(c, [[98, -58], [204, -58]], 9, DARK);
  ledge(c, 78, -152, 146, 17);
  // the can
  c.save();
  c.translate(ox, oy);
  c.rotate(tip);
  // handle, spout, body
  c.beginPath();
  c.ellipse(74, -96, 50, 46, 0, Math.PI * 0.98, Math.PI * 2.32);
  c.lineCap = 'round';
  c.strokeStyle = DARK;
  c.lineWidth = 13;
  c.stroke();
  c.stroke();
  shape(c, function (c) {
    c.moveTo(12, -52);
    c.lineTo(-84, -122);
    c.lineTo(-76, -133);
    c.lineTo(12, -84);
    c.closePath();
  }, SKY, 1);
  shape(c, function (c) {
    c.moveTo(-98, -112);
    c.lineTo(-70, -150);
    c.lineTo(-62, -143);
    c.lineTo(-88, -106);
    c.closePath();
  }, ACCENT, 1);
  shape(c, function (c) {
    c.roundRect(4, -100, 104, 100, [10, 10, 14, 14]);
  }, lit(c, 4, -100, 104, 100, [WHITE, WHITE, tone(0.55, 0.47, 0), SKY]), 1);
  shape(c, slab(4, -82, 104, 9, 0), ACCENT);
  c.restore();
}

var THINGS = [brand, web, booking, systems, seo, email, care];
var HASPAPER = [1, 1, 1, 1, 1, 0, 0];

/* ---- the floor ---- */

// One soft shadow under everything, and a small dark one where each thing touches the ground: [middle, width]. It slides away from the light.
var FEET = [
  [[-192, 132], [56, 210, 0.5]],
  [[0, 524]],
  [[0, 330]],
  [[0, 400]],
  [[0, 452]],
  [[24, 136]],
  [[-122, 96], [90, 26, 0.55], [212, 26, 0.55]],
];
var pool = function (c, x, y, rx, ry, k) {
  c.save();
  c.translate(x, y);
  c.scale(1, ry / rx);
  R.dot(c, 0, 0, rx, rad(c, 0, 0, rx, k.map(function (v) {
    return ink(0, 0, 1, v);
  })));
  c.restore();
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

/* ---- the clock ---- */

/* Which front is in play. onbeat(i, was) is called when that changes. It runs only while `el` is on screen and the tab
   is in front. With the Animation switch off or under reduced motion nothing is in play: i is -1, the picture at rest. */
function clockFor(el, onbeat) {
  var i = -1,
    since = 0,
    timer = 0,
    seen = false,
    pinned = false;
  var beat = function (k) {
    var was = i;
    i = k;
    since = performance.now();
    if (k !== was) onbeat(k, was);
  };
  var arm = function () {
    clearTimeout(timer);
    if (pinned) return;
    if (still()) {
      if (i >= 0) beat(-1);
      return;
    }
    if (!seen || document.hidden) return;
    timer = setTimeout(
      function () {
        beat(i < 0 ? WEB : (i + 1) % FRONTS.length);
        arm();
      },
      i < 0 ? 60 : max(400, HOLD - (performance.now() - since)),
    );
  };
  new IntersectionObserver(function (e) {
    seen = e[e.length - 1].isIntersecting;
    arm();
  }).observe(el);
  document.addEventListener('visibilitychange', arm);
  addEventListener('motionchange', arm);
  mq.addEventListener('change', arm);
  return {
    get i() {
      return i;
    },
    // Seconds this front has been in play.
    age: function () {
      return i < 0 ? 0 : (performance.now() - since) / 1000;
    },
    pin: function (k) {
      pinned = k != null;
      clearTimeout(timer);
      if (pinned) beat(k);
      else arm();
    },
  };
}

/* ---- the line under the drawing ---- */

// Shows a front's name in its colour; with nothing in play, web design's, for the picture at rest is the shop window.
function labelFor(el, names) {
  var shown = WEB; // as the server rendered it
  return function (i, atOnce) {
    var k = i < 0 ? WEB : i,
      old = el.lastElementChild,
      name;
    if (atOnce) el.style.transition = 'none';
    el.style.color = ACCENTS[FRONTS[k]].text[pale() ? 1 : 0];
    if (atOnce) {
      el.offsetWidth; // the colour is in place before the transition is back
      el.style.transition = '';
    }
    if (k === shown) return;
    shown = k;
    name = old.cloneNode(false); // a new element, so its entrance plays again
    name.textContent = names[FRONTS[k]];
    old.replaceWith(name);
  };
}

/* ---- mounting ---- */

var hex = function (s) {
  var n = parseInt(s.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

function fronts(el) {
  var hero = el.closest('.hero') || el,
    out = document.createElement('div'),
    label = labelFor(document.querySelector('[data-hero-label]'), JSON.parse(el.dataset.names)),
    G,
    tidy,
    cv = {},
    apis = {},
    timers = [],
    blends = [],
    clock,
    inks = null, // the three inks as they are now
    front = WEB, // the object that stands there
    shown = 0; // the page in the window: 0 home, 1 products, 2 booking
  var after = function (ms, f) {
    timers.push(setTimeout(f, ms));
  };
  var colours = function () {
    return inksOf(clock ? clock.i : -1);
  };
  var hush = function () {
    timers.concat(blends).forEach(clearTimeout);
    timers = [];
    blends = [];
  };
  var stop = function () {
    clearTimeout(tidy);
    hush();
    Object.keys(apis).forEach(function (k) {
      apis[k].destroy();
    });
    inks = null; // a change of colour under way ends here
    apis = {};
    cv = {};
    out.textContent = '';
  };
  var spot = function () {
    return { floor: G.air, paper: G.body, thing: G.body, page: G.page };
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
      'position:relative;pointer-events:none;width:' + G.W * G.px + 'px;height:' + G.H * G.px + 'px;margin:' +
      -b[2] + 'px 0 ' + -b[3] + 'px ' + (G.shift - b[0]) + 'px';
    Object.keys(cv).forEach(function (n) {
      var p = at[n];
      cv[n].style.cssText =
        'position:absolute;max-inline-size:none;left:' + p.x * G.px + 'px;top:' + p.y * G.px + 'px;width:' +
        p.w * G.px + 'px;height:' + p.h * G.px + 'px';
    });
    snap();
  };
  // Units from the middle of the ground; b = the layer's corner. Browser tools that imitate another screen can hand out
  // a smaller canvas; then it is all scaled to fit.
  var units = function (c, b) {
    var k = c.canvas.width / b.w;
    if (Math.abs(k - 1) < 0.02) k = 1;
    Z = G.u;
    GAP = G.gap;
    c.setTransform(k * Z, 0, 0, k * Z, (G.cx - b.x) * k, (G.floor - b.y) * k);
  };
  // What an object is drawn from: the seconds of its gesture, the time for what never stops, the pointer.
  var state = function (s) {
    var now = clock && clock.i === s.i && !still();
    return { G: G, g: now ? clock.age() : 99, t: s.t, px: s.px };
  };
  var thing = function (c, s) {
    use(false);
    units(c, G.body);
    light.x = s.px;
    THINGS[s.i](c, state(s));
    Z = 1;
    if (Math.abs(light.x - light.was) > 0.02) {
      light.was = light.x;
      if (apis.floor) apis.floor.redraw();
    }
  };
  var paper = function (c, s) {
    if (!pale() || !HASPAPER[s.i]) return;
    use(true);
    units(c, G.body);
    THINGS[s.i](c, state(s));
    Z = 1;
    use(false);
  };
  var floor = function (c, s) {
    units(c, G.air);
    var x = light.x * 5;
    R.shade(c, -light.x * 10, 9, G.W / G.u / 2, 28, pale() ? 0.85 : 0.5);
    FEET[s.i].forEach(function (f) {
      var k = (f[2] || 1) * (pale() ? 1 : 0.8);
      pool(c, f[0] - x, 3, f[1] * 0.56, 12, [0.95 * k, 0.9 * k, 0.7 * k, 0]);
    });
    Z = 1;
  };
  var page = function (c, s) {
    if (!s.i) return; // the window is gone, and its page with it
    var b = G.page,
      side = 22 * G.u,
      top = 19 * G.u,
      H;
    use(false);
    c.setTransform(c.canvas.width / b.w, 0, 0, c.canvas.width / b.w, 0, 0);
    H = max(150, min(190, (340 * (b.h - 2 * top)) / (b.w - 2 * side)));
    Z = min((b.w - 2 * side) / 340, (b.h - 2 * top) / H);
    c.translate(round((b.w - 340 * Z) / 2), round((b.h - H * Z) / 2));
    c.scale(Z, Z);
    PAGES[s.i - 1](c, H);
    Z = 1;
  };
  var add = function (n, draw, o) {
    apis[n] = mount(
      cv[n],
      Object.assign(
        {
          vw: 100, vh: 100, dot: 1, gw: CW, gh: CH, spark: 0, tail: 0, auto: false, move: MOVE,
          margin: '0px', // it stands at the top of the page: once it has left the screen, nothing more is printed
          inks: function () {
            return inks || colours();
          },
          draw: draw,
        },
        o,
      ),
    );
  };
  // The object stops printing when its gesture is over, but for the two where something never stops: the awning's hem
  // and the leaves.
  var rest = function () {
    return front === WEB || front === 6 ? 0 : 2400;
  };
  // White paper that moves is on four of them.
  var sheets = function () {
    return pale() && front !== WEB && !!HASPAPER[front];
  };
  // On the dark page the paper layer prints nothing, so its change is over in one print.
  var paperMove = function () {
    return pale() ? MOVE : 1;
  };
  var build = function () {
    stop();
    light.x = light.was = 0;
    ['floor', 'paper', 'thing', 'page'].forEach(function (n) {
      var c = (cv[n] = document.createElement('canvas'));
      c.dataset.layer = n;
      c.setAttribute('aria-hidden', 'true');
      out.appendChild(c);
    });
    place();
    add('floor', floor, { frames: 7, tail: 0.13, fps: 8 });
    add('paper', paper, { frames: 7, pointer: hero, fps: 20, live: sheets(), rest: rest(), move: paperMove(), inks: function () {
      return ['#ffffff', '#ffffff', '#ffffff'];
    } });
    add('thing', thing, { frames: 7, pointer: hero, fps: 20, rest: rest() });
    add('page', page, { frames: 4, live: false, inks: function () {
      return ['#1363df', '#9fd8ff', '#06283d']; // the page is on white paper in both themes; there CUT is the paper
    } });
    ['floor', 'paper', 'thing'].forEach(function (n) {
      apis[n].go(front);
    });
    apis.page.go(front === WEB ? shown + 1 : 0);
    // Rebuilt in the middle of a gesture (a phone turned on its side): the new printers would take the gesture for
    // finished and stop, so they keep printing until it is.
    if (clock && clock.i >= 0 && clock.age() < 3) {
      apis.thing.set({ rest: 0 });
      apis.paper.set({ rest: 0 });
      after(3000 - clock.age() * 1000, function () {
        apis.thing.set({ rest: rest() });
        apis.paper.set({ rest: rest() });
      });
    }
  };
  // From one accent to the next, in the middle of the change.
  var blend = function (from) {
    var to = colours(),
      n = 6,
      step = function (i) {
        inks = i === n ? null : to.map(function (t, k) {
          var a = hex(from[k]), b = hex(t);
          return 'rgb(' + a.map(function (v, m) {
            return round(mixed(v, b[m], i / n));
          }) + ')';
        });
        if (apis.floor) apis.floor.recolour();
        if (apis.thing) apis.thing.recolour();
      };
    if (still()) return step(n);
    inks = from;
    for (var i = 1; i <= n; i++) blends.push(setTimeout(step.bind(null, i), MOVE * (0.3 + 0.06 * i)));
  };
  var beat = function (i, was) {
    var k = i < 0 ? WEB : i,
      from = inksOf(was);
    label(i);
    hush();
    if (!apis.thing) return;
    front = k;
    apis.thing.set({ rest: rest() });
    apis.paper.set({ rest: rest(), live: sheets(), move: paperMove() });
    ['floor', 'paper', 'thing'].forEach(function (n) {
      apis[n].go(k);
    });
    blend(from);
    if (i < 0) shown = 0;
    // The page is built once. From rest the window is there already, and its page changes; after another object it
    // arrives blank, and the next page is written into it as it settles.
    if (i === WEB) {
      shown = (shown + 1) % 3;
      if (was >= 0) apis.page.go(0);
      after(was < 0 ? 300 : 480, function () {
        apis.page.set({ move: 1150 });
        apis.page.go(shown + 1);
      });
    } else {
      apis.page.set({ move: k === WEB ? MOVE : 500 });
      apis.page.go(k === WEB ? shown + 1 : 0);
    }
    // Whatever kept the printer from finishing (a hidden tab), the gesture ends here.
    after(3000, function () {
      apis.thing.redraw();
      apis.paper.redraw();
    });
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
  // The other theme has other inks. It is printed at once: the theme's picture is taken as the event returns (Controls.astro).
  var repaint = function () {
    label(clock.i, true);
    if (!G || !apis.thing) return;
    blends.forEach(clearTimeout); // a change under way was running to the other theme's inks
    blends = [];
    inks = null;
    apis.paper.set({ live: sheets(), move: paperMove() });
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
  clock = clockFor(el, beat);
  // For checks and captures: puts front k (0..6) in play and keeps it there; null lets the clock run again.
  window.DA.front = clock.pin;
}

var here = document.querySelector('[data-hero-fronts]');
if (here) fronts(here);
