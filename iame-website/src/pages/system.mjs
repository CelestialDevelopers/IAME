import { icon } from '../icons.mjs';
import { site, addressOneLine, announcements, programmes } from '../data.mjs';
import { esc, head, pageHero, crumbs, noteBox, fmtDate, BUILD_DATE, nav } from '../layout.mjs';

const policyShell = (path, title, lead, html, updated = '1 December 2026') => {
  const c = crumbs([['Home', '/'], [title, path]]);
  return {
    path, title, description: lead, jsonld: [c.ld],
    body: `${pageHero({ crumbs: c, eyebrow: 'Policies', title: esc(title), lead: esc(lead) })}
<section class="section" style="padding-top:0"><div class="container container--narrow"><p class="xsmall muted">Last updated: ${updated}</p><div class="prose mt-24">${html}</div></div></section>`,
  };
};

function privacy() {
  return policyShell('/privacy-policy/', 'Privacy Policy', 'How IAME collects, uses and protects your personal data, in line with India’s Digital Personal Data Protection Act, 2023.', `
<p>${esc(site.name)} (“IAME”, “we”), run by ${esc(site.trust)}, respects your privacy. This policy explains what personal data we collect through this website and our admission process, why we collect it, and your rights.</p>
<h3 class="h4">1. What we collect, and when</h3>
<ul>
<li><b>Enquiry & brochure forms:</b> name, mobile number, email (optional), city and programme of interest.</li>
<li><b>Application:</b> date of birth, gender, category, address, parent/guardian contact, academic records, entrance scores, programme preferences and your payment reference.</li>
<li><b>Documents you upload:</b> photograph, marksheets, scorecards, scholarship certificates and your payment receipt.</li>
<li><b>Only when needed:</b> family income range (only if you apply for the Single Parent scholarship), passport number (only for Global MBA students, for the overseas immersion), and Aadhaar and blood group (only at registration after you accept an offer, for Bangalore University and campus health records).</li>
<li><b>Website usage:</b> pages visited and buttons clicked, to improve the site. We do not use this to identify you.</li>
</ul>
<h3 class="h4">2. Why we use it</h3>
<ul><li>To respond to your enquiry and guide you through admission.</li><li>To assess your application, scholarship eligibility and seat allotment.</li><li>To register you with Bangalore University and meet AICTE and government reporting requirements.</li><li>To send you updates about your application by phone, WhatsApp, SMS or email.</li></ul>
<h3 class="h4">3. Consent</h3>
<p>We process your data on the basis of the consent you give in our forms. You can withdraw consent at any time by writing to us. If you are under 18, your parent or guardian must give consent on your behalf.</p>
<h3 class="h4">4. Who we share it with</h3>
<p>Only with Bangalore University, AICTE and other regulators as required by law; banks or loan partners <b>only if you ask us to</b>; and service providers (such as hosting, email and payment gateways) who process data on our behalf under contract. We never sell your data.</p>
<h3 class="h4">5. How long we keep it</h3>
<ul><li>Enquiries that don’t become applications: up to 24 months.</li><li>Unsuccessful or withdrawn applications: up to 12 months after the admission cycle.</li><li>Enrolled students: for the duration of study and as required by university and statutory rules after that.</li></ul>
<h3 class="h4">6. Your rights</h3>
<p>You may ask to access, correct or erase your personal data, nominate someone to exercise your rights, and raise a grievance. Write to the Grievance Officer below. We respond within 30 days.</p>
<h3 class="h4">7. Security</h3>
<p>The website uses HTTPS. Documents are stored with access limited to the admissions and scholarship teams. Payments are processed by the State Bank of India’s official gateway, and we never see or store your card or bank details.</p>
<h3 class="h4">8. Grievance Officer</h3>
<p>Grievance Officer, IAME · ${esc(addressOneLine)} · <a href="mailto:${site.email}?subject=Privacy%20request">${site.email}</a> · ${site.phone}</p>
<p>If you are not satisfied with our response, you may approach the Data Protection Board of India.</p>`);
}

function terms() {
  return policyShell('/terms/', 'Terms of Use', 'The terms that apply when you use the IAME website.', `
<p>By using this website you agree to these terms.</p>
<h3 class="h4">Information on this site</h3>
<p>We work hard to keep programme, fee, seat and date information accurate and current. If anything here conflicts with your offer letter or Bangalore University regulations, the offer letter and the university regulations prevail. Fees and dates may be revised, and changes are announced on this site.</p>
<h3 class="h4">Estimates</h3>
<p>The eligibility checker, scholarship finder, fee calculator and programme quiz give estimates to help you plan. They are not offers of admission or scholarship. Final decisions are made by IAME after document verification.</p>
<h3 class="h4">Your submissions</h3>
<p>You confirm that the information and documents you submit are true and your own. False information may lead to cancellation of admission or scholarship.</p>
<h3 class="h4">Intellectual property</h3>
<p>The IAME name, logo, photographs and content on this website belong to IAME / ${esc(site.trust)} and may not be reused without permission.</p>
<h3 class="h4">External links</h3>
<p>Links to external sites (for example SBI Collect, government scholarship portals or social media) are provided for convenience. IAME is not responsible for their content.</p>
<h3 class="h4">Governing law</h3>
<p>These terms are governed by the laws of India. Courts in Bengaluru have jurisdiction.</p>`);
}

function refund() {
  return policyShell('/refund-policy/', 'Refund & Withdrawal Policy', 'How fee refunds work if you withdraw, following the UGC guidelines on refund of fees.', `
<p>IAME follows the University Grants Commission (UGC) guidelines on refund of fees. Refunds depend on when you submit a written withdrawal request, measured against the formally notified last date of admission for your programme.</p>
<div class="table-wrap mt-16"><table class="table"><thead><tr><th scope="col">When you withdraw</th><th scope="col" class="num">Refund of fees paid</th></tr></thead><tbody>
<tr><td>15 days or more before the last date of admission</td><td class="num">100%*</td></tr>
<tr><td>Less than 15 days before the last date of admission</td><td class="num">90%</td></tr>
<tr><td>15 days or less after the last date of admission</td><td class="num">80%</td></tr>
<tr><td>16 to 30 days after the last date of admission</td><td class="num">50%</td></tr>
<tr><td>More than 30 days after the last date of admission</td><td class="num">0%</td></tr>
</tbody></table></div>
<p class="xsmall muted">* Less a processing charge of no more than 5% of fees paid, capped at ₹5,000.</p>
<h3 class="h4">Other charges</h3>
<ul><li>The application fee (₹${site.applicationFee.toLocaleString('en-IN')}) is non-refundable.</li><li>University fees already remitted to Bangalore University are refunded per the university’s rules.</li><li>Hostel and transport fees are refunded on the same schedule, from the date you vacate or stop using the service.</li><li>The hostel caution deposit is refunded within 30 days of checkout, less any damages.</li></ul>
<h3 class="h4">How to request a refund</h3>
<ol><li>Write to the admissions office (email is fine) with your reference number and reason for withdrawal.</li><li>Attach copies of your fee receipts and your bank details (cancelled cheque).</li><li>Return your ID card and any original documents you hold, and collect your original certificates.</li><li>Refunds are processed within 15 working days by bank transfer to the account the fee was paid from.</li></ol>
<p>Questions: <a href="mailto:${site.email}?subject=Refund%20request">${site.email}</a> · ${site.phone}</p>`);
}

function disclosure() {
  const c = crumbs([['Home', '/'], ['Mandatory Disclosures', '/mandatory-disclosure/']]);
  const docs = [
    [site.mandatoryDisclosurePdf, 'AICTE mandatory disclosure', 'Institution details, approvals, faculty, infrastructure · PDF'],
    [site.committeesPdf, 'Statutory & redressal committees', 'Grievance, anti-ragging, ICC, SC/ST cell · PDF'],
    ['/refund-policy/', 'Refund & withdrawal policy', 'UGC fee-refund guidelines'],
    ['/privacy-policy/', 'Privacy policy', 'DPDP Act, 2023'],
    ['/assets/docs/fee-schedule-2027-28.pdf', 'Fee schedule 2027–28', 'All programmes, hostel, transport · PDF'],
    ['/assets/docs/scholarship-policy-2027-28.pdf', 'Scholarship policy 2027–28', 'Criteria, renewal and withdrawal · PDF'],
  ];
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Policies & compliance', title: 'Mandatory <em>disclosures</em>', lead: 'Statutory information, approvals, committees and policies, kept up to date by the IAME office. Last updated ' + fmtDate(site.disclosureUpdated) + '.' })}
<section class="section" style="padding-top:0">
  <div class="container">
    <h2 class="h3">By programme</h2>
    <div class="doc-list doc-list--3 mt-16">${programmes.map((p) => `<a class="doc-link" href="${site.mandatoryDisclosurePdf}" target="_blank" rel="noopener" data-track="disclosure_download">${icon('fileText')}<div><b>${esc(p.name)}</b><span>Mandatory disclosure · PDF · updated ${fmtDate(site.disclosureUpdated)}</span></div>${icon('download')}</a>`).join('')}</div>
    <h2 class="h3 mt-48">Institution documents & policies</h2>
    <div class="split mt-16">
      <div class="doc-list">${docs.map(([h, t, s]) => `<a class="doc-link" href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${icon('fileText')}<div><b>${t}</b><span>${s}</span></div>${icon(h.endsWith('.pdf') ? 'download' : 'arrowRight')}</a>`).join('')}</div>
      <div>
        <div class="card">
          <h2 class="h3">Committees & cells</h2>
          <ul class="list-check mt-16">
            <li>${icon('shield')}Anti-Ragging Committee & Squad</li>
            <li>${icon('shield')}Internal Complaints Committee (POSH)</li>
            <li>${icon('shield')}Grievance Redressal Committee</li>
            <li>${icon('shield')}SC/ST Cell & Equal Opportunity Cell</li>
            <li>${icon('shield')}Institution’s Innovation Council (AICTE IIC)</li>
            <li>${icon('shield')}Internal Quality Assurance Cell (IQAC)</li>
          </ul>
        </div>
        <div class="mt-16">${noteBox('<b>National Anti-Ragging Helpline:</b> <a href="tel:18001805522">1800-180-5522</a> (24×7, toll-free) · <a href="https://www.antiragging.in" target="_blank" rel="noopener">antiragging.in</a>')}</div>
      </div>
    </div>
  </div>
</section>`;
  return { path: '/mandatory-disclosure/', title: 'Mandatory Disclosures & Committees', description: 'IAME Bengaluru mandatory disclosure: AICTE disclosure, statutory committees, anti-ragging, ICC, grievance redressal and institutional policies.', body, jsonld: [c.ld] };
}

function archive() {
  const c = crumbs([['Home', '/'], ['Announcements', '/announcements/']]);
  const row = (a) => `<li><time datetime="${a.start}">${fmtDate(a.start)}</time><span class="tag tag--${a.label.toLowerCase().replace(/[^a-z]+/g, '-')}">${esc(a.label)}</span>${a.link ? `<a href="${esc(a.link)}">${esc(a.text)}</a>` : `<span>${esc(a.text)}</span>`}</li>`;
  const newestFirst = (a, b) => b.start.localeCompare(a.start);
  const live = announcements.filter((a) => a.start <= BUILD_DATE && a.end >= BUILD_DATE).sort(newestFirst);
  const past = announcements.filter((a) => a.end < BUILD_DATE).sort(newestFirst);
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Announcements', title: 'News & <em>notices</em>', lead: 'Everything from the announcements bar: current notices first, then the archive.' })}
<section class="section" style="padding-top:0" data-archive>
  <div class="container container--narrow">
    <h2 class="h3">Current</h2>
    <ul class="ann-list mt-16" data-archive-live>${live.map(row).join('')}</ul>
    <h2 class="h3 mt-48">Archive</h2>
    <ul class="ann-list mt-16" data-archive-past>${past.map(row).join('')}</ul>
  </div>
</section>`;
  return { path: '/announcements/', title: 'Announcements & Archive', description: 'Current admission notices, deadlines, events and results from IAME Bengaluru, plus an archive of past announcements.', body, scripts: ['archive.js'], jsonld: [c.ld] };
}

function admin() {
  const body = `
<section class="phero" style="padding-bottom:24px">
  <div class="container">
    <p class="eyebrow">Admin · Announcements</p>
    <h1 class="display" style="font-size:clamp(2.2rem,4vw,3.2rem)">Announcement manager</h1>
    <p class="lead">Add, edit, schedule, reorder, pin and delete the announcements in the bar at the top of every page.</p>
  </div>
</section>
<section class="section" style="padding-top:0" data-admin>
  <div class="container">
    ${noteBox('<b>Trial build:</b> changes are saved in this browser and show on the site straight away (in this browser). Use <b>Export</b> to download the list for publishing. In production this screen sits behind the CMS login with role-based access and change history.', 'warn')}
    <div class="btn-row mt-24">
      <button type="button" class="btn btn--brand" data-a-new>${icon('plus')} New announcement</button>
      <button type="button" class="btn btn--outline" data-a-export>${icon('download')} Export JSON</button>
      <label class="btn btn--outline" style="cursor:pointer">${icon('upload')} Import JSON<input type="file" accept="application/json" data-a-import hidden></label>
      <button type="button" class="link" data-a-reset>Reset to defaults</button>
      <a class="link" href="/" target="_blank">Preview site ${icon('external', 'ic-sm')}</a>
    </div>
    <form class="card mt-24" data-a-form hidden novalidate>
      <h2 class="h3" data-a-form-title>New announcement</h2>
      <div class="form-grid">
        <label class="field field--full"><span>Text <i>(keep it under 90 characters)</i></span><input name="text" required maxlength="140"></label>
        <label class="field field--full"><span>Link <i>(page, PDF or form: optional)</i></span><input name="link" placeholder="/apply/ or /assets/docs/file.pdf or https://…"></label>
        <label class="field"><span>Label</span><select name="label"><option>New</option><option>Last date</option><option>Event</option><option>Result</option><option>Notice</option><option>Placement</option></select></label>
        <label class="field"><span>Label colour <i>(optional)</i></span><input name="color" type="color" value="#7F6226"><label class="check mt-8"><input type="checkbox" name="useColor"><span>Use custom colour</span></label></label>
        <label class="field"><span>Start date</span><input name="start" type="date" required></label>
        <label class="field"><span>End date <i>(auto-expires after this day)</i></span><input name="end" type="date" required></label>
      </div>
      <div class="btn-row">
        <label class="check"><input type="checkbox" name="pinned"><span>Pin to the front</span></label>
        <label class="check"><input type="checkbox" name="critical"><span>Critical: also show as a dismissible banner (use rarely)</span></label>
      </div>
      <div class="form-msg" data-form-msg role="status" aria-live="polite"></div>
      <div class="btn-row mt-16"><button class="btn btn--brand" type="submit">Save</button><button type="button" class="btn btn--outline" data-a-cancel>Cancel</button></div>
    </form>
    <div class="filters mt-32" role="group" aria-label="Show">
      <button type="button" class="fbtn" data-a-filter="all" aria-pressed="true">All</button>
      <button type="button" class="fbtn" data-a-filter="live" aria-pressed="false">Live</button>
      <button type="button" class="fbtn" data-a-filter="scheduled" aria-pressed="false">Scheduled</button>
      <button type="button" class="fbtn" data-a-filter="expired" aria-pressed="false">Expired</button>
    </div>
    <div class="admin-list" data-a-list aria-live="polite"></div>
  </div>
</section>`;
  return { path: '/admin/', title: 'Announcement Manager', description: 'IAME admin: announcement manager.', body, scripts: ['admin.js'], noindex: true };
}

function notFound() {
  return {
    path: '/404.html', title: 'Page not found', description: 'The page you were looking for could not be found.', noindex: true,
    body: `<section class="section err-page"><div class="container container--narrow center"><p class="eyebrow" style="justify-content:center">Error 404</p><h1 class="display">This page has <em>moved</em></h1><p class="lead" style="margin:18px auto 0">We’ve rebuilt our website, and the page you followed may have a new address. Try one of these:</p><div class="btn-row mt-32" style="justify-content:center"><a class="btn btn--brand" href="/">Home</a><a class="btn btn--outline" href="/programmes/">Programs</a><a class="btn btn--apply" href="/apply/">Apply Now</a><a class="btn btn--outline" href="/sitemap/">Sitemap</a></div></div></section>`,
  };
}

export function sitemapPage(pages) {
  const c = crumbs([['Home', '/'], ['Sitemap', '/sitemap/']]);
  const about = nav.find((g) => g.id === 'about');
  const groups = [
    ['Main', ['/', '/placements/', '/events/', '/apply/', '/application-status/', '/brochure/']],
    ['About Us', ['/about/', ...about.items.slice(1).map((i) => i.href)]],
    ['Programs', ['/programmes/', ...pages.filter((p) => p.path.startsWith('/programmes/') && p.path !== '/programmes/').map((p) => p.path), '/scholarships/']],
    ['Student Life', ['/student-life/', ...pages.filter((p) => p.path.startsWith('/student-life/') && p.path !== '/student-life/').map((p) => p.path)]],
    ['Information', ['/mandatory-disclosure/', '/privacy-policy/', '/terms/', '/refund-policy/', '/announcements/']],
  ];
  // The About Us parts are sections of /about/, named as in the header menu.
  const title = (p) => (pages.find((x) => x.path === p) || {}).title || (about.items.find((i) => i.href === p) || {}).label || p;
  const short = (t) => t.split(':')[0].replace(/ \|.*/, '');
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Sitemap', title: 'Every page, <em>in one place</em>' })}
<section class="section" style="padding-top:0"><div class="container"><div class="sitemap">${groups.map(([g, list]) => `<section><h2>${g}</h2><ul class="list-check" style="gap:0">${list.map((p) => `<li><a href="${p}">${esc(p === '/' ? 'Home' : short(title(p)))}</a></li>`).join('')}</ul></section>`).join('')}
<section><h2>Downloads</h2><ul style="list-style:none;padding:0"><li><a href="/assets/docs/iame-brochure-2027-28.pdf">Brochure 2027–28</a></li><li><a href="/assets/docs/fee-schedule-2027-28.pdf">Fee schedule</a></li><li><a href="/assets/docs/scholarship-policy-2027-28.pdf">Scholarship policy</a></li><li><a href="/assets/docs/placement-report.pdf">Placement report</a></li></ul></section>
</div></div></section>`;
  return { path: '/sitemap/', title: 'Sitemap', description: 'All pages on the IAME Bengaluru website.', body, jsonld: [c.ld] };
}

export default function systemPages() { return [privacy(), terms(), refund(), disclosure(), archive(), admin(), notFound()]; }
