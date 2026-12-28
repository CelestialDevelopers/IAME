// Placements (brief §7), Student Life (§9) and Events (§8), with campus and event detail pages.
import { icon } from '../icons.mjs';
import { site, placementYears, placementMethod, graduates, recruiters, campusPages, events } from '../data.mjs';
import { esc, head, pageHero, crumbs, logoWall, fmtDate, BUILD_DATE, applyNudge } from '../layout.mjs';
import { eventSlug, eventCover, morphCard } from './home.mjs';

const LIFE = ['Student Life', '/student-life/'];

// ─── Placements ─────────────────────────────────────────────────────────────
// The page opens like Student Life: the office photo fills the screen, its right side melting into a soft blur
// that holds the heading (the same .slh markup, tuned for this photo by .slh--work in site.css).
const PLC_IMG = '/assets/img/placements/';
// Recruiters: a tile with an icon before each sector's heading, after the tiles the user sent.
const SECTOR_ICONS = { 'Consulting & services': 'briefcaseLatch', 'Banking & finance': 'landmark', Technology: 'laptopCode', 'Consumer, retail & industry': 'shoppingBag' };
// How IAME gets you job-ready, after 21st.dev's Notched Project Card: a photo with a round notch cut from its
// bottom-right corner and the step's icon sitting in the notch. [icon, title, line, photo, alt]
const TRAINING = [
  ['chat', 'Skills training', 'Communication, presentation, Excel and group behaviour, from semester one.', 'skills-training', 'A student presents a sales spreadsheet to his class while a faculty member points to the chart, a whiteboard beside them listing communication, presentation, Excel and group behaviour'],
  ['cpu', 'Certifications', 'SAP, Advanced Excel, digital marketing and foreign languages.', 'certifications', 'Logos of Microsoft Excel, Tally, SAP, digital marketing, BSE, NSE and mutual funds'],
  ['briefcase', 'Internships', 'Structured internships that often turn into offers.', 'internships', 'Students at work on their laptops along a long desk in a high-rise office overlooking the city'],
  ['users', 'Mock GDs & interviews', 'Practice rounds with faculty and alumni, plus CV clinics.', 'mock-interviews', 'A student in a blazer facing a faculty member across a desk in a mock interview, under the IAME sign'],
  ['building', 'Campus drives', 'Companies visit campus for tests, GDs and interviews.', 'campus-drives', 'A large group of IAME students in formal wear, with their faculty, in the courtyard of a corporate campus'],
  ['trendingUp', 'Offer & onboarding', 'Help comparing offers and preparing for day one.', 'offer-onboarding', 'A student listens as an adviser talks her through the details on a laptop'],
];

// Where our graduates are now, after the user's sketch: each graduate a card cut in two, their photo cut out
// against navy on the left and, on the right, their new employer's logo over the details. The cards float over the
// boardroom photo (softened a little, full width) and drift left in one level row across the whole screen, every
// other card a little higher. graduates.js moves them; without it they sit in a row that scrolls sideways.
const LOGO_SIZE = { deloitte: [520, 108], 'al-reem-hospico': [247, 140], philips: [520, 95], hsbc: [516, 140], intertrust: [472, 140], bosch: [520, 122] };
function gradsCarousel() {
  const cards = graduates.map((g) => {
    const [lw, lh] = LOGO_SIZE[g.logo];
    return `
      <li class="gcard">
        <div class="gcard__face"><picture><source type="image/avif" srcset="${PLC_IMG}graduates/${g.img}.avif"><img src="${PLC_IMG}graduates/${g.img}.png" alt="${esc(g.name)}" width="540" height="840" loading="lazy" decoding="async" draggable="false"></picture></div>
        <div class="gcard__info">
          <img class="gcard__logo" src="${PLC_IMG}logos/${g.logo}.png" alt="${esc(g.company)}" width="${lw}" height="${lh}" loading="lazy" decoding="async" draggable="false">
          <h3 class="gcard__name">${esc(g.title)} ${esc(g.name)}</h3>
          <p class="gcard__pkg">₹${g.pkg}<small> LPA</small></p>
          <dl class="gcard__meta"><div><dt>Company</dt><dd>${esc(g.company)}</dd></div><div><dt>Role</dt><dd>${esc(g.role)}</dd></div></dl>
        </div>
      </li>`;
  }).join('');
  return `
  <div class="grads__stage" data-grads>
    <div class="container"><ul class="grads__track" aria-label="IAME graduates and where they were placed">${cards}
    </ul></div>
    <div class="container grads__ctrl" hidden>
      <button class="grads__btn" type="button" data-step="-1" aria-label="Previous graduate">${icon('chevronLeft')}</button>
      <button class="grads__btn" type="button" data-step="1" aria-label="Next graduate">${icon('chevronRight')}</button>
    </div>
  </div>`;
}

function placementsPage() {
  const c = crumbs([['Home', '/'], ['Placements', '/placements/']]);
  const max = Math.max(...placementYears.flatMap((y) => y.bands.map((b) => b[1])));
  const scaleMax = Math.ceil(Math.max(...placementYears.map((y) => y.highest)) / 2) * 2;
  const pos = (v) => (v / scaleMax * 100).toFixed(1);
  const figure = (k, label, v, y) => `<div class="kpi kpi--fig"><span class="kpi__k">${label}</span><b>₹${v}<small> LPA</small></b><span>${y.year} batch</span><details class="kpi__how"><summary>How it’s calculated</summary><p>${esc(placementMethod[k])}</p></details></div>`;
  const body = `
<section class="slh slh--work" aria-labelledby="plh-title">
  <div class="slh__media">
    <img class="slh__blur" src="${PLC_IMG}hero-office.jpg" alt="" aria-hidden="true" width="1600" height="900">
    <img class="slh__img" src="${PLC_IMG}hero-office.jpg" alt="IAME students at work and chatting at their desks in a bright, high-rise office" width="1600" height="900" fetchpriority="high">
  </div>
  <div class="slh__copy">
    <h1 class="slh__title" id="plh-title">Careers that <span>start here</span></h1>
    <p class="slh__sub">We don’t just open doors. We make sure you’re ready to walk through them.</p>
  </div>
  <a class="slh__scroll" href="#figures">Scroll</a>
</section>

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
    <div class="logos-groups">${logoWall(recruiters, { bySector: true, sectorIcons: SECTOR_ICONS })}</div>
  </div>
</section>

<section class="section" id="training">
  <div class="container">
    ${head({ eyebrow: 'Placement support', title: 'How IAME gets you <em>job-ready</em>', lead: 'Training starts in your first semester, not your last.' })}
    <ol class="ntc">${TRAINING.map(([ic, t, d, f, alt], i) => `
      <li class="ntc__card reveal">
        <div class="ntc__cover">
          <div class="ntc__media"><img src="${PLC_IMG}${f}.jpg" alt="${esc(alt)}" width="800" height="600" loading="lazy" decoding="async"></div>
          <span class="ntc__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="ntc__ic" aria-hidden="true">${icon(ic)}</span>
        </div>
        <h3 class="ntc__t">${t}</h3>
        <p class="ntc__d">${d}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="grads" id="stories" aria-labelledby="grads-title">
  <div class="grads__bg" aria-hidden="true"><img src="${PLC_IMG}boardroom-full.jpg" alt="" width="2800" height="1300" loading="lazy" decoding="async"></div>
  <div class="container">
    ${head({ eyebrow: 'Placement stories', title: 'Where our graduates <em>are now</em>', lead: 'Real IAME students, shown with their permission.', id: 'grads-title' })}
  </div>
  ${gradsCarousel()}
</section>

<section class="section" id="report">
  <div class="container">
    ${head({ eyebrow: 'Placement reports', title: 'Download the <em>report</em>', lead: 'Batch-wise figures, package bands, recruiters and placed students.' })}
    <div class="doc-list doc-list--3">${placementYears.map((y) => `<a class="doc-link" href="/assets/docs/placement-report.pdf" download data-track="placement_report_download">${icon('fileText')}<div><b>Placement report ${y.year}</b><span>Highest ₹${y.highest} LPA · ${y.placed} placed · PDF</span></div>${icon('download')}</a>`).join('')}</div>
    <p class="xsmall muted mt-16">All three batches are currently published in one combined PDF.</p>
  </div>
</section>`;
  const py = placementYears[0];
  return { path: '/placements/', title: 'Placements: Packages, Recruiters & Reports', description: `IAME placement figures by year: highest ₹${py.highest} LPA, minimum ₹${py.minimum} LPA, average ₹${py.average} LPA, median ₹${py.median} LPA (${py.year}). ${py.placed} students placed, ${py.recruiters} companies.`, body, jsonld: [c.ld], scripts: ['graduates.js'], ogImage: `${PLC_IMG}hero-office.jpg` };
}

// ─── Student Life ───────────────────────────────────────────────────────────
// The page opens on the full-screen desert photo, the header see-through over it (as on the home page). Its right
// side melts into a soft, warm blur that holds the heading, after a reference. Then "On campus", whose first part,
// Sports and wellness, stands the two students on the left and, on the right, the six facilities as a deck of photo
// cards, after a reference the user sent (the "Our Collections" deck on Sage Thread's fashion page): one card in
// front, the next two stepping back behind it to the right, the deck turning on its own every few seconds, with
// arrows, dashes and swipe. student-life.js does the turning; without it the six cards stand in a grid.
const SPORTS = [
  ['gym', 'Gym', 'The IAME gym: squat racks, free weights and treadmills by tall windows'],
  ['swimming-pool', 'Swimming pool', 'The IAME swimming pool, ringed by trees and benches'],
  ['grounds-courts', 'Grounds & courts', 'Students playing basketball on the tree-shaded campus court'],
  ['indoor-games', 'Indoor games', 'Students at the foosball tables in the indoor games room'],
  ['yoga', 'Yoga', 'A morning yoga session on the campus lawn'],
  ['meditation', 'Meditation', 'A student meditating in an open pavilion facing the trees'],
];
// a card's place in the deck, k steps after the one in front: in front, stepping back (1, 2), just gone out to the
// left (the one before the front), or waiting out of sight behind the third
const deckPlace = (k, n) => (k === 0 ? 'is-front' : k === 1 ? 'is-back1' : k === 2 ? 'is-back2' : k === n - 1 ? 'is-gone' : 'is-wait');

function sportsDeck() {
  const n = SPORTS.length;
  const cards = SPORTS.map(([f, t, alt], i) => `
      <figure class="sw__card ${deckPlace(i, n)}" role="group" aria-roledescription="slide" aria-label="${esc(t)}, ${i + 1} of ${n}"${i ? ' aria-hidden="true"' : ''}>
        <img src="/assets/img/student-life/sports/${f}.jpg" alt="${esc(alt)}" width="800" height="840" loading="lazy" decoding="async" draggable="false">
        <figcaption class="sw__cap"><span class="sw__name">${esc(t)}</span><a class="sw__go" href="/student-life/sports/"${i ? ' tabindex="-1"' : ''} data-track="sports_card" data-where="student_life_sports">Explore<span class="sr"> sports and fitness at IAME</span>${icon('arrowRight')}</a></figcaption>
      </figure>`).join('');
  return `
<div class="sw__show" data-sw>
  <figure class="sw__people"><img src="/assets/img/student-life/students-walking.png" alt="Two IAME students in sportswear, walking and laughing together" width="814" height="1254" loading="lazy" decoding="async"></figure>
  <div class="sw__deck" role="region" aria-roledescription="carousel" aria-labelledby="sw-title">
    <div class="sw__stack" aria-live="off">${cards}
    </div>
    <div class="sw__nav">
      <button class="sw__arrow" type="button" data-step="-1" aria-label="Previous facility">${icon('chevronLeft')}</button>
      <div class="sw__dots">${SPORTS.map(([, t], i) => `<button class="sw__dot" type="button" data-go="${i}" aria-label="Show ${esc(t)}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>
      <button class="sw__arrow" type="button" data-step="1" aria-label="Next facility">${icon('chevronRight')}</button>
    </div>
  </div>
</div>`;
}

// Fests, clubs and friends for life. On the left, a cork board in a light oak frame, Polaroids pinned, taped and
// clipped all over it, and a string hung under it with four more on clothes pegs, as in the reference photo. On the
// right, the events IAME celebrates, after 21st.dev's Project Showcase: hover a row and its photo floats beside the
// pointer, while its Polaroids lift off the board. Underneath, the clubs, in dark boxes that light up under the
// pointer. student-life.js adds the pinning, the swaying, the tilt, the floating photo and the club glow.
const FEST_IMG = '/assets/img/student-life/fests/';
// photo id: [width, height, alt]
const FEST_PHOTOS = {
  'antaragni-2025-stage': [960, 720, 'Students acting out a scene on the Antaragni 2025 stage'],
  'antaragni-2023-dance': [960, 720, 'Three students in a dance pyramid at Antaragni 2023, the one on top waving a flag'],
  'antaragni-2023-skit': [960, 720, 'Students performing a skit on stage at Sadhana & Antaragni 2023'],
  'antaragni-2025-crew': [960, 640, 'The Antaragni 2025 crew in matching T-shirts, cheering on the campus lawn'],
  holi: [960, 600, 'Clouds of orange, pink and green colour over a crowd celebrating Holi'],
  'ganesha-chaturthi': [960, 540, 'Students and staff in traditional wear on either side of the Ganesha idol at the Ganesha Chaturthi puja'],
  'saraswati-pooja': [858, 455, 'Students and faculty at the Saraswati Pooja, held among the library shelves'],
  'graduation-day': [960, 720, 'Guests in graduation robes lighting the lamp at the IAME Graduation Ceremony'],
  'freshers-day': [960, 540, 'A new batch and their faculty in a group photo under the Freshers Day balloons'],
  'sports-day': [960, 540, 'The IAME volleyball team in matching jerseys on the campus court'],
  'bonfire-night': [858, 571, 'Students sitting round a bonfire at night'],
};
// On the board: [photo, caption, left, top (% of the cork), width (% of the cork's width), tilt, fastener, photo shape]
const BOARD = [
  ['antaragni-2025-stage', 'Antaragni ’25', 50.5, 1.5, 46.5, 3.5, 'pin', '4 / 3'],
  ['freshers-day', 'Freshers’ Day!', 2.5, 13.2, 46, -4, 'tape', '16 / 10'],
  ['sports-day', 'Sports Day', 51, 37.5, 46, 2.5, 'pin', '16 / 10'],
  ['saraswati-pooja', 'Saraswati Pooja', 3.5, 44.5, 44, 3, 'clip', '16 / 9'],
  ['ganesha-chaturthi', 'Ganesha Chaturthi', 50, 68.6, 46, -3, 'tape', '16 / 10'],
  ['antaragni-2023-skit', 'Antaragni ’23', 3, 71.5, 39, -2.5, 'pin', '4 / 3'],
];
// On the string: [photo, caption, where along it (0–1), which part of the photo shows (object-position x)]
const STRING = [
  ['antaragni-2023-dance', 'Dance-off', .1, '52%'],
  ['bonfire-night', 'Bonfire', .3, '48%'],
  ['antaragni-2025-crew', 'The crew!', .5, '50%'],
  ['holi', 'Holi!', .7, '50%'],
  ['graduation-day', 'Graduation', .9, '60%'],
];
// The string: a sagging curve under the frame, in a 1000 × 400 box that scales with the board.
const SAG = { x0: 14, x1: 986, y: 6, cy: 200 };
const onString = (t) => {
  const x = (1 - t) ** 2 * SAG.x0 + 2 * t * (1 - t) * 500 + t * t * SAG.x1;
  const y = SAG.y + 2 * t * (1 - t) * (SAG.cy - SAG.y);
  const dx = 2 * (1 - t) * (500 - SAG.x0) + 2 * t * (SAG.x1 - 500), dy = 2 * (1 - 2 * t) * (SAG.cy - SAG.y);
  return [x, y, Math.atan2(dy, dx) * 180 / Math.PI * .5]; // a pegged photo turns only half as far as the string
};
const PINS = ['#D2463C', '#E9B949', '#2F8F83', '#F4EFE6', '#2F5D9E'];

// The events list: [name, line, photo shown on hover, photos lit on the board, link to the latest such event]
const latestEvent = (re) => {
  const e = events.filter((x) => re.test(x.title)).sort((a, b) => b.date.localeCompare(a.date))[0];
  return e ? `/events/${eventSlug(e)}/` : '';
};
const FEST_EVENTS = [
  ['Antaragni', 'The annual cultural day, held with Sadhana, the sports day: dance, skits and performances on the big stage.', 'antaragni-2025-stage', ['antaragni-2025-stage', 'antaragni-2023-dance', 'antaragni-2023-skit', 'antaragni-2025-crew'], latestEvent(/^Antaragni/)],
  ['Holi', 'The festival of colours, where everyone goes home a different colour.', 'holi', ['holi'], latestEvent(/^Holi/)],
  ['Ganesha Chaturthi', 'Prayers to Lord Ganesha, with students and staff in traditional wear.', 'ganesha-chaturthi', ['ganesha-chaturthi'], latestEvent(/^Ganesha Chaturthi/)],
  ['Saraswati Pooja', 'Prayers to Saraswati, goddess of learning, among the books of the library.', 'saraswati-pooja', ['saraswati-pooja'], ''],
  ['Graduation ceremony', 'Robes, the ceremonial lamp and degrees in hand: the day it all comes together.', 'graduation-day', ['graduation-day'], latestEvent(/^Graduation Ceremony/)],
  ['Freshers’ Day', 'Day one for every new batch: the welcome, and the first batch photo.', 'freshers-day', ['freshers-day'], ''],
  ['Sports Day', 'Sadhana, the annual sports day, with team games across the grounds.', 'sports-day', ['sports-day'], latestEvent(/^Sports Day$/)],
];

const CLUBS = [
  ['Finance Club', 'trendingUp', 'Markets, money and the numbers behind every business decision.', '#4ADE80'],
  ['HR Club', 'users', 'People, culture and what it takes to bring out the best in a team.', '#A78BFA'],
  ['Sports Club', 'trophy', 'Practice, matches and Sadhana, the annual sports day.', '#FB923C'],
  ['Cultural Club', 'music', 'Dance, music and drama, and the big stage at Antaragni.', '#F472B6'],
  ['Marketing Club', 'megaphone', 'Brands, campaigns and the craft of selling an idea.', '#38BDF8'],
  ['NSS Wing', 'heart', 'The National Service Scheme: community service and outreach beyond the campus.', '#F87171'],
  ['Placement Cell', 'briefcase', 'Training, mock interviews and the campus drives where careers begin.', '#E0C78F'],
];

function polaroid(id, cap, cls, style, extra = '') {
  const [w, h, alt] = FEST_PHOTOS[id];
  return `<li class="pol ${cls}" data-photo="${id}" style="${style}">
      <a class="pol__card" href="${FEST_IMG}${id}.jpg">${extra}<span class="pol__photo"><img src="${FEST_IMG}${id}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy"></span><span class="pol__cap">${cap}</span></a>
    </li>`;
}

function festBoard() {
  const pinned = BOARD.map(([id, cap, x, y, w, r, f, ar], i) => {
    const fastener = f === 'pin' ? `<span class="pol__pin" style="--pc:${PINS[i % PINS.length]}" aria-hidden="true"></span>` : `<span class="pol__${f}" aria-hidden="true"></span>`;
    return polaroid(id, cap, 'pol--board', `--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--ar:${ar};--i:${i};--z:${[8, 11, 14, 9, 12, 16][i]}`, fastener);
  }).join('');
  const hung = STRING.map(([id, cap, t, pos], i) => {
    const [x, y, a] = onString(t);
    return polaroid(id, cap, 'pol--hung', `--x:${(x / 10).toFixed(2)}%;--y:${(y / 4).toFixed(2)}%;--r:${(a + [-3, 2.5, -1.5, 3, -2.5][i]).toFixed(1)}deg;--pos:${pos};--i:${i + BOARD.length};--sw:${[0, -1.3, -2.1, -.6, -3.2][i]}s`, '<span class="pol__peg" aria-hidden="true"></span>');
  }).join('');
  const d = `M${SAG.x0} ${SAG.y} Q500 ${SAG.cy} ${SAG.x1} ${SAG.y}`;
  return `
<div class="fb" data-fb>
  <div class="fb__board" data-lightbox>
    <div class="fb__frame">
      <ul class="fb__cork" aria-label="Photos from IAME events">
        <li class="fb__note" aria-hidden="true"><span class="fb__tape"></span>Events!</li>
        <li class="fb__ticket" aria-hidden="true"><b>Antaragni</b><span>2025 · Admit one</span></li>
        <li class="fb__sticker" aria-hidden="true"><img src="/assets/img/iame-logo.png" alt="" width="46" height="43" loading="lazy"></li>
        ${pinned}
      </ul>
    </div>
    <div class="fb__string">
      <svg class="fb__wire" viewBox="0 0 1000 400" aria-hidden="true"><path d="${d}" pathLength="1"/><circle cx="${SAG.x0}" cy="${SAG.y}" r="5"/><circle cx="${SAG.x1}" cy="${SAG.y}" r="5"/></svg>
      <ul class="fb__hung" aria-label="More photos from IAME events">
        ${hung}
      </ul>
    </div>
  </div>
</div>`;
}

function festList() {
  const used = [...new Set(FEST_EVENTS.map((e) => e[2]).filter(Boolean))];
  const rows = FEST_EVENTS.map(([name, line, img, lit, href], i) => {
    const tag = href ? 'a' : 'div';
    const thumb = img ? `<span class="ev__thumb" aria-hidden="true"><img src="${FEST_IMG}${img}.jpg" alt="" width="${FEST_PHOTOS[img][0]}" height="${FEST_PHOTOS[img][1]}" loading="lazy"></span>` : '';
    return `
      <li class="ev__row" data-peek="${img ? used.indexOf(img) : -1}" data-lit="${lit.join(' ')}">
        <${tag} class="ev__in"${href ? ` href="${href}"` : ''}>
          <span class="ev__main">
            <span class="ev__t"><span class="ev__name">${esc(name)}</span>${href ? icon('arrowUpRight', 'ev__arrow') : ''}</span>
            <span class="ev__d">${esc(line)}</span>
          </span>
          ${thumb}<span class="ev__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        </${tag}>
      </li>`;
  }).join('');
  return `
<div class="ev" data-ev>
  <p class="ev__label">Through the year</p>
  <ul class="ev__list">${rows}
  </ul>
  <div class="ev__peek" aria-hidden="true">${used.map((id) => `<img src="${FEST_IMG}${id}.jpg" alt="" width="${FEST_PHOTOS[id][0]}" height="${FEST_PHOTOS[id][1]}" loading="lazy">`).join('')}</div>
</div>`;
}

function clubsBlock() {
  return `
<div class="clubs" id="clubs">
  <div class="clubs__head">
    <h4 class="clubs__title" id="clubs-title">Clubs</h4>
    <p class="clubs__lead">Pick one, pick two, or try all seven.</p>
  </div>
  <ul class="clubs__grid" data-clubs>${CLUBS.map(([name, ic, line, c], i) => `
    <li class="club reveal" style="--c:${c};--i:${i}">
      <span class="club__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <span class="club__ic">${icon(ic)}</span>
      <h5 class="club__name">${esc(name)}</h5>
      <p class="club__d">${esc(line)}</p>
      <span class="club__mark" aria-hidden="true">${icon(ic)}</span>
    </li>`).join('')}
  </ul>
</div>`;
}

// New to Bangalore? Feel at home. Three steps, after page 06 of the brochure: Stay (a dark card with the hostel fee),
// Reach campus (the route from the metro to the campus, as a line with three stops that draws itself when it comes
// into view) and Settle in (the three photos from the brochure page, which are small, so they are shown small).
const NB_IMG = '/assets/img/student-life/bangalore/';
const NB_STAY = ['Dual occupancy rooms', 'Wi‑Fi included', 'Vegetarian meals included', 'Separate hostels for boys and girls'];
const NB_ROUTE = [
  ['train', 'Silk Institute', 'Green Line metro'],
  ['bus', 'College transport', 'Pickup at 8:55 AM'],
  ['building', 'Nisarga campus', 'Off Kanakapura Road'],
];
const NB_SETTLE = [
  ['orientation', 'Orientation', 'A faculty member taking an orientation session for a class of new students'],
  ['business-exploration', 'Bangalore business exploration', 'IAME students and faculty in a group photo in front of the Vidhana Soudha, Bengaluru'],
  ['language-training', 'Language training', 'Students in formal wear in a language training session with their trainer'],
];

function bangaloreBlock() {
  const top = (ic, n) => `<span class="nb__top"><span class="nb__ic">${icon(ic)}</span><span class="nb__step">Step ${n}</span></span>`;
  return `
<div class="nb" id="bangalore">
  <h3 class="sw__title" id="nb-title"><span class="sw__n" aria-hidden="true">03</span><span>New to Bangalore? <span class="nb__nw">Feel at <em>home.</em></span></span></h3>
  <div class="nb__grid">
    <article class="nb__card nb__stay reveal" aria-labelledby="nb-stay">
      ${top('bed', 1)}
      <h4 class="nb__h" id="nb-stay">Stay</h4>
      <p class="nb__price"><b>₹1,25,000</b> <span>per academic year</span></p>
      <ul class="nb__list">${NB_STAY.map((t) => `
        <li>${icon('check')}${esc(t)}</li>`).join('')}
      </ul>
      <p class="nb__note">Security deposit: <b>₹15,000</b></p>
    </article>
    <article class="nb__card nb__reach reveal" aria-labelledby="nb-reach">
      ${top('mapPin', 2)}
      <h4 class="nb__h" id="nb-reach">Reach campus</h4>
      <ol class="nb__route">${NB_ROUTE.map(([ic, t, d], i) => `
        <li class="nb__stop" style="--i:${i}"><span class="nb__dot">${icon(ic)}</span><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}
      </ol>
      <ul class="nb__facts">
        <li>${icon('clock')}<span>The evening drop depends on the academic session.</span></li>
        <li>${icon('mapPin')}<span>Nearest bus stop: <b>AOL</b> (The Art of Living ashram).</span></li>
      </ul>
    </article>
    <article class="nb__card nb__settle reveal" aria-labelledby="nb-settle">
      <div class="nb__copy">
        ${top('compass', 3)}
        <h4 class="nb__h" id="nb-settle">Settle in</h4>
        <p class="nb__p">Students from outside Karnataka get hands-on support, with local guidance and orientation.</p>
      </div>
      <ol class="nb__photos">${NB_SETTLE.map(([f, t, alt], i) => `
        <li><figure><span class="nb__ph"><img src="${NB_IMG}${f}.jpg" alt="${esc(alt)}" width="320" height="280" loading="lazy"></span><figcaption><span class="nb__num" aria-hidden="true">${i + 1}</span>${esc(t)}</figcaption></figure></li>`).join('')}
      </ol>
    </article>
  </div>
</div>`;
}

// ─── Off campus ───
// The page turns from ivory to midnight through an eased fade (the home hero's, run the other way) and stays midnight
// for the three Off campus parts. 04, Campus visits and career connections: the story on the left, with the places
// students have been to, and on the right their photos in a bento grid, after 21st.dev's Interactive Bento Gallery:
// the photos spring in, a caption rises on hover, a photo dragged onto another swaps places with it, and a click
// opens it large over the page with a dock of all six underneath (student-life.js). Hovering a place lights its photos.
const CV_IMG = '/assets/img/student-life/visits/';
// The grid's slots, by letter (CSS grid-template-areas): a e / c b / d b / f, so a wide photo and a small or tall one
// share each row, and the last runs the full width, as in the sketch. pos: which part of the photo the slot shows.
const VISITS = [
  { slot: 'a', f: 'infosys-courtyard', w: 1280, h: 960, place: 'infosys', pos: '50% 74%', t: 'Infosys, Bangalore', d: 'The palm-lined courtyard of the Infosys campus.', alt: 'A large group of IAME students in formal dress with their faculty, on the lawn of a palm-lined courtyard at the Infosys campus in Bangalore' },
  { slot: 'e', f: 'infosys-pyramid', w: 1280, h: 960, place: 'infosys', pos: '56% 62%', t: 'Infosys, Bangalore', d: 'A batch photo by the glass pyramid.', alt: 'IAME students and faculty on the steps in front of the blue glass pyramid at Infosys, Bangalore' },
  { slot: 'c', f: 'iimb-campus', w: 1280, h: 720, place: 'iimb', pos: '50% 50%', t: 'IIM Bangalore', d: 'At the gates of one of India’s top business schools.', alt: 'IAME students in formal dress with their faculty, in front of the Indian Institute of Management Bangalore sign' },
  { slot: 'b', f: 'iimb-library', w: 900, h: 1200, place: 'iimb', pos: '88% 50%', t: 'The IIMB library', d: 'Among the stacks, on the IIM Bangalore campus tour.', alt: 'An IAME student in a suit reading an econometrics textbook among the shelves of the IIM Bangalore library' },
  { slot: 'd', f: 'sjs-enterprises', w: 1400, h: 787, place: 'sjs', pos: '50% 58%', t: 'SJS Enterprises', d: 'A visit to SJS Enterprises in Bangalore.', alt: 'IAME students and faculty in front of the SJS Enterprises building in Bangalore' },
  { slot: 'f', f: 'vijaya-metal-finishers', w: 1400, h: 630, place: 'vijaya', pos: '50% 34%', t: 'Vijaya Metal Finishers', d: 'Specialists in aerospace metal finishing.', alt: 'IAME students and faculty outside Vijaya Metal Finishers, specialists in aerospace metal finishing, in Bengaluru' },
];
// [place, name, what it is, icon]
const CV_PLACES = [
  ['infosys', 'Infosys', 'Global IT services', 'cpu'],
  ['sjs', 'SJS Enterprises', 'Manufacturing', 'building'],
  ['vijaya', 'Vijaya Metal Finishers', 'Aerospace metal finishing', 'plane'],
  ['iimb', 'IIM Bangalore', 'Campus and library tour', 'gradCap'],
];

function visitsBlock() {
  const tiles = VISITS.map((v, i) => `
      <li class="bento__tile" data-place="${v.place}" style="grid-area:${v.slot};--i:${i}">
        <a class="bento__btn" href="${CV_IMG}${v.f}.jpg" data-title="${esc(v.t)}" data-desc="${esc(v.d)}" draggable="false">
          <img src="${CV_IMG}${v.f}.jpg" alt="${esc(v.alt)}" width="${v.w}" height="${v.h}" loading="lazy" draggable="false" style="object-position:${v.pos}">
          <span class="bento__cap" aria-hidden="true"><span class="bento__t">${esc(v.t)}</span><span class="bento__d">${esc(v.d)}</span></span>
        </a>
      </li>`).join('');
  const places = CV_PLACES.map(([p, name, what, ic]) => `
        <li><button class="cv__place" type="button" data-place="${p}">
          <span class="cv__pic">${icon(ic)}</span>
          <span class="cv__pt"><b>${esc(name)}</b><span>${esc(what)}</span></span>
          ${icon('arrowUpRight', 'cv__go')}
        </button></li>`).join('');
  return `
<div class="cv" id="visits">
  <h3 class="sw__title" id="cv-title"><span class="sw__n" aria-hidden="true">04</span>Campus visits &amp; career connections</h3>
  <div class="cv__split">
    <div class="cv__copy">
      <p class="cv__lead">Bangalore is India’s <em>Silicon Valley</em>, and IAME makes the city part of the classroom.</p>
      <p class="cv__p">Through the year, students leave the lecture hall for industry visits and corporate office tours across the city: the tech campuses, offices and shop floors where Bangalore does business.</p>
      <p class="cv__p">They see how real companies are run, hear from the people who run them and ask the questions a textbook can’t answer. They come back knowing the industry, the roles in it and the career they want, long before their first interview.</p>
      <p class="cv__label" id="cv-places">Where we’ve been</p>
      <ul class="cv__places" aria-labelledby="cv-places" data-cv-places>${places}
      </ul>
    </div>
    <div class="bento" data-bento>
      <ul class="bento__grid" aria-label="Photos from IAME industry and campus visits">${tiles}
      </ul>
    </div>
  </div>
  <div class="bgm" id="bento-viewer" role="dialog" aria-modal="true" aria-label="Photos from IAME visits" hidden>
    <figure class="bgm__fig"><img class="bgm__img" alt=""><figcaption class="bgm__cap"><b class="bgm__t"></b><span class="bgm__d"></span></figcaption></figure>
    <button class="bgm__close" type="button" aria-label="Close">${icon('x')}</button>
    <div class="bgm__dock"><div class="bgm__dockin" role="group" aria-label="All photos"></div></div>
  </div>
</div>`;
}

// ─── 05, Study trips & tours ─────────────────────────────────────────────────
// International: the Dubai trip on the home page's programme card (21st.dev's Reading Morph Card, morph-card.js),
// and beside it a folder of the students' Dubai photos (21st.dev's Frosted Folder Lookbook, folder-lookbook.js).
// Domestic: Mysuru and Dandeli on the same card, each with its two photos in the card's carousel.
const TRIP_IMG = '/assets/img/student-life/trips/';
const tripShot = (f, w, h, alt, pos) => ({ src: `${TRIP_IMG}${f}.jpg`, w, h, alt, pos });
const tripCard = (c) => morphCard({ ...c, role: 'trip card', track: 'trip_card', where: 'student_life_trips', featureIcon: 'mapPin' });
// Duration as given by IAME ("4 days, 5 nights", "2 days, 3 nights"), in travel shorthand so it fits a stat.
const DOMESTIC_STATS = [
  { value: '2D / 3N', label: 'Duration' },
  { value: 'All courses', label: 'Open to' },
  { value: 'Varies', label: 'Cost, per trip' },
];
const TRIPS_INTL = {
  slug: 'dubai', name: 'Dubai', sub: 'Study trip · 2022 & 2023', icon: 'plane', href: '/programmes/global-mba/',
  summary: 'An international study trip for Global MBA students only, run in 2022 and 2023, with the cost included in the fee.',
  features: ['Desert safari', 'Atlantis, The Palm', 'Dubai Frame', 'Burj Al Arab'],
  stats: [{ value: '4D / 5N', label: 'Duration' }, { value: 'Global MBA', label: 'Open to' }, { value: 'Included', label: 'Cost' }],
  scenes: [tripShot('dubai-palm-wing', 900, 1126, 'The Palm Jumeirah and the Dubai coast seen from an aeroplane window, under its wing', '50% 64%')],
};
// CONFIRM: photos as labelled by IAME (rafting and the tyre climb from Mysuru; the elephants and the campfire from Dandeli).
const TRIPS_DOMESTIC = [
  { slug: 'mysuru', name: 'Mysuru', sub: 'City of palaces · Karnataka', icon: 'landmark', href: '/student-life/international-trips/',
    summary: 'A trip out of the city for students of every course, with rafting on the river and a climb up the tyre wall.',
    features: ['River rafting', 'Tyre-wall climb'], stats: DOMESTIC_STATS,
    scenes: [
      tripShot('mysuru-rafting', 858, 571, 'IAME students in life jackets waving from a blue raft on the river', '50% 50%'),
      tripShot('mysuru-tyre-climb', 1028, 570, 'IAME students climbing and sitting on a wall of coloured tyres strung between trees'),
    ] },
  { slug: 'dandeli', name: 'Dandeli', sub: 'Western Ghats · Karnataka', icon: 'trees', href: '/student-life/international-trips/',
    summary: 'Into the forests of the Western Ghats for students of every course, with a visit to the elephants and a night round the campfire.',
    features: ['Elephant camp', 'Campfire night'], stats: DOMESTIC_STATS,
    scenes: [
      tripShot('dandeli-elephant', 858, 571, 'IAME students gathered round an elephant at a forest camp in the evening light', '50% 40%'),
      tripShot('dandeli-campfire', 858, 571, 'IAME students sitting on white benches round a campfire at night'),
    ] },
];
// The folder: its cover, then its four prints (the first four are used).
const DUBAI_FILE = {
  id: 'ffl-dubai', label: 'Photos from the Dubai study trip',
  title: 'Dubai', subtitle: 'Global MBA study trip', line: '2022 · 2023', footer: 'Photos inside', wordmark: 'IAME',
  openLabel: 'Open file', closeLabel: 'Close file',
  sheets: [
    { f: 'dubai-desert-safari', w: 1200, h: 676, pos: '55% 50%', code: '01', title: 'Desert safari', detail: 'Sunset on the dunes', alt: 'IAME Global MBA students on the desert dunes outside Dubai at sunset, one with an arm raised' },
    { f: 'dubai-atlantis', w: 640, h: 960, pos: '50% 62%', code: '02', title: 'Atlantis, The Palm', detail: 'Palm Jumeirah', alt: 'IAME Global MBA students on the beach in Dubai, with the Atlantis hotel across the water behind them' },
    { f: 'dubai-frame', w: 640, h: 832, pos: '50% 46%', code: '03', title: 'Dubai Frame', detail: 'Zabeel Park', alt: 'IAME Global MBA students in front of the golden Dubai Frame' },
    { f: 'dubai-burj-al-arab', w: 640, h: 832, pos: '50% 60%', code: '04', title: 'Burj Al Arab', detail: 'Jumeirah Beach', alt: 'IAME Global MBA students on Jumeirah Beach, with the Burj Al Arab behind them' },
  ],
};
// Blank pages that stay in the folder: centre offset, size (fractions of the folder) and angle.
const FFL_PAPER = [
  { dx: 0.05, dy: -0.04, w: 0.9, h: 0.955, r: -1.6 },
  { dx: 0.062, dy: 0.004, w: 0.94, h: 0.93, r: 1.1 },
  { dx: 0.055, dy: 0.036, w: 0.86, h: 0.96, r: -0.5 },
];

function tripFolder(d) {
  const u = d.id.replace(/[^a-zA-Z0-9]/g, '');
  const pct = (v) => `${(v * 100).toFixed(2)}%`;
  const papers = FFL_PAPER.map((k, i) => `<div class="ffl-paper${i === FFL_PAPER.length - 1 ? ' ffl-ruled' : ''}" aria-hidden="true" style="left:${pct(0.5 + k.dx - k.w / 2)};top:${pct(0.5 + k.dy - k.h / 2)};width:${pct(k.w)};height:${pct(k.h)};transform:rotate(${k.r}deg)"></div>`).join('');
  const sheets = d.sheets.slice(0, 4).map((sh) => `
      <div class="ffl-sheet" role="group" aria-label="${esc(sh.code)}: ${esc(sh.title)}">
        <div class="ffl-in">
          <div class="ffl-photo"><img src="${TRIP_IMG}${sh.f}.jpg" alt="${esc(sh.alt)}" width="${sh.w}" height="${sh.h}" loading="lazy" decoding="async" draggable="false"${sh.pos ? ` style="object-position:${sh.pos}"` : ''}></div>
          <div class="ffl-cap"><span class="ffl-name">${esc(sh.title)}</span><span class="ffl-code">${esc(sh.code)}</span><span class="ffl-det">${esc(sh.detail)}</span></div>
        </div>
      </div>`).join('');
  // Liquid chrome wordmark: a stroked word, warped by noise, blurred and thresholded into a gooey line, then lit.
  const mark = `<svg class="ffl-mark" viewBox="0 0 300 84" role="img" aria-label="${esc(d.wordmark)}">
            <defs>
              <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".42" stop-color="#a9c3ca"/><stop offset=".56" stop-color="#f4fdff"/><stop offset="1" stop-color="#7fa3ad"/></linearGradient>
              <filter id="${u}f" x="-8%" y="-30%" width="116%" height="160%" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.016 0.03" numOctaves="2" seed="4" result="n"/>
                <feDisplacementMap in="SourceGraphic" in2="n" scale="24" xChannelSelector="R" yChannelSelector="G" result="d"/>
                <feGaussianBlur in="d" stdDeviation="1.5" result="b"/>
                <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -6" result="goo"/>
                <feGaussianBlur in="goo" stdDeviation="1.6" result="h"/>
                <feSpecularLighting in="h" surfaceScale="4" specularConstant="1.25" specularExponent="18" lighting-color="#ffffff" result="s"><feDistantLight data-ffl-light azimuth="235" elevation="44"/></feSpecularLighting>
                <feComposite in="s" in2="goo" operator="in" result="sp"/>
                <feComposite in="goo" in2="sp" operator="arithmetic" k1="0" k2="0.78" k3="0.7" k4="0"/>
              </filter>
            </defs>
            <text x="150" y="60" text-anchor="middle" textLength="270" lengthAdjust="spacingAndGlyphs" font-family="'Arial Black','Helvetica Neue',Impact,system-ui,sans-serif" font-weight="900" font-style="italic" font-size="60" fill="none" stroke="url(#${u}c)" stroke-width="4.6" stroke-linejoin="round" filter="url(#${u}f)">${esc(d.wordmark)}</text>
          </svg>`;
  const paperclip = `<svg class="ffl-pclip" viewBox="0 0 24 94" aria-hidden="true">
            <defs><linearGradient data-ffl-grad id="${u}p" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(18 .5 .5)"><stop offset="0" stop-color="#8fa1a6"/><stop offset=".3" stop-color="#f6fbfc"/><stop offset=".5" stop-color="#7c8d92"/><stop offset=".72" stop-color="#eef6f7"/><stop offset="1" stop-color="#6d7d82"/></linearGradient></defs>
            <path d="M9 26V72a4.5 4.5 0 0 0 9 0V12a8 8 0 0 0-16 0V80a10 10 0 0 0 20 0V30" fill="none" stroke="url(#${u}p)" stroke-width="2.1" stroke-linecap="round"/>
          </svg>`;
  const binder = `<svg class="ffl-bclip" viewBox="0 0 120 64" aria-hidden="true">
        <defs>
          <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f8f9"/><stop offset=".5" stop-color="#8b9a9f"/><stop offset="1" stop-color="#dfe9eb"/></linearGradient>
          <linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c3134"/><stop offset=".35" stop-color="#0c0e0f"/><stop offset="1" stop-color="#1b1f21"/></linearGradient>
          <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".5"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
          <clipPath id="${u}k"><path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z"/></clipPath>
        </defs>
        <path d="M80 15C60 19 46 27 31 23.5a9 9 0 1 0 0 17C46 37 60 45 80 49" fill="none" stroke="url(#${u}w)" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z" fill="url(#${u}b)"/>
        <g clip-path="url(#${u}k)"><rect data-ffl-gloss x="86" y="5" width="9" height="54" fill="url(#${u}g)"/></g>
        <path d="M76 5v54" stroke="#3b4246" stroke-width="1.4"/>
      </svg>`;
  return `
<div class="ffl" id="${d.id}" data-ffl role="group" aria-label="${esc(d.label)}">
  <div class="ffl-glow" aria-hidden="true"></div>
  <div class="ffl-rig">
    <div class="ffl-shell">
      <div class="ffl-back" aria-hidden="true"></div>
      <div class="ffl-tab" aria-hidden="true"></div>
      ${papers}${sheets}
      <div class="ffl-cover" aria-hidden="true">
        <div class="ffl-sheen"></div>
        <div class="ffl-face">
          <div class="ffl-head"><p class="ffl-title">${esc(d.title)}</p><p>${esc(d.subtitle)}</p><p>${esc(d.line)}</p></div>
          <div class="ffl-foot"><p>${esc(d.footer)}</p>${mark}</div>
          ${paperclip}
        </div>
      </div>
      <div class="ffl-spine" aria-hidden="true"></div>
      ${binder}
    </div>
  </div>
  <button type="button" class="ffl-hint" aria-expanded="false" data-open-label="${esc(d.openLabel)}" data-close-label="${esc(d.closeLabel)}"><i aria-hidden="true"></i><span>${esc(d.openLabel)}</span></button>
</div>`;
}

function tripsBlock() {
  return `
<div class="trips" id="trips">
  <h3 class="sw__title" id="trips-title"><span class="sw__n" aria-hidden="true">05</span><span class="trips__t">Study trips <span class="trips__ic" aria-hidden="true">${icon('planeTakeoff')}</span> &amp; tours</span></h3>
  <div class="trips__group" aria-labelledby="trips-intl">
    <h4 class="trips__sub" id="trips-intl">International</h4>
    <div class="trips__row trips__row--intl">
      ${tripCard(TRIPS_INTL)}
      ${tripFolder(DUBAI_FILE)}
    </div>
  </div>
  <div class="trips__group" aria-labelledby="trips-dom">
    <h4 class="trips__sub" id="trips-dom">Domestic</h4>
    <div class="trips__row">
      ${TRIPS_DOMESTIC.map(tripCard).join('')}
    </div>
  </div>
</div>`;
}

// ─── 06, Paid internship opportunities ───────────────────────────────────────
// One wide rounded box: the office photo fills it, and its right half is frosted (blurred copies of the photo under a
// milky wash, as in the hero) with the copy and a row of company logos that keeps moving. The facts are the ones the
// programme and scholarship pages give (an 8-week MBA internship, 4–6 weeks in Year 3 of the BBA and B.Com, most of
// them paid, stipends up to ₹20K a month).
// CONFIRM: the logos are the recruiters from the placements page for now; IAME is putting together the list of
// internship companies to use here instead.
const INTERN_IMG = '/assets/img/student-life/internships/office-interns.jpg';

function internshipsBlock() {
  const logo = (dup) => ([n, f]) => `<li${dup ? ' aria-hidden="true"' : ''}><img src="/assets/img/logos/${f}" alt="${dup ? '' : esc(n)}" width="200" height="80" loading="lazy" decoding="async" draggable="false"></li>`;
  return `
<div class="intern" id="internships">
  <h3 class="sw__title" id="intern-title"><span class="sw__n" aria-hidden="true">06</span>Paid internship opportunities</h3>
  <div class="intern__box">
    <div class="intern__media">
      <img class="intern__img" src="${INTERN_IMG}" alt="Interns at their desks in a bright open-plan office, one standing to chat with the others" width="1600" height="900" loading="lazy" decoding="async">
      ${[1, 2, 3].map((k) => `<img class="intern__blur intern__blur--${k}" src="${INTERN_IMG}" alt="" aria-hidden="true" width="1600" height="900" loading="lazy" decoding="async">`).join('')}
    </div>
    <div class="intern__panel">
      <h4 class="intern__title">Earn while you <em>study</em></h4>
      <p class="intern__p">An internship is part of every programme: eight weeks in the MBA, four to six weeks in Year 3 of the BBA and B.Com. Most are paid, with stipends of up to ₹20,000 a month.</p>
      <p class="intern__label" id="intern-logos">Where IAME students work</p>
      <div class="intern__marquee">
        <ul class="intern__track" aria-labelledby="intern-logos">${recruiters.map(logo(false)).join('')}${recruiters.map(logo(true)).join('')}</ul>
      </div>
    </div>
  </div>
</div>`;
}

function studentLifePage() {
  const c = crumbs([['Home', '/'], LIFE]);
  const body = `
<section class="slh" aria-labelledby="slh-title">
  <div class="slh__media">
    <img class="slh__blur" src="/assets/img/student-life/hero-desert-sunset.jpg" alt="" aria-hidden="true" width="1600" height="900">
    <img class="slh__img" src="/assets/img/student-life/hero-desert-sunset.jpg" alt="IAME students together on the desert dunes at sunset" width="1600" height="900" fetchpriority="high">
  </div>
  <div class="slh__copy">
    <h1 class="slh__title" id="slh-title">Life at IAME, <span>lived fully.</span></h1>
    <p class="slh__sub">Students from 7 states come together at IAME to learn, travel, celebrate and grow side by side.</p>
  </div>
  <a class="slh__scroll" href="#on-campus">Scroll</a>
</section>

<section class="section oncampus" id="on-campus" aria-labelledby="oc-title">
  <div class="container">
    <h2 class="h2 oncampus__title" id="oc-title">On <em>campus</em></h2>
    <div class="sw" id="sports">
      <h3 class="sw__title" id="sw-title"><span class="sw__n" aria-hidden="true">01</span>Sports and wellness</h3>
      ${sportsDeck()}
    </div>
    <div class="fc" id="fests">
      <h3 class="sw__title" id="fc-title"><span class="sw__n" aria-hidden="true">02</span>Fests, clubs &amp; friends for life</h3>
      <div class="fc__split">
        ${festBoard()}
        ${festList()}
      </div>
      ${clubsBlock()}
    </div>
    ${bangaloreBlock()}
  </div>
</section>

<div class="ocfade" aria-hidden="true"></div>
<section class="section offcampus" id="off-campus" aria-labelledby="ofc-title">
  <div class="container">
    <h2 class="h2 offcampus__title" id="ofc-title">Off <em>campus</em></h2>
    ${visitsBlock()}
    ${tripsBlock()}
    ${internshipsBlock()}
  </div>
</section>`;
  return { path: '/student-life/', title: 'Student Life: Sports, Fests & Clubs', description: 'Student life at IAME Bengaluru: students from 7 states learn, travel, celebrate and grow side by side. A gym, pool, courts, yoga and meditation; Antaragni, Holi, Ganesha Chaturthi and more through the year; seven student clubs; a hostel, college transport and orientation for students new to Bangalore; industry visits to companies like Infosys, plus a tour of IIM Bangalore; and study trips to Dubai for the Global MBA, and to Mysuru and Dandeli for every course; and paid internships in every programme.', body, scripts: ['student-life.js', 'morph-card.js', 'folder-lookbook.js'], jsonld: [c.ld], ogImage: '/assets/img/student-life/hero-desert-sunset.jpg' };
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
