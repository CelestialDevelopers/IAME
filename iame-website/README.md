# IAME Bengaluru website (trial build)

A complete, static rebuild of iame.edu.in, made against two briefs: the *IAME Website Revamp: Audit and Requirements Brief*
and the *IAME Website: Navigation and Page Structure Brief*. There are 69 pages (including the 404), 9 generated PDFs,
no framework and no dependencies. All facts live in **one data file**.

```bash
npm run build     # node build.mjs        → ./site
npm run pdfs      # renders brochure, syllabi, fee schedule, scholarship policy, placement report (needs Chrome)
npm run check     # link checker: every internal link and #anchor must resolve
npm run dev       # build, then serve at http://localhost:3000 (Ctrl+C to stop)
npm run serve     # serve the last build at http://localhost:3000
```

Deploy the `site/` folder to any static host. `site/vercel.json` (Vercel) and `site/_redirects` (Netlify) contain
301 redirects from the old site's URLs (`/admission`, `/application`, `/subject/...`, `/gallery`, …) and from this build's
earlier structure (`/admissions/`, `/contact/`, `/faculty/`, `/campus-life/...`). Redirects only run on the host, not on `npm run serve`.
On Vercel, the repository-root `vercel.json` builds the site and serves `iame-website/site`; `npm run build` keeps its
`trailingSlash` and `redirects` in sync with the list in `build.mjs`, so edit redirects there, not in either `vercel.json`.

---

## Where things are

| Path | What |
|---|---|
| `src/data.mjs` | **Every fact on the site**: programmes, fees, seats, eligibility, syllabus, scholarships, placements, dates, people, announcements. Values are tagged `// VERIFIED` (from the current site) or `// CONFIRM` (placeholder). |
| `src/layout.mjs` | Page shell, header/mega-menu, ticker, footer, mobile action bar, shared components |
| `src/pages/*.mjs` | Page templates. **One** programme template generates 3 of the 5 programme pages (the Corporate and Global MBA share their own, `mba.mjs`), one campus template the 6 Student Life sub-pages, one event template the ~34 event pages. |
| `src/print.mjs` | Sources for the downloadable PDFs |
| `public/assets/css/site.css` | Design system (tokens at the top) |
| `public/assets/js/` | `site.js` (ticker, nav, tabs, forms, analytics) plus one small script per interactive page |
| `scripts/` | `make-pdfs.sh`, `check-links.mjs` |

## Site structure (Navigation brief)

Seven top-level items, the same on every page: **Home · About Us · Programs · Placements · Events · Student Life · Apply Now**.

| Menu | Pages |
|---|---|
| About Us | `/about/`, one page: a full-screen hero photo with "About us" at its foot; IAME's story set large and centred (its words come into focus as the page scrolls) and key facts; What we stand for (story, vision and mission over an industry-visit photo, built like the home page's Student voices); CREST (`#crest`: a full-screen stage with an animated gold terrain behind, a WebGL port of a reference shader in `crest.js`; pressing a letter widens its box to show what it means); the award (`#awards`: a full-screen band of warm taupe (#BEB7A7) that fades in and out like the home page's visionaries, with Business School of the Year 2024 running into the ceremony photo); campus (`#campus`: a photo gallery); leadership (`#leadership`: full-screen, four portraits, each opening the leader's own page at `/about/leadership/<slug>/`); faculty (`#faculty`). Guest lectures are in the Events archive. |
| Programs | `/programmes/` (overview, comparison, quiz, scholarship summary) · 5 programme pages · `/scholarships/`. The Corporate and Global MBA pages are redesigned on one template (`src/pages/mba.mjs`, copy in `mbaPages` in `data.mjs`, photos in `img/programmes/corporate/` and `img/programmes/global/`): Student Life's hero turned round (blur on the left, up to the digital board or the group on the beach), four stat cards, In brief, Specialisation Explorer, semesters with credits, the credit table (the build stops if a semester's credits don't add up), Examinations, Why choose, fees (total first), career outcomes, admission process |
| Placements | `/placements/` (being redesigned): a full-screen office photo with the header see-through over it (white text) and the heading in a soft blur on its right (Student Life's hero, tuned by `.slh--work`; photos in `img/placements/`); highest, minimum, average, median (each with how it is calculated), counters, salary range; recruiters grouped by sector, each heading with an icon tile; How IAME gets you job-ready (`#training`: six photo cards after 21st.dev's Notched Project Card, each step's icon in the notch); Where our graduates are now (`#stories`: full-screen over a softened boardroom photo, six graduate cards (`graduates` in `data.mjs`), each the graduate cut out against navy beside their employer's logo and details, drifting left across the whole screen, in `graduates.js`); reports |
| Events | `/events/`: upcoming first, archive with type/year filters and a cards/timeline view; one page per event with a photo lightbox |
| Student Life | `/student-life/` (being redesigned): a full-screen desert photo with the header see-through over it (dark text) and the heading in a warm blur on its right; then On campus: 01 Sports and wellness (`#sports`: the two students on the left, the six facilities as a turning deck of photo cards on the right, in `student-life.js`; photos in `img/student-life/sports/`), 02 Fests, clubs & friends for life (`#fests`), 03 New to Bangalore (`#bangalore`); then, on midnight, Off campus: 04 Campus visits & career connections (`#visits`, a bento photo gallery), 05 Study trips & tours (`#trips`: Dubai, Mysuru and Dandeli on the home page's programme card, `morph-card.js`, and a folder of Dubai photos, `folder-lookbook.js`). 06 Paid internship opportunities (`#internships`: one wide rounded photo box, frosted on the right, with a moving row of recruiter logos) · 6 campus sub-pages |
| Apply Now | `/apply/`: 5-step application (Basics · About you · Education · Documents · Payment) with autosave/resume and an application number issued before payment, help strip (`#contact`), admission journey, fees/dates/scholarships, one FAQ, visit · `/application-status/` |

**Apply Now everywhere** (one colour, one label): header button (also on mobile, outside the menu), mobile bar
(Apply · WhatsApp · Call), a sticky bar on programme pages that pre-selects the programme, a strip at the end of every page,
and contextual buttons after fees, scholarships and placement figures. Every click sends `apply_click` with the page and position.

## Design language

**"Clear" theme, light.** White pages with soft grey-blue alternate sections (`#F6F8FC`), deep navy text (`#0B1530`),
**IAME blue** from the logo (`#1F4FD8`) for links and brand accents, and one warm orange (`#D1430F`) used only for Apply Now
(white text on it passes WCAG AA). One type pairing: Geist (sans) for everything, and Literata (serif) only for the accent words in headings (their `<em>`). Both are free (SIL OFL) and load from Google Fonts; the PDFs use the same pair. One exception: the home page's "Distinguished Guests" section sets its heading and guest names in Montserrat (500, also free), after its reference design. Likewise, the home page's "A window into IIM Bangalore" section sets its large "Guest Lectures" heading entirely in Literata. And the About Us page sets IAME's story, under its hero photo, in Manrope (700 and 800, also free), and its Leadership section in Cormorant Garamond (500, the heading) and Montserrat (400, the text), after their references. The Student Life hero sets its heading in Literata italic, after its reference.
Cards use thin borders and soft shadows; recruiter logos are greyscale until hovered; the header follows the MIT Sloan layout: at the top of the page a logo block and two rows (main links, then a note on the newest programme, the live updates ticker and Apply Now), transparent over the home hero; once scrolled it folds into one row, and its menu button opens the main links inside that row. Below 1101px the ticker sits as a strip above the bar, and the menu drops a full-width panel from under the bar.

**Subtle motion only.** Sections fade in once, placement counters count up, and the announcement ticker scrolls.
All of it switches off for reduced-motion users; the ticker also pauses on hover, focus or touch and has a pause button.
The earlier dark "Future" theme is no longer in the project (a backup exists only in the session scratchpad).

## Brief coverage

| Brief | Where |
|---|---|
| §5.1 Announcement ticker: labels, links, pause, mobile, reduced motion | Every page. Archive at `/announcements/` |
| §5.1 Admin: add/edit/reorder/delete, colour, start/end dates (auto-expire), pin, critical banner | `/admin/` (not linked publicly, `noindex`) |
| §5.2 Home: all 12 sections in the suggested order | `/` |
| §6.1 Programme template A–K: snapshot, seat ring, eligibility checker, semester timeline, specialisation explorer, fee infographic (year/semester/total + hostel/transport), differentiators, careers, admission tracker, 10 FAQs, sticky mobile bar | `/programmes/<slug>/` ×5 |
| §6.2 Compare 2–3 programmes + 4-question quiz | `/programmes/` |
| §6.3 / §7.2 Full detail always reachable | Expanders, plus PDFs: syllabus ×5, fee schedule, scholarship policy |
| §7.1 Scholarships A–I: cards, finder, fee-after-scholarship calculator, criteria table, steps, key dates, loans, stipend, FAQs | `/scholarships/` |
| §8.1 Six-step tracker (UG/PG) on home, programme and Apply Now pages | Shared component |
| §8.2 Enquiry → application → documents & payment, progress bar, save & resume, conditional sensitive fields with reasons + consent, confirmation + reference number, status check, offline option, old page retired | `/apply/`, `/application-status/`, `/apply/#offline` |
| §8.3 WhatsApp, click-to-call, callback form, brochure behind a short lead form, admission FAQ | Site-wide |
| §9 About + CREST (interactive), leadership, faculty (filterable), guest lectures (as events), placements, Student Life and campus pages, events, mandatory disclosure, policies, sitemap | See *Site structure* |
| Navigation brief: 7-item menu, Apply Now placements, sticky header, breadcrumbs, programme disclosure download, event pages and galleries, footer contact/links/badges | Every page |
| §10 SEO: unique titles/descriptions, canonical, Open Graph, JSON-LD (CollegeOrUniversity, Course, FAQPage, BreadcrumbList), `sitemap.xml`, `robots.txt`, redirects | Built automatically |
| §10 Analytics: form start/complete, apply/WhatsApp/call clicks, finder/calculator/quiz use, brochure downloads | `dataLayer` events, ready for GA4/GTM |
| §3 Fixes: no `#` links, typos gone, template residue gone, unsourced "11th best" removed, 56 LPA package not shown, one address everywhere | Link checker passes |

## Before launch: what IAME must confirm

Everything tagged `// CONFIRM` in `src/data.mjs`. The important ones:

1. **Fees** for every programme, hostel, transport and deposit (all placeholders).
2. **Seats** per programme and seats filled (seat ring), and whether to show live numbers (brief §13).
3. **Placement figures** by year (highest/average/median/placed/bands). The site uses **₹14 LPA** as highest, per the brochure. Pooja Singh's 56 LPA is not shown. Vishnu Mohan's Dubai role is shown without a package.
4. **Scholarship** percentages, criteria and number of awards (names are real; benefits are placeholders).
5. **Admission dates** for 2027–28 and the **application fee** (₹1,000 assumed from the old page).
6. **CREST**: the brief names it, but the current site never defines it. The five pillars here are a proposal.
7. **Address**: the site uses **151/2** (Contact page). External listings say 152/2.
8. **WhatsApp number**: uses +91 96061 30777 until IAME supplies the WhatsApp Business number.
9. Faculty **subject areas**, hostel rules, transport routes and timings, loan partner banks, internship stipend range.
10. **High-resolution photography**. The current site's photos are 200–600 px wide and look soft on large screens.
11. **Minimum package** per year (3.2 / 3.0 / 2.8 LPA are placeholders), **student strength** (650+) and the **mandatory disclosure date**.
12. **Event photos**: most event pages reuse a campus photo by event type until IAME supplies real ones. Details of events not on the current site (e.g. Kannada Rajyotsava) are not invented.
13. **Per-programme mandatory disclosures** and **per-year placement reports**: each currently links to the single institution PDF / combined report.
14. **Faculty qualifications and bios** (profiles say "being added" rather than guessing).

## Connecting forms (so leads reach admissions)

Without a backend, form submissions are kept in the visitor's browser (so the demo works end to end). To deliver them:

1. Create a Google Sheet, then **Extensions → Apps Script**, and paste:
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActive().getSheets()[0].appendRow([new Date(), d.kind, d.ref || '', d.name, d.mobile, d.email || '', d.city || '', d.programme || '', JSON.stringify(d)]);
     MailApp.sendEmail('admissions@iame.edu.in', `New ${d.kind}: ${d.name}`, JSON.stringify(d, null, 2));
     return ContentService.createTextOutput('ok');
   }
   ```
2. **Deploy → Web app** (access: Anyone), then copy the URL.
3. Build with it: `LEAD_ENDPOINT="https://script.google.com/macros/s/…/exec" npm run build`.

The confirmation screen automatically switches to "acknowledgement sent" wording once an endpoint is set.
For production, swap this for the chosen CRM or WhatsApp Business API (brief §13), add file storage for uploads,
add spam protection (e.g. Cloudflare Turnstile), and integrate a payment gateway with instant receipts
(SBI Collect is linked today).

## Still needs a backend or CMS (out of scope for a static trial)

- CMS with role-based logins and change history (`/admin/` shows the announcement workflow, but saves per browser).
- Server-side file uploads, automated email/WhatsApp acknowledgements, and status lookup across devices.
- Online payment gateway callback (currently: SBI Collect link + UPI + transaction reference + receipt upload).
