/* Apply online: 3-step wizard (7 short screens), save & resume, reference number. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME;
  var $ = U.$, $$ = U.$$, esc = U.esc;
  var DRAFT = 'iame_app_draft', LAST = 6;
  var form, screens, cur = 1, enquirySent = false;
  var bySlug = {}; D.programmes.forEach(function (p) { bySlug[p.slug] = p; });

  function data() {
    var o = {}, files = {};
    $$('input, select, textarea', form).forEach(function (el) {
      if (!el.name) return;
      if (el.type === 'file') { if (el.files.length) files[el.name] = Array.prototype.map.call(el.files, function (f) { return f.name; }); return; }
      if (el.type === 'checkbox') {
        var group = $$('[name="' + el.name + '"]', form);
        if (group.length > 1) { o[el.name] = group.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); }
        else o[el.name] = el.checked;
        return;
      }
      o[el.name] = el.value;
    });
    o._files = files;
    return o;
  }
  function restore(o) {
    Object.keys(o).forEach(function (k) {
      if (k === '_files') return;
      var els = $$('[name="' + k + '"]', form); if (!els.length) return;
      if (els[0].type === 'checkbox') {
        if (Array.isArray(o[k])) els.forEach(function (e) { e.checked = o[k].indexOf(e.value) > -1; });
        else els[0].checked = !!o[k];
      } else if (els[0].type !== 'file') els[0].value = o[k];
    });
  }
  function saveDraft() { U.store.set(DRAFT, { screen: cur, data: data(), enquirySent: enquirySent, at: Date.now() }); }

  function level() { var p = bySlug[form.programme.value]; return p ? p.level : 'UG'; }
  function applyConditions() {
    var d = data(), lv = level(), sch = d.scholarships || [];
    $$('[data-level]', form).forEach(function (b) { b.hidden = b.dataset.level !== lv; });
    var specWrap = $('[data-spec-wrap]', form);
    specWrap.hidden = lv !== 'PG';
    $$('optgroup', specWrap).forEach(function (g) { var on = g.dataset.for === form.programme.value; g.hidden = !on; g.disabled = !on; });
    var only = { PG: lv === 'PG', sch: sch.length > 0, single: sch.indexOf('single-parent') > -1, global: form.programme.value === 'global-mba' };
    $$('[data-only]', form).forEach(function (el) { el.hidden = !only[el.dataset.only]; });
    var hint = $('[data-sch-hint]', form);
    if (hint) hint.textContent = sch.map(function (id) { var s = D.scholarships.filter(function (x) { return x.id === id; })[0]; return s ? s.short + ': ' + s.docs[0] : ''; }).join(' · ');
  }

  function show(n, focus) {
    cur = n;
    screens.forEach(function (s) { s.hidden = +s.dataset.screen !== n; });
    var step = n === 7 ? 4 : +$('[data-screen="' + n + '"]', form).dataset.step;
    $$('[data-wstep]').forEach(function (li) {
      var k = +li.dataset.wstep;
      li.classList.toggle('is-current', k === step); li.classList.toggle('is-done', k < step);
      if (k === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      $('.n', li).innerHTML = k < step ? '✓' : k;
    });
    $('[data-wprog]').style.width = Math.min(100, (n / 7) * 100) + '%';
    $('[data-back]', form).hidden = n === 1 || n === 7;
    $('[data-save]', form).hidden = n === 1 || n === 7;
    $('[data-wnav]', form).hidden = n === 7;
    $('[data-next]', form).innerHTML = n === LAST ? 'Submit application' : 'Save & continue <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
    var msg = $('[data-form-msg]', form); msg.textContent = ''; msg.className = 'form-msg';
    applyConditions();
    if (focus) { var h = $('[data-screen="' + n + '"] h2', form); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } form.scrollIntoView({ block: 'start' }); }
  }

  // Top-of-page admission journey: step 1 ("Apply") is in progress while the form is open,
  // and turns green once the application is submitted (Navigation brief §10.1).
  function markJourney(submitted) {
    $$('.journey-top .tracker').forEach(function (ol) {
      $$('.tracker__step', ol).forEach(function (li, i) {
        li.classList.toggle('is-done', submitted && i === 0);
        li.classList.toggle('is-now', submitted ? i === 1 : i === 0);
      });
    });
  }

  function refNo() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    var buf = new Uint32Array(6); (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < 6; i++) s += chars[buf[i] % chars.length];
    return 'IAME27-' + s;
  }

  function submit() {
    var d = data(), ref = refNo(), p = bySlug[d.programme];
    var record = { ref: ref, at: new Date().toISOString(), name: d.name, mobile: (d.mobile || '').replace(/\D/g, '').slice(-10), email: d.email, programme: d.programme, programmeName: p ? p.name : d.programme, hostel: d.hostel, scholarships: d.scholarships || [], status: 'submitted' };
    var apps = U.store.get('iame_applications', []); apps.push(record); U.store.set('iame_applications', apps);
    var lead = Object.assign({}, d, { ref: ref }); delete lead.passport; delete lead.income; // sensitive fields are not sent with the lead
    U.submitLead('application', lead);
    U.track('application_submit', { programme: d.programme });
    localStorage.removeItem(DRAFT);
    $('[data-c-name]', form).textContent = (d.name || '').split(' ')[0];
    $('[data-c-ref]', form).textContent = ref;
    $('[data-c-status]', form).href = '/application-status/?ref=' + encodeURIComponent(ref);
    $('[data-c-ack]', form).innerHTML = D.config.leadEndpoint
      ? 'We’ve sent an acknowledgement to <b>' + esc(d.email) + '</b> and to WhatsApp on <b>' + esc(d.mobile) + '</b>.'
      : 'Please <b>save or print this page</b> as your acknowledgement. Our admissions team will confirm on WhatsApp (<b>' + esc(d.mobile) + '</b>) within one working day.';
    var rows = [['Programme', record.programmeName], ['Applicant', d.name], ['Mobile', d.mobile], ['Email', d.email], ['Hostel', d.hostel || '-'], ['Scholarships requested', (d.scholarships || []).length ? d.scholarships.map(function (id) { var s = D.scholarships.filter(function (x) { return x.id === id; })[0]; return s ? s.short : id; }).join(', ') : 'None'], ['Payment reference', d.txn], ['Submitted', new Date().toLocaleString('en-IN')]];
    $('[data-c-summary]', form).innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    markJourney(true);
    show(7, true);
  }

  function next() {
    var section = $('[data-screen="' + cur + '"]', form), msg = $('[data-form-msg]', form);
    if (!U.validate(section)) { msg.className = 'form-msg is-err'; msg.textContent = 'Please complete the highlighted fields.'; return; }
    if (cur === 1 && !enquirySent) {
      var d = data();
      U.submitLead('application_enquiry', { name: d.name, mobile: d.mobile, email: d.email, city: d.city, programme: d.programme });
      enquirySent = true;
    }
    U.track('application_step', { screen: cur });
    if (cur === LAST) { submit(); return; }
    show(cur + 1, true);
    saveDraft();
  }

  document.addEventListener('DOMContentLoaded', function () {
    form = $('[data-apply]'); if (!form) return;
    screens = $$('[data-screen]', form);
    var q = new URLSearchParams(location.search).get('programme');
    if (q && bySlug[q]) form.programme.value = q;

    var draft = U.store.get(DRAFT, null);
    if (draft && draft.data && draft.data.name) {
      var banner = $('[data-resume]'); banner.hidden = false;
      $('[data-resume-go]').addEventListener('click', function () { restore(draft.data); enquirySent = !!draft.enquirySent; banner.hidden = true; show(Math.min(draft.screen || 1, LAST), true); });
      $('[data-resume-reset]').addEventListener('click', function () { localStorage.removeItem(DRAFT); banner.hidden = true; form.reset(); if (q && bySlug[q]) form.programme.value = q; show(1, true); });
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); next(); });
    $('[data-back]', form).addEventListener('click', function () { show(Math.max(1, cur - 1), true); saveDraft(); });
    $('[data-save]', form).addEventListener('click', function () {
      saveDraft();
      var msg = $('[data-form-msg]', form); msg.className = 'form-msg is-ok';
      msg.textContent = 'Saved on this device. Come back to this page any time to resume. (Uploaded files need to be re-attached.)';
    });
    form.addEventListener('change', function (e) { if (['programme', 'scholarships'].indexOf(e.target.name) > -1) applyConditions(); });
    form.addEventListener('input', function () { U.track('form_start', { form: 'application' }); }, { once: true });
    markJourney(U.store.get('iame_applications', []).length > 0);
    show(1, false);
  });
})();
