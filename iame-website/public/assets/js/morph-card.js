/* Programme morph cards ("Our Programmes" on the home page).
   A dependency-free port of 21st.dev's Reading Morph Card (React) to this static site.

   At rest a card is a dark, full-bleed photo: icon and Explore pill on top, title, then four stats along the bottom.
   Hover it (or tab to it, or tap it) and it turns light: the photo insets into a rounded frame that becomes a carousel,
   the title moves under it and grows, the pill drops to the bottom right as a solid button, three stats sit beside it,
   and the course details and carousel controls (only when it has more than one photo) settle in last.

   How the morph works: both faces are laid out for real, in flow, as hidden "ghost" layouts inside the card (the markup
   comes from src/pages/home.mjs). Their boxes are measured, and every live layer is driven between its two boxes from
   one critically damped spring. Nothing is scaled with a transform: the frame changes width and height and the title
   changes font size, so pixels and glyphs stay sharp. Each piece of text has two inks with identical geometry, light
   and dark, clipped at the frame's bottom edge, so text over the photo is light and text on the card is dark.
   Mouse-out reverses from wherever the spring is. With prefers-reduced-motion the card switches faces instantly. */
(function () {
  'use strict';

  var R_OUT = 22, INSET = 7, R_IN = R_OUT - INSET, OMEGA = 6;

  // ---- motion helpers (as in the original) --------------------------------------
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  /** Progress of x through [a, b], eased in and out. */
  function seg(x, a, b) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  /** One exact step of a critically damped spring: no overshoot, reversible mid-flight. */
  function springStep(x, v, target, omega, dt) {
    var d = x - target, c = v + omega * d, e = Math.exp(-omega * dt);
    return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
  }
  /** Offset, in slide widths, of slide j from carousel position s on a ring of n slides. */
  function ringOffset(j, s, n) { var k = j + n * Math.round((s - j) / n); return k - s; }
  /** Leading curve: reaches its end before p does. */
  function lead(p, k) { return 1 - Math.pow(1 - clamp01(p), k); }
  /** Clip insets for a box (top y, height h) split at the frame edge fb: [light ink bottom inset, dark ink top inset]. */
  function inkCut(y, h, fb) { var cut = Math.min(Math.max(fb - y, 0), h); return [h - cut, cut]; }

  var reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initCard(card) {
    var one = function (sel, root) { return (root || card).querySelector(sel); };
    var all = function (sel, root) { return Array.prototype.slice.call((root || card).querySelectorAll(sel)); };
    var A = one('.rmc-ghost-a'), B = one('.rmc-ghost-b');
    if (!A || !B) return;
    var L = {
      frame: one('.rmc-frame'), scrim: one('.rmc-scrim'), ctl: one('.rmc-ctl'), icon: one('.rmc-live.rmc-icon'),
      title: one('[data-rmc-title]'), author: one('[data-rmc-author]'), syn: one('.rmc-live.rmc-syn'),
      btn: one('.rmc-btn'), btnShadow: one('.rmc-btnshadow'), glass: one('.rmc-glass'), solid: one('.rmc-solid'),
      labelL: one('.rmc-bl-l'), labelD: one('.rmc-bl-d'),
      slides: all('.rmc-slide'), stats: all('[data-rmc-stat]'), dividers: all('.rmc-live.rmc-div'), dots: all('.rmc-dot'),
    };
    var restOnly = L.stats.map(function (el) { return el.hasAttribute('data-rest-only'); });
    var n = Math.max(L.slides.length, 1);
    var geo = null, fontSizes = [26, 28];
    var st = { m: 0, mv: 0, s: 0, sv: 0, raf: 0, last: 0 };
    var tg = { m: 0, s: 0 };
    var hovered = false, focusOpen = false, tapped = false, index = 0, slidesLoaded = false;
    // data-rmc-open="true|false" forces a face (like the original's `open` prop); leave it off for hover/focus/tap.
    var forced = card.getAttribute('data-rmc-open');

    function isOpen() { return forced ? forced === 'true' : hovered || focusOpen || tapped; }

    // ---- draw one frame from the current spring values ------------------------------
    function at(p, k) {
      return { x: lerp(p[0].x, p[1].x, k), y: lerp(p[0].y, p[1].y, k), w: lerp(p[0].w, p[1].w, k), h: lerp(p[0].h, p[1].h, k) };
    }
    function place(el, b) { el.style.transform = 'translate3d(' + b.x + 'px,' + b.y + 'px,0)'; }
    function ink(el, b, fb) {
      var c = inkCut(b.y, b.h, fb), l = el.children[0], d = el.children[1];
      if (l) l.style.clipPath = 'inset(0 -40px ' + c[0] + 'px -40px)';
      if (d) d.style.clipPath = 'inset(' + c[1] + 'px -40px 0 -40px)';
    }

    function draw() {
      var g = geo;
      if (!g) return;
      // The spring is shaped through a smoothstep, so both ends land without a long tail. The frame leads a little,
      // text more and the button most, so everything clears the frame's edge before the details and controls arrive.
      var m = seg(st.m, 0, 1), mf = lead(m, 1.5), mt = lead(m, 2.4), mb = lead(m, 3);

      var f = at(g.frame, mf), fb = f.y + f.h;
      place(L.frame, f);
      L.frame.style.width = f.w + 'px';
      L.frame.style.height = f.h + 'px';
      L.frame.style.borderRadius = lerp(R_OUT + 1, R_IN, mf) + 'px';
      L.scrim.style.opacity = String(1 - seg(m, 0, 0.5));
      var ctl = seg(m, 0.9, 1);
      L.ctl.style.opacity = String(ctl);
      L.ctl.style.pointerEvents = ctl > 0.6 ? 'auto' : 'none';
      L.ctl.style.visibility = ctl > 0 ? 'visible' : 'hidden';
      L.slides.forEach(function (img, j) {
        var o = ringOffset(j, st.s, n), near = Math.abs(o) < 0.999;
        img.style.transform = 'translate3d(' + (near ? o * f.w : 2 * f.w) + 'px,0,0)';
        img.style.visibility = near ? 'visible' : 'hidden';
      });

      place(L.icon, at(g.icon, mt));
      var t = at(g.title, mt);
      place(L.title, t);
      L.title.style.width = t.w + 1 + 'px';
      L.title.style.fontSize = lerp(fontSizes[0], fontSizes[1], mt) + 'px';
      ink(L.title, t, fb);
      var a = at(g.author, mt);
      place(L.author, a);
      L.author.style.width = a.w + 1 + 'px';
      ink(L.author, a, fb);

      var b = at(g.btn, mb), cut = inkCut(b.y, b.h, fb);
      place(L.btn, b);
      L.btn.style.width = b.w + 'px';
      L.btn.style.height = b.h + 'px';
      place(L.btnShadow, b);
      L.btnShadow.style.width = b.w + 'px';
      L.btnShadow.style.height = b.h + 'px';
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1));
      var top = 'inset(0 0 ' + cut[0] + 'px 0)', bottom = 'inset(' + cut[1] + 'px 0 0 0)';
      L.glass.style.clipPath = top;
      L.labelL.style.clipPath = top;
      L.solid.style.clipPath = bottom;
      L.labelD.style.clipPath = bottom;

      g.stats.forEach(function (p, i) {
        var el = L.stats[i];
        if (!el) return;
        var r = at(p, m);
        place(el, r);
        el.style.opacity = String(restOnly[i] ? 1 - seg(m, 0, 0.25) : 1);
        ink(el, r, fb);
      });
      g.dividers.forEach(function (d, i) {
        var el = L.dividers[i];
        if (!el) return;
        place(el, d);
        el.style.height = d.h + 'px';
        el.style.opacity = String(1 - seg(m, 0, 0.2));
      });
      var syn = seg(m, 0.84, 1);
      L.syn.style.transform = 'translate3d(' + g.synopsis.x + 'px,' + (g.synopsis.y + (1 - syn) * 8) + 'px,0)';
      L.syn.style.width = g.synopsis.w + 'px';
      L.syn.style.opacity = String(syn);
      L.syn.style.visibility = syn > 0 ? 'visible' : 'hidden';
    }

    // ---- measure both ghost faces ----------------------------------------------------
    function measure() {
      var cr = card.getBoundingClientRect();
      if (!cr.width || !cr.height) return;
      var r = function (el) {
        if (!el) return { x: 0, y: 0, w: 0, h: 0 };
        var q = el.getBoundingClientRect();
        return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height };
      };
      var statsA = all('.rmc-gs', A).map(r), statsB = all('.rmc-gs', B).map(r), bi = 0;
      var pairs = statsA.map(function (sa, i) {
        if (restOnly[i]) {
          // A stat the light face drops slides along with its neighbour while it fades.
          var prev = statsB[Math.max(bi - 1, 0)] || sa, prevA = statsA[Math.max(i - 1, 0)];
          return [sa, { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h }];
        }
        var sb = statsB[bi++] || sa;
        return [sa, sb];
      });
      var tA = one('.rmc-t', A), tB = one('.rmc-t', B);
      fontSizes = [parseFloat(getComputedStyle(tA).fontSize), parseFloat(getComputedStyle(tB).fontSize)];
      geo = {
        // At rest the frame overhangs the card by 1px, so no card colour shows at its rounded edge.
        frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(one('.rmc-gframe', B))],
        icon: [r(one('.rmc-gic', A)), r(one('.rmc-gic', B))],
        title: [r(tA), r(tB)],
        author: [r(one('.rmc-a', A)), r(one('.rmc-a', B))],
        btn: [r(one('.rmc-gbtn', A)), r(one('.rmc-gbtn', B))],
        stats: pairs,
        dividers: all('.rmc-gdiv', A).map(r),
        synopsis: r(one('.rmc-syn', B)),
      };
      draw();
    }

    // ---- spring loop -------------------------------------------------------------------
    function kick() {
      if (st.raf) return;
      st.last = 0;
      var step = function (now) {
        var dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
        st.last = now;
        if (reducedMq.matches) {
          st.m = tg.m; st.mv = 0; st.s = tg.s; st.sv = 0;
        } else {
          var mm = springStep(st.m, st.mv, tg.m, OMEGA, dt);
          st.m = mm[0]; st.mv = mm[1];
          var ss = springStep(st.s, st.sv, tg.s, 7.5, dt);
          st.s = ss[0]; st.sv = ss[1];
        }
        var settled = Math.abs(st.m - tg.m) < 5e-4 && Math.abs(st.mv) < 5e-3 && Math.abs(st.s - tg.s) < 5e-4 && Math.abs(st.sv) < 5e-3;
        if (settled) { st.m = tg.m; st.mv = 0; st.s = tg.s; st.sv = 0; }
        draw();
        st.raf = settled ? 0 : requestAnimationFrame(step);
      };
      st.raf = requestAnimationFrame(step);
    }

    function update() {
      var open = isOpen();
      card.classList.toggle('is-open', open);
      // The carousel photos are lazy; fetch them the first time the card opens.
      if (open && !slidesLoaded) { slidesLoaded = true; L.slides.forEach(function (img) { img.loading = 'eager'; }); }
      tg.m = open ? 1 : 0;
      kick();
    }

    // ---- carousel ----------------------------------------------------------------------
    function setIndex(i) {
      index = i;
      var cur = ((index % n) + n) % n;
      L.slides.forEach(function (img, j) {
        img.alt = j === cur ? img.getAttribute('data-alt') || '' : '';
        if (j === cur) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
      });
      L.dots.forEach(function (d, j) { d.setAttribute('aria-current', j === cur ? 'true' : 'false'); });
      tg.s = index;
      kick();
    }
    // A card with one photo has no controls, and the arrow keys leave it alone.
    function go(d) { if (n > 1) setIndex(index + d); }
    function goTo(j) {
      var cur = ((index % n) + n) % n, d = j - cur;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      setIndex(index + d);
    }
    if (n > 1) {
      one('.rmc-prev').addEventListener('click', function () { go(-1); });
      one('.rmc-next').addEventListener('click', function () { go(1); });
    }
    L.dots.forEach(function (d, j) { d.addEventListener('click', function () { goTo(j); }); });

    // ---- interaction -------------------------------------------------------------------
    card.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hovered = true; update(); } });
    card.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hovered = false; update(); } });
    card.addEventListener('pointerup', function (e) {
      if (e.pointerType === 'mouse') return;
      if (e.target.closest('button, a')) return;
      tapped = !tapped;
      update();
    });
    // A tap outside closes a tapped-open card.
    document.addEventListener('pointerdown', function (e) {
      if (tapped && !card.contains(e.target)) { tapped = false; update(); }
    });
    card.addEventListener('focusin', function (e) {
      var visible = false;
      try { visible = e.target.matches(':focus-visible'); } catch (err) { visible = true; }
      if (visible) { focusOpen = true; update(); }
    });
    card.addEventListener('focusout', function (e) {
      if (!e.relatedTarget || !card.contains(e.relatedTarget)) { focusOpen = false; update(); }
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { focusOpen = false; tapped = false; update(); return; }
      if (!isOpen()) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });

    // ---- start -------------------------------------------------------------------------
    card.classList.add('is-live');
    // A card forced open starts there, without a morph.
    if (isOpen()) { st.m = tg.m = 1; update(); }
    measure();
    // Re-measure whenever the card or any ghost box changes size: a resize, or a webfont arriving.
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { measure(); });
      ro.observe(card);
      all('.rmc-t, .rmc-a, .rmc-gbtn, .rmc-gs, .rmc-syn, .rmc-gframe', A).concat(all('.rmc-t, .rmc-a, .rmc-gbtn, .rmc-gs, .rmc-syn, .rmc-gframe', B))
        .forEach(function (el) { ro.observe(el); });
    } else {
      window.addEventListener('resize', measure);
    }
    if (document.fonts) {
      if (document.fonts.ready) document.fonts.ready.then(measure);
      document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', measure);
    }
  }

  // A card starts up as it nears the screen: measuring it any earlier would make the browser lay out the whole section
  // while the page is still loading. Until then CSS alone shows its dark face.
  function init() {
    var waiting = Array.prototype.slice.call(document.querySelectorAll('[data-rmc]'));
    function wake(card) {
      var i = waiting.indexOf(card);
      if (i < 0) return;
      waiting.splice(i, 1);
      initCard(card);
    }
    if (!('IntersectionObserver' in window)) { waiting.slice().forEach(wake); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); wake(en.target); } });
    }, { rootMargin: '600px 200%' });
    waiting.forEach(function (card) { io.observe(card); });
    // Keyboard focus can reach a card first. The capture phase wakes it before its own focusin listener is due.
    document.addEventListener('focusin', function (e) {
      var card = e.target.closest && e.target.closest('[data-rmc]');
      if (card) wake(card);
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
