/* "Our campus" photo ring (home page).
   The campus photos stand on a ring seen from slightly above, like the Obsidian Blade portfolio gallery, but the ring
   turns on its own instead of with the scroll. It keeps circling, easing off for a moment as each photo reaches the
   front, and glides to a stop while the mouse rests on it. The small button under the podium pauses it for good
   (WCAG 2.2.2), and it also stops while it is off-screen.
   Each card's place comes from four CSS custom properties that site.css turns into a 3D transform:
   --s and --c (sine and cosine of its angle round the ring), --g (how far it leans out, in degrees) and
   --fog (how far it fades into the background). Without this script, or with prefers-reduced-motion, the ring keeps
   the resting pose the page was built with (first photo in front). */
(function () {
  'use strict';
  var root = document.querySelector('[data-cring]');
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll('.cring__card'));
  var n = cards.length;
  if (n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var LEAN = 38, FOG = 0.5; // keep in step with ringPose() in src/pages/home.mjs
  var STEP = 4.2;           // seconds from one photo to the next
  var DWELL = 0.6;          // 0 turns at a constant speed; nearer 1 lingers longer on each photo (must stay below 1)
  var ring = root.querySelector('.cring');
  var toggle = root.querySelector('.cring__toggle');
  var progress = 0, speed = 1, last = 0, raf = 0, onScreen = false, hover = false, paused = false;

  function draw() {
    // Always moving forward, but slowest when a photo is square to the front: the speed is 1 - DWELL·cos(2πf).
    var k = Math.floor(progress), f = progress - k;
    var turn = (k + f - DWELL * Math.sin(2 * Math.PI * f) / (2 * Math.PI)) * 360 / n;
    for (var i = 0; i < n; i++) {
      var a = (i * 360 / n - turn) * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), st = cards[i].style;
      st.setProperty('--s', s.toFixed(4));
      st.setProperty('--c', c.toFixed(4));
      st.setProperty('--g', (LEAN * s).toFixed(2));
      st.setProperty('--fog', ((1 - c) / 2 * FOG).toFixed(3));
    }
  }

  function frame(t) {
    var dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
    last = t;
    var target = hover || paused ? 0 : 1;
    speed += (target - speed) * Math.min(1, dt * 3.5); // ease into and out of a stop
    if (target === 0 && speed < 0.003) speed = 0;
    progress += (dt / STEP) * speed;
    draw();
    raf = onScreen && (speed > 0 || target > 0) ? requestAnimationFrame(frame) : 0;
  }
  function start() {
    if (raf || !onScreen || (paused && !speed) || (hover && !speed)) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  ring.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; start(); } });
  ring.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; start(); } });

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      paused = !paused;
      toggle.setAttribute('aria-pressed', String(paused));
      start();
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen) start();
    }).observe(root);
  } else {
    onScreen = true;
    start();
  }
})();
