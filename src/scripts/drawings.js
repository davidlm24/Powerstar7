/* The brush every drawing uses, and the closing banner's three drawings.
   Everything is painted in ink amounts for the printer (dither.js): red =
   light ink, green = mid, blue = dark, black = the ground. One set of rules
   for all of them: few big shapes, round corners, one light from the top
   left, no text. */
var n = function (v) {
  return Math.round(Math.max(0, Math.min(1, v)) * 255);
};
export var ink = function (a, b, k, o) {
  return 'rgba(' + n(a) + ',' + n(b) + ',' + n(k) + ',' + (o === undefined ? 1 : o) + ')';
};
export var CUT = ink(0, 0, 0);
export var rr = function (c, x, y, w, h, r, f) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = f;
  c.fill();
};
export var lin = function (c, x0, y0, x1, y1, stops) {
  var g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(function (s, i) {
    g.addColorStop(stops.length > 1 ? i / (stops.length - 1) : 0, s);
  });
  return g;
};
export var rad = function (c, x, y, r, stops) {
  var g = c.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(function (s, i) {
    g.addColorStop(i / (stops.length - 1), s);
  });
  return g;
};
export var dot = function (c, x, y, r, f) {
  c.beginPath();
  c.arc(x, y, r, 0, 6.2832);
  c.fillStyle = f;
  c.fill();
};
export var line = function (c, pts, w, f) {
  c.beginPath();
  pts.forEach(function (p, i) {
    i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
  });
  c.lineWidth = w;
  c.lineCap = c.lineJoin = 'round';
  c.strokeStyle = f;
  c.stroke();
};
// Light paper, a little shaded towards its lower right corner (PAPER); a soft shadow on the ground: dark ink that thins out into characters.
export var shade = function (c, x, y, rx, ry, k) {
  c.save();
  c.translate(x, y);
  c.scale(1, ry / rx);
  dot(c, 0, 0, rx, rad(c, 0, 0, rx, [ink(0, 0, k), ink(0, 0, k * 0.55), ink(0, 0, 0)]));
  c.restore();
};
var PAPER = function (c, x, y, w, h) {
  return lin(c, x, y, x + w * 0.7, y + h, [ink(1, 0, 0), ink(1, 0, 0), ink(1, 0, 0), ink(0.78, 0.22, 0)]);
};

// A web page's picture: sky, sun, two hills.
var view = function (c, x, y, w, h, r) {
  c.save();
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.clip();
  c.fillStyle = lin(c, x, y, x, y + h, [ink(0, 0.35, 0), ink(0, 0.95, 0)]);
  c.fillRect(x, y, w, h);
  dot(c, x + w * 0.28, y + h * 0.34, Math.min(w, h) * 0.16, ink(1, 0, 0));
  c.beginPath();
  c.moveTo(x - 2, y + h);
  c.quadraticCurveTo(x + w * 0.32, y + h * 0.36, x + w * 0.74, y + h + 2);
  c.fillStyle = ink(0, 0, 0.62);
  c.fill();
  c.beginPath();
  c.moveTo(x + w * 0.3, y + h + 2);
  c.quadraticCurveTo(x + w * 0.78, y + h * 0.26, x + w * 1.2, y + h + 2);
  c.fillStyle = ink(0, 0, 1);
  c.fill();
  c.restore();
};
// A window: white, very round, three dots and an address bar.
var win = function (c, x, y, w, h, o) {
  o = o || {};
  var r = o.r || 26,
    bar = o.bar || 38;
  if (o.shadow !== 0) shade(c, x + w / 2, y + h + 6, w * 0.56, 20, 0.7);
  rr(c, x, y, w, h, r, PAPER(c, x, y, w, h));
  c.save();
  c.beginPath();
  c.rect(x - 1, y - 1, w + 2, bar + 1);
  c.clip();
  rr(c, x, y, w, h, r, ink(0.5, 0.5, 0));
  c.restore(); // the same window as the hero's
  for (var i = 0; i < 3; i++) dot(c, x + 27 + i * 18, y + bar / 2, 6, i ? CUT : ink(0, 0, 1));
  rr(c, x + w * 0.31, y + bar / 2 - 8, w * 0.42, 16, 8, ink(1, 0, 0));
  return { x: x + 22, y: y + bar + 16, w: w - 44, h: h - bar - 34 };
};
var phone = function (c, x, y, w, h, o) {
  o = o || {};
  var r = o.r || w * 0.2;
  if (o.shadow !== 0) shade(c, x + w / 2, y + h + 5, w * 0.72, 15, 0.75);
  rr(c, x, y, w, h, r, lin(c, x, y, x + w, y + h, [ink(0, 0.12, 0.88), ink(0, 0, 1)]));
  rr(c, x + 7, y + 7, w - 14, h - 14, r - 6, PAPER(c, x, y, w, h));
  rr(c, x + w / 2 - w * 0.13, y + 14, w * 0.26, 8, 4, ink(0, 0, 1));
  return { x: x + 17, y: y + 32, w: w - 34, h: h - 50 };
};
export var check = function (c, x, y, s, p, f) {
  // p = how much of the stroke is drawn
  var a = [x - s * 0.5, y + s * 0.02],
    b = [x - s * 0.13, y + s * 0.38],
    d = [x + s * 0.52, y - s * 0.36];
  var l1 = Math.hypot(b[0] - a[0], b[1] - a[1]),
    l2 = Math.hypot(d[0] - b[0], d[1] - b[1]),
    l = (l1 + l2) * p,
    q;
  if (p <= 0) return;
  if (l <= l1) {
    q = l / l1;
    line(c, [a, [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]], s * 0.2, f);
  } else {
    q = (l - l1) / l2;
    line(c, [a, b, [b[0] + (d[0] - b[0]) * q, b[1] + (d[1] - b[1]) * q]], s * 0.2, f);
  }
};

/* The closing banner's three: a site, the same site on a phone, done. */
export var banner = [
  function (c) {
    var b = win(c, 30, 24, 340, 238);
    rr(c, b.x, b.y + 4, b.w * 0.44, 20, 10, ink(0, 0, 1));
    rr(c, b.x, b.y + 32, b.w * 0.32, 20, 10, ink(0, 0, 1));
    rr(c, b.x, b.y + 70, b.w * 0.42, 9, 5, ink(0, 1, 0));
    rr(c, b.x, b.y + 87, b.w * 0.36, 9, 5, ink(0, 1, 0));
    rr(c, b.x, b.y + 118, b.w * 0.3, 32, 16, CUT);
    view(c, b.x + b.w * 0.52, b.y + 2, b.w * 0.48, 150, 20);
  },
  function (c) {
    var b = phone(c, 128, 8, 144, 266);
    rr(c, b.x, b.y + 4, b.w * 0.86, 15, 8, ink(0, 0, 1));
    rr(c, b.x, b.y + 25, b.w * 0.6, 15, 8, ink(0, 0, 1));
    view(c, b.x, b.y + 52, b.w, 92, 14);
    rr(c, b.x, b.y + 156, b.w * 0.9, 7, 4, ink(0, 1, 0));
    rr(c, b.x, b.y + 169, b.w * 0.7, 7, 4, ink(0, 1, 0));
    rr(c, b.x, b.y + 188, b.w, 24, 12, CUT);
  },
  function (c, s) {
    shade(c, 200, 262, 118, 20, 0.7);
    rr(c, 92, 24, 216, 216, 66, PAPER(c, 92, 24, 216, 216));
    check(c, 200, 134, 124, s.moving ? 1 : Math.min(1, 0.15 + s.age / 0.45), CUT);
  },
];
