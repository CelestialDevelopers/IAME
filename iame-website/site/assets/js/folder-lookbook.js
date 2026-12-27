/* Photo folder (Student Life, 05 Study trips & tours, International: the Dubai photos).
   A dependency-free port of 21st.dev's Frosted Folder Lookbook (React) to this static site.

   A translucent plastic document folder on the table. It turns toward the pointer, a sheen crosses the plastic and
   the clips catch the light. Hovering lifts the prints inside. Opening it pulls the binder clip off, swings the cover
   round its spine until it lands, and slides the prints out over the table; closing puts it all back.

   The markup comes from src/pages/life.mjs (tripFolder). This file sizes it to its box and runs the motion: springs
   advanced by step(), turned into positions by pose(), written to the DOM by paint(). One change from the original:
   in a box too narrow for its wide layout (prints in a row, clip set aside to the right), the original lets the
   opened cover hang off the left edge, as on a phone. Here, if the box is at least 520px wide, the folder is made just
   small enough for the open spread to fit, so it stays whole in its column; on phones the cover still hangs off. */
(function () {
  'use strict';

  // #region geometry (as in the original: pure layout and motion maths, no DOM)
  var ASPECT = 0.75, SPINE = 0.07, HINT_H = 26, PRINT_RATIO = 1.36;
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  /* The prints in the folder: sideways offset (of the folder width) and angle of each in the stack. */
  var STACK = [{ dx: -0.02, r: -2.2 }, { dx: 0.025, r: 1.4 }, { dx: -0.01, r: -0.8 }, { dx: 0.015, r: 0.6 }];
  var SPREAD_R = [-3, 1.6, -1.4, 2.8];

  function layoutFor(W, H, n) {
    var compact = W < 700;
    var g = compact ? 16 : W < 1100 ? 40 : 56;
    var vp = compact ? 18 : 28;
    // the folder sits midway between the top of the stage and the hint under it
    var cy = (H - vp - HINT_H) / 2;
    var areaH = cy * 2 - vp * 2;
    var fh = Math.max(120, Math.round(compact ? Math.min(areaH / 1.14, (W - g * 2) / 1.1 / ASPECT) : Math.min(areaH / 1.3, H * 0.66, (W / 2 - g) / 1.23 / ASPECT)));
    // Added here: does the open spread (the cover swung out to the left of the spine) fit? If not, shrink the folder
    // to fit in a column of 520px or more; below that, let the cover hang off the left edge as the original does.
    var hang = false;
    if (compact) {
      var fitW = (W - g * 2) / 1.94;
      if (fh * ASPECT > fitW) {
        if (W >= 520) fh = Math.max(120, Math.round(fitW / ASPECT));
        else hang = true;
      }
    }
    var fw = Math.round(fh * ASPECT);
    var closed = { x: W / 2 - fw / 2, y: cy - fh / 2 };
    // prints keep one size, in the folder and on the table
    var cols = compact ? 2 : Math.max(1, n);
    var rows = Math.ceil(Math.max(1, n) / cols);
    var gap = Math.max(12, Math.round(fw * 0.06));
    // a turned print is wider than its box: keep the turned corners inside the gutter too
    var turn = Math.sin(((compact ? 1.5 : 3) * Math.PI) / 180) * (PRINT_RATIO / 2);
    var pw = Math.floor(Math.min((W - g * 2 - gap * (cols - 1)) / (cols + turn * 2), fw * 0.66, compact ? (fh * 1.1 - gap * (rows - 1)) / rows / PRINT_RATIO : fw));
    var ph = Math.round(pw * PRINT_RATIO);
    var cards = [];
    for (var i = 0; i < n; i++) {
      var c = i % cols, r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
      cards.push({
        x: W / 2 + (c - (inRow - 1) / 2) * (pw + gap),
        y: cy + (r - (rows - 1) / 2) * (ph + gap),
        r: compact ? SPREAD_R[i % 4] * 0.5 : SPREAD_R[i % 4],
      });
    }
    // binder clip: where its jaw sits on the folder edge, and where it comes to rest on the table once pulled off
    var bcW = fw * (compact ? 0.24 : 0.27);
    var jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 };
    var hintTop = H - vp - HINT_H;
    var rest = compact
      ? { x: W / 2 + fw * 0.3, y: closed.y + fh + (hintTop - closed.y - fh) * 0.52, r: -16 }
      : { x: jaw.x + fw * 0.43 + bcW * 0.92, y: closed.y + fh * 0.97, r: 18 };
    // Added here: with the whole spread in view, set the clip down just clear of the prints' right edge (its wire
    // reaches 0.8 of its width left of the jaw), not on top of the last print.
    if (compact && !hang) rest.x = Math.max(rest.x, W / 2 + (cols / 2) * pw + ((cols - 1) / 2) * gap + bcW * 0.8 + 6);
    var via = compact ? { x: jaw.x + bcW * 0.55, y: jaw.y + (rest.y - jaw.y) * 0.35 } : { x: jaw.x + (rest.x - jaw.x) * 0.85, y: jaw.y };
    return { W: W, H: H, compact: compact, hang: hang, g: g, vp: vp, cy: cy, fw: fw, fh: fh, closed: closed, pw: pw, ph: ph, gap: gap, cards: cards, n: n, bcW: bcW, jaw: jaw, rest: rest, via: via };
  }

  function restState(n, open) {
    var v = open ? 1 : 0, prints = [], vp = [];
    for (var i = 0; i < n; i++) { prints.push(v); vp.push(0); }
    return { cover: v, vc: 0, clip: v, vk: 0, prints: prints, vp: vp };
  }

  /* Advance the springs by ms. Order comes from conditions, not from a clock:
     opening: the clip comes off, then the cover swings and lands, then prints leave from the top of the stack;
     closing: prints go home from the bottom of the stack, then the cover swings shut, then the clip goes back on.
     Returns true once everything is at rest. */
  function step(S, open, ms) {
    var n = S.prints.length, i;
    var left = Math.min(ms, 100) / 1000;
    while (left > 1e-6) {
      var dt = Math.min(left, 0.008);
      left -= dt;
      // clip: critically damped slide
      var clipTo = open || S.cover > 0.02 ? 1 : 0;
      S.vk += ((clipTo - S.clip) * 110 - S.vk * 19) * dt;
      S.clip += S.vk * dt;
      // cover: swings on the spine toward a point just past the table, so it lands with speed and bounces once or twice
      var home = true;
      for (i = 0; i < n; i++) if (S.prints[i] > 0.06) home = false;
      var coverTo = open ? (S.clip > 0.4 || S.cover > 0.001 ? 1.07 : -0.07) : home ? -0.07 : 1.07;
      S.vc += ((coverTo - S.cover) * 22 - S.vc * 5.4) * dt;
      S.cover += S.vc * dt;
      if (S.cover > 1) {
        S.cover = 1;
        S.vc = S.vc > 0.3 ? -S.vc * 0.3 : 0;
      } else if (S.cover < 0) {
        S.cover = 0;
        S.vc = S.vc < -0.3 ? -S.vc * 0.24 : 0;
      }
      // prints: each waits for its neighbour to get going, then slides out on a slightly springy pull
      for (i = 0; i < n; i++) {
        var p = S.prints[i];
        var to = open
          ? (S.cover > 0.56 && (i === n - 1 || S.prints[i + 1] > 0.2)) || p > 0.02 ? 1 : 0
          : i === 0 || S.prints[i - 1] < 0.8 || p < 0.98 ? 0 : 1;
        S.vp[i] += ((to - p) * 90 - S.vp[i] * 15.5) * dt;
        S.prints[i] = p + S.vp[i] * dt;
      }
    }
    var goal = open ? 1 : 0;
    var still = Math.abs(S.clip - goal) < 0.002 && Math.abs(S.vk) < 0.02 && S.cover === goal && S.vc === 0;
    for (i = 0; i < n; i++) if (Math.abs(S.prints[i] - goal) > 0.002 || Math.abs(S.vp[i]) > 0.02) still = false;
    if (still) {
      S.clip = goal;
      S.vk = 0;
      for (i = 0; i < n; i++) { S.prints[i] = goal; S.vp[i] = 0; }
    }
    return still;
  }

  /* lift: 0..1, how far a hover has raised the prints inside the closed folder. */
  function pose(L, S, lift) {
    var angle = clamp01(S.cover) * 180;
    var cos = Math.cos((angle * Math.PI) / 180);
    // the camera keeps the whole folder centred as the cover unfolds to the left; where it hangs off (phones) the back cover stays put
    var leftEdge = L.hang ? 0 : Math.min(0, SPINE * L.fw + (1 - SPINE) * L.fw * cos);
    var bx = L.W / 2 - (leftEdge + L.fw) / 2;
    var by = L.closed.y;
    var prints = [];
    for (var i = 0; i < L.n; i++) {
      var k = STACK[i % 4], p = S.prints[i], pc = clamp01(p);
      var hx = bx + L.fw * (0.535 + k.dx);
      var hy = by + L.fh * (0.04 + i * 0.012) + L.ph / 2 - lift * (1 - clamp01(S.cover * 6)) * (0.06 + 0.012 * i) * L.fh;
      var c = L.cards[i];
      // a sliding print swings a little against its direction of travel and straightens as it stops
      var swing = Math.max(-5, Math.min(5, S.vp[i] * 1.5)) * (c.x < hx ? 1 : -1);
      prints.push({ x: hx + (c.x - hx) * p, y: hy + (c.y - hy) * p, r: k.r + (c.r - k.r) * p + swing * Math.sin(pc * Math.PI), p: p });
    }
    // clip: along a curve from the jaw position to its resting place, turning as it goes
    var u = Math.max(0, Math.min(1.02, S.clip));
    var jx = (1 - u) * (1 - u) * L.jaw.x + 2 * (1 - u) * u * L.via.x + u * u * L.rest.x;
    var jy = (1 - u) * (1 - u) * L.jaw.y + 2 * (1 - u) * u * L.via.y + u * u * L.rest.y;
    return {
      bx: bx, by: by, angle: angle,
      // the cover is edge-on at 90deg: its printed face and the print order change there, where neither shows
      front: angle < 90,
      // glare as the plastic swings through the light
      flash: Math.sin((angle * Math.PI) / 180) * 0.2,
      clip: { x: jx, y: jy, r: L.rest.r * u },
      prints: prints,
    };
  }
  // #endregion

  var reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initFolder(root) {
    var q = function (sel) { return root.querySelector(sel); };
    var shell = q('.ffl-shell'), cover = q('.ffl-cover'), face = q('.ffl-face'), tab = q('.ffl-tab');
    var pclip = q('.ffl-pclip'), bclip = q('.ffl-bclip'), hint = q('.ffl-hint'), hintLabel = q('.ffl-hint span');
    var grad = q('[data-ffl-grad]'), light = q('[data-ffl-light]'), gloss = q('[data-ffl-gloss]');
    var sheets = Array.prototype.slice.call(root.querySelectorAll('.ffl-sheet'));
    if (!shell || !cover || !hint) return;
    var n = sheets.length;
    var openLabel = hint.getAttribute('data-open-label'), closeLabel = hint.getAttribute('data-close-label');
    var m = { L: null, S: restState(n, false), open: false, raf: 0, last: 0, mx: 0, my: 0, tx: 0, ty: 0, vx: 0, vy: 0, hover: 0, lift: 0, vl: 0 };

    function paint() {
      var lay = m.L;
      if (!lay) return;
      var P = pose(lay, m.S, m.lift);
      var amp = 10 - 7.5 * (P.angle / 180);
      shell.style.transformOrigin = (lay.W / 2 - P.bx).toFixed(1) + 'px ' + (lay.cy - P.by).toFixed(1) + 'px';
      shell.style.transform = 'translate3d(' + P.bx.toFixed(2) + 'px,' + P.by.toFixed(2) + 'px,0) rotateX(' + (-m.ty * amp).toFixed(3) + 'deg) rotateY(' + (m.tx * amp).toFixed(3) + 'deg)';
      shell.style.setProperty('--ffl-lx', (50 + m.tx * 40).toFixed(1) + '%');
      shell.style.setProperty('--ffl-ly', (38 + m.ty * 34).toFixed(1) + '%');
      shell.style.setProperty('--ffl-fl', P.flash.toFixed(3));
      cover.style.transform = 'rotateY(' + (-P.angle).toFixed(2) + 'deg)';
      if (face) face.style.opacity = P.front ? '1' : '0';
      for (var i = 0; i < P.prints.length; i++) {
        var el = sheets[i];
        if (!el) continue;
        var pr = P.prints[i];
        // inside the folder the prints sit deeper than the cover, so they slide a little against it as it tilts
        var deep = (1 - Math.max(0, Math.min(1, pr.p))) * lay.fw * 0.007 * (1 + i * 0.2);
        el.style.transform = 'translate3d(' + (pr.x - lay.pw / 2 - P.bx - m.tx * deep).toFixed(2) + 'px,' + (pr.y - lay.ph / 2 - P.by - m.ty * deep).toFixed(2) + 'px,0) rotate(' + pr.r.toFixed(3) + 'deg)';
        el.style.zIndex = P.front ? '2' : '6';
      }
      // the clip lies on the table, not on the folder: take the folder's own travel back out
      if (bclip) bclip.style.transform = 'translate3d(' + (P.clip.x - lay.jaw.x - (P.bx - lay.closed.x)).toFixed(2) + 'px,' + (P.clip.y - lay.jaw.y).toFixed(2) + 'px,0) rotate(' + P.clip.r.toFixed(2) + 'deg)';
      // the metal follows the light
      if (grad) grad.setAttribute('gradientTransform', 'rotate(' + (18 + m.tx * 50 + m.ty * 24).toFixed(1) + ' .5 .5)');
      if (light) light.setAttribute('azimuth', (235 + m.tx * 70).toFixed(1));
      if (gloss) gloss.setAttribute('x', (86 + m.tx * 9).toFixed(1));
    }

    function kick() {
      if (m.raf) return;
      m.last = 0;
      var tick = function () {
        var now = performance.now();
        var dt = m.last ? Math.min(100, now - m.last) : 16;
        m.last = now;
        var still = true;
        if (reducedMq.matches) {
          m.S = restState(n, m.open);
          m.tx = m.ty = m.vx = m.vy = m.lift = m.vl = 0;
        } else {
          still = step(m.S, m.open, dt);
          // tilt and lift ride on springs too, so the folder has some weight when the pointer moves
          var left = dt / 1000;
          while (left > 1e-6) {
            var h = Math.min(left, 0.008);
            left -= h;
            m.vx += ((m.mx - m.tx) * 70 - m.vx * 11.5) * h;
            m.tx += m.vx * h;
            m.vy += ((m.my - m.ty) * 70 - m.vy * 11.5) * h;
            m.ty += m.vy * h;
            m.vl += ((m.hover - m.lift) * 150 - m.vl * 14) * h;
            m.lift += m.vl * h;
          }
          if (Math.abs(m.mx - m.tx) > 0.002 || Math.abs(m.my - m.ty) > 0.002 || Math.abs(m.vx) > 0.01 || Math.abs(m.vy) > 0.01) still = false;
          if (Math.abs(m.hover - m.lift) > 0.003 || Math.abs(m.vl) > 0.01) still = false;
        }
        paint();
        m.raf = still ? 0 : requestAnimationFrame(tick);
      };
      m.raf = requestAnimationFrame(tick);
    }

    // Size everything to the box: the folder, the prints, the type, the two clips and the hint.
    function applyLayout(lay) {
      m.L = lay;
      shell.style.width = lay.fw + 'px';
      shell.style.height = lay.fh + 'px';
      sheets.forEach(function (el) { el.style.width = lay.pw + 'px'; el.style.height = lay.ph + 'px'; });
      root.style.setProperty('--ffl-t', Math.max(11, Math.min(19, lay.fw * 0.031)).toFixed(2) + 'px');
      root.style.setProperty('--ffl-s', Math.max(7, Math.min(10.5, lay.fw * 0.0165)).toFixed(2) + 'px');
      root.style.setProperty('--ffl-c', Math.max(9.5, Math.min(13, lay.pw * 0.056)).toFixed(2) + 'px');
      root.style.setProperty('--ffl-m', Math.max(6, Math.round(lay.pw * 0.05)) + 'px');
      if (pclip) {
        var pcH = lay.fh * 0.17;
        pclip.setAttribute('width', (pcH * (24 / 94)).toFixed(2));
        pclip.setAttribute('height', pcH.toFixed(2));
        pclip.style.top = (-pcH * 0.13).toFixed(2) + 'px';
      }
      if (bclip) {
        bclip.setAttribute('width', lay.bcW.toFixed(2));
        bclip.setAttribute('height', (lay.bcW * (64 / 120)).toFixed(2));
        bclip.style.marginLeft = (lay.fw - lay.bcW * (104 / 120)).toFixed(2) + 'px';
        bclip.style.marginTop = (lay.fh * 0.415 - lay.bcW * (32 / 120)).toFixed(2) + 'px';
      }
      if (tab) tab.style.display = lay.hang ? 'none' : '';
      hint.style.bottom = lay.vp + 'px';
      hint.style.height = HINT_H + 'px';
      root.classList.add('is-live');
      paint();
    }

    function toggle(next) {
      var to = next === undefined ? !m.open : next;
      if (to === m.open) return;
      m.open = to;
      if (to) m.hover = 0;
      root.classList.toggle('ffl-open', to);
      hint.setAttribute('aria-expanded', String(to));
      if (hintLabel) hintLabel.textContent = to ? closeLabel : openLabel;
      sheets.forEach(function (el) { el.setAttribute('aria-hidden', String(!to)); });
      kick();
    }

    // ---- interaction -------------------------------------------------------------------
    root.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reducedMq.matches) return;
      var r = root.getBoundingClientRect();
      m.mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      m.my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    });
    root.addEventListener('pointerleave', function () { m.mx = m.my = 0; m.hover = 0; kick(); });
    shell.addEventListener('click', function () { toggle(); });
    shell.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse' || reducedMq.matches) return; m.hover = m.open ? 0 : 1; kick(); });
    shell.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse' || reducedMq.matches) return; m.hover = 0; kick(); });
    // a click on a print laid out on the table leaves the folder open
    sheets.forEach(function (el) { el.addEventListener('click', function (e) { if (m.open) e.stopPropagation(); }); });
    hint.addEventListener('click', function () { toggle(); });
    // Escape closes it wherever the focus is
    document.addEventListener('keydown', function (e) { if (m.open && e.key === 'Escape') toggle(false); });
    if (reducedMq.addEventListener) reducedMq.addEventListener('change', kick);

    // ---- start -------------------------------------------------------------------------
    // Shut, the prints are out of sight (without the script they show as a plain grid, so the markup leaves them be).
    sheets.forEach(function (el) { el.setAttribute('aria-hidden', 'true'); });
    function measure() {
      var r = root.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      applyLayout(layoutFor(r.width, r.height, n));
    }
    measure();
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(root);
    else window.addEventListener('resize', measure);
  }

  function init() { Array.prototype.forEach.call(document.querySelectorAll('[data-ffl]'), initFolder); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
