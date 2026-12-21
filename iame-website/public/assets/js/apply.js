/* Apply online: 5 short steps, autosave & resume, application number issued before payment. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME;
  var $ = U.$, $$ = U.$$, esc = U.esc;
  var DRAFT = 'iame_app_draft', LAST = 5, DONE = 6;
  var form, screens, cur = 1, ref = '', enquirySent = false, saveTimer;
  var bySlug = {}; D.programmes.forEach(function (p) { bySlug[p.slug] = p; });
  var schById = {}; D.scholarships.forEach(function (s) { schById[s.id] = s; });

  // ── Reading and restoring the form ───────────────────────────────────────
  function val(name) {
    var els = $$('[name="' + name + '"]', form); if (!els.length) return '';
    if (els[0].type === 'radio') { var on = els.filter(function (x) { return x.checked; })[0]; return on ? on.value : ''; }
    return els[0].value;
  }
  function data() {
    var o = {};
    $$('input, select, textarea', form).forEach(function (el) {
      if (!el.name || el.type === 'file') return;
      if (el.type === 'radio') { if (el.checked) o[el.name] = el.value; else if (!(el.name in o)) o[el.name] = ''; return; }
      if (el.type === 'checkbox') {
        var group = $$('[name="' + el.name + '"]', form);
        o[el.name] = group.length > 1 ? group.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }) : el.checked;
        return;
      }
      o[el.name] = el.value;
    });
    return o;
  }
  function restore(o) {
    Object.keys(o).forEach(function (k) {
      var els = $$('[name="' + k + '"]', form); if (!els.length || els[0].type === 'file') return;
      if (els[0].type === 'radio') els.forEach(function (e) { e.checked = e.value === o[k]; });
      else if (els[0].type === 'checkbox') {
        if (Array.isArray(o[k])) els.forEach(function (e) { e.checked = o[k].indexOf(e.value) > -1; });
        else els[0].checked = !!o[k];
      } else els[0].value = o[k];
    });
  }
  function saveDraft() {
    if (cur === DONE) return;
    U.store.set(DRAFT, { screen: cur, data: data(), ref: ref, enquirySent: enquirySent, at: Date.now() });
    var s = $('[data-saved]', form); if (s) s.textContent = 'Saved on this device';
  }

  // ── Conditional fields ───────────────────────────────────────────────────
  function level() { var p = bySlug[val('programme')]; return p ? p.level : 'UG'; }
  function applyConditions() {
    var lv = level(), prog = val('programme'), pay = val('payMethod');
    var sch = $$('[name="scholarships"]', form).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
    $$('[data-level]', form).forEach(function (b) { b.hidden = b.dataset.level !== lv; });
    var specWrap = $('[data-spec-wrap]', form);
    specWrap.hidden = lv !== 'PG';
    $$('optgroup', specWrap).forEach(function (g) { var on = g.dataset.for === prog; g.hidden = !on; g.disabled = !on; });
    var only = {
      exam: lv === 'PG' && !!form.exam.value, sch: sch.length > 0, single: sch.indexOf('single-parent') > -1, global: prog === 'global-mba',
      sbi: pay === 'sbi', upi: pay === 'upi', later: pay === 'later', paid: pay === 'sbi' || pay === 'upi',
    };
    $$('[data-only]', form).forEach(function (el) { el.hidden = !only[el.dataset.only]; });
    $('[data-ms-hint]', form).textContent = lv === 'PG' ? 'all degree semesters' : 'Class 10 & 12';
    var hint = $('[data-sch-hint]', form);
    if (hint) hint.textContent = sch.map(function (id) { var s = schById[id]; return s ? s.short + ': ' + s.docs[0] : ''; }).join(' · ');
  }

  // ── Application number (issued after step 1, so it can go on the payment) ─
  function newRef() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    var buf = new Uint32Array(6); (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < 6; i++) s += chars[buf[i] % chars.length];
    return 'IAME27-' + s;
  }
  function paintRef() {
    $$('[data-ref]', form).forEach(function (el) { el.textContent = ref || 'IAME27-······'; });
    var a = $('[data-upi-link]', form);
    if (a) a.href = 'upi://pay?pa=' + encodeURIComponent(form.dataset.upi) + '&pn=' + encodeURIComponent(form.dataset.payee) +
      '&am=' + form.dataset.fee + '&cu=INR&tn=' + encodeURIComponent((ref + ' ' + val('name')).trim().slice(0, 50));
  }

  // ── Navigation ───────────────────────────────────────────────────────────
  function show(n, focus) {
    cur = n;
    screens.forEach(function (s) { s.hidden = +s.dataset.screen !== n; });
    $$('[data-wstep]', form).forEach(function (li) {
      var k = +li.dataset.wstep;
      li.classList.toggle('is-current', k === n); li.classList.toggle('is-done', k < n);
      if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    $('[data-wprog]', form).style.width = (n >= DONE ? 100 : ((n - 1) / (LAST - 1)) * 100) + '%';
    form.classList.toggle('is-done', n === DONE);
    $('[data-back]', form).hidden = n === 1 || n === DONE;
    $('[data-wnav]', form).hidden = n === DONE;
    $('[data-next]', form).innerHTML = n === LAST ? 'Submit application' : 'Continue <svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
    var msg = $('[data-form-msg]', form); msg.textContent = ''; msg.className = 'form-msg';
    applyConditions(); paintRef();
    if (focus) {
      var h = $('[data-screen="' + n + '"] h2', form); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      var top = form.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.4) form.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }

  // Journey tracker below the form: "Apply" is in progress until submitted, then done.
  function markJourney(submitted) {
    $$('#journey .tracker').forEach(function (ol) {
      $$('.tracker__step', ol).forEach(function (li, i) {
        li.classList.toggle('is-done', submitted && i === 0);
        li.classList.toggle('is-now', submitted ? i === 1 : i === 0);
      });
    });
  }

  function submit() {
    var d = data(), p = bySlug[d.programme], pay = d.payMethod;
    var record = { ref: ref, at: new Date().toISOString(), name: d.name, mobile: (d.mobile || '').replace(/\D/g, '').slice(-10), email: d.email, programme: d.programme, programmeName: p ? p.name : d.programme, hostel: d.hostel, scholarships: d.scholarships || [], payment: pay === 'later' ? 'pending' : 'reported', status: 'submitted' };
    var apps = U.store.get('iame_applications', []); apps.push(record); U.store.set('iame_applications', apps);
    var lead = Object.assign({}, d, { ref: ref, contactConsent: true }); delete lead.passport; delete lead.income; // sensitive fields are not sent with the lead
    U.submitLead('application', lead);
    U.track('application_submit', { programme: d.programme, payment: pay });
    localStorage.removeItem(DRAFT);
    $('[data-c-name]', form).textContent = (d.name || '').split(' ')[0];
    $('[data-c-status]', form).href = '/application-status/?ref=' + encodeURIComponent(ref);
    $('[data-c-ack]', form).innerHTML = (D.config.leadEndpoint
      ? 'We’ve sent an acknowledgement to <b>' + esc(d.email) + '</b> and to WhatsApp on <b>' + esc(d.mobile) + '</b>.'
      : 'Save this page as your acknowledgement. We’ll confirm on WhatsApp (<b>' + esc(d.mobile) + '</b>) within one working day.') +
      (pay === 'later' ? ' <b>Fee pending:</b> we’ll send you a payment reminder.' : '');
    var rows = [['Programme', record.programmeName], ['Applicant', d.name], ['Mobile', d.mobile], ['Email', d.email],
      ['Scholarships', (d.scholarships || []).length ? d.scholarships.map(function (id) { return schById[id] ? schById[id].short : id; }).join(', ') : 'None'],
      ['Payment', pay === 'later' ? 'Pending' : (pay === 'upi' ? 'UPI' : 'SBI Collect') + ' · ' + d.txn]];
    $('[data-c-summary]', form).innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    $('[data-resume]').hidden = true;
    markJourney(true);
    show(DONE, true);
  }

  function next() {
    var section = $('[data-screen="' + cur + '"]', form), msg = $('[data-form-msg]', form);
    if (!U.validate(section)) { msg.className = 'form-msg is-err'; msg.textContent = 'Just a few fields left to fill on this step.'; return; }
    if (cur === 1) {
      if (!ref) ref = newRef();
      if (!enquirySent) {
        var d = data();
        U.submitLead('application_enquiry', { ref: ref, name: d.name, mobile: d.mobile, email: d.email, programme: d.programme, contactConsent: true });
        enquirySent = true;
      }
    }
    U.track('application_step', { screen: cur });
    if (cur === LAST) { submit(); return; }
    show(cur + 1, true);
    saveDraft();
  }

  // Fixing a field clears its error, and the banner once nothing is left to fix.
  function clearError(t) {
    var f = t.closest('.field.is-invalid, .check.is-invalid');
    if (f && (t.type === 'radio' || t.type === 'file' || t.type === 'checkbox' ? (t.type !== 'checkbox' || t.checked) : t.value)) {
      f.classList.remove('is-invalid'); var er = $(':scope > .err', f); if (er) er.remove();
    }
    var msg = $('[data-form-msg]', form);
    if (msg.classList.contains('is-err') && !$('.is-invalid', $('[data-screen="' + cur + '"]', form))) { msg.textContent = ''; msg.className = 'form-msg'; }
  }

  function copy(btn) {
    var text = btn.dataset.copy === 'ref' ? ref : form.dataset.upi;
    if (!text) return;
    var done = function () { var t = btn.innerHTML; btn.textContent = 'Copied'; btn.classList.add('is-ok'); setTimeout(function () { btn.innerHTML = t; btn.classList.remove('is-ok'); }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {}); else done();
  }

  document.addEventListener('DOMContentLoaded', function () {
    form = $('[data-apply]'); if (!form) return;
    screens = $$('[data-screen]', form);
    var q = new URLSearchParams(location.search).get('programme');
    function preselect() { if (q && bySlug[q]) { var r = $('[name="programme"][value="' + q + '"]', form); if (r) r.checked = true; } }
    preselect();

    // Resume automatically; offer "Start over" instead of asking first.
    var draft = U.store.get(DRAFT, null), start = 1;
    if (draft && draft.data && draft.data.name) {
      restore(draft.data); ref = draft.ref || ''; enquirySent = !!draft.enquirySent;
      start = Math.min(draft.screen || 1, LAST);
      if (start > 1 && !ref) start = 1;
      $('[data-resume]').hidden = false;
    }
    $('[data-resume-reset]').addEventListener('click', function () {
      localStorage.removeItem(DRAFT); $('[data-resume]').hidden = true;
      form.reset(); ref = ''; enquirySent = false; preselect();
      $$('.ap-drop', form).forEach(function (l) { l.classList.remove('is-filled'); });
      $('[data-saved]', form).textContent = '';
      show(1, true);
    });

    form.addEventListener('submit', function (e) { e.preventDefault(); next(); });
    $('[data-back]', form).addEventListener('click', function () { show(Math.max(1, cur - 1), true); saveDraft(); });
    form.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (b) copy(b); });
    form.addEventListener('change', function (e) {
      var t = e.target;
      if (t.type === 'file') {
        var wrap = t.closest('.ap-drop'), label = $('[data-drop-t]', wrap), n = t.files.length;
        wrap.classList.toggle('is-filled', n > 0);
        label.textContent = n === 0 ? (t.multiple ? 'Choose files' : 'Choose a file') : n === 1 ? t.files[0].name : n + ' files selected';
      }
      clearError(t);
      if (['programme', 'scholarships', 'exam', 'payMethod'].indexOf(t.name) > -1) { applyConditions(); paintRef(); }
    });
    form.addEventListener('input', function (e) { clearError(e.target); clearTimeout(saveTimer); saveTimer = setTimeout(saveDraft, 500); });
    form.addEventListener('change', function () { clearTimeout(saveTimer); saveTimer = setTimeout(saveDraft, 300); });
    form.addEventListener('input', function () { U.track('form_start', { form: 'application' }); }, { once: true });
    markJourney(U.store.get('iame_applications', []).length > 0);
    show(start, false);
  });
})();
