import { icon } from '../icons.mjs';
import { site, programmes, journey, keyDates, admissionDocs, scholarships, addressOneLine, campusPages, inr } from '../data.mjs';
import { esc, head, pageHero, crumbs, tracker, faqLd, fmtDate, BUILD_DATE, waLink } from '../layout.mjs';
import { reachBlock } from './home.mjs';

const admFaq = [
  ['How long does the online application take?', 'About 8 minutes. Your progress is saved on this device as you go, so you can stop and come back to it later.'],
  ['What is the application fee, and what does it cover?', `₹${inr(site.applicationFee)}. It covers processing your application and the IAME aptitude test, GD and interview. It is non-refundable.`],
  ['Can I apply before my final results are out?', 'Yes. Final-year and Class 12 students can apply now and are admitted provisionally, subject to meeting the minimum marks when results are declared.'],
  ['Do I need Aadhaar or my passport to apply?', 'No. We ask for Aadhaar and your blood group only at registration, after you accept an offer, because Bangalore University needs them. A passport is needed only for Global MBA students, before the overseas immersion.'],
  ['Can I apply offline?', 'Yes. Collect a form from the admissions office on campus, or ask us to WhatsApp you a printable copy. Submit it with the same fee and documents before the same deadlines.'],
  ['How will I know the result?', 'You’ll receive your selection letter by email and WhatsApp within 7 working days of your interview. You can also check your status online with your reference number.'],
  ['Which payment methods can I use?', `SBI Collect (net banking, card or UPI), direct UPI to ${site.upi}, or a demand draft in favour of “${site.trust}”. Keep the transaction reference: the form asks for it.`],
  ['Is the online payment safe?', 'Yes. Online payments go through the State Bank of India’s official SBI Collect gateway. IAME never sees or stores your card or bank details.'],
  ['Can I visit the campus before applying?', `Of course. Visit us ${site.hours}, or join the Admissions Open House on 13 December 2026.`],
];

// ── Small form builders for the Apply page ─────────────────────────────────
const opt = (o) => (Array.isArray(o) ? o : [o, o]);
// Pill choices: one tap instead of a dropdown. Wrapped in a fieldset.field so shared validation can flag it.
function pills(name, label, options, { required = true, full = false, hint = '', attrs = '' } = {}) {
  return `<fieldset class="field ap-group${full ? ' field--full' : ''}"${attrs}><legend>${label}</legend><div class="ap-pills">${options.map((o) => { const [v, t] = opt(o); return `<label><input type="radio" name="${name}" value="${esc(v)}"${required ? ' required' : ''}><span>${esc(t)}</span></label>`; }).join('')}</div>${hint}</fieldset>`;
}
function input(name, label, attrs = '', { full = false, hint = '', wrap = '' } = {}) {
  return `<label class="field${full ? ' field--full' : ''}"${wrap}><span>${label}</span><input name="${name}" ${attrs}>${hint}</label>`;
}
function drop(name, label, { accept = '.pdf,image/*', multiple = false, required = true, note = 'PDF, JPG or PNG · up to 5 MB', wrap = '' } = {}) {
  return `<label class="field field--full ap-drop"${wrap}><span>${label}</span><span class="ap-drop__box">${icon('upload')}<span class="ap-drop__t"><b data-drop-t>${multiple ? 'Choose files' : 'Choose a file'}</b><small>${note}</small></span>${icon('checkCircle', 'ap-drop__ok')}</span><input type="file" name="${name}" accept="${accept}"${multiple ? ' multiple' : ''}${required ? ' required' : ''}></label>`;
}
const why = (t, ic = 'info') => `<span class="why">${icon(ic)}${t}</span>`;
const screen = (n, title, lead, inner) => `
        <section class="ap-screen" data-screen="${n}" aria-labelledby="ap-s${n}"${n > 1 ? ' hidden' : ''}>
          <header class="ap-screen__head"><p class="ap-kicker">Step ${n} of 5</p><h2 class="ap-title" id="ap-s${n}">${title}</h2>${lead ? `<p class="ap-lead">${lead}</p>` : ''}</header>
          ${inner}
        </section>`;

const STEPS = ['Basics', 'About you', 'Education', 'Documents', 'Payment'];

// Apply Now = application + contact on one page (Navigation brief §10).
function applyPage() {
  const c = crumbs([['Home', '/'], ['Apply Now', '/apply/']]);
  const pgSpecs = programmes.filter((p) => p.level === 'PG').map((p) => `<optgroup label="${esc(p.name)}" data-for="${p.slug}">${p.specDetails.map((s) => `<option>${esc(s.name)}</option>`).join('')}</optgroup>`).join('');
  const transport = campusPages.find((x) => x.slug === 'transport');
  const upcoming = keyDates.filter((d) => d.date >= BUILD_DATE).slice(0, 6);
  const fee = inr(site.applicationFee);
  const tiles = programmes.map((p) => `<label class="ap-tile"><input type="radio" name="programme" value="${p.slug}" required><span class="ap-tile__b"><b>${esc(p.name)}</b><small>${p.level === 'PG' ? 'Postgraduate' : 'Undergraduate'} · ${esc(p.duration.split(' · ')[0])}</small></span>${icon('check', 'ap-tile__ok')}</label>`).join('');
  const allFaq = [
    ['What happens on test day?', `<b>Aptitude test</b> (45–60 min): English, reasoning, numbers and business awareness. MBA applicants with a valid PGCET / KMAT / MAT / CMAT / CAT score may skip it. <b>Group discussion</b> (MBA, ~15 min) or a <b>counselling session</b> with a parent (UG). Then a friendly <b>personal interview</b> with faculty (10–15 min). Online slots are available for students outside Bengaluru.`, 'tests'],
    ['Which documents do I need, and when?', `<b>To apply:</b> ${admissionDocs.application.map(esc).join('; ')}.<br><b>For a scholarship (optional):</b> ${scholarships.map((s) => `${esc(s.short)}: ${esc(s.docs[0])}`).join('; ')}.<br><b>After your offer, at registration:</b> ${admissionDocs.registration.map(esc).join('; ')}.`, 'documents'],
    ['Can I apply offline?', `Yes. Collect a form from the admissions office (${site.hours}) or ask us on WhatsApp for a printable PDF. Submit it with self-attested Stage 1 documents and a photograph, and pay ₹${fee} by UPI, card or DD in favour of “${esc(site.trust)}”. You get the same reference number as online applicants. Postal applications are no longer accepted.`, 'offline'],
    ...admFaq.filter(([q]) => !/apply offline/i.test(q)),
  ];
  const body = `
<section class="ap-hero">
  <div class="container">
    ${c.html}
    <div class="ap-hero__in">
      <p class="eyebrow">Admissions ${site.intakeYear}</p>
      <h1 class="display">Apply to IAME, <em>in a few minutes</em></h1>
      <p class="lead">Five short steps. Tap where you can, type only what we need. Your progress saves on this device as you go.</p>
      <ul class="ap-facts">
        <li>${icon('clock', 'ic-sm')} About 8 minutes</li>
        <li>${icon('rupee', 'ic-sm')} ₹${fee} application fee</li>
        <li>${icon('shield', 'ic-sm')} No Aadhaar needed</li>
        <li><a href="/application-status/">${icon('search', 'ic-sm')} Track an application</a></li>
      </ul>
    </div>
  </div>
</section>

<section class="ap-main" id="application">
  <div class="container">
    <div class="ap-shell">
      <div class="ap-resume" data-resume hidden>${icon('info', 'ic-sm')}<span><b>Welcome back.</b> We restored your progress.</span><button type="button" class="link" data-resume-reset>Start over</button></div>
      <form class="ap-card" data-apply novalidate data-upi="${esc(site.upi)}" data-payee="${esc(site.trust)}" data-fee="${site.applicationFee}">
        <ol class="ap-steps" aria-label="Application steps">
          ${STEPS.map((t, i) => `<li data-wstep="${i + 1}"><span class="ap-steps__n">${i + 1}</span><span class="ap-steps__t">${t}</span></li>`).join('')}
        </ol>
        <div class="ap-bar" aria-hidden="true"><span data-wprog></span></div>
${screen(1, 'Let’s start with the basics', 'Enough for a counsellor to reach you, even if you finish later.', `
          <div class="form-grid">
            ${input('name', 'Full name <i>(as on your marksheet)</i>', 'autocomplete="name" required', { full: true })}
            ${input('mobile', 'Mobile number', 'type="tel" inputmode="numeric" autocomplete="tel" required pattern="[0-9+ ]{10,14}" maxlength="14" placeholder="10-digit number"')}
            ${input('email', 'Email', 'type="email" autocomplete="email" required placeholder="you@example.com"')}
            <fieldset class="field field--full ap-group"><legend>Programme</legend><div class="ap-tiles">${tiles}</div></fieldset>
          </div>
          <p class="ap-fine">By continuing, you agree that IAME may call or WhatsApp you about your application.</p>`)}
${screen(2, 'A little about you', '', `
          <div class="form-grid">
            ${input('dob', 'Date of birth', 'type="date" required')}
            ${input('city', 'City you live in', 'autocomplete="address-level2" required')}
            ${pills('gender', 'Gender', ['Female', 'Male', 'Other'])}
            ${pills('category', 'Category', ['General', ['OBC', 'OBC / 2A–3B'], 'SC', 'ST', 'Category-1'], { hint: why('For reservation and eligibility relaxation.') })}
            ${input('parentName', 'Parent / guardian name', 'required')}
            ${input('parentMobile', 'Parent / guardian mobile', 'type="tel" inputmode="numeric" pattern="[0-9+ ]{10,14}" maxlength="14" required')}
            ${pills('hostel', 'Hostel', ['Required', ['Not required', 'Not needed'], ['Decide later', 'Later']])}
            ${pills('transport', 'College transport', ['Required', ['Not required', 'Not needed'], ['Decide later', 'Later']], { required: false })}
          </div>`)}
${screen(3, 'Your education', 'Expected marks are fine if your results aren’t out yet.', `
          <div class="form-grid" data-level="UG">
            ${input('b12', 'Class 12 / PUC board', 'required placeholder="e.g. Karnataka II PUC, CBSE"')}
            ${input('p12', 'Class 12 % <i>(or expected)</i>', 'type="number" min="0" max="100" step="0.01" inputmode="decimal" required')}
            ${pills('stream', 'Stream', ['Commerce', 'Science', ['Arts / Humanities', 'Arts'], 'Diploma'])}
            ${pills('s12', 'Class 12 status', [['passed', 'Passed'], ['appearing', 'Appearing this year']])}
            ${input('p10', 'Class 10 %', 'type="number" min="0" max="100" step="0.01" inputmode="decimal" required')}
          </div>
          <div class="form-grid" data-level="PG" hidden>
            ${input('degree', 'Degree', 'required placeholder="e.g. B.Com, BBA, B.E."')}
            ${input('university', 'University', 'required')}
            ${input('dpct', 'Aggregate % <i>(or CGPA)</i>', 'required placeholder="e.g. 64 or 7.2 CGPA"')}
            ${pills('dstatus', 'Degree status', [['completed', 'Completed'], ['final', 'Final year']])}
            <label class="field"><span>Entrance exam <i>(optional)</i></span><select name="exam"><option value="">Not taken yet</option><option>PGCET</option><option>KMAT</option><option>MAT</option><option>CMAT</option><option>CAT</option><option>XAT</option><option>GMAT</option></select></label>
            ${input('examScore', 'Score / percentile', '', { wrap: ' data-only="exam" hidden' })}
            ${pills('workex', 'Work experience', ['None', ['Less than 1 year', '< 1 yr'], ['1–3 years', '1–3 yrs'], ['More than 3 years', '3+ yrs']], { required: false, full: true })}
            <label class="field field--full" data-spec-wrap hidden><span>Specialisation interest <i>(you finalise it in semester 2)</i></span><select name="specialisation"><option value="">Not sure yet</option>${pgSpecs}</select></label>
          </div>`)}
${screen(4, 'Documents', 'Clear phone photos are fine. Aadhaar and blood group are <b>not</b> needed now.', `
          <div class="form-grid">
            ${drop('photo', 'Passport-size photo', { accept: 'image/*', note: 'JPG or PNG · up to 5 MB' })}
            ${drop('marksheets', 'Marksheets <i>(<span data-ms-hint>Class 10 & 12</span>)</i>', { multiple: true })}
            ${drop('scorecard', 'Entrance scorecard <i>(optional)</i>', { required: false, wrap: ' data-only="exam" hidden' })}
            <fieldset class="field field--full ap-group"><legend>Apply for a scholarship? <i>(optional)</i></legend><div class="ap-pills ap-pills--multi">${scholarships.map((s) => `<label><input type="checkbox" name="scholarships" value="${s.id}"><span>${esc(s.short)}</span></label>`).join('')}</div></fieldset>
            ${drop('schDocs', 'Scholarship documents', { multiple: true, required: false, wrap: ' data-only="sch" hidden' }).replace('</label>', '<span class="hint" data-sch-hint></span></label>')}
            <label class="field" data-only="single" hidden><span>Annual family income</span><select name="income"><option value="">Select</option><option>Below ₹1 lakh</option><option>₹1 – 2.5 lakh</option><option>₹2.5 – 8 lakh</option><option>Above ₹8 lakh</option></select>${why('Only for the Single Parent scholarship. Seen only by the Scholarship Committee.', 'lock')}</label>
            ${input('passport', 'Passport number <i>(optional)</i>', 'autocomplete="off"', { wrap: ' data-only="global" hidden', hint: why('Global MBA only, for the overseas immersion visa.', 'lock') })}
          </div>`)}
${screen(5, 'Application fee', '', `
          <div class="ap-fee">
            <div><span>Amount</span><b>₹${fee}</b><small>Covers processing, the aptitude test, GD and interview. Non-refundable.</small></div>
            <div class="ap-fee__ref"><span>Your application no.</span><b data-ref>IAME27-······</b><button type="button" class="ap-copy" data-copy="ref">Copy</button></div>
          </div>
          <fieldset class="field field--full ap-group"><legend>How would you like to pay?</legend>
            <div class="ap-pay">
              <label><input type="radio" name="payMethod" value="sbi" required><span>${icon('landmark')}<b>SBI Collect</b><small>Net banking, card or UPI</small></span></label>
              <label><input type="radio" name="payMethod" value="upi" required><span>${icon('wallet')}<b>UPI</b><small>GPay, PhonePe, BHIM</small></span></label>
              <label><input type="radio" name="payMethod" value="later" required><span>${icon('clock')}<b>Pay later</b><small>We’ll send a reminder</small></span></label>
            </div>
          </fieldset>
          <div class="ap-how" data-only="sbi" hidden>
            <ol><li>Open SBI Collect (opens in a new tab).</li><li>Choose <b>COLLEGE FEES</b> as the payment category.</li><li>Pay <b>₹${fee}</b> and add your application no. <b data-ref></b> wherever a reference or remarks is asked.</li></ol>
            <a class="btn btn--ink btn--sm" href="${site.sbiCollect}" target="_blank" rel="noopener" data-track="payment_click">Open SBI Collect ${icon('external', 'ic-sm')}</a>
          </div>
          <div class="ap-how" data-only="upi" hidden>
            <p>Pay <b>₹${fee}</b> to <b>${esc(site.trust)}</b>. On your phone, the button opens your UPI app with the amount and note filled in.</p>
            <div class="ap-how__row"><a class="btn btn--ink btn--sm ap-upi-btn" data-upi-link href="upi://pay?pa=${encodeURIComponent(site.upi)}&pn=${encodeURIComponent(site.trust)}&am=${site.applicationFee}&cu=INR">Pay in UPI app ${icon('arrowRight', 'ic-sm')}</a><span class="ap-upi"><b>${esc(site.upi)}</b><button type="button" class="ap-copy" data-copy="upi">Copy</button></span></div>
          </div>
          <div class="form-grid" data-only="paid" hidden>
            ${input('txn', 'Transaction / UTR reference', 'required autocomplete="off" placeholder="From your payment confirmation"')}
            ${drop('receipt', 'Receipt or screenshot <i>(optional)</i>', { required: false, note: 'Helps us verify faster' })}
          </div>
          <p class="ap-fine" data-only="later" hidden>You can submit now. We’ll WhatsApp you a payment reminder with your application number, and your interview slot is confirmed once the fee is received.</p>
          <label class="check ap-consent"><input type="checkbox" name="declaration" required><span>The information I’ve given is true, and I consent to IAME processing my data for admission under the <a href="/privacy-policy/" target="_blank">privacy policy</a>. If I’m under 18, my parent or guardian consents for me.</span></label>`)}

        <section class="ap-screen" data-screen="6" hidden aria-labelledby="ap-s6" data-confirm>
          <div class="ap-done">
            <span class="ap-done__badge">${icon('check')}</span>
            <h2 class="ap-title" id="ap-s6" tabindex="-1">You’re in, <span data-c-name></span>.</h2>
            <p class="ap-lead">Your application has been received.</p>
            <div class="ap-done__ref"><span>Application no.</span><b data-ref></b></div>
            <p class="small" data-c-ack></p>
            <dl class="ap-sum" data-c-summary></dl>
            <ol class="ap-next">
              <li><b>1</b><span>We verify your documents and payment within 2 working days.</span></li>
              <li><b>2</b><span>Your test, GD and interview slot arrives on email and WhatsApp.</span></li>
              <li><b>3</b><span>Selection letter within 7 working days of your interview.</span></li>
            </ol>
            <div class="btn-row" style="justify-content:center">
              <a class="btn btn--brand" data-c-status href="/application-status/">Track status</a>
              <button type="button" class="btn btn--outline" onclick="window.print()">${icon('printer')} Save acknowledgement</button>
            </div>
          </div>
        </section>

        <div class="form-msg" data-form-msg role="status" aria-live="polite"></div>
        <div class="ap-nav" data-wnav>
          <button type="button" class="ap-back" data-back hidden>${icon('chevronLeft', 'ic-sm')} Back</button>
          <span class="ap-saved" data-saved aria-live="polite"></span>
          <button type="submit" class="btn ap-cta" data-next>Continue ${icon('arrowRight', 'ic-sm')}</button>
        </div>
      </form>

      <div class="ap-help" id="contact">
        <p><b>Stuck, or rather talk?</b> Admissions is open ${site.hours}.</p>
        <div class="ap-help__links">
          <a href="${waLink('Hi IAME, I would like to talk to a counsellor about admissions.')}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon('whatsapp', 'ic-sm')} WhatsApp</a>
          <a href="${site.phoneHref}" data-track="call_click">${icon('phone', 'ic-sm')} ${site.phone}</a>
          <a href="mailto:${site.email}">${icon('mail', 'ic-sm')} Email</a>
          <a href="#visit">${icon('mapPin', 'ic-sm')} Visit</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt ap-band" id="journey">
  <div class="container">
    <div data-tabs>
      <div class="ap-band__head">
        ${head({ eyebrow: 'After you apply', title: 'How admission <em>works</em>' })}
        <div class="tabs__list" role="tablist" aria-label="Programme level"><button role="tab" id="at-pg" aria-controls="ap-pg" aria-selected="true">MBA</button><button role="tab" id="at-ug" aria-controls="ap-ug" aria-selected="false" tabindex="-1">BBA / B.Com</button></div>
      </div>
      <div class="ap-journey">
        <div id="ap-pg" role="tabpanel" aria-labelledby="at-pg">${tracker(journey.PG, { id: 'adm-pg' })}</div>
        <div id="ap-ug" role="tabpanel" aria-labelledby="at-ug" hidden>${tracker(journey.UG, { id: 'adm-ug' })}</div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="key-info">
  <div class="container">
    ${head({ eyebrow: 'Key information', title: 'Fees, dates <em>and scholarships</em>' })}
    <div class="keyinfo">
      <div class="ap-panel">
        <h3 class="h4">Programme fees</h3>
        <div class="table-wrap table-wrap--flat mt-16">
          <table class="table">
            <thead><tr><th scope="col">Programme</th><th scope="col" class="num">Per year</th><th scope="col" class="num">Total</th></tr></thead>
            <tbody>${programmes.map((p) => `<tr><th scope="row"><a class="link" href="/programmes/${p.slug}/#fees">${esc(p.name)}</a></th><td class="num">₹${inr(p.feePerYear)}</td><td class="num">₹${inr(p.feeTotal)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="xsmall muted mt-16">Pay the Semester 1 fee within 15 days of your offer. <a class="link" href="/assets/docs/fee-schedule-2027-28.pdf" download>Fee schedule (PDF)</a> · <a class="link" href="/refund-policy/">Refund policy</a></p>
      </div>
      <div class="ap-panel" id="key-dates">
        <h3 class="h4">Key dates</h3>
        <ol class="timeline mt-8">${upcoming.map((d, i) => `<li class="${i === 0 ? 'is-next' : ''}"><span class="tl-date">${fmtDate(d.date, { day: 'numeric', month: 'short' })}</span><span class="tl-dot"></span><span>${esc(d.label)}</span></li>`).join('')}</ol>
        <a class="link mt-16" href="/announcements/">All announcements ${icon('arrowRight', 'ic-sm')}</a>
      </div>
      <div class="ap-panel">
        <h3 class="h4">Scholarships</h3>
        <ul class="sch-mini mt-16">${scholarships.map((s) => `<li>${icon(s.icon)}<span><b>${esc(s.short)}</b><small>${esc(s.benefit)}</small></span></li>`).join('')}</ul>
        <a class="link mt-16" href="/scholarships/#finder">Check what you may get ${icon('arrowRight', 'ic-sm')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt ap-band" id="before">
  <div class="container">
    <div class="split">
      <div>
        ${head({ eyebrow: 'Questions', title: 'Good to know <em>before you apply</em>' })}
        <p class="shead__lead">Can’t find your answer? <a class="link" href="#contact">Talk to admissions</a>.</p>
      </div>
      <div class="faq faq--cards" id="support">${allFaq.map(([q, a, id]) => `
        <details class="faq__item"${id ? ` id="${id}"` : ''}>
          <summary><span>${esc(q)}</span>${icon('plus', 'faq__ic')}</summary>
          <div class="faq__a"><p>${a}</p></div>
        </details>`).join('')}</div>
    </div>
  </div>
</section>

<section class="section" id="visit">
  <div class="container">
    ${head({ eyebrow: 'Visit us', title: 'Map, directions <em>and college pickup</em>' })}
    ${reachBlock({ contactLink: false })}
    <div class="routes routes--4 mt-32">${transport.routes.map((r) => `<div class="route"><h3 class="h4">${icon('bus', 'ic-sm')} ${esc(r.name)}</h3><p class="xsmall muted mt-8">Pickup ${r.stops[0][1]} AM from ${esc(r.stops[0][0])} · drop-off after classes</p></div>`).join('')}</div>
    <p class="small mt-16"><a class="link" href="/student-life/transport/">Full pickup and drop timings for every stop ${icon('arrowRight', 'ic-sm')}</a></p>
  </div>
</section>`;
  return { path: '/apply/', title: `Apply Now & Contact Admissions ${site.intakeYear}`, description: `Apply to IAME Bengaluru for ${site.intakeYear} in about 8 minutes, or contact admissions: ${site.phone}, WhatsApp, ${site.email}. Fees, key dates, scholarships, map and directions on one page.`, body, scripts: ['apply.js'], jsonld: [c.ld, faqLd(allFaq.map(([q, a]) => [q, a]))] };
}

function statusPage() {
  const c = crumbs([['Home', '/'], ['Apply Now', '/apply/'], ['Application status', '/application-status/']]);
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Application status', title: 'Track your <em>application</em>', lead: 'Enter the reference number from your acknowledgement and the mobile number you applied with.' })}
<section class="section" style="padding-top:0">
  <div class="container container--narrow">
    <form class="card" data-status novalidate>
      <div class="form-grid" style="margin-top:0">
        <label class="field"><span>Reference number</span><input name="ref" required placeholder="e.g. IAME27-K3F9QX" autocapitalize="characters" autocomplete="off"></label>
        <label class="field"><span>Mobile number</span><input name="mobile" type="tel" inputmode="numeric" required pattern="[0-9+ ]{10,14}"></label>
      </div>
      <button class="btn btn--brand" type="submit">${icon('search')} Check status</button>
      <div class="status" data-status-out aria-live="polite"></div>
    </form>
    <p class="small muted mt-24">Can’t find your reference number? It’s in your acknowledgement email and WhatsApp message. You can also <a class="link" href="${waLink('Hi IAME, I would like to check my application status.')}" target="_blank" rel="noopener">ask us on WhatsApp</a> or call <a class="link" href="${site.phoneHref}">${site.phone}</a>.</p>
  </div>
</section>`;
  return { path: '/application-status/', title: 'Check Application Status', description: 'Track your IAME application with your reference number and mobile number.', body, scripts: ['status.js'], jsonld: [c.ld] };
}

export default function admissionsPages() { return [applyPage(), statusPage()]; }
