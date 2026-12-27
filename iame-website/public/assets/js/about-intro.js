/* About Us: IAME's story under the hero. Its words start soft (faint and blurred) and come into focus a line at a time,
   left to right, as the page scrolls: a line starts to sharpen once its middle rises above 80% of the window's height.
   How sharp each word is comes straight from the scroll position, not from a timed animation, so the text keeps pace
   however fast the page is scrolled, and softens again in step if it scrolls back. A word's focus runs over about one
   line's height of scrolling, and each word along a line starts a little after the one before it. Screen readers get
   the plain text (the word pieces are hidden from them). Without this script, or with reduced motion, the text is
   simply there. */
(function () {
  'use strict';
  var p = document.querySelector('[data-focus-words]');
  if (!p || !window.requestAnimationFrame) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SOFT = 0.26, BLUR = 5; // how faint and how blurred (px) a word is before it comes into focus

  var text = p.textContent.trim();
  var plain = document.createElement('span');
  plain.className = 'sr';
  plain.textContent = text;
  var shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  var words = text.split(/[ \t\r\n]+/).map(function (w, i) { // not at no-break spaces: the closing words stay one piece
    var s = document.createElement('span');
    s.className = 'fw';
    s.textContent = w;
    if (i) shown.appendChild(document.createTextNode(' '));
    shown.appendChild(s);
    return { el: s, at: 0, t: -1 };
  });
  p.textContent = '';
  p.appendChild(plain);
  p.appendChild(shown);
  p.classList.add('is-split'); // the words start soft; any already in view then come into focus

  var range = 40, frame = 0;

  // Where each word starts to sharpen, measured from the paragraph's top: its line's middle, pushed down a little the
  // further right it sits on that line, so a line sweeps into focus from left to right.
  function measure() {
    var box = p.getBoundingClientRect(), lines = [];
    words.forEach(function (o) {
      var r = o.el.getBoundingClientRect(), mid = r.top - box.top + r.height / 2;
      var line = lines.length && Math.abs(lines[lines.length - 1].mid - mid) < 4 ? lines[lines.length - 1] : null;
      if (!line) { line = { mid: mid, l: r.left, r: r.right, ws: [] }; lines.push(line); }
      line.r = r.right;
      line.ws.push({ o: o, x: r.left });
    });
    var lh = lines.length > 1 ? (lines[lines.length - 1].mid - lines[0].mid) / (lines.length - 1) : parseFloat(getComputedStyle(p).fontSize) * 1.24;
    range = lh * 1.2;
    lines.forEach(function (ln) {
      var span = Math.max(1, ln.r - ln.l);
      ln.ws.forEach(function (w) { w.o.at = ln.mid + (w.x - ln.l) / span * lh * 0.9; });
    });
    words.forEach(function (o) { o.t = -1; }); // repaint every word
    paint();
  }

  // Each word's focus, 0 (soft) to 1 (sharp), from how far the 80% line has passed its start. Only words whose value
  // changed are touched, so a scroll frame updates the few words in the line or two that are coming into focus.
  function paint() {
    frame = 0;
    var edge = window.innerHeight * 0.8 - p.getBoundingClientRect().top;
    for (var i = 0; i < words.length; i++) {
      var o = words[i], t = (edge - o.at) / range;
      t = t <= 0 ? 0 : t >= 1 ? 1 : Math.round(t * 24) / 24;
      if (t === o.t) continue;
      o.t = t;
      var s = o.el.style;
      if (t === 0 || t === 1) {
        o.el.classList.toggle('is-on', t === 1);
        s.opacity = s.filter = '';
      } else {
        var e = t * t * (3 - 2 * t); // eased in and out
        s.opacity = (SOFT + (1 - SOFT) * e).toFixed(3);
        s.filter = 'blur(' + (BLUR * (1 - e)).toFixed(2) + 'px)';
      }
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', function () { requestAnimationFrame(measure); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();

/* About Us: the WhatsApp button (.wa-float) is hidden by the stylesheet while the hero is on screen; it comes in once
   the hero's bottom edge has scrolled up behind the header, and goes again when the page scrolls back to the hero.
   It also steps aside while it would sit over the leaders' photos ("The people behind IAME", .ldr), whose last name
   is in the bottom-right corner, right where the button floats. */
(function () {
  'use strict';
  var hero = document.querySelector('.abh'), wa = document.querySelector('.wa-float');
  var bar = document.querySelector('.hdr__bar'), team = document.querySelector('.ldr');
  if (!hero || !wa) return;
  var frame = 0;
  function check() {
    frame = 0;
    var line = bar ? bar.getBoundingClientRect().bottom : 0;
    var show = hero.getBoundingClientRect().bottom <= line;
    if (show && team) {
      var t = team.getBoundingClientRect(), w = wa.getBoundingClientRect();
      if (w.height && t.top < w.bottom && t.bottom > w.top) show = false;
    }
    wa.classList.toggle('is-in', show);
  }
  window.addEventListener('scroll', function () { if (!frame) frame = requestAnimationFrame(check); }, { passive: true });
  window.addEventListener('resize', check);
  check();
})();

/* About Us: opened at a section further down (the back link on a leader's page goes to #leadership, the header menu to
   #faculty), the browser starts its smooth scroll before the web fonts are in, and the story above grows by a line
   when they arrive, so the scroll would stop about 40px off. Once the fonts and the page have loaded, the scroll is
   pointed again at where the section now is, and once it has settled, any last pixels are put right. If the reader
   scrolls, taps or presses a key in the meantime, the page is left where they take it. */
(function () {
  'use strict';
  var el;
  try { el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
  if (!el || !el.scrollIntoView || !window.Promise) return;
  var moved = false;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) {
    window.addEventListener(t, function () { moved = true; }, { once: true, passive: true });
  });
  function aim(how) {
    var off = el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
    if (!moved && Math.abs(off) > 2) el.scrollIntoView({ block: 'start', behavior: how });
  }
  var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  var loaded = new Promise(function (r) { if (document.readyState === 'complete') r(); else window.addEventListener('load', r, { once: true }); });
  Promise.all([fonts, loaded]).then(function () {
    aim(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
    if ('onscrollend' in window) window.addEventListener('scrollend', function () { aim('instant'); }, { once: true });
  });
})();
