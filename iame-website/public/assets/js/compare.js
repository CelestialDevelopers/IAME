/* Programmes overview: comparison tool + "Which programme suits me?" quiz. */
(function () {
  'use strict';
  var U = window.IAMEUI, D = window.IAME;
  var $ = U.$, $$ = U.$$, inr = U.inr, esc = U.esc;
  var bySlug = {}; D.programmes.forEach(function (p) { bySlug[p.slug] = p; });

  // ── Comparison tool ────────────────────────────────────────────────────────
  function initCompare() {
    var pick = $('[data-cmp-pick]'), out = $('[data-cmp-out]'), msg = $('[data-cmp-msg]');
    if (!pick) return;
    var rows = [
      ['Level', function (p) { return p.level === 'PG' ? 'Postgraduate' : 'Undergraduate'; }],
      ['Duration', function (p) { return esc(p.duration); }],
      ['Degree', function (p) { return esc(p.degree) + '<br><span class="muted xsmall">' + esc(p.affiliation) + (p.approvals.length ? ' · ' + esc(p.approvals.map(function (a) { return a.split(',')[0]; }).join(' · ')) : '') + '</span>'; }],
      ['Eligibility', function (p) { return esc(p.eligibility.short) + (p.eligibility.short.indexOf('%') > -1 ? '' : ' (min. ' + p.eligibility.min + '%)') + (p.eligibility.entrance ? '<br><span class="muted xsmall">+ entrance score: ' + esc(p.eligibility.entrance.slice(0, 5).join(', ')) + '…</span>' : ''); }],
      ['Annual fee', function (p) { return '<b>' + inr(p.feePerYear) + '</b>'; }],
      ['Total course fee', function (p) { return inr(p.feeTotal); }],
      ['Seats', function (p) { return p.seats; }],
      ['Specialisations', function (p) { return p.specNames.length ? esc(p.specNames.join(', ')) : 'Final-year electives: ' + esc((p.ugElectives || []).join(', ')); }],
      ['Career paths', function (p) { return esc(p.roles.slice(0, 4).join(', ')); }],
      ['Hostel', function () { return 'Available, from ' + inr(D.addOns.hostelTriple.perYear) + '/yr incl. meals'; }],
      ['Scholarships', function () { return 'Up to 50% of tuition (4 schemes)'; }],
      ['Next intake', function (p) { return esc(p.nextIntake); }],
      ['', function (p) { return '<a class="btn btn--brand btn--sm" href="/programmes/' + p.slug + '/">View ' + esc(p.short) + '</a>'; }],
    ];
    function render() {
      var boxes = $$('input', pick), sel = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
      boxes.forEach(function (b) { b.disabled = !b.checked && sel.length >= 3; });
      if (sel.length < 2) { msg.textContent = 'Select at least two programmes to compare.'; out.hidden = true; return; }
      msg.textContent = sel.length >= 3 ? 'Maximum of three selected. Untick one to swap.' : '';
      out.hidden = false;
      var ps = sel.map(function (s) { return bySlug[s]; });
      out.innerHTML = '<table class="table cmp-table"><thead><tr><th scope="col"><span class="sr">Feature</span></th>' + ps.map(function (p) { return '<th scope="col">' + esc(p.name) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + ps.map(function (p) { return '<td>' + r[1](p) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }
    pick.addEventListener('change', function () { render(); U.track('compare_use'); });
    render();
  }

  // ── Quiz ───────────────────────────────────────────────────────────────────
  var Q = [
    { q: 'Where are you right now?', key: 'stage', opts: [
      ['ug', 'Finishing Class 12 / II PUC', 'Or just finished'],
      ['pg', 'Graduate or final-year student', 'Any bachelor’s degree'],
      ['pro', 'Working professional', 'With a bachelor’s degree'] ] },
    { q: 'What excites you most?', key: 'interest', opts: [
      ['money', 'Numbers, money and markets', ''],
      ['people', 'People, ideas and persuasion', ''],
      ['tech', 'Technology, data and AI', ''],
      ['global', 'Working across countries and cultures', ''] ] },
    { q: 'Where do you see yourself in five years?', key: 'goal', opts: [
      ['corp', 'Leading a team in a large company', ''],
      ['abroad', 'In a global role, or working abroad', ''],
      ['digital', 'Leading digital or AI projects', ''],
      ['finance', 'A finance, banking or tax career', ''],
      ['own', 'Running my own business', ''] ] },
    { q: 'What annual fee is comfortable for your family?', key: 'budget', opts: [
      ['low', 'Under ₹1.5 lakh', 'Before scholarships'],
      ['mid', '₹1.5 – 2.5 lakh', ''],
      ['high', 'Above ₹2.5 lakh', ''] ] },
  ];
  var W = { // score weights per answer
    interest: { money: { bcom: 3, 'corporate-mba': 2, bba: 1 }, people: { bba: 3, 'corporate-mba': 3 }, tech: { 'mba-ai-digital-transformation': 4, 'professional-mba': 2, bba: 1 }, global: { 'global-mba': 4, bba: 1 } },
    goal: { corp: { 'corporate-mba': 3, bba: 2 }, abroad: { 'global-mba': 3, bba: 1 }, digital: { 'mba-ai-digital-transformation': 3, 'professional-mba': 2, bba: 1 }, finance: { bcom: 3, 'corporate-mba': 1 }, own: { bba: 3, 'professional-mba': 3, 'corporate-mba': 2 } },
    budget: { low: { bcom: 2, bba: 1, 'professional-mba': 2, 'corporate-mba': 0 }, mid: { bba: 1, 'professional-mba': 3, 'corporate-mba': 2 }, high: { 'global-mba': 1, 'mba-ai-digital-transformation': 1 } },
  };
  var WHY = {
    'corporate-mba': 'You want to lead in a large organisation. The Corporate MBA builds exactly that, with live projects and a dual specialisation.',
    'global-mba': 'You’re drawn to international business. The Global MBA adds global modules, a foreign language and an overseas immersion.',
    'professional-mba': 'You want practical skills and a career-ready profile at a comfortable fee. The Professional MBA focuses on analytics, digital marketing and placement preparation.',
    'mba-ai-digital-transformation': 'You’re excited by technology. This MBA teaches you to lead AI and digital change, and no coding background is needed.',
    bba: 'You want a broad business foundation with lots of exposure. The BBA builds management basics, soft skills and leadership early.',
    bcom: 'You enjoy numbers and want a finance or accounting career. The B.Com is the classic route to banking, tax, CA/CMA or an MBA.',
  };
  function initQuiz() {
    var box = $('[data-quiz]'); if (!box) return;
    var step = 0, ans = {}, started = false;
    function radio(o, name, checked) {
      return '<label class="choice"><input type="radio" name="' + name + '" value="' + o[0] + '"' + (checked ? ' checked' : '') + '><span>' + esc(o[1]) + (o[2] ? '<small>' + esc(o[2]) + '</small>' : '') + '</span></label>';
    }
    function draw() {
      if (step >= Q.length) return result();
      var q = Q[step];
      box.innerHTML = '<div class="quiz__progress" aria-hidden="true"><span style="width:' + ((step) / Q.length * 100) + '%"></span></div>' +
        '<p class="wsub mt-16">Question ' + (step + 1) + ' of ' + Q.length + '</p><h3 class="quiz__q" tabindex="-1">' + esc(q.q) + '</h3>' +
        '<div class="choices" role="radiogroup" aria-label="' + esc(q.q) + '">' + q.opts.map(function (o) { return radio(o, q.key, ans[q.key] === o[0]); }).join('') + '</div>' +
        '<div class="quiz__nav">' + (step ? '<button type="button" class="btn btn--outline btn--sm" data-q-back>Back</button>' : '<span></span>') +
        '<button type="button" class="btn btn--brand btn--sm" data-q-next' + (ans[q.key] ? '' : ' disabled') + '>' + (step === Q.length - 1 ? 'See my match' : 'Next') + '</button></div>';
      $$('input', box).forEach(function (r) { r.addEventListener('change', function () { ans[q.key] = r.value; $('[data-q-next]', box).disabled = false; if (!started) { started = true; U.track('quiz_start'); } }); });
      $('[data-q-next]', box).addEventListener('click', function () { step++; draw(); var h = $('.quiz__q', box); if (h) h.focus(); });
      var back = $('[data-q-back]', box); if (back) back.addEventListener('click', function () { step--; draw(); });
    }
    function result() {
      var level = ans.stage === 'ug' ? 'UG' : 'PG';
      var pool = D.programmes.filter(function (p) { return p.level === level; });
      var score = {}; pool.forEach(function (p) { score[p.slug] = 0; });
      ['interest', 'goal', 'budget'].forEach(function (k) { var w = W[k][ans[k]] || {}; Object.keys(w).forEach(function (s) { if (s in score) score[s] += w[s]; }); });
      if (ans.stage === 'pro' && 'corporate-mba' in score) score['corporate-mba'] += 1;
      var ranked = pool.slice().sort(function (a, b) { return score[b.slug] - score[a.slug]; });
      var top = ranked[0], alt = ranked[1];
      U.track('quiz_complete', { result: top.slug });
      var budgetNote = (ans.budget === 'low' && top.feePerYear > 150000) ? '<p class="small mt-16"><b>On budget:</b> the annual fee is ' + inr(top.feePerYear) + ', but scholarships of up to 50% of tuition and education loans can bring it down. <a class="link" href="/scholarships/?programme=' + top.slug + '#calculator">Calculate your fee</a></p>' : '';
      box.innerHTML = '<div class="quiz__progress" aria-hidden="true"><span style="width:100%"></span></div>' +
        '<p class="wsub mt-16">Your best match</p><h3 class="quiz__q" tabindex="-1">' + esc(top.name) + '</h3>' +
        '<p>' + WHY[top.slug] + '</p>' +
        '<dl class="pcard__facts"><div><dt>Duration</dt><dd>' + top.years + ' years</dd></div><div><dt>Annual fee</dt><dd>' + inr(top.feePerYear) + '</dd></div><div><dt>Seats</dt><dd>' + top.seats + '</dd></div></dl>' +
        budgetNote +
        '<div class="btn-row mt-24"><a class="btn btn--brand" href="/programmes/' + top.slug + '/">Explore ' + esc(top.short) + '</a>' + (alt ? '<a class="btn btn--outline" href="/programmes/' + alt.slug + '/">Also consider: ' + esc(alt.short) + '</a>' : '') + '</div>' +
        '<button type="button" class="link mt-24" data-q-restart>Retake the quiz</button>';
      $('[data-q-restart]', box).addEventListener('click', function () { step = 0; ans = {}; draw(); });
      $('.quiz__q', box).focus();
    }
    draw();
  }

  document.addEventListener('DOMContentLoaded', function () { initCompare(); initQuiz(); });
})();
