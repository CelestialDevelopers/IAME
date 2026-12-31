// The Corporate, Global and Professional MBA pages (/programmes/corporate-mba/, /global-mba/, /professional-mba/),
// redesigned Dec 2026 in ten sections: one layout, different data. The other programme pages still use the shared template in programmes.mjs.
// Each page's copy (C below) is in `mbaPages` in data.mjs; the fees, specialisations and semesters come from the
// programme itself (p). Styles: "Corporate, Global and Professional MBA" in site.css (.cmba, and .slh--corp / --global / --pro for the heroes).
import { icon } from '../icons.mjs';
import { site, journey, placementYears, mbaPages, inr } from '../data.mjs';
import { esc, head, crumbs, tracker, applyBtn, applyNudge } from '../layout.mjs';
import { storiesBlock } from './home.mjs';
import { feeModule } from './programmes.mjs';

const IMG = '/assets/img/programmes/corporate/'; // photos the pages share
const two = (n) => String(n).padStart(2, '0');

function hero(C) {
  return `
<section class="slh slh--${C.hero.look}" aria-labelledby="cmba-title">
  <div class="slh__media">
    ${C.hero.look !== 'corp' /* stretched on purpose, so a background rather than an <img> with the wrong proportions */
      ? `<span class="slh__blur" style="background-image:url(${C.hero.src})" aria-hidden="true"></span>`
      : `<img class="slh__blur" src="${C.hero.src}" alt="" aria-hidden="true" width="1600" height="900">`}
    <img class="slh__img" src="${C.hero.src}" alt="${esc(C.hero.alt)}" width="1600" height="${C.hero.h || 900}" fetchpriority="high">
  </div>
  <div class="slh__copy">
    <h1 class="slh__title" id="cmba-title">${esc(C.title)}</h1>
    <p class="slh__sub">${esc(C.sub)}</p>
    <dl class="slh__stats">
      <div><dt>Duration</dt><dd>2 years<br>4 semesters</dd></div>
      <div><dt>Affiliation</dt><dd>Bangalore<br>University</dd></div>
      <div><dt>Approval</dt><dd>AICTE<br>Approved ${icon('check', 'ic-sm')}</dd></div>
    </dl>
  </div>
  <a class="slh__scroll" href="#snapshot">Scroll</a>
</section>`;
}

// Four stats on the dark blue gradient cards of the 21st.dev reference (plain HTML and CSS here: the site has no React).
function snapshot(p) {
  const cards = [['Eligibility', p.eligibility.short], ['Annual fee', `₹${inr(p.feePerYear)}`], ['Seats', p.seats], ['Next intake', p.nextIntake]];
  return `
<section class="cmba-snap" id="snapshot" aria-label="Programme at a glance">
  <div class="container">
    <ul class="gcards">${cards.map(([t, v], i) => `
      <li class="gcards__card reveal"><span class="gcards__n" aria-hidden="true">${two(i + 1)}</span><h2 class="gcards__t">${t}</h2><p class="gcards__v">${esc(v)}</p></li>`).join('')}
    </ul>
  </div>
</section>`;
}

function brief(C) {
  return `
<section class="section cmba-brief" id="about">
  <div class="container">
    ${head({ title: `${esc(C.briefTitle)} <em>in brief</em>` })}
    <div class="cmba-brief__top">
      <img class="cmba-brief__img" src="${IMG}skills-session.jpg" alt="A student and a faculty member explaining a spreadsheet on a digital board to classmates with laptops" width="1400" height="1076" loading="lazy" decoding="async">
      <div class="cmba-brief__txt">${C.about.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    </div>
    <ol class="hcards">${C.highlights.map(([ic, t, d], i) => `
      <li class="hcards__card reveal"><div class="hcards__top">${icon(ic)}<span aria-hidden="true">${two(i + 1)}</span></div><h3 class="hcards__t">${esc(t)}</h3><p class="hcards__d">${esc(d)}</p></li>`).join('')}
    </ol>
  </div>
</section>`;
}

function specialisations(p, C) {
  return `
<section class="section section--alt cmba-specs" id="specialisations">
  <div class="container">
    ${head({ title: 'Specialisation <em>Explorer</em>', lead: 'Choose a specialisation to go with your programme' })}
    <div class="specs specs--two" data-tabs>
      <div class="specs__list" role="tablist" aria-label="Specialisations" aria-orientation="vertical">
        ${p.specDetails.map((s, i) => `<button class="spec-btn" role="tab" id="st-${s.key}" aria-controls="sp-${s.key}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${icon(s.icon)}<span>${esc(s.name)}</span></button>`).join('\n        ')}
      </div>
      <div class="specs__panels">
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
    <p class="xsmall muted mt-16">${esc(C.specNote)}</p>
  </div>
</section>`;
}

function semesters(p) {
  const num = (j) => (j.sem.match(/\d+/) || [''])[0];
  return `
<section class="section" id="journey">
  <div class="container">
    ${head({ eyebrow: 'Learning journey', title: `${p.years} years, <em>semester by semester</em>`, lead: 'Tap a semester to see its subjects and credits.' })}
    <div data-tabs>
      <div class="journey__rail" role="tablist" aria-label="Semesters">
        ${p.journey.map((j, i) => `<button class="journey__btn" role="tab" id="jt-${i}" aria-controls="jp-${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}><span class="jdot">${j.isBreak ? icon('briefcase', 'ic-sm') : num(j)}</span><span class="jl">${esc(j.sem)}</span><span class="js">${j.isBreak ? j.time.join(' ') : `${j.credits} credits`}</span></button>`).join('')}
      </div>
      ${p.journey.map((j, i) => `
      <div class="semp" role="tabpanel" id="jp-${i}" aria-labelledby="jt-${i}" ${i ? 'hidden' : ''}>
        <div class="semp__side">
          <h3 class="semp__name"><span>${esc(j.name)}</span></h3>
          <p class="semp__cr"><b>${j.isBreak ? j.time[0] : j.credits}</b> ${j.isBreak ? j.time[1] : 'credits'}</p>
        </div>
        <div class="card">
          <p class="wsub">${esc(j.sem)} · ${j.isBreak ? esc(j.kind) : 'Subjects and credits'}</p>
          <ul class="semp__list${j.subjects.length < 5 ? ' semp__list--one' : ''}">${j.subjects.map((s) => {
            const [name, credits, note] = [].concat(s);
            return `<li>${icon('check', 'ic-sm')}<span>${esc(name)}${note ? `<small>${esc(note)}</small>` : ''}</span>${credits ? `<b>${credits} credits</b>` : ''}</li>`;
          }).join('')}</ul>
        </div>
      </div>`).join('')}
      <div class="btn-row mt-24">
        <a class="btn btn--outline" href="/assets/docs/syllabus-${p.slug}.pdf" download data-track="syllabus_download">${icon('download')} Full semester-wise syllabus (PDF)</a>
        <span class="xsmall muted">Subjects follow the Bangalore University curriculum and may be revised by the university.</span>
      </div>
    </div>
  </div>
</section>`;
}

function structure(p, C) {
  const sems = p.journey.filter((j) => j.credits);
  const cols = [1, 2, 3, 4].map((k) => C.structure.reduce((s, r) => s + r[k], 0));
  // The table, each semester's stated credits and its subjects must all agree.
  sems.forEach((j, i) => {
    const listed = j.subjects.reduce((s, x) => s + x[1], 0);
    if (listed !== j.credits || cols[i] !== j.credits) throw new Error(`${p.name} ${j.sem}: ${j.credits} credits stated, subjects add up to ${listed}, table says ${cols[i]}`);
  });
  const total = cols.reduce((a, b) => a + b, 0);
  const row = (r) => r.map((n) => `<td>${n || '–'}</td>`).join('');
  return `
<section class="section cmba-table" id="structure">
  <div class="container">
    <h2 class="ctable__h">Programme structure · <em>${total} credits</em></h2>
    <div class="ctable" tabindex="0" role="region" aria-label="Credits by course type and semester">
      <table>
        <thead><tr><th scope="col">Course type</th>${sems.map((_, i) => `<th scope="col">Sem ${i + 1}</th>`).join('')}<th scope="col">Total</th></tr></thead>
        <tbody>${C.structure.map(([name, ...n]) => `<tr><th scope="row">${esc(name)}</th>${row(n)}<td>${n.reduce((a, b) => a + b, 0)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">Total</th>${row(cols)}<td>${total}</td></tr></tfoot>
      </table>
    </div>
  </div>
</section>`;
}

function exams() {
  return `
<section class="section section--alt cmba-exams" id="examinations">
  <div class="container">
    ${head({ title: 'Examinations' })}
    <div class="exams">
      <ol class="exams__list">
        <li class="exams__box reveal"><p class="exams__big">4</p><div><h3 class="exams__t">Examinations</h3><p>1 in each semester</p></div></li>
        <li class="exams__box exams__box--marks reveal"><h3 class="exams__t">Marks allocation</h3>
          <div class="exams__bar" aria-hidden="true"><span></span><span></span></div>
          <p class="exams__split"><span><b>70%</b> Examinations</span><span><b>30%</b> Internals</span></p></li>
        <li class="exams__box reveal"><p class="exams__big">75%</p><div><h3 class="exams__t">Attendance</h3><p>Minimum attendance rate</p></div></li>
      </ol>
      <div class="exams__fig"><picture><source type="image/avif" srcset="${IMG}exam-student.avif"><img src="${IMG}exam-student.png" alt="A student writing an examination at a desk" width="1400" height="1000" loading="lazy" decoding="async"></picture></div>
    </div>
  </div>
</section>`;
}

// After "Boutique Services" on sage-thread-botique-website.vercel.app/furniture: same card, icon tile and divider.
function why(C) {
  return `
<section class="section cmba-why" id="why">
  <div class="container">
    <h2 class="svc__h">Why choose <span>${esc(C.title)}</span></h2>
    <div class="svc">${C.why.map(([ic, t, d]) => `
      <article class="svc__card"><span class="svc__ic">${icon(ic)}</span><h3 class="svc__t">${esc(t)}</h3><span class="svc__rule"></span><p class="svc__d">${esc(d)}</p></article>`).join('')}
    </div>
  </div>
</section>`;
}

function fees(p) {
  return `
<section class="section" id="fees">
  <div class="container">
    ${head({ eyebrow: 'Fee structure', title: 'Every rupee, <em>broken down</em>', lead: `Fees for the ${site.intakeYear} intake. No hidden charges.` })}
    <div id="scholarships">${feeModule(p, ['total', 'year', 'sem'])}</div>
    ${applyNudge(`Fees clear? Secure your ${esc(p.short)} seat for ${site.intakeYear}.`, { programme: p.slug, where: 'after_fees' })}
  </div>
</section>`;
}

function careers(p, C) {
  return `
<section class="section section--tint" id="careers">
  <div class="container">
    ${head({ eyebrow: 'Career outcomes', title: 'Where this programme <em>can take you</em>' })}
    <div class="split split--even">
      <div>
        <h3 class="h4">Typical roles</h3>
        <ul class="list-check mt-16">${p.roles.map((r) => `<li>${icon('check')}${esc(r)}</li>`).join('')}</ul>
      </div>
      <div>
        <h3 class="h4">Placement figures · ${placementYears[0].year} batch${esc(C.outcomesScope)}</h3>
        <div class="kpis kpis--2 mt-16">${C.outcomes.map(([v, l]) => `<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
      </div>
    </div>
    <h3 class="h4 mt-48" style="margin-bottom:16px">Success stories</h3>
    ${storiesBlock(C.stories, 3)}
    ${applyNudge('Start your career path here.', { programme: p.slug, where: 'after_placements', extra: `<a class="link" href="/placements/">Full placement report ${icon('arrowRight', 'ic-sm')}</a>` })}
  </div>
</section>`;
}

function admission(p) {
  // No list of dates on this page, so the test step points to the key dates instead of "below".
  const steps = journey.PG.map((s) => (s.when === 'Round dates below' ? { ...s, when: 'See key dates' } : s));
  return `
<section class="section section--alt" id="admission">
  <div class="container">
    ${head({ eyebrow: 'Admission process', title: `How to get into the <br>${esc(p.short)}` })}
    ${tracker(steps, { id: 'journey-steps' })}
    <div class="cmba-dates mt-48">
      <div><h3 class="h3">Upcoming dates</h3><p class="muted mt-8">Apply in any round. Earlier rounds have more seats and scholarship slots.</p></div>
      <div class="btn-row">${applyBtn({ programme: p.slug, where: 'programme_admission' })}<a class="link" href="/apply/#key-dates">All key dates ${icon('arrowRight', 'ic-sm')}</a></div>
    </div>
  </div>
</section>`;
}

export default function mbaPage(p) {
  const C = mbaPages[p.slug];
  const c = crumbs([['Home', '/'], ['Programs', '/programmes/'], [p.name, `/programmes/${p.slug}/`]]);
  const body = `<div class="cmba">
${hero(C)}
${snapshot(p)}
${brief(C)}
${specialisations(p, C)}
${semesters(p)}
${structure(p, C)}
${exams()}
${why(C)}
${fees(p)}
${careers(p, C)}
${admission(p)}
</div>

<div class="papply" data-papply hidden>
  <div class="container papply__in">
    <p><b>${esc(p.name)}</b><span>₹${inr(p.feePerYear)}/yr · ${p.seats} seats · ${esc(p.nextIntake)}</span></p>
    ${applyBtn({ programme: p.slug, where: 'programme_sticky', size: 'sm' })}
  </div>
</div>`;
  const courseLd = {
    '@context': 'https://schema.org', '@type': 'Course', name: p.name, description: p.tagline, courseCode: p.slug,
    educationalCredentialAwarded: p.degree, timeRequired: `P${p.years}Y`,
    provider: { '@type': 'CollegeOrUniversity', name: site.name, sameAs: site.url },
    offers: { '@type': 'Offer', category: 'Paid', price: p.feePerYear, priceCurrency: 'INR' },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: 'IAME Campus, Bengaluru', startDate: '2027-08-16' },
  };
  return {
    path: `/programmes/${p.slug}/`, applyProgramme: p.slug, bodyClass: 'has-papply',
    title: `${p.name}: Fees, Eligibility, Syllabus & Placements`,
    description: `${p.name} at IAME Bengaluru (${p.affiliation}, AICTE approved). ${p.duration}, ₹${inr(p.feePerYear)} per year, ${p.seats} seats. See the semesters, credits, specialisations, fees and placements.`,
    body, scripts: ['programme.js'], jsonld: [c.ld, courseLd], ogImage: C.hero.src,
  };
}
