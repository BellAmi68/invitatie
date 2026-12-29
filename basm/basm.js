// Textele, plicul, scânteile și aparițiile la derulare
{
const D = window.INVITATIE, H = document.documentElement, TZ = 'Europe/Bucharest';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const zi = (s, o) => new Intl.DateTimeFormat('ro-RO', { timeZone: TZ, ...o }).format(new Date(s));
const mare = s => s[0].toUpperCase() + s.slice(1), intre = (a, b) => a + Math.random() * (b - a);
const linistit = matchMedia('(prefers-reduced-motion:reduce)').matches, miri = `${D.mireasa} & ${D.mire}`;
const cuZi = s => mare(zi(s, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));

const T = { ...D, miri, cuZi: cuZi(D.data) };
$$('[data-t]').forEach(e => { e.textContent = (T[e.dataset.t] || '').replace(/(\S)-(\S)/g, e.closest('.cuvinte') ? '$1\u2011$2' : '$&'); });
$$('#basm .text>*').forEach((e, i) => e.style.setProperty('--i', i));
$$('.linii').forEach(e => { e.innerHTML = window.LINII; });
$('.stele').innerHTML = Array.from({ length: 60 }, () => `<circle cx="${intre(0, 600)}" cy="${intre(0, 170)}" r="${intre(.5, 1.6)}" opacity="${intre(.35, 1)}"/>`).join('');

// Locul și harta
const utc = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
const leg = (t, h) => { const a = el('a', t); a.href = h; a.target = '_blank'; a.rel = 'noopener'; return a; };
const HARTA = '<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="130" fill="#e6e1c8"/><g fill="#d3d8b8"><path d="M0 0H92L70 46 0 58ZM212 130 236 78 320 66V130Z"/></g><g fill="none" stroke="#fffdf4" stroke-linecap="round"><path stroke-width="11" d="M-10 104C70 90 110 70 160 62S270 40 330 8"/><path stroke-width="6" d="M84 -10C100 30 128 48 160 62S196 104 200 140M160 62 240 140M-10 60 84 82"/></g><path fill="#660000" d="M160 64C146 44 141 37 141 28A19 19 0 0 1 179 28C179 37 174 44 160 64Z"/><circle cx="160" cy="28" r="7" fill="#F7F1E8"/></svg>';
D.momente.forEach(m => {
  const li = el('li'), unde = `${m.loc}, ${m.adresa}`, p = el('img'), h = leg('', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(unde)), l = el('div', '', 'link');
  p.src = m.poza; p.alt = '';
  if (!m.ora) { li.append(el('h3', m.titlu), p, el('p', m.curand, 'curand')); $('#momente').append(li); return; }
  h.className = 'harta'; h.innerHTML = HARTA; h.append(el('span', 'Vezi harta'));
  l.append(leg('Pune în calendar', 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: `${m.titlu}: ${miri}`, dates: `${utc(m.ora)}/${utc(+new Date(m.ora) + m.minute * 6e4)}`, location: unde, ctz: TZ })));
  li.append(el('h3', m.titlu), p, el('p', m.loc, 'loc'), el('p', m.adresa), el('p', `${cuZi(m.ora)}, ora ${zi(m.ora, { hour: '2-digit', minute: '2-digit' })}`, 'cand'), h, l); $('#momente').append(li); });

// Numărătoarea
const cadrane = [0, 1, 2, 3].map(() => { const d = el('div'), b = el('b'), s = el('span'); d.append(b, s); $('.numar').append(d); return [b, s]; });
const numara = () => { const s = Math.max(0, Math.floor((new Date(D.data) - Date.now()) / 1000));
  [[Math.floor(s / 86400), 'zi', 'zile'], [Math.floor(s / 3600) % 24, 'oră', 'ore'], [Math.floor(s / 60) % 60, 'minut', 'minute'], [s % 60, 'secundă', 'secunde']].forEach(([n, a, b], i) => { cadrane[i][0].textContent = String(n).padStart(2, '0'); cadrane[i][1].textContent = n === 1 ? a : b; }); };
setInterval(numara, 1000); numara();

// Filmarea: decupaj înalt pe telefon, lat pe calculator
const film = $('.film'), inalt = matchMedia('(max-aspect-ratio:4/5)');
const pune = () => { const f = 'fundal/felinare-' + (inalt.matches ? 'inalt' : 'lat'), p = el('img'); p.src = f + '.jpg'; p.alt = ''; film.replaceChildren(p); if (linistit) return;
  const v = el('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.poster = p.src; v.src = f + '.mp4'; film.append(v); };
pune(); inalt.addEventListener('change', pune);
let sus = true;
const reda = () => { const v = film.querySelector('video'); if (v) sus && !document.hidden ? v.play().catch(() => {}) : v.pause(); };
new IntersectionObserver(([e]) => { sus = e.isIntersecting; reda(); if (sus) deseneaza(); }).observe($('#basm'));
document.addEventListener('visibilitychange', reda);

// Scânteile: izbucnesc din plic, apoi rămân licurici în luminiș
const C = $('#scantei'), g = C.getContext('2d'), S = []; let ruleaza = 0, licurici = false, ultima = 0;
const masura = () => { const k = Math.min(devicePixelRatio || 1, 2); C.width = innerWidth * k; C.height = innerHeight * k; g.setTransform(k, 0, 0, k, 0, 0); };
masura(); addEventListener('resize', masura);
const punct = el('canvas'); punct.width = punct.height = 64; { const q = punct.getContext('2d'), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fffbe6'); r.addColorStop(.18, '#ffe7a3'); r.addColorStop(.5, '#f0b95c55'); r.addColorStop(1, '#f0b95c00'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); }
const izbucneste = (x, y, n, forta) => { for (let i = 0; i < n; i++) { const a = intre(0, 6.283), f = intre(.15, 1) * forta; S.push({ x, y, vx: Math.cos(a) * f, vy: Math.sin(a) * f - forta * .25, m: intre(5, 20), t: 0, d: intre(1.4, 3.6), f: intre(0, 6) }); } deseneaza(); };
const licurice = () => ({ x: intre(0, innerWidth), y: intre(innerHeight * .1, innerHeight), vx: intre(-9, 9), vy: intre(-20, -5), m: intre(6, 24), t: 0, d: intre(5, 11), f: intre(0, 6), l: true });
const pas = acum => {
  const dt = Math.min(.05, (acum - ultima) / 1000 || .016); ultima = acum; g.clearRect(0, 0, innerWidth, innerHeight); g.globalCompositeOperation = 'lighter';
  if (licurici && sus && S.filter(p => p.l).length < Math.min(42, innerWidth / 14)) S.push(licurice());
  for (let i = S.length - 1; i >= 0; i--) { const p = S[i]; p.t += dt; if (p.t > p.d || (p.l && !sus)) { S.splice(i, 1); continue; }
    if (!p.l) { p.vx *= 1 - 1.5 * dt; p.vy = p.vy * (1 - 1.5 * dt) + 26 * dt; } p.x += (p.vx + Math.sin(p.t * 1.7 + p.f) * 12) * dt; p.y += p.vy * dt;
    const k = p.t / p.d; g.globalAlpha = Math.min(1, k * 6) * (1 - k) * (.65 + .35 * Math.sin(p.t * 5 + p.f)); const y = p.l ? p.y - scrollY : p.y; g.drawImage(punct, p.x - p.m / 2, y - p.m / 2, p.m, p.m); }
  if (S.length || (licurici && sus)) ruleaza = requestAnimationFrame(pas); else { ruleaza = 0; g.clearRect(0, 0, innerWidth, innerHeight); }
};
function deseneaza() { if (!linistit && !ruleaza) { ultima = performance.now(); ruleaza = requestAnimationFrame(pas); } }

// Plicul
const P = $('#plic'), resto = $$('body>header,body>main,body>footer'); let ceasuri = [];
const peste = (f, ms) => ceasuri.push(setTimeout(f, ms));
const gata = () => { P.hidden = true; H.classList.remove('trece'); };
const inchide = () => { ceasuri.forEach(clearTimeout); ceasuri = []; licurici = false; S.length = 0; H.classList.remove('sosit', 'trece'); H.classList.add('asteapta'); P.classList.remove('deschis'); P.hidden = false; H.style.overflow = 'hidden'; resto.forEach(e => { e.inert = true; }); scrollTo({ top: 0, behavior: 'instant' }); P.focus({ preventScroll: true }); };
const soseste = () => { H.classList.remove('asteapta'); H.classList.add('sosit'); H.style.overflow = ''; resto.forEach(e => { e.inert = false; }); licurici = true; deseneaza(); reda(); };
const deschide = () => {
  if (P.classList.contains('deschis')) return; P.classList.add('deschis');
  if (linistit) { soseste(); peste(gata, 450); return; }
  const r = $('.pecete').getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
  H.classList.add('trece'); izbucneste(x, y, 34, 260); peste(() => izbucneste(x, y, 120, 720), 1150); peste(() => izbucneste(x, y, 90, 980), 1900);
  peste(soseste, 3150); peste(() => { P.hidden = true; }, 3200); peste(gata, 5300);
};
P.addEventListener('click', deschide);
P.addEventListener('keydown', e => { if (e.target === P && ['Enter', ' '].includes(e.key)) { e.preventDefault(); P.click(); } });
if (linistit) H.classList.add('linistit');
$('#reia').addEventListener('click', inchide); inchide();

// Apariția la derulare
if (!linistit) {
  const vede = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vazut'); vede.unobserve(e.target); } }), { rootMargin: '0px 0px -6%' });
  $$('section>:is(h2,hr,p,img,svg,figure,.cartonas,.buchet,form,.ps),.cuvinte>*,.numar>div,#momente>li,.mozaic>img,footer>p,.cer').forEach(e => { const f = [...e.parentElement.children].indexOf(e); e.classList.add('apare'); if (e.matches('.numar>div,.mozaic>img')) e.style.setProperty('--d', f * .12 + 's'); vede.observe(e); });
}
document.addEventListener('confirmat', () => { setTimeout(() => { $('#stare').scrollIntoView({ block: 'center' }); if (!linistit) izbucneste(innerWidth / 2, innerHeight * .5, 90, 620); }, 60); });

// Autorii filmărilor și fotografiilor (Pexels, licență gratuită)
const A = [['Orhan Pergel', 'charming-evening-dance-under-string-lights-32009248'], ['Agung Pandit Wiguna', 'romantic-engagement-couple-showing-ring-30190505'], ['Alexander Mass', 'romantic-outdoor-wedding-dance-at-sunset-31252870'], ['Oğuz Uğur', 'a-bride-and-groom-are-standing-in-the-grass-19211601'], ['Airam Dato-on', 'elegant-outdoor-wedding-dance-inspiration-34519848'], ['Jep Gambardella', 'couple-hugging-each-other-5106777'], ['Lino Lallone', 'dropping-a-ring-in-a-desk-with-flowers-6691052'], ['Mikhail Nilov', 'close-up-view-of-a-lighted-candle-being-blown-7707972'], ['Marian Croitoru', 'indulge-in-the-romantic-ambiance-of-an-italian-villa-adorned-with-exquisite-wedding-decor-this-stock-footage-captures-the-charm-and-elegance-of-a-dreamy-celebration-amidst-the-scenic-beau-20203962']];
$('#credite').append('Decorul din antet este generat digital. Fotografii gratuite de pe Pexels, de: '); A.forEach(([n, u], i) => $('#credite').append(i ? ', ' : '', leg(n, `https://www.pexels.com/video/${u}/`)));
}
