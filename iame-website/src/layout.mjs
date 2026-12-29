import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { icon } from './icons.mjs';
import { site, addressOneLine, programmes, announcements, campusPages, inr } from './data.mjs';

// Cache-busting: stamp each CSS/JS link with a short hash of the file, so browsers fetch it again whenever it
// changes instead of pairing fresh HTML with a stale cached copy. data.js is generated from data.mjs, so it
// takes that file's hash.
const SRC = new URL('../', import.meta.url);
const versions = new Map();
export function asset(path) {
  if (!versions.has(path)) {
    const file = new URL('public' + path, SRC);
    const from = existsSync(file) ? file : new URL('src/data.mjs', SRC);
    versions.set(path, createHash('sha1').update(readFileSync(from)).digest('hex').slice(0, 8));
  }
  return `${path}?v=${versions.get(path)}`;
}

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const BUILD_DATE = '2026-12-01';

export const waLink = (msg = 'Hi IAME, I would like to know more about admissions for 2027–28.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const fmtDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', opts);

// ─── Navigation model (Navigation brief §2). Also drives the drawer, footer and sitemap.
// Exactly seven items: Home, About Us, Programs, Placements, Events, Student Life, Apply Now (a button).
// A group with `link` is a link as well as a menu: clicking the label opens that page at the top, hovering it
// (or its chevron) lists the page's sections. About Us is one page; its items are that page's four parts.
export const nav = [
  { label: 'Home', href: '/', exact: true },
  {
    label: 'About Us', id: 'about', link: '/about/', match: ['/about/'],
    items: [
      { href: '/about/#about-iame', label: 'About IAME', desc: 'Story, CREST, campus', icon: 'building' },
      { href: '/about/#leadership', label: 'Leadership', desc: 'The people behind IAME', icon: 'users' },
      { href: '/about/#faculty', label: 'Faculty', desc: 'Academics and practitioners', icon: 'graduationCap' },
    ],
  },
  {
    label: 'Programs', id: 'prog', mega: true, match: ['/programmes/', '/scholarships/'],
    items: programmes.map((p) => ({ href: `/programmes/${p.slug}/`, label: p.name, desc: `${p.level === 'PG' ? 'Postgraduate' : 'Undergraduate'} · ${p.years} years · ${p.seats} seats`, isNew: p.isNew })),
    extra: [
      { href: '/programmes/', label: 'Overview and comparison', icon: 'layers' },
      { href: '/programmes/#quiz', label: 'Which programme suits me?', icon: 'compass' },
      { href: '/scholarships/', label: 'Scholarships & fee calculator', icon: 'wallet' },
    ],
  },
  { label: 'Placements', href: '/placements/' },
  { label: 'Events', href: '/events/' },
  { label: 'Student Life', href: '/student-life/' },
];

// One Apply Now button style, label and colour everywhere (brief §3). `where` is sent with the click event.
export function applyBtn({ programme = '', where = 'content', label = 'Apply Now', size = '', block = false } = {}) {
  const href = programme ? `/apply/?programme=${programme}` : '/apply/';
  return `<a class="btn btn--apply${size ? ' btn--' + size : ''}${block ? ' btn--block' : ''}" href="${href}" data-track="apply_click" data-where="${where}">${label} ${icon('arrowRight')}</a>`;
}

// Contextual "decide here" strip: placed after fees, scholarships and placement figures (brief §3).
export function applyNudge(text, { programme = '', where = 'contextual', extra = '' } = {}) {
  return `<div class="nudge"><p>${text}</p><div class="btn-row">${applyBtn({ programme, where })}${extra}</div></div>`;
}

const tagClass = (label) => 'tag tag--' + String(label).toLowerCase().replace(/[^a-z]+/g, '-');

export function activeAnnouncements(list = announcements, today = BUILD_DATE) {
  return list
    .filter((a) => (!a.start || a.start <= today) && (!a.end || a.end >= today))
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
}

function tickerItems(list) {
  return list.map((a) => {
    const style = a.color ? ` style="--tag:${esc(a.color)}"` : '';
    const text = a.link ? `<a href="${esc(a.link)}">${esc(a.text)}</a>` : `<span>${esc(a.text)}</span>`;
    return `<li class="ticker__item"><span class="${tagClass(a.label)}"${style}>${esc(a.label)}</span>${text}</li>`;
  }).join('');
}

// The live updates ticker. "hdr" sits in the header's second row on wide screens, with an Announcements link
// in the first row beside Home; "top" is the strip above the header that small screens show instead (each is
// hidden where the other shows).
function ticker(where) {
  const items = activeAnnouncements();
  return `
<div class="ticker ticker--${where}" data-ticker role="region" aria-label="Latest announcements">
  <div class="ticker__in">
    <span class="ticker__title"><i class="live-dot" aria-hidden="true"></i><span>Live updates</span></span>
    <div class="ticker__viewport" data-ticker-viewport>
      <ul class="ticker__track" data-ticker-track>${tickerItems(items)}</ul>
    </div>
    ${where === 'top' ? '<a class="ticker__all" href="/announcements/">View all</a>' : ''}
  </div>
</div>`;
}

function megaMenu(g) {
  return `
<div class="menu menu--mega" id="m-${g.id}" data-menu>
  <div class="menu__grid">
    <div class="menu__col menu__col--wide">
      <p class="menu__label">Programme pages · ${site.intakeYear} intake</p>
      <ul class="menu__progs">
        ${g.items.map((i) => `<li><a href="${i.href}"><span class="menu__pname">${esc(i.label)}${i.isNew ? ' <span class="pill pill--new">New</span>' : ''}</span><span class="menu__pdesc">${esc(i.desc)}</span></a></li>`).join('')}
      </ul>
    </div>
    <div class="menu__col menu__aside">
      <p class="menu__label">Compare and decide</p>
      ${g.extra.map((e) => `<a class="menu__extra" href="${e.href}">${icon(e.icon)}<span>${esc(e.label)}</span>${icon('arrowRight', 'ic-sm')}</a>`).join('')}
      <a class="menu__extra" href="/assets/docs/iame-brochure-2027-28.pdf" data-brochure>${icon('download')}<span>Download brochure</span>${icon('arrowRight', 'ic-sm')}</a>
    </div>
  </div>
</div>`;
}

function listMenu(g) {
  return `
<div class="menu" id="m-${g.id}" data-menu>
  <ul class="menu__list">
    ${g.items.map((i) => `<li><a href="${i.href}">${i.icon ? icon(i.icon, 'menu__ic') : ''}<span><span class="menu__pname">${esc(i.label)}</span>${i.desc ? `<span class="menu__pdesc">${esc(i.desc)}</span>` : ''}</span></a></li>`).join('')}
  </ul>
</div>`;
}

const isCurrent = (g, current) => {
  if (g.exact) return current === g.href;
  if (g.href) return current.startsWith(g.href);
  return (g.match || []).some((m) => current.startsWith(m));
};

// The one-line note in the header's second row (after the MIT Sloan header): a link to the newest programme,
// or with none marked new, to the application form.
function headerNote() {
  const fresh = programmes.find((p) => p.isNew);
  const link = fresh
    ? { href: `/programmes/${fresh.slug}/`, label: `Explore the new ${fresh.name}.` }
    : { href: '/apply/', label: `Admissions for ${site.intakeYear} are open.` };
  return `<p class="hdr__note"><a href="${link.href}">${esc(link.label)}</a></p>`;
}

// Header layout, after mitsloan.mit.edu:
//   top of the page   logo | row 1: Announcements, then the main links, small capitals, right-aligned
//                          | row 2: programme note | live updates ticker ........ Apply Now
//   once scrolled     one row: logo | note ........ menu | Apply Now
//                     The menu button swaps the note for the main links inside the bar itself (no pop-up card).
//   home page         transparent with white text over the hero until the page scrolls.
//   below 1101px      logo ... Apply Now | menu, with the ticker as a strip above it; the menu drops a
//                     full-width panel down from under the bar.
// Pages whose header starts see-through over a full-screen hero photo: white text over the home page's dark
// hero and the dark office ceiling at the top of Placements, dark text over Student Life's bright desert sky and
// over the pale haze at the top of About Us's lawn photo and the light wall in the Corporate MBA's
// and the pale wash over the Global MBA's Dubai sky.
const OVER = { '/': 'dark', '/student-life/': 'light', '/about/': 'light', '/placements/': 'dark', '/programmes/corporate-mba/': 'light', '/programmes/global-mba/': 'light' };

function header(current) {
  const onApply = current.startsWith('/apply/') || current.startsWith('/application-status/');
  const over = OVER[current];
  return `
<a class="skip" href="#main">Skip to content</a>
${ticker('top')}
<div class="critical" data-critical hidden></div>
<header class="hdr${over ? ' hdr--over' : ''}${over === 'light' ? ' hdr--light' : ''}" data-header>
  <div class="hdr__bar">
    <div class="hdr__in">
      <a class="brand hdr__logo" href="/" aria-label="IAME home">
        <img src="/assets/img/iame-logo.png" alt="" width="46" height="43">
        <span class="brand__txt"><b>IAME</b><small>Bengaluru · Est. ${site.established}</small></span>
      </a>
      <div class="hdr__main">
        <nav class="nav" id="hdr-nav" aria-label="Main">
          <a class="nav__ann" href="/announcements/"${current.startsWith('/announcements/') ? ' aria-current="page"' : ''}>Announcements</a>
          <ul class="nav__list">
            ${nav.map((g) => g.href
              ? `<li class="nav__item"><a class="nav__link${isCurrent(g, current) ? ' is-current' : ''}" href="${g.href}"${isCurrent(g, current) ? ' aria-current="page"' : ''}>${g.label}</a></li>`
              : g.link
              ? `<li class="nav__item nav__item--split has-menu" data-menu-item>
                  <a class="nav__link${isCurrent(g, current) ? ' is-current' : ''}" href="${g.link}"${current === g.link ? ' aria-current="page"' : ''}>${g.label}</a>
                  <button type="button" class="nav__caret" aria-expanded="false" aria-controls="m-${g.id}" aria-label="${g.label}: sections">${icon('chevronDown', 'ic-sm')}</button>
                  ${g.mega ? megaMenu(g) : listMenu(g)}
                </li>`
              : `<li class="nav__item has-menu" data-menu-item>
                  <button type="button" class="nav__link${isCurrent(g, current) ? ' is-current' : ''}" aria-expanded="false" aria-controls="m-${g.id}">${g.label}${icon('chevronDown', 'ic-sm')}</button>
                  ${g.mega ? megaMenu(g) : listMenu(g)}
                </li>`).join('')}
          </ul>
        </nav>
        ${headerNote()}
        <div class="hdr__acts">
          ${ticker('hdr')}
          <button type="button" class="hdr__burger" aria-expanded="false" aria-controls="hdr-nav drawer" aria-label="Open menu" data-nav-toggle>${icon('menu', 'ic-menu')}${icon('x', 'ic-x')}</button>
          <div class="hdr__cta">
            <a class="btn btn--apply btn--sm hdr__apply" href="/apply/" data-track="apply_click" data-where="header"${onApply ? ' aria-current="page"' : ''}>Apply Now</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</header>
${drawer(current)}`;
}

// Small screens: the menu panel that drops down from under the header bar.
function drawer(current) {
  return `
<div class="drawer" id="drawer" data-drawer hidden>
  <nav class="drawer__body" aria-label="Menu">
    ${nav.map((g) => g.href
      ? `<a class="drawer__link${isCurrent(g, current) ? ' is-current' : ''}" href="${g.href}"${isCurrent(g, current) ? ' aria-current="page"' : ''}>${g.label}${icon('arrowRight', 'ic-sm')}</a>`
      : `<details class="drawer__group"${isCurrent(g, current) ? ' open' : ''}><summary>${g.label}${icon('chevronDown', 'ic-sm')}</summary><ul>
          ${g.items.map((i) => `<li><a href="${i.href}">${esc(i.label)}</a></li>`).join('')}
          ${(g.extra || []).map((i) => `<li><a href="${i.href}">${esc(i.label)}</a></li>`).join('')}
        </ul></details>`).join('')}
  </nav>
  <div class="drawer__foot">
    ${applyBtn({ where: 'drawer', block: true })}
    <div class="drawer__row">
      <a class="btn btn--outline" href="${site.phoneHref}" data-track="call_click">${icon('phone')} Call</a>
      <a class="btn btn--outline" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon('whatsapp')} WhatsApp</a>
    </div>
  </div>
</div>`;
}

// The footer (after a studio-site footer): a huge faint wordmark across the top, then three columns: the logo, one line
// on who we are and the social links; the main pages as large light links; and the contact details. Hovering or
// focusing "Programs" slides in an arrow and lists the programmes one below the other beside it (on touch screens and
// small screens the list simply sits under "Programs").
function footer({ endCta = true } = {}) {
  const pages = [['/', 'Home'], ['/about/', 'About Us'], ['/programmes/', 'Programs', true], ['/placements/', 'Placements'], ['/student-life/', 'Student Life'], ['/events/', 'Events'], ['/apply/', 'Apply Now']];
  return `${endCta ? `
<section class="endcta" aria-label="Apply to IAME">
  <div class="container endcta__in">
    <p class="endcta__t">Admissions for ${site.intakeYear} are open. <span>Your seat is one form away.</span></p>
    <div class="btn-row">${applyBtn({ where: 'page_end' })}<a class="btn btn--outline" href="/assets/docs/iame-brochure-2027-28.pdf" data-brochure>${icon('download')} Brochure</a></div>
  </div>
</section>` : ''}
<footer class="ftr">
  <p class="ftr__word" aria-hidden="true">IAME Bengaluru</p>
  <div class="container">
    <div class="ftr__cols">
      <div class="ftr__brand">
        <a class="ftr__logo" href="/"><img src="/assets/img/iame-logo.png" alt="" width="46" height="43"><span>IAME Bengaluru</span></a>
        <p class="ftr__about">${esc(site.name)}. ${site.approvals.map((x) => esc(x.long)).join(' · ')}.</p>
        <div class="ftr__social">
          <a href="${site.social.instagram}" target="_blank" rel="noopener" aria-label="IAME on Instagram">${icon('instagram')}</a>
          <a href="${site.social.facebook}" target="_blank" rel="noopener" aria-label="IAME on Facebook">${icon('facebook')}</a>
          <a href="${site.social.youtube}" target="_blank" rel="noopener" aria-label="IAME on YouTube">${icon('youtube')}</a>
          <a href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat with IAME on WhatsApp" data-track="whatsapp_click">${icon('whatsapp')}</a>
        </div>
      </div>
      <nav class="ftr__nav" aria-label="Footer">
        <ul>${pages.map(([h, l, sub]) => sub
          ? `
          <li class="ftr__has-sub"><a href="${h}">${l}<span class="ftr__arrow" aria-hidden="true">${icon('arrowRight')}</span></a>
            <ul class="ftr__sub">${programmes.map((p) => `<li><a href="/programmes/${p.slug}/">${esc(p.name)}</a></li>`).join('')}</ul>
          </li>`
          : `
          <li><a href="${h}">${l}</a></li>`).join('')}
        </ul>
      </nav>
      <div class="ftr__contact">
        <p class="ftr__h">Contact</p>
        <ul>
          <li><a href="${site.phoneHref}" data-track="call_click">${site.phone}</a></li>
          <li><a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click">WhatsApp ${site.phone}</a></li>
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li>${esc(site.hours)}</li>
        </ul>
        <address>${esc(site.short)} Bengaluru<br>${esc(addressOneLine)}<br><a class="ftr__map" href="${site.mapLink}" target="_blank" rel="noopener">Open in Maps</a></address>
      </div>
    </div>
    <div class="ftr__base">
      <p>© 2026 ${site.short}, run by ${site.trust}.</p>
      <p><a href="/mandatory-disclosure/">Mandatory Disclosures</a><a href="/privacy-policy/">Privacy</a><a href="/terms/">Terms</a><a href="/sitemap/">Sitemap</a></p>
    </div>
  </div>
</footer>
<nav class="mbar" aria-label="Quick actions">
  <a href="/apply/" class="mbar__btn mbar__btn--primary" data-track="apply_click" data-where="mobile_bar" data-mbar-apply>${icon('fileText')}<span>Apply Now</span></a>
  <a href="${waLink()}" class="mbar__btn" target="_blank" rel="noopener" data-track="whatsapp_click">${icon('whatsapp')}<span>WhatsApp</span></a>
  <a href="${site.phoneHref}" class="mbar__btn" data-track="call_click">${icon('phone')}<span>Call</span></a>
</nav>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" aria-label="Chat with admissions on WhatsApp">${icon('whatsapp')}<span>Chat with admissions</span></a>
${brochureDialog()}`;
}

export function programmeOptions(selected = '', { includeUnsure = true } = {}) {
  return `<option value="">Select a programme</option>` +
    programmes.map((p) => `<option value="${p.slug}"${p.slug === selected ? ' selected' : ''}>${esc(p.name)}</option>`).join('') +
    (includeUnsure ? `<option value="not-sure">Not sure yet</option>` : '');
}

function brochureDialog() {
  return `
<dialog class="dialog" id="brochure-dialog" aria-labelledby="bd-title">
  <form class="dialog__card" data-lead-form="brochure" novalidate>
    <button type="button" class="dialog__close" data-dialog-close aria-label="Close">${icon('x')}</button>
    <p class="eyebrow">Brochure ${site.intakeYear}</p>
    <h2 class="h3" id="bd-title">Where should we send updates?</h2>
    <p class="muted small">The brochure downloads straight away. We’ll only contact you about IAME admissions.</p>
    <div class="form-grid">
      <label class="field"><span>Full name</span><input name="name" autocomplete="name" required></label>
      <label class="field"><span>Mobile number</span><input name="mobile" type="tel" inputmode="numeric" autocomplete="tel" pattern="[0-9+ ]{10,14}" required></label>
      <label class="field field--full"><span>Email <i>(optional)</i></span><input name="email" type="email" autocomplete="email"></label>
      <label class="field field--full"><span>Programme of interest</span><select name="programme">${programmeOptions()}</select></label>
    </div>
    <label class="check"><input type="checkbox" name="consent" required><span>I agree to be contacted by IAME and accept the <a href="/privacy-policy/" target="_blank">privacy policy</a>.</span></label>
    <div class="form-msg" data-form-msg role="status" aria-live="polite"></div>
    <button class="btn btn--brand btn--block" type="submit">${icon('download')} Download brochure</button>
  </form>
</dialog>`;
}

// ─── Page shell ──────────────────────────────────────────────────────────────
// bare: the page's own content only, with no header, ticker, footer, WhatsApp button or mobile action bar (the About Us
// leaders' pages, which are just a photo, the text and a back link).
// fonts: extra Google Fonts families for this page only, as a css2 query (family=…&family=…).
export function page({ path, title, description, body, scripts = [], jsonld = [], noindex = false, ogImage = '/assets/img/students-group.webp', bodyClass = '', applyProgramme = '', endCta = true, bare = false, fonts = '' }) {
  const fullTitle = path === '/' ? title : `${title} | IAME Bengaluru`;
  const orgLd = {
    '@context': 'https://schema.org', '@type': 'CollegeOrUniversity', name: site.name, alternateName: 'IAME',
    url: site.url, logo: site.url + '/assets/img/iame-logo.png', foundingDate: String(site.established),
    telephone: site.phone, email: site.email,
    address: { '@type': 'PostalAddress', streetAddress: `${site.address.line1}, ${site.address.line2}, ${site.address.line3}`, addressLocality: 'Bengaluru', postalCode: site.address.pin, addressRegion: 'Karnataka', addressCountry: 'IN' },
    sameAs: Object.values(site.social),
  };
  const lds = (path === '/' || path === '/apply/' ? [orgLd] : []).concat(jsonld);
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${site.url}${path}">`}
<meta name="theme-color" content="#0E1A2B">
<meta property="og:type" content="website">
<meta property="og:site_name" content="IAME Bengaluru">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/iame-logo.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..600&family=Literata:ital,opsz,wght@0,7..72,400;1,7..72,400&family=Montserrat:wght@400;500&family=Cormorant+Garamond:wght@500&family=Manrope:wght@700..800&family=Caveat:wght@500..700&display=swap">
${fonts ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap">\n` : ''}<link rel="stylesheet" href="${asset('/assets/css/site.css')}">
${lds.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body class="${[bodyClass, bare ? 'is-bare' : '', OVER[path] ? 'hdr-over' : ''].filter(Boolean).join(' ')}"${applyProgramme ? ` data-apply-programme="${applyProgramme}"` : ''}>
${bare ? '' : header(path)}
<main id="main" tabindex="-1">
${body}
</main>
${bare ? '' : footer({ endCta })}
<script src="${asset('/assets/js/data.js')}"></script>
<script src="${asset('/assets/js/site.js')}"></script>
${scripts.map((s) => `<script src="${asset('/assets/js/' + s)}"></script>`).join('\n')}
</body>
</html>`;
}

// ─── Shared components ──────────────────────────────────────────────────────
export function crumbs(list) {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([l, h], i) => ({ '@type': 'ListItem', position: i + 1, name: l, item: site.url + (h || '') })) };
  return {
    html: `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([l, h], i) => i < list.length - 1 ? `<li><a href="${h}">${esc(l)}</a></li>` : `<li aria-current="page">${esc(l)}</li>`).join('')}</ol></nav>`,
    ld,
  };
}

export function pageHero({ crumbs: c, eyebrow, title, lead, actions = '', aside = '', variant = '' }) {
  return `
<section class="phero${variant ? ' phero--' + variant : ''}">
  <div class="container">
    ${c ? c.html : ''}
    <div class="phero__grid${aside ? ' phero__grid--aside' : ''}">
      <div class="phero__main">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
        <h1 class="display">${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        ${actions ? `<div class="btn-row">${actions}</div>` : ''}
      </div>
      ${aside ? `<div class="phero__aside">${aside}</div>` : ''}
    </div>
  </div>
</section>`;
}

export function head({ eyebrow, title, lead, center = false, action = '', light = false, id = '' }) {
  return `
<div class="shead${center ? ' shead--center' : ''}${light ? ' shead--light' : ''}">
  <div>
    ${eyebrow ? `<p class="eyebrow${light ? ' eyebrow--light' : ''}">${eyebrow}</p>` : ''}
    <h2 class="h2"${id ? ` id="${id}"` : ''}>${title}</h2>
    ${lead ? `<p class="shead__lead">${lead}</p>` : ''}
  </div>
  ${action ? `<div class="shead__action">${action}</div>` : ''}
</div>`;
}

export function tracker(steps, { id = 'journey' } = {}) {
  return `
<ol class="tracker" id="${id}">
  ${steps.map((s, i) => `
  <li class="tracker__step">
    <span class="tracker__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <div class="tracker__body">
      <h3 class="tracker__t"><span class="sr">Step ${i + 1}: </span>${esc(s.t)}</h3>
      <p class="tracker__d">${esc(s.d)}</p>
      <p class="tracker__when">${icon('calendar', 'ic-sm')}${esc(s.when)}</p>
      ${s.link ? `<a class="tracker__link" href="${s.link}">Details<span class="sr"> about ${esc(s.t)}</span> ${icon('arrowRight', 'ic-sm')}</a>` : ''}
    </div>
  </li>`).join('')}
</ol>`;
}

export function faq(items, { id = '' } = {}) {
  return `<div class="faq"${id ? ` id="${id}"` : ''}>${items.map(([q, a], i) => `
  <details class="faq__item"${i === 0 ? ' open' : ''}>
    <summary><span>${esc(q)}</span>${icon('plus', 'faq__ic')}</summary>
    <div class="faq__a"><p>${a}</p></div>
  </details>`).join('')}</div>`;
}

export function faqLd(items) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) };
}

export function enquiryForm({ id = 'enquiry', programme = '', title = 'Request a call back', note = 'A counsellor will call you within one working day.', kind = 'enquiry' } = {}) {
  return `
<form class="card form-card" id="${id}" data-lead-form="${kind}" novalidate>
  <h3 class="h3">${title}</h3>
  <p class="muted small">${note}</p>
  <div class="form-grid">
    <label class="field"><span>Full name</span><input name="name" autocomplete="name" required></label>
    <label class="field"><span>Mobile number</span><input name="mobile" type="tel" inputmode="numeric" autocomplete="tel" pattern="[0-9+ ]{10,14}" required></label>
    <label class="field"><span>Email <i>(optional)</i></span><input name="email" type="email" autocomplete="email"></label>
    <label class="field"><span>City</span><input name="city" autocomplete="address-level2"></label>
    <label class="field field--full"><span>Programme of interest</span><select name="programme">${programmeOptions(programme)}</select></label>
  </div>
  <label class="check"><input type="checkbox" name="consent" required><span>I agree to be contacted by phone or WhatsApp and accept the <a href="/privacy-policy/">privacy policy</a>.</span></label>
  <div class="form-msg" data-form-msg role="status" aria-live="polite"></div>
  <div class="btn-row">
    <button class="btn btn--brand" type="submit">Request call back ${icon('arrowRight')}</button>
    <a class="btn btn--outline" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon('whatsapp')} WhatsApp us</a>
  </div>
</form>`;
}

export function ctaSection({ title = 'Talk to an admissions counsellor <em>today</em>', lead = 'Ask about fees, scholarships, hostel or anything else. No obligation, no spam.', programme = '' } = {}) {
  return `
<section class="section section--tint" id="enquire">
  <div class="container cta-grid">
    <div class="cta-copy">
      <p class="eyebrow">Admissions ${site.intakeYear} are open</p>
      <h2 class="h2">${title}</h2>
      <p class="shead__lead">${lead}</p>
      <div class="btn-row mt-24">${applyBtn({ programme, where: 'cta_section' })}</div>
      <ul class="cta-points">
        <li>${icon('phone')}<span><b>Call</b><a href="${site.phoneHref}" data-track="call_click">${site.phone}</a></span></li>
        <li>${icon('whatsapp')}<span><b>WhatsApp</b><a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click">Chat with admissions</a></span></li>
        <li>${icon('mail')}<span><b>Email</b><a href="mailto:${site.email}">${site.email}</a></span></li>
        <li>${icon('clock')}<span><b>Office hours</b>${site.hours}</span></li>
      </ul>
    </div>
    ${enquiryForm({ programme })}
  </div>
</section>`;
}

export function programmeCard(p, i = 0) {
  return `
<article class="pcard">
  <a class="pcard__link" href="/programmes/${p.slug}/" aria-label="${esc(p.name)}: view programme"></a>
  <div class="pcard__img"><img src="/assets/img/${p.img}" alt="" loading="lazy" width="600" height="400"></div>
  <div class="pcard__body">
    <div class="pcard__tags"><span class="pill">${p.level === 'PG' ? 'Postgraduate' : 'Undergraduate'}</span>${p.isNew ? '<span class="pill pill--new">New</span>' : ''}</div>
    <h3 class="pcard__t">${esc(p.name)}</h3>
    <p class="pcard__d">${esc(p.card)}</p>
    <dl class="pcard__facts">
      <div><dt>Duration</dt><dd>${p.years} years</dd></div>
      <div><dt>Fee from</dt><dd>₹${(p.feePerYear / 100000).toFixed(2)} L/yr</dd></div>
      <div><dt>Seats</dt><dd>${p.seats}</dd></div>
    </dl>
    <p class="pcard__elig">${icon('checkCircle', 'ic-sm')}<span><b>Eligibility:</b> ${esc(p.eligibility.short)}</span></p>
    <span class="pcard__more">Explore programme ${icon('arrowUpRight', 'ic-sm')}</span>
  </div>
</article>`;
}

// sectorIcons: an icon name per sector, shown in a tile before its heading
export function logoWall(list, { limit, bySector = false, sectorIcons = {} } = {}) {
  const items = limit ? list.slice(0, limit) : list;
  const ul = (arr) => `<ul class="logos">${arr.map(([n, f]) => `<li><img src="/assets/img/logos/${f}" alt="${esc(n)}" loading="lazy" width="200" height="80"></li>`).join('')}</ul>`;
  if (!bySector) return ul(items);
  const sectors = [...new Set(items.map((r) => r[2]))];
  return sectors.map((sec) => { const arr = items.filter((r) => r[2] === sec); return `<div class="logos-group"><p class="logos-group__h">${sectorIcons[sec] ? `<i class="logos-group__ic">${icon(sectorIcons[sec])}</i>` : ''}${esc(sec)} <span>${arr.length}</span></p>${ul(arr)}</div>`; }).join('');
}

export function noteBox(html, kind = 'info') {
  return `<div class="note note--${kind}">${icon(kind === 'warn' ? 'alert' : 'info')}<div>${html}</div></div>`;
}
