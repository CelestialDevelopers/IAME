// /brochure/: the page-turning preview of the printed brochure (after a boutique site's catalogue viewer). A back
// button, the edition and title, then the book: it starts closed with the cover centred, opens to two-page spreads
// as you turn (drag a corner, click a page or use the arrows) and ends on a contents page for the rest of the brochure
// facing a back cover that asks readers to download the full PDF. /assets/js/flipbook.js runs the book with the
// page-flip library (vendor/page-flip.js, MIT); without it the closed cover and the download button still show.
import { icon } from '../icons.mjs';
import { brochure } from '../data.mjs';
import { esc } from '../layout.mjs';

export default function brochurePage() {
  const b = brochure, pg = b.page;
  const imgPage = (p, i) => `
      <div class="fbpage${i === 0 ? ' fbpage--cover' : ''}"${i === 0 ? ' data-density="hard"' : ''}>
        <img class="fbpage__bg" src="/assets/img/${p.src}" alt="${esc(p.alt)}" width="${pg.w}" height="${pg.h}" decoding="async">
      </div>`;
  const toc = `
      <div class="fbpage fbpage--toc">
        <div class="fbpage__tocwrap">
          <span class="fbpage__eyebrow">Inside the full brochure</span>
          <h2 class="fbpage__title">${b.rest.length} more pages</h2>
          <ol class="fbpage__toc">${b.rest.map(([n, t]) => `<li><span>${n}</span>${esc(t)}</li>`).join('')}</ol>
        </div>
      </div>`;
  const back = `
      <div class="fbpage fbpage--back" data-density="hard">
        <div class="fbpage__backwrap">
          <span class="fbpage__eyebrow fbpage__eyebrow--light">IAME Bengaluru · ${esc(b.edition.replace(' Edition', ''))}</span>
          <h2 class="fbpage__covertitle">See the full brochure</h2>
          <p class="fbpage__text fbpage__text--light">This preview shows ${b.pages.length} of the brochure’s ${b.totalPages} pages. Download it to read the rest: fees, scholarships, faculty, student stories and how to apply.</p>
          <a class="fbpage__btn" href="${b.pdf}" download data-brochure data-track="brochure_book_back">Download the brochure</a>
        </div>
      </div>`;
  const body = `
<div class="bkv">
  <div class="container">
    <a class="backbtn" href="/#brochure" data-back><span class="backbtn__arrow" aria-hidden="true">←</span>Back</a>
    <header class="bkv__head">
      <p class="bk__eyebrow">${esc(b.edition)}</p>
      <h1 class="bkv__title">${esc(b.title)}</h1>
      <p class="bkv__hint">Use mouse (or tap) to drag a corner of the book</p>
    </header>
  </div>
  <div class="fb" data-flipbook>
    <div class="fb-stage">
      <div class="fb-book is-closed">${b.pages.map(imgPage).join('')}${toc}${back}
      </div>
    </div>
    <div class="fb-controls">
      <button type="button" class="fb-arrow" data-fb-prev aria-label="Previous page">${icon('chevronLeft')}</button>
      <span class="fb-count" aria-live="polite"><span data-fb-at>1</span> <i>/</i> <span data-fb-of>${b.pages.length + 2}</span></span>
      <button type="button" class="fb-arrow" data-fb-next aria-label="Next page">${icon('chevronRight')}</button>
    </div>
    <p class="fb-hint">Use arrows to discover</p>
  </div>
  <div class="dl-btn__wrap"><a class="dl-btn" href="${b.pdf}" download data-brochure data-track="brochure_book_download">${icon('download')}Download the full brochure</a></div>
</div>`;
  return [{
    path: '/brochure/',
    title: `Brochure ${b.edition.replace(' Edition', '')}`,
    description: 'Leaf through the IAME Bengaluru 2027–28 brochure: programmes, campus and placements. Download the full brochure for fees, scholarships, faculty and how to apply.',
    body,
    scripts: ['vendor/page-flip.js', 'flipbook.js'],
    ogImage: `/assets/img/${b.cover.src}`,
    endCta: false, // the page already ends on the download button
  }];
}
