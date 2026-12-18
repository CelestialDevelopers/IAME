/* IAME: site-wide behaviour. Vanilla JS, no dependencies. */
(function () {
  'use strict';
  var D = window.IAME || {};
  var cfg = D.config || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ── Helpers exposed to page scripts ────────────────────────────────────────
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var todayISO = function () { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = {
    get: function (k, f) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } },
  };

  // Analytics: GA4/GTM-ready dataLayer events (Brief §10: form starts/completions, clicks, finder use)
  window.dataLayer = window.dataLayer || [];
  function track(event, params) {
    var payload = Object.assign({ event: event, page: location.pathname }, params || {});
    window.dataLayer.push(payload);
    var log = store.get('iame_events', []); log.push(Object.assign({ t: Date.now() }, payload)); store.set('iame_events', log.slice(-200));
  }

  // Lead capture: always kept locally; also POSTed if config.leadEndpoint is set
  // (for example a Google Apps Script web app that writes to a Sheet and emails admissions).
  function submitLead(kind, data) {
    var lead = Object.assign({ kind: kind, at: new Date().toISOString(), page: location.pathname, source: document.referrer || 'direct' }, data);
    var leads = store.get('iame_leads', []); leads.push(lead); store.set('iame_leads', leads);
    track('lead_submit', { lead_kind: kind, programme: data.programme || '' });
    if (cfg.leadEndpoint) {
      return fetch(cfg.leadEndpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(lead) })
        .then(function () { return lead; }, function () { return lead; });
    }
    return Promise.resolve(lead);
  }

  window.IAMEUI = { $: $, $$: $$, todayISO: todayISO, inr: inr, esc: esc, store: store, track: track, submitLead: submitLead, validate: validate };

  // ── Announcement ticker (Brief §5.1) ───────────────────────────────────────
  function announcementList() {
    var list = store.get('iame_announcements', null) || D.announcements || [];
    var t = todayISO();
    return list
      .filter(function (a) { return (!a.start || a.start <= t) && (!a.end || a.end >= t); })
      .map(function (a, i) { return Object.assign({ _i: i }, a); })
      .sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || a._i - b._i; });
  }
  var tagCls = function (l) { return 'tag tag--' + String(l || 'notice').toLowerCase().replace(/[^a-z]+/g, '-'); };
  function itemHTML(a, hidden) {
    var style = a.color ? ' style="--tag:' + esc(a.color) + '"' : '';
    var text = a.link ? '<a href="' + esc(a.link) + '"' + (hidden ? ' tabindex="-1"' : '') + '>' + esc(a.text) + '</a>' : '<span>' + esc(a.text) + '</span>';
    return '<li class="ticker__item"' + (hidden ? ' aria-hidden="true"' : '') + '><span class="' + tagCls(a.label) + '"' + style + '>' + esc(a.label) + '</span>' + text + '</li>';
  }
  function initTicker() {
    var root = $('[data-ticker]'); if (!root) return;
    var track_ = $('[data-ticker-track]', root), viewport = $('[data-ticker-viewport]', root), btn = $('[data-ticker-toggle]', root);
    var items = announcementList();
    if (!items.length) { root.hidden = true; return; }
    var once = items.map(function (a) { return itemHTML(a, false); }).join('');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { root.classList.add('is-static'); track_.innerHTML = once; return; }
    track_.innerHTML = once;
    // Repeat the set until it is wider than the viewport, then duplicate it for a seamless loop.
    var guard = 0;
    while (track_.scrollWidth < viewport.clientWidth * 1.2 && guard++ < 6) track_.innerHTML += items.map(function (a) { return itemHTML(a, true); }).join('');
    var setHTML = track_.innerHTML;
    track_.innerHTML = setHTML + setHTML.replace(/<li class="ticker__item">/g, '<li class="ticker__item" aria-hidden="true">').replace(/<a href/g, '<a tabindex="-1" href');
    var speed = window.innerWidth < 700 ? 45 : 60; // px per second, readable on mobile
    track_.style.setProperty('--ticker-dur', Math.max(18, (track_.scrollWidth / 2) / speed) + 's');
    track_.classList.add('is-running');
    var paused = false;
    function setPaused(p) { paused = p; root.classList.toggle('is-paused', p); btn.setAttribute('aria-pressed', String(p)); btn.setAttribute('aria-label', p ? 'Play announcements' : 'Pause announcements'); }
    btn.addEventListener('click', function () { setPaused(!paused); track('ticker_toggle', { paused: paused }); });
    viewport.addEventListener('touchstart', function () { setPaused(true); }, { passive: true });
  }

  // Critical announcement → dismissible banner (used rarely)
  function initCritical() {
    var box = $('[data-critical]'); if (!box) return;
    var crit = announcementList().filter(function (a) { return a.critical; })[0];
    if (!crit) return;
    var dismissed = store.get('iame_dismissed', []);
    if (dismissed.indexOf(crit.id) !== -1) return;
    box.innerHTML = '<div class="container critical__in"><span class="' + tagCls(crit.label) + '" style="--tag:rgba(255,255,255,.22)">' + esc(crit.label) + '</span><span>' + esc(crit.text) +
      (crit.link ? ' <a href="' + esc(crit.link) + '">Details</a>' : '') + '</span><button type="button" class="critical__close" aria-label="Dismiss announcement"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>';
    box.hidden = false;
    $('.critical__close', box).addEventListener('click', function () { box.hidden = true; dismissed.push(crit.id); store.set('iame_dismissed', dismissed); });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  function initNav() {
    var items = $$('[data-menu-item]');
    function closeAll(except) { items.forEach(function (li) { if (li !== except) { li.classList.remove('is-open'); $('button', li).setAttribute('aria-expanded', 'false'); } }); }
    items.forEach(function (li) {
      var b = $('button', li);
      b.addEventListener('click', function (e) { e.stopPropagation(); var open = !li.classList.contains('is-open'); closeAll(li); li.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open)); });
      li.addEventListener('mouseleave', function () { if (li.classList.contains('is-open') && window.matchMedia('(hover: hover)').matches) { li.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); } });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('[data-menu-item]')) closeAll(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var open = $('[data-menu-item].is-open'); closeAll(); if (open) $('button', open).focus(); } });

    var drawer = $('[data-drawer]'), opener = $('[data-drawer-open]');
    if (!drawer || !opener) return;
    function setDrawer(open) {
      drawer.hidden = !open; opener.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('no-scroll', open);
      if (open) $('[data-drawer-close]', drawer).focus(); else opener.focus();
    }
    opener.addEventListener('click', function () { setDrawer(true); });
    $('[data-drawer-close]', drawer).addEventListener('click', function () { setDrawer(false); });
    drawer.addEventListener('click', function (e) { if (e.target === drawer) setDrawer(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) setDrawer(false); });
  }

  // ── Tabs (generic, ARIA, arrow keys) ───────────────────────────────────────
  function initTabs() {
    $$('[data-tabs]').forEach(function (root) {
      var tabs = $$('[role="tab"]', root).filter(function (t) { return t.closest('[data-tabs]') === root; });
      function select(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
          var p = document.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on;
        });
        if (focus) tab.focus();
        root.dispatchEvent(new CustomEvent('tabchange', { detail: { tab: tab } }));
      }
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { select(t); });
        t.addEventListener('keydown', function (e) {
          var k = e.key, n = null;
          if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
          if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
          if (k === 'Home') n = tabs[0]; if (k === 'End') n = tabs[tabs.length - 1];
          if (n) { e.preventDefault(); select(n, true); }
        });
      });
    });
  }

  // ── Forms ──────────────────────────────────────────────────────────────────
  function validate(form) {
    var ok = true, first = null;
    $$('.err', form).forEach(function (e) { e.remove(); });
    $$('.is-invalid', form).forEach(function (e) { e.classList.remove('is-invalid'); });
    $$('input, select, textarea', form).forEach(function (el) {
      if (el.disabled || el.closest('[hidden]')) return;
      var valid = el.checkValidity();
      if (el.name === 'mobile' && el.value) { var digits = el.value.replace(/\D/g, ''); valid = valid && digits.length >= 10 && digits.length <= 12; }
      if (!valid) {
        ok = false; first = first || el;
        var wrap = el.closest('.field') || el.closest('.check');
        if (wrap) {
          wrap.classList.add('is-invalid');
          if (wrap.classList.contains('field')) {
            var m = document.createElement('span'); m.className = 'err';
            m.textContent = el.validity.valueMissing ? 'This field is required.' : el.name === 'mobile' ? 'Enter a valid 10-digit mobile number.' : el.type === 'email' ? 'Enter a valid email address.' : 'Please check this field.';
            wrap.appendChild(m);
          }
        }
      }
    });
    if (first) first.focus();
    return ok;
  }
  function formData(form) {
    var o = {};
    new FormData(form).forEach(function (v, k) { if (v instanceof File) return; o[k] = o[k] ? [].concat(o[k], v) : v; });
    return o;
  }
  function initLeadForms() {
    $$('[data-lead-form]').forEach(function (form) {
      var kind = form.getAttribute('data-lead-form'), started = false;
      form.addEventListener('input', function () { if (!started) { started = true; track('form_start', { form: kind }); } }, { once: true });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = $('[data-form-msg]', form);
        if (!validate(form)) { msg.className = 'form-msg is-err'; msg.textContent = 'Please fix the highlighted fields.'; return; }
        var data = formData(form), btn = $('button[type="submit"]', form);
        btn.disabled = true;
        submitLead(kind, data).then(function () {
          btn.disabled = false;
          track('form_complete', { form: kind });
          if (kind === 'brochure') {
            store.set('iame_brochure_ok', true);
            msg.className = 'form-msg is-ok'; msg.textContent = 'Thank you! Your download is starting.';
            var a = document.createElement('a'); a.href = D.config.brochure; a.download = ''; document.body.appendChild(a); a.click(); a.remove();
            track('brochure_download');
            setTimeout(function () { var d = form.closest('dialog'); if (d && d.open) d.close(); msg.textContent = ''; msg.className = 'form-msg'; form.reset(); }, 1800);
          } else {
            msg.className = 'form-msg is-ok';
            msg.textContent = 'Thank you, ' + (data.name || '').split(' ')[0] + '. Our admissions team will call you within one working day. You can also WhatsApp us now.';
            form.reset();
          }
        });
      });
    });
  }

  // Brochure: short lead form first (once per device), then the PDF
  function initBrochure() {
    var dlg = document.getElementById('brochure-dialog');
    if (!dlg || typeof dlg.showModal !== 'function') return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-brochure]'); if (!a) return;
      if (store.get('iame_brochure_ok', false)) { track('brochure_download'); return; }
      e.preventDefault(); dlg.showModal(); track('brochure_gate_open');
      var first = $('input', dlg); if (first) first.focus();
    });
    $$('[data-dialog-close]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  // Every click on [data-track] is logged with the page it happened on; Apply Now clicks also carry
  // where on the page the button sits (header, sticky bar, after fees…), so IAME can see which pages drive applications.
  function initTracking() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-track]'); if (!el) return;
      var p = { label: (el.textContent || '').trim().slice(0, 60) };
      if (el.getAttribute('data-where')) p.where = el.getAttribute('data-where');
      track(el.getAttribute('data-track'), p);
    });
  }

  // Sticky header that shrinks slightly once the page scrolls (Navigation brief §2.2)
  function initHeader() {
    var hdr = $('[data-header]'); if (!hdr) return;
    var on = false;
    function check() { var s = window.scrollY > 24; if (s !== on) { on = s; hdr.classList.toggle('is-scrolled', s); } }
    window.addEventListener('scroll', check, { passive: true }); check();
  }

  // Programme pages: the mobile bar's Apply button pre-selects the programme, and a sticky Apply bar
  // follows the reader on larger screens once the hero has scrolled away.
  function initProgrammeApply() {
    var slug = document.body.getAttribute('data-apply-programme');
    if (slug) $$('[data-mbar-apply]').forEach(function (a) { a.href = '/apply/?programme=' + encodeURIComponent(slug); });
    var bar = $('[data-papply]'), hero = $('.phero');
    if (!bar || !hero || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (en) { bar.hidden = en[0].isIntersecting; document.body.classList.toggle('papply-on', !en[0].isIntersecting); }).observe(hero);
  }

  // Subtle motion (brief §12.1): fade-ins and counters, skipped entirely for reduced-motion users.
  function initMotion() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var reveals = $$('.reveal'), counters = $$('[data-count]');
    if (reduce || !('IntersectionObserver' in window)) { reveals.forEach(function (el) { el.classList.add('is-in'); }); return; }
    document.documentElement.classList.add('js-motion');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return; co.unobserve(en.target);
        var el = en.target, raw = el.getAttribute('data-count'), to = +raw, t0 = null, dur = 900;
        var dec = (raw.split('.')[1] || '').length; // keep decimals such as 6.5
        function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(step); }
        el.textContent = '0'; requestAnimationFrame(step);
      });
    }, { threshold: .4 });
    counters.forEach(function (el) { co.observe(el); });
  }

  // Generic dialogs: <button data-dialog-open="id"> opens <dialog id>. Used for leadership and faculty profiles.
  function initDialogs() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dialog-open]'); if (!b) return;
      var d = document.getElementById(b.getAttribute('data-dialog-open'));
      if (d && typeof d.showModal === 'function') { d.showModal(); track('profile_open', { id: d.id }); }
    });
    $$('dialog').forEach(function (d) {
      if (d.id === 'brochure-dialog') return;
      $$('[data-dialog-close]', d).forEach(function (x) { x.addEventListener('click', function () { d.close(); }); });
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    });
    var h = location.hash.slice(1), card = h && document.getElementById(h);
    if (card && card.querySelector('[data-dialog-open]')) card.classList.add('is-target');
  }

  // Lightbox for galleries: links inside [data-lightbox] (or [data-lightbox-single]) open full size, with arrows and Esc.
  function initLightbox() {
    var groups = $$('[data-lightbox]'), singles = $$('[data-lightbox-single]');
    if ((!groups.length && !singles.length) || typeof HTMLDialogElement !== 'function') return;
    var dlg = document.createElement('dialog'); dlg.className = 'lightbox'; dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lightbox__btn lightbox__close" aria-label="Close">×</button><button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous photo">‹</button><button type="button" class="lightbox__btn lightbox__next" aria-label="Next photo">›</button>';
    document.body.appendChild(dlg);
    var img = $('img', dlg), cap = $('figcaption', dlg), list = [], idx = 0;
    function show(i) { idx = (i + list.length) % list.length; var a = list[idx], im = $('img', a); img.src = a.getAttribute('href'); img.alt = im ? im.alt : ''; cap.textContent = (im && im.alt) || ''; $('.lightbox__prev', dlg).hidden = $('.lightbox__next', dlg).hidden = list.length < 2; }
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-lightbox] a[href$=".jpg"], [data-lightbox] a[href$=".webp"], [data-lightbox] a[href$=".png"], a[data-lightbox-single]'); if (!a) return;
      e.preventDefault();
      var g = a.closest('[data-lightbox]');
      list = g ? $$('a[href$=".jpg"], a[href$=".webp"], a[href$=".png"]', g).filter(function (x) { return !x.closest('[hidden]'); }) : [a];
      show(list.indexOf(a)); dlg.showModal(); track('gallery_open');
    });
    $('.lightbox__close', dlg).addEventListener('click', function () { dlg.close(); });
    $('.lightbox__prev', dlg).addEventListener('click', function () { show(idx - 1); });
    $('.lightbox__next', dlg).addEventListener('click', function () { show(idx + 1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
  }

  // Countdown chips: whole days to a date (a static number, no ticking animation)
  function initCountdown() {
    $$('[data-countdown]').forEach(function (el) {
      var t = new Date(el.getAttribute('data-countdown') + 'T23:59:59'), d = Math.floor((t - new Date()) / 864e5);
      if (d >= 0) { el.textContent = d; return; }
      el.textContent = '0';
      var card = el.closest('.hud__card'), lbl = card && card.querySelector('[data-countdown-label]');
      if (lbl) lbl.textContent = 'Round 1 closed · Round 2 open';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCountdown(); initTicker(); initCritical(); initNav(); initTabs(); initLeadForms(); initBrochure(); initTracking();
    initHeader(); initProgrammeApply(); initMotion(); initDialogs(); initLightbox();
  });
})();
