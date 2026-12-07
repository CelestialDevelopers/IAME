/* Announcement manager (Brief §5.1): add, edit, reorder, delete, schedule, pin, critical, export/import. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME, $ = U.$, $$ = U.$$, esc = U.esc;
  var KEY = 'iame_announcements';
  var SVG = function (p) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var I = { up: SVG('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'), down: SVG('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'), edit: SVG('<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'), del: SVG('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>'), pin: SVG('<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>') };
  var list, editing = null, filter = 'all';

  var load = function () { return U.store.get(KEY, null) || JSON.parse(JSON.stringify(D.announcements)); };
  var save = function () { U.store.set(KEY, list); };
  var status = function (a) { var t = U.todayISO(); return a.start > t ? 'scheduled' : a.end < t ? 'expired' : 'live'; };
  var fmt = function (iso) { return iso ? new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'; };

  function render() {
    var box = $('[data-a-list]');
    var rows = list.map(function (a, i) { return { a: a, i: i, s: status(a) }; }).filter(function (r) { return filter === 'all' || r.s === filter; });
    if (!rows.length) { box.innerHTML = '<div class="empty">No announcements here.</div>'; return; }
    box.innerHTML = rows.map(function (r) {
      var a = r.a, i = r.i;
      var pill = r.s === 'live' ? '<span class="pill pill--ok">Live</span>' : r.s === 'scheduled' ? '<span class="pill">Scheduled</span>' : '<span class="pill">Expired</span>';
      return '<div class="arow' + (r.s === 'expired' ? ' is-expired' : '') + '">' +
        '<span class="tag tag--' + String(a.label).toLowerCase().replace(/[^a-z]+/g, '-') + '"' + (a.color ? ' style="--tag:' + esc(a.color) + '"' : '') + '>' + esc(a.label) + '</span>' +
        '<div><b style="color:var(--ink)">' + esc(a.text) + '</b><div class="arow__meta">' + pill + '<span>' + fmt(a.start) + ' → ' + fmt(a.end) + '</span>' + (a.pinned ? '<span>📌 Pinned</span>' : '') + (a.critical ? '<span>⚠ Critical banner</span>' : '') + (a.link ? '<span>→ ' + esc(a.link) + '</span>' : '') + '</div></div>' +
        '<div class="arow__acts">' +
        '<button type="button" class="iconbtn" data-act="up" data-i="' + i + '" aria-label="Move up"' + (i === 0 ? ' disabled' : '') + '>' + I.up + '</button>' +
        '<button type="button" class="iconbtn" data-act="down" data-i="' + i + '" aria-label="Move down"' + (i === list.length - 1 ? ' disabled' : '') + '>' + I.down + '</button>' +
        '<button type="button" class="iconbtn" data-act="pin" data-i="' + i + '" aria-label="' + (a.pinned ? 'Unpin' : 'Pin to front') + '" aria-pressed="' + !!a.pinned + '">' + I.pin + '</button>' +
        '<button type="button" class="iconbtn" data-act="edit" data-i="' + i + '" aria-label="Edit">' + I.edit + '</button>' +
        '<button type="button" class="iconbtn" data-act="del" data-i="' + i + '" aria-label="Delete">' + I.del + '</button>' +
        '</div></div>';
    }).join('');
  }

  function openForm(a) {
    var f = $('[data-a-form]'); f.hidden = false; editing = a ? list.indexOf(a) : null;
    $('[data-a-form-title]').textContent = a ? 'Edit announcement' : 'New announcement';
    var t = U.todayISO(), in30 = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
    f.text.value = a ? a.text : ''; f.link.value = a ? a.link || '' : ''; f.label.value = a ? a.label : 'New';
    f.useColor.checked = !!(a && a.color); f.color.value = (a && a.color) || '#1D4C9A';
    f.start.value = a ? a.start : t; f.end.value = a ? a.end : in30;
    f.pinned.checked = !!(a && a.pinned); f.critical.checked = !!(a && a.critical);
    $('[data-form-msg]', f).textContent = ''; f.text.focus();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('[data-admin]')) return;
    list = load(); render();
    var f = $('[data-a-form]');
    $('[data-a-new]').addEventListener('click', function () { openForm(null); });
    $('[data-a-cancel]').addEventListener('click', function () { f.hidden = true; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('[data-form-msg]', f);
      if (!U.validate(f)) return;
      if (f.end.value < f.start.value) { msg.className = 'form-msg is-err'; msg.textContent = 'End date must be on or after the start date.'; return; }
      var item = { id: editing != null ? list[editing].id : 'a' + Date.now(), text: f.text.value.trim(), link: f.link.value.trim(), label: f.label.value, color: f.useColor.checked ? f.color.value : '', start: f.start.value, end: f.end.value, pinned: f.pinned.checked, critical: f.critical.checked };
      if (editing != null) list[editing] = item; else list.unshift(item);
      save(); render(); f.hidden = true;
    });
    $('[data-a-list]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var i = +b.dataset.i, act = b.dataset.act, a = list[i];
      if (act === 'up' && i > 0) { list.splice(i - 1, 0, list.splice(i, 1)[0]); }
      if (act === 'down' && i < list.length - 1) { list.splice(i + 1, 0, list.splice(i, 1)[0]); }
      if (act === 'pin') a.pinned = !a.pinned;
      if (act === 'edit') { openForm(a); return; }
      if (act === 'del' && confirm('Delete “' + a.text + '”?')) list.splice(i, 1);
      save(); render();
    });
    $$('[data-a-filter]').forEach(function (b) { b.addEventListener('click', function () { filter = b.dataset.aFilter; $$('[data-a-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render(); }); });
    $('[data-a-export]').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'announcements.json'; a.click(); URL.revokeObjectURL(a.href);
    });
    $('[data-a-import]').addEventListener('change', function (e) {
      var file = e.target.files[0]; if (!file) return;
      file.text().then(function (txt) {
        try { var data = JSON.parse(txt); if (!Array.isArray(data)) throw new Error('not a list'); list = data; save(); render(); alert('Imported ' + data.length + ' announcements.'); }
        catch (err) { alert('That file is not a valid announcements export.'); }
      });
    });
    $('[data-a-reset]').addEventListener('click', function () { if (confirm('Reset to the default announcements? Your changes in this browser will be lost.')) { localStorage.removeItem(KEY); list = load(); render(); } });
  });
})();
