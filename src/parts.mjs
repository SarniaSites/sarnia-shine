// The drawn parts: the logo (traced from the profile picture), the four-pane house, icons.
import fs from 'node:fs';
const L = JSON.parse(fs.readFileSync(new URL('./logo.json', import.meta.url)));

// The house from the logo. ink = panes, gold = the little gold details
export const mark = (cls = '') => `<svg class="${cls}" viewBox="0 0 ${L.panes.w} ${L.panes.h}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${L.panes.d}"/><path class="gold" fill-rule="evenodd" d="${L.gold.d}"/></svg>`;
export const word = (cls = '') => `<svg class="${cls}" viewBox="0 0 ${L.word.w} 420" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${L.word.d}"/><path class="tag" fill-rule="evenodd" transform="translate(${(L.word.w - L.tag.w) / 2} 290)" d="${L.tag.d}"/></svg>`;
export const lockup = () => `<span class="logo">${mark('logo-mark')}${word('logo-word')}</span>`;

// The same house reduced to four plain panes. Coordinates measured from the logo (646 by 630)
export const PANES = ['0,225 306,0 306,330 67,330 67,283 0,283', '340,0 646,225 646,283 579,283 579,330 340,330', '67,364 306,364 306,630 67,630', '340,364 579,364 579,630 340,630'];
export const house = (cls = '', missing = -1) => `<svg class="${cls}" viewBox="0 0 646 630" aria-hidden="true">${PANES.map((p, i) => `<polygon points="${p}"${i === missing ? ' class="gone"' : ''}/>`).join('')}</svg>`;
export const outline = (cls = '') => `<svg class="linehouse ${cls}" viewBox="-4 -4 654 638" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true" data-draw>${PANES.map((p, i) => `<path pathLength="1" style="--i:${i}" d="M${p.split(' ').join('L')}Z"/>`).join('')}</svg>`;

// A house built from exactly 365 panes, one for every oven they want to clean in 2027. The first 156 are filled: that is 2026
export const house365 = () => {
  const rows = []; for (let w = 1; w <= 21; w += 2) rows.push(w); rows.push(23); for (let i = 0; i < 13; i++) rows.push(17);
  const total = rows.reduce((a, b) => a + b, 0); if (total !== 365) throw new Error('panes: ' + total);
  let n = 0; const out = [];
  for (let r = rows.length - 1; r >= 0; r--) for (let c = 0; c < rows[r]; c++) { n++; out.push(`<rect x="${((23 - rows[r]) / 2 + c) * 10 + 1}" y="${r * 10 + 1}" width="8" height="8"${n <= 156 ? ` class="done" style="--n:${n}"` : ''}/>`); }
  return `<svg class="year" viewBox="0 0 230 250" role="img" aria-label="A house made of 365 small window panes. 156 are filled in, one for each oven cleaned in 2026." data-fill>${out.join('')}</svg>`;
};

const I = {
  phone: '<path d="M6.6 3.5 9 3l2 5-2.300 1.700a12 12 0 0 0 5.600 5.600L16 13l5 2-.5 2.400A3.500 3.500 0 0 1 17 20.500 14.500 14.500 0 0 1 3.500 7a3.500 3.500 0 0 1 3.100-3.500Z"/>',
  chat: '<path d="M4 20l1.300-4.200A8.300 8.300 0 1 1 8.500 19L4 20Z"/><path d="M9 10.500h6M9 13.500h4"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>', left: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
};
export const icon = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[n]}</svg>`;
