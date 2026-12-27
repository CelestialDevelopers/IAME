/* Student Life, "Sports and wellness": the deck of six facility cards beside the two students. A card's place comes
   from how many steps it is after the one in front (is-front, is-back1, is-back2, is-gone for the one just out to
   the left, is-wait for the rest) and CSS moves it there. The deck turns every 4.2 s while it is on screen and no
   one is pointing at it or has focus in it, and stops for good once someone turns it themselves: an arrow, a dash,
   a swipe, the arrow keys, or a click on a card behind (which brings that card to the front). With reduced motion it
   never turns on its own and the cards cross-fade. Without this script the six cards stand in a grid. */
(function () {
  'use strict';
  var show = document.querySelector('[data-sw]');
  if (!show) return;
  var stack = show.querySelector('.sw__stack');
  var cards = [].slice.call(show.querySelectorAll('.sw__card'));
  var dots = [].slice.call(show.querySelectorAll('.sw__dot'));
  var n = cards.length, cur = 0;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PLACES = ['is-front', 'is-back1', 'is-back2', 'is-gone', 'is-wait'];
  show.classList.add('is-live');

  function placeOf(k) { return k === 0 ? 'is-front' : k === 1 ? 'is-back1' : k === 2 ? 'is-back2' : k === n - 1 ? 'is-gone' : 'is-wait'; }
  function go(i) {
    var hadFocus = stack.contains(document.activeElement);
    cur = ((i % n) + n) % n;
    cards.forEach(function (c, j) {
      var k = (j - cur + n) % n, p = placeOf(k), link = c.querySelector('.sw__go');
      if (!c.classList.contains(p)) { PLACES.forEach(function (q) { c.classList.remove(q); }); c.classList.add(p); }
      if (k === 0) { c.removeAttribute('aria-hidden'); link.removeAttribute('tabindex'); }
      else { c.setAttribute('aria-hidden', 'true'); link.setAttribute('tabindex', '-1'); }
    });
    dots.forEach(function (d, j) { if (j === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    if (hadFocus) cards[cur].querySelector('.sw__go').focus({ preventScroll: true }); // focus never stays on a card that has gone
  }

  // the clock: runs only while the deck is on screen, nobody is pointing at or focused in it, and nobody has turned it
  var timer = 0, held = false, seen = false, byHand = false;
  function stop() { clearInterval(timer); timer = 0; }
  function start() { if (!timer && seen && !held && !byHand && !still) timer = setInterval(function () { if (!document.hidden) go(cur + 1); }, 4200); }
  function turned(i) { byHand = true; stop(); stack.setAttribute('aria-live', 'polite'); go(i); }
  show.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { held = true; stop(); } });
  show.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { held = false; start(); } });
  show.addEventListener('focusin', function () { held = true; stop(); });
  show.addEventListener('focusout', function (e) { if (!show.contains(e.relatedTarget)) { held = false; start(); } });

  if ('IntersectionObserver' in window) {
    if (!still) show.classList.add('is-armed');
    var io = new IntersectionObserver(function (entries) {
      seen = entries[0].isIntersecting;
      if (seen && !show.classList.contains('is-in')) {
        show.classList.add('is-in');
        setTimeout(function () { show.classList.remove('is-armed'); }, 1500); // the entrance delays are for the entrance only
      }
      if (seen) start(); else stop();
    }, { threshold: 0.35 });
    io.observe(show);
  }

  show.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step],[data-go]');
    if (b) { turned(b.hasAttribute('data-go') ? +b.getAttribute('data-go') : cur + +b.getAttribute('data-step')); return; }
    var c = e.target.closest('.sw__card');
    if (c && !c.classList.contains('is-front')) { e.preventDefault(); turned(cards.indexOf(c)); }
  });
  show.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); turned(cur + (e.key === 'ArrowRight' ? 1 : -1)); }
  });

  // swipe: a sideways drag of 45px turns the deck; an up-and-down one is left to the page
  var x0 = 0, y0 = 0, down = false, sideways = false, done = false, lastDrag = 0;
  stack.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    x0 = e.clientX; y0 = e.clientY; down = true; sideways = false; done = false;
  }, { passive: true });
  stack.addEventListener('pointermove', function (e) {
    if (!down || done) return;
    var dx = e.clientX - x0, dy = e.clientY - y0;
    if (!sideways) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { down = false; return; }
      if (Math.abs(dx) < 10) return;
      sideways = true;
    }
    if (Math.abs(dx) >= 45) { done = true; down = false; turned(cur + (dx < 0 ? 1 : -1)); }
  }, { passive: true });
  function up() { if (sideways) lastDrag = Date.now(); down = false; sideways = false; }
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { stack.addEventListener(t, up, { passive: true }); });
  // a drag that ends on a card is not a click on it
  stack.addEventListener('click', function (e) { if (Date.now() - lastDrag < 350) { e.preventDefault(); e.stopPropagation(); } }, true);
})();

/* "Fests, clubs & friends for life". The board: when it comes into view the Polaroids get pinned up one by one and
   the string draws itself (CSS does the moving; this only says when), and on a mouse or trackpad the board turns
   gently towards the pointer. Without this script, or with reduced motion, it all simply hangs there. */
(function () {
  'use strict';
  var fb = document.querySelector('[data-fb]');
  if (!fb) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    fb.classList.add('is-armed');
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      fb.classList.add('is-in');
      io.disconnect();
    }, { threshold: 0.2 });
    io.observe(fb);
  }
  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var tx = 0, ty = 0, x = 0, y = 0, frame = 0;
  function step() {
    x += (tx - x) * 0.07;
    y += (ty - y) * 0.07;
    if (Math.abs(tx - x) < 0.002 && Math.abs(ty - y) < 0.002) { x = tx; y = ty; frame = 0; }
    else frame = requestAnimationFrame(step);
    fb.style.setProperty('--px', x.toFixed(3));
    fb.style.setProperty('--py', y.toFixed(3));
  }
  function aim(nx, ny) { tx = nx; ty = ny; if (!frame) frame = requestAnimationFrame(step); }
  fb.addEventListener('pointermove', function (e) {
    var r = fb.getBoundingClientRect();
    aim(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)), Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)));
  });
  fb.addEventListener('pointerleave', function () { aim(0, 0); });
})();

/* The events list, after 21st.dev's Project Showcase: on a mouse or trackpad, hovering a row shows its photo in a
   card that trails the pointer (eased, and kept on screen by flipping to the pointer's left near the edge), and
   lifts that event's Polaroids on the board. Keyboard focus shows the photo at the row's end. Touch screens get
   a thumbnail in each row instead (CSS). */
(function () {
  'use strict';
  var ev = document.querySelector('[data-ev]');
  if (!ev || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var list = ev.querySelector('.ev__list'), peek = ev.querySelector('.ev__peek'), imgs = peek.querySelectorAll('img');
  var pols = document.querySelectorAll('[data-fb] .pol');
  var tx = 0, ty = 0, x = 0, y = 0, frame = 0, shown = false;

  function place() { peek.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)'; }
  function step() {
    x += (tx - x) * 0.15;
    y += (ty - y) * 0.15;
    if (Math.abs(tx - x) < 0.3 && Math.abs(ty - y) < 0.3) { x = tx; y = ty; frame = 0; }
    else frame = requestAnimationFrame(step);
    place();
  }
  // px, py: the pointer, relative to the list's box
  function aim(px, py, jump) {
    var r = ev.getBoundingClientRect(), w = peek.offsetWidth, h = peek.offsetHeight;
    tx = r.left + px + 24 + w > window.innerWidth - 12 ? px - 24 - w : px + 24;
    ty = py - h * 0.6;
    if (jump || reduce) { if (frame) { cancelAnimationFrame(frame); frame = 0; } x = tx; y = ty; place(); return; }
    if (!frame) frame = requestAnimationFrame(step);
  }
  function light(row) {
    var lit = row ? row.getAttribute('data-lit').split(' ') : [];
    for (var i = 0; i < pols.length; i++) pols[i].classList.toggle('is-lit', lit.indexOf(pols[i].getAttribute('data-photo')) > -1);
  }
  function show(row) {
    var k = +row.getAttribute('data-peek'), was = shown;
    for (var i = 0; i < imgs.length; i++) imgs[i].classList.toggle('is-on', i === k);
    shown = k > -1;
    peek.classList.toggle('is-on', shown);
    light(row);
    return !was;
  }
  function hide() { shown = false; peek.classList.remove('is-on'); light(null); }

  Array.prototype.forEach.call(ev.querySelectorAll('.ev__row'), function (row) {
    row.addEventListener('pointerenter', function (e) {
      var first = show(row), r = ev.getBoundingClientRect();
      aim(e.clientX - r.left, e.clientY - r.top, first);
    });
    row.addEventListener('focusin', function () {
      show(row);
      var r = ev.getBoundingClientRect(), rr = row.getBoundingClientRect();
      aim(rr.right - r.left - peek.offsetWidth - 48, rr.top - r.top + rr.height / 2, true);
    });
  });
  ev.addEventListener('pointermove', function (e) {
    if (!shown) return;
    var r = ev.getBoundingClientRect();
    aim(e.clientX - r.left, e.clientY - r.top);
  });
  list.addEventListener('pointerleave', hide);
  ev.addEventListener('focusout', function (e) { if (!ev.contains(e.relatedTarget)) hide(); });
})();

/* The clubs: the boxes rise into place as they come into view, and on a mouse or trackpad a glow follows the
   pointer across the grid, lighting the edges of the boxes near it and filling the one under it. */
(function () {
  'use strict';
  var grid = document.querySelector('[data-clubs]');
  if (!grid) return;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    grid.classList.add('is-armed');
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      grid.classList.add('is-in');
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(grid);
  }
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var clubs = grid.querySelectorAll('.club'), frame = 0, cx = 0, cy = 0;
  function paint() {
    frame = 0;
    for (var i = 0; i < clubs.length; i++) {
      var r = clubs[i].getBoundingClientRect();
      clubs[i].style.setProperty('--mx', (cx - r.left).toFixed(0) + 'px');
      clubs[i].style.setProperty('--my', (cy - r.top).toFixed(0) + 'px');
    }
  }
  grid.addEventListener('pointermove', function (e) {
    cx = e.clientX; cy = e.clientY;
    if (!frame) frame = requestAnimationFrame(paint);
  });
})();

/* "Campus visits & career connections", after 21st.dev's Interactive Bento Gallery. The photos spring in one after
   another when the grid comes into view. With a mouse, a photo dragged onto another swaps places with it (both glide
   to their new slots). A click (or Enter) opens the viewer: the photo large over the blurred page, and a dock of all
   the photos, in their current order, at the foot of the screen; pick one there or use the arrow keys, drag the dock
   aside, and close with the button, a click on the photo or the backdrop, or Escape. Hovering a place on the left
   lights its photos; a click on it opens the first. Without this script each photo is a plain link to the image. */
(function () {
  'use strict';
  var root = document.querySelector('[data-bento]');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var tiles = Array.prototype.slice.call(root.querySelectorAll('.bento__tile'));

  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('is-armed');
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      root.classList.add('is-in');
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(root);
  }

  function info(tile) {
    var a = tile.querySelector('.bento__btn'), img = a.querySelector('img');
    return { tile: tile, src: a.getAttribute('href'), alt: img.alt, w: img.getAttribute('width'), h: img.getAttribute('height'), pos: img.style.objectPosition, t: a.getAttribute('data-title'), d: a.getAttribute('data-desc') };
  }
  // the photos in reading order, as they stand now (a swap changes it)
  function ordered() {
    return tiles.map(function (t) { return { t: t, r: t.getBoundingClientRect() }; })
      .sort(function (p, q) { return Math.abs(p.r.top - q.r.top) > 4 ? p.r.top - q.r.top : p.r.left - q.r.left; })
      .map(function (p) { return p.t; });
  }

  // ── The viewer ──
  var modal = document.getElementById('bento-viewer');
  document.body.appendChild(modal); // out of the grid's containment, so it covers the screen
  var fig = modal.querySelector('.bgm__fig'), big = modal.querySelector('.bgm__img'), capT = modal.querySelector('.bgm__t'), capD = modal.querySelector('.bgm__d');
  var closeBtn = modal.querySelector('.bgm__close'), dock = modal.querySelector('.bgm__dock'), dockIn = modal.querySelector('.bgm__dockin');
  var list = [], cur = -1, back = null, swapTimer = 0, hideTimer = 0;

  function paint(i) {
    var p = info(list[i]);
    big.src = p.src; big.alt = p.alt; big.width = p.w; big.height = p.h;
    capT.textContent = p.t; capD.textContent = p.d;
  }
  function select(i, first) {
    i = (i + list.length) % list.length;
    if (i === cur && !first) return;
    cur = i;
    var thumbs = dockIn.children;
    for (var k = 0; k < thumbs.length; k++) {
      thumbs[k].setAttribute('aria-current', k === i ? 'true' : 'false');
      thumbs[k].style.zIndex = k === i ? '' : String(thumbs.length - k);
    }
    clearTimeout(swapTimer);
    if (first || reduce) { paint(i); fig.classList.remove('is-out'); return; }
    fig.classList.add('is-out');
    swapTimer = setTimeout(function () {
      paint(i);
      var done = function () { if (cur === i) fig.classList.remove('is-out'); };
      if (big.decode) big.decode().then(done, done); else done();
    }, 150);
  }
  function open(tile) {
    list = ordered();
    dockIn.innerHTML = '';
    list.forEach(function (t, k) {
      var p = info(t), b = document.createElement('button');
      b.type = 'button'; b.className = 'bgm__thumb';
      b.setAttribute('aria-label', p.t + ', photo ' + (k + 1) + ' of ' + list.length);
      var im = document.createElement('img');
      im.src = p.src; im.alt = ''; im.style.objectPosition = p.pos;
      b.appendChild(im);
      dockIn.appendChild(b);
    });
    back = document.activeElement;
    dock.style.setProperty('--dx', '0px'); dock.style.setProperty('--dy', '0px');
    clearTimeout(hideTimer);
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    select(list.indexOf(tile), true);
    void modal.offsetWidth; // start the fade and the spring from their closed state
    modal.classList.add('is-open');
    closeBtn.focus({ preventScroll: true });
  }
  function close() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    clearTimeout(swapTimer);
    hideTimer = setTimeout(function () { modal.hidden = true; fig.classList.remove('is-out'); cur = -1; }, reduce ? 0 : 260);
    if (back && back.focus) back.focus({ preventScroll: true });
  }

  closeBtn.addEventListener('click', close);
  big.addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select(cur + (e.key === 'ArrowRight' ? 1 : -1)); }
    else if (e.key === 'Tab') { // keep focus inside the viewer
      var f = [closeBtn].concat(Array.prototype.slice.call(dockIn.children)), a = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  // the dock: pick a photo, or drag the whole dock aside
  var dk = null, dockMoved = false;
  dock.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    dk = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: parseFloat(dock.style.getPropertyValue('--dx')) || 0, dy: parseFloat(dock.style.getPropertyValue('--dy')) || 0 };
    dockMoved = false;
  });
  dock.addEventListener('pointermove', function (e) {
    if (!dk || e.pointerId !== dk.id) return;
    var mx = e.clientX - dk.x, my = e.clientY - dk.y;
    if (!dockMoved && Math.abs(mx) + Math.abs(my) < 5) return;
    if (!dockMoved) { dockMoved = true; dock.setPointerCapture(e.pointerId); dock.classList.add('is-drag'); }
    var r = dockIn.getBoundingClientRect(), hw = r.width / 2, vw = window.innerWidth, vh = window.innerHeight;
    var nx = Math.max(-vw / 2 + hw + 8, Math.min(vw / 2 - hw - 8, dk.dx + mx)); // keep it on screen
    var ny = Math.max(-(vh - r.height - 24), Math.min(0, dk.dy + my));
    dock.style.setProperty('--dx', nx.toFixed(0) + 'px');
    dock.style.setProperty('--dy', ny.toFixed(0) + 'px');
  });
  function dockUp() { dk = null; dock.classList.remove('is-drag'); }
  dock.addEventListener('pointerup', dockUp);
  dock.addEventListener('pointercancel', dockUp);
  dockIn.addEventListener('click', function (e) {
    var b = e.target.closest('.bgm__thumb');
    if (!b) return;
    if (dockMoved) { dockMoved = false; return; }
    select(Array.prototype.indexOf.call(dockIn.children, b));
  });

  // ── The grid: click to open, drag (mouse) to swap ──
  var drag = null, dragged = false;
  tiles.forEach(function (tile) {
    var a = tile.querySelector('.bento__btn');
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (dragged) { dragged = false; return; }
      open(tile);
    });
    a.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (!fine) return;
    a.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.pointerType === 'touch') return;
      drag = { tile: tile, a: a, id: e.pointerId, x: e.clientX, y: e.clientY, on: false, over: null };
      dragged = false;
    });
  });
  function target(x, y) {
    for (var i = 0; i < tiles.length; i++) {
      if (tiles[i] === drag.tile) continue;
      var r = tiles[i].getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return tiles[i];
    }
    return null;
  }
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var mx = e.clientX - drag.x, my = e.clientY - drag.y;
    if (!drag.on) {
      if (Math.abs(mx) + Math.abs(my) < 8) return;
      drag.on = true; dragged = true;
      drag.a.setPointerCapture(e.pointerId);
      drag.tile.classList.add('is-drag'); root.classList.add('is-dragging');
    }
    drag.a.style.transform = 'translate(' + mx + 'px,' + my + 'px) scale(1.04)';
    var over = target(e.clientX, e.clientY);
    if (over !== drag.over) {
      if (drag.over) drag.over.classList.remove('is-target');
      if (over) over.classList.add('is-target');
      drag.over = over;
    }
  });
  function slot(tile, from) { // glide a photo from where it was (a rect) to its new slot
    if (reduce || !tile.animate) return;
    var to = tile.getBoundingClientRect();
    var s = Math.sqrt((from.width * from.height) / (to.width * to.height));
    var dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top + from.height / 2 - (to.top + to.height / 2);
    tile.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.34, 1.3, .64, 1)' });
  }
  function drop(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag; drag = null;
    if (!d.on) return;
    d.tile.classList.remove('is-drag'); root.classList.remove('is-dragging');
    var over = d.over;
    if (over) {
      over.classList.remove('is-target');
      var fromA = d.a.getBoundingClientRect(), fromB = over.getBoundingClientRect();
      var ga = d.tile.style.gridArea, gb = over.style.gridArea;
      d.tile.style.gridArea = gb; over.style.gridArea = ga;
      d.a.style.transform = '';
      slot(d.tile, fromA); slot(over, fromB);
    } else if (reduce || !d.a.animate) {
      d.a.style.transform = '';
    } else { // spring back
      var now = d.a.style.transform;
      d.a.style.transform = '';
      d.a.animate([{ transform: now }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.34, 1.4, .64, 1)' });
    }
    setTimeout(function () { dragged = false; }, 0);
  }
  document.addEventListener('pointerup', drop);
  document.addEventListener('pointercancel', drop);

  // ── The places on the left ──
  var places = document.querySelector('[data-cv-places]');
  if (!places) return;
  function light(p) {
    root.classList.toggle('is-picking', !!p);
    tiles.forEach(function (t) { t.classList.toggle('is-lit', !!p && t.getAttribute('data-place') === p); });
  }
  Array.prototype.forEach.call(places.querySelectorAll('.cv__place'), function (b) {
    var p = b.getAttribute('data-place');
    b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') light(p); });
    b.addEventListener('pointerleave', function () { light(null); });
    b.addEventListener('focus', function () { if (b.matches(':focus-visible')) light(p); });
    b.addEventListener('blur', function () { light(null); });
    b.addEventListener('click', function () {
      light(null);
      var first = ordered().filter(function (t) { return t.getAttribute('data-place') === p; })[0];
      if (first) open(first);
    });
  });
})();
