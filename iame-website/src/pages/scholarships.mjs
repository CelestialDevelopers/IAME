import { icon } from '../icons.mjs';
import { site, programmes, scholarships, scholarshipRules, keyDates, loanBanks, internships, inr } from '../data.mjs';
import { esc, head, pageHero, crumbs, faq, faqLd, noteBox, fmtDate, BUILD_DATE, waLink, programmeOptions, applyNudge } from '../layout.mjs';
import { scholarshipCards } from './home.mjs';

const schFaq = [
  ['Can I get more than one IAME scholarship?', 'No. You can hold one IAME scholarship at a time, and we automatically give you the highest one you qualify for. You can combine it with a government scholarship such as SSP Karnataka or NSP.'],
  ['Does the scholarship cover hostel or university fees?', 'IAME scholarships reduce tuition only. University & exam fees, hostel and transport are charged as normal. The calculator on this page shows exactly what you will pay.'],
  ['Is the scholarship for one year or the whole course?', 'Scholarships are awarded for the first year and renewed every year if you meet the renewal conditions for your scholarship (marks, attendance and conduct).'],
  ['What is the Merit Scholarship Test?', 'A 60-minute test of aptitude, English and general business awareness. A strong score can move you up a merit tier. It is free for applicants.'],
  ['When will I know if I have a scholarship?', 'Your scholarship is stated in your selection letter, usually within 7 working days of your interview or Merit Scholarship Test.'],
  ['Can I apply for a scholarship after taking admission?', 'Scholarships are decided at admission. Sports achievements earned while studying at IAME can be considered at the annual renewal.'],
  ['Who decides the award?', 'The IAME Scholarship Committee, chaired by the Director – Academics, verifies documents and decides every award. The finder on this page gives an estimate only.'],
  ['How do education loans work with IAME fees?', 'Your selection letter and fee structure are enough for most banks to start the process. Our loan help desk shares the documents banks ask for and follows up on disbursement.'],
];

export default function scholarshipsPage() {
  const c = crumbs([['Home', '/'], ['Programs', '/programmes/'], ['Scholarships', '/scholarships/']]);
  const schDates = keyDates.filter((d) => ['Scholarship', 'Deadline', 'Result'].includes(d.type));
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Scholarships & financial support', title: 'What can I get, and what will I <em>actually pay?</em>', lead: 'Four IAME scholarships worth up to 50% of tuition, help with government schemes, and education-loan support. Find your answer in under a minute.', actions: `<a class="btn btn--brand" href="#finder" data-track="scholarship_cta">Check what you may get ${icon('arrowRight')}</a><a class="btn btn--outline" href="#calculator">Fee calculator</a>` })}

<section class="section" style="padding-top:0" id="overview">
  <div class="container">
    ${scholarshipCards(true)}
  </div>
</section>

<section class="section section--alt" id="finder">
  <div class="container">
    ${head({ eyebrow: 'Scholarship finder', title: 'See what you <em>may qualify for</em>', lead: 'Five quick questions. Nothing is saved or sent.' })}
    <div class="tool" data-finder>
      <form class="tool__in" onsubmit="return false">
        <div class="form-grid">
          <label class="field field--full"><span>1 · Programme</span><select name="programme">${programmeOptions('', { includeUnsure: false })}</select></label>
          <label class="field"><span>2 · Qualifying exam %</span><input name="pct" type="number" min="0" max="100" step="0.1" inputmode="decimal" placeholder="Class 12 for UG, degree for PG"></label>
          <label class="field"><span>3 · Category</span><select name="cat"><option value="gen">General</option><option value="obc">OBC / Category 2A–3B</option><option value="sc">SC / ST / Category-1</option><option value="min">Religious minority</option></select></label>
        </div>
        <fieldset>
          <legend>4 · Achievements & circumstances <span class="muted" style="font-weight:500">(tick all that apply)</span></legend>
          <div class="choices">
            <label class="choice"><input type="checkbox" name="sport" value="district">Sports: district / university</label>
            <label class="choice"><input type="checkbox" name="sport" value="state">Sports: state level</label>
            <label class="choice"><input type="checkbox" name="sport" value="national">Sports: national / international</label>
            <label class="choice"><input type="checkbox" name="single" value="1">Raised by a single parent</label>
            <label class="choice"><input type="checkbox" name="defence" value="1">Parent in armed forces / police</label>
          </div>
        </fieldset>
        <label class="field mt-16"><span>5 · Annual family income</span><select name="income"><option value="">Prefer not to say</option><option value="lt1">Below ₹1 lakh</option><option value="lt2_5">₹1 – 2.5 lakh</option><option value="lt8">₹2.5 – 8 lakh</option><option value="gt8">Above ₹8 lakh</option></select>
          <span class="why">${icon('lock')}Used only to check government schemes on this page. Not stored or sent.</span></label>
      </form>
      <div class="tool__out" aria-live="polite">
        <h3 class="h3">Your estimate</h3>
        <div data-finder-out><p class="muted">Choose a programme and enter your percentage to see matching scholarships.</p></div>
        <p class="xsmall muted mt-24">${icon('info', 'ic-sm')} Estimates only. Final awards depend on IAME’s decision after document verification. One IAME scholarship per student (the highest you qualify for).</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="calculator">
  <div class="container">
    ${head({ eyebrow: 'Fee after scholarship', title: 'Your fee, <em>to the rupee</em>', lead: 'Pick a programme and a scholarship to see your annual, total and instalment amounts.' })}
    <div class="tool" data-calc>
      <form class="tool__in" onsubmit="return false">
        <div class="form-grid" style="margin-top:0">
          <label class="field field--full"><span>Programme</span><select name="programme">${programmes.map((p, i) => `<option value="${p.slug}"${i === 0 ? ' selected' : ''}>${esc(p.name)} · ₹${inr(p.feePerYear)}/yr</option>`).join('')}</select></label>
          <label class="field field--full"><span>Scholarship</span><select name="sch"><option value="0">No scholarship</option>${scholarships.map((s) => s.tiers.map((t) => `<option value="${t[2]}">${esc(s.short)}: ${esc(t[0])} (${t[2]}% of tuition)</option>`).join('')).join('')}</select></label>
        </div>
        <div class="fee__controls mt-24">
          <label class="switch"><input type="checkbox" name="hostel"> Include hostel</label>
          <label class="switch"><input type="checkbox" name="transport"> Include transport</label>
        </div>
      </form>
      <div class="tool__out" data-calc-out aria-live="polite"></div>
    </div>
    ${applyNudge('Know your number? Tick “apply for a scholarship” in the application form.', { where: 'after_scholarship_calculator' })}
  </div>
</section>

<section class="section section--alt" id="criteria">
  <div class="container">
    ${head({ eyebrow: 'Eligibility & criteria', title: 'Every scholarship, <em>at a glance</em>' })}
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Scholarship</th><th scope="col">Who can apply</th><th scope="col">Minimum criteria</th><th scope="col">Documents needed</th><th scope="col">Benefit</th><th scope="col">Renewal</th></tr></thead>
        <tbody>${scholarships.map((s) => `<tr><th scope="row">${esc(s.name)}</th><td>${esc(s.who)}</td><td>${esc(s.criteria)}</td><td><ul>${s.docs.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></td><td><ul>${s.tiers.map((t) => `<li>${esc(t[0])}: <b>${t[2]}%</b></li>`).join('')}</ul></td><td>${esc(s.renewal)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <details class="mt-24 card">
      <summary class="h4" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center">Full scholarship policy, terms & conditions ${icon('plus', 'ic-sm')}</summary>
      <div class="prose mt-16">
        <h3 class="h4">General rules</h3>
        <ul>${scholarshipRules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        <h3 class="h4">Renewal</h3>
        <ul>${scholarships.map((s) => `<li><b>${esc(s.short)}:</b> ${esc(s.renewal)}</li>`).join('')}</ul>
        <h3 class="h4">Withdrawal of scholarship</h3>
        <ul><li>If a student is found to have submitted false or altered documents, the scholarship is cancelled and the waived amount becomes payable.</li><li>Scholarships lapse if renewal conditions are not met. They may be restored the following year if the conditions are met again.</li><li>Students who leave the programme forfeit the scholarship. Refunds are calculated on fees actually paid.</li></ul>
        <h3 class="h4">How awards are decided</h3>
        <p>The IAME Scholarship Committee reviews documents, Merit Scholarship Test scores and interview feedback. Awards are communicated in the selection letter by email and WhatsApp. The committee’s decision is final.</p>
      </div>
      <a class="btn btn--outline mt-24" href="/assets/docs/scholarship-policy-2027-28.pdf" download>${icon('download')} Download scholarship policy (PDF)</a>
    </details>
  </div>
</section>

<section class="section" id="how-to-apply">
  <div class="container">
    ${head({ eyebrow: 'How to apply', title: 'Five steps <em>to your award</em>' })}
    <ol class="steps-h">
      <li><b>Check eligibility</b><p>Use the finder above, or talk to a counsellor.</p></li>
      <li><b>Apply for admission</b><p>Tick “I want to apply for a scholarship” in the online form.</p></li>
      <li><b>Upload documents</b><p>Marksheets and the certificates for your scholarship.</p></li>
      <li><b>Take the Merit Test</b><p>Optional, and free. It can move you up a merit tier.</p></li>
      <li><b>Receive your award</b><p>Stated in your selection letter, within 7 working days.</p></li>
    </ol>
    <div class="split mt-48">
      <div class="card">
        <h3 class="h3">Documents checklist</h3>
        <ul class="list-check mt-16">
          <li>${icon('check')}Qualifying exam marksheet (Class 12 for UG / degree for PG)</li>
          <li>${icon('check')}Sports certificates from the last 3 years (Sports)</li>
          <li>${icon('check')}Death certificate, divorce decree or custody document (Single Parent)</li>
          <li>${icon('check')}Parent’s service certificate, ex-servicemen ID or PPO (Ex-Army / Police)</li>
          <li>${icon('check')}Income and caste certificates (government scholarships only)</li>
        </ul>
      </div>
      <div id="key-dates">
        <h3 class="h3">Key dates</h3>
        <p class="muted mt-8">These dates also appear in the announcements bar at the top of every page.</p>
        <ol class="timeline mt-16">${schDates.map((d) => { const past = d.date < BUILD_DATE; return `<li class="${past ? 'is-past' : ''}"><span class="tl-date">${fmtDate(d.date, { day: 'numeric', month: 'short' })}</span><span class="tl-dot"></span><span>${esc(d.label)}</span><span class="tl-type">${esc(d.type)}</span></li>`; }).join('')}</ol>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt" id="loans">
  <div class="container">
    ${head({ eyebrow: 'Education loans', title: 'Loans made <em>simple</em>', lead: 'Most banks lend for IAME programmes without collateral up to ₹7.5 lakh under the IBA model scheme. Our loan help desk walks you through it.' })}
    <div class="banks">${loanBanks.map((b) => `<div class="bank">${icon('building')}<b class="mt-16">${esc(b.name)}</b><span>${esc(b.product)}</span></div>`).join('')}</div>
    <p class="xsmall muted mt-16">You can also apply to several banks at once through the Government of India’s <a class="link" href="https://pmvidyalaxmi.co.in/" target="_blank" rel="noopener">PM-Vidyalaxmi portal ${icon('external', 'ic-sm')}</a>.</p>
    <div class="grid grid-3 mt-48">
      <div class="card"><h3 class="h3">1 · Documents</h3><ul class="list-check mt-16"><li>${icon('check')}IAME selection letter & fee structure</li><li>${icon('check')}Student & parent KYC (PAN, Aadhaar)</li><li>${icon('check')}Marksheets</li><li>${icon('check')}Co-borrower income proof (salary slips / ITR)</li><li>${icon('check')}Bank statements (last 6 months)</li></ul></div>
      <div class="card"><h3 class="h3">2 · Process</h3><ul class="list-check mt-16"><li>${icon('check')}Get your selection letter from IAME</li><li>${icon('check')}Apply at your bank or on PM-Vidyalaxmi</li><li>${icon('check')}Bank verifies documents and sanctions the loan</li><li>${icon('check')}Disbursement direct to IAME, semester by semester</li></ul></div>
      <div class="card"><h3 class="h3">3 · Typical timeline</h3><p class="money mt-16">2–4 weeks</p><p class="muted mt-8">from application to sanction. Apply as soon as you receive your selection letter.</p><p class="mt-16 small"><b>Loan help desk:</b><br><a class="link" href="${site.phoneHref}">${site.phone}</a> · <a class="link" href="mailto:${site.email}?subject=Education%20loan%20help">${site.email}</a></p></div>
    </div>
  </div>
</section>

<section class="section" id="stipend">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">Earn while you learn</p>
        <h2 class="h2">Internship stipends <em>help offset fees</em></h2>
        <p class="shead__lead">MBA students complete an ${internships.weeks}-week paid summer internship. BBA and B.Com students intern in Year 3.</p>
      </div>
      <div class="card">
        <h3 class="h4">Typical monthly stipend (MBA summer internship)</h3>
        <p class="money mt-16">₹${inr(internships.stipendMin)} – ₹${inr(internships.stipendMax)}</p>
        <div class="range" aria-hidden="true"><div class="range__bar"><div class="range__fill" style="left:${internships.stipendMin / 300}%;right:${100 - internships.stipendMax / 300}%"></div></div><div class="range__labels"><span>₹0</span><span>₹15,000</span><span>₹30,000</span></div></div>
        <p class="small muted mt-16">Over ${internships.weeks} weeks, that adds up to ₹${inr(internships.stipendMin * 2)} – ₹${inr(internships.stipendMax * 2)}. Recent internship hosts include ${internships.partners.slice(0, 4).join(', ')}.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">FAQs</p>
        <h2 class="h2">Scholarship <em>questions</em></h2>
        <p class="shead__lead">Still unsure? Talk to a counsellor. It’s free.</p>
        <div class="btn-row mt-24">
          <a class="btn btn--brand" href="/apply/#contact" data-track="counsellor_click">Talk to a counsellor</a>
          <a class="btn btn--outline" href="${waLink('Hi IAME, I have a question about scholarships.')}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon('whatsapp')} WhatsApp</a>
        </div>
      </div>
      ${faq(schFaq)}
    </div>
  </div>
</section>
`;
  return [{ path: '/scholarships/', title: 'Scholarships, Fees & Education Loans', description: 'IAME scholarships worth up to 50% of tuition: Academic Excellence, Sports, Single Parent and Ex-Army/Police. Use the scholarship finder and the fee calculator, and get education-loan help.', body, scripts: ['scholarships.js'], jsonld: [c.ld, faqLd(schFaq)] }];
}
