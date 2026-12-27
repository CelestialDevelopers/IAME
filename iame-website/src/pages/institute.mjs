// About Us (Navigation brief §5): one page, /about/. It opens on "About IAME" (a full-width hero photo, then IAME's
// story set large and centred, with three key facts under it), then Leadership and Faculty. The header's About Us link opens the top of the page, and
// hovering it lists the parts, which jump to their section. Each leader also has a page of their own, /about/leadership/<slug>/.
import { icon } from '../icons.mjs';
import { site, aboutIntro, aboutHero, aboutVisit, crest, award, aboutCampus, leadership, leaderPhotos, faculty } from '../data.mjs';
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

// The CREST method (Dec 27): the first build's row of five letters, now in the middle of a full-screen stage with a
// gold terrain flowing behind it (after a villa studio's hero, where a valley of thin ridges drifts towards the viewer;
// its three.js shader is ported to plain WebGL in /assets/js/crest.js). Pressing a letter widens its box sideways to
// show what the letter stands for, with no panel below; pressing it again closes it. On phones the row stacks and the
// box opens downwards instead. Without WebGL the stage is plain; without the script the boxes still name each habit.
function crestSection() {
  return `
<section class="section crestm" id="crest" aria-labelledby="crest-title">
  <canvas class="crestm__bg" aria-hidden="true" data-crest-terrain></canvas>
  <div class="container">
    ${head({ eyebrow: 'Our pedagogy', title: 'The <em>CREST</em> method', lead: 'Five habits we build into every programme. Tap a letter to see what it means in class.', id: 'crest-title' })}
    <ul class="crest" data-crest>${crest.map(([l, t, d]) => `
      <li class="crest__item"><button type="button" class="crest__btn" aria-expanded="false" aria-controls="cd-${l}"><b>${l}</b><span>${esc(t)}</span></button><div class="crest__desc" id="cd-${l}"><div><p>${esc(d)}</p></div></div></li>`).join('')}
    </ul>
  </div>
</section>`;
}

// Awards: IAME's one award, given the whole section, after a full-screen reference where a film's title runs in from
// the left edge over a large photo in the middle, with a short line about it on the right. Here the award's name is on
// the left, the ceremony photo in the middle and the citation on the right, on a band of warm taupe (#BEB7A7) that fades in and out
// of the page's ivory like the home page's "Our visionaries"; a small "Awards" label sits in the top corner. Where the
// name runs over the photo it turns white: a second, white copy of the name sits inside the photo's frame, which clips
// it, lined up with the first copy (the columns are set in container units, so the offset is known; see .award in
// site.css). The copy is hidden from screen readers. As the photo scrolls in, it opens out from its middle and the name
// slides in after it.
function awardSection() {
  const a = award, i = a.img;
  const name = `<span>${esc(a.name.replace(/ of the Year$/, ''))}</span><span>of the Year ${a.year}</span>`;
  return `
<section class="section section--alt award" id="awards" aria-labelledby="awards-t">
  <div class="award__stage">
    <h2 class="eyebrow award__label" id="awards-t">Awards</h2>
    <h3 class="award__name">${name}</h3>
    <figure class="award__fig reveal">
      <img src="/assets/img/about/${i.src}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy" decoding="async">
      <span class="award__name award__name--on" aria-hidden="true">${name}</span>
    </figure>
    <div class="award__info">
      <p class="award__by"><b>${esc(a.by)}</b>${esc(a.event)}</p>
      <p class="award__cat">${esc(a.category)}</p>
      <p class="award__cite">${esc(a.citation)}</p>
      <a class="award__src" href="${a.url}" target="_blank" rel="noopener">${esc(a.site)}</a>
    </div>
  </div>
</section>`;
}

// About IAME, last section: "Campus" (after a boutique shop's product grid). The page's usual heading with the
// Student Life button, then four photos in a two-by-two grid with the one picked shown large beside them,
// square-cornered, its name and number underneath. Pointing at a photo, tapping it or tabbing to it brings it up;
// campus-gallery.js does the swap. The large photos after the first start as their grid-sized copies (already loaded
// for the grid) and the full size is fetched once someone reaches for the gallery. Without JavaScript the first photo
// simply stays up.
function campusPart() {
  const t = aboutCampus, p = t.photos;
  const num = (i) => String(i + 1).padStart(2, '0');
  const dir = '/assets/img/campus-nature/';
  return `
<section class="section cnat" id="campus">
  <div class="container">
    ${head({ eyebrow: esc(t.eyebrow), title: `${esc(t.title)} <em>${esc(t.titleEm)}</em>`, action: `<a class="btn btn--outline" href="/student-life/">Student Life ${icon('arrowRight')}</a>` })}
    <div class="cnat__gallery" data-cgal>
      <ul class="cnat__grid" aria-label="Photos of the IAME campus">${p.map((s, i) => `
        <li><button class="cnat__thumb" type="button" data-title="${esc(s.title)}" aria-label="${esc(s.title)}" aria-pressed="${i === 0}" aria-controls="cnat-view">
          <img src="${dir}${s.src}-sm.jpg" alt="" width="660" height="770" loading="lazy" decoding="async" draggable="false">
          <span class="cnat__bar" aria-hidden="true">${esc(s.title)}</span>
        </button></li>`).join('')}
      </ul>
      <figure class="cnat__view" id="cnat-view">
        <div class="cnat__frame">${p.map((s, i) => i === 0 ? `
          <img class="cnat__big is-on" src="${dir}${s.src}.jpg" alt="${esc(s.alt)}" width="900" height="1050" loading="lazy" decoding="async">` : `
          <img class="cnat__big" src="${dir}${s.src}-sm.jpg" data-src="${dir}${s.src}.jpg" alt="${esc(s.alt)}" width="900" height="1050" loading="lazy" decoding="async" aria-hidden="true">`).join('')}
        </div>
        <figcaption class="cnat__cap"><span class="cnat__name" data-cgal-name>${esc(p[0].title)}</span><span class="cnat__num"><span data-cgal-num>${num(0)}</span> / ${num(p.length - 1)}</span></figcaption>
      </figure>
    </div>
    <p class="xsmall muted cnat__note">A short video tour is on our <a class="link" href="${site.social.youtube}" target="_blank" rel="noopener">YouTube channel</a>.</p>
  </div>
</section>`;
}

// Part 1: About IAME. The page opens on the Antaragni crew photo filling the screen, running up under the see-through
// header (no visible breadcrumb; it stays in the JSON-LD), darkened towards the bottom, where the page's heading "About
// us" sits in large white capitals (after a reference). Under it, centred: the "About IAME" label, IAME's story set
// large in Manrope, whose words come into focus line by line as the page scrolls (about-intro.js), and three key facts
// in ovals. Story, vision and mission follow on the home page's "Student voices" backdrop (a photo from an industry
// visit behind), as the three cards they were before (icon, label, heading), now in frosted glass (Dec 27, after a
// reference); then CREST, the award and the campus.
function aboutIame(id) {
  const stats = [['Established in', String(site.established)], ['Affiliated with', 'Bangalore University'], ['Run by', site.trust]];
  const h = aboutHero, v = aboutVisit;
  const story = aboutIntro.replace(/ (\S+) (\S+) (\S+)$/, '\u00a0$1\u00a0$2\u00a0$3'); // the last line keeps four words, never one or two
  return `
<section class="abh" id="${id}" aria-labelledby="${id}-t">
  <img class="abh__img" src="/assets/img/about/${h.src}" alt="${esc(h.alt)}" width="${h.w}" height="${h.h}" fetchpriority="high" decoding="async">
  <h1 class="abh__title" id="${id}-t">About us</h1>
</section>

<section class="aiame" id="${id}-story" aria-labelledby="${id}-label">
  <div class="container">
    <div class="aiame__intro">
      <h2 class="aiame__label" id="${id}-label">About IAME</h2>
      <p class="aiame__story" data-focus-words>${esc(story)}</p>
      <ul class="aiame__stats reveal">${stats.map(([k, v]) => `<li><span>${k}</span><b>${esc(v)}</b></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section section--alt voices vmv">
  <picture class="voices__bg" aria-hidden="true"><img src="/assets/img/about/${v.src}" alt="" width="${v.w}" height="${v.h}" loading="lazy" decoding="async"></picture>
  <div class="container">
    ${head({ eyebrow: 'Story, vision & mission', title: 'What we <em>stand for</em>', action: `<a class="btn btn--outline" href="#leadership">Meet our leadership ${icon('arrowRight')}</a>` })}
    <div class="grid grid-3 vmv__cards">${[
      ['book', 'Our story', 'Great managers are made by confidence and contact with the real world, not textbooks alone.', `That belief has shaped every IAME classroom since ${site.established}.`],
      ['target', 'Vision', 'A recognised leader in innovation, excellence and ethical leadership in management and entrepreneurship.'],
      ['compass', 'Mission', 'World-class education, research and practical insight that builds creativity, critical thinking and ethical decisions.'],
    ].map(([ic, label, title, text]) => `
      <div class="card vmv__card reveal">${icon(ic, 'card__ic')}<p class="wsub">${label}</p><h3 class="h3 mt-8">${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}</div>`).join('')}</div>
  </div>
</section>

${crestSection()}

${awardSection()}

${campusPart()}`;
}

// Part 2: Leadership, "The people behind IAME" (Dec 27, after a jeweller's full-screen feature: one large photo on the
// left, a centred serif heading and a short paragraph to its right), mirrored at the user's call: the text on the left,
// the photos on the right. The section fills the screen under the header. The heading (Cormorant Garamond) and the
// paragraph (Montserrat), at the reference's sizes, sit centred on the left; the four leaders' photos take the whole
// right side, edge to edge, each with only the person's name in white capitals at its foot. Each photo opens that leader's own page (leaderPage below). Each photo link keeps the id the old cards had,
// so the home page's "Our visionaries" links still land on this section.
const leaderPath = (p) => `/about/leadership/${slugify(p.name)}/`;
function leadershipPart(id) {
  return `
<section class="ldr" id="${id}" aria-labelledby="${id}-t">
  <div class="ldr__text">
    <h2 class="ldr__h" id="${id}-t">The people<br> <em>behind IAME</em></h2>
    <p class="ldr__d">Four leaders guide IAME: a chairman who shapes its vision and its parent body, the Nalanda Educational Trust; a managing director who leads its growth and its green campus; and two academic leaders who look after teaching, student progress and daily campus life. Select a portrait to read more.</p>
  </div>
  <div class="ldr__people">
    <ul class="ldr__grid">${leadership.map((p) => { const ph = leaderPhotos[p.name]; return `
      <li><a class="ldr__p" id="${slugify(p.name)}" href="${leaderPath(p)}">
        <img src="/assets/img/${ph.src}" alt="" width="${ph.w}" height="${ph.h}" loading="lazy" decoding="async" style="object-position: ${ph.pos}">
        <span class="ldr__n"><span>${esc(p.name)}</span><span class="sr">, ${esc(p.role)}</span></span>
      </a></li>`; }).join('')}
    </ul>
  </div>
</section>`;
}

// A leader's own page, /about/leadership/<slug>/ (Dec 27, after a portfolio's about page): nothing but the photo filling
// the left of the screen and the role, the name and the bio on the right in large type, with a link back to the
// leadership section above them. No header, footer or WhatsApp button (the user's call): the page is built bare.
function leaderPage(p) {
  const ph = leaderPhotos[p.name], path = leaderPath(p);
  const c = crumbs([['Home', '/'], ['About Us', '/about/'], ['Leadership', '/about/#leadership'], [p.name, path]]);
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: p.name, jobTitle: p.role, description: p.bio,
    image: `${site.url}/assets/img/${ph.src}`, worksFor: { '@type': 'CollegeOrUniversity', name: site.name, url: site.url },
  };
  const body = `
<section class="ldp" aria-labelledby="ldp-t">
  <figure class="ldp__photo"><img src="/assets/img/${ph.src}" alt="${esc(p.name)}, ${esc(p.role)} of IAME" width="${ph.w}" height="${ph.h}" fetchpriority="high" decoding="async" style="object-position: ${ph.pos}"></figure>
  <div class="ldp__panel">
    <a class="ldp__back" href="/about/#leadership">${icon('arrowRight', 'ic-sm')}The people behind IAME</a>
    <div class="ldp__text">
      <p class="ldp__role">${esc(p.role)}</p>
      <h1 class="ldp__name" id="ldp-t">${esc(p.name)}</h1>
      <p class="ldp__bio">${esc(p.bio)}</p>
    </div>
  </div>
</section>`;
  return {
    path,
    title: `${p.name}, ${p.role}`,
    description: `${p.name}, ${p.role} of IAME Bengaluru. ${p.bio}`,
    body, ogImage: `/assets/img/${ph.src}`, jsonld: [c.ld, person], bare: true,
  };
}

// Part 3: Faculty, filterable by department (events.js). The Director – Academics and the Vice Principal are left out
// here (Dec 2026): both already appear in Leadership on this page. The department buttons come from the faculty shown,
// so a department left with nobody drops out with them.
const NOT_IN_FACULTY = ['Dr. Sunil B. Rao', 'Dr. Sandesh Kumar GK'];
function facultyPart(id) {
  const list = faculty.filter((f) => !NOT_IN_FACULTY.includes(f.name));
  const areas = [...new Set(list.map((f) => f.area))].sort();
  const pid = (f) => 'f-' + slugify(f.name);
  return `
<section class="section" id="${id}" data-faculty>
  <div class="container">
    ${head({ eyebrow: 'Faculty', title: 'Teachers who’ve <em>been there</em>', lead: 'Academics and industry practitioners who teach with real examples. Filter by department, then tap a card for the profile.' })}
    <div class="filters" role="group" aria-label="Filter by department">
      <button type="button" class="fbtn" data-area="" aria-pressed="true">All</button>
      ${areas.map((a) => `<button type="button" class="fbtn" data-area="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join('')}
    </div>
    <p class="small muted" data-fac-count role="status" aria-live="polite">Showing ${list.length} of ${list.length}</p>
    <div class="people mt-16">${list.map((f) => `<div data-person="${esc(f.area)}">${personCard(f, { id: pid(f), lines: [f.area, f.qualification, f.exp].filter(Boolean), tag: f.industry ? 'Industry experience' : '' })}</div>`).join('')}</div>
    ${list.map((f) => profileDialog(f, { id: pid(f), body: `<ul><li><b>Department:</b> ${esc(f.area)}</li>${f.qualification ? `<li><b>Qualification:</b> ${esc(f.qualification)}</li>` : ''}${f.exp ? `<li><b>Experience:</b> ${esc(f.exp)}</li>` : ''}${f.industry ? `<li><b>Industry experience:</b> ${esc(f.industry)}</li>` : ''}</ul>${(leadership.find((l) => l.name === f.name) || {}).bio ? `<p>${esc(leadership.find((l) => l.name === f.name).bio)}</p>` : '<p class="muted">A full profile with qualifications and areas of expertise is being added.</p>'}` })).join('')}
    <div class="mt-32">${noteBox('Visiting faculty and industry mentors change each semester. Ask admissions for the current list for your programme.')}</div>
  </div>
</section>`;
}

function aboutPage() {
  const c = crumbs([['Home', '/'], ['About Us', '/about/']]);
  const [pAbout, pLead, pFac] = parts.map((p) => p.id);
  const body = `
${aboutIame(pAbout)}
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
    body, scripts: ['events.js', 'crest.js', 'about-intro.js', 'campus-gallery.js'], jsonld: [c.ld],
  };
}

export default function institutePages() { return [aboutPage(), ...leadership.map(leaderPage)]; }
