// Placements (brief §7), Student Life (§9) and Events (§8), with campus and event detail pages.
import { icon } from '../icons.mjs';
import { site, placementYears, placementMethod, placementStories, recruiters, internships, campusPages, events, testimonials, studentJourney, liveExposure, inr } from '../data.mjs';
import { esc, head, pageHero, crumbs, logoWall, noteBox, fmtDate, BUILD_DATE, applyBtn, applyNudge } from '../layout.mjs';
import { storiesBlock, campusTiles, quotes, eventSlug, eventCover } from './home.mjs';

const LIFE = ['Student Life', '/student-life/'];

// ─── Placements ─────────────────────────────────────────────────────────────
function placementsPage() {
  const c = crumbs([['Home', '/'], ['Placements', '/placements/']]);
  const max = Math.max(...placementYears.flatMap((y) => y.bands.map((b) => b[1])));
  const scaleMax = Math.ceil(Math.max(...placementYears.map((y) => y.highest)) / 2) * 2;
  const pos = (v) => (v / scaleMax * 100).toFixed(1);
  const figure = (k, label, v, y) => `<div class="kpi kpi--fig"><span class="kpi__k">${label}</span><b>₹${v}<small> LPA</small></b><span>${y.year} batch</span><details class="kpi__how"><summary>How it’s calculated</summary><p>${esc(placementMethod[k])}</p></details></div>`;
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Placements', title: 'Careers that <em>start here</em>', lead: 'Verified figures by batch year: highest and minimum packages, average and median, the number of students placed and the companies that hired them.', actions: `<a class="btn btn--outline" href="#report">${icon('download')} Placement reports</a><a class="link" href="#recruiters">Our recruiters ${icon('arrowRight', 'ic-sm')}</a>` })}

<section class="section section--tight" data-tabs id="figures">
  <div class="container">
    <div class="shead">
      <div><p class="eyebrow">Headline figures</p><h2 class="h2">Year by year, <em>in numbers</em></h2></div>
      <div class="shead__action"><div class="seg" role="tablist" aria-label="Batch year">${placementYears.map((y, i) => `<button role="tab" id="yt-${i}" aria-controls="yp-${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${y.year}</button>`).join('')}</div></div>
    </div>
    ${placementYears.map((y, i) => `
    <div role="tabpanel" id="yp-${i}" aria-labelledby="yt-${i}" ${i ? 'hidden' : ''}>
      <div class="kpis kpis--4">
        ${figure('highest', 'Highest package', y.highest, y)}
        ${figure('minimum', 'Minimum package', y.minimum, y)}
        ${figure('average', 'Average package', y.average, y)}
        ${figure('median', 'Median package', y.median, y)}
      </div>
      <div class="grid grid-2 mt-16">
        <div class="counter-card"><b data-count="${y.placed}">${y.placed}</b><span>Students placed<small>of ${y.eligible} who opted for placement</small></span></div>
        <div class="counter-card"><b data-count="${y.recruiters}">${y.recruiters}</b><span>Companies visited<small>for campus recruitment, ${y.year}</small></span></div>
      </div>
      <div class="split mt-32">
        <div class="card">
          <h3 class="h4">Salary range · ${y.year}</h3>
          <div class="srange" role="img" aria-label="Minimum ₹${y.minimum} LPA, average ₹${y.average} LPA, median ₹${y.median} LPA, highest ₹${y.highest} LPA">
            <div class="srange__bar"><span class="srange__fill" style="left:${pos(y.minimum)}%;right:${(100 - +pos(y.highest)).toFixed(1)}%"></span>
              <span class="srange__pin srange__pin--min" style="left:${pos(y.minimum)}%"><b>₹${y.minimum}</b>Min</span>
              <span class="srange__pin srange__pin--avg" style="left:${pos(y.average)}%"><b>₹${y.average}</b>Avg</span>
              <span class="srange__pin srange__pin--max" style="left:${pos(y.highest)}%"><b>₹${y.highest}</b>Max</span>
            </div>
            <div class="srange__axis"><span>₹0</span><span>₹${scaleMax / 2} LPA</span><span>₹${scaleMax} LPA</span></div>
          </div>
        </div>
        <div class="card">
          <h3 class="h4">Students by package band · ${y.year}</h3>
          <div class="hbars mt-16" role="img" aria-label="Students placed by salary band, ${y.year}: ${y.bands.map((b) => `${b[0]}: ${b[1]}`).join(', ')}">
            ${y.bands.map((b) => `<div class="hbar"><span>${b[0]}</span><div class="hbar__t"><div class="hbar__f" style="width:${(b[1] / max * 100).toFixed(1)}%"></div></div><b>${b[1]}</b></div>`).join('')}
          </div>
        </div>
      </div>
    </div>`).join('')}
    <p class="xsmall muted mt-24">${icon('info', 'ic-sm')} Source: ${esc(placementMethod.source)} The same figures appear in the brochure and the placement report.</p>
    ${applyNudge('These could be your numbers. Applications for the next batch are open.', { where: 'after_placement_figures' })}
  </div>
</section>

<section class="section section--alt" id="recruiters">
  <div class="container">
    ${head({ eyebrow: 'Recruiters', title: 'Companies that hire <em>from IAME</em>', lead: 'Grouped by sector.' })}
    <div class="logos-groups">${logoWall(recruiters, { bySector: true })}</div>
  </div>
</section>

<section class="section" id="training">
  <div class="container">
    ${head({ eyebrow: 'Placement support', title: 'How IAME gets you <em>job-ready</em>', lead: 'Training starts in your first semester, not your last.' })}
    <ol class="process">
      ${[['chat', 'Skills training', 'Communication, presentation, Excel and group behaviour, from semester one.'], ['cpu', 'Certifications', 'SAP, Advanced Excel, digital marketing and foreign languages.'], ['briefcase', 'Internships', 'Structured internships that often turn into offers.'], ['users', 'Mock GDs & interviews', 'Practice rounds with faculty and alumni, plus CV clinics.'], ['building', 'Campus drives', 'Companies visit campus for tests, GDs and interviews.'], ['trendingUp', 'Offer & onboarding', 'Help comparing offers and preparing for day one.']].map(([ic, t, d], i) => `<li class="reveal"><span class="process__n">${String(i + 1).padStart(2, '0')}</span>${icon(ic, 'process__ic')}<b>${t}</b><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--alt" id="stories">
  <div class="container">
    ${head({ eyebrow: 'Placement stories', title: 'Where our graduates <em>are now</em>', lead: 'Real IAME students, shown with their permission. Tap a card for the story.' })}
    ${storiesBlock(placementStories, 6)}
  </div>
</section>

<section class="section" id="report">
  <div class="container">
    ${head({ eyebrow: 'Placement reports', title: 'Download the <em>report</em>', lead: 'Batch-wise figures, package bands, recruiters and placed students.' })}
    <div class="doc-list doc-list--3">${placementYears.map((y) => `<a class="doc-link" href="/assets/docs/placement-report.pdf" download data-track="placement_report_download">${icon('fileText')}<div><b>Placement report ${y.year}</b><span>Highest ₹${y.highest} LPA · ${y.placed} placed · PDF</span></div>${icon('download')}</a>`).join('')}</div>
    <p class="xsmall muted mt-16">All three batches are currently published in one combined PDF.</p>
  </div>
</section>`;
  const py = placementYears[0];
  return { path: '/placements/', title: 'Placements: Packages, Recruiters & Reports', description: `IAME placement figures by year: highest ₹${py.highest} LPA, minimum ₹${py.minimum} LPA, average ₹${py.average} LPA, median ₹${py.median} LPA (${py.year}). ${py.placed} students placed, ${py.recruiters} companies.`, body, jsonld: [c.ld] };
}

// ─── Student Life ───────────────────────────────────────────────────────────
function studentLifePage() {
  const c = crumbs([['Home', '/'], LIFE]);
  const visits = events.filter((e) => e.type === 'Industrial visit' || e.type === 'Trip').sort((a, b) => b.date.localeCompare(a.date));
  const perYear = visits.reduce((m, e) => { const y = e.date.slice(0, 4); m[y] = (m[y] || 0) + 1; return m; }, {});
  const end = (t) => `<div class="secend">${applyBtn({ where: 'student_life' })}<span>${t}</span></div>`;
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Student Life', title: 'Learn it in class. <em>See it in the real world.</em>', lead: 'Industrial and corporate visits, live projects, internships, clubs and a green campus. This is what two or three years at IAME feel like.', aside: '<img src="/assets/img/students-lawn.jpg" alt="IAME students on the campus lawn" width="600" height="450">' })}

<section class="section section--tight" id="journey">
  <div class="container">
    ${head({ eyebrow: 'Experience at a glance', title: 'Learn, visit, intern, lead, <em>get placed</em>', lead: 'Tap a step to see what happens.' })}
    <ol class="sj">${studentJourney.map(([ic, t, line, more], i) => `
      <li class="reveal"><details class="sj__step"${i === 0 ? ' open' : ''}><summary><span class="sj__n">${i + 1}</span>${icon(ic, 'sj__ic')}<b>${t}</b><span class="sj__line">${esc(line)}</span></summary><p class="sj__more">${esc(more)}</p></details></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--alt" id="visits">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">Industrial visits</p>
        <h2 class="h2">See how business <em>actually runs</em></h2>
        <p class="shead__lead">Factories, banks and companies, with a faculty debrief afterwards so the visit turns into learning.</p>
        <dl class="facts facts--3 mt-24">${Object.keys(perYear).sort().reverse().slice(0, 3).map((y) => `<div><dt>${y}</dt><dd>${perYear[y]} visit${perYear[y] > 1 ? 's' : ''}</dd></div>`).join('')}</dl>
      </div>
      <div class="vlist">${visits.map((e) => `<a class="vitem" href="/events/${eventSlug(e)}/"><img src="/assets/img/${eventCover(e)}" alt="" loading="lazy" width="160" height="110"><span><b>${esc(e.title)}</b><small>${fmtDate(e.date)} · ${esc(e.type)}</small><small class="vitem__what">${e.type === 'Trip' ? 'Company visits and cultural immersion abroad.' : 'Production, quality and operations seen on the shop floor.'}</small></span>${icon('arrowRight', 'ic-sm')}</a>`).join('')}</div>
    </div>
    ${end('Visits are part of every programme.')}
  </div>
</section>

<section class="section" id="exposure">
  <div class="container">
    ${head({ eyebrow: 'Corporate visits & live-world exposure', title: 'The real world, <em>every semester</em>' })}
    <div class="grid grid-4">${liveExposure.map(([ic, t, d, h]) => `<a class="card reveal" href="${h}">${icon(ic, 'card__ic')}<h3 class="h4">${t}</h3><p>${d}</p></a>`).join('')}</div>
    ${end('Bring your questions to real companies.')}
  </div>
</section>

<section class="section section--alt" id="internships">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">Internships</p>
        <h2 class="h2">Real work, <em>real stipends</em></h2>
        <p class="shead__lead">An internship is part of every programme. The placement cell lines up hosts, and your faculty mentor reviews your report.</p>
        <ul class="list-check mt-24">
          <li>${icon('check')}<span><b>MBA:</b> ${internships.weeks}-week summer internship after semester 2.</span></li>
          <li>${icon('check')}<span><b>BBA & B.Com:</b> 4–6 week internship in Year 3.</span></li>
          <li>${icon('check')}<span><b>Sample roles:</b> finance analyst intern, marketing intern, HR intern, operations trainee.</span></li>
        </ul>
      </div>
      <div class="card">
        <dl class="facts facts--3" style="border:0;box-shadow:none">
          <div><dt>Duration</dt><dd>${internships.weeks} weeks</dd></div>
          <div><dt>Stipend</dt><dd>₹${inr(internships.stipendMin / 1000)}k – ₹${inr(internships.stipendMax / 1000)}k / mo</dd></div>
          <div><dt>When</dt><dd>After Sem 2 (MBA)</dd></div>
        </dl>
        <h3 class="h4 mt-24">Recent internship hosts</h3>
        <div class="chips mt-16">${internships.partners.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div>
        <p class="small muted mt-16">Student internship stories will be added here with each student’s permission.</p>
      </div>
    </div>
    ${end('Your first internship starts with an application.')}
  </div>
</section>

<section class="section" id="integrated">
  <div class="container">
    ${head({ eyebrow: 'Integrated learning', title: 'How it all <em>connects</em>' })}
    <div class="grid grid-3">
      <div class="card reveal">${icon('book', 'card__ic')}<h3 class="h4">Classroom → case</h3><p>Each core subject is taught with Indian company cases, so theory always has a real example.</p></div>
      <div class="card reveal">${icon('building', 'card__ic')}<h3 class="h4">Case → visit</h3><p>Industrial visits are timed to the syllabus: see the supply chain you studied that month.</p></div>
      <div class="card reveal">${icon('briefcase', 'card__ic')}<h3 class="h4">Visit → internship → job</h3><p>Live projects and internships turn into references, and often into placement offers.</p></div>
    </div>
  </div>
</section>

<section class="section section--alt" id="campus">
  <div class="container">
    ${head({ eyebrow: 'Campus & clubs', title: 'Clubs, sports, hostel <em>and more</em>', lead: 'Tap a tile for details, fees and photos.' })}
    ${campusTiles()}
    <div class="gallery mt-32" data-lightbox>
      <figure><a href="/assets/img/students-uniform.webp"><img src="/assets/img/students-uniform.webp" alt="IAME students at a campus event" loading="lazy"></a><figcaption>Clubs & fests</figcaption></figure>
      <figure><a href="/assets/img/gym.webp"><img src="/assets/img/gym.webp" alt="IAME gym" loading="lazy"></a><figcaption>Gym</figcaption></figure>
      <figure><a href="/assets/img/swimming-pool.jpg"><img src="/assets/img/swimming-pool.jpg" alt="IAME swimming pool" loading="lazy"></a><figcaption>Pool</figcaption></figure>
      <figure><a href="/assets/img/dubai-trip.webp"><img src="/assets/img/dubai-trip.webp" alt="IAME students on the 2023 Dubai study trip" loading="lazy"></a><figcaption>Dubai 2023</figcaption></figure>
      <figure><a href="/assets/img/library.jpg"><img src="/assets/img/library.jpg" alt="IAME library" loading="lazy"></a><figcaption>Library</figcaption></figure>
      <figure><a href="/assets/img/campus-building.webp"><img src="/assets/img/campus-building.webp" alt="IAME campus and hostel block" loading="lazy"></a><figcaption>Hostel</figcaption></figure>
    </div>
    ${end('Make this campus yours.')}
  </div>
</section>

<section class="section" id="voices">
  <div class="container">
    ${head({ eyebrow: 'Student voices', title: 'In their <em>own words</em>', lead: 'Real IAME students, quoted with permission.' })}
    ${quotes(testimonials)}
    ${end('Write your own IAME story.')}
  </div>
</section>`;
  return { path: '/student-life/', title: 'Student Life: Visits, Internships, Clubs & Campus', description: 'Student life at IAME Bengaluru: industrial and corporate visits, live projects, paid internships, clubs and fests, sports, hostel and transport, and student voices.', body, jsonld: [c.ld] };
}

function campusPage(cp) {
  const c = crumbs([['Home', '/'], LIFE, [cp.name, `/student-life/${cp.slug}/`]]);
  const others = campusPages.filter((x) => x.slug !== cp.slug);
  const gallery = { hostel: ['campus-building.webp', 'students-lawn.jpg', 'campus-entrance.webp'], transport: ['campus-entrance.webp', 'campus-building.webp', 'students-uniform.webp'], library: ['library.jpg', 'classroom.jpg', 'computer-lab.webp'], sports: ['swimming-pool.jpg', 'gym.webp', 'students-lawn.jpg'], 'clubs-and-fests': ['students-uniform.webp', 'students-group.webp', 'students-lawn.jpg'], 'international-trips': ['dubai-trip.webp', 'students-lawn.jpg', 'students-group.webp'] }[cp.slug] || [];
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Student Life', title: esc(cp.name), lead: esc(cp.intro), aside: `<img src="/assets/img/${cp.img}" alt="" width="600" height="450">` })}
<section aria-label="Key facts"><div class="container"><dl class="facts">${cp.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></section>
${cp.routes ? `
<section class="section">
  <div class="container">
    ${head({ eyebrow: 'Pickup & drop', title: 'Pick-up points <em>& timings</em>', lead: 'Morning pick-up times. All routes leave campus at 4:15 PM.' })}
    <div class="routes">${cp.routes.map((r) => `<div class="route"><h3 class="h4">${icon('bus', 'ic-sm')} ${esc(r.name)}</h3><ol class="route__stops">${r.stops.map(([s, t]) => `<li><span>${esc(s)}</span><time>${t} AM</time></li>`).join('')}</ol></div>`).join('')}</div>
  </div>
</section>` : ''}
<section class="section${cp.routes ? ' section--alt' : ''}">
  <div class="container">
    <div class="grid grid-2">
      ${cp.sections.map(([t, items]) => `<div class="card"><h2 class="h3">${esc(t)}</h2><ul class="list-check mt-16">${items.map((i) => `<li>${icon('check')}${esc(i)}</li>`).join('')}</ul></div>`).join('')}
    </div>
    ${cp.slug === 'hostel' ? applyNudge('Need a room? Choose “Hostel: required” in the application.', { where: 'hostel', extra: `<a class="link" href="/scholarships/#calculator">Calculate fees with hostel ${icon('arrowRight', 'ic-sm')}</a>` }) : ''}
  </div>
</section>
<section class="section${cp.routes ? '' : ' section--alt'}">
  <div class="container">
    ${head({ eyebrow: 'Gallery', title: 'Photos' })}
    <div class="gallery" data-lightbox>${gallery.map((g, i) => `<figure><a href="/assets/img/${g}"><img src="/assets/img/${g}" alt="${esc(cp.name)} at IAME, photo ${i + 1}" loading="lazy"></a></figure>`).join('')}</div>
    <p class="xsmall muted mt-16">More photos and a short video tour on <a class="link" href="${site.social.instagram}" target="_blank" rel="noopener">Instagram</a> and <a class="link" href="${site.social.youtube}" target="_blank" rel="noopener">YouTube</a>.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    ${head({ eyebrow: 'Explore more', title: 'More of <em>Student Life</em>' })}
    <div class="chips">${others.map((o) => `<a class="chip" href="/student-life/${o.slug}/">${esc(o.name)}</a>`).join('')}<a class="chip" href="/events/">Events</a><a class="chip" href="/student-life/#internships">Internships</a></div>
  </div>
</section>`;
  return { path: `/student-life/${cp.slug}/`, title: `${cp.name} at IAME`, description: `${cp.intro} ${cp.facts.map(([k, v]) => `${k}: ${v}`).join('. ')}.`, body, jsonld: [c.ld], ogImage: `/assets/img/${cp.img}` };
}

// ─── Events ────────────────────────────────────────────────────────────────
const isUp = (e) => e.date >= BUILD_DATE;
const GALLERY = { Admissions: ['campus-entrance.webp', 'campus-building.webp', 'library.jpg'], Cultural: ['students-uniform.webp', 'students-lawn.jpg', 'students-group.webp'], Celebration: ['students-lawn.jpg', 'students-uniform.webp', 'campus-building.webp'], Sports: ['swimming-pool.jpg', 'gym.webp', 'students-lawn.jpg'], 'Industrial visit': ['students-group.webp', 'classroom.jpg', 'campus-entrance.webp'], 'Guest lecture': ['classroom.jpg', 'students-group.webp', 'computer-lab.webp'], Academic: ['library.jpg', 'classroom.jpg', 'students-group.webp'], Awareness: ['campus-building.webp', 'students-lawn.jpg', 'classroom.jpg'], Trip: ['dubai-trip.webp', 'students-group.webp', 'students-lawn.jpg'] };

function eventCard(e) {
  const d = new Date(e.date + 'T00:00:00');
  return `<a class="ecard" href="/events/${eventSlug(e)}/" data-type="${esc(e.type)}" data-year="${e.date.slice(0, 4)}" data-when="${isUp(e) ? 'upcoming' : 'past'}" data-month="${e.date.slice(0, 7)}">
  <span class="ecard__img"><img src="/assets/img/${eventCover(e)}" alt="" loading="lazy" width="400" height="250"><span class="ecard__d"><b>${d.getDate()}</b>${d.toLocaleDateString('en-IN', { month: 'short' })}</span></span>
  <span class="ecard__body"><span class="ecard__m"><span class="pill">${esc(e.type)}</span>${fmtDate(e.date)}</span><b class="ecard__t">${esc(e.title)}</b><span class="ecard__x">${esc(e.desc || oneLine(e))}</span></span>
</a>`;
}
const oneLine = (e) => ({ Cultural: 'Performances, competitions and ethnic wear across campus.', Celebration: 'Students and faculty celebrating together on campus.', Sports: 'Games, fitness and friendly competition.', 'Industrial visit': 'Students saw operations up close, followed by a faculty debrief.', 'Guest lecture': 'An industry or academic expert in conversation with students.', Academic: 'An academic milestone for the IAME community.', Awareness: 'A campus programme on an important social issue.', Trip: 'Learning outside the classroom.', Admissions: 'For prospective students and parents.' }[e.type] || '');

function eventsPage() {
  const c = crumbs([['Home', '/'], ['Events', '/events/']]);
  const types = [...new Set(events.map((e) => e.type))].sort();
  const years = [...new Set(events.map((e) => e.date.slice(0, 4)))].sort().reverse();
  const up = events.filter(isUp).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => !isUp(e)).sort((a, b) => b.date.localeCompare(a.date));
  const byYear = years.map((y) => [y, events.filter((e) => e.date.startsWith(y)).sort((a, b) => b.date.localeCompare(a.date))]);
  const body = `
${pageHero({ crumbs: c, eyebrow: 'Events', title: 'What’s happening <em>at IAME</em>', lead: 'Upcoming events first, then everything we’ve hosted: Graduation Day, freshers’ parties, Ganesha Chaturthi, fests, guest lectures, visits and trips.' })}
<section class="section section--tight" id="upcoming">
  <div class="container">
    <div class="shead"><div><p class="eyebrow">Upcoming</p><h2 class="h2">Coming up <em>next</em></h2></div><div class="shead__action"><a class="link" href="/announcements/">Also in the announcements bar ${icon('arrowRight', 'ic-sm')}</a></div></div>
    <div class="ecards">${up.map(eventCard).join('')}</div>
  </div>
</section>
<section class="section section--alt" data-events id="archive">
  <div class="container">
    ${head({ eyebrow: 'Archive', title: 'Everything we’ve <em>hosted</em>' })}
    <div class="filters" role="group" aria-label="Filter events">
      <label class="field"><span class="sr">Type</span><select data-f-type><option value="">All types</option>${types.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>
      <label class="field"><span class="sr">Year</span><select data-f-year><option value="">All years</option>${years.map((y) => `<option>${y}</option>`).join('')}</select></label>
      <div class="seg seg--sm" role="group" aria-label="View"><button type="button" data-view="grid" aria-pressed="true">${icon('layers', 'ic-sm')} Cards</button><button type="button" data-view="timeline" aria-pressed="false">${icon('calendar', 'ic-sm')} Timeline</button></div>
      <p class="small muted" data-ev-count role="status" aria-live="polite"></p>
    </div>
    <div class="ecards" data-ev-grid>${past.map(eventCard).join('')}</div>
    <div class="etl" data-ev-timeline hidden>${byYear.map(([y, list]) => `<section class="etl__year" data-year="${y}"><h3 class="etl__y">${y}</h3><ol>${list.map((e) => `<li data-type="${esc(e.type)}" data-year="${y}"><time datetime="${e.date}">${fmtDate(e.date, { day: 'numeric', month: 'short' })}</time><span class="etl__dot${isUp(e) ? ' is-up' : ''}"></span><a href="/events/${eventSlug(e)}/">${esc(e.title)}</a><span class="pill">${esc(e.type)}</span></li>`).join('')}</ol></section>`).join('')}</div>
    <div class="empty mt-16" data-ev-empty hidden>No events match these filters.</div>
  </div>
</section>`;
  return { path: '/events/', title: 'Events: Upcoming & Archive', description: 'Upcoming and past events at IAME Bengaluru: Graduation Day, freshers’ parties, Ganesha Chaturthi, UDDAN, Kalanjali, Antaragni & Sadhana, guest lectures, industrial visits and trips.', body, scripts: ['events.js'], jsonld: [c.ld] };
}

function eventPage(e) {
  const c = crumbs([['Home', '/'], ['Events', '/events/'], [e.title, `/events/${eventSlug(e)}/`]]);
  const imgs = [eventCover(e), ...(GALLERY[e.type] || [])].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4);
  const related = events.filter((x) => x !== e && x.type === e.type).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'Event', name: e.title, startDate: e.date, eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'IAME Campus', address: site.address.line1 + ', Bengaluru' }, organizer: { '@type': 'CollegeOrUniversity', name: site.name, url: site.url }, image: site.url + '/assets/img/' + eventCover(e) };
  const body = `
${pageHero({ crumbs: c, eyebrow: `${esc(e.type)} · ${fmtDate(e.date)}`, title: esc(e.title), lead: esc(e.desc || oneLine(e)) + (isUp(e) ? ' Everyone is welcome; tell us you’re coming on WhatsApp.' : '') })}
<section class="section section--tight">
  <div class="container">
    <div class="gallery" data-lightbox>${imgs.map((g, i) => `<figure><a href="/assets/img/${g}"><img src="/assets/img/${g}" alt="${esc(e.title)}, photo ${i + 1}" loading="lazy"></a></figure>`).join('')}</div>
    <div class="split mt-32">
      <div class="card">
        <h2 class="h4">At a glance</h2>
        <dl class="kvlist mt-16"><div><dt>Date</dt><dd>${fmtDate(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</dd></div><div><dt>Type</dt><dd>${esc(e.type)}</dd></div><div><dt>Venue</dt><dd>IAME campus, Kanakapura Road</dd></div>${e.guest ? `<div><dt>Chief guest</dt><dd>${esc(e.guest)}</dd></div>` : ''}</dl>
      </div>
      <div>
        <p class="small muted">${isUp(e) ? 'Photos will be added after the event.' : 'Photos shown are from the IAME campus. Full albums for every event are on our Instagram.'} <a class="link" href="${site.social.instagram}" target="_blank" rel="noopener">IAME on Instagram</a></p>
        ${related.length ? `<h2 class="h4 mt-24">More ${esc(e.type.toLowerCase())} events</h2><ul class="list-check mt-16">${related.map((r) => `<li>${icon('calendar')}<a class="link" href="/events/${eventSlug(r)}/">${esc(r.title)}</a></li>`).join('')}</ul>` : ''}
      </div>
    </div>
    ${applyNudge('Be part of the next one. Join IAME.', { where: 'event_page', extra: `<a class="link" href="/events/">All events ${icon('arrowRight', 'ic-sm')}</a>` })}
  </div>
</section>`;
  return { path: `/events/${eventSlug(e)}/`, title: `${e.title} (${fmtDate(e.date, { month: 'short', year: 'numeric' })})`, description: `${e.title} at IAME Bengaluru, ${fmtDate(e.date)}. ${e.desc || oneLine(e)}`, body, jsonld: [c.ld, ld], ogImage: `/assets/img/${eventCover(e)}` };
}

export default function lifePages() {
  return [placementsPage(), studentLifePage(), ...campusPages.map(campusPage), eventsPage(), ...events.map(eventPage)];
}
