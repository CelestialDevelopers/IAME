// About Us (Navigation brief §5): one page, /about/, in four parts: About IAME, Leadership, Faculty and Guest
// Lectures. The header's About Us link opens the top of the page; hovering it lists the four parts, and the
// sticky section bar under the hero jumps between them and marks the one on screen.
import { icon } from '../icons.mjs';
import { site, crest, leadership, governingCouncil, faculty, programmes, guestLectures, undatedLectures } from '../data.mjs';
import { esc, head, pageHero, crumbs, noteBox, fmtDate, BUILD_DATE, applyNudge, nav } from '../layout.mjs';
import { slugify, initials } from './home.mjs';

// The parts come from the header's About Us menu, so the dropdown and the section bar always agree.
const parts = nav.find((g) => g.id === 'about').items.map((i) => ({ id: i.href.split('#')[1], label: i.label }));

// Sticky section bar: in-page links; site.js moves aria-current to the part on screen.
function sectionBar() {
  return `<nav class="subnav" aria-label="About Us sections" data-spy><div class="container"><ul>${parts.map((p, i) => `<li><a href="#${p.id}"${i === 0 ? ' aria-current="true"' : ''}>${esc(p.label)}</a></li>`).join('')}</ul></div></nav>`;
}

// A card that opens a full profile in a dialog (brief §5.2, §5.3).
function personCard(p, { id, bio = '', lines = [], tag = '' } = {}) {
  const img = p.img ? `<img src="/assets/img/people/${p.img}" alt="${esc(p.name)}" loading="lazy" width="300" height="300">` : `<span class="initials" aria-hidden="true">${initials(p.name)}</span>`;
  return `
<article class="person" id="${id}">
  <button type="button" class="person__open" data-dialog-open="dlg-${id}" aria-label="Open profile: ${esc(p.name)}"></button>
  <div class="person__img">${img}${tag ? `<span class="person__tag">${esc(tag)}</span>` : ''}</div>
  <div class="person__body">
    <h3 class="person__n">${esc(p.name)}</h3>
    <p class="person__r">${esc(p.role)}</p>
    ${lines.length ? `<p class="person__a">${lines.map(esc).join(' · ')}</p>` : ''}
    ${bio ? `<p class="person__bio">${esc(bio)}</p>` : ''}
    <span class="person__more">View profile ${icon('arrowRight', 'ic-sm')}</span>
  </div>
</article>`;
}

function profileDialog(p, { id, body }) {
  return `
<dialog class="dialog" id="dlg-${id}" aria-labelledby="dlg-${id}-t">
  <div class="dialog__card profile">
    <button type="button" class="dialog__close" data-dialog-close aria-label="Close">${icon('x')}</button>
    <div class="profile__head">
      <span class="profile__img">${p.img ? `<img src="/assets/img/people/${p.img}" alt="" width="96" height="96">` : `<span class="initials" aria-hidden="true">${initials(p.name)}</span>`}</span>
      <div><h2 class="h3" id="dlg-${id}-t">${esc(p.name)}</h2><p class="person__r">${esc(p.role)}</p></div>
    </div>
    <div class="prose mt-16">${body}</div>
  </div>
</dialog>`;
}

// Part 1: About IAME (key facts, story, CREST, approvals, campus). The part starts at the key facts.
function aboutIame(id) {
  const facts = [
    ['Established', String(site.established)],
    ['Affiliation', 'Bangalore University'],
    ['Approvals', 'AICTE · NAAC'],
    ['Location', 'Kanakapura Road, Bengaluru'],
    ['Programmes', `${programmes.length} · MBA, BBA, B.Com`],
    ['Students', site.studentStrength],
  ];
  return `
<section aria-label="Key facts" class="section section--tight" id="${id}">
  <div class="container">
    <dl class="facts facts--6 reveal">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    <div class="grid grid-3">
      <div class="card reveal">${icon('book', 'card__ic')}<p class="wsub">Our story</p><h2 class="h3 mt-8">Great managers are made by confidence and contact with the real world, not textbooks alone.</h2><p>That belief has shaped every IAME classroom since ${site.established}.</p></div>
      <div class="card reveal">${icon('target', 'card__ic')}<p class="wsub">Vision</p><h2 class="h3 mt-8">A recognised leader in innovation, excellence and ethical leadership in management and entrepreneurship.</h2></div>
      <div class="card reveal">${icon('compass', 'card__ic')}<p class="wsub">Mission</p><h2 class="h3 mt-8">World-class education, research and practical insight that builds creativity, critical thinking and ethical decisions.</h2></div>
    </div>
  </div>
</section>

<section class="section" id="crest">
  <div class="container" data-tabs>
    ${head({ eyebrow: 'Our pedagogy', title: 'The <em>CREST</em> method', lead: 'Five habits we build into every programme. Tap a letter to see what it means in class.' })}
    <div class="crest" role="tablist" aria-label="CREST pedagogy">
      ${crest.map(([l, t], i) => `<button class="crest__btn" role="tab" id="ct-${l}" aria-controls="cp-${l}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}><b>${l}</b><span>${esc(t)}</span></button>`).join('')}
    </div>
    ${crest.map(([l, t, d], i) => `<div class="crest__panel" role="tabpanel" id="cp-${l}" aria-labelledby="ct-${l}" ${i ? 'hidden' : ''}><b aria-hidden="true">${l}</b><div><h3 class="h3">${esc(t)}</h3><p>${esc(d)}</p></div></div>`).join('')}
  </div>
</section>

<section class="section section--alt" id="approvals">
  <div class="container">
    ${head({ eyebrow: 'Approvals & affiliations', title: 'Recognised, <em>and verifiable</em>', lead: 'Certificates are part of the AICTE mandatory disclosure. Download them below.' })}
    <div class="grid grid-3">
      <div class="card badge-card reveal">${icon('graduationCap', 'card__ic')}<h3 class="h3">Bangalore University</h3><p>All programmes are affiliated, and degrees are awarded by the university.</p><a class="link mt-16" href="${site.mandatoryDisclosurePdf}" target="_blank" rel="noopener">${icon('download', 'ic-sm')} Affiliation details (PDF)</a></div>
      <div class="card badge-card reveal">${icon('shield', 'card__ic')}<h3 class="h3">AICTE</h3><p>MBA and BBA programmes are approved by the All India Council for Technical Education, Government of India.</p><a class="link mt-16" href="${site.mandatoryDisclosurePdf}" target="_blank" rel="noopener">${icon('download', 'ic-sm')} AICTE approval (PDF)</a></div>
      <div class="card badge-card reveal">${icon('award', 'card__ic')}<h3 class="h3">NAAC</h3><p>NAAC accredited. Committee and compliance details are in the mandatory disclosure.</p><a class="link mt-16" href="/mandatory-disclosure/">Mandatory Disclosures ${icon('arrowRight', 'ic-sm')}</a></div>
    </div>
  </div>
</section>

<section class="section" id="campus">
  <div class="container">
    ${head({ eyebrow: 'Campus', title: 'A green, Wi-Fi campus <em>off Kanakapura Road</em>', action: `<a class="btn btn--outline" href="/student-life/">Student Life ${icon('arrowRight')}</a>` })}
    <div class="gallery" data-lightbox>
      <figure><a href="/assets/img/campus-building.webp"><img src="/assets/img/campus-building.webp" alt="IAME campus building" loading="lazy"></a><figcaption>Campus</figcaption></figure>
      <figure><a href="/assets/img/library.jpg"><img src="/assets/img/library.jpg" alt="IAME library" loading="lazy"></a><figcaption>Library</figcaption></figure>
      <figure><a href="/assets/img/computer-lab.webp"><img src="/assets/img/computer-lab.webp" alt="Students in the computer lab" loading="lazy"></a><figcaption>Computer lab</figcaption></figure>
      <figure><a href="/assets/img/classroom.jpg"><img src="/assets/img/classroom.jpg" alt="A classroom at IAME" loading="lazy"></a><figcaption>Classroom</figcaption></figure>
      <figure><a href="/assets/img/swimming-pool.jpg"><img src="/assets/img/swimming-pool.jpg" alt="IAME swimming pool" loading="lazy"></a><figcaption>Pool</figcaption></figure>
      <figure><a href="/assets/img/campus-entrance.webp"><img src="/assets/img/campus-entrance.webp" alt="IAME campus entrance" loading="lazy"></a><figcaption>Entrance</figcaption></figure>
    </div>
    <p class="xsmall muted mt-16">A short video tour is on our <a class="link" href="${site.social.youtube}" target="_blank" rel="noopener">YouTube channel</a>.</p>
  </div>
</section>`;
}

// Part 2: Leadership and the Governing Council.
function leadershipPart(id) {
  const short = (b) => (b.length > 120 ? b.slice(0, b.lastIndexOf(' ', 116)) + '…' : b);
  return `
<section class="section section--alt" id="${id}">
  <div class="container">
    ${head({ eyebrow: 'Leadership', title: 'The people <em>behind IAME</em>', lead: 'Our chairman, managing director, academic leaders and governing council. Tap a card to read the full profile.' })}
    <div class="people people--lead">${leadership.map((p) => personCard(p, { id: slugify(p.name), bio: short(p.bio) })).join('')}</div>
    ${leadership.map((p) => profileDialog(p, { id: slugify(p.name), body: `<p>${esc(p.bio)}</p>` })).join('')}
    <div class="card mt-32">
      <h3 class="h3">Governing Council</h3>
      <ul class="list-check mt-16">${governingCouncil.map(([n, r]) => `<li>${icon('user')}<span><b>${esc(n)}</b> · ${esc(r)}</span></li>`).join('')}</ul>
    </div>
    <p class="xsmall muted mt-16">Photos of every leader will follow one consistent portrait style once the campus shoot is complete.</p>
  </div>
</section>`;
}

// Part 3: Faculty, filterable by department (events.js).
function facultyPart(id) {
  const areas = [...new Set(faculty.map((f) => f.area))].sort();
  const pid = (f) => 'f-' + slugify(f.name);
  return `
<section class="section" id="${id}" data-faculty>
  <div class="container">
    ${head({ eyebrow: 'Faculty', title: 'Teachers who’ve <em>been there</em>', lead: 'Academics and industry practitioners who teach with real examples. Filter by department, then tap a card for the profile.' })}
    <div class="filters" role="group" aria-label="Filter by department">
      <button type="button" class="fbtn" data-area="" aria-pressed="true">All</button>
      ${areas.map((a) => `<button type="button" class="fbtn" data-area="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join('')}
    </div>
    <p class="small muted" data-fac-count role="status" aria-live="polite">Showing ${faculty.length} of ${faculty.length}</p>
    <div class="people mt-16">${faculty.map((f) => `<div data-person="${esc(f.area)}">${personCard(f, { id: pid(f), lines: [f.area, f.qualification, f.exp].filter(Boolean), tag: f.industry ? 'Industry experience' : '' })}</div>`).join('')}</div>
    ${faculty.map((f) => profileDialog(f, { id: pid(f), body: `<ul><li><b>Department:</b> ${esc(f.area)}</li>${f.qualification ? `<li><b>Qualification:</b> ${esc(f.qualification)}</li>` : ''}${f.exp ? `<li><b>Experience:</b> ${esc(f.exp)}</li>` : ''}${f.industry ? `<li><b>Industry experience:</b> ${esc(f.industry)}</li>` : ''}</ul>${(leadership.find((l) => l.name === f.name) || {}).bio ? `<p>${esc(leadership.find((l) => l.name === f.name).bio)}</p>` : '<p class="muted">A full profile with qualifications and areas of expertise is being added.</p>'}` })).join('')}
    <div class="mt-32">${noteBox('Visiting faculty and industry mentors change each semester. Ask admissions for the current list for your programme.')}</div>
  </div>
</section>`;
}

// Part 4: Guest lectures: upcoming first, then the archive with year and topic filters (events.js).
function guestLecturesPart(id) {
  const upcoming = guestLectures.filter((g) => g.date >= BUILD_DATE).sort((a, b) => a.date.localeCompare(b.date));
  const past = guestLectures.filter((g) => g.date < BUILD_DATE).sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set(past.map((g) => g.date.slice(0, 4)))];
  const areas = [...new Set(past.map((g) => g.area))].sort();
  const card = (g) => `
<article class="lecture" data-year="${g.date.slice(0, 4)}" data-topic="${esc(g.area)}">
  <a class="lecture__img" href="/assets/img/${g.img}" data-lightbox-single><img src="/assets/img/${g.img}" alt="${esc(g.format)}: ${esc(g.topic)}" loading="lazy" width="400" height="260"></a>
  <div class="lecture__body">
    <p class="lecture__m"><span class="pill">${esc(g.format)}</span><time datetime="${g.date}">${fmtDate(g.date)}</time></p>
    <h4 class="lecture__t">${esc(g.topic)}</h4>
    <p class="lecture__s"><b>${esc(g.speaker)}</b>${[g.designation, g.org].filter(Boolean).length ? `<span>${esc([g.designation, g.org].filter(Boolean).join(', '))}</span>` : ''}</p>
    <p class="lecture__a">${icon('layers', 'ic-sm')}${esc(g.area)}</p>
  </div>
</article>`;
  return `
<section class="section section--alt" id="${id}">
  <div class="container">
    ${head({ eyebrow: 'Guest lectures', title: 'Industry in <em>the classroom</em>', lead: 'Talks, workshops and seminars by practitioners and academics. Upcoming sessions are listed first and announced in the bar at the top of every page.' })}
    <h3 class="h3">Upcoming</h3>
    ${upcoming.length ? `<div class="lectures mt-16">${upcoming.map(card).join('')}</div>` : `<div class="empty mt-16">${icon('calendar')}<p>No guest lectures are scheduled right now. New sessions are announced in the <a class="link" href="/announcements/">announcements bar</a> as soon as they are confirmed.</p></div>`}
    <div class="mt-48" data-lectures>
      <h3 class="h3">Past lectures and workshops</h3>
      <div class="filters mt-16" role="group" aria-label="Filter lectures">
        <label class="field"><span class="sr">Year</span><select data-l-year><option value="">All years</option>${years.map((y) => `<option>${y}</option>`).join('')}</select></label>
        <label class="field"><span class="sr">Topic</span><select data-l-topic><option value="">All topics</option>${areas.map((a) => `<option>${esc(a)}</option>`).join('')}</select></label>
        <p class="small muted" data-l-count role="status" aria-live="polite">${past.length} sessions</p>
      </div>
      <div class="lectures" data-lightbox>${past.map(card).join('')}</div>
      <div class="empty mt-16" data-l-empty hidden>No lectures match these filters.</div>
      ${undatedLectures.length ? `<p class="small muted mt-24">Also hosted: ${undatedLectures.map(esc).join('; ')}.</p>` : ''}
    </div>
  </div>
</section>`;
}

function aboutPage() {
  const c = crumbs([['Home', '/'], ['About Us', '/about/']]);
  const [pAbout, pLead, pFac, pTalks] = parts.map((p) => p.id);
  const body = `
${pageHero({ crumbs: c, eyebrow: `About IAME · Est. ${site.established}`, title: 'A business school built on <em>soft skills and real-world practice</em>', lead: `Run by the ${esc(site.trust)} since ${site.established}, affiliated to Bangalore University and approved by AICTE. We teach business the way it is practised: with live projects, visits and confidence-building from day one.`, aside: '<img src="/assets/img/campus-building.webp" alt="The IAME campus building off Kanakapura Road" width="600" height="450">' })}
${sectionBar()}
${aboutIame(pAbout)}
${leadershipPart(pLead)}
${facultyPart(pFac)}
${guestLecturesPart(pTalks)}

<section class="section">
  <div class="container">
    ${applyNudge('Learn from people who do the work. Join the next batch.', { where: 'about' })}
  </div>
</section>`;
  return {
    path: '/about/',
    title: 'About IAME: Story, Leadership, Faculty & Guest Lectures',
    description: `About IAME Bengaluru: established ${site.established}, run by ${site.trust}, affiliated to Bangalore University and approved by AICTE. Our story, CREST pedagogy, campus, leadership, faculty and guest lectures.`,
    body, scripts: ['events.js'], jsonld: [c.ld],
  };
}

export default function institutePages() { return [aboutPage()]; }
