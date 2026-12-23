// About Us (Navigation brief §5): one page, /about/. It opens on "About IAME" (IAME's story as one long quote beside a
// photo and three key facts), then Leadership and Faculty. The header's About Us link opens the top of the page, and
// hovering it lists the parts, which jump to their section.
import { icon } from '../icons.mjs';
import { site, aboutIntro, crest, leadership, governingCouncil, faculty } from '../data.mjs';
import { esc, head, crumbs, noteBox, applyNudge, nav } from '../layout.mjs';
import { slugify, initials } from './home.mjs';

// The parts come from the header's About Us menu, so the dropdown's links and the section ids always agree.
const parts = nav.find((g) => g.id === 'about').items.map((i) => ({ id: i.href.split('#')[1], label: i.label }));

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

// Part 1: About IAME. The page opens on IAME's story as one long quote; beside it a square photo with three key facts
// in ovals under it. Story, vision and mission follow, then CREST and the campus.
function aboutIame(id, c) {
  const stats = [['Established in', String(site.established)], ['Affiliated with', 'Bangalore University'], ['Run by', site.trust]];
  return `
<section class="aiame" id="${id}" aria-labelledby="${id}-t">
  <div class="container">
    ${c.html}
    <div class="aiame__grid">
      <div class="aiame__main">
        <h1 class="eyebrow" id="${id}-t">About IAME</h1>
        <blockquote class="aiame__quote"><p><span class="aiame__mark" aria-hidden="true">“</span>${esc(aboutIntro)}<span class="aiame__mark aiame__mark--end" aria-hidden="true">”</span></p></blockquote>
      </div>
      <div class="aiame__side">
        <div class="aiame__img"></div>
        <ul class="aiame__stats">${stats.map(([k, v]) => `<li><span>${k}</span><b>${esc(v)}</b></li>`).join('')}</ul>
      </div>
    </div>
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

function aboutPage() {
  const c = crumbs([['Home', '/'], ['About Us', '/about/']]);
  const [pAbout, pLead, pFac] = parts.map((p) => p.id);
  const body = `
${aboutIame(pAbout, c)}
${leadershipPart(pLead)}
${facultyPart(pFac)}

<section class="section">
  <div class="container">
    ${applyNudge('Learn from people who do the work. Join the next batch.', { where: 'about' })}
  </div>
</section>`;
  return {
    path: '/about/',
    title: 'About IAME: Story, Leadership & Faculty',
    description: `About IAME Bengaluru: established ${site.established}, run by ${site.trust}, affiliated to Bangalore University and approved by AICTE. Our story, CREST pedagogy, campus, leadership and faculty.`,
    body, scripts: ['events.js'], jsonld: [c.ld],
  };
}

export default function institutePages() { return [aboutPage()]; }
