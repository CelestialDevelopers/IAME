/* Home "A window into IIM Bangalore": the guest-lecture faculty carousel. One portrait at a time; the arrows step
   through them and wrap round at either end, as do the left and right arrow keys while a button has focus and a
   sideways swipe on a touch screen. Without this script the portraits sit in a row that scrolls sideways. */
(function () {
  'use strict';
  var root = document.querySelector('[data-fac]');
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll('[data-fac-slide]'));
  var n = slides.length, cur = 0;
  if (n < 2) return;

  function show(i) {
    cur = (i + n) % n;
    slides.forEach(function (s, j) { s.classList.toggle('is-on', j === cur); });
  }

  root.querySelector('[data-fac-prev]').addEventListener('click', function () { show(cur - 1); });
  root.querySelector('[data-fac-next]').addEventListener('click', function () { show(cur + 1); });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); show(cur + (e.key === 'ArrowRight' ? 1 : -1)); }
  });

  // a swipe: mostly sideways and at least 40px; vertical drags are left to scroll the page
  var x0 = null, y0 = null;
  root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = y0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });

  show(0);
  root.classList.add('is-ready');
})();
