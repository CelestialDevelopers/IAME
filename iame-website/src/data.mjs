// ─────────────────────────────────────────────────────────────────────────────
// IAME website: single source of truth for every fact on the site.
//
// HOW TO READ THIS FILE
//   • Values marked  // VERIFIED  came from iame.edu.in (Dec 2026).
//   • Values marked  // CONFIRM   are realistic placeholders written for this
//     trial build. IAME must confirm or replace them before launch
//     (Brief §12 lists who supplies what).
//
// Change a value here and rebuild (`node build.mjs`); every page, widget,
// PDF and the client-side calculators pick it up.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'International Academy of Management & Entrepreneurship', // VERIFIED
  short: 'IAME', // VERIFIED
  city: 'Bengaluru',
  established: 2008, // VERIFIED (About page)
  url: 'https://iame.edu.in',
  trust: 'Nalanda Educational Trust', // VERIFIED (payee on application page)
  phone: '+91 96061 30777', // VERIFIED
  phoneHref: 'tel:+919606130777',
  whatsapp: '919606130777', // CONFIRM: WhatsApp target not published on current site
  email: 'admissions@iame.edu.in', // VERIFIED
  hours: 'Mon–Sat, 9:30 AM – 5:30 PM', // CONFIRM
  address: {
    // VERIFIED (Contact page). Brief §3.4: external listings say 152/2. IAME to confirm one number.
    line1: '151/2, Nisarga Campus',
    line2: 'Behind The Art of Living, Off Kanakapura Road',
    line3: 'Pipeline Road, Udayapura Post',
    city: 'Bengaluru',
    pin: '560082',
    state: 'Karnataka',
  },
  mapLink: 'https://maps.app.goo.gl/eZbkPuxM6rPNDffu6', // VERIFIED
  mapEmbed:
    'https://www.google.com/maps?q=IAME+International+Academy+of+Management+and+Entrepreneurship+Udayapura+Kanakapura+Road+Bengaluru&output=embed',
  geo: { lat: 12.8291, lng: 77.5088 }, // CONFIRM (approximate, near Art of Living, Udayapura)
  social: {
    instagram: 'https://www.instagram.com/iame_b_school/', // VERIFIED
    facebook: 'https://www.facebook.com/profile.php?id=61576420991797', // VERIFIED
    youtube: 'https://www.youtube.com/@iamebangalore322', // VERIFIED
  },
  approvals: [
    { short: 'Bangalore University', long: 'Affiliated to Bangalore University' }, // VERIFIED
    { short: 'AICTE', long: 'Approved by AICTE, Govt. of India' }, // VERIFIED
    { short: 'NAAC', long: 'NAAC Accredited' }, // VERIFIED (shown for Global MBA and BBA)
  ],
  intakeYear: '2027–28', // CONFIRM: today is Dec 2026, so the next intake is 2027–28
  applicationFee: 1000, // CONFIRM: old /admission page quoted ₹1,000
  sbiCollect: 'https://www.onlinesbi.sbi/sbicollect/icollecthome.htm?corpID=896723', // VERIFIED
  upi: '9845028048@sbi', // VERIFIED
  mandatoryDisclosurePdf: 'https://iame.edu.in/assets/images/IAME-Mandatory-Disclosure.pdf', // VERIFIED (link kept)
  disclosureUpdated: '2026-11-15', // CONFIRM: date the mandatory disclosure PDF was last revised
  studentStrength: '650+', // CONFIRM: current enrolled students across all programmes
  committeesPdf: 'https://iame.edu.in/assets/images/redressal-committies.pdf', // VERIFIED (link kept)
};

// ─── Home page quick stats (the four boxes under the hero banner) ───────────
// Figures as given in the Dec 2026 redesign brief. `count` animates up from 0; `text` is shown as is.
export const quickStats = [
  { icon: 'award', count: 19, label: 'Years of academic excellence' }, // CONFIRM: site.established is 2008, which is 18 years in 2026
  { icon: 'users', count: 6735, suffix: '+', label: 'Enrolled students' }, // CONFIRM: site.studentStrength says 650+
  { icon: 'shield', text: 'AICTE', label: 'Approved institution' }, // VERIFIED (see approvals)
  { icon: 'trendingUp', count: 92, suffix: '%', label: 'Placement rate' }, // CONFIRM: placementYears 2024–25 gives 48 of 55 = 87%
];

// ─── Home page "Built on recognised foundations" (between the quick stats and Our Programmes) ─
// `status` is the blue card on the left. Copy from IAME's "Academic Status" Word document (Dec 28, 2026), lightly edited.
// NAAC A+ is Bangalore University's grade, not IAME's: keep the word "University" with it.
// `bodies` are the three approval cards; logos live in /assets/img/accreditations/.
export const accreditations = {
  eyebrow: 'Approvals & affiliations',
  title: 'Built on', titleEm: 'recognised', titleEnd: 'foundations.',
  lead: 'IAME is approved by AICTE, recognised by the Government of Karnataka and affiliated to Bangalore University, so the degree you earn here counts for jobs, government exams and higher studies, in India and abroad.',
  status: {
    tag: 'Academic status',
    title: 'Affiliated Institution', titleEm: 'Bangalore University.',
    text: 'Structured across major faculties on semester and credit-based frameworks, including NEP/SEP-aligned models, with a mix of core theory, electives, skill and value-added courses, and internships.',
    points: [
      ['Curriculum', 'updated, industry-ready concepts covered in the curriculum'],
      ['Examination & evaluation', 'standard benchmark set by Bangalore University, with continuous internal assessment and semester-end exams'],
      ['Electives & certifications', 'a wide area of specialisations that increases scope and employability for all students'],
    ],
    stats: [['NAAC A+', 'University'], ['19 Years', 'of academic excellence'], ['Management & Commerce', 'Discipline']], // the third box spans the full row
  },
  bodies: [
    { name: 'AICTE', full: 'All India Council for Technical Education, Govt. of India', status: 'Approved', tone: 'ok', logo: 'aicte.webp', w: 360, h: 360 }, // VERIFIED (see site.approvals)
    { name: 'Govt. of Karnataka', full: 'State Government of Karnataka', status: 'Recognised', tone: 'ok', logo: 'karnataka-emblem.webp', w: 360, h: 323 }, // CONFIRM wording
    { name: 'Bangalore University', full: 'Awards every IAME degree', status: 'Affiliated', tone: 'blue', logo: 'bangalore-university.webp', w: 348, h: 360 }, // VERIFIED
  ],
};

// ─── Home page "Our Programmes" cards (Dec 2026 redesign) ────────────────────
// Facts from the 2027–28 brochure, "Choose your program" (p. 3). Only the home page section reads this;
// the programme pages still use `programmes` below. Stats with `restOnly` show on the dark face only.
// One photo per card. The B.Com photo is still an Unsplash placeholder.
const PG_LONG = 'Master’s in Business Administration + Postgraduate Programme in Management';
const pgStats = [
  { value: '2 yrs', label: 'Duration' },
  { value: '4', label: 'Semesters' },
  { value: '50%+', label: 'Eligibility' },
  { value: 'AICTE', label: 'Approved', restOnly: true },
];
const ugStats = [
  { value: '3 yrs', label: 'Duration' },
  { value: '6', label: 'Semesters' },
  { value: '60', label: 'Seats' },
  { value: '45%', label: 'Eligibility', restOnly: true },
];
const shot = (file, alt) => ({ src: `/assets/img/programmes/${file}.webp`, alt });
export const programmeShowcase = [
  {
    id: 'pg', label: 'Postgraduate',
    facts: ['AICTE approved', 'Bangalore University', 'Eligibility: 50%+ in degree and any one competitive entrance exam'],
    cards: [
      { slug: 'corporate-mba', name: 'Corporate MBA', sub: 'MBA + PGPM', icon: 'building2', href: '/programmes/corporate-mba/',
        summary: PG_LONG, features: ['Additional certifications', 'Foreign language', 'IIM immersion programme'], stats: pgStats,
        scenes: [shot('corporate-mba', 'A student presenting a marketing strategy and business plan on a whiteboard to classmates around a meeting table')] },
      { slug: 'global-mba', name: 'Global MBA', sub: 'MBA + PGPM', icon: 'globe', href: '/programmes/global-mba/',
        summary: PG_LONG, features: ['Additional certifications', 'Foreign language', 'Foreign study trip', 'IIM immersion programme'], stats: pgStats,
        scenes: [shot('global-mba', 'IAME Global MBA students on the beach in Dubai, with the Atlantis hotel behind them')] },
      { slug: 'professional-mba', name: 'Professional MBA', sub: 'MBA + PGPM', icon: 'briefcaseBiz', href: '/programmes/professional-mba/',
        summary: PG_LONG, features: ['IIM immersion programme'], stats: pgStats,
        scenes: [shot('professional-mba', 'Three students in business suits reading IAME brochures in a campus corridor')] },
    ],
    note: { icon: 'brain', tag: 'New', text: 'AI and Digital Transformation specialisation, available in the MBA programme',
      label: 'MBA specialisations', items: ['Marketing', 'HR', 'Finance', 'Business Analytics', 'AI and Digital Transformation', 'Innovation and Entrepreneurship', 'Logistics and Supply Chain', 'Healthcare Management'] },
  },
  {
    id: 'ug', label: 'Undergraduate',
    facts: ['Bangalore University', 'Eligibility: PUC or equivalent (45%)'],
    cards: [
      // CONFIRM: the brochure says 45% in PUC; programmes (bba, bcom) eligibility.min says 40%.
      { slug: 'bba', name: 'BBA', sub: 'Bachelor of Business Administration', icon: 'growth', href: '/programmes/bba/',
        summary: 'Eligibility: PUC or equivalent with 45%.', features: ['AICTE approved', 'Bangalore University'], stats: ugStats,
        scenes: [shot('bba', 'Students laughing together over laptops at a table')] },
      { slug: 'bcom', name: 'BCom', sub: 'Bachelor of Commerce', icon: 'calculator', href: '/programmes/bcom/',
        summary: 'Eligibility: PUC or equivalent with 45%.', features: ['Bangalore University'], stats: ugStats,
        scenes: [shot('bcom-1', 'A calculator on a desk covered in accounts and receipts')] },
    ],
    // The brochure prints one specialisation bar under both UG cards.
    note: { label: 'Specialisations', items: ['Marketing', 'Human Resources', 'Finance', 'Business Analytics'] },
  },
];

// ─── Home page "Our campus" (after Our Programmes) ────────────────────────────
// Left: a 3D ring of campus photos that turns on its own (/assets/js/campus-ring.js). Right: copy, four figures and
// eight facilities. The four figures are taken from quickStats, programmeShowcase and placementYears in home.mjs,
// so they always match the rest of the page. Photos live in /assets/img/campus-tour/ (600×800, 3:4).
export const campusTour = {
  eyebrow: 'Our campus',
  title: 'A campus built for ambition, where learning meets', titleEm: 'nature.',
  text: 'Tucked away in lush greenery, the IAME campus gives you room to learn, live and grow. Smart classrooms, a well-stocked library and a modern computer lab set the stage for great learning, while the gym, swimming pool, sports courts and yoga and meditation sessions help you recharge. With separate hostels for boys and girls and dedicated college transport, everything you need is right here, waiting for you.',
  // Two columns of four: the first four fill the left column, the last four the right.
  points: ['Smart learning spaces', 'Library & computer lab', 'Separate hostels', 'Campus in nature', 'Gym and swimming pool', 'Grounds and courts', 'Yoga and meditation', 'College transport'],
  link: { href: '/student-life/', label: 'Explore campus life' },
  slides: [
    { src: 'main-building.webp', title: 'Main building', alt: 'The IAME main building, with lawns in front and palm trees behind' },
    { src: 'classroom.webp', title: 'Classrooms', alt: 'A tiered classroom with a projector and warm ceiling lights' },
    { src: 'games-lounge.webp', title: 'Games lounge', alt: 'Students in formal wear playing foosball in the games lounge' },
    { src: 'garden-walk.webp', title: 'Gardens', alt: 'A paved path through lawns, flower beds and coconut palms on campus' },
    { src: 'campus-gate.webp', title: 'Campus life', alt: 'Students in formal wear walking in through the campus gate' },
  ],
};

// ─── Home page "Why IAME" (Dec 2026 redesign) ─────────────────────────────────
// From the 2027–28 brochure's "Why IAME" page: six reasons, three either side of an arched photo, then four figures.
export const whyIameSection = {
  title: 'Your career. Your city.', titleEm: 'Your campus.',
  lead: 'Nineteen years of preparing students for business careers in Bengaluru. Here is what that means for you, from your first semester to your first job.',
  photo: { src: 'students-laptop-lawn.jpg', w: 825, h: 1100, alt: 'Four IAME students in blazers on the campus lawn, gathered round a laptop under a tree' },
  stats: [
    { count: 19, unit: 'years', label: 'of academic excellence' }, // same figure as quickStats (hero)
    { count: 7, unit: 'States', label: 'students come from' }, // CONFIRM
    { prefix: '₹', count: 14, unit: 'LPA', label: 'highest package 2025' }, // matches placementYears[0].highest
    { prefix: '₹', count: 6.5, unit: 'LPA', label: 'average package 2025' }, // CONFIRM: placementYears 2024–25 average is 5.6
  ],
  steps: [
    { icon: 'chartBar', title: 'Job-ready from semester 1', text: 'Pre-placement training starts in your first semester, with aptitude tests, mock interviews and more.' },
    { icon: 'laptopUser', title: 'Paid internships', text: 'Earn while you learn: a stipend of up to ₹20K per month.' },
    // CONFIRM: the scholarships page and `scholarships` say merit awards go up to 50% of tuition.
    { icon: 'handCap', title: 'Scholarships and loans', text: 'Merit scholarships up to 100%, semester-wise payment and education loans.' },
    { icon: 'handshake', title: 'Corporate connect', text: 'Meet corporate leaders, intern with real companies and get job leads from our placement team, all before you graduate.' },
    { icon: 'lightbulb', title: 'Learn from industry', text: 'Industrial visits, live projects and sessions by industry experts.' },
    { icon: 'building', title: 'Stay on campus', text: 'Separate hostels for boys and girls, with dining and kitchen facilities.' },
  ],
};

// ─── The brochure (home "Admissions" section and /brochure/) ─────────────────
// The printed 2027–28 brochure (16 A4 pages, supplied as "IAME BROUCHURE.pdf"). The page-turning preview shows the
// cover and four pages, then a contents page for the rest and a back page that sends readers to the full PDF.
// Page images were rendered from that PDF at 1120 px wide; the home cover at 640 px.
export const brochure = {
  pdf: '/assets/docs/iame-brochure-2027-28-full.pdf',
  edition: '2027–28 Edition',
  title: 'The IAME Brochure',
  description: 'Programmes, fees, scholarships, campus life and placements: everything about studying at IAME, gathered into one book. Leaf through a preview here, or download all sixteen pages.',
  cover: { src: 'brochure/brochure-cover.webp', w: 640, h: 906, alt: 'Cover of the IAME 2027–28 brochure: Build your career. Build your life in Bangalore.' },
  page: { w: 1120, h: 1585 },
  pages: [
    { src: 'brochure/brochure-p01.webp', alt: 'Cover: Build your career. Build your life in Bangalore.' },
    { src: 'brochure/brochure-p02.webp', alt: 'Page 2, Why IAME: Your career. Your city. Your campus.' },
    { src: 'brochure/brochure-p03.webp', alt: 'Page 3, Programs: Choose your program.' },
    { src: 'brochure/brochure-p07.webp', alt: 'Page 7, Campus: A green campus made for learning.' },
    { src: 'brochure/brochure-p11.webp', alt: 'Page 11, Placements: Where our students go to work.' },
  ],
  totalPages: 16,
  rest: [['04', 'Comparison and inclusions'], ['05', 'Fees and support'], ['06', 'Life in Bangalore'], ['08', 'Sports and wellness'],
    ['09', 'Leaders and faculty'], ['10', 'Guest lectures'], ['12', 'Student stories'], ['13', 'Trips and tours'],
    ['14', 'Fests and clubs'], ['15', 'International study trip'], ['16', 'Six steps to your seat']],
};

// ─── Home page "Placements" (after Why IAME) ─────────────────────────────────
// Left: a photo with an overlapping text card (editorial layout). Right: the placement-partner grid from the old
// site's home page, same 20 logos in the same order (files in /assets/img/logos/). home.mjs builds the card's
// figures from placementYears[0], so they always match the rest of the site.
export const placementSpotlight = {
  eyebrow: 'Placements & careers',
  title: 'Where our graduates go to work',
  img: { src: 'boardroom.jpg', w: 825, h: 1100, alt: 'A boardroom table set for a meeting, with leather folders, glasses and water bottles, by a window overlooking the sea' },
  button: { href: '/placements/', label: 'See placements' },
  tab: { href: '/assets/docs/placement-report.pdf', label: 'Placement report' },
  partnersTitle: 'Our Placement Partners',
  // VERIFIED: the old home page's "Our Placement Partners" grid, in its order.
  partners: [
    ['Wipro', 'wipro.png'], ['American Express', 'americanexpress.png'], ['Capgemini', 'capgemini.png'],
    ['Deutsche Bank', 'deutsche-1.png'], ['Future Group', 'future_group.png'], ['Google', 'google-1.png'],
    ['HCL Technologies', 'hcl_technologies.png'], ['HDFC Bank', 'hdfc_bank-1.png'], ['Hindustan Unilever', 'hindustan_unilever.png'],
    ['HSBC', 'hsbc-3.png'], ['IBM', 'ibm.png'], ['ICICI Bank', 'icicibank.png'],
    ['ICICI Lombard', 'icici_lombard.png'], ['Infosys', 'infosys.png'], ['JP Morgan Chase', 'jp_morgan_chase_co.png'],
    ['Northern Trust', 'northern_trust.png'], ['Oracle', 'oracle.png'], ['Reliance Industries', 'reliance_industryltd.png'],
    ['Seventh Sense', 'seventh_sense.png'], ['Thomson Reuters', 'thomson_reuters.png'],
  ],
};

export const addressOneLine = `${site.address.line1}, ${site.address.line2}, ${site.address.line3}, ${site.address.city} – ${site.address.pin}, ${site.address.state}`;

// ─── Fees shared across programmes ───────────────────────────────────────────
export const addOns = {
  hostel: { label: 'Hostel (twin sharing, 4 meals a day)', perYear: 115000 }, // CONFIRM
  hostelTriple: { label: 'Hostel (triple sharing, 4 meals a day)', perYear: 95000 }, // CONFIRM
  transport: { label: 'College transport (all routes)', perYear: 32000 }, // CONFIRM
  caution: { label: 'Caution deposit (refundable, one-time)', amount: 10000 }, // CONFIRM
};

// ─── Placements (Brief §3.5 / §12.5) ────────────────────────────────────────
// Internal note in the brief: the website showed 56 LPA, the brochure says
// highest CTC 14 LPA. We use 14 LPA everywhere until IAME verifies.
export const placementYears = [
  // CONFIRM ALL: sample figures in a realistic range; replace with the placement report.
  { year: '2024–25', placed: 48, eligible: 55, highest: 14, minimum: 3.2, average: 5.6, median: 4.8, recruiters: 32,
    bands: [ ['Below 4 LPA', 12], ['4–6 LPA', 18], ['6–8 LPA', 10], ['8–10 LPA', 5], ['10 LPA +', 3] ] },
  { year: '2023–24', placed: 44, eligible: 52, highest: 12, minimum: 3.0, average: 5.1, median: 4.5, recruiters: 28,
    bands: [ ['Below 4 LPA', 14], ['4–6 LPA', 16], ['6–8 LPA', 8], ['8–10 LPA', 4], ['10 LPA +', 2] ] },
  { year: '2022–23', placed: 39, eligible: 47, highest: 10.5, minimum: 2.8, average: 4.7, median: 4.2, recruiters: 24,
    bands: [ ['Below 4 LPA', 13], ['4–6 LPA', 15], ['6–8 LPA', 7], ['8–10 LPA', 3], ['10 LPA +', 1] ] },
];

// How each headline figure is calculated (Navigation brief §7: every figure carries a note).
export const placementMethod = {
  highest: 'The single highest annual CTC offered to a student of the batch.',
  minimum: 'The lowest annual CTC accepted by a placed student of the batch.',
  average: 'Total annual CTC of all accepted offers ÷ number of students placed.',
  median: 'The middle value when all accepted offers are sorted from lowest to highest.',
  source: 'IAME Placement Cell. Annual CTC as stated in offer letters. Students who opted out (higher studies, family business) are excluded.',
};

// VERIFIED names, companies and roles from the current Placements section.
// Packages shown only where they agree with the brochure's 14 LPA ceiling.
export const placementStories = [
  { name: 'Madeeha Jahagirdar', company: 'Intertrust', role: 'Operations Analyst', pkg: '₹14 LPA', img: 'madeeha-jahagirdar.webp' },
  { name: 'Uganna Prasanna Kiran', company: 'Deloitte', role: 'Consultant', pkg: '₹14 LPA', img: 'uganna-prasanna.webp' },
  { name: 'Neehar Priyadashi', company: 'TeamLease', role: 'Senior Manager', pkg: '₹12 LPA', img: 'neehar-priyadashi.webp' },
  { name: 'Deepika Rani A', company: 'HSBC', role: 'Regional Manager', pkg: '₹10 LPA', img: 'deepika-rani.webp' },
  { name: 'Vishnu Mohan Das', company: 'Al Reem Hospico Co. LLC, Dubai', role: 'Facility Manager', pkg: 'International role', img: 'vishnu-mohan.webp' },
  { name: 'Pooja Singh', company: 'Broadcom', role: 'Analyst', pkg: 'Package being verified', img: 'pooja-singh.webp' },
];

// The Placements page's "Where our graduates are now" cards, as the user sent them (Dec 2026), with their photos
// (cut out, in img/placements/graduates/) and their companies' logos (img/placements/logos/). pkg is in LPA.
// CONFIRM: two packages here (₹15 LPA) are above the brochure's ₹14 LPA highest; Deepika's was ₹10 LPA above.
export const graduates = [
  { title: 'Mr.', name: 'Uganna Prasanna Kiran', pkg: 14, company: 'Deloitte', role: 'Consultant', img: 'uganna-prasanna-kiran', logo: 'deloitte' },
  { title: 'Mr.', name: 'Vishnu Mohan Das', pkg: 15, company: 'Al Reem Hospico Co. LLC, Dubai', role: 'Facility Manager', img: 'vishnu-mohan-das', logo: 'al-reem-hospico' },
  { title: 'Mr.', name: 'Manoj S', pkg: 15, company: 'Philips', role: 'Consultant', img: 'manoj-s', logo: 'philips' },
  { title: 'Ms.', name: 'Deepika Rani', pkg: 12, company: 'HSBC', role: 'Regional Manager', img: 'deepika-rani', logo: 'hsbc' },
  { title: 'Ms.', name: 'Madeeha Jahagirdar', pkg: 14, company: 'Intertrust', role: 'Operations Analyst', img: 'madeeha-jahagirdar', logo: 'intertrust' },
  { title: 'Ms.', name: 'Sneha R', pkg: 10.5, company: 'Bosch', role: 'Consultant', img: 'sneha-r', logo: 'bosch' },
];

// VERIFIED: logos on the current site (listed as placement partners).
export const recruiters = [
  ['Deloitte', 'deloitt-t.png', 'Consulting & services'], ['HSBC', 'hsbc-t.png', 'Banking & finance'], ['Infosys', 'infosys.png', 'Technology'],
  ['IBM', 'ibm.png', 'Technology'], ['Capgemini', 'capgemini.png', 'Technology'], ['HDFC Bank', 'hdfc_bank-1.png', 'Banking & finance'],
  ['ICICI Bank', 'icicibank.png', 'Banking & finance'], ['JP Morgan Chase', 'jp_morgan_chase_co.png', 'Banking & finance'],
  ['Deutsche Bank', 'deutsche-1.png', 'Banking & finance'], ['Oracle', 'oracle.png', 'Technology'], ['Google', 'google-1.png', 'Technology'],
  ['American Express', 'americanexpress.png', 'Banking & finance'], ['HCL Technologies', 'hcl_technologies.png', 'Technology'],
  ['Hindustan Unilever', 'hindustan_unilever.png', 'Consumer, retail & industry'], ['Reliance Industries', 'reliance_industryltd.png', 'Consumer, retail & industry'],
  ['Northern Trust', 'northern_trust.png', 'Banking & finance'], ['Thomson Reuters', 'thomson_reuters.png', 'Consulting & services'],
  ['ICICI Lombard', 'icici_lombard.png', 'Banking & finance'], ['Future Group', 'future_group.png', 'Consumer, retail & industry'],
  ['Broadcom', 'broadcom-t.png', 'Technology'], ['Intertrust', 'intertrust-t.png', 'Consulting & services'], ['TeamLease', 'teamlease-t.png', 'Consulting & services'],
];

export const internships = {
  // CONFIRM
  stipendMin: 8000, stipendMax: 20000, weeks: 8,
  partners: ['HDFC Bank', 'ICICI Lombard', 'TeamLease', 'Infosys BPM', 'Future Group', 'SBEE Cables (India) Ltd'],
};

// ─── Admission journey (Brief §8.1) ─────────────────────────────────────────
export const journey = {
  PG: [
    { t: 'Apply', d: 'Online in about 10 minutes, or on paper at the campus office.', when: 'From 1 Dec 2026', link: '/apply/' },
    { t: 'Eligibility test', d: 'IAME aptitude test, or a valid PGCET / KMAT / MAT / CMAT / CAT score.', when: 'Round dates below', link: '/apply/#tests' },
    { t: 'Group discussion', d: 'A 15-minute discussion on a current business topic.', when: 'Same day as test', link: '/apply/#tests' },
    { t: 'Personal interview', d: 'A friendly conversation with two faculty members.', when: 'Same day as GD', link: '/apply/#tests' },
    { t: 'Selection letter', d: 'Your offer, with scholarship (if any), by email and WhatsApp.', when: 'Within 7 working days', link: '/application-status/' },
    { t: 'Registration & fee', d: 'Submit documents and pay the first instalment to confirm your seat.', when: 'Within 15 days of offer', link: '/apply/#documents' },
  ],
  UG: [
    { t: 'Apply', d: 'Online in about 10 minutes, or on paper at the campus office.', when: 'From 1 Dec 2026', link: '/apply/' },
    { t: 'Aptitude test', d: 'A 45-minute test of English, reasoning and numbers.', when: 'Round dates below', link: '/apply/#tests' },
    { t: 'Counselling session', d: 'Meet a counsellor with a parent to choose the right programme.', when: 'Same day as test', link: '/apply/#tests' },
    { t: 'Personal interview', d: 'A short, informal chat with a faculty member.', when: 'Same day', link: '/apply/#tests' },
    { t: 'Offer letter', d: 'Your offer, with scholarship (if any), by email and WhatsApp.', when: 'Within 7 working days', link: '/application-status/' },
    { t: 'Registration & fee', d: 'Submit documents and pay the first instalment to confirm your seat.', when: 'Within 15 days of offer', link: '/apply/#documents' },
  ],
};

// CONFIRM ALL DATES: realistic 2027–28 admission calendar
export const keyDates = [
  { date: '2026-12-01', label: 'Applications open for 2027–28', type: 'Admissions' },
  { date: '2026-12-13', label: 'Admissions Open House on campus (10 AM – 1 PM)', type: 'Event' },
  { date: '2027-01-31', label: 'Round 1: last date to apply', type: 'Deadline' },
  { date: '2027-02-06', label: 'Round 1: aptitude test, GD and interviews', type: 'Test' },
  { date: '2027-02-07', label: 'Merit Scholarship Test 1: last date to register', type: 'Scholarship' },
  { date: '2027-02-14', label: 'Merit Scholarship Test 1', type: 'Scholarship' },
  { date: '2027-02-20', label: 'Round 1 offers and scholarship results', type: 'Result' },
  { date: '2027-03-31', label: 'Round 2: last date to apply', type: 'Deadline' },
  { date: '2027-04-10', label: 'Round 2: aptitude test, GD and interviews', type: 'Test' },
  { date: '2027-04-11', label: 'Merit Scholarship Test 2', type: 'Scholarship' },
  { date: '2027-04-20', label: 'Round 2 offers and scholarship results', type: 'Result' },
  { date: '2027-05-31', label: 'Round 3 (subject to seats): last date to apply', type: 'Deadline' },
  { date: '2027-06-13', label: 'Merit Scholarship Test 3', type: 'Scholarship' },
  { date: '2027-07-15', label: 'Registration closes', type: 'Deadline' },
  { date: '2027-08-02', label: 'Classes begin: BBA and B.Com', type: 'Academic' },
  { date: '2027-08-16', label: 'Classes begin: MBA programmes', type: 'Academic' },
];

// ─── Programmes (Brief §6) ──────────────────────────────────────────────────
const mbaEntrance = ['PGCET (Karnataka)', 'KMAT', 'MAT', 'CMAT', 'CAT', 'XAT', 'GMAT'];

const specs = {
  finance: {
    name: 'Finance', icon: 'wallet',
    studies: 'Corporate finance, investment analysis, banking, financial markets, derivatives and risk.',
    roles: ['Financial Analyst', 'Credit Analyst', 'Investment Banking Associate', 'Relationship Manager'],
    companies: ['Deloitte', 'HSBC', 'HDFC Bank', 'JP Morgan Chase', 'Northern Trust', 'Deutsche Bank'],
    suits: 'Students who enjoy numbers, markets and making decisions with data.',
  },
  marketing: {
    name: 'Marketing', icon: 'megaphone',
    studies: 'Consumer behaviour, brand management, digital marketing, sales and retail.',
    roles: ['Brand Executive', 'Digital Marketing Manager', 'Sales Manager', 'Market Research Analyst'],
    companies: ['Hindustan Unilever', 'Reliance Industries', 'Future Group', 'ICICI Lombard', 'American Express'],
    suits: 'Creative communicators who like people, ideas and persuasion.',
  },
  hr: {
    name: 'Human Resources', icon: 'users',
    studies: 'Talent acquisition, performance management, labour law, compensation and OD.',
    roles: ['HR Executive', 'Talent Acquisition Specialist', 'HR Business Partner', 'L&D Coordinator'],
    companies: ['TeamLease', 'Infosys', 'Capgemini', 'HCL Technologies', 'Wipro'],
    suits: 'Empathetic listeners who want to build great workplaces.',
  },
  analytics: {
    name: 'Business Analytics', icon: 'trendingUp',
    studies: 'Excel modelling, SQL, Power BI, statistics, forecasting and data storytelling.',
    roles: ['Business Analyst', 'Data Analyst', 'MIS Executive', 'Operations Analyst'],
    companies: ['Intertrust', 'Thomson Reuters', 'IBM', 'Oracle', 'Infosys'],
    suits: 'Curious problem-solvers who like turning data into decisions.',
  },
  operations: {
    name: 'Operations & Supply Chain', icon: 'layers',
    studies: 'Supply chain design, logistics, procurement, quality and lean operations.',
    roles: ['Operations Executive', 'Supply Chain Analyst', 'Procurement Specialist', 'Facility Manager'],
    companies: ['Reliance Industries', 'Future Group', 'Capgemini', 'Al Reem Hospico (Dubai)'],
    suits: 'Organised planners who like making systems run smoothly.',
  },
  ib: {
    name: 'International Business', icon: 'globe',
    studies: 'Global trade, export–import management, cross-cultural management and international finance.',
    roles: ['Export–Import Executive', 'Global Sourcing Analyst', 'International Sales Manager'],
    companies: ['Deutsche Bank', 'HSBC', 'Thomson Reuters', 'American Express'],
    suits: 'Students who want a career that crosses borders.',
  },
  aidt: {
    name: 'AI & Digital Transformation', icon: 'cpu', isNew: true,
    studies: 'AI for business, Python for managers, generative AI, automation, digital strategy and AI governance.',
    roles: ['AI Product Analyst', 'Digital Transformation Consultant', 'Business Technology Analyst', 'Automation Lead'],
    companies: ['Deloitte', 'IBM', 'Oracle', 'Google', 'Capgemini', 'Infosys'],
    suits: 'Future-focused managers who want to lead technology change, not just use it.',
  },  // CONFIRM: these three were written to match the others (Dec 2026); the companies are ones already on the site.
  innovation: {
    name: 'Innovation and Entrepreneurship', icon: 'lightbulb',
    studies: 'Design thinking, business model design, venture finance, product innovation and scaling a start-up.',
    roles: ['Start-up Founder', 'Business Development Manager', 'Product Executive', 'Innovation Consultant'],
    companies: ['Deloitte', 'Google', 'Infosys', 'Wipro', 'Reliance Industries'],
    suits: 'Self-starters who spot problems and want to build the answer, in their own venture or inside a company.',
  },
  logistics: {
    name: 'Logistics and Supply Chain', icon: 'truck',
    studies: 'Supply chain design, warehousing, transport, procurement, inventory planning and lean operations.',
    roles: ['Supply Chain Analyst', 'Logistics Executive', 'Procurement Specialist', 'Operations Manager'],
    companies: ['Reliance Industries', 'Hindustan Unilever', 'Future Group', 'Bosch', 'Capgemini'],
    suits: 'Organised planners who like making systems run smoothly.',
  },
  healthcare: {
    name: 'Healthcare Management', icon: 'heartPulse',
    studies: 'Hospital operations, health economics, healthcare quality, medical law and ethics, and health insurance.',
    roles: ['Hospital Administrator', 'Healthcare Operations Executive', 'Facility Manager', 'Healthcare Consultant'],
    companies: ['Philips', 'Al Reem Hospico (Dubai)', 'ICICI Lombard', 'Deloitte'],
    suits: 'Students who want a business career that improves how people are cared for.',
  },
};

const mbaFaq = (p) => [
  [`Is the ${p.name} degree recognised?`, `Yes. The degree is awarded by Bangalore University and the programme is approved by AICTE, Government of India. It is valid for jobs, government exams and higher studies in India and abroad.`],
  ['What is the minimum eligibility?', `A bachelor’s degree of at least three years from a recognised university with 50% aggregate (45% for SC/ST/Category-1 candidates of Karnataka), plus a valid entrance score.`],
  ['Which entrance exams are accepted?', `${mbaEntrance.join(', ')}. If you have not taken one yet, apply anyway: our counsellors will guide you to the next test date and you can take the IAME aptitude test for the selection process.`],
  ['What is the total fee, and can I pay in instalments?', `The annual fee is ₹${inr(sumFee(p.fees))}, and the full course costs ₹${inr(sumFee(p.fees) * p.years)}. You can pay per semester; see the fee breakdown above for every component.`],
  ['Are scholarships available?', 'Yes: Academic Excellence, Sports, Single Parent, and Ex-Army / Police family scholarships. Use the Scholarship Finder to see what you may qualify for.'],
  ['Is there a hostel for boys and girls?', 'Yes, there are separate hostel facilities for boys and girls with meals included. Hostel is optional and is billed separately.'],
  ['How do I get to campus?', 'The campus is off Kanakapura Road, behind The Art of Living. College buses cover major routes, and the nearest metro is Silk Institute on the Green Line.'],
  ['What placement support do I get?', 'From the first semester you get a pre-placement programme (communication, presentation, Excel, SAP), mock interviews, internships and campus drives run by our placement cell.'],
  ['Is an internship compulsory?', `Yes. An ${internships.weeks}-week summer internship after the second semester is part of the curriculum, followed by a final project.`],
  ['What happens if I withdraw after paying fees?', 'Refunds follow the UGC fee-refund guidelines, depending on when you withdraw. The full schedule is in our Refund & Withdrawal Policy.'],
];

const ugFaq = (p) => [
  [`Is the ${p.name} degree recognised?`, `Yes. The degree is awarded by Bangalore University${p.approvals.includes('AICTE') ? ' and the programme is approved by AICTE' : ''}.`],
  ['What is the minimum eligibility?', 'Pass in Class 12 / II PUC (any stream) from a recognised board with at least 40% aggregate (35% for SC/ST/Category-1 candidates of Karnataka).'],
  ['Is there an entrance exam?', 'You take a short IAME aptitude test and a counselling interaction. No national entrance exam is needed.'],
  ['What is the total fee, and can I pay in instalments?', `The annual fee is ₹${inr(sumFee(p.fees))}, and the full course costs ₹${inr(sumFee(p.fees) * p.years)}. You can pay per semester.`],
  ['Are scholarships available?', 'Yes: Academic Excellence (based on your Class 12 marks), Sports, Single Parent, and Ex-Army / Police family scholarships.'],
  ['Is there a hostel for boys and girls?', 'Yes, there are separate hostel facilities for boys and girls with meals included. Hostel is optional and is billed separately.'],
  ['I am from outside Karnataka. Can I apply?', 'Yes. Students from other boards need a Bangalore University eligibility certificate, and our admissions team helps you get it.'],
  ['What placement or career support is there?', 'Soft-skills training starts in Year 1, with internships in Year 3 and campus placement drives in the final year.'],
  ['Can I do an MBA after this?', `Yes. The ${p.name} is a strong foundation for an MBA, and IAME graduates get priority counselling for our MBA programmes.`],
  ['What happens if I withdraw after paying fees?', 'Refunds follow the UGC fee-refund guidelines, depending on when you withdraw. The full schedule is in our Refund & Withdrawal Policy.'],
];

export function sumFee(fees) { return fees.reduce((s, f) => s + f.amount, 0); }
export function inr(n) { return Math.round(n).toLocaleString('en-IN'); }

export const programmes = [
  {
    slug: 'corporate-mba', name: 'Corporate MBA', level: 'PG', img: 'students-group.webp',
    card: 'A two-year MBA built around how companies actually run.',
    tagline: 'A two-year MBA built around how companies actually run: live projects, SAP and industry mentors from semester one.',
    degree: 'Master of Business Administration (MBA)',
    affiliation: 'Bangalore University', approvals: ['AICTE', 'Ministry of Education, Govt. of India'], // VERIFIED
    years: 2, semesters: 4, duration: '2 years · 4 semesters',
    seats: 60, seatsFilled: 34, // CONFIRM
    nextIntake: 'August 2027',
    eligibility: { short: 'Bachelor’s degree, 50%', min: 50, minReserved: 45, entrance: mbaEntrance },
    // ₹3,47,500 a year, ₹6,95,000 in all: VERIFIED (2027–28 brochure p. 5, and the user, Dec 2026).
    // CONFIRM the split: only the total is known. The three smaller lines are the old placeholders; tuition is the rest.
    fees: [
      { label: 'Tuition', amount: 297500 },
      { label: 'University & exam fees', amount: 24000 },
      { label: 'Uniform & kit', amount: 8000 },
      { label: 'Library, labs & training', amount: 18000 },
    ],
    specialisations: ['marketing', 'hr', 'finance', 'analytics', 'aidt', 'innovation', 'logistics', 'healthcare'], // VERIFIED (brochure p. 3)
    specNames: { hr: 'HR', aidt: 'AI and Digital Transformation' },
    different: [
      ['briefcase', 'Industry practitioners as faculty', 'Sessions led by working managers, not just textbooks.'],
      ['target', 'Live projects every semester', 'Real briefs from partner companies, presented to their teams.'],
      ['sparkles', 'CREST pedagogy', 'Our five-part method for confident, job-ready managers.'],
      ['heart', 'Soft skills, EQ & SQ training', 'Communication, emotional and social intelligence, built in.'],
      ['cpu', 'SAP & Advanced Excel', 'Industry certifications included in the pre-placement programme.'],
    ],
    roles: ['Business Analyst', 'Financial Analyst', 'Marketing Manager', 'HR Business Partner', 'Operations Manager', 'Management Consultant'],
    // VERIFIED: names, subjects and credits as the user sent them (Dec 2026). Each subject is [name, credits]; the
    // credits of a semester must add up to its total and to its column in the credit table (`creditTable`; build checks both).
    journey: [
      { sem: 'Semester 1', name: 'Foundations of Business', credits: 26, subjects: [['Organisational Behaviour', 4], ['Economic Analysis for Business Decisions', 4], ['Financial Reporting and Analysis', 4], ['Quantitative Tools for Managerial Decisions', 4], ['Business Regulations', 4], ['Entrepreneurship and Design Thinking', 4], ['Corporate Communication', 2]] },
      { sem: 'Semester 2', name: 'Managing the Enterprise', credits: 26, subjects: [['Marketing Management', 4], ['Human Resource Management', 4], ['Corporate Finance', 4], ['Operations Management', 4], ['Business Analytics', 4], ['Business Research Methods', 4], ['AI for Managers', 2]] },
      { sem: 'Summer', name: 'Summer Internship', isBreak: true, time: ['8', 'weeks'], kind: 'Internship', subjects: ['8-week internship'] },
      // CONFIRM: the last two lines. The note for this semester was garbled ("Summer ph specialisation having 4 subjects"); they follow the credit table (specialisation 16, project work 3).
      { sem: 'Semester 3', name: 'Strategy and Specialisation', credits: 27, subjects: [['Strategic Management', 4], ['Open elective: Management Perspectives', 4], ['Four specialisation courses', 16, '4 credits each'], ['Summer project work', 3]] },
      { sem: 'Semester 4', name: 'Global Practice and Industry Immersion', credits: 26, subjects: [['International Business', 4], ['Four specialisation courses', 16, '4 credits each, in the same track or a second one'], ['In-Plant Training or Dissertation', 6, 'At least 45 days in a company']] },
    ],
  },
  {
    slug: 'global-mba', name: 'Global MBA', level: 'PG', img: 'dubai-trip.webp',
    card: 'An MBA with an international lens and an overseas immersion.',
    tagline: 'An MBA with an international lens: global business modules, a foreign language and an overseas study immersion.',
    degree: 'Master of Business Administration (MBA)',
    affiliation: 'Bangalore University', approvals: ['AICTE', 'Ministry of HRD, Govt. of India', 'NAAC'], // VERIFIED
    years: 2, semesters: 4, duration: '2 years · 4 semesters',
    seats: 60, seatsFilled: 41, // CONFIRM
    nextIntake: 'August 2027',
    eligibility: { short: 'Bachelor’s degree, 50%', min: 50, minReserved: 45, entrance: mbaEntrance },
    // ₹3,97,500 a year, ₹7,95,000 in all: VERIFIED (2027–28 brochure p. 5).
    // CONFIRM the split: only the total is known. The smaller lines are the old placeholders; tuition is the rest.
    fees: [
      { label: 'Tuition', amount: 307500 },
      { label: 'University & exam fees', amount: 24000 },
      { label: 'Uniform & kit', amount: 8000 },
      { label: 'Global immersion & certifications', amount: 40000 },
      { label: 'Library, labs & training', amount: 18000 },
    ],
    specialisations: ['marketing', 'hr', 'finance', 'analytics', 'aidt', 'innovation', 'logistics', 'healthcare'], // the same eight as the Corporate MBA
    specNames: { hr: 'HR', aidt: 'AI and Digital Transformation' },
    different: [
      ['plane', 'Overseas immersion', 'Company visits abroad. Our 2023 batch studied in Dubai.'],
      ['globe', 'Foreign language', 'Business-level basics in a second international language.'],
      ['briefcase', 'Industry practitioners as faculty', 'Sessions led by people who run global teams.'],
      ['sparkles', 'CREST pedagogy', 'Our five-part method for confident, job-ready managers.'],
      ['heart', 'Soft skills, EQ & SQ training', 'Cross-cultural communication, built in.'],
    ],
    roles: ['International Business Manager', 'Global Sourcing Analyst', 'Financial Analyst', 'Export–Import Manager', 'Consultant'],
    // VERIFIED: names, subjects and credits as the user sent them (Dec 2026). Same rules as the Corporate MBA's.
    journey: [
      { sem: 'Semester 1', name: 'Foundations of Global Business', credits: 26, subjects: [['Organisational Behaviour', 4], ['Economic Analysis for Business Decisions', 4], ['Financial Reporting and Analysis', 4], ['Quantitative Tools for Managerial Decisions', 4], ['Business Regulations', 4], ['Entrepreneurship and Design Thinking', 4], ['Corporate Communication', 2]] },
      { sem: 'Semester 2', name: 'Managing the Modern Enterprise', credits: 26, subjects: [['Marketing Management', 4], ['Human Resource Management', 4], ['Corporate Finance', 4], ['Operations Management', 4], ['Business Analytics', 4], ['Business Research Methods', 4], ['AI for Managers', 2]] },
      { sem: 'Summer', name: 'Summer Project', isBreak: true, time: ['30+', 'days'], kind: 'Project', subjects: ['Summer project of at least 30 days (its 3 credits count in Semester 3)'] },
      { sem: 'Semester 3', name: 'Strategy and Specialisation', credits: 27, subjects: [['Strategic Management', 4], ['Four specialisation courses', 16, '4 credits each, from one track'], ['Open elective: Management Perspectives', 4], ['Summer project', 3, 'At least 30 days, after Semester 2']] },
      // CONFIRM the name: none was sent for this semester, so it uses the Corporate MBA's.
      { sem: 'Semester 4', name: 'Global Practice and Industry Immersion', credits: 26, subjects: [['International Business', 4], ['Four specialisation courses', 16, '4 credits each, in the same track or a second one'], ['In-Plant Training or Dissertation', 6, 'At least 45 days in a company']] },
    ],
  },
  {
    slug: 'professional-mba', name: 'Professional MBA', level: 'PG', img: 'programmes/professional-mba.webp',
    card: 'A two-year MBA that turns business skills into career readiness.',
    tagline: 'A two-year MBA that sharpens managerial expertise, professional skills and career readiness, with special weight on business analytics and digital marketing.',
    degree: 'Master of Business Administration (MBA)',
    affiliation: 'Bangalore University', approvals: ['AICTE'], // VERIFIED (the user, Dec 2026)
    years: 2, semesters: 4, duration: '2 years · 4 semesters',
    seats: 60, seatsFilled: 0, // CONFIRM: seats were not supplied; 60 is copied from the other two MBAs
    nextIntake: 'August 2027',
    eligibility: { short: 'Bachelor’s degree, 50%', min: 50, minReserved: 45, entrance: mbaEntrance },
    // ₹1,50,000 a year, ₹3,00,000 in all: VERIFIED (2027–28 brochure p. 5).
    // CONFIRM the split: only the total is known. The smaller lines are the Corporate MBA's; tuition is the rest.
    fees: [
      { label: 'Tuition', amount: 100000 },
      { label: 'University & exam fees', amount: 24000 },
      { label: 'Uniform & kit', amount: 8000 },
      { label: 'Library, labs & training', amount: 18000 },
    ],
    specialisations: ['marketing', 'hr', 'finance', 'analytics', 'aidt', 'innovation', 'logistics', 'healthcare'], // the same eight as the Corporate MBA
    specNames: { hr: 'HR', aidt: 'AI and Digital Transformation' },
    roles: ['Business Analyst', 'Finance Executive', 'HR Manager', 'Digital Marketing Manager', 'Operations Executive'],
    // VERIFIED: names, subjects and credits as the user sent them (Dec 2026). Same rules as the Corporate MBA's.
    journey: [
      { sem: 'Semester 1', name: 'Professional Foundations', credits: 26, subjects: [['Organisational Behaviour', 4], ['Economic Analysis for Business Decisions', 4], ['Financial Reporting and Analysis', 4], ['Quantitative Tools for Managerial Decisions', 4], ['Business Regulations', 4], ['Entrepreneurship and Design Thinking', 4], ['Corporate Communication', 2]] },
      { sem: 'Semester 2', name: 'Core Management Practice', credits: 26, subjects: [['Marketing Management', 4], ['Human Resource Management', 4], ['Corporate Finance', 4], ['Operations Management', 4], ['Business Analytics', 4], ['Business Research Methods', 4], ['AI for Managers', 2]] },
      { sem: 'Summer', name: 'Summer Project', isBreak: true, time: ['30+', 'days'], kind: 'Project', subjects: ['Summer project of at least 30 days (its 3 credits count in Semester 3)'] },
      { sem: 'Semester 3', name: 'Strategy and Domain Expertise', credits: 27, subjects: [['Strategic Management', 4], ['Four specialisation courses', 16, '4 credits each, from one of the electives'], ['Open elective: Management Perspectives', 4], ['Summer project', 3, 'At least 30 days, after Semester 2']] },
      { sem: 'Semester 4', name: 'Advanced Expertise and Professional Immersion', credits: 26, subjects: [['International Business', 4], ['Four specialisation courses', 16, '4 credits each, in the same track or a second one'], ['In-Plant Training or Dissertation', 6, 'At least 45 days in a company']] },
    ],
  },
  {
    slug: 'mba-ai-digital-transformation', name: 'MBA in AI & Digital Transformation', short: 'MBA (AI & DT)', level: 'PG', isNew: true, img: 'computer-lab.webp',
    card: 'Our newest MBA specialisation, for leading AI-driven change.',
    tagline: 'Our newest MBA specialisation. Learn to lead AI-driven change: strategy, data, automation and responsible AI.',
    degree: 'MBA with specialisation in AI & Digital Transformation',
    affiliation: 'Bangalore University', approvals: ['AICTE'], // CONFIRM approvals for the new specialisation
    years: 2, semesters: 4, duration: '2 years · 4 semesters',
    seats: 30, seatsFilled: 12, // CONFIRM
    nextIntake: 'August 2027',
    eligibility: { short: 'Bachelor’s degree, 50%', min: 50, minReserved: 45, entrance: mbaEntrance },
    fees: [ // CONFIRM
      { label: 'Tuition', amount: 210000 },
      { label: 'University & exam fees', amount: 24000 },
      { label: 'Uniform & kit', amount: 8000 },
      { label: 'AI lab & cloud credits', amount: 25000 },
      { label: 'Library, labs & training', amount: 18000 },
    ],
    specialisations: ['aidt', 'analytics', 'finance', 'marketing'],
    different: [
      ['cpu', 'Hands-on AI lab', 'Build real automations and AI tools, no coding background needed.'],
      ['target', 'Industry capstone', 'A semester-long transformation project with a partner company.'],
      ['shield', 'Responsible AI', 'Ethics, governance and India’s data-protection rules.'],
      ['sparkles', 'CREST pedagogy', 'Our five-part method for confident, job-ready managers.'],
      ['briefcase', 'Practitioner faculty', 'Taught alongside consultants who deliver AI programmes.'],
    ],
    roles: ['AI Product Analyst', 'Digital Transformation Consultant', 'Business Technology Analyst', 'Data-driven Marketing Manager', 'Automation Lead'],
    journey: [
      { sem: 'Semester 1', subjects: ['Management & Organisational Behaviour', 'Managerial Economics', 'Accounting for Managers', 'Statistics for Decision-making', 'Marketing Management', 'Introduction to AI for Business'], project: 'AI use-case audit of a local business', skill: 'Excel · No-code automation' },
      { sem: 'Semester 2', subjects: ['Financial Management', 'Human Resource Management', 'Operations & Supply Chain', 'Python for Managers', 'Data Visualisation & Storytelling', 'Digital Business Models'], project: 'Dashboard project', skill: 'Power BI · Prompting & GenAI tools' },
      { sem: 'Summer', subjects: ['8-week internship in a digital or analytics role'], project: 'Internship report & viva', skill: 'Workplace readiness', isBreak: true },
      { sem: 'Semester 3', subjects: ['Digital Transformation Strategy', 'Machine Learning for Managers', 'Generative AI in Business', 'AI Ethics, Governance & Data Privacy', 'Strategic Management'], project: 'Industry capstone begins', skill: 'Cloud fundamentals · Mock interviews' },
      { sem: 'Semester 4', subjects: ['Change Management', 'AI Product Management', 'Elective (Finance / Marketing analytics)', 'Entrepreneurship & Innovation'], project: 'Capstone presentation to industry panel', skill: 'Placement bootcamp' },
    ],
  },
  {
    slug: 'bba', name: 'BBA', level: 'UG', img: 'students-lawn.jpg',
    card: 'A three-year degree that builds business basics and confidence.',
    tagline: 'A three-year management degree that builds business fundamentals, confidence and a real head start on your career.',
    degree: 'Bachelor of Business Administration (BBA)',
    affiliation: 'Bangalore University', approvals: ['AICTE', 'Ministry of HRD, Govt. of India', 'NAAC'], // VERIFIED
    years: 3, semesters: 6, duration: '3 years · 6 semesters',
    seats: 60, seatsFilled: 29, // CONFIRM
    nextIntake: 'August 2027',
    eligibility: { short: 'Class 12 / PUC, any stream', min: 40, minReserved: 35 },
    fees: [ // CONFIRM
      { label: 'Tuition', amount: 110000 },
      { label: 'University & exam fees', amount: 15000 },
      { label: 'Uniform & kit', amount: 6000 },
      { label: 'Library, labs & training', amount: 12000 },
    ],
    specialisations: [],
    ugElectives: ['Finance', 'Marketing', 'Human Resources', 'Business Analytics'],
    different: [
      ['heart', 'Soft skills from Year 1', 'Communication, presentation and personality development.'],
      ['target', 'Industrial visits', 'Regular visits to factories, banks and start-ups.'],
      ['sparkles', 'CREST pedagogy', 'Our five-part method for confident, job-ready graduates.'],
      ['users', 'Mentor for every student', 'A faculty mentor who tracks your progress.'],
      ['award', 'Fests & leadership roles', 'Run UDDAN, Antaragni and Sadhana yourself.'],
    ],
    roles: ['Management Trainee', 'Sales & Marketing Executive', 'HR Executive', 'Business Development Associate', 'Operations Executive'],
    journey: [
      { sem: 'Semester 1', subjects: ['Management Principles & Practice', 'Financial Accounting', 'Business Organisation & Environment', 'English', 'Second Language (Kannada / Hindi / other)'], project: 'Know-your-city business survey', skill: 'Digital fluency · Communication lab' },
      { sem: 'Semester 2', subjects: ['Organisational Behaviour', 'Cost Accounting', 'Business Statistics', 'Marketing Management', 'English', 'Environmental Studies'], project: 'Industrial visit', skill: 'Presentation skills' },
      { sem: 'Semester 3', subjects: ['Human Resource Management', 'Business Law', 'Corporate Accounting', 'Business Research Methods', 'Indian Constitution'], project: 'Mini research project', skill: 'Excel essentials' },
      { sem: 'Semester 4', subjects: ['Financial Management', 'Production & Operations Management', 'Entrepreneurship Development', 'Business Analytics', 'Elective'], project: 'Start-up idea pitch', skill: 'Personality development' },
      { sem: 'Semester 5', subjects: ['Income Tax', 'Elective I', 'Elective II', 'International Business'], project: 'Internship (4–6 weeks)', skill: 'Digital marketing certification' },
      { sem: 'Semester 6', subjects: ['Strategic Management', 'Elective III', 'Elective IV', 'Business Ethics & Governance'], project: 'Final project report', skill: 'Placement readiness' },
    ],
  },
  {
    slug: 'bcom', name: 'B.Com', level: 'UG', img: 'classroom.jpg',
    card: 'A full-time commerce degree for careers in finance and accounting.',
    tagline: 'A three-year, full-time commerce degree for careers in accounting, finance, banking and tax.',
    degree: 'Bachelor of Commerce (B.Com)', // VERIFIED: "3 years Full-time UG program in Commerce"
    affiliation: 'Bangalore University', approvals: [],
    years: 3, semesters: 6, duration: '3 years · 6 semesters',
    seats: 60, seatsFilled: 31, // CONFIRM
    nextIntake: 'August 2027',
    eligibility: { short: 'Class 12 / PUC, any stream', min: 40, minReserved: 35 },
    fees: [ // CONFIRM
      { label: 'Tuition', amount: 80000 },
      { label: 'University & exam fees', amount: 15000 },
      { label: 'Uniform & kit', amount: 6000 },
      { label: 'Library, labs & training', amount: 9000 },
    ],
    specialisations: [],
    ugElectives: ['Accounting & Taxation', 'Banking & Finance', 'Business Analytics'],
    different: [
      ['wallet', 'Tally & GST practice', 'Hands-on accounting software and GST filing labs.'],
      ['target', 'Bank & audit-firm visits', 'See how accounting and banking work up close.'],
      ['sparkles', 'CREST pedagogy', 'Our five-part method for confident, job-ready graduates.'],
      ['users', 'Mentor for every student', 'A faculty mentor who tracks your progress.'],
      ['graduationCap', 'Path to CA / CMA / MBA', 'Counselling for professional courses after graduation.'],
    ],
    roles: ['Accounts Executive', 'Banking Associate', 'Tax Assistant', 'Audit Associate', 'Financial Operations Analyst'],
    journey: [
      { sem: 'Semester 1', subjects: ['Financial Accounting', 'Management Principles & Applications', 'Principles of Marketing', 'English', 'Second Language'], project: 'Bank visit', skill: 'Digital fluency' },
      { sem: 'Semester 2', subjects: ['Advanced Financial Accounting', 'Corporate Administration', 'Banking Law & Practice', 'English', 'Environmental Studies'], project: 'Mini project', skill: 'Tally fundamentals' },
      { sem: 'Semester 3', subjects: ['Corporate Accounting', 'Business Statistics', 'Cost Accounting', 'Indian Constitution'], project: 'Industry study', skill: 'Excel essentials' },
      { sem: 'Semester 4', subjects: ['Advanced Corporate Accounting', 'Income Tax Law & Practice I', 'Financial Markets & Services', 'Elective'], project: 'Audit-firm visit', skill: 'GST practice lab' },
      { sem: 'Semester 5', subjects: ['Income Tax Law & Practice II', 'Management Accounting', 'Goods & Services Tax', 'Elective I'], project: 'Internship (4–6 weeks)', skill: 'Communication & interview skills' },
      { sem: 'Semester 6', subjects: ['Auditing & Assurance', 'Business Analytics Basics', 'Elective II', 'Elective III'], project: 'Final project report', skill: 'Placement readiness' },
    ],
  },
];

programmes.forEach((p) => {
  p.short = p.short || p.name;
  p.feePerYear = sumFee(p.fees);
  p.feeTotal = p.feePerYear * p.years;
  p.faq = p.level === 'PG' ? mbaFaq(p) : ugFaq(p);
  p.specDetails = p.specialisations.map((k) => ({ key: k, ...specs[k], ...(p.specNames?.[k] && { name: p.specNames[k] }) }));
});

export const specialisations = specs;

// ─── Scholarships (Brief §7). Names VERIFIED; benefits and criteria CONFIRM ──
export const scholarships = [
  {
    id: 'merit', name: 'Academic Excellence Scholarship', short: 'Academic Excellence', icon: 'award',
    benefit: 'Up to 50% of tuition', headline: 'Up to 50%',
    who: 'All new students with strong marks in the qualifying exam (Class 12 for UG, degree for PG).',
    criteria: '70% and above in the qualifying exam',
    tiers: [ ['90% and above', '50% tuition waiver', 50, 90], ['80% – 89.99%', '25% tuition waiver', 25, 80], ['70% – 79.99%', '10% tuition waiver', 10, 70] ],
    docs: ['Qualifying exam marksheet', 'Merit Scholarship Test score (if taken)'],
    renewal: 'Renewed each year if you keep 70%+ in semester exams, have no backlogs and have 75% attendance.',
    seats: 'Up to 20 awards each year',
  },
  {
    id: 'sports', name: 'Sports Scholarship', short: 'Sports', icon: 'trophy',
    benefit: '10% – 40% of tuition', headline: 'Up to 40%',
    who: 'Students who have represented their district, state or country in a recognised sport.',
    criteria: 'Certificate of participation at district level or above in the last 3 years',
    tiers: [ ['National / International', '40% tuition waiver', 40], ['State', '25% tuition waiver', 25], ['District / University', '10% tuition waiver', 10] ],
    docs: ['Sports certificates (last 3 years)', 'Letter from coach or association (optional)'],
    renewal: 'Renewed if you represent IAME or Bangalore University in your sport and meet academic progression rules.',
    seats: 'Up to 10 awards each year',
  },
  {
    id: 'single-parent', name: 'Single Parent Scholarship', short: 'Single Parent', icon: 'heart',
    benefit: '20% of tuition', headline: '20%',
    who: 'Students raised by a single parent or guardian.',
    criteria: 'Proof of single-parent status',
    tiers: [ ['Single parent or guardian', '20% tuition waiver', 20] ],
    docs: ['Death certificate / divorce decree / legal custody document', 'Parent’s income proof'],
    renewal: 'Renewed each year if you clear all semester exams with 75% attendance.',
    seats: 'Up to 10 awards each year',
  },
  {
    id: 'defence', name: 'Ex-Army / Police Family Scholarship', short: 'Ex-Army / Police', icon: 'shield',
    benefit: '25% of tuition', headline: '25%',
    who: 'Children of serving or retired armed-forces or police personnel.',
    criteria: 'Service certificate or ex-servicemen ID of parent',
    tiers: [ ['Armed forces / police family', '25% tuition waiver', 25] ],
    docs: ['Service certificate / ex-servicemen ID card / PPO', 'Dependent ID proof'],
    renewal: 'Renewed each year if you clear all semester exams with 75% attendance.',
    seats: 'Up to 10 awards each year',
  },
];

export const scholarshipRules = [
  'Scholarships apply to tuition only, not to university fees, hostel or transport.',
  'You can hold one IAME scholarship at a time. If you qualify for more than one, you get the highest.',
  'IAME scholarships can be combined with government scholarships (SSP Karnataka, NSP).',
  'Final awards are decided by the IAME Scholarship Committee after verifying documents. The finder on this page gives an estimate, not a promise.',
  'Scholarships may be withdrawn for disciplinary action, false documents, or failure to meet the renewal conditions.',
];

export const loanBanks = [
  // CONFIRM: banks students commonly use; IAME to confirm formal partners and add logos
  { name: 'State Bank of India', product: 'SBI Student Loan / Scholar Loan' },
  { name: 'Canara Bank', product: 'Vidya Turant / IBA Model Education Loan' },
  { name: 'Bank of Baroda', product: 'Baroda Vidya / Gyan' },
  { name: 'HDFC Credila', product: 'Education loan (NBFC)' },
];

// ─── Why IAME (current site’s six points, rewritten per §4.1) ───────────────
export const whyIame = [
  ['graduationCap', 'Academic excellence', 'A Bangalore University degree with industry-led teaching.', 'Every programme is affiliated to Bangalore University and approved by AICTE. Classes mix the university syllabus with case studies, live projects and certification modules, so you graduate with a degree and job-ready skills.'],
  ['briefcase', 'Industry exposure', 'Industrial visits, guest lectures and live projects.', 'Recent sessions include industrial visits to SBEE Cables and Viswas Textiles, plus guest lectures on FinTech careers, derivatives, research methods and sustainable e-commerce, all through our AICTE Institution’s Innovation Council (IIC).'],
  ['globe', 'Global perspectives', 'International immersions and cross-cultural learning.', 'Global MBA students travel abroad for an immersion. Our 2023 batch studied business in Dubai. Foreign-language and cross-cultural modules prepare you to work with international teams.'],
  ['trendingUp', 'Career development', 'Pre-placement training from your very first semester.', 'Communication, presentation, computational skills, group behaviour and applied management, plus SAP, Advanced Excel, digital marketing and mock interviews, all before placement season begins.'],
  ['building', 'Modern, green campus', 'Wi-Fi campus with library, pool and gym.', 'An eco-friendly, Wi-Fi enabled campus off Kanakapura Road with a library, smart classrooms, a computer lab, a swimming pool, a gym and separate hostels for boys and girls.'],
  ['music', 'Vibrant student life', 'Fests, clubs, sports days and trips all year.', 'Run or take part in UDDAN, Antaragni (cultural day), Sadhana (sports day) and Kalanjali, plus trips such as Dandeli and Bangalore Darshan, celebrations and awareness drives.'],
];

// About Us, first section: IAME's story, set large and centred under the hero photo. Text as given in the Dec 2026
// redesign brief.
// CONFIRM: "19 years" matches the home page figure; site.established (2008) makes it 18 in 2026.
export const aboutIntro = 'For 19 years, the International Academy of Management & Entrepreneurship (IAME) has believed that great business leaders are made, not born, and it was founded to give ambitious young minds a place to become exactly that. Our vision is to shape leaders who build careers with purpose and lives with meaning, set on a green campus in Bengaluru where nature, focus and ambition grow side by side. Our mission is to make every student ready for the real world from day one, through hands-on learning, close mentorship and a real link between the classroom and industry. Integrity, curiosity, entrepreneurial spirit and giving back to the community are the values behind everything IAME does, from its clubs and celebrations to its service work. Students from across 7 states have found a second home here, and the work they go on to do at companies like Google, Deutsche Bank & JP Morgan Chase, shows that IAME doesn’t just teach business, it builds the people who lead it.';

// About Us hero: the Antaragni 2025 crew on the campus lawn, as supplied by IAME (Dec 2026). The supplied file is only
// 1535px wide, so it looks a little soft on large and high-density screens; swap in a bigger original if one turns up.
export const aboutHero = { src: 'antaragni-crew.jpg', w: 1535, h: 1024, alt: 'The Antaragni 2025 crew: about twenty IAME students in matching white crew T-shirts, cheering and waving on the campus lawn' };

// About Us "Our story / Vision / Mission": the photo behind the three cards, IAME students and faculty on an industry
// visit to SJS Enterprises (the same visit as the Student Life photo, from a larger 1600px file supplied in Dec 2026).
// It is a backdrop, like the home page's "Student voices" photo, so it has no alt text.
export const aboutVisit = { src: 'sjs-enterprises-visit.jpg', w: 1600, h: 900 };

// About Us "Awards": IAME's one award so far, from the citation card and ceremony photo supplied by IAME (Dec 2026).
// The card spells "felloship"; corrected here. The photo is the supplied 1600px file, saved at 1400px.
export const award = {
  name: 'Business School of the Year', year: 2024,
  category: 'Industry-Driven Education',
  by: 'Academic Insights', event: 'Education Excellence Awards & Summit 2024',
  citation: 'In recognition of the commendable contributions the institute has made towards the society and the educational fellowship.',
  url: 'https://www.theacademicinsights.com', site: 'www.theacademicinsights.com',
  img: { src: 'award-business-school-2024.jpg', w: 1400, h: 932, alt: 'Two IAME representatives on stage receiving the Business School of the Year 2024 trophy and framed certificate at the Academic Insights Education Excellence Awards' },
};

// About Us "Campus": a photo gallery, four photos in a two-by-two grid and the one picked shown large beside them.
// The four photos were chosen by IAME (Dec 2026). Each is cropped to 6:7 and saved twice in
// /assets/img/campus-nature/: <src>.jpg (900×1050, the large view) and <src>-sm.jpg (660×770, the grid).
export const aboutCampus = {
  eyebrow: 'Campus',
  title: 'A campus rooted in', titleEm: 'nature.',
  photos: [
    { src: 'courtyard-steps', title: 'The courtyard', alt: 'Wide steps rising past red planter walls to a covered seating area under a large shade tree' },
    { src: 'lawn-study', title: 'Study on the lawn', alt: 'Four students in navy suits gathered round a laptop on the lawn, under a palm tree' },
    { src: 'garden-reading', title: 'A quiet corner', alt: 'A student in a white shirt reading a brochure, sitting on a low garden wall among broad-leaved plants' },
    { src: 'garden-walk', title: 'Garden walk', alt: 'A paved path curving past lawns, flower beds and coconut palms towards the main building' },
  ],
};

// CONFIRM: "CREST" is named in the brief but not defined on the current site.
export const crest = [
  ['C', 'Communication', 'Speak, write and present with confidence: daily practice, not a one-off workshop.'],
  ['R', 'Real-world learning', 'Live projects, industrial visits and practitioner sessions in every semester.'],
  ['E', 'Emotional & social intelligence', 'EQ and SQ training to lead teams, handle pressure and work across cultures.'],
  ['S', 'Skills for industry', 'SAP, Advanced Excel, digital marketing and analytics certifications.'],
  ['T', 'Thinking like an entrepreneur', 'Critical, creative, ownership-driven thinking, true to the “E” in IAME.'],
];

// ─── People. Names and designations VERIFIED ────────────────────────────────
export const leadership = [
  { name: 'Sri H B Shivakumar', role: 'Chairman', img: 'h-b-shivakumar.webp', bio: 'Guides IAME’s vision and its parent body, the Nalanda Educational Trust.' },
  { name: 'Mr. Mahantesh B. Nelavigi', role: 'Managing Director', img: 'mahantesh-b-nelavigi.webp', imgPos: '50% 22%', bio: 'Leads the institution’s growth and its eco-friendly, Wi-Fi enabled modern campus.' },
  { name: 'Dr. Sunil B. Rao', role: 'Director – Academics', img: 'sunil-b-rao.webp', bio: 'Over two decades in management education, six-plus books and 20+ research articles. Former Director of Amity Global Business School, Bangalore. Recipient of “Best Educationist” and “Best Leadership” awards.' },
  { name: 'Dr. Sandesh Kumar GK', role: 'Vice Principal', img: 'sandesh-kumar-gk.webp', bio: 'Oversees academic delivery, student progress and day-to-day campus administration.' },
];

// About Us "The people behind IAME" (Dec 27): each leader's large photo, used for the full-height portraits there and on
// their own pages (/about/leadership/<slug>/). The chairman's and the managing director's are larger copies of the same
// portraits as above (1593×1600 and 1024×1536); the other two exist only at 300×350 so far, so they soften when shown
// this large. pos is the crop's focus (object-position), set on the face.
export const leaderPhotos = {
  'Sri H B Shivakumar': { src: 'leadership/h-b-shivakumar.jpg', w: 1593, h: 1600, pos: '50% 26%' },
  'Mr. Mahantesh B. Nelavigi': { src: 'leadership/mahantesh-b-nelavigi.jpg', w: 1024, h: 1536, pos: '51% 22%' },
  'Dr. Sunil B. Rao': { src: 'people/sunil-b-rao.webp', w: 300, h: 350, pos: '41% 8%' },
  'Dr. Sandesh Kumar GK': { src: 'people/sandesh-kumar-gk.webp', w: 300, h: 350, pos: '47% 18%' },
};

export const governingCouncil = [
  ['Dr. K Aparna Rao', 'Director'],
  ['Dr. M. K. Kokila', 'Professor, Dept. of Physics, Bangalore University (University Nominee)'],
  ['Dr. Rudresh', 'Managing Director, Vijaya Metal Finishers'],
];

// Names and designations VERIFIED (Faculty page + home page). Areas CONFIRM.
export const faculty = [
  { name: 'Dr. Sunil B. Rao', role: 'Director – Academics', area: 'Strategy & Leadership', img: 'sunil-b-rao.webp', exp: '20+ years' },
  { name: 'Dr. Sandesh Kumar GK', role: 'Vice Principal', area: 'General Management', img: 'sandesh-kumar-gk.webp' },
  { name: 'Debabrata Das', role: 'Assistant Professor & HOD', area: 'Finance' },
  { name: 'Subhabrata Bhattacharjee', role: 'Visiting Professor', area: 'Marketing' },
  { name: 'Dr. Savitha', role: 'Faculty', area: 'Human Resources' },
  { name: 'Sri Kiran Kumar', role: 'Faculty', area: 'Commerce & Accounting' },
  { name: 'Ms. Chandrakala R', role: 'Faculty', area: 'Commerce & Accounting' },
  { name: 'Ms. Param Jyoti', role: 'Faculty', area: 'Communication & Soft Skills' },
  { name: 'Praveen Kumar M', role: 'Assistant Professor', area: 'Finance' },
  { name: 'B Kumar Sai Deepak', role: 'Assistant Professor', area: 'Business Analytics' },
  { name: 'Lohith R', role: 'Assistant Professor', area: 'Marketing' },
  { name: 'Kavitha S', role: 'Assistant Professor', area: 'Commerce & Accounting' },
  { name: 'Shobha R', role: 'Assistant Professor', area: 'Human Resources' },
  { name: 'Jijabai R Dateer', role: 'Assistant Professor', area: 'General Management' },
];

// VERIFIED quotes (lightly edited for grammar) from the current home page
export const testimonials = [
  { name: 'Prasanna Kumar', meta: 'Student, IAME', quote: 'Theory and practice: that is what makes IAME different from other colleges. I learn many practical things that are useful in real life.' },
  { name: 'Hema K', meta: 'Student, IAME', quote: 'Most professors take the time to invest in our lives beyond the classroom. Students are at the core of everything that is planned here.' },
  { name: 'Somukumar Chennamgari', meta: 'Student, IAME', quote: 'I am learning new things and getting opportunities to grow. I have faculty who are enlightening my path. My college is my second home.' },
];

// ─── Home "Distinguished Guests" (just above How to reach us) ────────────────
// Well-known people who have visited IAME, and what they said to the students. Names, roles and words as supplied by
// IAME (Dec 2026); "Standard Charted" on the supplied card corrected to "Standard Chartered", "Dept of" spelled out.
// The new portraits' bottoms were cropped above a tint left by the card's label. Photos are in
// /assets/img/guests/: the full portrait for the large frame (pos = which part stays in view when it is cropped) and a
// head-and-shoulders crop for the thumbnail.
export const guests = [
  {
    name: 'Mrs. Sudha N. Murty', role: 'Infosys Foundation',
    img: 'sudha-murty.jpg', w: 1200, h: 969, pos: '55% 50%', thumb: 'sudha-murty-thumb.jpg',
    quote: 'It is an eco-friendly and nice institution. I like students’ participation. The management is trying to establish good norms and values.',
  },
  {
    name: 'Dr. Arun Madhavan', role: 'Former Director, Standard Chartered Bank',
    img: 'arun-madhavan.jpg', w: 1000, h: 1244, pos: '50% 0%', thumb: 'arun-madhavan-thumb.jpg',
    quote: 'Happy to interact with you all. Great interaction with the students on business ethics and spirituality.',
  },
  {
    name: 'P K Saighal', role: 'Major General',
    img: 'pk-saighal.jpg', w: 1000, h: 1250, pos: '50% 0%', thumb: 'pk-saighal-thumb.jpg',
    quote: 'It was a fascinating chance opportunity for interaction with director, faculty members, and student of IAME.',
  },
  {
    name: 'Mr. D M Ezhil Buddan', role: 'Department of Telecommunications',
    img: 'ezhil-buddan.jpg', w: 1000, h: 1250, pos: '50% 0%', thumb: 'ezhil-buddan-thumb.jpg',
    quote: 'Congratulations for providing the best environment to the students. This will surely help them build their talents and skills. Students were very interactive and the session was very interesting. Keep it up.',
  },
];

// ─── Home "A window into IIM Bangalore" (just above Scholarships & loans) ────
// IAME's two links with IIM Bangalore: the campus immersion day and the guest lectures by IIMB faculty. Copy, photo,
// names and credentials as supplied by IAME (Dec 2026). Photos are in /assets/img/iimb/; the portraits are cropped
// to 4:5 from the supplied 9:16 pictures, head and hands in view.
export const iimb = {
  title: 'A window into', titleEm: 'IIM Bangalore',
  immersion: {
    title: 'IIMB Immersion Programme',
    text: 'Spend a day where India’s future leaders learn. Our IIM Immersion programme takes a group of IAME students onto the IIM Bangalore postgraduate campus, right here in the city, for a first-hand look at one of the country’s most respected business schools. You’ll walk through its classrooms and learning spaces, see how IIMB PG students study, collaborate and tackle real business problems, and get hands-on experience of the pace and culture that set the campus apart. It’s a chance to experience life at the top, and to come back to IAME with a clear picture of how high you can aim.',
    img: { src: 'iimb-immersion.jpg', w: 1280, h: 720, alt: 'A group of IAME students in formal dress with two faculty members, standing in front of the Indian Institute of Management Bangalore sign' },
  },
  lectures: {
    title: 'Guest Lectures',
    text: 'Twice every semester, faculty from IIM Bangalore’s postgraduate programme step into IAME’s classrooms to teach our students directly. They bring the same frameworks, case studies and sharp, probing questions that their own PG students work through, so every session gives you a real taste of learning at one of India’s finest business schools. Beyond the lecture itself, it’s a chance to hear how top business minds think, ask them your questions face to face, and raise your own standard for what great business thinking looks like.',
    faculty: [
      { name: 'Dr. Jitendra Shreemali', role: 'Professor', note: 'IIM Bangalore PGDM/MBA', img: 'jitendra-shreemali.jpg' },
      { name: 'Dr. L P Rajan', role: 'Professor', note: 'Alumnus of IIM Bangalore', img: 'l-p-rajan.jpg' },
      { name: 'Dr. Pranati Mohapatra', role: 'Professor', note: 'B.Tech, M.Tech, MBA, UGC NET', img: 'pranati-mohapatra.jpg' },
    ],
  },
};

// ─── Campus life (Brief §9) ─────────────────────────────────────────────────
export const campusPages = [
  {
    slug: 'hostel', name: 'Hostel', icon: 'bed', img: 'campus-building.webp',
    intro: 'Safe, separate hostels for boys and girls, a short walk from class, with four meals a day.',
    facts: [ ['Occupancy', 'Twin and triple sharing'], ['Meals', '4 a day · veg & non-veg'], ['Fee from', `₹${inr(95000)}/year`], ['Security', '24×7 wardens & CCTV'] ], // CONFIRM
    sections: [
      ['Room types', [ `Twin sharing: ₹${inr(115000)} per year, meals included`, `Triple sharing: ₹${inr(95000)} per year, meals included`, `Caution deposit: ₹${inr(10000)}, refundable at checkout`, 'Each room has a bed, study table, chair, wardrobe and Wi-Fi' ]],
      ['Food', [ 'Breakfast, lunch, evening snacks and dinner', 'South and North Indian menu, rotated weekly', 'Vegetarian and non-vegetarian options', 'Hygienic kitchen inspected by the hostel committee' ]],
      ['Rules & safety', [ 'Separate blocks for boys and girls with resident wardens', 'In-time: 9:00 PM (weekends 9:30 PM)', 'Visitors in the common lounge only, with prior permission', 'Zero tolerance for ragging, alcohol and smoking' ]],
      ['For students from outside Karnataka', [ 'Airport and railway-station pickup on arrival day', 'Help with local SIM, bank account and documents', 'Buddy from the senior batch for your first month' ]],
    ],
  },
  {
    slug: 'transport', name: 'Transport', icon: 'bus', img: 'campus-entrance.webp',
    intro: 'College buses run along Kanakapura Road and connect to the metro, so day scholars reach campus on time.',
    facts: [ ['Routes', '4 city routes'], ['Fee', `₹${inr(32000)}/year`], ['First pickup', '7:15 AM'], ['Nearest metro', 'Silk Institute'] ], // CONFIRM
    routes: [ // CONFIRM ALL
      { name: 'Route 1 · Banashankari', stops: [ ['Banashankari TTMC', '7:15'], ['JP Nagar 6th Phase', '7:30'], ['Konanakunte Cross', '7:45'], ['Silk Institute Metro', '8:00'], ['IAME Campus', '8:30'] ] },
      { name: 'Route 2 · Jayanagar', stops: [ ['Jayanagar 4th Block', '7:15'], ['Jayadeva Hospital', '7:25'], ['Gottigere', '7:50'], ['Silk Institute Metro', '8:05'], ['IAME Campus', '8:30'] ] },
      { name: 'Route 3 · Kengeri', stops: [ ['Kengeri Satellite Town', '7:20'], ['NICE Road junction', '7:45'], ['Thalaghattapura', '8:05'], ['IAME Campus', '8:30'] ] },
      { name: 'Route 4 · Kanakapura', stops: [ ['Kanakapura Bus Stand', '7:30'], ['Harohalli', '7:55'], ['Udayapura', '8:20'], ['IAME Campus', '8:30'] ] },
    ],
    sections: [
      ['Timings', [ 'Morning pickup: 7:15 – 8:05 AM depending on stop', 'Return: leaves campus at 4:15 PM', 'Late bus on fest and exam days: 6:00 PM' ]],
      ['Metro & public transport', [ 'Green Line to Silk Institute, then a 6–8 km college shuttle or auto', 'BMTC buses towards Kanakapura stop at Udayapura / Art of Living', 'Ample two-wheeler and car parking on campus' ]],
    ],
  },
  {
    slug: 'library', name: 'Library', icon: 'library', img: 'library.jpg',
    intro: 'A quiet, well-stocked library with management texts, journals, newspapers and digital resources.',
    facts: [ ['Hours', '9 AM – 6 PM'], ['Access', 'Print + digital'], ['Seating', 'Reading hall'], ['Wi-Fi', 'Campus-wide'] ], // CONFIRM
    sections: [
      ['Collection', [ 'Textbooks and reference books for every programme', 'Business magazines, journals and daily newspapers', 'Previous years’ university question papers', 'Digital resources and e-journals' ]],
      ['Services', [ 'Book issue and return with student ID', 'Research guidance for projects and dissertations', 'Quiet reading hall and group discussion corner' ]],
    ],
  },
  {
    slug: 'sports', name: 'Sports & fitness', icon: 'dumbbell', img: 'swimming-pool.jpg',
    intro: 'A swimming pool, a gym and an annual sports day: staying fit is part of campus life.',
    facts: [ ['Swimming pool', 'On campus'], ['Gym', 'On campus'], ['Sports day', 'Sadhana'], ['Indoor games', 'Chess · carrom · TT'] ],
    sections: [
      ['Facilities', [ 'Swimming pool', 'Gymnasium with cardio and weights', 'Outdoor space for cricket, volleyball and throwball', 'Indoor games: chess, carrom and table tennis' ]],
      ['Events', [ 'Sadhana, our annual sports day', 'Inter-college tournaments', 'International Yoga Day on 21 June each year' ]],
    ],
  },
  {
    slug: 'clubs-and-fests', name: 'Clubs & fests', icon: 'music', img: 'students-uniform.webp',
    intro: 'Students run the calendar. These are the fests and clubs that make IAME feel like home.',
    facts: [ ['Annual fests', 'UDDAN · Kalanjali'], ['Cultural day', 'Antaragni'], ['Sports day', 'Sadhana'], ['Innovation', 'IIC (AICTE)'] ],
    sections: [
      ['Fests', [ 'UDDAN: treasure hunt, tug of war, model exhibition, ethnic day and more', 'Kalanjali: a four-day cultural celebration', 'Antaragni (cultural day) & Sadhana (sports day)', 'Takshak and Azadi Ka Amrit Mahotsav events' ]],
      ['Clubs & cells', [ 'Institution’s Innovation Council (AICTE IIC)', 'Entrepreneurship cell', 'Cultural and sports committees', 'Anti-ragging, anti-sexual-harassment and grievance committees' ]],
      ['Celebrations', [ 'Independence Day, Republic Day & Constitution Day', 'Onam, Ganesha Chaturthi, Holi & Saraswati Pooja', 'Teachers’ Day, Women’s Day, freshers’ and farewells' ]],
    ],
  },
  {
    slug: 'international-trips', name: 'Trips & immersions', icon: 'plane', img: 'dubai-trip.webp',
    intro: 'Learning travels too, from an overseas immersion in Dubai to weekend trips across Karnataka.',
    facts: [ ['Overseas', 'Dubai (2023)'], ['Domestic', 'Dandeli'], ['City tour', 'Bangalore Darshan'], ['For', 'All programmes'] ],
    sections: [
      ['International', [ 'Dubai study trip, 2023: company visits and cultural immersion', 'Global MBA: overseas immersion included in the programme' ]],
      ['Domestic', [ 'Dandeli adventure trip', 'Bangalore Darshan sightseeing day', 'Freshers’ outing at Nisarga Resort' ]],
    ],
  },
];

// ─── Events (VERIFIED from the current gallery; dates as published) ─────────
export const events = [
  // Upcoming, CONFIRM
  { date: '2026-12-13', title: 'Admissions Open House 2027–28', type: 'Admissions', desc: 'Campus tour, meet faculty and counsellors, and spot-test scholarship eligibility.' },
  { date: '2027-01-18', title: 'Antaragni – Cultural Day & Sadhana – Sports Day 2027', type: 'Cultural', desc: 'The annual cultural and sports day.' },
  { date: '2027-02-14', title: 'Merit Scholarship Test 1', type: 'Admissions', desc: 'Register by 7 February.' },
  { date: '2027-03-08', title: 'International Women’s Day', type: 'Celebration', desc: 'Talks and celebrations on campus.' },
  // Past, VERIFIED
  { date: '2023-10-31', title: 'PG Farewell Party', type: 'Celebration' },
  { date: '2023-09-15', title: 'Industrial visit to SBEE Cables (India) Ltd, Bengaluru', type: 'Industrial visit' },
  { date: '2023-09-14', title: 'Seminar: “Sustainable Online Shopping” by Dr. K. Lakshmisha', type: 'Guest lecture' },
  { date: '2023-09-06', title: 'Kalanjali Cultural Event (6–9 Sept)', type: 'Cultural' },
  { date: '2023-09-05', title: 'Teachers’ Day Celebration', type: 'Celebration' },
  { date: '2023-09-04', title: 'Onam Celebration', type: 'Celebration' },
  { date: '2023-09-02', title: 'Guest lecture on Derivatives', type: 'Guest lecture' },
  { date: '2023-08-17', title: 'Anti-Ragging Awareness Programme', type: 'Awareness' },
  { date: '2023-08-15', title: '77th Independence Day: Azadi Ka Amrit Mahotsav', type: 'Celebration' },
  { date: '2023-07-31', title: 'UG Farewell Party 2023', type: 'Celebration' },
  { date: '2023-07-28', title: 'UDDAN 2023: Ethnic Day ramp walk & model exhibition', type: 'Cultural' },
  { date: '2023-07-27', title: 'UDDAN 2023: Treasure hunt, tug of war & mismatch', type: 'Sports' },
  { date: '2023-07-12', title: '“Best out of Waste” competition', type: 'Cultural' },
  { date: '2023-06-26', title: 'International Day against Drug Abuse', type: 'Awareness' },
  { date: '2023-06-21', title: 'International Yoga Day', type: 'Sports' },
  { date: '2023-06-05', title: 'World Environment Day: sapling plantation', type: 'Awareness' },
  { date: '2023-05-10', title: 'Dubai study trip 2023', type: 'Trip' },
  { date: '2023-03-21', title: 'Freshers’ Party for MBA 2022 batch, Nisarga Resort', type: 'Celebration' },
  { date: '2023-03-15', title: 'FDP: “Stress Management at Workplace”', type: 'Academic' },
  { date: '2023-02-16', title: 'Research Methodology workshop by Dr. Madhavi R', type: 'Academic' },
  { date: '2023-01-18', title: 'Antaragni – Cultural Day & Sadhana – Sports Day 2023', type: 'Cultural' },
  { date: '2023-01-18', title: 'Graduation Ceremony: B.Com & BBA 2019, MBA & M.Com 2020', type: 'Academic' },
  { date: '2022-11-26', title: 'Constitution Day essay competition', type: 'Academic' },
  { date: '2022-11-25', title: 'Anti-Sexual-Harassment awareness programme', type: 'Awareness' },
  { date: '2022-08-31', title: 'Ganesha Chaturthi Celebration', type: 'Celebration' },
  { date: '2022-06-21', title: 'International Yoga Day', type: 'Sports' },
  { date: '2022-06-14', title: 'Guest lecture: “Career Present and Future” by Mr. Debabrata Das', type: 'Guest lecture' },
  { date: '2022-06-01', title: 'Industrial visit to M/s Viswas Textiles (MBA)', type: 'Industrial visit' },
  { date: '2022-03-22', title: 'Sports Day', type: 'Sports' },
  { date: '2022-03-19', title: 'Industry expert talk on entrepreneurship by Dr. H B Rudresh', type: 'Guest lecture' },
  { date: '2022-03-18', title: 'Holi Celebration', type: 'Celebration' },
  { date: '2022-03-09', title: 'Bangalore Darshan sightseeing day', type: 'Trip' },
  { date: '2022-03-08', title: 'International Women’s Day', type: 'Celebration' },
  { date: '2022-03-05', title: 'Freshers’ Party: “Fun n Frolic, Dance n Merry”', type: 'Celebration' },
];

// ─── Announcement ticker defaults (Brief §5.1) ──────────────────────────────
// The admin screen (/admin/) edits a copy of this list. Each item:
//   text, link, label (New | Last date | Event | Result | Notice | Placement),
//   color (optional hex), start / end (YYYY-MM-DD), pinned, critical
export const announcements = [
  { id: 'a1', text: 'Admissions open for 2027–28: MBA, BBA and B.Com', link: '/apply/', label: 'New', start: '2026-11-15', end: '2027-07-15', pinned: true, critical: false },
  { id: 'a2', text: 'Admissions Open House on campus, Sun 13 Dec, 10 AM. Meet faculty and tour the campus', link: '/events/', label: 'Event', start: '2026-11-25', end: '2026-12-13', pinned: false, critical: true },
  { id: 'a3', text: 'Round 1 applications close on 31 January 2027', link: '/apply/#key-dates', label: 'Last date', start: '2026-11-20', end: '2027-01-31', pinned: false, critical: false },
  { id: 'a4', text: 'New MBA specialisation: AI & Digital Transformation, 30 seats', link: '/programmes/mba-ai-digital-transformation/', label: 'New', start: '2026-11-01', end: '2027-06-30', pinned: false, critical: false },
  { id: 'a5', text: 'Merit Scholarship Test on 14 Feb 2027. Register by 7 Feb', link: '/scholarships/#key-dates', label: 'Event', start: '2026-12-01', end: '2027-02-14', pinned: false, critical: false },
  { id: 'a6', text: 'Download the 2027–28 brochure: programmes, fees and scholarships', link: '/assets/docs/iame-brochure-2027-28.pdf', label: 'Notice', start: '2026-11-15', end: '2027-07-31', pinned: false, critical: false },
  // Expired items: these appear only on the archive page
  { id: 'a7', text: 'Kannada Rajyotsava holiday: campus closed on 1 November 2026', link: '', label: 'Notice', start: '2026-10-25', end: '2026-11-01', pinned: false, critical: false },
  { id: 'a8', text: 'Semester-end examination timetable published (Nov 2026)', link: '', label: 'Notice', start: '2026-10-10', end: '2026-11-30', pinned: false, critical: false },
  { id: 'a9', text: 'Placement drive: Intertrust and Deloitte on campus for the 2026 batch', link: '/placements/', label: 'Placement', start: '2026-02-01', end: '2026-03-15', pinned: false, critical: false },
  { id: 'a10', text: 'Admissions for 2026–27 are now closed. Thank you for your interest', link: '', label: 'Result', start: '2026-07-16', end: '2026-08-31', pinned: false, critical: false },
];

// ─── Guest lectures (Navigation brief §5.4). VERIFIED from the current site's gallery and campus pages.
// Not shown anywhere right now: the Guest Lectures section was taken off About Us in the Dec 2026 redesign, and the
// talks that are also events appear in the Events archive. Kept so the list can come back without re-collecting it.
export const guestLectures = [
  { date: '2023-09-14', topic: 'Sustainable Online Shopping', area: 'Marketing & e-commerce', speaker: 'Dr. K. Lakshmisha', designation: 'Guest speaker', org: '', format: 'Seminar', img: 'classroom.jpg' },
  { date: '2023-09-02', topic: 'Derivatives', area: 'Finance', speaker: 'Industry guest speaker', designation: '', org: '', format: 'Guest lecture', img: 'students-group.webp' },
  { date: '2023-03-15', topic: 'Stress Management at Workplace', area: 'Leadership & soft skills', speaker: 'Faculty development programme', designation: '', org: '', format: 'FDP', img: 'classroom.jpg' },
  { date: '2023-02-16', topic: 'Research Methodology', area: 'Research', speaker: 'Dr. Madhavi R', designation: 'Faculty', org: 'JAIN CMS Business School', format: 'Workshop', img: 'computer-lab.webp' },
  { date: '2022-06-14', topic: 'Career: Present and Future', area: 'Careers', speaker: 'Mr. Debabrata Das', designation: 'FinTech professional', org: 'Kolkata', format: 'Guest lecture', img: 'students-group.webp' },
  { date: '2022-03-19', topic: 'Entrepreneurship', area: 'Entrepreneurship', speaker: 'Dr. H B Rudresh', designation: 'Industry expert', org: '', format: 'Expert talk', img: 'students-uniform.webp' },
];
// VERIFIED (date not published on the current site)
export const undatedLectures = ['Personality development and team building by Mr. Paul Andrade and Mr. M R Jayesha'];

// ─── Student Life (Navigation brief §9) ─────────────────────────────────────
export const studentJourney = [
  ['book', 'Learn', 'Case-based classes on the Bangalore University syllabus, plus CREST skills training every week.', 'Smart classrooms, a computer lab for Excel, SAP and Power BI, and faculty who bring real company problems into class.'],
  ['building', 'Visit', 'Industrial and corporate visits every year, to see business working up close.', 'Recent visits: SBEE Cables (India) Ltd and M/s Viswas Textiles. Global MBA students also visit companies abroad (Dubai, 2023).'],
  ['briefcase', 'Intern', `An internship is part of every programme, with a stipend in most roles.`, 'MBA students complete an 8-week summer internship after semester 2. BBA and B.Com students intern for 4–6 weeks in Year 3.'],
  ['users', 'Lead', 'Run fests, clubs and committees. Lead teams before you lead at work.', 'Students organise UDDAN, Kalanjali, Antaragni and Sadhana, and run the entrepreneurship cell and the AICTE Innovation Council activities.'],
  ['trendingUp', 'Get placed', 'Pre-placement training from semester one, then campus drives.', 'Communication, mock GDs and interviews, CV clinics and certifications, followed by on-campus recruitment drives.'],
];

// Corporate exposure and live projects. CONFIRM: IAME to add company names where permitted.
export const liveExposure = [
  ['mic', 'Guest sessions', 'Industry speakers on finance, careers, research and entrepreneurship.', '/events/#archive'],
  ['target', 'Live projects', 'Real briefs from partner companies in every MBA semester, presented to their teams.', '/programmes/corporate-mba/#journey'],
  ['layers', 'Case work', 'Case studies and simulations in every core subject, not just lectures.', '/programmes/'],
  ['plane', 'Global immersion', 'Company visits abroad for Global MBA students. Dubai, 2023.', '/student-life/international-trips/'],
];

export const admissionDocs = {
  application: ['Recent passport-size photograph', 'Class 10 and Class 12 / PUC marksheets (UG)', 'Degree marksheets, all semesters (PG)', 'Entrance scorecard: PGCET / KMAT / MAT / CMAT / CAT (PG, if available)'],
  scholarship: ['Documents for the scholarship you are applying for (see Scholarships page)'],
  registration: ['Transfer certificate and conduct certificate', 'Migration certificate (non-Karnataka boards / universities)', 'Bangalore University eligibility certificate (if applicable)', 'Aadhaar card: needed only now, for university registration', 'Blood group & medical fitness: needed only now, for your campus health record', 'Passport: Global MBA students only, for the overseas immersion', 'Category / caste certificate (if claiming reservation)', '4 passport-size photographs'],
};

// ─── Corporate, Global and Professional MBA pages (redesigned Dec 2026, src/pages/mba.mjs) ─
// Copy as the user sent it. Their fees, specialisations and semesters are in `programmes` above.
// Credits by course type, Semesters 1 to 4 (0 prints as a dash). Totals are added up when the page is built.
const creditTable = [
  ['Compulsory core courses', 24, 24, 4, 4], ['Soft core courses', 2, 2, 0, 0], ['Specialisation courses', 0, 0, 16, 16],
  ['Open elective (interdisciplinary)', 0, 0, 4, 0], ['Project work', 0, 0, 3, 0], ['In-plant training or dissertation', 0, 0, 0, 6],
];

const corporatePage = {
  hero: { look: 'corp', src: '/assets/img/programmes/corporate/hero-presentation.jpg', alt: 'A presenter explaining a performance dashboard on a digital board to a room of students' },
  briefTitle: 'MBA Corporate',
  specNote: 'MBA students choose a dual specialisation (two areas) at the end of semester 2. Each specialisation runs with a minimum batch size.',
  title: 'MBA – Corporate',
  sub: 'A two-year MBA built around how companies actually run',
  about: [
    'The Corporate MBA programme, affiliated to Bangalore University and AICTE approved, focuses on developing industry-ready management professionals with practical business knowledge, corporate exposure and professional competencies.',
    'The programme bridges the gap between academic education and corporate expectations by emphasising real-time business applications, organisational management, strategic planning and managerial decision-making. Students are exposed to corporate practices through internships, industry visits, expert interactions, business simulations, case studies and management projects.',
  ],
  // The one-line texts replace the reference's "One-line description: IAME to supply". CONFIRM
  highlights: [
    ['users', 'Industry interaction and corporate guest lectures', 'Learn from the people who run businesses, not only from books.'],
    ['briefcase', 'Internship and practical corporate exposure', 'Eight weeks inside a company after Semester 2.'],
    ['monitor', 'SAP ERP and digital business applications', 'Hands-on training in the software companies use every day.'],
    ['companyStudy', 'Corporate case studies and live projects', 'Work through real business problems and present your answer.'],
  ],
  structure: creditTable,
  why: [
    ['building2', 'Corporate Exposure & Industry Connect', 'Learn business the way it is practised, through industry interaction, corporate guest lectures, internships, live projects and case studies that build practical experience and confidence before you enter the workplace.'],
    ['chartBar', 'Digital & Analytical Skills', 'Build job-ready technical skills with hands-on training in Advanced Excel, business analytics, SAP ERP and digital business applications, preparing you to analyse data, solve problems and make smarter business decisions.'],
    ['users', 'Leadership & Personality Development', 'Grow into a confident professional through business communication, personality development, leadership and team management sessions that teach you to express ideas clearly, work well with others and lead teams effectively.'],
    ['target', 'Placement & Career Support', 'Step into recruitment season fully prepared with mock interviews, group discussions, aptitude training and dedicated career guidance, backed by placement support that helps you find the right role after graduation.'],
  ],
  // CONFIRM: /placements/ still gives ₹14 LPA as the highest and 48 of 55 placed (87%) for the same batch.
  outcomesScope: ' (all programmes)',
  outcomes: [['₹15 LPA', 'Highest'], ['92%', 'Placement rate'], ['₹5.6 LPA', 'Average'], ['₹4.8 LPA', 'Median']],
  stories: [
    { title: 'Mr.', name: 'Uganna Prasanna Kiran', company: 'Deloitte', role: 'Consultant', pkg: '₹14 LPA', src: '/assets/img/programmes/corporate/uganna-prasanna-kiran.jpg' },
    { title: 'Mr.', name: 'Manoj S', company: 'Philips', role: 'Consultant', pkg: '₹15 LPA', src: '/assets/img/programmes/corporate/manoj-s.jpg' },
    { title: 'Mr.', name: 'Ahmed Irshad Khan', company: 'Bajaj Finserv', pkg: '₹10 LPA', src: '/assets/img/programmes/corporate/ahmed-irshad-khan.jpg' }, // role not supplied
  ],
};

const globalPage = {
  hero: { look: 'global', src: '/assets/img/programmes/global/hero-dubai.jpg', alt: 'Nine IAME students on the beach in Dubai, with the Atlantis hotel across the water behind them' },
  title: 'MBA – Global',
  sub: 'A two-year MBA with an international lens',
  briefTitle: 'MBA Global',
  about: [
    'The Global MBA programme, affiliated to Bangalore University and AICTE approved, focuses on developing globally minded management professionals with strong business fundamentals, specialised expertise and cross-border commercial awareness.',
    'The programme bridges the gap between classroom learning and the demands of international business by emphasising strategic thinking, data-driven decision-making, AI for managers and applied business research. Students build depth through one or two of eight specialisations, ranging from Finance and Marketing to AI and Digital Transformation and Healthcare Management. They also gain practical exposure through a summer project of at least 30 days and an in-plant training or dissertation of at least 45 days in a company.',
  ],
  // The one-line texts replace the reference's "One-line description: IAME to supply". CONFIRM
  highlights: [
    ['globe', 'International business and global management exposure', 'See how companies trade, compete and grow across borders.'],
    ['chat', 'Foreign language and cross-cultural communication training', 'Learn to work with people from other countries and cultures.'],
    ['plane', 'International study exposure, subject to availability', 'Step outside the classroom and see business in another country.'],
    ['book', 'Professional certification courses and career development', 'Add recognised skills to your degree before you graduate.'],
  ],
  // The brief says "one or two of eight specialisations", so this differs from the Corporate MBA's line.
  specNote: 'Global MBA students choose one or two specialisations at the end of semester 2. Each specialisation runs with a minimum batch size.',
  structure: creditTable,
  why: [
    ['globe', 'Global Business & Trade Expertise', 'Understand how business works across borders, with exposure to global management, international trade, foreign exchange, global marketing and international financial management that prepares you to work confidently in worldwide markets.'],
    ['chat', 'Language & Cross-Cultural Exposure', 'Communicate confidently across cultures through foreign language and cross-cultural training, with international study exposure, subject to availability, that broadens your outlook and helps you connect with people around the world.'],
    ['building2', 'Industry & Practical Experience', 'See how companies operate through industrial visits, corporate interactions, internships and live business study opportunities that turn classroom learning into practical experience and build valuable professional connections before you graduate.'],
    ['trendingUp', 'Leadership & Career Growth', 'Develop the leadership, entrepreneurship and strategic decision-making skills needed to manage teams or ventures, supported by professional certification courses and career development that strengthen your profile for future opportunities.'],
  ],
  // ₹11.5 LPA is Bhavana M's, below. Not "all programmes": the Corporate MBA's highest is ₹15 LPA.
  outcomesScope: '',
  outcomes: [['₹11.5 LPA', 'Highest'], ['92%', 'Placement rate'], ['₹5.6 LPA', 'Average'], ['₹4.8 LPA', 'Median']],
  // As the user's placement cards say; no job roles supplied.
  stories: [
    { title: 'Ms.', name: 'Bhavana M', company: 'Capgemini', pkg: '₹11.5 LPA', src: '/assets/img/programmes/global/bhavana-m.jpg' },
    { title: 'Ms.', name: 'Nandini T', company: 'KPMG', pkg: '₹10 LPA', src: '/assets/img/programmes/global/nandini-t.jpg' },
    { title: 'Mr.', name: 'Rahul Singh', company: 'Manipal Academy of BFSI', pkg: '₹7.5 LPA', src: '/assets/img/programmes/global/rahul-singh.jpg' },
  ],
};

const professionalPage = {
  hero: { look: 'pro', src: '/assets/img/programmes/professional/hero-students.jpg', h: 1066, alt: 'Three IAME students in business wear reading the college brochure together in a campus corridor' },
  title: 'MBA – Professional',
  sub: 'A two-year MBA built for career readiness',
  briefTitle: 'MBA Professional',
  about: [
    'The Professional MBA at IAME is a two-year, AICTE-approved programme affiliated to Bangalore University, built to sharpen managerial expertise, professional skills and career readiness. Across four semesters and 105 credits, students build a strong base in finance, marketing, human resources and operations, then specialise in one or two of eight tracks, from Finance and Business Analytics to AI and Digital Transformation. The programme places special weight on business analytics, data-driven decision-making, digital marketing and modern business technology.',
    'Workshops, industrial visits, a summer project and a 45-day in-plant training turn classroom learning into real workplace experience, while dedicated soft skills, communication and placement preparation sessions get students ready for interviews. Graduates step into roles such as Business Analyst, Finance Executive, HR Manager, Digital Marketing Manager and Operations Executive, or go on to start ventures of their own.',
  ],
  // The one-line texts replace the reference's "One-line description: IAME to supply". CONFIRM
  highlights: [
    ['chartBar', 'Business analytics and data-driven decision-making', 'Learn to read the numbers and back every decision with data.'],
    ['monitor', 'Digital marketing and business technology', 'Work with the channels and tools modern companies run on.'],
    ['briefcaseBand', 'Internship, workshops and industrial visits', 'Take what you learn in class into real workplaces.'],
    ['lightbulb', 'Entrepreneurship and innovation development', 'Test new ideas and learn what it takes to start up.'],
  ],
  specNote: 'Professional MBA students choose one or two specialisations at the end of semester 2. Each specialisation runs with a minimum batch size.',
  structure: creditTable,
  why: [
    ['briefcase', 'Management & Leadership Foundation', 'Build a management foundation across finance, marketing and human resources while developing the leadership skills to guide teams, handle responsibility and make sound decisions in any business environment you enter.'],
    ['chartBar', 'Analytics & Digital Business', 'Learn to turn data into clear, confident decisions through business analytics, while gaining practical knowledge of digital marketing and the business technology that modern companies rely on every single day.'],
    ['lightbulb', 'Practical Exposure & Entrepreneurship', 'Apply what you learn through internships, workshops and industrial visits, while entrepreneurship and innovation development encourages you to think creatively, test promising new ideas and explore starting your own business.'],
    // The brief read "help you present , perform confidently"; "well" fills the gap.
    ['graduationCap', 'Communication & Career Readiness', 'Prepare for your future with professional communication and soft skills training, career counselling and placement preparation that help you present well, perform confidently in interviews and choose the right path.'],
  ],
  outcomesScope: '',
  outcomes: [['₹14 LPA', 'Highest'], ['92%', 'Placement rate'], ['₹5.6 LPA', 'Average'], ['₹4.8 LPA', 'Median']],
  // Madeeha's surname is spelled as on /placements/ (the brief had "Jahgirdar"). CONFIRM. No job role supplied for Pooja AL.
  stories: [
    { title: 'Ms.', name: 'Madeeha Jahagirdar', company: 'Intertrust', role: 'Operations Analyst', pkg: '₹14 LPA', src: '/assets/img/programmes/professional/madeeha-jahagirdar.jpg' },
    { title: 'Ms.', name: 'Sneha R', company: 'Bosch', role: 'Consultant', pkg: '₹10.5 LPA', src: '/assets/img/programmes/professional/sneha-r.jpg' },
    { title: 'Ms.', name: 'Pooja AL', company: 'Deluxe', pkg: '₹10 LPA', src: '/assets/img/programmes/professional/pooja-al.jpg' },
  ],
};

export const mbaPages = { 'corporate-mba': corporatePage, 'global-mba': globalPage, 'professional-mba': professionalPage };
