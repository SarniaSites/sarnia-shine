// Site interactions. Small on purpose: nothing here runs on every scroll frame except the header check.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 400); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { if (!menu) return; menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) $('a,button', menu)?.focus({ preventScroll: true }); else opener?.focus({ preventScroll: true }); };
if (menu) { menu.inert = true; opener?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); }); addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; }); }

/* reveals, once each. Children of [data-stagger] get their delay from their place in the row */
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i % 6)));
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const items = $$('[data-lines],[data-rise],[data-wipe],[data-draw]').filter((el) => !el.closest('[data-rail]'));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
items.forEach((el) => io.observe(el));
// a wipe starts fully clipped, which some browsers count as "not on screen": watch its parent instead
items.filter((el) => el.hasAttribute('data-wipe')).forEach((el) => { io.unobserve(el); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(el.parentElement); });

// inside a rail, show the whole row at once: cards off to the side would otherwise stay hidden until swiped to
$$('[data-rail]').forEach((r) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { $$('[data-rise],[data-wipe],[data-draw]', r).forEach((el) => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(r));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  $$('img', rail).forEach((i) => (i.draggable = false));
});

/* map: <div data-map="https://maps.google.com/maps?q=...&output=embed" data-map-title="Map showing ..."> loads when nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => { const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; } const b = $('[data-submit]', form); if (b) { b.disabled = true; b.textContent = 'Sending'; } });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* before and after: a real range input, so it works with a mouse, a thumb or the arrow keys */
const wire = (ba) => { const r = $('input', ba); r?.addEventListener('input', () => { ba.classList.add('live'); ba.style.setProperty('--p', r.value + '%'); }); };
$$('.ba').forEach((ba) => { wire(ba); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { ba.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }).observe(ba); });
const show = (ba, name, no, sizes) => { const [now, was] = $$('img', ba); [[was, 'before', 'Before'], [now, 'after', 'After']].forEach(([im, k, w]) => { const u = `${ba.dataset.root}images/work/oven-${name}-${k}`; if (sizes) im.sizes = sizes; im.srcset = `${u}-sm.webp 640w, ${u}.webp 1200w`; im.src = `${u}.webp`; im.alt = `${w}: oven number ${no}`; }); ba.classList.remove('live'); ba.classList.add('in'); ba.style.removeProperty('--p'); const r = $('input', ba); r.value = 50; r.setAttribute('aria-label', `Compare before and after, oven number ${no}`); };
$$('[data-book]').forEach((b) => { const ba = $('.ba', b), note = $('[data-book-note]', b), btns = $$('[data-oven]', b); btns.forEach((x) => x.addEventListener('click', () => { btns.forEach((y) => y.setAttribute('aria-pressed', String(x === y))); show(ba, x.dataset.oven, x.dataset.no); if (note) note.textContent = x.dataset.note; })); });

/* the 365 panes fill once */
$$('[data-fill]').forEach((el) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { threshold: .3 }).observe(el));

/* lightbox for the oven gallery */
const lb = $('[data-lb]');
if (lb) { const ba = $('.ba', lb), cap = $('[data-lb-cap]', lb), jobs = $$('[data-job]'); let at = 0; const open = (i) => { at = (i + jobs.length) % jobs.length; const j = jobs[at]; show(ba, j.dataset.job, j.dataset.no, '94vw'); cap.textContent = `No. ${j.dataset.no}. ${j.dataset.cap}`; }; jobs.forEach((j, i) => j.addEventListener('click', () => { open(i); lb.showModal(); })); $('[data-lb-prev]', lb).addEventListener('click', () => open(at - 1)); $('[data-lb-next]', lb).addEventListener('click', () => open(at + 1)); $('[data-lb-close]', lb).addEventListener('click', () => lb.close()); lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); }); }

/* oven prices: add it up and put it in the message */
const pick = $('[data-pick]');
if (pick) { const money = (n) => '£' + n.toFixed(2).replace('.00', ''); const add = () => { const o = $('[name=oven]:checked', pick), h = $('[name=hob]:checked', pick), now = +o.dataset.now + +h.dataset.now, was = +o.dataset.was + +h.dataset.was; $('[data-total]', pick).textContent = money(now); $('[data-full]', pick).textContent = money(was); const what = o.value + (+h.dataset.now ? ' and ' + h.value.toLowerCase() : ''); $('[data-what]', pick).textContent = what; $('[data-wa]', pick).href = `https://wa.me/447911752110?text=${encodeURIComponent(`Hi, I'd like to book an oven clean: ${what.toLowerCase()} (${money(now)} on your website). When could you come?`)}`; }; pick.addEventListener('change', add); $('[data-sum]', pick).hidden = false; add(); }

/* contact form: arrive with the right service chosen */
const want = new URLSearchParams(location.search).get('about'), sel = $('select[name=service]'); if (want && sel) { const o = [...sel.options].find((x) => x.dataset.k === want); if (o) sel.value = o.value; }
