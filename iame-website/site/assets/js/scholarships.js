/* Scholarships page: finder + fee-after-scholarship calculator. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME;
  var $ = U.$, $$ = U.$$, inr = U.inr, esc = U.esc;
  var bySlug = {}; D.programmes.forEach(function (p) { bySlug[p.slug] = p; });
  var tuitionOf = function (p) { var t = p.fees.filter(function (f) { return /tuition/i.test(f.label); })[0]; return t ? t.amount : 0; };
  var CHECK = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

  // ── B. Finder ──────────────────────────────────────────────────────────────
  function initFinder() {
    var root = $('[data-finder]'); if (!root) return;
    var out = $('[data-finder-out]', root), used = false;
    function run() {
      var f = root.querySelector('form');
      var p = bySlug[f.programme.value], pct = parseFloat(f.pct.value), cat = f.cat.value, income = f.income.value;
      var sports = $$('[name="sport"]:checked', f).map(function (x) { return x.value; });
      if (!used && (p || !isNaN(pct))) { used = true; U.track('scholarship_finder_use'); }
      if (!p) { out.innerHTML = '<p class="muted">Choose a programme to see matching scholarships.</p>'; return; }
      var tuition = tuitionOf(p), m = [];
      if (!isNaN(pct)) {
        var tier = pct >= 90 ? [50, '90% and above'] : pct >= 80 ? [25, '80 – 89.99%'] : pct >= 70 ? [10, '70 – 79.99%'] : null;
        if (tier) m.push({ name: 'Academic Excellence', pct: tier[0], why: 'Merit tier: ' + tier[1] + ' in your qualifying exam' });
      }
      if (sports.length) {
        var best = sports.indexOf('national') > -1 ? [40, 'National / international level'] : sports.indexOf('state') > -1 ? [25, 'State level'] : [10, 'District / university level'];
        m.push({ name: 'Sports', pct: best[0], why: best[1] + ', with certificates from the last 3 years' });
      }
      if (f.single.checked) m.push({ name: 'Single Parent', pct: 20, why: 'With proof of single-parent status' });
      if (f.defence.checked) m.push({ name: 'Ex-Army / Police Family', pct: 25, why: 'With your parent’s service certificate or ex-servicemen ID' });
      m.sort(function (a, b) { return b.pct - a.pct; });

      var html = '';
      if (m.length) {
        var top = m[0], save = tuition * top.pct / 100;
        html += '<p class="small muted">Estimated saving with the highest match</p><p class="money">' + inr(save) + '<small style="font-family:var(--sans);font-size:.9rem;color:var(--muted)"> / year</small></p>' +
          '<p class="small mt-8">That is ' + inr(save * p.years) + ' over ' + p.years + ' years on ' + esc(p.name) + ' tuition of ' + inr(tuition) + '/yr.</p><div class="mt-24">' +
          m.map(function (x, i) {
            return '<div class="match">' + CHECK + '<div><b>' + esc(x.name) + (i === 0 ? ' <span class="pill pill--ok">Best</span>' : '') + '</b><p>' + esc(x.why) + '</p></div><span class="match__amt">' + x.pct + '%<br><span class="xsmall muted">' + inr(tuition * x.pct / 100) + '/yr</span></span></div>';
          }).join('') + '</div>' +
          (m.length > 1 ? '<p class="xsmall muted mt-8">You receive one IAME scholarship: the highest one.</p>' : '') +
          '<button type="button" class="btn btn--brand btn--sm mt-24" data-to-calc="' + p.slug + '|' + top.pct + '">See my fee after this scholarship</button>';
      } else {
        html += '<div class="result result--warn" style="margin-top:0"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg><div><b>No IAME scholarship matches yet</b><p>' +
          (isNaN(pct) ? 'Enter your percentage to check the Academic Excellence scholarship.' : 'Academic Excellence starts at 70%. Taking the free Merit Scholarship Test can help, and a counsellor can check other options.') + '</p></div></div>';
      }
      var lowIncome = income === 'lt1' || income === 'lt2_5';
      if (lowIncome || (cat !== 'gen' && income !== 'gt8')) {
        html += '<div class="note mt-24"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg><div><b>You may also qualify for government scholarships.</b> Post-matric schemes on <a href="https://ssp.postmatric.karnataka.gov.in/" target="_blank" rel="noopener">SSP Karnataka</a> and the <a href="https://scholarships.gov.in/" target="_blank" rel="noopener">National Scholarship Portal</a> depend on category and family income. They can be combined with an IAME scholarship, and our scholarship desk helps you apply.</div></div>';
      }
      out.innerHTML = html;
      var b = $('[data-to-calc]', out);
      if (b) b.addEventListener('click', function () { var v = b.dataset.toCalc.split('|'); setCalc(v[0], v[1]); document.getElementById('calculator').scrollIntoView(); });
    }
    root.addEventListener('input', run); root.addEventListener('change', run);
  }

  // ── C. Calculator ──────────────────────────────────────────────────────────
  var calcForm, calcOut;
  function setCalc(slug, pct) {
    if (!calcForm) return;
    if (slug && bySlug[slug]) calcForm.programme.value = slug;
    if (pct != null) { var opt = $$('option', calcForm.sch).filter(function (o) { return o.value === String(pct); })[0]; if (opt) calcForm.sch.value = opt.value; }
    renderCalc();
  }
  function renderCalc() {
    var p = bySlug[calcForm.programme.value], s = parseFloat(calcForm.sch.value) || 0;
    var tuition = tuitionOf(p), saving = tuition * s / 100;
    var annual = p.feePerYear - saving;
    var addons = 0, rows = '';
    if (calcForm.hostel.checked) { addons += D.addOns.hostel.perYear; rows += '<div class="money-row"><span>Hostel (twin sharing, meals)</span><b>+ ' + inr(D.addOns.hostel.perYear) + '</b></div>'; }
    if (calcForm.transport.checked) { addons += D.addOns.transport.perYear; rows += '<div class="money-row"><span>Transport</span><b>+ ' + inr(D.addOns.transport.perYear) + '</b></div>'; }
    var yearly = annual + addons, total = yearly * p.years + (calcForm.hostel.checked ? D.addOns.caution.amount : 0);
    calcOut.innerHTML =
      '<p class="small muted">You pay per year</p><p class="money">' + inr(yearly) + '</p>' +
      '<div class="mt-24">' +
      '<div class="money-row"><span>Programme fee (' + esc(p.short) + ')</span><b>' + inr(p.feePerYear) + '</b></div>' +
      (s ? '<div class="money-row is-save"><span>Scholarship: ' + s + '% of tuition (' + inr(tuition) + ')</span><b>− ' + inr(saving) + '</b></div>' : '') +
      rows +
      '<div class="money-row"><span><b>Per semester</b></span><b>' + inr(yearly / 2) + '</b></div>' +
      '<div class="money-row"><span><b>Monthly</b>, if spread over 12 months (e.g. bank EMI)</span><b>≈ ' + inr(yearly / 12) + '</b></div>' +
      '<div class="money-row"><span><b>Total for ' + p.years + ' years</b>' + (calcForm.hostel.checked ? ' (incl. ' + inr(D.addOns.caution.amount) + ' refundable deposit)' : '') + '</span><b>' + inr(total) + '</b></div>' +
      (s ? '<div class="money-row is-save"><span>You save over the course</span><b>' + inr(saving * p.years) + '</b></div>' : '') +
      '</div><p class="xsmall muted mt-16">Scholarships are renewed yearly if conditions are met. University fees are set by Bangalore University and may change slightly each year.</p>' +
      '<div class="btn-row mt-24"><a class="btn btn--brand btn--sm" href="/apply/?programme=' + p.slug + '" data-track="apply_click">Apply for ' + esc(p.short) + '</a><a class="link" href="#loans">Need a loan?</a></div>';
  }
  function initCalc() {
    var root = $('[data-calc]'); if (!root) return;
    calcForm = root.querySelector('form'); calcOut = $('[data-calc-out]', root);
    calcForm.addEventListener('change', function () { renderCalc(); U.track('fee_calculator_use'); });
    var q = new URLSearchParams(location.search).get('programme');
    setCalc(q, null);
    var finderProg = $('[data-finder] [name="programme"]'); if (q && finderProg && bySlug[q]) finderProg.value = q;
  }

  document.addEventListener('DOMContentLoaded', function () { initCalc(); initFinder(); });
})();
