import { icon } from '../icons.mjs';
import { site, quickStats, accreditations, programmeShowcase, campusTour, whyIameSection, placementSpotlight, scholarships, placementYears, placementStories, testimonials, leadership, events, inr, brochure, guests, iimb } from '../data.mjs';
import { esc, head, waLink, BUILD_DATE, applyBtn } from '../layout.mjs';

export function reachBlock({ contactLink = true } = {}) {
  return `
<div class="split split--even">
  <div class="map"><iframe src="${site.mapEmbed}" title="Map showing the IAME campus off Kanakapura Road, Bengaluru" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  <div>
    <ul class="reach">
      <li>${icon('mapPin')}<div><b>Campus address</b><p>${esc(site.address.line1)}, ${esc(site.address.line2)}, ${esc(site.address.line3)}, Bengaluru – ${site.address.pin}</p></div></li>
      <li>${icon('train')}<div><b>By metro</b><p>Green Line to <b>Silk Institute</b>, then 6–8 km by college bus or auto along Kanakapura Road.</p></div></li>
      <li>${icon('bus')}<div><b>College pickup & drop</b><p>Four bus routes cover Banashankari, Jayanagar, Kengeri and Kanakapura, with pickups from 7:15 AM and drop-off after classes. <a class="link" href="/student-life/transport/">Routes & timings</a></p></div></li>
      <li>${icon('car')}<div><b>By road</b><p>Take Kanakapura Road (NH 948) to Udayapura and turn off behind The Art of Living. Free parking on campus.</p></div></li>
    </ul>
    <div class="btn-row mt-24">
      <a class="btn btn--ink" href="${site.mapLink}" target="_blank" rel="noopener">${icon('mapPin')} Get directions</a>
      ${contactLink ? `<a class="btn btn--outline" href="/apply/#contact">Contact & visiting hours</a>` : ''}
    </div>
  </div>
</div>`;
}

export function quotes(list = testimonials) {
  return `<div class="quotes">${list.map((t) => `
  <figure class="quote">
    ${icon('quote')}
    <blockquote>${esc(t.quote)}</blockquote>
    <figcaption><span class="avatar" aria-hidden="true">${esc(t.name[0])}</span><div><b>${esc(t.name)}</b><span>${esc(t.meta)}</span></div></figcaption>
  </figure>`).join('')}</div>`;
}

// Real, named students only (brief §12.3). Tapping a card opens the short story.
export function storiesBlock(list = placementStories, n = 6) {
  return `<div class="stories">${list.slice(0, n).map((s) => `
  <details class="story">
    <summary>
      <img src="${s.src || `/assets/img/people/${s.img}`}" alt="${esc(s.name)}" width="64" height="64" loading="lazy">
      <div><p class="story__n">${s.title ? s.title + ' ' : ''}${esc(s.name)}</p><p class="story__r">${s.role ? esc(s.role) + ', ' : ''}${esc(s.company)}</p><p class="story__p">${esc(s.pkg)}</p></div>
      ${icon('plus', 'story__ic')}
    </summary>
    <div class="story__more">
      <p>${esc(s.name.split(' ')[0])} was placed with <b>${esc(s.company)}</b>${s.role ? ` as <b>${esc(s.role)}</b>` : ''} through IAME’s placement cell${/LPA/.test(s.pkg) ? `, with an annual package of ${esc(s.pkg)}` : ''}.</p>
      ${s.programme ? `<p class="xsmall muted">${esc(s.programme)}</p>` : ''}
    </div>
  </details>`).join('')}</div>`;
}

export function scholarshipCards(withDetails = false) {
  return `<div class="schol">${scholarships.map((s) => `
  <article class="scard">
    ${icon(s.icon)}
    <p class="scard__pct">${s.headline}<small>${s.id === 'merit' || s.id === 'sports' ? 'of tuition, max' : 'of tuition'}</small></p>
    <h3 class="scard__t">${esc(s.name)}</h3>
    <p class="scard__w">${esc(s.who)}</p>
    ${withDetails ? `<details><summary>Details ${icon('plus', 'ic-sm')}</summary>
      <ul>${s.tiers.map((t) => `<li><b>${esc(t[0])}:</b> ${esc(t[1])}</li>`).join('')}</ul>
      <ul><li><b>Documents:</b> ${s.docs.map(esc).join('; ')}</li><li><b>Renewal:</b> ${esc(s.renewal)}</li><li><b>Awards:</b> ${esc(s.seats)}</li></ul>
    </details>` : ''}
  </article>`).join('')}</div>`;
}

export function campusTiles() {
  const tiles = [
    ['/student-life/clubs-and-fests/', 'students-uniform.webp', 'Clubs & fests', 'UDDAN · Kalanjali'],
    ['/student-life/sports/', 'swimming-pool.jpg', 'Sports & fitness', 'Pool · gym · Sadhana'],
    ['/student-life/hostel/', 'campus-building.webp', 'Hostel', 'Boys & girls · meals'],
    ['/student-life/transport/', 'campus-entrance.webp', 'Transport', '4 city routes'],
    ['/student-life/library/', 'library.jpg', 'Library', 'Print & digital'],
    ['/student-life/international-trips/', 'dubai-trip.webp', 'Trips & immersions', 'Dubai · Dandeli'],
    ['/student-life/#visits', 'students-group.webp', 'Industrial visits', 'Learn on site'],
    ['/events/', 'students-lawn.jpg', 'Events', 'Upcoming & past'],
  ];
  return `<div class="ctiles">${tiles.map(([h, img, t, s]) => `
  <a class="ctile" href="${h}">
    <img src="/assets/img/${img}" alt="" loading="lazy">
    <span class="ctile__l"><span><b>${t}</b><small>${s}</small></span>${icon('arrowUpRight')}</span>
  </a>`).join('')}</div>`;
}

export const slugify = (t) => String(t).toLowerCase().replace(/^(dr|mr|ms|mrs|sri)\.?\s+/, '').replace(/[’'“”".,:()]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
export const initials = (n) => n.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.|Sri)\s+/g, '').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// Event slugs and covers are shared by the home page, the events archive and the event pages.
export const eventSlug = (e) => `${e.date.slice(0, 4)}-${slugify(e.title)}`.slice(0, 70).replace(/-$/, '');
const COVERS = { Admissions: 'campus-entrance.webp', Cultural: 'students-uniform.webp', Celebration: 'students-lawn.jpg', Sports: 'swimming-pool.jpg', 'Industrial visit': 'students-group.webp', 'Guest lecture': 'classroom.jpg', Academic: 'library.jpg', Awareness: 'campus-building.webp', Trip: 'dubai-trip.webp' };
export const eventCover = (e) => e.img || COVERS[e.type] || 'students-group.webp';
export const upcomingEvents = () => events.filter((e) => e.date >= BUILD_DATE).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
export function eventMini(e) {
  const d = new Date(e.date + 'T00:00:00');
  return `<a class="emini" href="/events/${eventSlug(e)}/"><span class="emini__img"><img src="/assets/img/${eventCover(e)}" alt="" loading="lazy" width="400" height="260"></span><span class="emini__body"><span class="emini__d"><b>${d.getDate()}</b>${d.toLocaleDateString('en-IN', { month: 'short' })} ${e.date.slice(0, 4)}</span><span><span class="pill">${esc(e.type)}</span><b class="emini__t">${esc(e.title)}</b>${e.desc ? `<span class="emini__x">${esc(e.desc)}</span>` : ''}</span></span></a>`;
}

// "Our Programmes" cards: markup for the programme morph card (vanilla port of 21st.dev's Reading Morph Card).
// Both faces are laid out as hidden "ghost" layouts; /assets/js/morph-card.js measures them and moves the
// live layers between the two. Without JavaScript the card shows its dark face, with a working Explore link.
// Student Life's study trip cards reuse it: c.label, c.role, c.track, c.where and c.featureIcon are optional, and each
// scene may give its own w, h and pos (object-position); left out, everything is as on the home page.
const rmcArrow = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
export function morphCard(c) {
  const name = esc(c.name), sub = esc(c.sub);
  const stat = (s) => `<span class="rmc-sv">${esc(s.value)}</span><span class="rmc-sl">${esc(s.label)}</span>`;
  const ink = (inner, attr = '') => `<div class="rmc-live rmc-ink"${attr}><span class="rmc-inkl">${inner}</span><span class="rmc-inkd" aria-hidden="true">${inner}</span></div>`;
  const chip = `<span class="rmc-gic">${icon(c.icon)}</span>`;
  const label = c.label || `Explore${icon('arrowUpRight')}`;
  const detail = `<p class="rmc-sum">${esc(c.summary)}</p><ul class="rmc-feats">${c.features.map((f) => `<li>${icon(c.featureIcon || 'check')}${esc(f)}</li>`).join('')}</ul>`;
  const n = c.scenes.length;
  return `
<div class="rmc-card" data-rmc tabindex="0" role="group" aria-roledescription="${c.role || 'programme card'}" aria-label="${name}, ${sub}">
  <div class="rmc-ghost rmc-ghost-a" aria-hidden="true">
    <div class="rmc-headrow">${chip}<span class="rmc-gbtn">${label}</span></div>
    <span class="rmc-t">${name}</span><span class="rmc-a">${sub}</span>
    <div class="rmc-gstats">${c.stats.map((s, i) => `<div class="rmc-gcell">${i ? '<span class="rmc-gdiv"></span>' : ''}<div class="rmc-gstat"><span class="rmc-gs">${stat(s)}</span></div></div>`).join('')}</div>
  </div>
  <div class="rmc-ghost rmc-ghost-b" aria-hidden="true">
    <div class="rmc-gframe"></div>
    <div class="rmc-body">
      <div class="rmc-bhead">${chip}<div class="rmc-headtxt"><span class="rmc-t">${name}</span><span class="rmc-a">${sub}</span></div></div>
      <div class="rmc-syn">${detail}</div>
      <div class="rmc-foot"><div class="rmc-gstats">${c.stats.filter((s) => !s.restOnly).map((s) => `<div class="rmc-gstat"><span class="rmc-gs">${stat(s)}</span></div>`).join('')}</div><span class="rmc-gbtn">${label}</span></div>
    </div>
  </div>
  <div class="rmc-frame">
    ${c.scenes.map((sc, j) => `<img class="rmc-slide" src="${sc.src}" alt="${j ? '' : esc(sc.alt)}" data-alt="${esc(sc.alt)}"${j ? ' aria-hidden="true"' : ''} width="${sc.w || 900}" height="${sc.h || 1100}"${sc.pos ? ` style="object-position:${sc.pos}"` : ''} loading="lazy" decoding="async" draggable="false">`).join('')}
    <div class="rmc-scrim"></div>
    <div class="rmc-ctl">${n > 1 ? `
      <button type="button" class="rmc-arrow rmc-prev" aria-label="Previous photo">${rmcArrow('M10 3.5 5.5 8l4.5 4.5')}</button>
      <button type="button" class="rmc-arrow rmc-next" aria-label="Next photo">${rmcArrow('M6 3.5 10.5 8 6 12.5')}</button>
      <div class="rmc-dots">${c.scenes.map((_, j) => `<button type="button" class="rmc-dot" aria-label="Show photo ${j + 1} of ${n}" aria-current="${j ? 'false' : 'true'}"></button>`).join('')}</div>
    ` : ''}</div>
  </div>
  <div class="rmc-live rmc-icon" aria-hidden="true">${icon(c.icon)}</div>
  ${ink(`<span class="rmc-t">${name}</span>`, ' data-rmc-title')}
  ${ink(`<span class="rmc-a">${sub}</span>`, ' data-rmc-author')}
  <div class="rmc-live rmc-syn">${detail}</div>
  ${c.stats.map((s) => ink(stat(s), ` data-rmc-stat${s.restOnly ? ' data-rest-only' : ''}`)).join('\n  ')}
  ${c.stats.slice(1).map(() => '<div class="rmc-live rmc-div" aria-hidden="true"></div>').join('')}
  <div class="rmc-btnshadow" aria-hidden="true"></div>
  <a class="rmc-btn" href="${c.href}" data-track="${c.track || 'programme_card'}" data-where="${c.where || 'home_programmes'}"><span class="rmc-glass"></span><span class="rmc-solid"></span><span class="rmc-bl rmc-bl-l">${label}<span class="sr"> ${name}</span></span><span class="rmc-bl rmc-bl-d" aria-hidden="true">${label}</span></a>
</div>`;
}

function programmesShowcase() {
  return `
<section class="section progs" id="programmes" aria-labelledby="progs-title">
  <div class="container">
    <div class="progs__head">
      <h2 class="progs__title" id="progs-title"><span class="progs__mark">${icon('gradCap')}</span><span>Our <em>Programmes</em></span></h2>
      <p class="progs__sub">Built for careers,<br><span>that go global.</span></p>
    </div>
    ${programmeShowcase.map((g) => `
    <div class="plevel" id="programmes-${g.id}">
      <div class="plevel__head">
        <h3 class="plevel__t">${esc(g.label)}</h3>
        <ul class="plevel__facts">${g.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      </div>
      <div class="plevel__grid plevel__grid--${g.cards.length}">${g.cards.map(morphCard).join('')}</div>
      <div class="pnote">
        ${g.note.icon ? `<span class="pnote__ic">${icon(g.note.icon)}</span>` : ''}
        <div>
          ${g.note.text ? `<p class="pnote__t"><span class="pill pill--new">${esc(g.note.tag)}</span>${esc(g.note.text)}</p>` : ''}
          <p class="pnote__list"><b>${esc(g.note.label)}:</b> ${g.note.items.map(esc).join(' <span aria-hidden="true">·</span> ')}</p>
        </div>
      </div>
    </div>`).join('')}
    <div class="btn-row progs__foot">
      <a class="btn btn--outline" href="/programmes/">${icon('layers')} Compare programmes</a>
      <a class="link" href="/assets/docs/iame-brochure-2027-28.pdf" data-brochure>${icon('download', 'ic-sm')} Download the brochure</a>
    </div>
  </div>
</section>`;
}

// "Our campus": a slowly turning 3D ring of campus photos (the Obsidian Blade gallery, but on a
// timer instead of scroll), then the copy, four figures and eight facilities. /assets/js/campus-ring.js turns the
// ring. The markup already places every photo in its resting pose, so without JavaScript, or with reduced motion,
// the ring simply stands still with the first photo in front.
const RING_LEAN = 38, RING_FOG = 0.5; // keep in step with campus-ring.js
const ringPose = (deg) => {
  const a = (deg * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a);
  return `--s:${s.toFixed(4)};--c:${c.toFixed(4)};--g:${(RING_LEAN * s).toFixed(2)};--fog:${(((1 - c) / 2) * RING_FOG).toFixed(3)}`;
};
function campusSection() {
  const t = campusTour, n = t.slides.length;
  const years = quickStats.find((q) => /years/i.test(q.label));
  const rate = quickStats.find((q) => /placement/i.test(q.label));
  const stats = [
    [years.count, '', 'Years of excellence'],
    [programmeShowcase.reduce((k, g) => k + g.cards.length, 0), '', 'Programmes'],
    [placementYears[0].recruiters, '+', 'Recruiting partners'],
    [rate.count, rate.suffix, 'Placement rate'],
  ];
  return `
<section class="section section--alt ctour" id="campus" aria-labelledby="ctour-title">
  <div class="container ctour__grid">
    <div class="ctour__stage" data-cring>
      <div class="cring">
        <ul class="cring__ring" aria-label="Photos of the IAME campus">${t.slides.map((s, i) => `
          <li class="cring__card" style="${ringPose((360 / n) * i)}">
            <figure class="cring__photo">
              <img src="/assets/img/campus-tour/${s.src}" alt="${esc(s.alt)}" width="600" height="800" loading="lazy" decoding="async" draggable="false">
              <figcaption class="cring__cap"><span class="cring__t">${esc(s.title)}</span></figcaption>
            </figure>
          </li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="ctour__copy">
      <p class="ctour__eyebrow">${esc(t.eyebrow)}</p>
      <h2 class="ctour__title" id="ctour-title">${esc(t.title)} <em>${esc(t.titleEm)}</em></h2>
      <p class="ctour__text">${esc(t.text)}</p>
      <ul class="ctour__stats">${stats.map(([v, suf, l]) => `
        <li><b><span data-count="${v}">${v}</span>${esc(suf || '')}</b><span>${esc(l)}</span></li>`).join('')}
      </ul>
      <ul class="ctour__pts">${t.points.map((p) => `
        <li><span class="ctour__tick">${icon('check')}</span>${esc(p)}</li>`).join('')}
      </ul>
      <a class="ctour__link" href="${t.link.href}">${esc(t.link.label)} ${icon('arrowRight', 'ic-sm')}</a>
    </div>
  </div>
</section>`;
}

// "Built on recognised foundations": the blue academic-status card, then one card per approving body.
function accreditationsSection() {
  const a = accreditations, s = a.status;
  return `
<section class="section accr" id="accreditations" aria-labelledby="accr-title">
  <div class="container">
    <div class="accr__head">
      <p class="eyebrow">${esc(a.eyebrow)}</p>
      <h2 class="accr__title" id="accr-title">${esc(a.title)} <em>${esc(a.titleEm)}</em> ${esc(a.titleEnd)}</h2>
      <p class="accr__lead">${esc(a.lead)}</p>
    </div>
    <div class="accr__grid">
      <article class="astatus reveal" aria-labelledby="astatus-title">
        <span class="astatus__rings" aria-hidden="true"></span>
        <p class="astatus__tag"><span class="astatus__ic">${icon('landmark')}</span>${esc(s.tag)}</p>
        <h3 class="astatus__t" id="astatus-title">${esc(s.title)} <em>${esc(s.titleEm)}</em></h3>
        <p class="astatus__x">${esc(s.text)}</p>
        <ul class="astatus__pts">${s.points.map(([b, t]) => `<li><b>${esc(b)}</b> — ${esc(t)}</li>`).join('')}</ul>
        <ul class="astatus__stats">${s.stats.map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}</ul>
      </article>
      <ul class="accr__list">${a.bodies.map((b, i) => `
        <li class="abody reveal" style="--i:${i + 1}">
          <img class="abody__wm" src="/assets/img/accreditations/${b.logo}" alt="" width="${b.w}" height="${b.h}" loading="lazy" decoding="async">
          <span class="abody__logo"><img src="/assets/img/accreditations/${b.logo}" alt="" width="${b.w}" height="${b.h}" loading="lazy" decoding="async"></span>
          <div class="abody__txt">
            <h3 class="abody__n">${esc(b.name)}</h3>
            <p class="abody__f">${esc(b.full)}</p>
            <span class="abody__badge abody__badge--${b.tone}">${esc(b.status)}</span>
          </div>
        </li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;
}

// "Why IAME" (after an editorial "services" layout): a centred heading and lead, then a tall arched photo with a slowly
// turning round badge on its corner, the six reasons three either side of it, and the four brochure figures in a row.
function whySection() {
  const w = whyIameSection;
  const num = (st) => `${st.prefix ? esc(st.prefix) : ''}<span data-count="${st.count}">${st.count}</span> <span class="why__unit">${esc(st.unit)}</span>`;
  const item = (st) => `
        <li class="why__item reveal"><span class="why__ic">${icon(st.icon)}</span><div><h3 class="why__t">${esc(st.title)}</h3><p class="why__x">${esc(st.text)}</p></div></li>`;
  const ring = `IAME Bengaluru · Est. ${site.established} · `;
  return `
<section class="section section--alt whyiame" id="why-iame" aria-labelledby="why-title">
  <div class="container">
    <div class="why__head">
      <p class="whyiame__tag">Why IAME</p>
      <h2 class="whyiame__title" id="why-title">${esc(w.title)}<br><em>${esc(w.titleEm)}</em></h2>
      <p class="why__lead">${esc(w.lead)}</p>
    </div>
    <div class="why__grid">
      <ul class="why__list why__list--l">${w.steps.slice(0, 3).map(item).join('')}
      </ul>
      <figure class="why__photo reveal">
        <img src="/assets/img/${w.photo.src}" alt="${esc(w.photo.alt)}" width="${w.photo.w}" height="${w.photo.h}" loading="lazy" decoding="async">
        <span class="why__badge" aria-hidden="true">
          <svg class="why__ring" viewBox="0 0 120 120"><defs><path id="why-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><text><textPath href="#why-ring" textLength="274" lengthAdjust="spacing">${esc(ring.toUpperCase())}</textPath></text></svg>
          ${icon('sparkles')}
        </span>
      </figure>
      <ul class="why__list why__list--r">${w.steps.slice(3).map(item).join('')}
      </ul>
    </div>
    <ul class="why__stats">${w.stats.map((st) => `
      <li class="why__stat reveal"><p class="why__n">${num(st)}</p><p class="why__l">${esc(st.label)}</p></li>`).join('')}
    </ul>
  </div>
</section>`;
}

// "Admissions are open" + the brochure (after a boutique site's catalogue row): the heading on a short rule, then the
// edition, title, a line on what's inside, "Discover" and Apply Now on the left; on the right the cover twice, tilted and stacked
// like a book lying on a table, which straightens on hover. Both links open /brochure/, the page-turning preview.
function brochureSection() {
  const b = brochure, c = b.cover;
  const img = (alt) => `<img src="/assets/img/${c.src}" alt="${esc(alt)}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async">`;
  return `
<section class="bk" id="brochure" aria-labelledby="bk-title">
  <div class="container">
    <div class="bk__head"><span class="bk__rule" aria-hidden="true"></span><h2 class="bk__h" id="bk-title">Admissions for ${esc(site.intakeYear)} are open. <span>Your seat is one form away.</span></h2></div>
    <article class="bk__row reveal">
      <div class="bk__text">
        <p class="bk__eyebrow">${esc(b.edition)}</p>
        <h3 class="bk__title">${esc(b.title)}</h3>
        <p class="bk__desc">${esc(b.description)}</p>
        <a class="bk__discover" href="/brochure/"><span class="bk__discoverIcon">${icon('arrowRight')}</span>Discover</a>
        <div class="bk__apply">${applyBtn({ where: 'home_brochure' })}</div>
      </div>
      <a class="bk__bookLink" href="/brochure/" aria-label="Tap to explore the IAME brochure">
        <span class="bk__book">
          <span class="bk__layer bk__layer--behind" aria-hidden="true">${img('')}</span>
          <span class="bk__layer bk__layer--front">${img(c.alt)}<span class="bk__sheen" aria-hidden="true"></span></span>
        </span>
        <span class="bk__tap">Tap to explore</span>
      </a>
    </article>
  </div>
</section>`;
}

// "Placements": an editorial photo with a text card overlapping its lower-left corner (after Yale's home-page
// feature), and the old site's "Our Placement Partners" grid beside it: same 20 logos, same order, in colour.
function placementsSection() {
  const p = placementSpotlight, py = placementYears[0];
  return `
<section class="section pspot" id="placements" aria-labelledby="pspot-title">
  <div class="container pspot__grid">
    <div class="pspot__media reveal">
      <figure class="pspot__photo">
        <img src="/assets/img/${p.img.src}" alt="${esc(p.img.alt)}" width="${p.img.w}" height="${p.img.h}" loading="lazy" decoding="async">
        <a class="pspot__tab" href="${p.tab.href}" data-track="placement_report_download" data-where="home_placements">${esc(p.tab.label)}</a>
      </figure>
      <div class="pspot__card">
        <p class="pspot__eyebrow">${esc(p.eyebrow)}</p>
        <h2 class="pspot__title" id="pspot-title">${esc(p.title)}</h2>
        <p class="pspot__text">Training from your first semester, then recruiters on campus. In ${py.year}, ${py.placed} of ${py.eligible} eligible students were placed, with offers of up to ₹${py.highest} LPA.</p>
        <a class="pspot__btn" href="${p.button.href}" data-track="placements_cta" data-where="home_placements">${esc(p.button.label)}</a>
      </div>
    </div>
    <div class="pspot__partners">
      <h3 class="pspot__h">${esc(p.partnersTitle)}</h3>
      <ul class="pspot__logos">${p.partners.map(([n, f]) => `
        <li><img src="/assets/img/logos/${f}" alt="${esc(n)}" width="200" height="80" loading="lazy" decoding="async"></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;
}

// "Our visionaries": the four leaders as an editorial row of black-and-white portraits that steps down from left to right,
// each with a numbered role line, the name and the first sentence of the bio, on a champagne band with the word set
// large and faint behind it. Each card opens that person's entry on the leadership page.
const firstSentence = (t) => (String(t).match(/^.+?[.!?](?=\s|$)/) || [t])[0];
function visionariesSection() {
  return `
<section class="section section--alt vis" aria-labelledby="visionaries-title">
  <div class="vis__type" aria-hidden="true"><span>Visionaries</span><span>Visionaries</span><span>Visionaries</span></div>
  <div class="container">
    ${head({ eyebrow: 'Leadership', title: 'Our <em>visionaries</em>', id: 'visionaries-title', action: `<a class="btn btn--outline" href="/about/#leadership">Meet the leadership ${icon('arrowRight')}</a>` })}
    <ol class="vis__row">${leadership.map((l, i) => `
      <li class="vis__item reveal">
        <a class="vis__card" href="/about/#${slugify(l.name)}">
          <span class="vis__photo">${l.img ? `<img src="/assets/img/people/${l.img}" alt="" width="400" height="300" loading="lazy" decoding="async"${l.imgPos ? ` style="object-position: ${l.imgPos}"` : ''}>` : `<span class="initials" aria-hidden="true">${initials(l.name)}</span>`}</span>
          <span class="vis__n">${String(i + 1).padStart(2, '0')} — ${esc(l.role)}</span>
          <b class="vis__name">${esc(l.name)}</b>
          <span class="vis__d">${esc(firstSentence(l.bio))}</span>
        </a>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

// "A window into IIM Bangalore" (after an editorial reference): a centred heading between two hairlines (the section's
// borders), then two rows that mirror each other: the immersion-day photo with its heading and text beside it, and the
// guest-lecture heading and text beside a portrait of one IIMB professor at a time, with arrows under it to step through
// them (/assets/js/iimb.js). Each row heading is set one word to a line. Without the script the portraits sit in a row
// that scrolls sideways.
function iimbSection() {
  const s = iimb, im = s.immersion, gl = s.lectures, n = gl.faculty.length;
  const lines = (t) => t.split(' ').map(esc).join('<br>');
  return `
<section class="section iimb" id="iimb" aria-labelledby="iimb-title">
  <div class="container">
    <h2 class="iimb__title" id="iimb-title">${esc(s.title)}<br><em>${esc(s.titleEm)}</em></h2>
    <div class="iimb__row iimb__row--a">
      <figure class="iimb__photo reveal"><img src="/assets/img/iimb/${im.img.src}" alt="${esc(im.img.alt)}" width="${im.img.w}" height="${im.img.h}" loading="lazy" decoding="async"></figure>
      <div class="iimb__copy reveal">
        <h3 class="iimb__h">${lines(im.title)}</h3>
        <p class="iimb__x">${esc(im.text)}</p>
      </div>
    </div>
    <div class="iimb__row iimb__row--b">
      <div class="iimb__copy iimb__copy--end reveal">
        <h3 class="iimb__h">${lines(gl.title)}</h3>
        <p class="iimb__x">${esc(gl.text)}</p>
      </div>
      <div class="iimb__fac reveal" data-fac role="group" aria-roledescription="carousel" aria-label="IIM Bangalore faculty who lecture at IAME">
        <div class="iimb__slides" aria-live="polite">${gl.faculty.map((f, i) => `
          <div class="iimb__slide${i ? '' : ' is-on'}" data-fac-slide role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}">
            <span class="iimb__pic"><img src="/assets/img/iimb/${f.img}" alt="" width="720" height="900" loading="lazy" decoding="async"></span>
            <div class="iimb__cap"><b class="iimb__fn">${esc(f.name)}</b><span class="iimb__fr">${esc(f.role)}</span><span class="iimb__fx">${esc(f.note)}</span></div>
          </div>`).join('')}
        </div>
        <div class="iimb__ctl">
          <button type="button" class="iimb__arrow iimb__arrow--prev" data-fac-prev aria-label="Previous professor">${icon('arrowRight')}</button>
          <button type="button" class="iimb__arrow" data-fac-next aria-label="Next professor">${icon('arrowRight')}</button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

// "Distinguished Guests" (after an editorial fashion-house page): the heading set large in Montserrat, then three columns:
// the guests' thumbnails at the top of the left column, their words in the middle and a large photo on the right.
// The first guest opens selected; pressing another thumbnail shows that guest's words and photo instead
// (/assets/js/guests.js). Without the script the first photo stays and every guest's words are shown.
function guestsSection() {
  return `
<section class="section gst" id="guests" aria-labelledby="gst-title" data-guests>
  <div class="container">
    <h2 class="gst__title" id="gst-title">Distinguished Guests</h2>
    <div class="gst__grid reveal">
      <div class="gst__side">
        <p class="gst__eyebrow">Guests at IAME</p>
        <ul class="gst__thumbs">${guests.map((g, i) => `
          <li><button type="button" class="gst__thumb" data-guest="${i}" aria-pressed="false" aria-controls="gst-words">
            <span class="gst__tm"><img src="/assets/img/guests/${g.thumb}" alt="" width="320" height="240" loading="lazy" decoding="async"></span>
            <span class="gst__tn"><b>${esc(g.name)}</b><small>${esc(g.role)}</small></span>
          </button></li>`).join('')}
        </ul>
      </div>
      <div class="gst__text" id="gst-words" aria-live="polite">
        <div>${guests.map((g, i) => `
          <figure class="gst__say" data-guest-say="${i}">
            <figcaption><h3 class="gst__name">${esc(g.name)}</h3><p class="gst__role">${esc(g.role)}</p></figcaption>
            <blockquote class="gst__q"><p>${esc(g.quote)}</p></blockquote>
          </figure>`).join('')}
        </div>
      </div>
      <div class="gst__photo">${guests.map((g, i) => `
        <img class="gst__img${i ? '' : ' is-on'}" src="/assets/img/guests/${g.img}" alt="" width="${g.w}" height="${g.h}" style="object-position: ${g.pos}" loading="lazy" decoding="async" data-guest-photo="${i}">`).join('')}
      </div>
    </div>
  </div>
</section>`;
}

export default function home() {
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media" aria-hidden="true">
    <picture>
      <source media="(max-width: 480px)" type="image/avif" srcset="/assets/img/hero-banner-m.avif" width="780" height="908">
      <source media="(max-width: 480px)" srcset="/assets/img/hero-banner-m.webp" width="780" height="908">
      <img src="/assets/img/hero-banner.webp" alt="" width="1600" height="1048" fetchpriority="high">
    </picture>
    <span class="hero__blur"></span>
  </div>
  <div class="container hero__in">
    <p class="hero__kicker"><i class="live-dot" aria-hidden="true"></i>Admissions open · ${site.intakeYear} intake</p>
    <h1 class="hero__title" id="hero-title">Learn business<br>for <em>what’s next.</em></h1>
    <p class="hero__lead">MBA (now with AI &amp; Digital Transformation), BBA and B.Com, affiliated to Bangalore University and taught by people from industry. On a green campus off Kanakapura Road since ${site.established}.</p>
    <div class="btn-row">
      ${applyBtn({ where: 'home_hero' })}
      <a class="btn btn--glass" href="/programmes/">Explore Programmes</a>
    </div>
  </div>
</section>
<div class="hero__fade" aria-hidden="true"></div>

<section class="qstats" aria-label="Quick stats">
  <div class="container">
    <ul class="qstats__grid">${quickStats.map((q, i) => `
      <li class="qstat reveal" style="--i:${i}">
        <span class="qstat__ic">${icon(q.icon)}</span>
        <p class="qstat__n">${q.text ? esc(q.text) : `<span data-count="${q.count}">${q.count.toLocaleString('en-IN')}</span>${q.suffix ? `<small>${esc(q.suffix)}</small>` : ''}`}</p>
        <p class="qstat__l">${esc(q.label)}</p>
      </li>`).join('')}
    </ul>
  </div>
</section>

${accreditationsSection()}

${programmesShowcase()}

${campusSection()}

${whySection()}

${placementsSection()}

${visionariesSection()}

${iimbSection()}

<section class="section section--tint">
  <div class="container">
    ${head({ eyebrow: 'Scholarships & loans', title: 'Find out what you’ll <em>actually pay</em>', lead: 'Four IAME scholarships, government schemes and education-loan help. Answer five quick questions to see what you may qualify for.', action: `<a class="btn btn--brand" href="/scholarships/#finder" data-track="scholarship_cta">Check what you may get ${icon('arrowRight')}</a>` })}
    ${scholarshipCards(false)}
    <p class="small mt-24">Also see: <a class="link" href="/scholarships/#calculator">Fee-after-scholarship calculator</a> · <a class="link" href="/scholarships/#loans">Education loans</a> · <a class="link" href="/student-life/hostel/">Hostel fees</a></p>
  </div>
</section>

<section class="section section--alt voices">
  <picture class="voices__bg" aria-hidden="true">
    <source media="(max-width: 640px)" srcset="/assets/img/student-voices-phone.webp" width="1080" height="864">
    <img src="/assets/img/student-voices.webp" alt="" width="2400" height="1000" loading="lazy" decoding="async">
  </picture>
  <div class="container">
    ${head({ eyebrow: 'Student voices', title: 'In their <em>own words</em>', action: `<a class="btn btn--outline" href="/student-life/#voices">More from students ${icon('arrowRight')}</a>` })}
    ${quotes()}
  </div>
</section>

${brochureSection()}

${guestsSection()}

<section class="section">
  <div class="container">
    ${head({ eyebrow: 'How to reach us', title: 'Off Kanakapura Road, <em>behind The Art of Living</em>' })}
    ${reachBlock()}
  </div>
</section>

`;
  return [{
    path: '/',
    title: 'IAME Bengaluru | MBA, BBA & B.Com College on Kanakapura Road',
    description: `IAME Bengaluru: Bangalore University-affiliated, AICTE-approved business school offering Corporate MBA, Global MBA, Professional MBA, MBA in AI & Digital Transformation, BBA and B.Com. Admissions ${site.intakeYear} open.`,
    body,
    bodyClass: 'is-home',
    scripts: ['morph-card.js', 'campus-ring.js', 'iimb.js', 'guests.js'],
    endCta: false, // the page ends with its own admissions section (brochureSection), so no apply band above the footer
  }];
}
