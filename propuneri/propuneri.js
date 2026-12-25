// Trei variante ale aceleiași invitații, comutate cu atributul data-v (a, b, c)
{
const D = window.INVITATIE, H = document.documentElement, TZ = 'Europe/Bucharest';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const zi = (s, o) => new Intl.DateTimeFormat('ro-RO', { timeZone: TZ, ...o }).format(new Date(s));
const intre = (a, b) => a + Math.random() * (b - a), linistit = matchMedia('(prefers-reduced-motion:reduce)').matches;
const miri = `${D.mireasa} & ${D.mire}`, m0 = D.momente[0], cuZi = zi(D.data, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

// Textele
const T = { ...D, miri, pentru: `Pentru ${D.invitat}`, cuZi: cuZi[0].toUpperCase() + cuZi.slice(1), ora: `ora ${zi(m0.ora, { hour: '2-digit', minute: '2-digit' })}`, unde: `${m0.loc}, ${D.oras}`,
  initiale: `${D.mireasa[0]}&${D.mire[0]}`, i1: D.mireasa[0], i2: D.mire[0], final: `${zi(D.data, { day: 'numeric', month: 'long', year: 'numeric' })}, ${D.oras}`,
  parinti: `Alături de părinții noștri, ${D.parintiMireasa}, ${D.parintiMire}` + (D.nasi ? `, și de nașii ${D.nasi}` : '') };
$$('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
D.poveste.forEach(p => $('#povesteText').append(el('p', p)));
[['Părinții miresei', D.parintiMireasa], ['Nașii noștri', D.nasi], ['Părinții mirelui', D.parintiMire]].filter(x => x[1]).forEach(([a, b]) => { const d = el('div'); d.append(el('dt', a), el('dd', b)); $('#familie').append(d); });

// Programul
const ICON = { inele: '<circle cx="24" cy="36" r="15"/><circle cx="41" cy="36" r="15"/><path d="M24 21l-5-7h10zM19 14l3-4h4l3 4"/>', biserica: '<path d="M32 4v12M27 9h10M20 30c0-8 12-14 12-14s12 6 12 14v26H20zM8 56V38l12-6M56 56V38l-12-6M5 56h54M27 56V44a5 5 0 0 1 10 0v12"/>', pahare: '<path d="M14 10l14 3-3 15a7 7 0 0 1-14-3zM18 33l-4 20M8 52l12 3M50 10l-14 3 3 15a7 7 0 0 0 14-3zM46 33l4 20M56 52l-12 3M13 18l14 3M51 18l-14 3M32 2v5"/>' };
const utc = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
const legaturi = m => { const unde = `${m.loc}, ${m.adresa}`; return [['Vezi harta', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(unde)],
  ['Pune în calendar', 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: `${m.titlu}: ${miri}`, dates: `${utc(m.ora)}/${utc(+new Date(m.ora) + m.minute * 6e4)}`, location: unde, ctz: TZ })]]
  .map(([t, h]) => { const a = el('a', t); a.href = h; a.target = '_blank'; a.rel = 'noopener'; return a; }); };
D.momente.forEach(m => { const li = el('li'), l = el('div', '', 'link'); l.append(...legaturi(m));
  li.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[m.semn] || ICON.inele}</svg>`;
  li.querySelectorAll('svg *').forEach(e => e.setAttribute('pathLength', 1));
  li.append(el('p', zi(m.ora, { hour: '2-digit', minute: '2-digit' }), 'ora'), el('h3', m.titlu), el('p', m.loc), el('p', m.adresa), l); $('#momente').append(li); });
$('[data-link]').append(...legaturi(m0));

// Numărătoarea inversă, cu secunde
const cadrane = $$('.numar').map(c => [0, 1, 2, 3].map(() => { const d = el('div'), b = el('b'), s = el('span'); d.append(b, s); c.append(d); return [b, s]; }));
const numara = () => { const s = Math.max(0, Math.floor((new Date(D.data) - Date.now()) / 1000));
  [[Math.floor(s / 86400), 'zi', 'zile'], [Math.floor(s / 3600) % 24, 'oră', 'ore'], [Math.floor(s / 60) % 60, 'minut', 'minute'], [s % 60, 'secundă', 'secunde']].forEach(([n, a, b], i) => cadrane.forEach(c => { c[i][0].textContent = n; c[i][1].textContent = n === 1 ? a : b; })); };
setInterval(numara, 1000); numara();

// Stelele din încheiere
$('.stele').innerHTML = Array.from({ length: 46 }, () => `<circle cx="${intre(0, 600)}" cy="${intre(0, 170)}" r="${intre(.5, 1.6)}" opacity="${intre(.35, 1)}"/>`).join('');

// Petale: roz și vișinii la A, foiță de aur la B și C
const CULORI = { a: [['#f7cfcb', '#d98290'], ['#fff1e8', '#e9b9a8'], ['#a83c58', '#5d1430'], ['#f6e3b4', '#b98a3c']], b: [['#f7e7bd', '#c4983f'], ['#ecd29a', '#a87a2e']] };
const petale = (unde, cate, fix, intarziere) => {
  const p = el('div', '', 'ploaie' + (fix ? ' fix' : '')), h = (fix ? innerHeight : unde.offsetHeight) + 60, gata = [], C = CULORI[H.dataset.v] || CULORI.b; p.setAttribute('aria-hidden', 'true'); unde.append(p);
  for (let i = 0; i < cate; i++) { const e = el('i'), mare = H.dataset.v === 'a' && !fix && i % 6 === 0, m = mare ? intre(48, 78) : intre(10, 20), [a, b] = C[i % C.length], dx = mare ? intre(-12, 12) : intre(-90, 90), r = intre(0, 360);
    e.style.cssText = `left:${mare ? (i % 12 ? intre(88, 98) : intre(-8, 2)) : intre(0, 98)}%;width:${m}px;height:${m * 1.2}px;background:linear-gradient(140deg,${a},${b})${mare ? ';filter:blur(5px);opacity:.8' : ''}`; p.append(e);
    gata.push(e.animate([0, .25, .5, .75, 1].map((t, k) => ({ transform: `translate(${dx * t + (k % 2 ? 26 : -14)}px,${h * t}px) rotate(${r + t * 300}deg) rotateY(${t * 540}deg)`, opacity: t === 1 ? 0 : 1 })), { duration: intre(4500, 8500), delay: intre(0, intarziere), fill: 'both' }).finished); }
  Promise.allSettled(gata).then(() => p.remove());
};

// Plicul (varianta A)
let ceasuri = [];
const peste = (f, ms) => ceasuri.push(setTimeout(f, ms)), resto = $$('body>header,body>main,body>footer');
const elibereaza = () => { $('#plic')?.remove(); H.style.overflow = ''; resto.forEach(e => { e.inert = false; }); };
const porneste = () => { H.classList.add('pornit'); if (H.dataset.v === 'a') peste(() => petale($('header.va'), 22, false, 6000), 900); };
const plic = () => {
  const P = el('div'); P.id = 'plic'; P.setAttribute('role', 'dialog'); P.setAttribute('aria-label', 'Plicul invitației');
  P.innerHTML = `<p></p><div class="corp"><div class="dos"></div><div class="scrisoare" aria-hidden="true"></div>
<svg class="buzunar" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L140 101L140 109L0 200Z" fill="#5c1735"/><path d="M300 0L160 101L160 109L300 200Z" fill="#5c1735"/><path d="M0 200L138 97Q150 88 162 97L300 200Z" fill="#702244" stroke="#b98f45"/></svg>
<svg class="clapa" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path d="M3 0H297Q299 3 295 6L162 113Q150 122 138 113L5 6Q1 3 3 0Z" fill="#7d2a4d" stroke="#b98f45"/></svg>
<button class="sigiliu" type="button" aria-label="Deschide invitația"></button></div><p class="indiciu">Atingeți sigiliul pentru a o deschide</p>`;
  P.firstChild.textContent = T.pentru; P.querySelector('.scrisoare').textContent = miri; P.querySelector('.sigiliu').textContent = T.initiale;
  document.body.append(P); H.style.overflow = 'hidden'; resto.forEach(e => { e.inert = true; }); P.tabIndex = -1; P.focus({ preventScroll: true });
  P.addEventListener('keydown', e => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); P.click(); } });
  P.addEventListener('click', () => { P.classList.add('deschis'); peste(porneste, 1800); peste(elibereaza, 2450); }, { once: true });
};

// Apariția la derulare
const arata = (s, dx, dy) => $$(s).forEach((e, i) => { e.classList.add('apare'); e.style.setProperty('--d', Math.min(i, 5) * .14 + 's'); if (dx) { e.style.setProperty('--dx', dx); e.style.setProperty('--dy', dy); } });
const vede = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vazut'); vede.unobserve(e.target); } }));
if (!linistit) { arata('.mono,.mare,#invitatie h2,#familie>div,#eael h2,#eael article,#program h2,#momente li,#poveste .pana,#poveste .numar,footer>p'); arata('#poveste figure', '-50px', '0px'); arata('#poveste h2,#povesteText p', '50px', '0px'); }

// Schimbarea variantei
const arataVarianta = v => {
  ceasuri.forEach(clearTimeout); ceasuri = []; elibereaza(); $$('.ploaie').forEach(e => e.remove());
  H.dataset.v = v; H.classList.remove('pornit'); scrollTo({ top: 0, behavior: 'instant' });
  $$('[data-alege]').forEach(b => b.setAttribute('aria-pressed', b.dataset.alege === v));
  $$('.linii').forEach(e => { e.innerHTML = v === 'b' ? window.LINII : ''; });
  FILM.inchide(); FILM.pune();
  if (linistit) return;
  H.classList.add('anim'); $$('.apare,.cer,#confirmare>img').forEach(e => { e.classList.remove('vazut'); vede.observe(e); });
  void H.offsetWidth; v === 'a' ? plic() : porneste();
};
$$('.card>*').forEach((e, i) => e.style.setProperty('--i', i));
$$('[data-alege]').forEach(b => b.addEventListener('click', () => arataVarianta(b.dataset.alege)));
$('#reia').addEventListener('click', () => arataVarianta(H.dataset.v));
$$('a[href="#confirmare"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $('#confirmare').scrollIntoView(); }));
const cap = $('header.va'); let cadru = 0;
new IntersectionObserver(([e]) => H.classList.toggle('odihna', !e.isIntersecting)).observe(cap);
addEventListener('scroll', () => { cadru ||= requestAnimationFrame(() => { cadru = 0; if (scrollY < innerHeight * 1.2) cap.style.setProperty('--y', scrollY); }); }, { passive: true });
document.addEventListener('confirmat', () => { setTimeout(() => $('#confirmare [role=status], #confirmare [aria-live]')?.scrollIntoView({ block: 'center' }), 50); if (!linistit) petale(document.body, 46, true, 1800); });
arataVarianta(['a', 'b', 'c'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'a');
}
