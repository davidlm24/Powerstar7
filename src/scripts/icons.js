/* The icon set (David, 2026-12-21/22): nineteen drawings for the printer
   (dither.js), 100 x 100 each. Their names are listed in src/data/icons.ts.

   One rule for all of them, so they read as a family:
     - one big solid shape in the text colour, one in dithered purple, and a
       gap of two dots where they meet;
     - details are cut out of the shapes, never drawn thin on top;
     - blue is only ever the answer to the pointer (s.i = 1): the button
       lights, the envelope opens, the question gets its tick.
   Nothing depends on the ink being light or dark, so the same drawing works
   on both themes.

   Drawn on a 48 x 48 grid: at 48 px one unit is one dot, at 96 px two. Shapes
   are distance functions filled dot by dot in whole runs: that keeps round
   corners clean, where a soft canvas edge would come out of the dither ragged. */
import { CUT, ink, lin } from './drawings.js';

var INK = ink(1, 0, 0),
  BLUE = ink(0, 0, 1),
  GAP = 2;
// How round corners and line ends are: 1 is fully round, 0 square (David picked the crisp set). Circles that are meant as circles stay circles.
var K = 0.1;

// ---- Shapes: each returns f(x, y) = distance to its edge, below 0 inside. x, y in 1/48ths.
var box = function (x, y, w, h, r, keep) {
  r *= keep ? Math.max(K, keep) : K;
  var cx = x + w / 2,
    cy = y + h / 2,
    bx = w / 2 - r,
    by = h / 2 - r;
  return function (px, py) {
    var qx = Math.abs(px - cx) - bx,
      qy = Math.abs(py - cy) - by;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  };
};
var disc = function (x, y, r) {
  return function (px, py) {
    return Math.hypot(px - x, py - y) - r;
  };
};
var seg = function (ax, ay, bx, by, w) {
  var dx = bx - ax,
    dy = by - ay,
    l = dx * dx + dy * dy; // flat ends, the corners barely rounded
  var L = Math.sqrt(l) || 1,
    ux = L > 0.01 ? dx / L : 1,
    uy = dy / L,
    r = (K * w) / 2,
    hx = L / 2 + w / 2 - r,
    hy = w / 2 - r,
    mx = (ax + bx) / 2,
    my = (ay + by) / 2;
  return function (px, py) {
    px -= mx;
    py -= my;
    var qx = Math.abs(px * ux + py * uy) - hx,
      qy = Math.abs(py * ux - px * uy) - hy;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  };
};
// A stretch of ring from angle a, len radians clockwise.
var arc = function (x, y, r, a, len, w) {
  len += (w * 0.5) / r;
  a -= (w * 0.25) / r; // flat ends, so a touch longer
  var flat = (K * w) / 2,
    end = function (u, v) {
      var d = u * -Math.sin(h) + v * Math.cos(h),
        q = Math.abs(u * Math.cos(h) + v * Math.sin(h) - r) - w / 2 + flat;
      d += flat;
      return Math.hypot(Math.max(d, 0), Math.max(q, 0)) + Math.min(Math.max(d, q), 0) - flat;
    };
  var m = a + len / 2,
    h = len / 2;
  return function (px, py) {
    var dx = px - x,
      dy = py - y,
      u = dx * Math.cos(m) + dy * Math.sin(m),
      v = Math.abs(dy * Math.cos(m) - dx * Math.sin(m));
    return Math.atan2(v, u) <= h ? Math.abs(Math.hypot(u, v) - r) - w / 2 : end(u, v);
  };
};
// A polygon with its corners rounded outwards by r.
var poly = function (p, r) {
  if (r) {
    // the same outline with tighter corners: push the sides out, then round by less
    var d = r * (1 - K),
      n = p.length,
      area = 0;
    p.forEach(function (a, i) {
      var b = p[(i + 1) % n];
      area += a[0] * b[1] - b[0] * a[1];
    });
    var side = function (a, b) {
      var x = b[0] - a[0],
        y = b[1] - a[1],
        l = Math.hypot(x, y) * (area > 0 ? 1 : -1);
      return [y / l, -x / l];
    };
    p = p.map(function (b, i) {
      var u = side(p[(i + n - 1) % n], b),
        v = side(b, p[(i + 1) % n]),
        k = d / Math.max(0.42, 1 + u[0] * v[0] + u[1] * v[1]);
      return [b[0] + (u[0] + v[0]) * k, b[1] + (u[1] + v[1]) * k];
    });
    r *= K;
  }
  return function (px, py) {
    var d = 1e9,
      s = 1,
      i,
      j,
      a,
      b,
      ex,
      ey,
      wx,
      wy,
      t;
    for (i = 0, j = p.length - 1; i < p.length; j = i++) {
      a = p[i];
      b = p[j];
      ex = b[0] - a[0];
      ey = b[1] - a[1];
      wx = px - a[0];
      wy = py - a[1];
      t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
      d = Math.min(d, Math.hypot(wx - ex * t, wy - ey * t));
      if (py >= a[1] !== py >= b[1] && px < ((b[0] - a[0]) * (py - a[1])) / (b[1] - a[1]) + a[0]) s = -s;
    }
    return s * d - r;
  };
};
// Two round ends of different size and the cone between them (a map pin).
var drop = function (x0, y0, r0, y1, r1) {
  var h = y1 - y0,
    b = (r0 - r1) / h,
    a = Math.sqrt(1 - b * b);
  return function (px, py) {
    var x = Math.abs(px - x0),
      y = py - y0,
      k = -b * x + a * y;
    if (k < 0) return Math.hypot(x, y) - r0;
    if (k > a * h) return Math.hypot(x, y - h) - r1;
    return x * a + y * b - r0;
  };
};
var any = function () {
  var f = arguments;
  return function (x, y) {
    var d = f[0](x, y);
    for (var i = 1; i < f.length; i++) d = Math.min(d, f[i](x, y));
    return d;
  };
};
var both = function (f, g) {
  return function (x, y) {
    return Math.max(f(x, y), g(x, y));
  };
};
var less = function (f, g) {
  return function (x, y) {
    return Math.max(f(x, y), -g(x, y));
  };
};
var grow = function (f, n) {
  return function (x, y) {
    return f(x, y) - n;
  };
};
var turn = function (f, cx, cy, a) {
  var c = Math.cos(a),
    s = Math.sin(a);
  return function (x, y) {
    x -= cx;
    y -= cy;
    return f(cx + x * c + y * s, cy - x * s + y * c);
  };
};

// ---- The pen: fills a shape with whole dots, in runs along each row.
var pen = function (c, m) {
  var z = (m.a * 100) / 48,
    ox = m.e,
    oy = m.f,
    W = c.canvas.width,
    H = c.canvas.height;
  var P = function (f, fill) {
    c.fillStyle = fill;
    for (var y = 0, x, from, gy; y < H; y++) {
      gy = (y + 0.5 - oy) / z;
      for (x = 0, from = -1; x <= W; x++) {
        if (x < W && f((x + 0.5 - ox) / z, gy) <= 0) {
          if (from < 0) from = x;
        } else if (from >= 0) {
          c.fillRect(from, y, x - from, 1);
          from = -1;
        }
      }
    }
  };
  P.over = function (f, fill, gap) {
    P(grow(f, gap || GAP), CUT);
    P(f, fill);
  }; // sits on top, with a gap around it
  P.purple = function (x, y, w, h, a, b) {
    return lin(c, ox + x * z, oy + y * z, ox + (x + w) * z, oy + (y + h) * z, [
      ink(0, a || 1, 0),
      ink(0, b || 0.6, 0),
    ]);
  };
  return P;
};
// An arrow going round, clockwise: its head is on the right, h wide to each side, pointing down.
var loop = function (x, y, r, w, h, a) {
  return turn(
    any(
      arc(x, y, r, 1.55, 4.7, w),
      poly(
        [
          [x + r - h, y - 1],
          [x + r + h, y - 1],
          [x + r, y + h - 1],
        ],
        0.8,
      ),
    ),
    x,
    y,
    a,
  );
};
var tick = function (x, y, s, w) {
  return any(
    seg(x - s * 0.5, y + s * 0.02, x - s * 0.14, y + s * 0.36, w),
    seg(x - s * 0.14, y + s * 0.36, x + s * 0.5, y - s * 0.34, w),
  );
};
var pointer = function (x, y, k) {
  return poly(
    [
      [x + 2, y + 2],
      [x + 6.6 * k, y + 17.5 * k],
      [x + 9.8 * k, y + 9.8 * k],
      [x + 17.5 * k, y + 6.6 * k],
    ],
    2,
  );
};
var above = function (y) {
    return function (x, py) {
      return py - y;
    };
  },
  leftOf = function (x) {
    return function (px) {
      return px - x;
    };
  },
  not = function (f) {
    return function (x, y) {
      return -f(x, y);
    };
  };
var shield = function (x, y) {
  var t = Math.max(0, (y - 19) / 25);
  return Math.max(Math.abs(x - 24) - (t < 1 ? 18 * Math.pow(1 - t * t, 0.72) : -1), box(6, 5, 36, 60, 9)(x, y));
};
var tag = function (d) {
  return poly(
    [
      [8 + d, 9],
      [18 + d, 9],
      [32 + d, 24.5],
      [19.5 + d, 38.5],
      [8 + d, 26],
    ],
    4,
  );
};
var euro = function (x, y) {
  return any(arc(x + 1.5, y, 5.6, 0.8, 4.68, 3), box(x - 7, y - 3, 9, 2, 0), box(x - 7, y + 1, 9, 2, 0));
};

var ICONS = {
  // A browser window with a page in it. Pointed at: the page's button lights.
  web: function (P, on) {
    P(box(4, 6, 40, 36, 10), INK);
    [12, 18, 24].forEach(function (x) {
      P(disc(x, 12, 2), CUT);
    });
    P(box(8, 17, 32, 21, 6), CUT);
    P(box(10, 19, 14, 17, 4.5), P.purple(10, 19, 14, 17));
    P(box(27, 20, 11, 3, 1.5), INK);
    P(box(27, 25, 7, 3, 1.5), INK);
    P(box(27, 30, 11, 6, 3), on ? BLUE : INK);
  },
  // The same window, going round once more. Pointed at: it turns, and the page is new.
  redesign: function (P, on) {
    P(box(4, 5, 36, 30, 10), INK);
    [12, 18, 24].forEach(function (x) {
      P(disc(x, 11, 2), CUT);
    });
    P(box(8, 16, 28, 15, 5), CUT);
    if (on) P(box(8, 16, 21, 15, 5), BLUE);
    else {
      P(box(11, 19, 11, 3, 1.5), INK);
      P(box(11, 24, 6, 3, 1.5), INK);
    }
    P(disc(29, 32, 14), CUT);
    P.over(loop(29, 32, 8.8, 5.2, 7, on ? -Math.PI / 2 : 0), P.purple(18, 21, 26, 23, 1, 0.92));
  },
  // A round mark and its colour swatch. Pointed at: both take the same colour.
  brand: function (P, on) {
    var leaf = both(turn(both(disc(11, 19, 13), disc(26, 19, 13)), 18.5, 19, Math.PI / 4), disc(18.5, 19, 10.1));
    P(disc(20, 20, 16), INK);
    P(leaf, on ? BLUE : CUT);
    P.over(box(26, 26, 18, 18, 6), on ? BLUE : P.purple(26, 26, 18, 18));
  },
  // A magnifying glass. Pointed at: the results rise in it.
  seo: function (P, on) {
    P(seg(33, 33, 40.5, 40.5, 7), INK);
    P(disc(20.5, 20.5, 16.4), INK);
    P(disc(20.5, 20.5, 11.7), P.purple(10, 10, 21, 21, 1, 0.55));
    if (on) P.over(any(box(12, 22, 4, 6, 1.5), box(18.5, 18, 4, 10, 1.5), box(25, 14, 4, 14, 1.5)), BLUE, 1);
    else P(arc(20.5, 20.5, 8, Math.PI, 1.3, 3), CUT);
  },
  // An envelope. Pointed at: it opens and the letter comes out.
  email: function (P, on) {
    var body = function (y, h, a, b) {
      return both(
        box(4, y, 40, h, 9),
        poly(
          [
            [6, a],
            [24, b],
            [42, a],
            [42, 70],
            [6, 70],
          ],
          2,
        ),
      );
    };
    if (!on) {
      P(body(6, 34, 15.4, 30), INK);
      P(
        poly(
          [
            [11, 11],
            [37, 11],
            [24, 21.5],
          ],
          3,
        ),
        P.purple(8, 8, 32, 17),
      );
      return;
    }
    P(box(9, 5, 30, 34, 6), P.purple(9, 5, 30, 26, 1, 0.62));
    P(box(15, 11, 11, 3, 1.5), CUT);
    P(box(15, 17, 18, 3, 1.5), CUT);
    P.over(body(12, 32, 20.6, 33), INK);
  },
  // A calendar with one day chosen.
  booking: function (P, on) {
    P(box(5, 7, 38, 36, 10), INK);
    P.over(any(seg(15, 5.5, 15, 10, 4), seg(33, 5.5, 33, 10, 4)), INK, 1.5);
    P(box(8, 17, 32, 23, 7), CUT);
    [
      [10, 19],
      [20, 19],
      [30, 19],
      [10, 29],
      [20, 29],
      [30, 29],
    ].forEach(function (d, i) {
      P(box(d[0], d[1], 8, 9, 3), i === 4 ? (on ? BLUE : INK) : P.purple(10, 19, 28, 19, 1, 0.62));
    });
  },
  // An app window: a side column and rows. Pointed at: one row is picked.
  systems: function (P, on) {
    var w = box(4, 6, 40, 36, 10);
    P(both(w, box(-10, 6, 25, 36, 2.5)), P.purple(4, 6, 11, 36));
    P(both(w, box(17, 6, 40, 36, 2.5)), INK);
    [12, 21.5, 31].forEach(function (y, i) {
      P(box(21, Math.round(y), 5, 5, 2), CUT);
      P(box(28, Math.round(y), i === 2 ? 8 : 12, 5, 2), on && i === 1 ? BLUE : CUT);
    });
  },
  // A shield with a tick, half in the light. Pointed at: the tick lights.
  hosting: function (P, on) {
    P(both(shield, leftOf(24)), INK);
    P(both(shield, not(leftOf(24))), P.purple(24, 5, 18, 36, 1, 0.62));
    P(tick(24, 22, 18, 5), CUT);
    if (on) P.over(tick(24, 22, 18, 5), BLUE, 1.5);
  },
  // A button being pressed.
  use: function (P, on) {
    P(box(4, 8, 40, 20, 10), on ? BLUE : P.purple(4, 8, 40, 20));
    P.over(pointer(on ? 19 : 21.5, on ? 15 : 18.5, 1.25), INK);
  },
  // No cookies. Pointed at: it is gone.
  consent: function (P, on) {
    P(
      less(disc(24, 24, 19), any(disc(41, 11, 8), disc(33, 5, 5))),
      P.purple(8, 8, 32, 32, on ? 0.5 : 1, on ? 0.28 : 0.6),
    );
    [
      [27, 15],
      [12, 24],
      [20, 34],
      [34, 28],
    ].forEach(function (d) {
      P(disc(d[0], d[1], 3), CUT);
    });
    P.over(seg(8.5, 8.5, 39.5, 39.5, 5), on ? BLUE : INK);
  },
  // A key. Pointed at: it turns.
  own: function (P, on) {
    var t = function (f) {
      return turn(f, 24.3, 23.7, Math.PI / 4);
    };
    P(disc(16.5, 16.5, 12.4), P.purple(5, 5, 22, 22));
    P(disc(14, 14, 3.6), on ? BLUE : CUT);
    P(t(any(box(28, 21, 19, 6, 2.5), box(35, on ? 16 : 24, 4.5, 8, 1.5), box(42, on ? 14 : 24, 5, 10, 1.5))), INK);
  },
  // And the rest.
  more: function (P, on) {
    P(box(5, 5, 18, 18, 6), INK);
    P(box(25, 5, 18, 18, 6), P.purple(25, 5, 18, 18));
    P(box(5, 25, 18, 18, 6), INK);
    var x = on ? 2 : 0;
    P(
      any(
        seg(27, 34, 40 + x, 34, 4.2),
        seg(34.5 + x, 27.8, 40.7 + x, 34, 4.2),
        seg(34.5 + x, 40.2, 40.7 + x, 34, 4.2),
      ),
      on ? BLUE : INK,
    );
  },
  // A price tag, with another behind it. Pointed at: it shows its price.
  price: function (P, on) {
    P(tag(8), P.purple(16, 5, 28, 38, 1, 0.7));
    P.over(tag(0), INK);
    P(disc(11, 12, 2.6), on ? BLUE : CUT);
    if (on) P(euro(19, 24), CUT);
  },
  // A price list: three lines, three prices.
  list: function (P, on) {
    [6, 20, 34].forEach(function (y, i) {
      P(box(4, y, [22, 17, 20][i], 8, 4), INK);
      P(box(30, y, 14, 8, 4), on && i === 1 ? BLUE : P.purple(30, 6, 14, 36, 1, 0.62));
    });
  },
  // A question. Pointed at: it is answered.
  question: function (P, on) {
    P(
      any(
        box(4, 5, 40, 32, 13),
        poly(
          [
            [12, 32],
            [23, 33],
            [12.4, 41],
          ],
          1.8,
        ),
      ),
      P.purple(4, 5, 40, 34),
    );
    if (on) P.over(tick(24, 21, 18, 5), BLUE);
    else {
      P(disc(24, 16, 4), CUT);
      P.over(any(arc(24, 16, 5.5, Math.PI, 4.15, 4.6), seg(24, 21.8, 24, 23, 4.6), disc(24, 30, 2.7)), INK);
    }
  },
  // Three stops on one path. Pointed at: the last one is reached.
  steps: function (P, on) {
    P(
      any(
        seg(10, 38, 29, 38, 4.4),
        arc(29, 30.5, 7.5, -Math.PI / 2, Math.PI, 4.4),
        seg(29, 23, 17, 23, 4.4),
        arc(17, 16.5, 6.5, Math.PI / 2, Math.PI, 4.4),
        seg(17, 10, 36, 10, 4.4),
      ),
      INK,
    );
    P.over(disc(10, 38, 6), INK);
    P.over(disc(24, 23, 5.5), INK);
    P.over(disc(35, 12, 9), on ? BLUE : P.purple(26, 3, 18, 18, 1, 0.6));
  },
  // A pin on the globe.
  place: function (P, on) {
    var y = on ? -2 : 0,
      g = disc(20, 28, 16.2);
    P(g, P.purple(6, 14, 28, 28, 1, 0.62));
    P(
      both(g, function (x, yy) {
        return Math.abs(Math.hypot((x - 20) / 8, (yy - 28) / 16.5) - 1) * 8 - 1.2;
      }),
      CUT,
    );
    P(box(4, 27, 32, 2, 0), CUT);
    P.over(drop(33, 16 + y, 10.5, 32 + y, 1.5), INK);
    P(disc(33, 16 + y, 4), on ? BLUE : CUT);
  },
  // Somebody friendly. Pointed at: a bigger smile.
  person: function (P, on) {
    P(both(box(5, 31, 38, 40, 16, 0.62), box(5, 10, 38, 34, 4)), P.purple(5, 31, 38, 13, 1, 0.6));
    P.over(disc(24, 17, 13), INK);
    P(box(18, 12, 3, 4, 1.5), CUT);
    P(box(27, 12, 3, 4, 1.5), CUT);
    if (on) P(both(disc(24, 18.5, 6.4), not(above(19))), BLUE);
    else P(arc(24, 17.5, 6, 0.35, Math.PI - 0.7, 2.8), CUT);
  },
  // Two people talking. Pointed at: an answer on its way.
  chat: function (P, on) {
    P(
      any(
        box(16, 4, 28, 24, 10),
        poly(
          [
            [32, 24],
            [42, 18],
            [41.8, 31],
          ],
          1.8,
        ),
      ),
      P.purple(16, 4, 28, 26, 1, 0.62),
    );
    P.over(
      any(
        box(4, 16, 31, 23, 10),
        poly(
          [
            [10, 32],
            [21, 36],
            [10.4, 42],
          ],
          1.8,
        ),
      ),
      INK,
    );
    [12, 19.5, 27].forEach(function (x) {
      P(disc(x, 27.5, 2.5), on ? BLUE : CUT);
    });
  },
};
// A drawing never changes, so each is made once per size and then only copied.
var kept = {};
export function drawIcon(name, c, on) {
  var W = c.canvas.width,
    H = c.canvas.height,
    key = [name, on, W, H].join(),
    m = c.getTransform(),
    k = kept[key];
  if (!k) {
    k = kept[key] = document.createElement('canvas');
    k.width = W;
    k.height = H;
    ICONS[name](pen(k.getContext('2d'), m), on);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(k, 0, 0);
}
