/* Placements, "Where our graduates are now": the graduate cards drift left in one long, level row across the whole
   screen, without stopping, and come round again on the right (after the "Our Accolades" row on vijaya.in, which the
   user picked). The row covers SPEED of the screen's width a second. It eases to a stop while the mouse is on a card
   or the keyboard is on an arrow, and eases off again after. The arrows slide it one card, and it can be dragged or
   swiped, carrying on with the speed of the throw before it settles back to the drift. With reduced motion nothing
   moves on its own. Without this script the cards sit in a row that scrolls sideways. */
(function () {
  'use strict';
  var stage = document.querySelector('[data-grads]');
  if (!stage) return;
  var track = stage.querySelector('.grads__track');
  var cards = [].slice.call(stage.querySelectorAll('.gcard'));
  var ctrl = stage.querySelector('.grads__ctrl');
  var n = cards.length;
  if (n < 2) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPEED = .08, EASE = .22, SLIDE = .16; // screen widths a second; seconds to change speed; seconds for an arrow's slide

  stage.classList.add('is-live');
  ctrl.hidden = false;

  // pos: how far the row has gone left, in px; vel: its speed; push: what is left of an arrow's slide
  var pos = 0, vel = 0, push = 0, step = 0, loop = 0, out = 0;
  function measure() {
    var was = step, w = cards[0].offsetWidth;
    step = w + (parseFloat(getComputedStyle(track).columnGap) || 32);
    loop = step * n;
    out = track.getBoundingClientRect().left + w + 60; // off the screen's left edge, shadow and all
    if (was) { pos *= step / was; push *= step / was; }
  }
  function place() {
    for (var i = 0; i < n; i++) {
      var x = (((i * step - pos + out) % loop) + loop) % loop - out;
      cards[i].style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
    }
  }

  var mouse = null, keyed = false, onScreen = true, dragging = false, last = 0, raf = 0;
  // looked up on every frame, as a card can drift under a mouse that is not moving
  function onCard() {
    if (!mouse) return false;
    var el = document.elementFromPoint(mouse.x, mouse.y);
    return !!el && track.contains(el) && !!el.closest('.gcard');
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var dt = last ? Math.min(.05, (now - last) / 1000) : 0;
    last = now;
    if (dragging) return;
    var want = still || keyed || onCard() ? 0 : SPEED * window.innerWidth;
    vel += (want - vel) * (1 - Math.exp(-dt / EASE));
    if (!want && Math.abs(vel) < .5) vel = 0;
    var slide = Math.abs(push) < .5 ? push : push * (1 - Math.exp(-dt / SLIDE));
    push -= slide;
    if (!vel && !slide) return;
    pos += vel * dt + slide;
    place();
  }
  function run() {
    var on = onScreen && !document.hidden;
    if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  stage.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      var by = +b.getAttribute('data-step') * step;
      if (still) { pos += by; place(); } else push += by;
    });
  });
  function follow(e) { mouse = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null; }
  stage.addEventListener('pointerenter', follow);
  stage.addEventListener('pointermove', follow);
  stage.addEventListener('pointerleave', function () { mouse = null; });
  stage.addEventListener('focusin', function (e) { keyed = e.target.matches(':focus-visible'); });
  stage.addEventListener('focusout', function () { keyed = false; });

  // dragging (a sideways swipe on touch screens; vertical swipes still scroll the page)
  var id = null, sx = 0, sp = 0, lx = 0, lt = 0, thrown = 0;
  track.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    id = e.pointerId; sx = lx = e.clientX; lt = e.timeStamp; thrown = 0;
  });
  track.addEventListener('pointermove', function (e) {
    if (e.pointerId !== id) return;
    if (!dragging) {
      if (Math.abs(e.clientX - sx) <= 6) return;
      dragging = true; push = 0; sx = e.clientX; sp = pos;
      track.setPointerCapture(id); stage.classList.add('is-dragging');
    }
    var dt = (e.timeStamp - lt) / 1000;
    if (dt > 0) thrown += ((lx - e.clientX) / dt - thrown) * .4;
    lx = e.clientX; lt = e.timeStamp;
    pos = sp - (e.clientX - sx);
    place();
  });
  function release(e) {
    if (e.pointerId !== id) return;
    id = null;
    if (!dragging) return;
    dragging = false; stage.classList.remove('is-dragging');
    vel = still || e.timeStamp - lt > 80 ? 0 : Math.max(-2400, Math.min(2400, thrown));
  }
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { onScreen = es[es.length - 1].isIntersecting; run(); }).observe(stage);
  }
  document.addEventListener('visibilitychange', run);
  window.addEventListener('resize', function () { measure(); place(); });

  measure();
  place();
  run();
})();
