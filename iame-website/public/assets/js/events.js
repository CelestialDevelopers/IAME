/* Events archive (type/year filters, cards or timeline view), guest-lecture filters and the faculty department filter. */
(function () {
  'use strict';
  var U = window.IAMEUI, $ = U.$, $$ = U.$$;
  function initEvents() {
    var root = $('[data-events]'); if (!root) return;
    var type = $('[data-f-type]', root), year = $('[data-f-year]', root), view = 'grid';
    var grid = $('[data-ev-grid]', root), tl = $('[data-ev-timeline]', root);
    var count = $('[data-ev-count]', root), empty = $('[data-ev-empty]', root);
    function match(el) { return (!type.value || el.dataset.type === type.value) && (!year.value || el.dataset.year === year.value); }
    function apply() {
      var n = 0;
      if (view === 'grid') { $$('.ecard', grid).forEach(function (c) { var ok = match(c); c.hidden = !ok; if (ok) n++; }); }
      else {
        $$('li', tl).forEach(function (li) { var ok = match(li); li.hidden = !ok; if (ok) n++; });
        $$('.etl__year', tl).forEach(function (y) { y.hidden = !$$('li', y).some(function (li) { return !li.hidden; }); });
      }
      grid.hidden = view !== 'grid'; tl.hidden = view !== 'timeline';
      empty.hidden = n > 0;
      count.textContent = n + (n === 1 ? ' event' : ' events');
    }
    $$('[data-view]', root).forEach(function (b) {
      b.addEventListener('click', function () { view = b.dataset.view; $$('[data-view]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); apply(); U.track('events_view', { view: view }); });
    });
    type.addEventListener('change', apply); year.addEventListener('change', apply);
    apply();
  }
  function initLectures() {
    var root = $('[data-lectures]'); if (!root) return;
    var year = $('[data-l-year]', root), topic = $('[data-l-topic]', root), cards = $$('.lecture', root), count = $('[data-l-count]', root), empty = $('[data-l-empty]', root);
    function apply() {
      var n = 0;
      cards.forEach(function (c) { var ok = (!year.value || c.dataset.year === year.value) && (!topic.value || c.dataset.topic === topic.value); c.hidden = !ok; if (ok) n++; });
      count.textContent = n + (n === 1 ? ' session' : ' sessions'); empty.hidden = n > 0;
    }
    year.addEventListener('change', apply); topic.addEventListener('change', apply);
  }
  function initFaculty() {
    var root = $('[data-faculty]'); if (!root) return;
    var btns = $$('[data-area]', root), cards = $$('[data-person]', root), count = $('[data-fac-count]', root);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.dataset.area, n = 0;
        btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        cards.forEach(function (c) { var ok = !a || c.dataset.person === a; c.hidden = !ok; if (ok) n++; });
        count.textContent = 'Showing ' + n + ' of ' + cards.length;
      });
    });
  }
  document.addEventListener('DOMContentLoaded', function () { initEvents(); initLectures(); initFaculty(); });
})();
