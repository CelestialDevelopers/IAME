/* The brochure book on /brochure/ (page-flip library: vendor/page-flip.js, global St.PageFlip).
   The book starts closed: the cover sits on the right half of the spread, so .is-closed slides the whole book a
   quarter to the left to centre it. "Next" on the closed book first slides it back, then turns the cover; any turn
   that lands back on the cover closes it again. Phones (760px and under) get the same two-page spread, smaller, with
   page scrolling left alone; crossing that width rebuilds the book. */
(function () {
  'use strict';
  var root = document.querySelector('[data-flipbook]');
  var back = document.querySelector('[data-back]');

  // "Back" returns to wherever the reader came from on this site; opened directly, it follows its link to the home page.
  if (back) back.addEventListener('click', function (e) {
    var ref = document.referrer;
    if (ref && ref.indexOf(location.origin + '/') === 0 && history.length > 1) { e.preventDefault(); history.back(); }
  });

  if (!root || !window.St || !window.St.PageFlip) return;
  var stage = root.querySelector('.fb-stage');
  var tpl = root.querySelector('.fb-book').cloneNode(true);
  var atEl = root.querySelector('[data-fb-at]'), ofEl = root.querySelector('[data-fb-of]');
  var mq = window.matchMedia('(max-width: 760px)');
  var book = null, pf = null, at = 0, total = 0, closed = true, timer = 0;

  function setClosed(v) { closed = v; if (book) book.classList.toggle('is-closed', v); }
  function count() { atEl.textContent = Math.min(at + 1, total || 1); ofEl.textContent = total || '—'; }

  function build() {
    var phone = mq.matches;
    if (pf) { try { pf.destroy(); } catch (e) { /* already gone */ } pf = null; }
    clearTimeout(timer);
    stage.textContent = '';
    book = tpl.cloneNode(true);
    stage.appendChild(book);
    at = 0; setClosed(true);
    pf = new window.St.PageFlip(book, {
      width: 460, height: 651, // an A4 page
      size: 'stretch', minWidth: phone ? 140 : 280, maxWidth: 560, minHeight: phone ? 180 : 360, maxHeight: 800,
      maxShadowOpacity: 0.5, showCover: true, flippingTime: 850, usePortrait: !phone, autoSize: !phone,
      mobileScrollSupport: phone, drawShadow: true,
    });
    pf.loadFromHTML(book.querySelectorAll('.fbpage'));
    total = pf.getPageCount();
    at = pf.getCurrentPageIndex() || 0;
    count();
    pf.on('flip', function (e) { at = e.data; count(); setClosed(e.data === 0); });
  }

  function next() {
    if (!pf) return;
    if (closed && pf.getCurrentPageIndex() === 0) { setClosed(false); timer = setTimeout(function () { pf.flipNext(); }, 460); }
    else pf.flipNext();
  }
  function prev() { if (pf) pf.flipPrev(); }

  root.querySelector('[data-fb-next]').addEventListener('click', next);
  root.querySelector('[data-fb-prev]').addEventListener('click', prev);
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  });
  if (mq.addEventListener) mq.addEventListener('change', build); else if (mq.addListener) mq.addListener(build);
  build();
})();
