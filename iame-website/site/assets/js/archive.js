/* Announcements archive: re-renders from the admin-managed list when one exists in this browser. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME, $ = U.$, esc = U.esc;
  document.addEventListener('DOMContentLoaded', function () {
    var list = U.store.get('iame_announcements', null); if (!list) return;
    var t = U.todayISO();
    var fmt = function (iso) { return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
    var row = function (a) {
      return '<li><time datetime="' + esc(a.start) + '">' + fmt(a.start) + '</time><span class="tag tag--' + String(a.label).toLowerCase().replace(/[^a-z]+/g, '-') + '"' + (a.color ? ' style="--tag:' + esc(a.color) + '"' : '') + '>' + esc(a.label) + '</span>' +
        (a.link ? '<a href="' + esc(a.link) + '">' + esc(a.text) + '</a>' : '<span>' + esc(a.text) + '</span>') + '</li>';
    };
    var newestFirst = function (a, b) { return String(b.start).localeCompare(String(a.start)); };
    $('[data-archive-live]').innerHTML = list.filter(function (a) { return a.start <= t && a.end >= t; }).sort(newestFirst).map(row).join('') || '<li class="muted">No current announcements.</li>';
    $('[data-archive-past]').innerHTML = list.filter(function (a) { return a.end < t; }).sort(newestFirst).map(row).join('') || '<li class="muted">No past announcements.</li>';
  });
})();
