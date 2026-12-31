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
  // There are two copies: one in the header's second row (wide screens) and a strip above the header (small
  // screens). CSS shows one of them, so each fills its loop only once it is visible and can be measured.
  function initTicker() {
    var items = announcementList();
    $$('[data-ticker]').forEach(function (root) { setupTicker(root, items); });
  }
  function setupTicker(root, items) {
    var track_ = $('[data-ticker-track]', root), viewport = $('[data-ticker-viewport]', root);
    if (!items.length) { root.hidden = true; return; }
    var once = items.map(function (a) { return itemHTML(a, false); }).join('');
    track_.innerHTML = once;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('is-static'); return; }
    function fill() {
      if (!viewport.clientWidth) return false;
      track_.innerHTML = once;
      // Repeat the set until it is wider than the viewport, then duplicate it for a seamless loop.
      var guard = 0;
      while (track_.scrollWidth < viewport.clientWidth * 1.2 && guard++ < 6) track_.innerHTML += items.map(function (a) { return itemHTML(a, true); }).join('');
      var setHTML = track_.innerHTML;
      track_.innerHTML = setHTML + setHTML.replace(/<li class="ticker__item">/g, '<li class="ticker__item" aria-hidden="true">').replace(/<a href/g, '<a tabindex="-1" href');
      var speed = window.innerWidth < 700 ? 45 : 60; // px per second, readable on mobile
      track_.style.setProperty('--ticker-dur', Math.max(18, (track_.scrollWidth / 2) / speed) + 's');
      track_.classList.add('is-running');
      return true;
    }
    // The observer reports once the page has been laid out, so measuring here does not force an extra layout at startup.
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { if (fill()) ro.disconnect(); });
      ro.observe(viewport);
    } else fill();
    var paused = false;
    // It stops while the pointer or keyboard focus is on it (CSS). A tap anywhere but a link stops or restarts it.
    viewport.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      paused = !paused; root.classList.toggle('is-paused', paused); track('ticker_toggle', { paused: paused });
    });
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

  // ── Header and navigation (layout after the MIT Sloan header; see the Header section of site.css) ──────────
  // At the top of the page the bar shows two rows. Once scrolled it folds into one row, and the menu button
  // swaps the admissions note for the main links in that row. Below 1101px the same button drops a
  // full-width panel down from under the bar instead.
  function initNav() {
    var hdr = $('[data-header]'); if (!hdr) return;
    var items = $$('[data-menu-item]', hdr);
    var toggle = $('[data-nav-toggle]', hdr), drawer = $('[data-drawer]'), bar = $('.hdr__bar', hdr);
    var desktop = window.matchMedia('(min-width: 1101px)');

    function closeAll(except) { items.forEach(function (li) { if (li !== except) { li.classList.remove('is-open'); $('button', li).setAttribute('aria-expanded', 'false'); } }); }
    items.forEach(function (li) {
      var b = $('button', li);
      b.addEventListener('click', function (e) { e.stopPropagation(); var open = !li.classList.contains('is-open'); closeAll(li); li.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open)); });
      li.addEventListener('mouseleave', function () { li.classList.remove('is-hushed'); if (li.classList.contains('is-open') && window.matchMedia('(hover: hover)').matches) { li.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); } });
      // A pick (a section, or the About Us link itself) closes the list, even with the pointer still over it.
      li.addEventListener('click', function (e) { if (e.target.closest('a')) { closeAll(); li.classList.add('is-hushed'); } });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('[data-menu-item]')) closeAll(); });

    function setToggle(open) { toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
    // Desktop, scrolled: the main links slide into the bar in place of the note.
    function setInline(open) {
      hdr.classList.toggle('is-menu', open); setToggle(open);
      if (!open) closeAll();
    }
    // Small screens: the panel hangs from the bottom of the bar, wherever the bar is on screen.
    function placePanel() { drawer.style.setProperty('--panel-top', Math.max(0, Math.round(bar.getBoundingClientRect().bottom)) + 'px'); }
    function setPanel(open) {
      if (!drawer) return;
      if (open) placePanel();
      drawer.hidden = !open; hdr.classList.toggle('is-open', open); setToggle(open);
      document.body.classList.toggle('no-scroll', open);
      $$('main, .endcta, .ftr').forEach(function (el) { el.inert = open; });
    }
    var panelOpen = function () { return drawer && !drawer.hidden; };
    // Keep the panel under the bar if the screen changes while it is open (a tablet turned): measure on resize,
    // and again once the bar has finished animating to its new height.
    window.addEventListener('resize', function () { if (panelOpen()) placePanel(); });
    bar.addEventListener('transitionend', function (e) { if (e.target === bar && e.propertyName === 'height' && panelOpen()) placePanel(); });

    // Keyboard presses arrive as clicks with detail 0: only then move focus into the menu.
    if (toggle) toggle.addEventListener('click', function (e) {
      var kb = e.detail === 0;
      if (desktop.matches) {
        var open = !hdr.classList.contains('is-menu'); setInline(open);
        // The links come before this button in the page, so take keyboard users to them.
        if (open && kb) { var first = $('.nav__link', hdr); if (first) first.focus({ preventScroll: true }); }
      } else {
        var o = !panelOpen(); setPanel(o);
        if (o && kb) { var f = $('a, summary', drawer); if (f) f.focus({ preventScroll: true }); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openItem = $('[data-menu-item].is-open', hdr);
      if (panelOpen()) { setPanel(false); toggle.focus(); }
      else if (openItem) { closeAll(); $('button', openItem).focus(); }
      else if (hdr.classList.contains('is-menu')) { setInline(false); toggle.focus(); }
    });
    // Following a link out of the menus puts the header back: on the same page (a section of About Us) nothing
    // else would close them. A link to the page already open (About Us, while on it) goes back to its top
    // instead of reloading it.
    function onNavLink(e) {
      var a = e.target.closest('a[href]'); if (!a) return;
      if (panelOpen()) setPanel(false);
      if (hdr.classList.contains('is-menu')) setInline(false);
      if (a.pathname !== location.pathname || a.hash || a.target || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) window.scrollTo(0, 0); else window.scrollTo({ top: 0, behavior: 'smooth' });
      if (location.hash) history.replaceState(history.state, '', a.pathname + location.search);
    }
    var hdrNav = $('#hdr-nav', hdr);
    if (hdrNav) hdrNav.addEventListener('click', onNavLink);
    if (drawer) drawer.addEventListener('click', onNavLink);

    var onChange = function () { closeAll(); if (panelOpen()) setPanel(false); setInline(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange); else if (desktop.addListener) desktop.addListener(onChange);

    // Fold the bar once the page scrolls. The <header> keeps its full height, so folding never moves the page.
    var scrolled = null;
    function check() {
      var s = window.scrollY > 40;
      if (s === scrolled) return;
      scrolled = s;
      hdr.classList.add('no-anim');
      hdr.classList.toggle('is-scrolled', s);
      if (!s && hdr.classList.contains('is-menu')) setInline(false);
      requestAnimationFrame(function () { requestAnimationFrame(function () { hdr.classList.remove('no-anim'); }); });
    }
    window.addEventListener('scroll', check, { passive: true }); requestAnimationFrame(check);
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
          if (wrap.classList.contains('field') && !wrap.querySelector(':scope > .err')) {
            var m = document.createElement('span'); m.className = 'err';
            m.textContent = el.validity.valueMissing ? (el.type === 'radio' ? 'Please choose one.' : el.type === 'file' ? 'Please add this file.' : 'This field is required.') : el.name === 'mobile' ? 'Enter a valid 10-digit mobile number.' : el.type === 'email' ? 'Enter a valid email address.' : 'Please check this field.';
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
            var a = document.createElement('a'); a.href = brochureHref || D.config.brochure; a.download = ''; document.body.appendChild(a); a.click(); a.remove();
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

  // Brochure: short lead form first (once per device), then the PDF the clicked link points to
  var brochureHref = '';
  function initBrochure() {
    var dlg = document.getElementById('brochure-dialog');
    if (!dlg || typeof dlg.showModal !== 'function') return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-brochure]'); if (!a) return;
      if (store.get('iame_brochure_ok', false)) { track('brochure_download'); return; }
      e.preventDefault(); brochureHref = a.getAttribute('href') || ''; dlg.showModal(); track('brochure_gate_open');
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

  // Programme pages: the mobile bar's Apply button pre-selects the programme, and a sticky Apply bar
  // follows the reader on larger screens once the hero has scrolled away.
  function initProgrammeApply() {
    var slug = document.body.getAttribute('data-apply-programme');
    if (slug) $$('[data-mbar-apply]').forEach(function (a) { a.href = '/apply/?programme=' + encodeURIComponent(slug); });
    var bar = $('[data-papply]'), hero = $('.phero, .slh');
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

  // ── Everything ready before the reader scrolls to it ───────────────────────
  // Pictures are marked lazy so the first screen comes up fast. Once it has, fetch all the others straight away, in page
  // order, rather than one by one as the reader reaches them. Then lay out the sections the browser has been skipping
  // (content-visibility, see site.css), one per idle moment, so scrolling has no work left to do.
  // On some networks an open connection to the host goes dead part-way through a visit, and every later request hangs.
  // So if pictures are waiting and none has arrived for a while, ask for them again from the site's other address, which
  // makes the browser open a new connection.
  function initWarmUp() {
    var net = navigator.connection || {};
    if (net.saveData || /2g/.test(net.effectiveType || '')) return; // leave these to load as they are reached
    var AT_ONCE = 8, QUIET = 4000;
    var backup = /(^|\.)iame\.edu\.in$/.test(location.hostname) ? 'https://iame-blond.vercel.app' : '';
    var started = false, waiting = [], loading = [], lastNews = 0, timer = 0;

    function settled(img) { return img.complete; }
    function next() {
      loading = loading.filter(function (img) { return !settled(img); });
      while (loading.length < AT_ONCE && waiting.length) {
        var img = waiting.shift();
        img.loading = 'eager';
        if (!settled(img)) { watch(img); loading.push(img); }
      }
      if (!loading.length) { clearInterval(timer); timer = 0; }
    }
    function watch(img) {
      function done() { img.removeEventListener('load', done); img.removeEventListener('error', failed); lastNews = Date.now(); next(); }
      function failed() { if (!rescue(img)) done(); }
      img.addEventListener('load', done);
      img.addEventListener('error', failed);
    }
    function rescue(img) {
      var path = (img.currentSrc || img.src).replace(location.origin, '');
      if (!backup || path.charAt(0) !== '/') return false; // nowhere else to ask, or asked there already
      if (img.parentNode && img.parentNode.nodeName === 'PICTURE') $$('source', img.parentNode).forEach(function (s) { s.remove(); });
      img.src = backup + path;
      return true;
    }
    function start() {
      if (started) return;
      started = true;
      lastNews = Date.now();
      var all = $$('img').filter(function (img) { return img.getAttribute('src') && !settled(img); });
      // pictures already asked for first, then the lazy ones in page order
      all.filter(function (img) { return img.loading !== 'lazy'; }).forEach(function (img) { watch(img); loading.push(img); });
      waiting = all.filter(function (img) { return img.loading === 'lazy'; });
      timer = setInterval(function () {
        if (document.hidden) { lastNews = Date.now(); return; }
        if (Date.now() - lastNews < QUIET) return;
        lastNews = Date.now();
        loading.forEach(rescue);
        // and stop trying the old connection for the rest
        while (waiting.length) { var img = waiting.shift(); rescue(img); img.loading = 'eager'; watch(img); loading.push(img); }
      }, 1000);
      next();
    }
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
    setTimeout(start, 4000); // the load event never comes if the connection dies before it

    var sections = null;
    function layOut() {
      if (sections) return;
      sections = $$('#main > *').filter(function (s) { return getComputedStyle(s).contentVisibility === 'auto'; });
      var idle = window.requestIdleCallback || function (f) { setTimeout(f, 50); };
      idle(function one() { var s = sections.shift(); if (!s) return; s.style.contentVisibility = 'visible'; idle(one, { timeout: 500 }); }, { timeout: 500 });
    }
    ['pointermove', 'touchstart', 'wheel', 'keydown', 'scroll'].forEach(function (e) { window.addEventListener(e, layOut, { passive: true, once: true }); });
    window.addEventListener('load', function () { setTimeout(layOut, 2500); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initWarmUp();
    initCountdown(); initTicker(); initCritical(); initNav(); initTabs(); initLeadForms(); initBrochure(); initTracking();
    initProgrammeApply(); initMotion(); initDialogs(); initLightbox();
  });
})();
