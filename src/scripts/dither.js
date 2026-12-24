/* The site's printer: drawings in dither and glyphs (David, 2026-12-21/22; it
   replaced the pixel art).

   A drawing is painted with ordinary canvas calls into a small hidden canvas,
   one pixel per printed dot. Its colour channels are not colours but how much
   of each of three inks to print (0..1):
     red = ink A (the light one), green = ink B (the mid one), blue = ink C
     (the dark one).
   Black prints nothing: the ground shows through, so painting black knocks
   out. Every dot is then compared with an 8x8 Bayer screen: that is the
   dither.

   The glyph half: the same picture read in cells of a few dots, each cell a
   character whose weight follows the ink in it. Glyphs are work in progress,
   dither is the finished thing: when one drawing changes into another, its
   cells break into characters, the characters rewrite themselves, and they
   settle as dots. Light tails (soft shadows) stay as sparse characters.

   Nothing runs off screen, in a hidden tab, with the Animation
   switch off (html.motion-off) or under reduced motion: then the finished
   drawing is simply there, still. */
var root = document.documentElement,
  mq = matchMedia('(prefers-reduced-motion: reduce)');
var B8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30,
  54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
].map(function (v) {
  return ((v + 0.5) / 64) * 255;
});
var CH = '.:=+<>/*10#',
  NC = CH.length;
var hash = function (x, y) {
  var h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
var clamp = function (v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
};
var probe = document.createElement('canvas').getContext('2d');
var rgb = function (s) {
  probe.fillStyle = '#fff';
  probe.fillStyle = s;
  s = probe.fillStyle;
  if (s[0] === '#') {
    var n = parseInt(s.slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255];
  }
  var m = s.match(/[\d.]+/g);
  return [+m[0], +m[1], +m[2]];
};
var all = [];

/* opts: vw, vh   the drawing's own coordinate box, fitted inside the canvas (cover: true fills it)
           draw(c, s)   paints frame s.i at time s.t (seconds since mounted); s.px, s.py = pointer, -1..1; s.age = seconds this frame has been up
           frames, hold, move   how many drawings, ms each is held, ms a change takes
           inks()   three CSS colours (read again when the theme changes)
           dot, gw, gh   CSS px of a dot; dots in a glyph cell
           tail   cells lighter than this (0..1) print as characters in "mix"
           spark   share of cells that briefly turn to characters while held
           rest   ms after a change when the drawing stops printing until the next change or a pointer move (for drawings whose gesture ends)
           margin   how near the screen it starts printing (an IntersectionObserver rootMargin; '480px' unless given)
           fps, auto, live, onframe(i)
     Returns { go(i), set(opts), redraw(), sync(), recolour(), destroy() }.
     Nothing prints while it is off screen. */
export function mount(cv, o) {
  o = Object.assign(
    {
      vw: 400,
      vh: 300,
      frames: 1,
      hold: 2800,
      move: 1100,
      dot: 2,
      gw: 5,
      gh: 7,
      tail: 0.13,
      spark: 0.004,
      fps: 30,
      auto: true,
      live: true,
      cover: false,
    },
    o,
  );
  var ctx = cv.getContext('2d'),
    src = document.createElement('canvas'),
    sc = src.getContext('2d', { willReadFrequently: true });
  var low = document.createElement('canvas'),
    lc = low.getContext('2d', { willReadFrequently: true }),
    out = document.createElement('canvas'),
    oc = out.getContext('2d');
  var W = 0,
    H = 0,
    ds = 2,
    gx = 0,
    gy = 0,
    img,
    px,
    ink32,
    atlas,
    cw,
    chh,
    inks,
    chr,
    hs,
    spk,
    flag;
  var i = 0,
    j = -1,
    p = 0,
    t0 = performance.now(),
    up = 0,
    last = 0,
    raf = 0,
    seen = false,
    stale = true,
    dead = false,
    tick = 0,
    ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  var api = {
    go: go,
    get i() {
      return j >= 0 ? j : i;
    },
    redraw: function () {
      if (!W || dead) return;
      if (seen) paint(performance.now());
      else stale = true;
    },
    set: function (k) {
      Object.assign(o, k);
      api.redraw();
      if (o.live) wake();
    },
    destroy: function () {
      if (dead) return;
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      if (o.pointer) {
        o.pointer.removeEventListener('pointermove', move);
        o.pointer.removeEventListener('pointerleave', leave);
      }
      all.splice(all.indexOf(api), 1);
    },
    cv: cv,
    sync: sync,
    recolour: recolour,
  };

  function makeAtlas() {
    cw = o.gw * ds;
    chh = o.gh * ds;
    atlas = document.createElement('canvas');
    atlas.width = cw * NC;
    atlas.height = chh * 3;
    var a = atlas.getContext('2d');
    a.textAlign = 'center';
    a.textBaseline = 'middle';
    a.font = '600 ' + (chh * 0.86).toFixed(1) + 'px ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace';
    for (var k = 0; k < 3; k++) {
      a.fillStyle = 'rgb(' + inks[k] + ')';
      for (var n = 0; n < NC; n++) a.fillText(CH[n], n * cw + cw / 2, k * chh + chh * 0.54);
    }
  }
  function mix3() {
    inks = o.inks().map(rgb);
    ink32 = inks.map(function (c) {
      return ((255 << 24) | (c[2] << 16) | (c[1] << 8) | c[0]) >>> 0;
    });
  }
  function recolour() {
    mix3();
    if (W) {
      makeAtlas();
      api.redraw();
    }
  }
  function size(w, h) {
    w = Math.round(w);
    h = Math.round(h);
    if (!w || !h || dead) return;
    var nd = Math.max(1, Math.round(o.dot * (window.devicePixelRatio || 1)));
    if (img && w === cv.width && h === cv.height && nd === ds) return; // the same size again: nothing to print
    ds = nd;
    cv.width = w;
    cv.height = h;
    W = Math.max(1, Math.ceil(cv.width / ds));
    H = Math.max(1, Math.ceil(cv.height / ds));
    src.width = out.width = W;
    src.height = out.height = H;
    img = oc.createImageData(W, H);
    px = new Uint32Array(img.data.buffer);
    gx = Math.ceil(W / o.gw);
    gy = Math.ceil(H / o.gh);
    low.width = gx;
    low.height = gy;
    chr = new Uint8Array(gx * gy);
    hs = new Float32Array(gx * gy);
    spk = new Float32Array(gx * gy);
    flag = new Uint8Array(gx * gy);
    for (var n = 0; n < chr.length; n++) {
      chr[n] = Math.random() * 256;
      hs[n] = hash(n % gx, (n / gx) | 0);
    }
    mix3();
    makeAtlas();
    api.redraw();
    wake();
  }
  function read(k, now, cells) {
    var s = o.cover ? Math.max(W / o.vw, H / o.vh) : Math.min(W / o.vw, H / o.vh);
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.globalAlpha = 1;
    sc.globalCompositeOperation = 'source-over';
    sc.fillStyle = '#000';
    sc.fillRect(0, 0, W, H);
    sc.setTransform(s, 0, 0, s, (W - o.vw * s) / 2, (H - o.vh * s) / 2);
    sc.save();
    o.draw(sc, {
      i: k,
      t: (now - t0) / 1000,
      age: up / 1000,
      px: ptr.x,
      py: ptr.y,
      moving: j >= 0,
      W: W / s,
      H: H / s,
    });
    sc.restore();
    sc.setTransform(1, 0, 0, 1, 0, 0);
    if (cells) {
      lc.imageSmoothingEnabled = true;
      lc.imageSmoothingQuality = 'high';
      lc.drawImage(src, 0, 0, gx * o.gw, gy * o.gh, 0, 0, gx, gy);
    }
    return {
      d: new Uint32Array(sc.getImageData(0, 0, W, H).data.buffer),
      g: cells ? lc.getImageData(0, 0, gx, gy).data : null,
    };
  }
  // One dot: the source word is ABGR, so red (ink A) is its low byte.
  function print(v, q) {
    if (v === 0xff000000) return 0;
    var m = (v >>> 16) & 255;
    if (q < m) return ink32[2];
    m += v & 255;
    if (q < m) return ink32[0];
    m += (v >>> 8) & 255;
    return q < m ? ink32[1] : 0;
  }
  function paint(now) {
    stale = false;
    var cells = j >= 0 || o.tail > 0 || o.spark > 0;
    var a = read(i, now, cells),
      b = j >= 0 ? read(j, now, cells) : null,
      x,
      y,
      n,
      q,
      c,
      r,
      G,
      w,
      m,
      k,
      A = a.d,
      B = b && b.d,
      use = [],
      row,
      v;
    if (!cells) {
      // Only dots: the finished drawing.
      for (y = 0, k = 0; y < H; y++) {
        row = (y & 7) << 3;
        for (x = 0; x < W; x++, k++) px[k] = print(A[k], B8[row | (x & 7)]);
      }
    } else {
      // Which cells are characters right now, and which picture each cell shows.
      for (y = 0, n = 0; y < gy; y++)
        for (x = 0; x < gx; x++, n++) {
          q = b ? clamp((p - 0.55 * (0.62 * hs[n] + 0.38 * ((x / gx) * 0.6 + (y / gy) * 0.4))) / 0.45) : 0;
          w = b && q >= 0.5 ? b : a;
          k = n * 4;
          m = (w.g[k] + w.g[k + 1] + w.g[k + 2]) / 255;
          flag[n] =
            (b && q >= 0.5 ? 2 : 0) |
            ((b && q > 0.12 && q < 0.88) || m < o.tail * (0.62 + 0.76 * hs[n]) || spk[n] > 0 ? 1 : 0);
          if (flag[n] & 1) {
            if (b && q > 0.12 && q < 0.88)
              m = Math.max(
                m,
                0.28 * Math.max((a.g[k] + a.g[k + 1] + a.g[k + 2]) / 255, (b.g[k] + b.g[k + 1] + b.g[k + 2]) / 255),
              );
            use.push(n, m);
          }
        }
      for (y = 0, k = 0; y < H; y++) {
        G = ((y / o.gh) | 0) * gx;
        row = (y & 7) << 3;
        for (x = 0; x < W; x++, k++) {
          c = flag[G + ((x / o.gw) | 0)];
          if (c & 1) {
            px[k] = 0;
            continue;
          }
          v = c & 2 ? B[k] : A[k];
          px[k] = print(v, B8[row | (x & 7)]);
        }
      }
    }
    if (ds === 1 && W === cv.width && H === cv.height) ctx.putImageData(img, 0, 0);
    else {
      oc.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(out, 0, 0, W * ds, H * ds);
    }
    for (q = 0; q < use.length; q += 2) {
      n = use[q];
      m = use[q + 1];
      if (m < 0.012) continue;
      r = chr[n] / 256;
      if (m < o.tail && r > 0.25 + (m / o.tail) * 0.6) continue;
      w = (flag[n] & 2 ? b : a).g;
      k = n * 4;
      c = w[k] + w[k + 1] + w[k + 2] || 1;
      G = hs[n] * c;
      c = G < w[k + 2] ? 2 : G < w[k + 2] + w[k] ? 0 : 1;
      k = Math.max(0, Math.min(NC - 1, Math.round(Math.pow(clamp(m), 0.8) * (NC - 1) + (r - 0.5) * 5)));
      ctx.globalAlpha = m < o.tail ? 0.35 + (0.5 * m) / o.tail : 1;
      ctx.drawImage(atlas, k * cw, c * chh, cw, chh, (n % gx) * cw, ((n / gx) | 0) * chh, cw, chh);
    }
    ctx.globalAlpha = 1;
  }
  function go(k) {
    if (k === (j >= 0 ? j : i)) return;
    if (j >= 0) {
      i = j;
    }
    j = k;
    p = 0;
    if (o.onframe) o.onframe(k);
    if (!running()) {
      i = k;
      j = -1;
      up = 60000;
      api.redraw();
    } else if (!raf) {
      last = 0;
      raf = requestAnimationFrame(step);
    }
  }
  function wake() {
    if (!raf && running()) {
      last = 0;
      raf = requestAnimationFrame(step);
    }
  }
  function running() {
    return !dead && W && seen && !document.hidden && !mq.matches && !root.classList.contains('motion-off');
  }
  function step(now) {
    raf = 0;
    if (!running() || (!o.live && !o.spark && j < 0 && (o.frames < 2 || !o.auto))) return;
    raf = requestAnimationFrame(step);
    if (last && now - last < 1000 / o.fps - 4) return;
    var dt = last ? Math.min(now - last, 120) : 33,
      n;
    last = now;
    tick += dt;
    up += dt;
    ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt / 260));
    ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt / 260));
    if (tick >= 90) {
      tick = 0;
      for (n = Math.max(1, (chr.length * 0.05) | 0); n > 0; n--)
        chr[(Math.random() * chr.length) | 0] = Math.random() * 256;
      for (n = chr.length * o.spark * 0.25; n > 0; n--)
        if (Math.random() < n) spk[(Math.random() * spk.length) | 0] = 250 + Math.random() * 700;
    }
    for (n = 0; n < spk.length; n++) if (spk[n] > 0) spk[n] -= dt;
    var moving = j >= 0; // the frame that ends a change is printed too: it is the finished drawing
    if (moving) {
      p += dt / o.move;
      if (p >= 1) {
        i = j;
        j = -1;
        up = 0;
      }
    } else if (o.auto && o.frames > 1 && up > (typeof o.hold === 'function' ? o.hold(i) : o.hold))
      go((i + 1) % o.frames);
    if (
      (o.live && !(o.rest && j < 0 && up > o.rest && Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) < 0.004)) ||
      moving ||
      j >= 0 ||
      o.spark
    )
      paint(now);
  }
  function sync() {
    if (running()) {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(step);
      }
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
      var fresh = j < 0 && up >= 60000;
      if (j >= 0) {
        i = j;
        j = -1;
      }
      up = 60000;
      if (spk) spk.fill(0);
      if (stale || !fresh) api.redraw();
    }
  }

  var fit = function () {
    var d = window.devicePixelRatio || 1;
    size(cv.clientWidth * d, cv.clientHeight * d);
  };
  var ro = new ResizeObserver(function (es) {
    var e = es[es.length - 1],
      b = e.devicePixelContentBoxSize && e.devicePixelContentBoxSize[0],
      d = window.devicePixelRatio || 1;
    if (b && Math.abs(b.inlineSize - e.contentRect.width * d) < 2) size(b.inlineSize, b.blockSize);
    else fit(); // device emulation reports CSS pixels here
  });
  try {
    ro.observe(cv, { box: 'device-pixel-content-box' });
  } catch (e) {
    ro.observe(cv);
  }
  // Nothing is printed until it is near the screen.
  var io = new IntersectionObserver(
    function (es) {
      seen = es[es.length - 1].isIntersecting;
      if (seen && stale) api.redraw();
      sync();
    },
    { rootMargin: o.margin || '480px' },
  );
  io.observe(cv);
  var move = function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = o.pointer.getBoundingClientRect();
      ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    },
    leave = function () {
      ptr.tx = ptr.ty = 0;
    };
  if (o.pointer) {
    o.pointer.addEventListener('pointermove', move);
    o.pointer.addEventListener('pointerleave', leave);
  }
  if (mq.matches || root.classList.contains('motion-off')) up = 60000;
  all.push(api);
  fit();
  return api;
}
var each = function (f) {
  return function () {
    all.forEach(function (a) {
      a[f]();
    });
  };
};
document.addEventListener('visibilitychange', each('sync'));
addEventListener('motionchange', each('sync'));
addEventListener('themechange', each('recolour'));
if (mq.addEventListener) mq.addEventListener('change', each('sync'));
