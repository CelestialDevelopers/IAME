import { icon } from '../icons.mjs';
import { site, programmes, journey, keyDates, placementYears, placementStories, recruiters, addOns, scholarships, inr } from '../data.mjs';
import { esc, head, pageHero, crumbs, tracker, faq, faqLd, programmeCard, logoWall, noteBox, fmtDate, BUILD_DATE, applyBtn, applyNudge, waLink } from '../layout.mjs';
import { storiesBlock } from './home.mjs';
import corporateMbaPage from './corporate.mjs';

// Light-theme fee palette (kept in step with programme.js)
const feeColors = ['#0E1A2B', '#C8A96A', '#7F6226', '#5C6B82', '#D9CBB0'];

const diffLinks = {
  sparkles: '/about/#crest', heart: '/placements/#training', briefcase: '/about/#faculty', target: '/events/#archive',
  plane: '/student-life/international-trips/', globe: '#journey', cpu: '#journey', shield: '#journey', wallet: '#journey',
  users: '/about/#faculty', award: '/student-life/clubs-and-fests/', graduationCap: '/student-life/#voices',
};

const PROGS = ['Programs', '/programmes/'];

function seatRing(p) {
  const r = 64, c = 2 * Math.PI * r, filled = p.seatsFilled / p.seats, left = p.seats - p.seatsFilled;
  return `
<div class="card">
  <p class="eyebrow">Seat availability</p>
  <div class="seat">
    <div class="ring" role="img" aria-label="${left} of ${p.seats} seats remaining">
      <svg viewBox="0 0 150 150"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7F6226"/><stop offset="1" stop-color="#C8A96A"/></linearGradient></defs><circle cx="75" cy="75" r="${r}" fill="none" stroke="#E8E0D0" stroke-width="10"/><circle cx="75" cy="75" r="${r}" fill="none" stroke="url(#ringGrad)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(c * filled).toFixed(1)} ${c.toFixed(1)}"/></svg>
      <div class="ring__c"><b>${left}</b><span>SEATS LEFT</span></div>
    </div>
    <div>
      <h3 class="h3">${left <= p.seats * 0.4 ? 'Limited seats: apply early' : 'Seats are filling up'}</h3>
      <ul class="seat__legend mt-16">
        <li><span class="dot" style="background:linear-gradient(135deg,#7F6226,#C8A96A)"></span>${p.seatsFilled} seats offered</li>
        <li><span class="dot" style="background:#E8E0D0"></span>${left} seats open</li>
        <li><span class="dot" style="background:transparent;border:1px solid #D3C6AE"></span>Total intake: <b>${p.seats}</b></li>
      </ul>
      <p class="xsmall muted mt-16">Updated by the admissions office · as of ${fmtDate(BUILD_DATE)}</p>
    </div>
  </div>
</div>`;
}

function eligibilityChecker(p) {
  const isPG = p.level === 'PG';
  const quals = isPG
    ? [['degree', 'Bachelor’s degree (3 or 4 years)'], ['final', 'Final-year student, results awaited'], ['diploma', 'Diploma only'], ['twelve', 'Class 12 / PUC only']]
    : [['twelve', 'Class 12 / II PUC, passed'], ['appearing', 'Class 12 / II PUC, appearing this year'], ['diploma', '3-year diploma after Class 10'], ['ten', 'Class 10 only']];
  return `
<div class="card" data-elig data-level="${p.level}" data-min="${p.eligibility.min}" data-min-res="${p.eligibility.minReserved}">
  <p class="eyebrow">Eligibility checker</p>
  <h3 class="h3">Am I eligible for the ${esc(p.short)}?</h3>
  <div class="elig__grid">
    <label class="field"><span>Your qualification</span><select name="qual">${quals.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>
    <label class="field"><span>Aggregate %</span><input name="pct" type="number" min="0" max="100" step="0.1" inputmode="decimal" placeholder="e.g. 62"></label>
    <label class="field"><span>Category</span><select name="cat"><option value="gen">General / OBC</option><option value="res">SC / ST / Cat-1 (Karnataka)</option></select></label>
    ${isPG ? `<label class="field" style="grid-column:1/-1"><span>Entrance exam score</span><select name="test"><option value="yes">I have a valid score (${p.eligibility.entrance.slice(0, 4).join(', ')}…)</option><option value="no">Not yet</option></select></label>` : ''}
  </div>
  <div class="result" data-elig-out aria-live="polite">${icon('info')}<div><b>Enter your percentage</b><p>We’ll tell you instantly whether you’re eligible.</p></div></div>
  <details class="mt-16 small"><summary class="link" style="cursor:pointer">Full eligibility criteria</summary>
    <div class="prose mt-8">
      ${isPG
        ? `<p>A bachelor’s degree of at least three years from a university recognised by UGC, with a minimum of <b>${p.eligibility.min}%</b> aggregate (<b>${p.eligibility.minReserved}%</b> for SC/ST/Category-1 candidates of Karnataka). Final-year students may apply and are admitted provisionally, subject to meeting the minimum when results are declared.</p><p>A valid score in one of these entrance tests is required: ${p.eligibility.entrance.join(', ')}. Candidates also take part in IAME’s group discussion and personal interview.</p>`
        : `<p>Pass in Class 12 / II PUC (any stream) or an equivalent exam recognised by Bangalore University, with a minimum of <b>${p.eligibility.min}%</b> aggregate (<b>${p.eligibility.minReserved}%</b> for SC/ST/Category-1 candidates of Karnataka). Students from other state or national boards need an eligibility certificate from Bangalore University; our admissions team helps with this.</p><p>A three-year diploma after Class 10 may be accepted if the board certifies equivalence.</p>`}
      <p>Reservation follows Government of Karnataka and Bangalore University rules.</p>
    </div>
  </details>
</div>`;
}

function learningJourney(p) {
  return `
<div data-journey data-tabs>
  <div class="journey__rail" role="tablist" aria-label="Semesters">
    ${p.journey.map((j, i) => `<button class="journey__btn" role="tab" id="jt-${i}" aria-controls="jp-${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}><span class="jdot">${j.isBreak ? icon('briefcase', 'ic-sm') : (j.sem.match(/\d+/) || [''])[0]}</span><span class="jl">${esc(j.sem)}</span><span class="js">${j.isBreak ? `${8} weeks` : `${j.subjects.length} subjects`}</span></button>`).join('')}
  </div>
  ${p.journey.map((j, i) => `
  <div class="journey__panel" role="tabpanel" id="jp-${i}" aria-labelledby="jt-${i}" ${i ? 'hidden' : ''}>
    <div class="card">
      <p class="wsub">${esc(j.sem)} · ${j.isBreak ? 'Internship' : 'Core subjects'}</p>
      <ul class="subjects">${j.subjects.map((s) => `<li>${icon('check', 'ic-sm')}${esc(s)}</li>`).join('')}</ul>
    </div>
    <div class="card card--paper kv">
      <div>${icon('target')}<p><b>Project</b><span>${esc(j.project)}</span></p></div>
      <div>${icon('sparkles')}<p><b>Skill modules</b><span>${esc(j.skill)}</span></p></div>
    </div>
  </div>`).join('')}
  <div class="btn-row mt-24">
    <a class="btn btn--outline" href="/assets/docs/syllabus-${p.slug}.pdf" download data-track="syllabus_download">${icon('download')} Full semester-wise syllabus (PDF)</a>
    <span class="xsmall muted">Subjects follow the Bangalore University curriculum and may be revised by the university.</span>
  </div>
</div>`;
}

function specExplorer(p) {
  if (!p.specDetails.length) {
    return `<div class="card"><p class="eyebrow">Final-year electives</p><h3 class="h3">Choose your direction in Year 3</h3><p class="muted mt-8">In semesters 5 and 6 you pick electives in one area:</p><div class="chips mt-16">${p.ugElectives.map((e) => `<span class="chip">${esc(e)}</span>`).join('')}</div></div>`;
  }
  return `
<div class="specs" data-tabs>
  <div class="specs__list" role="tablist" aria-label="Specialisations" aria-orientation="vertical">
    ${p.specDetails.map((s, i) => `<button class="spec-btn" role="tab" id="st-${s.key}" aria-controls="sp-${s.key}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${icon(s.icon)}<span>${esc(s.name)}</span>${s.isNew ? '<span class="pill pill--new" style="margin-left:auto">New</span>' : ''}</button>`).join('')}
  </div>
  <div>
    ${p.specDetails.map((s, i) => `
    <div class="card spec-panel" role="tabpanel" id="sp-${s.key}" aria-labelledby="st-${s.key}" ${i ? 'hidden' : ''}>
      <h3 class="h3">${esc(s.name)}</h3>
      <dl>
        <div><dt>What you study</dt><dd>${esc(s.studies)}</dd></div>
        <div><dt>Typical roles</dt><dd><div class="chips">${s.roles.map((r) => `<span class="chip">${esc(r)}</span>`).join('')}</div></dd></div>
        <div><dt>Where graduates work</dt><dd>${s.companies.map(esc).join(' · ')}</dd></div>
        <div><dt>Who it suits</dt><dd>${esc(s.suits)}</dd></div>
      </dl>
    </div>`).join('')}
  </div>
</div>
<p class="xsmall muted mt-16">MBA students choose a dual specialisation (two areas) at the end of semester 2. Each specialisation runs with a minimum batch size.</p>`;
}

// `periods`: the buttons in order; the first one is shown to begin with (programme.js reads which is pressed).
export function feeModule(p, periods = ['year', 'sem', 'total']) {
  const total = p.feePerYear;
  const label = { year: 'Per year', sem: 'Per semester', total: 'Total course' };
  const unit = { year: 'per year', sem: 'per semester', total: `total for ${p.years} years` };
  const m = { year: 1, sem: .5, total: p.years }[periods[0]];
  return `
<div class="fee" data-fee data-slug="${p.slug}">
  <div class="card">
    <div class="fee__controls">
      <div class="seg" role="group" aria-label="Show fee">
        ${periods.map((k, i) => `<button type="button" data-period="${k}" aria-pressed="${i === 0}">${label[k]}</button>`).join('\n        ')}
      </div>
    </div>
    <p class="fee__total mt-24" data-fee-total>₹${inr(total * m)}<small data-fee-label>${unit[periods[0]]}</small></p>
    <div class="fee__bar" data-fee-bar aria-hidden="true">${p.fees.map((f, i) => `<span style="width:${(f.amount / total * 100).toFixed(2)}%;background:${feeColors[i]}"></span>`).join('')}</div>
    <ul class="fee__legend" data-fee-legend>${p.fees.map((f, i) => `<li><span class="dot" style="background:${feeColors[i]}"></span><span>${esc(f.label)}</span><b>₹${inr(f.amount * m)}</b></li>`).join('')}</ul>
    <div class="fee__controls mt-24">
      <label class="switch"><input type="checkbox" data-addon="hostel"> Add hostel (₹${inr(addOns.hostel.perYear)}/yr)</label>
      <label class="switch"><input type="checkbox" data-addon="transport"> Add transport (₹${inr(addOns.transport.perYear)}/yr)</label>
    </div>
  </div>
  <div>
    <h3 class="h3">What does it cost after a scholarship?</h3>
    <p class="muted mt-8">Scholarships of up to 50% apply to tuition. Most families also use an education loan for part of the fee.</p>
    <div class="doc-list mt-24">
      <a class="doc-link" href="/scholarships/?programme=${p.slug}#calculator">${icon('wallet')}<div><b>Fee-after-scholarship calculator</b><span>See your annual and total fee, and instalments</span></div>${icon('arrowRight')}</a>
      <a class="doc-link" href="/scholarships/#loans">${icon('building')}<div><b>Education loans</b><span>Banks, documents and typical timelines</span></div>${icon('arrowRight')}</a>
      <a class="doc-link" href="/assets/docs/fee-schedule-2027-28.pdf" download>${icon('fileText')}<div><b>Complete fee schedule (PDF)</b><span>All programmes, hostel, transport, deposits</span></div>${icon('download')}</a>
    </div>
    <details class="mt-24 small"><summary class="link" style="cursor:pointer">Payment schedule & refund policy</summary>
      <div class="prose mt-8">
        <ul>
          <li>Pay per semester: ₹${inr(total / 2)} at registration (Semester 1) and at the start of each semester after that.</li>
          <li>University and exam fees are collected on behalf of Bangalore University and passed on unchanged.</li>
          <li>Hostel and transport are billed per year and are optional. A refundable caution deposit of ₹${inr(addOns.caution.amount)} applies to hostel residents.</li>
          <li>Accepted modes: UPI, net banking, debit/credit card, demand draft or bank transfer to ${esc(site.trust)}.</li>
        </ul>
        <p>Refunds on withdrawal follow the UGC fee-refund guidelines. <a href="/refund-policy/">Read the refund & withdrawal policy</a>.</p>
      </div>
    </details>
  </div>
</div>`;
}

function upcomingDates(n = 5) {
  const up = keyDates.filter((d) => d.date >= BUILD_DATE).slice(0, n);
  return `<ol class="timeline">${up.map((d, i) => `<li class="${i === 0 ? 'is-next' : ''}"><span class="tl-date">${fmtDate(d.date, { day: 'numeric', month: 'short' })}</span><span class="tl-dot"></span><span>${esc(d.label)}</span><span class="tl-type">${esc(d.type)}</span></li>`).join('')}</ol>`;
}

function programmePage(p) {
  const py = placementYears[0];
  const c = crumbs([['Home', '/'], PROGS, [p.name, `/programmes/${p.slug}/`]]);
  const tuition = (p.fees.find((f) => f.label === 'Tuition') || { amount: 0 }).amount;
  const schDates = keyDates.filter((d) => d.type === 'Scholarship' && d.date >= BUILD_DATE).slice(0, 3);
  const disclosure = `<a class="btn btn--outline btn--sm" href="${site.mandatoryDisclosurePdf}" target="_blank" rel="noopener" data-track="disclosure_download">${icon('fileText')} Download Mandatory Disclosure (PDF)</a><span class="docbar__date">Last updated ${fmtDate(site.disclosureUpdated)}</span>`;
  const approvals = [p.affiliation ? 'Bangalore University' : '', ...p.approvals.filter((a) => a !== 'NAAC').map((a) => a.split(',')[0])].filter(Boolean);
  const body = `
${pageHero({
  crumbs: c,
  eyebrow: `${p.level === 'PG' ? 'Postgraduate' : 'Undergraduate'} programme${p.isNew ? ' · New for ' + site.intakeYear : ''}`,
  title: esc(p.name),
  lead: esc(p.tagline),
  actions: `${applyBtn({ programme: p.slug, where: 'programme_hero' })}<a class="btn btn--outline" href="/assets/docs/iame-brochure-2027-28.pdf" data-brochure>${icon('download')} Brochure</a>`,
  aside: `<img src="/assets/img/${p.img}" alt="" width="600" height="400">`,
})}

<section aria-label="Programme snapshot">
  <div class="container">
    <dl class="snap">
      <div><dt>Duration</dt><dd>${esc(p.duration)}</dd></div>
      <div><dt>Degree · Affiliation</dt><dd>${esc(p.degree.replace(/ \(.+\)/, ''))} · ${esc(p.affiliation)}</dd></div>
      <div><dt>Approvals</dt><dd>${p.approvals.length ? esc(p.approvals.map((a) => a.split(',')[0]).join(' · ')) : 'University-affiliated'}</dd></div>
      <div><dt>Eligibility</dt><dd>${esc(p.eligibility.short)}</dd></div>
      <div><dt>Annual fee</dt><dd>₹${inr(p.feePerYear)}</dd></div>
      <div><dt>Seats</dt><dd>${p.seats}</dd></div>
      <div><dt>Next intake</dt><dd>${esc(p.nextIntake)}</dd></div>
      <div class="snap__cta">${applyBtn({ programme: p.slug, where: 'programme_snapshot', size: 'sm' })}</div>
    </dl>
    <div class="docbar">${disclosure}<a class="link" href="/assets/docs/syllabus-${p.slug}.pdf" download data-track="syllabus_download">${icon('download', 'ic-sm')} Syllabus (PDF)</a><a class="link" href="#scholarships">${icon('award', 'ic-sm')} Scholarships</a><a class="link" href="#fees">${icon('wallet', 'ic-sm')} Fees</a></div>
  </div>
</section>

<section class="section" id="about">
  <div class="container">
    <div class="split">
      <div><p class="eyebrow">About the programme</p><h2 class="h2">${esc(p.short)}, <em>in brief</em></h2></div>
      <div>
        <p class="lead">${esc(p.tagline)}</p>
        <ul class="list-check mt-24">
          <li>${icon('check')}<span><b>${esc(p.degree)}</b>, awarded by ${esc(p.affiliation)}${p.approvals.includes('AICTE') ? ', AICTE approved' : ''}.</span></li>
          <li>${icon('check')}<span>${p.specDetails.length ? `Choose from <b>${p.specDetails.length} specialisations</b>, including ${esc(p.specDetails.slice(0, 2).map((x) => x.name).join(' and '))}.` : `Final-year electives in <b>${esc(p.ugElectives.join(', '))}</b>.`}</span></li>
          <li>${icon('check')}<span>${p.level === 'PG' ? '<b>8-week summer internship</b> after semester 2, plus a live project in every semester.' : '<b>Internship in Year 3</b>, industrial visits and soft-skills training from Year 1.'}</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    ${head({ eyebrow: 'Seats & eligibility', title: 'Check your eligibility <em>in 10 seconds</em>' })}
    <div class="split">
      ${seatRing(p)}
      ${eligibilityChecker(p)}
    </div>
  </div>
</section>

<section class="section" id="journey">
  <div class="container">
    ${head({ eyebrow: 'Learning journey', title: `${p.years} years, <em>semester by semester</em>`, lead: 'Tap a semester to see subjects, projects and skill modules.' })}
    ${learningJourney(p)}
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    ${head({ eyebrow: p.specDetails.length ? 'Specialisation explorer' : 'Electives', title: p.specDetails.length ? 'Pick the direction <em>that fits you</em>' : 'Go deeper <em>in your final year</em>' })}
    ${specExplorer(p)}
  </div>
</section>

<section class="section" id="fees">
  <div class="container">
    ${head({ eyebrow: 'Fee structure', title: 'Every rupee, <em>broken down</em>', lead: `Fees for the ${site.intakeYear} intake. No hidden charges.` })}
    ${feeModule(p)}
    ${applyNudge(`Fees clear? Secure your ${esc(p.short)} seat for ${site.intakeYear}.`, { programme: p.slug, where: 'after_fees' })}
  </div>
</section>

<section class="section section--alt" id="scholarships">
  <div class="container">
    ${head({ eyebrow: 'Scholarships', title: `Scholarships for the <em>${esc(p.short)}</em>`, lead: 'IAME scholarships reduce tuition. You get the highest one you qualify for, and you can combine it with a government scholarship.' })}
    <div class="psch">
      ${scholarships.map((sc) => `
      <article class="psch__card">
        <div class="psch__top">${icon(sc.icon)}<p class="psch__pct">${sc.headline}<small>of tuition</small></p></div>
        <h3 class="h4">${esc(sc.name)}</h3>
        <p class="small muted mt-8"><b>Who can apply:</b> ${esc(sc.who)}</p>
        <details class="mt-16"><summary class="link">Benefits, documents & estimate ${icon('plus', 'ic-sm')}</summary>
          <ul class="psch__list">
            ${sc.tiers.map((t) => `<li><span>${esc(t[0])}</span><b>${t[2]}% off tuition</b><span class="muted">Fee ≈ ₹${inr(p.feePerYear - tuition * t[2] / 100)}/yr</span></li>`).join('')}
          </ul>
          <p class="xsmall muted mt-8"><b>Documents:</b> ${sc.docs.map(esc).join('; ')}</p>
        </details>
      </article>`).join('')}
    </div>
    <div class="split mt-32">
      <div class="card">
        <h3 class="h4">Deadlines</h3>
        <ol class="timeline mt-8">${schDates.map((d, i) => `<li class="${i === 0 ? 'is-next' : ''}"><span class="tl-date">${fmtDate(d.date, { day: 'numeric', month: 'short' })}</span><span class="tl-dot"></span><span>${esc(d.label)}</span></li>`).join('')}</ol>
      </div>
      <div class="card">
        <h3 class="h4">Estimate your fee after a scholarship</h3>
        <p class="muted mt-8">Annual fee ₹${inr(p.feePerYear)}, of which tuition is ₹${inr(tuition)}. A 50% Academic Excellence award brings your annual fee to about <b>₹${inr(p.feePerYear - tuition / 2)}</b>.</p>
        <div class="btn-row mt-16">${applyBtn({ programme: p.slug, where: 'after_scholarships' })}<a class="link" href="/scholarships/?programme=${p.slug}#calculator">Exact calculator ${icon('arrowRight', 'ic-sm')}</a></div>
        <p class="xsmall muted mt-16">Tick “apply for a scholarship” in the application form. The final award is decided after document verification.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${head({ eyebrow: 'What makes it different', title: `Why the ${esc(p.short)} <em>at IAME</em>` })}
    <div class="tiles tiles--${p.different.length}" data-diff>
      ${p.different.map(([ic, t, d]) => `<div class="tile"><a href="${diffLinks[ic] || '#journey'}" style="display:block;padding:28px 24px 24px">${icon(ic, 'tile__ic')}<h3 class="tile__t" style="font-size:1.35rem">${esc(t)}</h3><p class="tile__line">${esc(d)}</p><span class="tile__more">Know more ${icon('arrowRight', 'ic-sm')}</span></a></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="container">
    ${head({ eyebrow: 'Career outcomes', title: 'Where this programme <em>can take you</em>' })}
    <div class="split split--even">
      <div>
        <h3 class="h4">Typical roles</h3>
        <ul class="list-check mt-16">${p.roles.map((r) => `<li>${icon('check')}${esc(r)}</li>`).join('')}</ul>
      </div>
      <div>
        <h3 class="h4">Placement figures · ${py.year} batch (all programmes)</h3>
        <div class="kpis kpis--2 mt-16">
          <div class="kpi"><b>₹${py.highest} LPA</b><span>Highest</span></div>
          <div class="kpi"><b>₹${py.minimum} LPA</b><span>Minimum</span></div>
          <div class="kpi"><b>₹${py.average} LPA</b><span>Average</span></div>
          <div class="kpi"><b>₹${py.median} LPA</b><span>Median</span></div>
        </div>
      </div>
    </div>
    <h3 class="h4 mt-48" style="margin-bottom:16px">Success stories</h3>
    ${storiesBlock(placementStories, 3)}
    ${applyNudge('Start your career path here.', { programme: p.slug, where: 'after_placements', extra: `<a class="link" href="/placements/">Full placement report ${icon('arrowRight', 'ic-sm')}</a>` })}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow">Recruiters</p><h2 class="h2">Companies that hire <em>from IAME</em></h2></div></div>
    ${logoWall(recruiters, { limit: 12 })}
  </div>
</section>

<section class="section section--alt" id="admission">
  <div class="container">
    ${head({ eyebrow: 'Admission process', title: `How to get into the ${esc(p.short)}` })}
    ${tracker(journey[p.level], { id: 'journey-steps' })}
    <div class="split mt-48">
      <div><h3 class="h3">Upcoming dates</h3><p class="muted mt-8">Apply in any round. Earlier rounds have more seats and scholarship slots.</p><div class="btn-row mt-24">${applyBtn({ programme: p.slug, where: 'programme_admission' })}<a class="link" href="/apply/#key-dates">All key dates ${icon('arrowRight', 'ic-sm')}</a></div></div>
      ${upcomingDates()}
    </div>
  </div>
</section>

<section class="section" id="enquire">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">FAQs</p>
        <h2 class="h2">Questions students and parents <em>ask most</em></h2>
        <p class="shead__lead">Still unsure? A counsellor can answer anything about the ${esc(p.short)}: fees, eligibility, hostel or scholarships.</p>
        <div class="btn-row mt-24">
          <a class="btn btn--brand" href="/apply/?programme=${p.slug}#contact" data-track="counsellor_click">${icon('chat')} Talk to a counsellor</a>
          <a class="btn btn--outline" href="${waLink(`Hi IAME, I have a question about the ${p.name}.`)}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon('whatsapp')} WhatsApp</a>
        </div>
        <div class="doc-list mt-24">
          <a class="doc-link" href="${site.mandatoryDisclosurePdf}" target="_blank" rel="noopener" data-track="disclosure_download">${icon('fileText')}<div><b>Download Mandatory Disclosure (PDF)</b><span>Last updated ${fmtDate(site.disclosureUpdated)}</span></div>${icon('download')}</a>
          <a class="doc-link" href="/assets/docs/syllabus-${p.slug}.pdf" download data-track="syllabus_download">${icon('book')}<div><b>Full syllabus (PDF)</b><span>Semester-wise subjects</span></div>${icon('download')}</a>
        </div>
      </div>
      ${faq(p.faq)}
    </div>
  </div>
</section>

<div class="papply" data-papply hidden>
  <div class="container papply__in">
    <p><b>${esc(p.name)}</b><span>₹${inr(p.feePerYear)}/yr · ${p.seats - p.seatsFilled} seats left · ${esc(p.nextIntake)}</span></p>
    ${applyBtn({ programme: p.slug, where: 'programme_sticky', size: 'sm' })}
  </div>
</div>
`;
  const courseLd = {
    '@context': 'https://schema.org', '@type': 'Course', name: p.name, description: p.tagline, courseCode: p.slug,
    educationalCredentialAwarded: p.degree, timeRequired: `P${p.years}Y`,
    provider: { '@type': 'CollegeOrUniversity', name: site.name, sameAs: site.url },
    offers: { '@type': 'Offer', category: 'Paid', price: p.feePerYear, priceCurrency: 'INR' },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: 'IAME Campus, Bengaluru', startDate: p.level === 'PG' ? '2027-08-16' : '2027-08-02' },
  };
  return {
    path: `/programmes/${p.slug}/`, applyProgramme: p.slug, bodyClass: 'has-papply',
    title: `${p.name}: Fees, Eligibility, Syllabus & Placements`,
    description: `${p.name} at IAME Bengaluru (${p.affiliation}${p.approvals.includes('AICTE') ? ', AICTE approved' : ''}). ${p.duration}, ₹${inr(p.feePerYear)} per year, ${p.seats} seats. Check eligibility, syllabus, specialisations and scholarships.`,
    body, scripts: ['programme.js'], jsonld: [c.ld, courseLd, faqLd(p.faq)], ogImage: `/assets/img/${p.img}`,
  };
}

function overviewPage() {
  const c = crumbs([['Home', '/'], PROGS]);
  const defaults = ['corporate-mba', 'global-mba', 'mba-ai-digital-transformation'];
  const body = `
${pageHero({ crumbs: c, eyebrow: `Programs · ${site.intakeYear}`, title: 'Find the programme <em>that fits you</em>', lead: 'Three MBAs, a BBA and a B.Com, all affiliated to Bangalore University. Compare them side by side, or take the 4-question quiz.', actions: `${applyBtn({ where: 'programs_hero' })}<a class="btn btn--outline" href="#compare">${icon('layers')} Compare programmes</a><a class="link" href="#quiz">${icon('compass', 'ic-sm')} Which programme suits me?</a>` })}

<section class="section" style="padding-top:0">
  <div class="container">
    <div class="pcards pcards--5">${programmes.map(programmeCard).join('')}</div>
  </div>
</section>

<section class="section section--alt" id="compare">
  <div class="container">
    ${head({ eyebrow: 'Comparison tool', title: 'Compare up to <em>three</em> side by side', lead: 'Select two or three programmes.' })}
    <fieldset class="cmp-pick" data-cmp-pick style="border:0;padding:0;margin:0 0 24px">
      <legend class="sr">Programmes to compare</legend>
      ${programmes.map((p) => `<label class="choice"><input type="checkbox" value="${p.slug}" ${defaults.includes(p.slug) ? 'checked' : ''}>${esc(p.name)}</label>`).join('')}
    </fieldset>
    <p class="small muted" data-cmp-msg role="status" aria-live="polite"></p>
    <div class="table-wrap" data-cmp-out></div>
  </div>
</section>

<section class="section" id="quiz">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">Quiz · 4 questions</p>
        <h2 class="h2">Which programme <em>suits me?</em></h2>
        <p class="shead__lead">Answer four quick questions and we’ll suggest a programme, and tell you why. It takes under a minute.</p>
        ${noteBox('This is a starting point, not a verdict. A counsellor can talk you through it: <a href="/apply/#contact">request a call</a>.')}
      </div>
      <div class="card quiz" data-quiz aria-live="polite"></div>
    </div>
  </div>
</section>

<section class="section section--alt" id="common">
  <div class="container">
    ${head({ eyebrow: 'In every programme', title: 'What every IAME student <em>gets</em>' })}
    <div class="grid grid-3">
      <a class="card reveal" href="/about/#crest">${icon('sparkles', 'card__ic')}<h3 class="h3">CREST pedagogy</h3><p>Communication, real-world learning, EQ & SQ, industry skills and entrepreneurial thinking, built into every semester.</p></a>
      <a class="card reveal" href="/student-life/#internships">${icon('briefcase', 'card__ic')}<h3 class="h3">Internships</h3><p>An 8-week summer internship in every MBA; a Year 3 internship in the BBA and B.Com. Most are paid.</p></a>
      <a class="card reveal" href="/placements/#training">${icon('trendingUp', 'card__ic')}<h3 class="h3">Placement support</h3><p>Pre-placement training from semester one, mock interviews, and campus drives run by our placement cell.</p></a>
    </div>
  </div>
</section>

<section class="section" id="scholarship-summary">
  <div class="container">
    ${head({ eyebrow: 'Scholarships', title: 'Up to <em>50% off tuition</em>', lead: 'Four IAME scholarships, open to every programme. See what each programme costs after a scholarship.', action: `<a class="btn btn--outline" href="/scholarships/">Scholarship finder ${icon('arrowRight')}</a>` })}
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Programme</th><th scope="col" class="num">Annual fee</th><th scope="col" class="num">With 25% award</th><th scope="col" class="num">With 50% award</th><th scope="col">Details</th></tr></thead>
        <tbody>${programmes.map((p) => { const t = (p.fees.find((f) => f.label === 'Tuition') || { amount: 0 }).amount; return `<tr><th scope="row">${esc(p.name)}</th><td class="num">₹${inr(p.feePerYear)}</td><td class="num">₹${inr(p.feePerYear - t * 0.25)}</td><td class="num">₹${inr(p.feePerYear - t * 0.5)}</td><td><a class="link" href="/programmes/${p.slug}/#scholarships">Scholarships for ${esc(p.short)} ${icon('arrowRight', 'ic-sm')}</a></td></tr>`; }).join('')}</tbody>
      </table>
    </div>
    ${applyNudge('Found your programme? Applying takes about 10 minutes.', { where: 'programs_end' })}
  </div>
</section>
`;
  return { path: '/programmes/', title: 'Programs: Compare MBA, BBA & B.Com', description: 'Compare IAME’s Corporate MBA, Global MBA, MBA in AI & Digital Transformation, BBA and B.Com: duration, eligibility, fees, seats, specialisations and careers. Take the programme quiz.', body, scripts: ['compare.js'], jsonld: [c.ld] };
}

export default function programmesPages() {
  return [overviewPage(), ...programmes.map((p) => (p.slug === 'corporate-mba' ? corporateMbaPage(p) : programmePage(p)))];
}
