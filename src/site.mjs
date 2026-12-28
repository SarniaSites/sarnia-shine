// One file makes every page, so the header, footer and SEO tags can never drift apart. Run: npm run build
// This is wiring only. The look, the sections and the words are yours to design for this business.
import fs from 'node:fs';
import path from 'node:path';
import * as P from './pages.mjs';
import { lockup, house, icon } from './parts.mjs';

export const S = {
  url: 'https://sarniasites.github.io/sarnia-shine/',   // pages_url from the job, with the slash
  name: 'Sarnia Shine', area: 'Guernsey', type: 'LocalBusiness',   // the closest schema.org type: AutoRepair, Plumber, HairSalon ...
  tel: '+447911752110', telShow: '07911 752110', email: 'sarniashine@gmail.com', facebook: 'https://www.facebook.com/profile.php?id=61568381521911',
  address: null,   // { streetAddress, addressLocality, addressRegion: 'Guernsey', postalCode, addressCountry: 'GG' }
  hours: null,     // [{ days: ['Monday', ...], opens: '09:00', closes: '17:00' }], only if the pack gives them
  formEmail: process.env.FORM_EMAIL || 'hello@sarnia.site',   // where the form posts. Set FORM_EMAIL before npm run build to change it
 transition: 'wipe',   // fade | rise | wipe
  fonts: ['assets/fonts/gabarito.woff2', 'assets/fonts/golos.woff2'],       // files to preload, e.g. 'assets/fonts/display.woff2'
};
const V = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- helpers every page gets -------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  // <img> with two sizes. name is 'work/brakes' or 'stock/slate-valley'; expects name.webp and name-sm.webp
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '', pos = '' } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    return `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt || pos ? ` style="${vt ? `view-transition-name:pic-${vt};` : ''}${pos ? `object-position:${pos}` : ''}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const lines = (...l) => l.map((t) => `<span class="ln"><span>${t}</span></span>`).join(' ');
  return { r, to, img, lines, S, page: p };
};
// width and height straight from the WebP header, so nothing shifts while loading
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}

// ---- pages -------------------------------------------------------------------------------------
// title: under 60 characters. desc: 120 to 160. nav: label in the menu (leave out to keep it off). hero: photo to preload.
// Put each page's body in its own file under src/pages/ once it grows.
export const pages = [
  { slug: '', nav: '', title: 'House, office and oven cleaning in Guernsey | Sarnia Shine', desc: 'Aaron and Kirsty’s team clean homes and offices by the hour across Guernsey, plus ovens and end of tenancy cleans. See the prices and message for a quote.', body: P.home },
  { slug: 'house-cleaning', nav: 'Houses', title: 'House cleaning in Guernsey, £26.12 an hour | Sarnia Shine', desc: 'Weekly, fortnightly and one-off house cleaning in Guernsey from a local family company. £26.12 an hour, two-hour minimum, our own products. Ask for a quote.', hero: 'stock/parquet-living-room', service: 'House cleaning', body: P.houses },
  { slug: 'ovens', nav: 'Ovens', title: 'Oven cleaning in Guernsey, from £72 | Sarnia Shine', desc: 'Oven and hob cleaning in Guernsey. Single ovens £72, doubles £108, ranges and Agas £144. See real before and after photos and book on WhatsApp.', hero: 'work/oven-154-racks', service: 'Oven cleaning', body: P.ovens },
  { slug: 'end-of-tenancy', nav: 'End of tenancy', title: 'End of tenancy cleaning in Guernsey | Sarnia Shine', desc: 'End of tenancy cleaning in Guernsey for tenants and landlords, by the hour. Walk round a real clean room by room, then send us the date the keys are due back.', hero: 'stock/boxes-window', service: 'End of tenancy cleaning', body: P.tenancy },
  { slug: 'offices', nav: 'Offices', title: 'Office and commercial cleaning Guernsey | Sarnia Shine', desc: 'Daily office cleaning and commercial cleaning in Guernsey. Offices £28.80 an hour, commercial space £31.50, both 10% off to the end of 2027. Ask for a quote.', hero: 'stock/office-meeting-table', service: 'Office cleaning', body: P.offices },
  { slug: 'gardens-and-clearances', nav: '', more: 'Gardens and clearances', title: 'Garden work and clearances in Guernsey | Sarnia Shine', desc: 'Lawns, hedges, house and garage clearances, overgrown land and small demolition in Guernsey. Each job is priced on its own. Send us a photo to start.', hero: 'stock/hedges', service: 'Garden maintenance and clearances', body: P.gardens },
  { slug: 'about', nav: 'About', title: 'Aaron, Kirsty and the team | Sarnia Shine, Guernsey', desc: 'Sarnia Shine is Aaron and Kirsty Harvey-Angell’s family cleaning company in Guernsey, planned in October 2024. Meet them, the cleaners and the firms they work with.', body: P.about },
  { slug: 'contact', nav: 'Contact', title: 'Get a cleaning quote in Guernsey | Sarnia Shine', desc: 'WhatsApp or call Sarnia Shine on 07911 752110, or send the details of your house, oven or office for a cleaning quote in Guernsey. Common questions answered.', body: P.contact },
];

// ---- header, footer, head ----------------------------------------------------------------------
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
export const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const navItems = () => pages.filter((p) => p.nav);
const here = (p, q) => (p === q ? ' aria-current="page"' : '');

// Design these two for the business. Keep: data-header, data-menu, data-menu-open, the phone link, aria-current, and the credit.
const LIGHT = ['']; // pages with a pale hero: the header text is dark there and white everywhere else
const menuItems = () => pages.filter((p) => p.nav || p.more);
const header = (c) => `<header class="site-header${LIGHT.includes(c.page.slug) ? '' : ' lights'}" data-header><div class="wrap bar">
<a href="${c.to('')}" aria-label="${esc(S.name)}, home">${lockup()}</a>
<nav class="nav" aria-label="Main">${navItems().map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('')}</nav>
<div class="flex items-center gap-1"><a class="head-call" href="tel:${S.tel}" aria-label="Call ${S.telShow}">${icon('phone')}<span>${S.telShow}</span></a><button type="button" class="menu-btn" data-menu-open aria-expanded="false" aria-label="Open the menu">${house()}</button></div></div></header>
<div class="menu lights" data-menu role="dialog" aria-label="Menu"><i></i><i></i><i></i><i></i><div class="menu-in"><div class="menu-top">${lockup()}<button type="button" class="menu-btn" data-menu-close aria-label="Close the menu">${icon('close')}</button></div>
<nav aria-label="Menu">${[{ slug: '', nav: 'Home' }, ...menuItems()].map((q) => `<a href="${c.to(q.slug)}"${q.slug === c.page.slug ? ' aria-current="page"' : ''}>${q.nav || q.more}</a>`).join('')}</nav>
<a class="btn w-full" href="tel:${S.tel}">${icon('phone')}${S.telShow}</a></div></div>`;
const footer = (c) => `<footer class="on-ink foot lights"><div class="wrap pt-16 pb-24 md:pb-10"><div class="grid gap-10 md:grid-cols-2 lg:grid-cols-12"><div class="md:col-span-2 lg:col-span-4">${lockup()}<p class="soft mt-5 max-w-[22rem]">House, office and oven cleaning in Guernsey, from Aaron, Kirsty and the team. Closed in school holidays.</p></div>
<nav class="lg:col-span-5 grid grid-cols-[1.55fr_1fr] gap-x-6 content-start" aria-label="Footer">${menuItems().map((q) => `<a href="${c.to(q.slug)}">${q.nav || q.more}</a>`).join('')}</nav>
<div class="lg:col-span-3 flex flex-col"><a href="tel:${S.tel}"><span>${S.telShow}</span></a><a href="https://wa.me/447911752110" target="_blank" rel="noopener"><span>WhatsApp</span></a><a href="mailto:${S.email}"><span>${S.email}</span></a><a href="${S.facebook}" target="_blank" rel="noopener"><span>Facebook</span></a></div></div>
<div class="flex flex-wrap items-center justify-between gap-4 mt-12 pt-6 border-t border-white/20"><p class="text-[13px] soft">&copy; <span data-year>${new Date().getFullYear()}</span> Sarnia Shine Limited</p>${credit}</div></div></footer>
<div class="actionbar" data-actionbar><a href="tel:${S.tel}">${icon('phone')}Ring us</a><a href="https://wa.me/447911752110" target="_blank" rel="noopener">${icon('chat')}WhatsApp</a></div>`;

const jsonld = (p) => {
  const id = S.url + '#business', out = [];
  const biz = { '@type': S.type, '@id': id, name: S.name, url: S.url, image: S.url + 'images/og-image.jpg', areaServed: S.area };
  if (S.tel) biz.telephone = S.tel; if (S.email) biz.email = S.email; if (S.facebook) biz.sameAs = [S.facebook];
  if (S.address) biz.address = { '@type': 'PostalAddress', ...S.address };
  if (S.hours) biz.openingHoursSpecification = S.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  out.push(biz);
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: S.url }, { '@type': 'ListItem', position: 2, name: p.nav || p.more || p.title, item: S.url + p.slug + '/' }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out });
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + (p.og || 'images/og-image.jpg'); return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js');addEventListener('pagereveal',(e)=>{if(e.viewTransition)document.documentElement.classList.add('vt')})</script>${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(S.name)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.slug === '' && !p.base && !p.noindex ? `<link rel="preload" as="image" media="(min-width: 768px)" imagesrcset="${c.r}images/hero-room-sm.webp 1400w, ${c.r}images/hero-room.webp 2400w" imagesizes="100vw" fetchpriority="high"><link rel="preload" as="image" media="(max-width: 767px)" imagesrcset="${c.r}images/hero-room-phone-sm.webp 600w, ${c.r}images/hero-room-phone.webp 1000w" imagesizes="100vw" fetchpriority="high">` : ''}${p.hero ? `<link rel="preload" as="image" href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp ${size(`images/${p.hero}-sm.webp`)[0]}w, ${c.r}images/${p.hero}.webp ${size(`images/${p.hero}.webp`)[0]}w" imagesizes="100vw" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything --------------------------------------------------------------------------
const extra = [
  { file: 'thanks.html', slug: 'thanks', noindex: true, title: `Message sent | ${S.name}`, desc: 'Your message has been sent.', body: P.thanks },
  { file: '404.html', slug: '404', noindex: true, base: true, title: `Page not found | ${S.name}`, desc: 'That page isn’t here.', body: P.missing },
];
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-pt="${S.transition}"><head>${head(c)}</head>
<body>${p.base ? '' : '<a class="sr-only focus:not-sr-only" href="#main">Skip to content</a>'}${header(c)}<main id="main">${body}</main>${footer(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
fs.writeFileSync('.gitignore', 'node_modules/\n.DS_Store\n');
console.log(`${pages.length} pages + thanks + 404`);
