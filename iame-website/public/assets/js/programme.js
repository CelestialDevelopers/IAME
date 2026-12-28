/* Programme page widgets: eligibility checker and fee infographic. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME;
  var $ = U.$, $$ = U.$$, inr = U.inr;
  var I = {
    ok: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    warn: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    bad: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
    info: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  };

  // ── C. Eligibility checker ─────────────────────────────────────────────────
  function initElig() {
    var root = $('[data-elig]'); if (!root) return;
    var out = $('[data-elig-out]', root);
    var level = root.dataset.level, min = +root.dataset.min, minRes = +root.dataset.minRes;
    var slug = ($('[data-fee]') || {}).dataset ? $('[data-fee]').dataset.slug : '';
    var applyLink = '<a class="link" href="/apply/?programme=' + slug + '">Start your application →</a>';
    function render(kind, title, lines) {
      out.className = 'result result--' + kind;
      out.innerHTML = I[kind] + '<div><b>' + title + '</b>' + (lines.length === 1 ? '<p>' + lines[0] + '</p>' : '<ul>' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>') + '</div>';
    }
    var used = false;
    function check() {
      var q = $('[name="qual"]', root).value, pctRaw = $('[name="pct"]', root).value, cat = $('[name="cat"]', root).value;
      var testEl = $('[name="test"]', root), hasTest = testEl ? testEl.value === 'yes' : true;
      var need = cat === 'res' ? minRes : min, pct = parseFloat(pctRaw);
      if (!used) { used = true; U.track('eligibility_check_use', { level: level }); }
      if (level === 'PG') {
        if (q === 'diploma' || q === 'twelve') return render('bad', 'A bachelor’s degree is needed for an MBA', ['You need a 3- or 4-year bachelor’s degree with at least ' + need + '%.', 'Good news: you may be eligible for our <a class="link" href="/programmes/bba/">BBA</a> or <a class="link" href="/programmes/bcom/">B.Com</a>.']);
        if (isNaN(pct)) return render('info', 'Enter your aggregate percentage', ['Use the percentage on your latest marksheet. If you have a CGPA, multiply by 9.5.']);
        if (q === 'final') {
          if (pct >= need) return render('warn', 'Check these conditions: you can apply now', ['You’re admitted provisionally. Your final results must show at least ' + need + '%.', hasTest ? 'Keep your entrance scorecard ready.' : 'You’ll also need a valid entrance score (PGCET, KMAT, MAT, CMAT, CAT, XAT or GMAT).', applyLink]);
          return render('warn', 'Check these conditions', ['Your current aggregate is below ' + need + '%. You need at least ' + need + '% in your final results.', 'Talk to a counsellor about how this works: <a class="link" href="#enquire">request a call</a>.']);
        }
        if (pct < need) return render('bad', 'Not eligible yet', ['The minimum is ' + need + '% aggregate' + (cat === 'res' ? ' for SC/ST/Category-1 candidates' : '') + '. You entered ' + pct + '%.', 'If your category qualifies for relaxation, change the category above. Otherwise, <a class="link" href="#enquire">talk to a counsellor</a> about other options.']);
        if (!hasTest) return render('warn', 'Eligible on marks: one more step', ['Your marks meet the ' + need + '% minimum.', 'You also need a valid entrance score (PGCET, KMAT, MAT, CMAT, CAT, XAT or GMAT). Apply now and our counsellors will guide you to the next test date.', applyLink]);
        return render('ok', 'You are eligible', ['Your degree, marks and entrance score meet the requirements.', 'Next: application, then GD and personal interview.', applyLink]);
      }
      // UG
      if (q === 'ten') return render('bad', 'Class 12 / II PUC is needed', ['You need to pass Class 12 / II PUC (any stream) with at least ' + need + '%. You can apply in the year you appear.']);
      if (isNaN(pct)) return render('info', 'Enter your aggregate percentage', [q === 'appearing' ? 'Use your Class 11 / I PUC or pre-board percentage as an estimate.' : 'Use the aggregate on your Class 12 / II PUC marksheet.']);
      if (q === 'appearing') return render('warn', 'Check these conditions: you can apply now', ['You’re admitted provisionally. Your Class 12 results must show at least ' + need + '%.', 'Scores of 70%+ may qualify for an Academic Excellence scholarship.', applyLink]);
      if (pct < need) return render('bad', 'Not eligible yet', ['The minimum is ' + need + '% aggregate' + (cat === 'res' ? ' for SC/ST/Category-1 candidates' : '') + '. You entered ' + pct + '%.', '<a class="link" href="#enquire">Talk to a counsellor</a> about supplementary-exam results and other options.']);
      if (q === 'diploma') return render('warn', 'Likely eligible: check these conditions', ['A 3-year diploma is accepted if your board certifies equivalence to Class 12.', 'You’ll need a Bangalore University eligibility certificate; we help you get it.', applyLink]);
      var extra = pct >= 70 ? 'With ' + pct + '%, you may qualify for an Academic Excellence scholarship. <a class="link" href="/scholarships/#finder">Check now</a>' : 'Next: a short aptitude test and counselling session.';
      return render('ok', 'You are eligible', ['Your Class 12 / II PUC result meets the ' + need + '% minimum.', extra, applyLink]);
    }
    $$('select, input', root).forEach(function (el) { el.addEventListener('input', check); el.addEventListener('change', check); });
  }

  // ── F. Fee infographic ─────────────────────────────────────────────────────
  var COLORS = ['#0E1A2B', '#C8A96A', '#7F6226', '#5C6B82', '#D9CBB0'];
  var ADD = { hostel: '#8C5A3C', transport: '#2E6B5E' };
  function initFee() {
    var root = $('[data-fee]'); if (!root) return;
    var p = D.programmes.filter(function (x) { return x.slug === root.dataset.slug; })[0]; if (!p) return;
    var period = ($('[data-period][aria-pressed="true"]', root) || { dataset: { period: 'year' } }).dataset.period;
    var mult = function () { return period === 'sem' ? 0.5 : period === 'total' ? p.years : 1; };
    var labels = { year: 'per year', sem: 'per semester', total: 'total for ' + p.years + ' years' };
    function render() {
      var m = mult();
      var rows = p.fees.map(function (f, i) { return { label: f.label, amount: f.amount * m, color: COLORS[i % COLORS.length] }; });
      $$('[data-addon]', root).forEach(function (cb) {
        if (cb.checked) { var a = D.addOns[cb.dataset.addon]; rows.push({ label: a.label, amount: a.perYear * m, color: ADD[cb.dataset.addon] }); }
      });
      var total = rows.reduce(function (s, r) { return s + r.amount; }, 0);
      $('[data-fee-total]', root).innerHTML = inr(total) + '<small>' + labels[period] + '</small>';
      $('[data-fee-bar]', root).innerHTML = rows.map(function (r) { return '<span style="width:' + (r.amount / total * 100).toFixed(2) + '%;background:' + r.color + '"></span>'; }).join('');
      $('[data-fee-legend]', root).innerHTML = rows.map(function (r) { return '<li><span class="dot" style="background:' + r.color + '"></span><span>' + U.esc(r.label) + '</span><b>' + inr(r.amount) + '</b></li>'; }).join('') +
        ($('[data-addon="hostel"]', root).checked && period === 'total' ? '<li><span class="dot" style="background:transparent;border:1px solid #D3C6AE"></span><span>Caution deposit (refundable, one-time)</span><b>' + inr(D.addOns.caution.amount) + '</b></li>' : '');
    }
    $$('[data-period]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        period = b.dataset.period;
        $$('[data-period]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        render(); U.track('fee_toggle', { period: period });
      });
    });
    $$('[data-addon]', root).forEach(function (cb) { cb.addEventListener('change', render); });
  }

  document.addEventListener('DOMContentLoaded', function () { initElig(); initFee(); });
})();
