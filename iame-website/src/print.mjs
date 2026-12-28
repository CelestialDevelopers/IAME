// Print-ready HTML sources for the downloadable PDFs (rendered to PDF by scripts/make-pdfs.sh).
import { site, addressOneLine, programmes, scholarships, scholarshipRules, addOns, placementYears, placementStories, recruiters, journey, keyDates, inr, crest } from './data.mjs';
import { esc, fmtDate } from './layout.mjs';

const css = `
@page { size: A4; margin: 18mm 16mm; }
* { box-sizing: border-box; }
body { font: 10.5pt/1.55 'Geist', system-ui, sans-serif; color: #3A4252; margin: 0; }
h1, h2 { font-family: 'Geist', system-ui, sans-serif; font-weight: 600; letter-spacing: -.02em; color: #0E1A2B; margin: 0; }
h1 { font-size: 28pt; line-height: 1.1; }
h1 em, h2 em { font-family: 'Literata', Georgia, serif; font-style: normal; font-weight: 400; letter-spacing: 0; color: #7F6226; }
h2 { font-size: 16pt; margin: 22pt 0 8pt; padding-top: 8pt; border-top: 1px solid #E4DED2; }
h3 { font-size: 11pt; color: #0E1A2B; margin: 14pt 0 4pt; }
p { margin: 0 0 6pt; }
.top { display: flex; align-items: center; gap: 12px; padding-bottom: 12pt; border-bottom: 2px solid #0E1A2B; margin-bottom: 18pt; }
.top img { width: 42px; }
.top b { font-family: 'Geist', system-ui, sans-serif; font-size: 17pt; font-weight: 600; color: #0E1A2B; display: block; line-height: 1; }
.top span { font-size: 8pt; color: #5C6370; }
.eyebrow { font-size: 7.5pt; letter-spacing: .16em; text-transform: uppercase; color: #7F6226; font-weight: 700; margin-bottom: 6pt; }
.lead { font-size: 12pt; color: #3A4252; margin-top: 8pt; }
table { width: 100%; border-collapse: collapse; margin: 6pt 0 10pt; font-size: 9.5pt; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th, td { text-align: left; padding: 6pt 8pt; border-bottom: 1px solid #E4DED2; vertical-align: top; }
thead th { background: #F7F4EE; font-size: 7.5pt; text-transform: uppercase; letter-spacing: .08em; color: #5C6370; }
td.n, th.n { text-align: right; white-space: nowrap; }
tfoot td { font-weight: 700; color: #0E1A2B; background: #F7F4EE; }
ul { margin: 4pt 0 8pt; padding-left: 14pt; } li { margin: 2pt 0; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8pt; }
.box { border: 1px solid #E4DED2; border-radius: 6pt; padding: 8pt 10pt; }
.box b { display: block; font-family: 'Geist', system-ui, sans-serif; font-weight: 600; font-size: 15pt; color: #0E1A2B; line-height: 1.1; }
.box span { font-size: 8pt; color: #5C6370; }
.foot { margin-top: 20pt; padding-top: 8pt; border-top: 1px solid #E4DED2; font-size: 8pt; color: #5C6370; }
.pb { page-break-before: always; }
.small { font-size: 8.5pt; color: #5C6370; }
`;

const shell = (title, inner) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Literata:opsz,wght@7..72,400&display=swap"><style>${css}</style></head><body>
<div class="top"><img src="../public/assets/img/iame-logo.png" alt=""><div><b>IAME</b><span>${esc(site.name)} · Bengaluru · Est. ${site.established}</span></div></div>
${inner}
<p class="foot">${esc(addressOneLine)} · ${site.phone} · ${site.email} · iame.edu.in<br>Affiliated to Bangalore University · Approved by AICTE. Fees and dates apply to the ${site.intakeYear} intake and may be revised. See iame.edu.in for the latest.</p>
</body></html>`;

const feeTable = (p) => `<table><thead><tr><th>Component</th><th class="n">Per year</th><th class="n">Per semester</th><th class="n">Total (${p.years} yrs)</th></tr></thead><tbody>
${p.fees.map((f) => `<tr><td>${esc(f.label)}</td><td class="n">₹${inr(f.amount)}</td><td class="n">₹${inr(f.amount / 2)}</td><td class="n">₹${inr(f.amount * p.years)}</td></tr>`).join('')}
</tbody><tfoot><tr><td>Total programme fee</td><td class="n">₹${inr(p.feePerYear)}</td><td class="n">₹${inr(p.feePerYear / 2)}</td><td class="n">₹${inr(p.feeTotal)}</td></tr></tfoot></table>`;

function brochure() {
  return shell(`IAME Brochure ${site.intakeYear}`, `
<p class="eyebrow">Brochure · Admissions ${site.intakeYear}</p>
<h1>Learn management the way it’s <em>actually practised.</em></h1>
<p class="lead">MBA, BBA and B.Com programmes affiliated to Bangalore University, taught by people from industry on a green campus off Kanakapura Road.</p>
<h2>Programmes at a glance</h2>
<table><thead><tr><th>Programme</th><th>Duration</th><th>Eligibility</th><th class="n">Seats</th><th class="n">Annual fee</th><th class="n">Total fee</th></tr></thead><tbody>
${programmes.map((p) => `<tr><td><b>${esc(p.name)}</b><br><span class="small">${esc(p.degree)}</span></td><td>${esc(p.duration)}</td><td>${esc(p.eligibility.short)}${p.eligibility.short.includes('%') ? '' : ` (min. ${p.eligibility.min}%)`}${p.eligibility.entrance ? ' + entrance score' : ''}</td><td class="n">${p.seats}</td><td class="n">₹${inr(p.feePerYear)}</td><td class="n">₹${inr(p.feeTotal)}</td></tr>`).join('')}
</tbody></table>
<p class="small">Hostel from ₹${inr(addOns.hostelTriple.perYear)}/year incl. meals (separate for boys and girls) · Transport ₹${inr(addOns.transport.perYear)}/year · Application fee ₹${inr(site.applicationFee)}</p>
<h2>Scholarships</h2>
<table><thead><tr><th>Scholarship</th><th>Who</th><th>Benefit</th></tr></thead><tbody>
${scholarships.map((s) => `<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.who)}</td><td>${s.tiers.map((t) => `${esc(t[0])}: ${t[2]}%`).join('<br>')}</td></tr>`).join('')}
</tbody></table>
<h2>Placements · ${placementYears[0].year}</h2>
<div class="grid"><div class="box"><b>₹${placementYears[0].highest} LPA</b><span>Highest package</span></div><div class="box"><b>₹${placementYears[0].average} LPA</b><span>Average package</span></div><div class="box"><b>${placementYears[0].placed}</b><span>Students placed</span></div></div>
<p class="small" style="margin-top:6pt">Recruiters include ${recruiters.slice(0, 14).map((r) => r[0]).join(', ')}.</p>
<h2 class="pb">Admission in six steps</h2>
<table><thead><tr><th>#</th><th>MBA (PG)</th><th>BBA / B.Com (UG)</th></tr></thead><tbody>${journey.PG.map((s, i) => `<tr><td>${i + 1}</td><td><b>${esc(s.t)}</b>: ${esc(s.d)}</td><td><b>${esc(journey.UG[i].t)}</b>: ${esc(journey.UG[i].d)}</td></tr>`).join('')}</tbody></table>
<h3>Key dates</h3>
<table><tbody>${keyDates.map((d) => `<tr><td style="width:120pt">${fmtDate(d.date)}</td><td>${esc(d.label)}</td></tr>`).join('')}</tbody></table>
<h2>The CREST method</h2>
<ul>${crest.map(([l, t, d]) => `<li><b>${l}: ${esc(t)}</b>. ${esc(d)}</li>`).join('')}</ul>
<h2>Apply</h2>
<p>Online at <b>iame.edu.in/apply</b> (about 10 minutes), or on paper at the campus admissions office, ${site.hours}. Questions? Call or WhatsApp ${site.phone}.</p>`);
}

function syllabus(p) {
  return shell(`${p.name} Syllabus`, `
<p class="eyebrow">Semester-wise syllabus · ${site.intakeYear}</p>
<h1>${esc(p.name)}</h1>
<p class="lead">${esc(p.degree)} · ${esc(p.duration)} · ${esc(p.affiliation)}</p>
${p.journey.map((j) => `<h3>${esc(j.sem)}${j.name ? `: ${esc(j.name)}` : ''}</h3><table><thead><tr><th>${j.isBreak ? 'Component' : 'Subject'}</th>${j.credits ? '<th class="n">Credits</th>' : ''}</tr></thead><tbody>${j.subjects.map((s) => Array.isArray(s) ? `<tr><td>${esc(s[0])}${s[2] ? ` <span class="small">(${esc(s[2])})</span>` : ''}</td><td class="n">${s[1]}</td></tr>` : `<tr><td>${esc(s)}</td></tr>`).join('')}</tbody>${j.credits ? `<tfoot><tr><td>Total</td><td class="n">${j.credits}</td></tr></tfoot>` : ''}</table>${j.project ? `<p class="small"><b>Project:</b> ${esc(j.project)} · <b>Skill modules:</b> ${esc(j.skill)}</p>` : ''}`).join('')}
${p.specDetails.length ? `<h2>Specialisations</h2>${p.specDetails.map((s) => `<h3>${esc(s.name)}</h3><p>${esc(s.studies)}</p><p class="small"><b>Roles:</b> ${s.roles.map(esc).join(', ')}</p>`).join('')}` : `<h2>Final-year electives</h2><p>${p.ugElectives.map(esc).join(' · ')}</p>`}
<p class="small" style="margin-top:12pt">Subjects follow the Bangalore University curriculum in force and may be revised by the university. ${p.journey.some((j) => j.project) ? ' Skill modules and projects are IAME value additions.' : ''}</p>`);
}

function feeSchedule() {
  return shell(`IAME Fee Schedule ${site.intakeYear}`, `
<p class="eyebrow">Fee schedule · ${site.intakeYear}</p>
<h1>Fees, <em>in full</em></h1>
${programmes.map((p) => `<h2>${esc(p.name)}</h2>${feeTable(p)}`).join('')}
<h2>Hostel, transport & deposits</h2>
<table><thead><tr><th>Item</th><th class="n">Amount</th></tr></thead><tbody>
<tr><td>${esc(addOns.hostel.label)}</td><td class="n">₹${inr(addOns.hostel.perYear)} / year</td></tr>
<tr><td>${esc(addOns.hostelTriple.label)}</td><td class="n">₹${inr(addOns.hostelTriple.perYear)} / year</td></tr>
<tr><td>${esc(addOns.transport.label)}</td><td class="n">₹${inr(addOns.transport.perYear)} / year</td></tr>
<tr><td>${esc(addOns.caution.label)}</td><td class="n">₹${inr(addOns.caution.amount)}</td></tr>
<tr><td>Application fee (non-refundable)</td><td class="n">₹${inr(site.applicationFee)}</td></tr>
</tbody></table>
<h3>Payment schedule</h3>
<ul><li>Semester 1 fee within 15 days of the offer letter, to confirm the seat.</li><li>Each subsequent semester at its start.</li><li>Scholarships are deducted from tuition before payment.</li><li>Modes: SBI Collect, UPI, demand draft or bank transfer to ${esc(site.trust)}.</li></ul>
<h3>Refunds</h3>
<p>Per UGC guidelines: 100% (less up to ₹5,000 processing) if you withdraw 15+ days before the last date of admission; 90% within 15 days before; 80% up to 15 days after; 50% 16–30 days after; nil after 30 days. Full policy at iame.edu.in/refund-policy.</p>`);
}

function scholarshipPolicy() {
  return shell(`IAME Scholarship Policy ${site.intakeYear}`, `
<p class="eyebrow">Scholarship policy · ${site.intakeYear}</p>
<h1>Scholarship <em>policy</em></h1>
${scholarships.map((s) => `<h2>${esc(s.name)}</h2><p><b>Who can apply:</b> ${esc(s.who)}</p><p><b>Minimum criteria:</b> ${esc(s.criteria)}</p>
<table><thead><tr><th>Level</th><th>Benefit</th></tr></thead><tbody>${s.tiers.map((t) => `<tr><td>${esc(t[0])}</td><td>${esc(t[1])}</td></tr>`).join('')}</tbody></table>
<p><b>Documents:</b> ${s.docs.map(esc).join('; ')}</p><p><b>Renewal:</b> ${esc(s.renewal)}</p><p><b>Number of awards:</b> ${esc(s.seats)}</p>`).join('')}
<h2>General terms</h2><ul>${scholarshipRules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
<h3>Withdrawal</h3><ul><li>False or altered documents lead to cancellation, and the waived amount becomes payable.</li><li>Scholarships lapse if renewal conditions are not met, and may be restored the next year if they are met again.</li><li>Students who leave the programme forfeit the scholarship.</li></ul>
<h3>Decision & communication</h3><p>Awards are decided by the IAME Scholarship Committee and communicated in the selection letter by email and WhatsApp. The committee’s decision is final.</p>`);
}

function placementReport() {
  return shell('IAME Placement Report', `
<p class="eyebrow">Placement report</p>
<h1>Placements, <em>year by year</em></h1>
<table><thead><tr><th>Batch</th><th class="n">Placed / opted</th><th class="n">Highest</th><th class="n">Average</th><th class="n">Median</th><th class="n">Recruiters</th></tr></thead><tbody>
${placementYears.map((y) => `<tr><td>${y.year}</td><td class="n">${y.placed} / ${y.eligible}</td><td class="n">₹${y.highest} LPA</td><td class="n">₹${y.average} LPA</td><td class="n">₹${y.median} LPA</td><td class="n">${y.recruiters}</td></tr>`).join('')}
</tbody></table>
<h2>Salary bands</h2>
<table><thead><tr><th>Band</th>${placementYears.map((y) => `<th class="n">${y.year}</th>`).join('')}</tr></thead><tbody>
${placementYears[0].bands.map((b, i) => `<tr><td>${b[0]}</td>${placementYears.map((y) => `<td class="n">${y.bands[i][1]}</td>`).join('')}</tr>`).join('')}
</tbody></table>
<h2>Recruiters & partners</h2><p>${recruiters.map((r) => r[0]).join(' · ')}</p>
<h2>Success stories</h2>
<table><thead><tr><th>Name</th><th>Company</th><th>Role</th><th>Package</th></tr></thead><tbody>${placementStories.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.company)}</td><td>${esc(s.role)}</td><td>${esc(s.pkg)}</td></tr>`).join('')}</tbody></table>
<p class="small">Source: IAME Placement Cell. Packages are annual CTC offered.</p>`);
}

export function printDocs() {
  return [
    ['iame-brochure-2027-28', brochure()],
    ['fee-schedule-2027-28', feeSchedule()],
    ['scholarship-policy-2027-28', scholarshipPolicy()],
    ['placement-report', placementReport()],
    ...programmes.map((p) => [`syllabus-${p.slug}`, syllabus(p)]),
  ];
}
