/* "Our campus" gallery (home page).
   Four photos sit in a two-by-two grid and the one picked is shown large beside them, with its name and number
   underneath. Pointing at a photo brings it up (on screens with a mouse), and so do tapping it and tabbing to it.
   While the mouse is over a photo, a dark bar with the photo's name rides just above the pointer.
   The large photos after the first are built with their grid-sized copies, which the grid has already loaded, so
   there is always something to show; the full sizes are fetched the first time someone reaches for the gallery.
   Without this script the first photo simply stays up. */
(function () {
  'use strict';
  var root = document.querySelector('[data-cgal]');
  if (!root) return;
  var thumbs = Array.prototype.slice.call(root.querySelectorAll('.cnat__thumb'));
  var bigs = Array.prototype.slice.call(root.querySelectorAll('.cnat__big'));
  var name = root.querySelector('[data-cgal-name]');
  var num = root.querySelector('[data-cgal-num]');
  if (thumbs.length < 2 || thumbs.length !== bigs.length) return;
  var mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
  var cur = 0, sharp = false;

  function sharpen() {
    if (sharp) return;
    sharp = true;
    bigs.forEach(function (im) {
      if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
    });
  }

  function show(i) {
    if (i === cur) return;
    sharpen();
    thumbs[cur].setAttribute('aria-pressed', 'false');
    bigs[cur].classList.remove('is-on');
    bigs[cur].setAttribute('aria-hidden', 'true');
    cur = i;
    thumbs[i].setAttribute('aria-pressed', 'true');
    bigs[i].classList.add('is-on');
    bigs[i].removeAttribute('aria-hidden');
    name.textContent = thumbs[i].dataset.title;
    num.textContent = (i < 9 ? '0' : '') + (i + 1);
  }

  thumbs.forEach(function (b, i) {
    var bar = b.querySelector('.cnat__bar');
    b.addEventListener('click', function () { show(i); });
    b.addEventListener('focus', function () { show(i); });
    b.addEventListener('pointerenter', function () { if (mouse.matches) show(i); });
    // the bar's bottom edge sits 10px above the pointer, kept inside the photo
    b.addEventListener('pointermove', function (e) {
      if (!mouse.matches || !bar) return;
      var r = b.getBoundingClientRect();
      var y = Math.max(bar.offsetHeight, Math.min(r.height, e.clientY - r.top - 10));
      b.style.setProperty('--y', y.toFixed(0) + 'px');
    });
    b.addEventListener('pointerleave', function () { b.style.removeProperty('--y'); });
  });
  root.addEventListener('pointerenter', sharpen);
  root.addEventListener('focusin', sharpen);
})();
