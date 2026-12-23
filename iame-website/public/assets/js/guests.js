/* Home "Distinguished Guests". The section opens with the first guest selected: their name, role and words in the
   middle column and their photo in the large frame. Pressing another guest's thumbnail switches both to that guest.
   Without this script the first photo stays and every guest's words are shown. */
(function () {
  'use strict';
  var root = document.querySelector('[data-guests]');
  if (!root) return;
  var all = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
  var thumbs = all('[data-guest]'), words = all('[data-guest-say]'), photos = all('[data-guest-photo]');

  function show(i) {
    thumbs.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); });
    words.forEach(function (w, j) { w.hidden = j !== i; });
    photos.forEach(function (p, j) { p.classList.toggle('is-on', j === i); });
  }

  thumbs.forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); });
  });
  show(0);
  root.classList.add('is-ready');
})();
