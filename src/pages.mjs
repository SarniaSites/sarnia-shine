// The words and the sections. Each page is a function that returns its body.
import { house, house365, outline, icon } from './parts.mjs';

const WA = 'https://wa.me/447911752110', REVIEW = 'https://g.page/r/CYGBX1AR7mVnEBM/review';
const go = (href, text, attr = '') => `<a class="go" href="${href}"${attr}><span>${text}</span>${icon('arrow')}</a>`;
const ticks = (...l) => `<ul class="ticks">${l.map((t) => `<li>${house()}<span>${t}</span></li>`).join('')}</ul>`;
const quote = (text, by, cls = 'q-l') => `<figure><blockquote class="${cls}">“${text}”</blockquote><figcaption class="by soft">${by}</figcaption></figure>`;
const top = (c, { photo, vt, h1, say, pos = '50% 50%' }) => `<section class="top">${c.img(photo, '', { sizes: '100vw', eager: true, vt, pos })}<div class="wrap"><h1 data-lines>${c.lines(h1)}</h1><p>${say}</p></div><span class="cut" style="--next:#fff"></span></section>`;
const end = (c, h, p, about, wa) => `<section class="sec on-gold end overflow-hidden"><div class="wrap relative z-[1]"><h2 class="max-w-[13em]">${h}</h2><p class="lede mt-5">${p}</p><div class="btns mt-8"><a class="btn btn-ink" href="${WA}?text=${encodeURIComponent(wa)}" target="_blank" rel="noopener">${icon('chat')}WhatsApp us</a><a class="btn btn-line" href="${c.to('contact')}${about ? `?about=${about}` : ''}">Fill in the form</a></div></div>${outline()}</section>`;
const ba = (c, name, no, sizes) => `<div class="ba" data-root="${c.r}">${c.img(`work/oven-${name}-after`, `After: oven number ${no}`, { sizes })}${c.img(`work/oven-${name}-before`, `Before: oven number ${no}`, { sizes, cls: 'was' })}<b class="l">Before</b><b class="r">After</b><input type="range" min="0" max="100" value="50" aria-label="Compare before and after, oven number ${no}"><span class="knob">${house()}</span></div>`;
const row = (name, small, was, now) => `<tr><th scope="row">${name}<small>${small}</small></th><td><s>${was}</s></td><td>${now}</td></tr>`;
const thead = '<thead><tr><th scope="col"><span class="sr-only">Service</span></th><th scope="col">Normally</th><th scope="col">Now</th></tr></thead>';

const OVENS = [
  ['151-door', '151', 'Baked-on drips across the door glass', 'Door glass, last week of 2026'],
  ['138', '138', 'A local business getting ready for Christmas', 'A local business getting ready for Christmas'],
  ['126-door', '126', 'The door on a double oven', 'The door on a double oven'],
  ['135', '135', 'Worse than we expected when we opened it', 'Worse than we expected when we opened it'],
  ['151-inside', '151', 'Inside the same oven, racks and all', 'The inside, racks and all'],
];
const ROOMS = [
  ['tenancy-front-door', 'Front door', 'Stone floor, window sill and the panelled door.'],
  ['tenancy-living-room', 'Living room', 'Wood floor washed right up to the foot of the stairs.'],
  ['tenancy-kitchen', 'Kitchen', 'Tiles, worktops, cupboard doors, and the oven and hob.'],
  ['tenancy-stairs', 'Stairs', 'Every tread, both rails, and the door at the top.'],
  ['tenancy-bedroom', 'Bedroom', 'Carpet and skirting vacuumed, blinds and window done.'],
];

/* ------------------------------------------------------------------ home */
export const home = (c) => `
<section class="hero">
  <picture><source media="(max-width: 767px)" srcset="${c.r}images/hero-room-phone-sm.webp 600w, ${c.r}images/hero-room-phone.webp 1000w" sizes="100vw"><img class="settle" src="${c.r}images/hero-room.webp" srcset="${c.r}images/hero-room-sm.webp 1400w, ${c.r}images/hero-room.webp 2400w" sizes="100vw" width="2400" height="1488" alt="A tidy pale room with a black sofa, a tall plant and a vase of dried grass" fetchpriority="high"></picture>
  ${outline()}
  <div class="wrap">
    <h1 data-lines>${c.lines('Come home', 'to a clean house')}</h1>
    <p class="place">Guernsey</p>
    <p class="say">Aaron, Kirsty and their team clean homes and offices by the hour, and ovens for a set price.</p>
    <div class="btns"><a class="btn" href="${c.to('contact')}">Ask for a quote</a><a class="btn btn-line" href="tel:${c.S.tel}">${icon('phone')}Call ${c.S.telShow}</a></div>
  </div>
  <span class="cut" style="--next:#fff"></span>
</section>

<section class="sec" style="padding-top:clamp(2.5rem,5vw,4.5rem)"><div class="wrap four">
  <div class="four-head"><h2>What we clean</h2><p class="soft mt-3 min-[900px]:mt-0">Regular or one-off. We bring our own products and equipment.</p></div>
  <div class="house">
    <a class="pane" href="${c.to('house-cleaning')}">${c.img('stock/parquet-living-room', 'A bright living room with a polished parquet floor', { vt: 'homes' })}<span class="pane-text block"><h3>Houses</h3><p>Weekly, fortnightly, every four weeks, or just the once.</p><span class="more">House cleaning ${icon('arrow')}</span></span></a>
    <a class="pane" href="${c.to('ovens')}">${c.img('work/oven-154-racks', 'The clean black inside of an oven with shining racks', { vt: 'ovens' })}<span class="pane-text block"><h3>Ovens and hobs</h3><p>Single ovens £72, ranges and Agas £144.</p><span class="more">Prices and photos ${icon('arrow')}</span></span></a>
    <a class="pane" href="${c.to('end-of-tenancy')}">${c.img('stock/boxes-window', 'Packed boxes beside a window', { vt: 'tenancy' })}<span class="pane-text block"><h3>End of tenancy</h3><p>The whole place, ready to hand back.</p><span class="more">Moving out ${icon('arrow')}</span></span></a>
    <a class="pane" href="${c.to('offices')}">${c.img('stock/office-meeting-table', 'Sunlight across the floor of an empty meeting room', { vt: 'offices' })}<span class="pane-text block"><h3>Offices</h3><p>Daily cleans, or a tidy after an event.</p><span class="more">Business cleaning ${icon('arrow')}</span></span></a>
  </div>
</div></section>

<section class="sec on-ink"><div class="wrap">
  <div class="grid gap-4 lg:grid-cols-[1.55fr_1fr] lg:gap-16 lg:items-end mb-8 lg:mb-12"><h2>Every oven gets a number</h2><p class="soft">We photograph each one before we start and again when it’s done. Drag the bar across.</p></div>
  <div class="book" data-book>
    <div>${ba(c, '151-door', '151', '(min-width: 1000px) 700px, 100vw')}<p class="mt-3 md:hidden" data-book-note aria-live="polite">${OVENS[0][2]}</p></div>
    <div><div class="book-list" role="group" aria-label="Choose an oven">${OVENS.slice(0, 4).map((o, i) => `<button type="button" data-oven="${o[0]}" data-no="${o[1]}" data-note="${o[2]}" aria-pressed="${!i}"><span class="no">${o[1]}</span><span>${o[2]}</span></button>`).join('')}</div>
    <p class="mt-5">${go(c.to('ovens'), 'More ovens, and what they cost')}</p></div>
  </div>
</div></section>

<section class="sec on-gold"><div class="wrap grid gap-10 md:grid-cols-[1fr_.85fr] lg:gap-24 items-center">
  <div><h2>156 ovens in 2026. We want 365 in 2027.</h2>
  <p class="lede mt-6">Each pane in this house is one oven. The dark ones are done.</p>
  <p class="mt-4 max-w-[34rem]">£5 from every oven clean goes to charity. In 2026 that came to £780 for Margo’s Marvelous Mind. In 2027 it goes to Little Buttons Preschool, and a full house would be worth £1,825 to them.</p>
  <p class="mt-6">${go(c.to('ovens') + '#prices', 'Add yours')}</p></div>
  <div class="max-w-[270px] mx-auto w-full md:max-w-[440px]">${house365()}</div>
</div></section>

<section class="bleed">
  <div class="txt"><h2>What it costs</h2>
    <p class="mt-5 mb-8 max-w-[34rem]">Cleaning is by the hour and ovens are a set price. At the start of the month you get an invoice with your dates on it, and you pay once the last clean is done.</p>
    <table class="prices">${thead}<tbody>
      ${row('House cleaning', 'An hour, two-hour minimum', '£27.50', '£26.12')}
      ${row('End of tenancy', 'An hour', '£27.50', '£26.12')}
      ${row('Offices', 'An hour, two-hour minimum', '£32', '£28.80')}
      ${row('Commercial space', 'An hour, two-hour minimum', '£35', '£31.50')}
      ${row('Single oven', 'Doubles, ranges and hobs are on the <a class="underline underline-offset-2" href="' + c.to('ovens') + '">ovens page</a>', '£80', '£72')}
    </tbody></table></div>
  <div class="pic-side"><div class="absolute inset-0" data-wipe="right">${c.img('stock/kitchen-lemons', 'A white kitchen with a clean marble worktop and a bowl of lemons', { pos: '22% 50%' })}</div></div>
</section>

<section class="sec on-mist overflow-hidden">
  <div class="wrap flex flex-wrap items-end justify-between gap-6 mb-8 lg:mb-10"><div class="max-w-[46rem]"><h2>Tenancy clean no.&nbsp;26, room by room</h2><p class="mt-4 max-w-[34rem]">Laura and Luisa did this one. The next tenant moves into a clean, empty house.</p></div>
  <div class="arrows"><button type="button" data-rail-prev="rooms" aria-label="Previous room">${icon('left')}</button><button type="button" data-rail-next="rooms" aria-label="Next room">${icon('arrow')}</button></div></div>
  <div class="rail rooms" data-rail="rooms" tabindex="0" aria-label="Photos of each room">${ROOMS.map((r) => `<figure><div class="ph">${c.img('work/' + r[0], r[1] + ' after an end of tenancy clean', { sizes: '520px' })}</div><figcaption><strong>${r[1]}</strong><span class="soft">${r[2]}</span></figcaption></figure>`).join('')}</div>
  <div class="wrap mt-7">${go(c.to('end-of-tenancy'), 'Moving out? What we do and what it costs')}</div>
</section>

<section class="band">${c.img('stock/greyhound', 'A dog with its eyes shut, having its ears scratched', { sizes: '100vw', pos: '30% 40%' })}
  <div class="wrap sec"><div class="md:ml-[52%]">${quote('I had been worried about getting in a cleaner as we have 2 lively dogs but we were able to be matched with a dog loving cleaner', 'Kareena H.', 'q-xl')}
  <p class="mt-6">Got pets? Say so when you get in touch.</p><p class="mt-2">${go(REVIEW, 'Leave us a review', ' target="_blank" rel="noopener"')}</p></div></div></section>

<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 lg:gap-8 items-end">
  <div class="lg:col-span-5 lg:pb-6"><h2>Gardens, garages and clearances</h2>
    <p class="mt-5 mb-6 max-w-[32rem]">Hedges cut, lawns mown, sheds emptied, plots cleared. These jobs are priced one at a time, so a couple of photos on WhatsApp is the quickest way to start.</p>
    ${ticks('Lawns, hedges and planting', 'Full house and garage clearances', 'Overgrown land and small demolition')}
    <p class="mt-6">${go(c.to('gardens-and-clearances'), 'Gardens and clearances')}</p></div>
  <div class="lg:col-span-7 grid grid-cols-[1.55fr_1fr] gap-3 md:gap-4 items-end"><a class="ph block h-[clamp(260px,38vw,500px)]" href="${c.to('gardens-and-clearances')}" tabindex="-1" aria-hidden="true">${c.img('stock/hedges', '', { vt: 'gardens' })}</a><div class="ph h-[clamp(180px,26vw,340px)]"><div class="h-full" data-wipe="up">${c.img('stock/wheelbarrow', 'A wheelbarrow in long grass and flowers', { sizes: '30vw' })}</div></div></div>
</div></section>

<section class="sec on-mist"><div class="wrap grid gap-10 md:grid-cols-2 lg:gap-24 items-center">
  <div class="paned max-w-[540px] w-full mx-auto">${c.img('people/aaron-and-kirsty-panes', 'Aaron and Kirsty Harvey-Angell, who run Sarnia Shine')}</div>
  <div><h2>Aaron and Kirsty</h2>
    <p class="mt-6">We’re Guernsey born and bred, with two young children. In October 2024 we both had full-time jobs, and we decided that was the time to plan a cleaning company as well.</p>
    <p class="mt-4">Aaron’s background is bookkeeping and Kirsty’s is HR. We did the cleaning ourselves to begin with, then took on our first cleaners in January 2025.</p>
    <p class="mt-6">${go(c.to('about'), 'Meet the rest of the team')}</p></div>
</div></section>
${end(c, 'Tell us about the place', 'How many rooms, how often, and whether there’s a dog. We’ll come back with a price.', '', 'Hi, I’d like a quote for some cleaning. ')}`;

/* ------------------------------------------------------------------ houses */
export const houses = (c) => `
${top(c, { photo: 'stock/parquet-living-room', vt: 'homes', h1: 'House cleaning', say: 'Weekly, fortnightly or every four weeks. One-off and deep cleans too.' })}
<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 items-center">
  <div class="lg:col-span-6"><h2>£26.12 an hour until the end of 2027</h2>
    <p class="lede mt-6">That’s 5% off our usual £27.50. The shortest visit is two hours.</p>
    <p class="mt-4 mb-7 max-w-[34rem]">New to us and want a regular clean? Ask about the introductory rate when you get in touch.</p>
    ${ticks('We bring the products and the equipment', 'If you’d rather we used yours, just say', 'The team is fully insured', 'Need to move a clean? Give us as much notice as you can')}</div>
  <div class="lg:col-span-5 lg:col-start-8 ph h-[clamp(300px,44vw,540px)]"><div class="h-full" data-wipe="right">${c.img('stock/bedroom-lamp', 'A made bed with a lamp on the bedside table', { pos: '70% 50%' })}</div></div>
</div></section>
<section class="sec on-mist"><div class="wrap">
  <h2 class="max-w-[14em]">A regular clean, and a deep one</h2>
  <div class="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-14 mt-10">
    <div><div class="ph h-[clamp(240px,28vw,360px)] mb-6">${c.img('stock/kitchen-lemons', 'A clean marble worktop in a white kitchen', { pos: '20% 50%' })}</div><h3>Regular</h3><p class="mt-2 mb-5">Keeps on top of the house between visits.</p>${ticks('Kitchen worktops, sink and hob', 'Bathrooms and loos', 'Floors vacuumed and mopped', 'Dusting and surfaces')}</div>
    <div class="md:mt-20"><div class="ph h-[clamp(240px,28vw,360px)] mb-6">${c.img('stock/white-bathroom', 'A white bathroom with a glass shower screen')}</div><h3>Deep or one-off</h3><p class="mt-2 mb-5">For a house that has got away from you, or before people come to stay.</p>${ticks('Everything in a regular clean', 'Limescale on taps, tiles and shower screens', 'Skirting, doors and window sills', 'The jobs you tell us to start with')}</div>
  </div></div></section>
<section class="sec on-ink overflow-hidden"><div class="wrap grid gap-12 md:grid-cols-2 lg:gap-20">${quote('Love having a regular cleaner so we know who is coming, she is also great dealing with our excitable kittens', 'Helen H.', 'q-xl')}${quote('We have a regular clean with them and it’s so lovely coming home to a beautifully clean house', 'Jen B.', 'q-xl')}</div></section>
<section class="sec"><div class="wrap grid gap-12 lg:grid-cols-12 items-center">
  <div class="lg:col-span-5 ph h-[clamp(260px,36vw,460px)]"><div class="h-full" data-wipe="left">${c.img('stock/pale-room', 'A tidy room with a sofa and a tall plant', { pos: '20% 60%' })}</div></div>
  <div class="lg:col-span-6 lg:col-start-7 grid gap-9"><div><h2 class="!text-[2.1rem]">We work in term time</h2><p class="mt-3">We close for the school holidays, because a lot of the team are parents. If we do have a cleaner free in the holidays, we’ll get in touch and offer you the slot.</p></div>
  <div><h2 class="!text-[2.1rem]">Carpets and windows</h2><p class="mt-3">We work with two local firms for these. SL Carpet Cleaning does carpets and upholstery, and Aqua Window Cleaning does windows, gutters and pressure washing.</p><p class="mt-3">${go(c.to('ovens'), 'We do the oven ourselves')}</p></div></div>
</div></section>
${end(c, 'Get a price for your house', 'Tell us the number of bedrooms and bathrooms, and how often you’d like us.', 'house', 'Hi, I’d like a quote for house cleaning. ')}`;

/* ------------------------------------------------------------------ ovens */
const opt = (name, value, small, was, now, on) => `<label><input type="radio" name="${name}" value="${value}" data-was="${was}" data-now="${now}"${on ? ' checked' : ''}><span class="n">${value}${small ? `<span class="block font-sans font-normal text-[.9375rem] text-stone">${small}</span>` : ''}</span>${was ? `<s>£${was}</s><span class="now">£${now}</span>` : '<span></span><span class="now"></span>'}</label>`;
const GALLERY = [
  ['151-door', '151', 'Door glass with the drips baked on'], ['138', '138', 'A local business oven, ready for the Christmas rush'],
  ['135', '135', 'Worse than expected, same outcome'], ['126-door', '126', 'The door on a double oven'], ['133', '133', 'Stubborn, but we got the job done'],
  ['136', '136', 'Burnt-on fat across the base'], ['138-lower', '138', 'The same business, lower oven'], ['126', '126', 'Racks and runners on the double'],
];
export const ovens = (c) => `
${top(c, { photo: 'work/oven-154-racks', vt: 'ovens', h1: 'Oven and hob cleaning', say: 'Set prices, 10% off for 2027, and £5 from every oven goes to charity.', pos: '50% 60%' })}
<section class="sec" id="prices"><div class="wrap grid gap-12 lg:grid-cols-12">
  <form class="pick lg:col-span-7" data-pick>
    <h2>What have you got?</h2><p class="mt-4 mb-7">These are the 2027 prices with the 10% already off.</p>
    <fieldset><legend class="font-display font-bold text-2xl mb-3">The oven</legend>${opt('oven', 'Single oven', '', 80, 72, true)}${opt('oven', 'Single and combi', 'A single oven with a combination microwave', 100, 90)}${opt('oven', 'Double oven', '', 120, 108)}${opt('oven', 'Range or Aga', '', 160, 144)}</fieldset>
    <fieldset class="mt-9"><legend class="font-display font-bold text-2xl mb-3">And the hob?</legend>${opt('hob', 'No hob', '', 0, 0, true)}${opt('hob', 'Electric hob', '', 30, 27)}${opt('hob', 'Gas hob', '', 50, 45)}</fieldset>
    <div class="on-gold rounded p-6 md:p-8 mt-9 flex flex-wrap items-end justify-between gap-6" data-sum hidden><div aria-live="polite"><p data-what>Single oven</p><p class="font-display font-extrabold text-[3.5rem] leading-none mt-1"><span data-total>£72</span></p><p class="mt-2">Normally <span data-full>£80</span></p></div><a class="btn btn-ink" data-wa href="${WA}" target="_blank" rel="noopener">${icon('chat')}Send this on WhatsApp</a></div>
  </form>
  <div class="lg:col-span-4 lg:col-start-9"><div class="ph h-[clamp(260px,30vw,380px)]"><div class="h-full" data-wipe="right">${c.img('work/range-142', 'A grey range cooker with its doors shut, polished')}</div></div><p class="mt-3 soft">Oven no. 142, a Smeg range.</p>
    <h3 class="mt-9 mb-4">What’s included</h3>${ticks('The inside: base, sides, back and roof', 'Racks and side runners', 'Both sides of the door glass')}<p class="mt-5">Trays aren’t included, so take those out before we come.</p></div>
</div></section>
<section class="sec on-ink"><div class="wrap">
  <div class="grid gap-4 lg:grid-cols-2 lg:items-end mb-10"><h2>From the oven book</h2><p class="soft max-w-[32rem]">All real, all in Guernsey, all from the end of 2026. Tap one to slide between before and after.</p></div>
  <div class="jobs">${GALLERY.map((j) => `<button type="button" class="job" data-job="${j[0]}" data-no="${j[1]}" data-cap="${j[2]}"><span class="duo"><span>${c.img(`work/oven-${j[0]}-before`, `Oven ${j[1]} before`, { sizes: '(min-width: 1100px) 300px, 50vw' })}</span><span>${c.img(`work/oven-${j[0]}-after`, `Oven ${j[1]} after`, { sizes: '(min-width: 1100px) 300px, 50vw' })}</span></span><span class="block mt-3"><strong>No. ${j[1]}</strong><span class="block soft">${j[2]}</span></span></button>`).join('')}</div>
</div></section>
<dialog class="lb on-ink" data-lb aria-label="Before and after">${ba(c, '151-door', '151', '94vw')}<div class="lb-bar"><p data-lb-cap aria-live="polite"></p><div class="flex gap-2"><button type="button" class="lb-btn" data-lb-prev aria-label="Previous oven">${icon('left')}</button><button type="button" class="lb-btn" data-lb-next aria-label="Next oven">${icon('arrow')}</button><button type="button" class="lb-btn" data-lb-close aria-label="Close">${icon('close')}</button></div></div></dialog>
<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 items-center">
  <div class="lg:col-span-7 grid grid-cols-2 gap-3 md:gap-4 items-start"><div class="ph h-[clamp(230px,32vw,440px)]"><div class="h-full" data-wipe="left">${c.img('work/range-127', 'A range oven with the light on, clean racks and a clean base')}</div></div><div class="ph h-[clamp(230px,32vw,440px)] mt-10 md:mt-16"><div class="h-full" data-wipe="up">${c.img('work/aga-134', 'A dark green range cooker with both oven doors open')}</div></div></div>
  <div class="lg:col-span-5 lg:pl-8"><h2>Ranges are our favourites</h2><p class="mt-5">Four doors, two or three ovens and a lot of hinges. No. 127 is on the left with the light on. No. 134, the green one, came up well too.</p><div class="mt-8">${quote('To say I’m pleased with my oven clean would be an understatement- it looks brand new', 'Jo K.')}</div></div>
</div></section>
<section class="sec on-mist"><div class="wrap grid gap-10 md:grid-cols-[.7fr_1fr] lg:gap-20 items-center"><div class="max-w-[260px] w-full mx-auto md:max-w-[360px]">${house365()}</div><div><h2>£5 an oven, for Little Buttons Preschool</h2><p class="lede mt-5">We cleaned 156 ovens in 2026 and gave £780 to Margo’s Marvelous Mind.</p><p class="mt-4 max-w-[34rem]">For 2027 we’re after 365, which is one a day. Every booking puts £5 towards Little Buttons Preschool. If we fill the house, that’s £1,825.</p></div></div></section>
${end(c, 'Get your oven in the book', 'Send us a photo of it. We’ll tell you which price it is and when we can come.', 'oven', 'Hi, I’d like to book an oven clean. Here’s a photo: ')}`;

/* ------------------------------------------------------------------ end of tenancy */
export const tenancy = (c) => `
${top(c, { photo: 'stock/boxes-window', vt: 'tenancy', h1: 'End of tenancy cleaning', say: 'For tenants handing back the keys and landlords getting ready for the next ones.' })}
<section class="sec"><div class="wrap grid gap-12 lg:grid-cols-12">
  <div class="lg:col-span-6"><h2>The whole property, empty and clean</h2><p class="lede mt-6">We did 27 of these in 2026. Give us the date the keys are due back and we’ll work to that.</p>
  <p class="mt-4">It works best once your furniture is out, so we can get to the skirting, the backs of cupboards and the floor under everything.</p><p class="mt-8 mb-4 font-display font-semibold text-xl">Tell us before we start:</p>${ticks('How many bedrooms and bathrooms', 'Whether anything needs clearing out first', 'If you want the oven done too', 'How we get the keys')}</div>
  <div class="lg:col-span-5 lg:col-start-8 lg:row-span-2"><div class="ph h-[clamp(240px,28vw,360px)] mb-8"><div class="h-full" data-wipe="right">${c.img('work/oven-143-open', 'A clean oven with its door open over a wooden floor, done as part of a tenancy clean')}</div></div><table class="prices">${thead}<tbody>${row('End of tenancy clean', 'An hour', '£27.50', '£26.12')}</tbody></table>
  <p class="mt-4 soft">Need the oven done at the same time? With a tenancy clean, <a class="underline underline-offset-4" href="${c.to('ovens')}">ovens</a> are the full price, from £80 for a single.</p></div>
</div></section>
<section class="sec on-mist"><div class="wrap">
  <h2 class="max-w-[13em]">Clean no.&nbsp;26, from the front door up</h2><p class="mt-4 max-w-[34rem]">Laura and Luisa cleaned this one ready for the next tenant.</p>
  <ol class="grid gap-14 md:gap-6 mt-12">${ROOMS.map((r, i) => `<li class="grid md:grid-cols-12 gap-5 md:gap-8 items-center"><div class="ph ${i % 2 ? 'md:col-span-7 md:col-start-6 md:order-2' : 'md:col-span-7'} ${['h-[clamp(330px,40vw,520px)]', 'h-[clamp(250px,36vw,460px)]'][+(i === 1 || i === 4)]}"><div class="h-full" data-wipe="${i % 2 ? 'right' : 'left'}">${c.img('work/' + r[0], r[1] + ' after an end of tenancy clean', { pos: ['50% 80%', '50% 60%', '50% 62%', '50% 70%', '50% 60%'][i] })}</div></div><div class="${i % 2 ? 'md:col-span-4 md:col-start-1 md:row-start-1 md:text-right' : 'md:col-span-5'}"><h3 class="!text-[1.9rem]">${r[1]}</h3><p class="mt-2">${r[2]}</p></div></li>`).join('')}</ol>
</div></section>
<section class="sec on-ink"><div class="wrap grid gap-12 md:grid-cols-[1.4fr_1fr] lg:gap-20 items-start">${quote('They worked out of hours to get the property in a lovely clean state for me to move in. Communication from Kirsty was brilliant.', 'Jade O.', 'q-xl')}<div class="grid gap-10">${quote('Every corner of the house was spotless', 'Eve S.')}${quote('I was told up front how much per hour. Completely transparent and honest service.', 'Lauren H.')}</div></div></section>
<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 items-center"><div class="lg:col-span-6 ph h-[clamp(260px,34vw,440px)]"><div class="h-full" data-wipe="left">${c.img('work/hob-143', 'A black glass hob, polished, reflecting the wall tiles')}</div></div><div class="lg:col-span-5 lg:col-start-8"><h2>Left behind more than dust?</h2><p class="mt-5">We can clear the place first. Furniture and rubbish go, we sort and recycle what we can, and then the cleaners come in.</p><p class="mt-5">${go(c.to('gardens-and-clearances'), 'House and garage clearances')}</p></div></div></section>
${end(c, 'When are the keys due back?', 'Send us the date, the parish and the number of bedrooms.', 'tenancy', 'Hi, I need an end of tenancy clean. The keys are due back on ')}`;

/* ------------------------------------------------------------------ offices */
export const offices = (c) => `
${top(c, { photo: 'stock/office-meeting-table', vt: 'offices', h1: 'Office and commercial cleaning', say: 'Every day, a couple of times a week, or once after a busy one.' })}
<section class="bleed flip mt-10 lg:mt-14"><div class="txt"><h2>Two rates, both 10% off</h2><p class="mt-5 mb-8 max-w-[32rem]">The discount runs to the end of 2027. The shortest visit is two hours.</p><table class="prices">${thead}<tbody>${row('Offices', 'An hour', '£32', '£28.80')}${row('Commercial space', 'An hour', '£35', '£31.50')}</tbody></table></div><div class="pic-side"><div class="absolute inset-0" data-wipe="left">${c.img('stock/office-plants', 'A bright office with a wooden floor and tall plants')}</div></div></section>
<section class="sec on-mist"><div class="wrap grid gap-10 lg:grid-cols-12 items-center"><div class="lg:col-span-5"><h2>What we can do</h2><p class="mt-5 mb-7">Tell us when the building is empty and what matters most. We’ll set the visits around that.</p>${ticks('Daily office cleaning', 'Desks, kitchens, loos and floors', 'Clearing up after an event', 'Commercial premises, on a plan that suits the space')}</div><div class="lg:col-span-6 lg:col-start-7 ph h-[clamp(280px,40vw,520px)]"><div class="h-full" data-wipe="right">${c.img('stock/vacuum-confetti', 'A vacuum cleaner working through coloured confetti on a carpet', { pos: '50% 20%' })}</div></div></div></section>
<section class="sec on-ink relative overflow-hidden"><div class="wrap grid gap-10 md:grid-cols-[1.7fr_1fr] items-center">${quote('We have employed them to do our business premises which is completed to a high standard each time they visit', 'Victoria W.', 'q-xl')}<div class="hidden md:block w-[260px] ml-auto text-action">${outline()}</div></div></section>
<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 items-center"><div class="lg:col-span-7">${ba(c, '138', '138', '(min-width: 1000px) 700px, 100vw')}</div><div class="lg:col-span-4 lg:col-start-9"><h2>Ovens at work, too</h2><p class="mt-5">No. 138 belongs to a local business. We cleaned both ovens before the Christmas rush.</p><p class="mt-5">${go(c.to('ovens'), 'Oven prices')}</p></div></div></section>
${end(c, 'Ask us to quote for your premises', 'Tell us roughly how big it is, how many people use it and which days suit.', 'office', 'Hi, I’d like a quote for cleaning our premises. ')}`;

/* ------------------------------------------------------------------ gardens and clearances */
export const gardens = (c) => `
${top(c, { photo: 'stock/hedges', vt: 'gardens', h1: 'Gardens and clearances', say: 'Outdoor jobs, full garages and houses that need emptying. Priced one job at a time.', pos: '50% 34%' })}
<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 items-center"><div class="lg:col-span-5"><h2>Gardens</h2><p class="mt-5 mb-7">Have us back through the year, or get one big tidy-up done at the start of the season.</p>${ticks('Lawns mown and hedges trimmed', 'Planting', 'Seasonal clear-ups', 'Redesigning a garden that isn’t working')}</div><div class="lg:col-span-6 lg:col-start-7 ph h-[clamp(280px,40vw,520px)]"><div class="h-full" data-wipe="right">${c.img('stock/wheelbarrow', 'A wheelbarrow in long grass and flowers')}</div></div></div></section>
<section class="bleed on-ink"><div class="txt"><h2>Houses and garages</h2><p class="mt-5 mb-7">Moving, downsizing, or you’d just like to get the car back in the garage. We take the lot away and leave it swept.</p>${ticks('Full house and garage clearances', 'End of tenancy clearances for landlords and tenants', 'Sorted, and recycled where we can', 'A deep clean afterwards if you want one')}<p class="mt-6">${go(c.to('end-of-tenancy'), 'End of tenancy cleaning')}</p></div><div class="pic-side"><div class="absolute inset-0" data-wipe="right">${c.img('stock/boxes-window', 'Packed boxes stacked by a window', { pos: '20% 50%' })}</div></div></section>
<section class="sec on-mist"><div class="wrap grid gap-10 lg:grid-cols-12 items-center"><div class="lg:col-span-6 ph h-[clamp(260px,36vw,460px)]"><div class="h-full" data-wipe="left">${c.img('stock/strimmer', 'A gardener carrying tools through tall yellow flowers')}</div></div><div class="lg:col-span-5 lg:col-start-8"><h2>Land and small demolition</h2><p class="mt-5">We clear overgrown plots and take down small structures, then remove the debris. It leaves the ground ready for building or planting.</p><p class="mt-4">Demolition work is insured.</p></div></div></section>
${end(c, 'Send us a photo of it', 'Two or three pictures and the parish are enough to start on a price.', 'clearance', 'Hi, I’d like a price for a garden or clearance job. Here are some photos: ')}`;

/* ------------------------------------------------------------------ about */
const TEAM = ['Stefan', 'Laura', 'Anita', 'Roxy', 'Kyah', 'Jenny', 'Chloe', 'Decio', 'Steph', 'Philip', 'Tash', 'Erin', 'Gill', 'Neve', 'Lucy', 'Catia', 'Luisa', 'Gemma', 'Jess'];
export const about = (c) => `
<section class="on-ink relative" style="padding-top:calc(var(--header-h) + clamp(1.5rem,5vw,4rem))"><div class="wrap grid gap-10 md:grid-cols-2 lg:gap-20 items-center pb-24 md:pb-36"><div><h1 data-lines>${c.lines('Run by Aaron', 'and Kirsty')}</h1><p class="lede mt-6">A family cleaning company in Guernsey, started from home in October 2024.</p></div><div class="paned max-w-[520px] w-full mx-auto">${c.img('people/aaron-and-kirsty-panes', 'Aaron and Kirsty Harvey-Angell', { eager: true })}</div></div><span class="cut" style="--next:#fff"></span></section>
<section class="sec"><div class="wrap grid gap-10 lg:grid-cols-12 items-center"><div class="lg:col-span-6"><h2>How it started</h2>
  <p class="mt-6">We’re Aaron and Kirsty Harvey-Angell, Guernsey born and bred. We had two very young children and a full-time job each, so naturally we thought we’d start a business on top.</p>
  <p class="mt-4">Aaron’s background is in bookkeeping and Kirsty’s is in HR, which covers most of what goes on behind the scenes. We went out and did the cleaning ourselves at first. The first cleaners joined us in January 2025.</p>
  <p class="mt-4">In 2026 the team did 5,852 hours of cleaning. They set the hours that suit them, and we close for the school holidays so parents can be at home.</p></div>
  <div class="lg:col-span-5 lg:col-start-8 ph h-[clamp(280px,36vw,440px)]"><div class="h-full" data-wipe="right">${c.img('people/aaron-and-kirsty-out', 'Aaron and Kirsty on a sunny day out', { pos: '30% 70%' })}</div></div></div></section>
<section class="sec on-gold"><div class="wrap"><h2 class="!text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)]">The people who turn up</h2><p class="names mt-7">${TEAM.map((n) => `<span>${n}</span>`).join(' ')}</p><p class="mt-8 max-w-[34rem]">Most of them would rather not have their photo taken. You’ll meet yours on the first visit.</p></div></section>
<section class="sec"><div class="wrap grid gap-12 md:grid-cols-2 lg:gap-24"><div><h2>Local firms we work with</h2><dl class="mt-7">${[['SL Carpet Cleaning', 'Carpets and upholstery'], ['Aqua Window Cleaning', 'Windows, gutters, roofs and pressure washing'], ['Mimosa', 'Landscaping and tree surgery'], ['Valderie Construction', 'New builds and extensions'], ['Solo Solutions', 'Property maintenance']].map((p) => `<div class="py-4 border-t border-ink/20"><dt class="font-display font-semibold text-xl leading-tight">${p[0]}</dt><dd class="text-stone">${p[1]}</dd></div>`).join('')}</dl></div>
  <div><div class="ph h-[clamp(240px,28vw,360px)] mb-8">${c.img('work/oven-151-open', 'An oven with its door down after a clean')}</div><h2>Want to work with us?</h2><p class="mt-5 mb-6">The hours are flexible and we give full training. These are the things you’ll need.</p>${ticks('A full driving licence and your own car', 'The right to live and work in Guernsey')}<p class="mt-6">${go(`${WA}?text=${encodeURIComponent('Hi, I’m interested in cleaning work with Sarnia Shine. ')}`, 'Message us about work', ' target="_blank" rel="noopener"')}</p></div></div></section>
${end(c, 'Say hello', 'Message or ring and tell us what needs cleaning.', '', 'Hi Aaron and Kirsty, ')}`;

/* ------------------------------------------------------------------ contact */
const field = (id, label, html, err) => `<div class="field"><label for="${id}">${label}</label>${html}<p class="err" id="${id}-err">${err}</p></div>`;
const FAQ = [
  ['Do I need to provide cleaning products?', 'No. We bring our own products and equipment. If you’d like us to use something in particular, tell us and we’ll use that.'],
  ['Are your cleaners insured?', 'Yes, the team is fully insured.'],
  ['Can I have a regular clean?', 'Yes. Weekly, fortnightly or every four weeks, and we’ll work around your week.'],
  ['What if I need to change or cancel?', 'Let us know with as much notice as you can and we’ll find another time.'],
  ['Why have I been sent an invoice before my cleans?', 'It’s there to confirm your dates for the month. Open it and you’ll see them listed. There’s nothing to pay when it arrives.'],
  ['When do I pay?', 'After the last clean of the month. We never ask for money up front.'],
  ['When are you closed?', 'All school holidays. We’ve worked in term time only since May 2026, and the term dates are on gov.gg. If we have someone free in the holidays, we’ll contact you to offer the slot.'],
];
export const contact = (c) => `
<section class="on-ink relative overflow-hidden" style="padding-top:calc(var(--header-h) + clamp(1.5rem,5vw,4rem))"><div class="absolute inset-0">${c.img('work/oven-139-door', '', { sizes: '100vw', eager: true, cls: 'w-full h-full object-cover' })}</div><div class="absolute inset-0" style="background:linear-gradient(90deg,#14130ff2,#14130fc7 50%,#14130f8c),linear-gradient(180deg,#14130f8c,#14130f00 40%)"></div><div class="wrap relative pb-24 md:pb-32"><h1 data-lines>${c.lines('Get a quote')}</h1><p class="lede mt-5">WhatsApp is the easiest way to reach us. You can send photos on there too.</p><div class="btns mt-8"><a class="btn" href="${WA}" target="_blank" rel="noopener">${icon('chat')}WhatsApp us</a><a class="btn btn-line" href="tel:${c.S.tel}">${icon('phone')}Call ${c.S.telShow}</a></div></div><span class="cut" style="--next:#fff"></span></section>
<section class="sec"><div class="wrap grid gap-14 lg:grid-cols-12">
  <div class="lg:col-span-7"><h2>Or send us the details</h2>
  <form class="grid gap-5 mt-8" data-form action="https://formsubmit.co/${c.S.formEmail}" method="POST">
    <input type="hidden" name="_subject" value="New enquiry – Sarnia Shine (website draft)"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_next" value="${c.S.url}thanks.html"><input type="text" name="_honey" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="grid gap-5 md:grid-cols-2">${field('name', 'Your name', '<input id="name" name="name" autocomplete="name" required aria-describedby="name-err">', 'Please add your name.')}${field('phone', 'Phone', '<input id="phone" name="phone" type="tel" autocomplete="tel" required aria-describedby="phone-err">', 'Please add a number we can ring.')}</div>
    ${field('email', 'Email', '<input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-err">', 'Please check your email address.')}
    ${field('service', 'What needs cleaning?', `<select id="service" name="service" required aria-describedby="service-err"><option value="">Choose one</option>${[['House clean', 'house'], ['Oven or hob', 'oven'], ['End of tenancy clean', 'tenancy'], ['Office clean', 'office'], ['Commercial clean', ''], ['Garden work', ''], ['House or garage clearance', 'clearance'], ['Land clearance or demolition', ''], ['Something else', '']].map((o) => `<option${o[1] ? ` data-k="${o[1]}"` : ''}>${o[0]}</option>`).join('')}</select>`, 'Please choose one.')}
    ${field('message', 'About the job', '<textarea id="message" name="message" required aria-describedby="message-hint message-err"></textarea><p id="message-hint" class="soft text-[.9375rem] mt-1">The parish, the number of rooms, how often, and any pets.</p>', 'Please tell us a little about the job.')}
    <div><button class="btn w-full sm:w-auto" data-submit>Send it to us</button></div>
  </form></div>
  <div class="lg:col-span-4 lg:col-start-9"><div class="ph h-[260px] mb-7">${c.img('people/aaron-and-kirsty', 'Aaron and Kirsty, who run Sarnia Shine', { pos: '50% 20%' })}</div><h3>Aaron and Kirsty</h3>
    <dl class="mt-4 grid gap-4">${[['Phone and WhatsApp', `<a class="underline underline-offset-4" href="tel:${c.S.tel}">${c.S.telShow}</a>`], ['Email', `<a class="underline underline-offset-4" href="mailto:${c.S.email}">${c.S.email}</a>`], ['Facebook', `<a class="underline underline-offset-4" href="${c.S.facebook}" target="_blank" rel="noopener">Sarnia Shine</a>`], ['Where we work', 'Guernsey. We come to you.'], ['When we work', 'Term time. We close for school holidays.']].map((d) => `<div><dt class="soft text-[.9375rem]">${d[0]}</dt><dd class="font-display font-semibold text-xl">${d[1]}</dd></div>`).join('')}</dl></div>
</div></section>
<section class="sec on-mist"><div class="wrap grid gap-8 lg:grid-cols-12"><div class="lg:col-span-4"><h2>Questions we get asked</h2><p class="mt-5">${go(REVIEW, 'Leave us a review', ' target="_blank" rel="noopener"')}</p></div><div class="faq lg:col-span-7 lg:col-start-6">${FAQ.map((f) => `<details><summary>${f[0]}${house()}</summary><p>${f[1]}</p></details>`).join('')}</div></div></section>`;

const plain = (c, h, p, btns, art) => `<section class="on-ink min-h-[88svh] flex items-center overflow-hidden" style="padding-top:var(--header-h)"><div class="wrap grid md:grid-cols-2 gap-10 items-center py-14"><div><h1 data-lines>${c.lines(...h)}</h1><p class="lede mt-6">${p}</p><div class="btns mt-8">${btns}</div></div><div class="max-w-[220px] md:max-w-[380px] mx-auto w-full">${art}</div></div></section>`;
export const thanks = (c) => plain(c, ['Got it, thanks'], 'Your message is on its way to us. If it’s about a big job, photos on WhatsApp are a help.', `<a class="btn" href="${WA}" target="_blank" rel="noopener">${icon('chat')}Send photos</a><a class="btn btn-line" href="${c.to('')}">Back to the home page</a>`, house('art'));
export const missing = (c) => plain(c, ['This page', 'is missing'], 'The address might be old. Everything we do is on the home page.', `<a class="btn" href="${c.to('')}">Go to the home page</a><a class="btn btn-line" href="${c.to('contact')}">Contact us</a>`, house('art', 3));
