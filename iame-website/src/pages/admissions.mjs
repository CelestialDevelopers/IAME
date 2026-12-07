import { icon } from '../icons.mjs';
import { site, programmes, journey, keyDates, admissionDocs, scholarships, addressOneLine, campusPages, inr } from '../data.mjs';
import { esc, head, pageHero, crumbs, tracker, faq, faqLd, noteBox, fmtDate, BUILD_DATE, waLink, programmeOptions, enquiryForm } from '../layout.mjs';
import { reachBlock } from './home.mjs';

const admFaq = [
  ['How long does the online application take?', 'About 10 minutes. Your progress is saved on this device as you go, so you can stop and come back to it later.'],
  ['What is the application fee, and what does it cover?', `₹${inr(site.applicationFee)}. It covers processing your application and the IAME aptitude test, GD and interview. It is non-refundable.`],
  ['Can I apply before my final results are out?', 'Yes. Final-year and Class 12 students can apply now and are admitted provisionally, subject to meeting the minimum marks when results are declared.'],
  ['Do I need Aadhaar or my passport to apply?', 'No. We ask for Aadhaar and your blood group only at registration, after you accept an offer, because Bangalore University needs them. A passport is needed only for Global MBA students, before the overseas immersion.'],
  ['Can I apply offline?', 'Yes. Collect a form from the admissions office on campus, or ask us to WhatsApp you a printable copy. Submit it with the same fee and documents before the same deadlines.'],
  ['How will I know the result?', 'You’ll receive your selection letter by email and WhatsApp within 7 working days of your interview. You can also check your status online with your reference number.'],
  ['Which payment methods can I use?', `SBI Collect (net banking, card or UPI), direct UPI to ${site.upi}, or a demand draft in favour of “${site.trust}”. Keep the transaction reference: the form asks for it.`],
  ['Is the online payment safe?', 'Yes. Online payments go through the State Bank of India’s official SBI Collect gateway. IAME never sees or stores your card or bank details.'],
  ['Can I visit the campus before applying?', `Of course. Visit us ${site.hours}, or join the Admissions Open House on 13 December 2026.`],
];

// Apply Now = application + contact on one page (Navigation brief §10).
function applyPage() {
  const c = crumbs([['Home', '/'], ['Apply Now', '/apply/']]);
  const pgSpecs = programmes.filter((p) => p.level === 'PG').map((p) => `<optgroup label="${esc(p.name)}" data-for="${p.slug}">${p.specDetails.map((s) => `<option>${esc(s.name)}</option>`).join('')}</optgroup>`).join('');
  const transport = campusPages.find((x) => x.slug === 'transport');
  const upcoming = keyDates.filter((d) => d.date >= BUILD_DATE).slice(0, 6);
  const body = `
<section class="phero phero--apply">
  <div class="container">
    ${c.html}
    <div class="apply-head">
      <div>
        <p class="eyebrow">Apply Now · ${site.intakeYear}</p>
        <h1 class="display">Apply to IAME, <em>or just ask us</em></h1>
        <p class="lead">Three short steps, about 10 minutes, saved as you go. Not ready yet? Every way to reach admissions is right here.</p>
      </div>
      <div class="apply-head__links">
        <a class="link" href="#contact">${icon('phone', 'ic-sm')} Contact details</a>
        <a class="link" href="#key-info">${icon('wallet', 'ic-sm')} Fees, dates & scholarships</a>
        <a class="link" href="/application-status/">${icon('search', 'ic-sm')} Check application status</a>
      </div>
    </div>
    <div class="journey-top" data-tabs id="journey">
      <div class="journey-top__head">
        <p class="wsub">Your admission journey</p>
        <div class="tabs__list" role="tablist" aria-label="Programme level"><button role="tab" id="at-pg" aria-controls="ap-pg" aria-selected="true">MBA (PG)</button><button role="tab" id="at-ug" aria-controls="ap-ug" aria-selected="false" tabindex="-1">BBA / B.Com (UG)</button></div>
      </div>
      <div id="ap-pg" role="tabpanel" aria-labelledby="at-pg">${tracker(journey.PG, { id: 'adm-pg' })}</div>
      <div id="ap-ug" role="tabpanel" aria-labelledby="at-ug" hidden>${tracker(journey.UG, { id: 'adm-ug' })}</div>
    </div>
  </div>
</section>

<section class="section section--tight" id="application">
  <div class="container">
    <div class="note" data-resume hidden style="margin-bottom:24px">${icon('info')}<div><b>Welcome back.</b> You have an application in progress. <button type="button" class="link" data-resume-go>Resume where you left off</button> · <button type="button" class="link" data-resume-reset>Start over</button></div></div>
    <div class="apply-grid">
      <div class="wizard">
        <ol class="wsteps" aria-label="Steps to enrolment">
          <li data-wstep="1"><span class="n">1</span><span>Enquiry<small>30 seconds</small></span></li>
          <li data-wstep="2"><span class="n">2</span><span>Application<small>Personal, academic, preferences</small></span></li>
          <li data-wstep="3"><span class="n">3</span><span>Documents & payment<small>Uploads and ₹${inr(site.applicationFee)} fee</small></span></li>
        </ol>
      <form class="wcard" data-apply novalidate>
        <div class="wprog" aria-hidden="true"><span data-wprog style="width:14%"></span></div>

        <section data-screen="1" data-step="1" aria-labelledby="s1">
          <div class="wcard__head"><div><p class="wsub">Step 1 of 3 · Enquiry</p><h2 class="h3" id="s1">Let’s start with the basics</h2></div></div>
          <p class="muted small">This gets you a counsellor straight away, even if you finish the rest later.</p>
          <div class="form-grid">
            <label class="field"><span>Full name (as on marksheet)</span><input name="name" autocomplete="name" required></label>
            <label class="field"><span>Mobile number</span><input name="mobile" type="tel" inputmode="numeric" autocomplete="tel" required pattern="[0-9+ ]{10,14}"></label>
            <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
            <label class="field"><span>City</span><input name="city" autocomplete="address-level2" required></label>
            <label class="field field--full"><span>Programme you’re applying for</span><select name="programme" required>${programmeOptions('', { includeUnsure: false })}</select></label>
          </div>
          <label class="check"><input type="checkbox" name="contactConsent" required><span>IAME may call or WhatsApp me about my application.</span></label>
        </section>

        <section data-screen="2" data-step="2" aria-labelledby="s2a" hidden>
          <div class="wcard__head"><div><p class="wsub">Step 2 of 3 · Personal details</p><h2 class="h3" id="s2a">About you</h2></div></div>
          <div class="form-grid">
            <label class="field"><span>Date of birth</span><input name="dob" type="date" required></label>
            <label class="field"><span>Gender</span><select name="gender" required><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></label>
            <label class="field"><span>Category</span><select name="category" required><option value="">Select</option><option>General</option><option>OBC / Category 2A–3B</option><option>SC</option><option>ST</option><option>Category-1</option></select><span class="why">${icon('info')}Needed for reservation and eligibility relaxation.</span></label>
            <label class="field"><span>State of domicile</span><input name="state" required placeholder="e.g. Karnataka"></label>
            <label class="field field--full"><span>Address</span><input name="address" autocomplete="street-address" required></label>
            <label class="field"><span>PIN code</span><input name="pin" inputmode="numeric" pattern="[0-9]{6}" required></label>
            <label class="field"><span>Nationality</span><input name="nationality" value="Indian" required></label>
            <label class="field"><span>Parent / guardian name</span><input name="parentName" required></label>
            <label class="field"><span>Parent / guardian mobile</span><input name="parentMobile" type="tel" inputmode="numeric" pattern="[0-9+ ]{10,14}" required></label>
          </div>
        </section>

        <section data-screen="3" data-step="2" aria-labelledby="s2b" hidden>
          <div class="wcard__head"><div><p class="wsub">Step 2 of 3 · Academic details</p><h2 class="h3" id="s2b">Your education</h2></div></div>
          <div data-level="UG">
            <div class="form-grid">
              <label class="field"><span>Class 10 board</span><input name="b10" required placeholder="e.g. Karnataka SSLC, CBSE"></label>
              <label class="field"><span>Class 10 %</span><input name="p10" type="number" min="0" max="100" step="0.01" required></label>
              <label class="field"><span>Class 12 / PUC board</span><input name="b12" required placeholder="e.g. Karnataka II PUC, CBSE"></label>
              <label class="field"><span>Stream</span><select name="stream" required><option value="">Select</option><option>Commerce</option><option>Science</option><option>Arts / Humanities</option><option>Diploma</option></select></label>
              <label class="field"><span>Class 12 status</span><select name="s12" required><option value="">Select</option><option value="passed">Passed</option><option value="appearing">Appearing this year</option></select></label>
              <label class="field"><span>Class 12 % <i>(or expected)</i></span><input name="p12" type="number" min="0" max="100" step="0.01" required></label>
            </div>
          </div>
          <div data-level="PG" hidden>
            <div class="form-grid">
              <label class="field"><span>Degree</span><input name="degree" required placeholder="e.g. B.Com, BBA, B.E., B.Sc"></label>
              <label class="field"><span>University</span><input name="university" required></label>
              <label class="field"><span>Status</span><select name="dstatus" required><option value="">Select</option><option value="completed">Completed</option><option value="final">Final year, results awaited</option></select></label>
              <label class="field"><span>Aggregate % <i>(or CGPA)</i></span><input name="dpct" required placeholder="e.g. 64 or 7.2 CGPA"></label>
              <label class="field"><span>Entrance exam</span><select name="exam"><option value="">Not taken yet</option><option>PGCET</option><option>KMAT</option><option>MAT</option><option>CMAT</option><option>CAT</option><option>XAT</option><option>GMAT</option></select></label>
              <label class="field"><span>Score / percentile <i>(if available)</i></span><input name="examScore"></label>
              <label class="field"><span>Work experience</span><select name="workex"><option>None</option><option>Less than 1 year</option><option>1–3 years</option><option>More than 3 years</option></select></label>
            </div>
          </div>
        </section>

        <section data-screen="4" data-step="2" aria-labelledby="s2c" hidden>
          <div class="wcard__head"><div><p class="wsub">Step 2 of 3 · Programme & preferences</p><h2 class="h3" id="s2c">Your preferences</h2></div></div>
          <div class="form-grid">
            <label class="field field--full" data-spec-wrap hidden><span>Specialisation interest <i>(you finalise this in semester 2)</i></span><select name="specialisation"><option value="">Not sure yet</option>${pgSpecs}</select></label>
            <label class="field"><span>Hostel</span><select name="hostel" required><option value="">Select</option><option>Required</option><option>Not required</option><option>Decide later</option></select></label>
            <label class="field"><span>College transport</span><select name="transport"><option>Not required</option><option>Required</option><option>Decide later</option></select></label>
            <label class="field field--full"><span>How did you hear about IAME?</span><select name="heard"><option value="">Select</option><option>Google search</option><option>Instagram / Facebook / YouTube</option><option>Friend or family</option><option>School / college visit</option><option>Newspaper / hoarding</option><option>Education fair</option><option>Other</option></select></label>
          </div>
          <fieldset style="border:0;padding:0;margin:8px 0 0">
            <legend class="h4" style="margin-bottom:10px">I’d like to apply for a scholarship <span class="muted small" style="font-weight:500">(optional)</span></legend>
            <div class="choices">${scholarships.map((s) => `<label class="choice"><input type="checkbox" name="scholarships" value="${s.id}">${esc(s.short)}</label>`).join('')}</div>
          </fieldset>
        </section>

        <section data-screen="5" data-step="3" aria-labelledby="s3a" hidden>
          <div class="wcard__head"><div><p class="wsub">Step 3 of 3 · Documents</p><h2 class="h3" id="s3a">Upload your documents</h2></div></div>
          <p class="muted small">PDF, JPG or PNG, up to 5 MB each. Clear phone photos are fine.</p>
          <div class="form-grid">
            <label class="field field--full"><span>Passport-size photograph</span><input type="file" name="photo" accept="image/*" required></label>
            <label class="field field--full"><span>Marksheets <i>(${'Class 10 & 12 for UG · all degree semesters for PG'})</i></span><input type="file" name="marksheets" accept=".pdf,image/*" multiple required></label>
            <label class="field field--full" data-only="PG" hidden><span>Entrance scorecard <i>(optional)</i></span><input type="file" name="scorecard" accept=".pdf,image/*"></label>
            <label class="field field--full" data-only="sch" hidden><span>Scholarship documents</span><input type="file" name="schDocs" accept=".pdf,image/*" multiple><span class="hint" data-sch-hint></span></label>
            <label class="field" data-only="single" hidden><span>Annual family income <i>(range)</i></span><select name="income"><option value="">Select</option><option>Below ₹1 lakh</option><option>₹1 – 2.5 lakh</option><option>₹2.5 – 8 lakh</option><option>Above ₹8 lakh</option></select><span class="why">${icon('lock')}Asked only because you chose the Single Parent scholarship. Seen only by the Scholarship Committee.</span></label>
            <label class="field" data-only="global" hidden><span>Passport number <i>(optional now)</i></span><input name="passport" autocomplete="off"><span class="why">${icon('lock')}Global MBA only, for the overseas immersion visa. You can add it later.</span></label>
          </div>
          ${noteBox('Aadhaar and blood group are <b>not</b> needed now. We collect them at registration, after you accept an offer, for Bangalore University records.')}
        </section>

        <section data-screen="6" data-step="3" aria-labelledby="s3b" hidden>
          <div class="wcard__head"><div><p class="wsub">Step 3 of 3 · Payment</p><h2 class="h3" id="s3b">Application fee</h2></div></div>
          <div class="pay__amt mt-16"><div><span>Amount payable</span><br><b>₹${inr(site.applicationFee)}</b></div><span style="max-width:260px;text-align:right">For application processing and the aptitude test, GD & interview. Non-refundable.</span></div>
          <div class="pay">
            <div class="pay__opt"><b>${icon('lock', 'ic-sm')} Pay online: SBI Collect</b><p>The official State Bank of India gateway. Choose “IAME Application Fee”, then pay by net banking, card or UPI.</p><a class="btn btn--ink btn--sm mt-16" href="${site.sbiCollect}" target="_blank" rel="noopener" data-track="payment_click">Open SBI Collect ${icon('external', 'ic-sm')}</a></div>
            <div class="pay__opt"><b>${icon('wallet', 'ic-sm')} Pay by UPI</b><p>UPI ID: <b style="display:inline;user-select:all">${site.upi}</b><br>Payee: ${esc(site.trust)}. Add your name in the remarks.</p></div>
          </div>
          <div class="form-grid">
            <label class="field"><span>Transaction / UTR reference</span><input name="txn" required autocomplete="off"></label>
            <label class="field"><span>Payment receipt or screenshot</span><input type="file" name="receipt" accept=".pdf,image/*" required></label>
          </div>
          <label class="check"><input type="checkbox" name="declaration" required><span>I confirm that the information I’ve given is true. I understand that admission may be cancelled if it’s found to be false.</span></label>
          <label class="check mt-8"><input type="checkbox" name="privacyConsent" required><span>I consent to IAME processing my personal data for admission, as described in the <a href="/privacy-policy/" target="_blank">privacy policy</a>. If I am under 18, my parent or guardian gives this consent on my behalf.</span></label>
        </section>

        <section data-screen="7" hidden aria-labelledby="s4" data-confirm>
          <div class="confirm">
            ${icon('check', 'ic-big')}
            <h2 class="h2" id="s4" tabindex="-1">Application submitted</h2>
            <p class="muted mt-8">Thank you, <span data-c-name></span>. Your application has been received.</p>
            <div class="refno"><span>Your reference number</span><b data-c-ref></b></div>
            <p class="small" data-c-ack></p>
            <dl class="summary" data-c-summary></dl>
            <h3 class="h4 mt-32" style="text-align:left">What happens next</h3>
            <ul class="list-check mt-16" style="text-align:left">
              <li>${icon('check')}We verify your payment and documents within 2 working days.</li>
              <li>${icon('check')}You receive your test, GD and interview slot on email and WhatsApp.</li>
              <li>${icon('check')}Selection letter within 7 working days of your interview.</li>
            </ul>
            <div class="btn-row mt-32" style="justify-content:center">
              <a class="btn btn--brand" data-c-status href="/application-status/">Track application status</a>
              <button type="button" class="btn btn--outline" onclick="window.print()">${icon('printer')} Print / save acknowledgement</button>
            </div>
          </div>
        </section>

        <div class="form-msg" data-form-msg role="status" aria-live="polite"></div>
        <div class="wnav" data-wnav>
          <button type="button" class="btn btn--outline" data-back hidden>${icon('chevronLeft')} Back</button>
          <button type="button" class="link" data-save hidden>Save & finish later</button>
          <button type="submit" class="btn btn--brand" data-next>Save & continue ${icon('arrowRight')}</button>
        </div>
      </form>
      </div>
      <aside class="contact-panel" id="contact" aria-labelledby="contact-t">
        <div class="card">
          <h2 class="h3" id="contact-t">Talk to admissions</h2>
          <p class="muted small mt-8">Not ready to apply? Reach us any way you like.</p>
          <ul class="cpanel">
            <li>${icon('phone')}<div><b>Phone</b><a href="${site.phoneHref}" data-track="call_click">${site.phone}</a></div></li>
            <li>${icon('whatsapp')}<div><b>WhatsApp</b><a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click">Chat with admissions</a></div></li>
            <li>${icon('mail')}<div><b>Email</b><a href="mailto:${site.email}">${site.email}</a></div></li>
            <li>${icon('mapPin')}<div><b>Address</b><span>${esc(addressOneLine)}</span></div></li>
            <li>${icon('clock')}<div><b>Office hours</b><span>${site.hours}</span></div></li>
          </ul>
          <a class="btn btn--brand btn--block mt-16" href="${waLink('Hi IAME, I would like to talk to a counsellor about admissions.')}" target="_blank" rel="noopener" data-track="counsellor_click">${icon('chat')} Talk to a counsellor</a>
        </div>
        ${enquiryForm({ id: 'callback', title: 'Request a callback', kind: 'callback' })}
      </aside>
    </div>
  </div>
</section>

<section class="section section--alt" id="key-info">
  <div class="container">
    ${head({ eyebrow: 'Key information', title: 'Fees, dates and scholarships, <em>without leaving this page</em>' })}
    <div class="keyinfo">
      <div class="card">
        <h3 class="h4">Programme fee snapshot</h3>
        <div class="table-wrap table-wrap--flat mt-16">
          <table class="table">
            <thead><tr><th scope="col">Programme</th><th scope="col" class="num">Per year</th><th scope="col" class="num">Total</th></tr></thead>
            <tbody>${programmes.map((p) => `<tr><th scope="row"><a class="link" href="/programmes/${p.slug}/#fees">${esc(p.name)}</a></th><td class="num">₹${inr(p.feePerYear)}</td><td class="num">₹${inr(p.feeTotal)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="xsmall muted mt-16">Application fee ₹${inr(site.applicationFee)} (non-refundable). Pay the Semester 1 fee within 15 days of your offer. <a class="link" href="/assets/docs/fee-schedule-2027-28.pdf" download>Full fee schedule (PDF)</a> · <a class="link" href="/refund-policy/">Refund policy</a></p>
      </div>
      <div class="card" id="key-dates">
        <h3 class="h4">Key dates</h3>
        <ol class="timeline mt-8">${upcoming.map((d, i) => `<li class="${i === 0 ? 'is-next' : ''}"><span class="tl-date">${fmtDate(d.date, { day: 'numeric', month: 'short' })}</span><span class="tl-dot"></span><span>${esc(d.label)}</span></li>`).join('')}</ol>
        <a class="link mt-16" href="/announcements/">All announcements ${icon('arrowRight', 'ic-sm')}</a>
      </div>
      <div class="card">
        <h3 class="h4">Scholarships</h3>
        <ul class="sch-mini mt-16">${scholarships.map((s) => `<li>${icon(s.icon)}<span><b>${esc(s.short)}</b><small>${esc(s.benefit)}</small></span></li>`).join('')}</ul>
        <a class="link mt-16" href="/scholarships/#finder">Check what you may get ${icon('arrowRight', 'ic-sm')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section" id="before">
  <div class="container">
    ${head({ eyebrow: 'Before you apply', title: 'Test day, documents <em>and the offline option</em>', lead: 'Tap to open. Everything you need, nothing you don’t.' })}
    <div class="faq faq--cards">
      <details class="faq__item" id="tests">
        <summary><span>${icon('target')} What happens on test day</span>${icon('plus', 'faq__ic')}</summary>
        <div class="faq__a"><div class="grid grid-3">
          <div><p class="wsub">About 45–60 minutes</p><h3 class="h4 mt-8">Aptitude test</h3><p>English, logical reasoning, basic numbers and business awareness. MBA applicants with a valid PGCET / KMAT / MAT / CMAT / CAT score may skip it.</p></div>
          <div><p class="wsub">About 15 minutes</p><h3 class="h4 mt-8">Group discussion (MBA) / counselling (UG)</h3><p>MBA: a relaxed discussion in groups of 6–8. UG: a counselling session with a parent to choose the right programme.</p></div>
          <div><p class="wsub">About 10–15 minutes</p><h3 class="h4 mt-8">Personal interview</h3><p>A friendly conversation with faculty about your interests and goals. Online slots are available for students outside Bengaluru.</p></div>
        </div></div>
      </details>
      <details class="faq__item" id="documents">
        <summary><span>${icon('fileText')} Documents, and when we ask for them</span>${icon('plus', 'faq__ic')}</summary>
        <div class="faq__a"><div class="grid grid-3">
          <div><p class="wsub">Stage 1</p><h3 class="h4 mt-8">To apply</h3><ul class="list-check mt-16">${admissionDocs.application.map((d) => `<li>${icon('check')}${esc(d)}</li>`).join('')}</ul></div>
          <div><p class="wsub">Stage 2 · optional</p><h3 class="h4 mt-8">For a scholarship</h3><ul class="list-check mt-16">${scholarships.map((s) => `<li>${icon('check')}<span><b>${esc(s.short)}:</b> ${esc(s.docs[0])}</span></li>`).join('')}</ul></div>
          <div><p class="wsub">Stage 3 · after your offer</p><h3 class="h4 mt-8">At registration</h3><ul class="list-check mt-16">${admissionDocs.registration.map((d) => `<li>${icon('check')}${esc(d)}</li>`).join('')}</ul></div>
        </div>
        <p class="small mt-16">We don’t ask for Aadhaar, passport, blood group or family income to apply. Each is collected later, with a reason, under the <a href="/privacy-policy/">privacy policy</a>.</p></div>
      </details>
      <details class="faq__item" id="offline">
        <summary><span>${icon('building')} Prefer paper? Apply offline</span>${icon('plus', 'faq__ic')}</summary>
        <div class="faq__a">
          <ol class="steps-h steps-h--4">
            <li><b>Collect the form</b><p>From the admissions office, ${site.hours}. Or ask on WhatsApp for a printable PDF.</p></li>
            <li><b>Fill in & attach</b><p>Self-attested copies of the Stage 1 documents and a photograph.</p></li>
            <li><b>Submit & pay</b><p>At the admissions office. ₹${inr(site.applicationFee)} by UPI, card or DD in favour of “${esc(site.trust)}”.</p></li>
            <li><b>Get your reference</b><p>The same reference number as online applicants, so you can track it online.</p></li>
          </ol>
          <p class="small mt-16">Postal (speed-post) applications are no longer accepted.</p>
        </div>
      </details>
    </div>
  </div>
</section>

<section class="section section--alt" id="visit">
  <div class="container">
    ${head({ eyebrow: 'Visit us', title: 'Map, directions <em>and college pickup</em>' })}
    ${reachBlock({ contactLink: false })}
    <div class="routes routes--4 mt-32">${transport.routes.map((r) => `<div class="route"><h3 class="h4">${icon('bus', 'ic-sm')} ${esc(r.name)}</h3><p class="xsmall muted mt-8">Pickup ${r.stops[0][1]} AM from ${esc(r.stops[0][0])} · drop-off after classes</p></div>`).join('')}</div>
    <p class="small mt-16"><a class="link" href="/student-life/transport/">Full pickup and drop timings for every stop ${icon('arrowRight', 'ic-sm')}</a></p>
  </div>
</section>

<section class="section" id="support">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">Support</p>
        <h2 class="h2">Application & payment <em>questions</em></h2>
        <p class="shead__lead">Can’t find your answer? <a class="link" href="#contact">Talk to admissions</a>.</p>
      </div>
      ${faq(admFaq)}
    </div>
  </div>
</section>`;
  return { path: '/apply/', title: `Apply Now & Contact Admissions ${site.intakeYear}`, description: `Apply to IAME Bengaluru for ${site.intakeYear} in about 10 minutes, or contact admissions: ${site.phone}, WhatsApp, ${site.email}. Fees, key dates, scholarships, map and directions on one page.`, body, scripts: ['apply.js'], jsonld: [c.ld, faqLd(admFaq)] };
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
