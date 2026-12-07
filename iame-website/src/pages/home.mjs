import { icon } from '../icons.mjs';
import { site, programmes, whyIame, journey, scholarships, placementYears, placementStories, recruiters, testimonials, addOns, leadership, events, inr } from '../data.mjs';
import { esc, head, tracker, programmeCard, logoWall, ctaSection, waLink, fmtDate, BUILD_DATE, applyBtn, applyNudge } from '../layout.mjs';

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
      <img src="/assets/img/people/${s.img}" alt="${esc(s.name)}" width="64" height="64" loading="lazy">
      <div><p class="story__n">${esc(s.name)}</p><p class="story__r">${esc(s.role)}, ${esc(s.company)}</p><p class="story__p">${esc(s.pkg)}</p></div>
      ${icon('plus', 'story__ic')}
    </summary>
    <div class="story__more">
      <p>${esc(s.name.split(' ')[0])} was placed with <b>${esc(s.company)}</b> as <b>${esc(s.role)}</b> through IAME’s placement cell${/LPA/.test(s.pkg) ? `, with an annual package of ${esc(s.pkg)}` : ''}.</p>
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

export default function home() {
  const py = placementYears[0];
  const placedPct = Math.round((py.placed / py.eligible) * 100);
  const totalSeats = programmes.reduce((s, p) => s + p.seats, 0);
  const daysToR1 = Math.round((Date.parse('2027-01-31') - Date.parse(BUILD_DATE)) / 864e5);

  const body = `
<section class="hero">
  <div class="hero__fx" aria-hidden="true"><span class="orb orb--1"></span><span class="orb orb--2"></span></div>
  <span class="hero__ghost" aria-hidden="true">IAME</span>
  <div class="container hero__grid">
    <div>
      <p class="kicker"><i class="live-dot" aria-hidden="true"></i>Admissions open · ${site.intakeYear} intake</p>
      <h1 class="display display--hero">Learn business<br>for <em>what’s next.</em></h1>
      <p class="lead">MBA (now with AI &amp; Digital Transformation), BBA and B.Com, affiliated to Bangalore University and taught by people from industry. On a green campus off Kanakapura Road since ${site.established}.</p>
      <div class="btn-row">
        ${applyBtn({ where: 'home_hero' })}
        <a class="btn btn--outline" href="/programmes/">Explore Programmes</a>
      </div>
      <ul class="badges" aria-label="Approvals">
        ${site.approvals.map((a) => `<li class="badge">${icon('checkCircle')}${esc(a.long)}</li>`).join('')}
      </ul>
    </div>
    <div class="hud" aria-label="Admissions at a glance">
      <figure class="hud__photo"><img src="/assets/img/students-group.webp" alt="IAME students in uniform reviewing work together" width="600" height="400" fetchpriority="high"><figcaption><span>IAME · Bengaluru</span><span>${site.geo.lat.toFixed(2)}°N ${site.geo.lng.toFixed(2)}°E</span></figcaption></figure>
      <a class="hud__card hud__card--count" href="/apply/#key-dates"><span class="hud__k" data-countdown-label>Round 1 closes in</span><span class="hud__v"><span data-countdown="2027-01-31">${daysToR1}</span><small>days</small></span><span class="hud__s">Last date · 31 Jan 2027</span></a>
      <a class="hud__card hud__card--pkg" href="/placements/"><span class="hud__k">Highest package · ${py.year}</span><span class="hud__v">₹${py.highest}<small>LPA</small></span><span class="hud__s">${py.placed} students placed</span></a>
      <a class="hud__card hud__card--seats" href="/programmes/"><span class="hud__k">Seats left · updated ${fmtDate(BUILD_DATE, { day: 'numeric', month: 'short' })}</span>
        <ul class="hud__seats">${programmes.map((p) => { const left = p.seats - p.seatsFilled; return `<li><b>${left}</b><span class="hud__bar"><i style="width:${Math.round(left / p.seats * 100)}%"></i></span>${esc(p.short)}</li>`; }).join('')}</ul>
      </a>
    </div>
  </div>
</section>

<section aria-label="Quick facts">
  <div class="container">
    <div class="stats">
      <div class="stat"><p class="stat__n">${programmes.length}</p><p class="stat__l">Programmes</p><p class="stat__s">MBA · BBA · B.Com</p></div>
      <div class="stat"><p class="stat__n">${totalSeats}</p><p class="stat__l">Seats for ${site.intakeYear}</p><p class="stat__s">Across all programmes</p></div>
      <div class="stat"><p class="stat__n">₹${py.highest}<small>LPA</small></p><p class="stat__l">Highest package</p><p class="stat__s">${py.year} batch</p></div>
      <div class="stat"><p class="stat__n">${placedPct}<small>%</small></p><p class="stat__l">Students placed</p><p class="stat__s">${py.placed} of ${py.eligible} who opted in, ${py.year}</p></div>
      <div class="stat"><p class="stat__n">₹${Math.round(addOns.hostelTriple.perYear / 1000)}<small>k</small></p><p class="stat__l">Hostel per year</p><p class="stat__s">Meals included · boys & girls</p></div>
    </div>
    <p class="source">Placement figures: IAME Placement Cell, ${py.year} batch. Seats and fees apply to the ${site.intakeYear} intake.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${head({ eyebrow: 'Programmes', title: 'Five programmes. <em>One clear path</em> into business.', lead: 'Every programme page gives you the fee, seats, eligibility and syllabus up front, so you can compare in minutes.', action: `<a class="btn btn--outline" href="/programmes/">${icon('layers')} Compare programmes</a>` })}
    <div class="pcards pcards--5">${programmes.map(programmeCard).join('')}</div>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    ${head({ eyebrow: 'Why IAME', title: 'Small enough to know you. <em>Serious</em> about where you go next.', lead: 'Tap any tile for the details.' })}
    <div class="tiles">${whyIame.map(([ic, t, line, detail]) => `
      <details class="tile">
        <summary>${icon(ic, 'tile__ic')}<h3 class="tile__t">${t}</h3><p class="tile__line">${line}</p><span class="tile__more"><span class="when-closed">Know more</span><span class="when-open">Show less</span>${icon('plus', 'ic-sm')}</span></summary>
        <p class="tile__detail">${detail}</p>
      </details>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container" data-tabs>
    ${head({ eyebrow: 'Admission journey', title: 'From application to your first class, <em>in six steps</em>', action: `<div class="tabs__list" role="tablist" aria-label="Programme level"><button role="tab" id="t-pg" aria-controls="p-pg" aria-selected="true">MBA (PG)</button><button role="tab" id="t-ug" aria-controls="p-ug" aria-selected="false" tabindex="-1">BBA / B.Com (UG)</button></div>` })}
    <div id="p-pg" role="tabpanel" aria-labelledby="t-pg">${tracker(journey.PG, { id: 'journey-pg' })}</div>
    <div id="p-ug" role="tabpanel" aria-labelledby="t-ug" hidden>${tracker(journey.UG, { id: 'journey-ug' })}</div>
    <div class="btn-row mt-32">${applyBtn({ where: 'home_journey' })}<a class="link" href="/apply/#key-dates">Key dates, documents and fees ${icon('arrowRight', 'ic-sm')}</a></div>
  </div>
</section>

<section class="section section--tint">
  <div class="container">
    ${head({ eyebrow: 'Scholarships & loans', title: 'Find out what you’ll <em>actually pay</em>', lead: 'Four IAME scholarships, government schemes and education-loan help. Answer five quick questions to see what you may qualify for.', action: `<a class="btn btn--brand" href="/scholarships/#finder" data-track="scholarship_cta">Check what you may get ${icon('arrowRight')}</a>` })}
    ${scholarshipCards(false)}
    <p class="small mt-24">Also see: <a class="link" href="/scholarships/#calculator">Fee-after-scholarship calculator</a> · <a class="link" href="/scholarships/#loans">Education loans</a> · <a class="link" href="/student-life/hostel/">Hostel fees</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${head({ eyebrow: `Placements · ${py.year}`, title: 'Where IAME graduates <em>go to work</em>', action: `<a class="btn btn--outline" href="/placements/">Placement report ${icon('arrowRight')}</a>` })}
    <div class="kpis">
      <div class="kpi"><b>₹${py.highest} LPA</b><span>Highest package</span></div>
      <div class="kpi"><b>₹${py.average} LPA</b><span>Average package</span></div>
      <div class="kpi"><b>₹${py.median} LPA</b><span>Median package</span></div>
      <div class="kpi"><b>${py.placed}</b><span>Students placed</span></div>
      <div class="kpi"><b>${py.recruiters}</b><span>Recruiters on campus</span></div>
    </div>
    <h3 class="h4 mt-48" style="margin-bottom:16px">Our recruiters and placement partners</h3>
    ${logoWall(recruiters, { limit: 12 })}
    <h3 class="h4 mt-48" style="margin-bottom:16px">Recent success stories</h3>
    ${storiesBlock(placementStories, 3)}
    ${applyNudge('Join the next batch that gets placed.', { where: 'home_placements', extra: `<a class="link" href="/placements/">See all placement figures ${icon('arrowRight', 'ic-sm')}</a>` })}
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    ${head({ eyebrow: 'Student Life', title: 'Life beyond <em>the classroom</em>', lead: 'Visits, internships, clubs and campus. Every tile opens a page with details and photos.', action: `<a class="btn btn--outline" href="/student-life/">Explore Student Life ${icon('arrowRight')}</a>` })}
    ${campusTiles()}
  </div>
</section>

<section class="section">
  <div class="container">
    ${head({ eyebrow: 'Events', title: 'Coming up <em>on campus</em>', lead: 'Open houses, fests, talks and celebrations. Past events have photo galleries.', action: `<a class="btn btn--outline" href="/events/">All events ${icon('arrowRight')}</a>` })}
    <div class="ehl">${upcomingEvents().map((e) => eventMini(e)).join('')}</div>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    ${head({ eyebrow: 'Leadership', title: 'The people <em>behind IAME</em>', action: `<a class="btn btn--outline" href="/about/leadership/">Meet the leadership ${icon('arrowRight')}</a>` })}
    <ul class="lstrip">${leadership.map((l) => `<li><a href="/about/leadership/#${slugify(l.name)}"><span class="lstrip__img">${l.img ? `<img src="/assets/img/people/${l.img}" alt="" width="72" height="72" loading="lazy">` : `<span class="initials" aria-hidden="true">${initials(l.name)}</span>`}</span><span><b>${esc(l.name)}</b><small>${esc(l.role)}</small></span></a></li>`).join('')}</ul>
  </div>
</section>

<section class="section">
  <div class="container">
    ${head({ eyebrow: 'How to reach us', title: 'Off Kanakapura Road, <em>behind The Art of Living</em>' })}
    ${reachBlock()}
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    ${head({ eyebrow: 'Student voices', title: 'In their <em>own words</em>', action: `<a class="btn btn--outline" href="/student-life/#voices">More from students ${icon('arrowRight')}</a>` })}
    ${quotes()}
  </div>
</section>

${ctaSection()}
`;
  return [{
    path: '/',
    title: 'IAME Bengaluru | MBA, BBA & B.Com College on Kanakapura Road',
    description: `IAME Bengaluru: Bangalore University-affiliated, AICTE-approved business school offering Corporate MBA, Global MBA, MBA in AI & Digital Transformation, BBA and B.Com. Admissions ${site.intakeYear} open.`,
    body,
  }];
}
