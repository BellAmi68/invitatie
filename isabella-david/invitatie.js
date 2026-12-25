{
const D = window.INVITATIE, $ = id => document.getElementById(id);
const TZ = 'Europe/Bucharest';
const zi = (s, o) => new Intl.DateTimeFormat('ro-RO', { timeZone: TZ, ...o }).format(new Date(s));
const lunga = s => zi(s, { day: 'numeric', month: 'long', year: 'numeric' });
const pune = (id, t) => { $(id).textContent = t; };
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const miri = `${D.mireasa} & ${D.mire}`;

document.title = `${miri}, invitație de nuntă`;
pune('mireasa', D.mireasa); pune('mire', D.mire); pune('oras', D.oras); pune('mesaj', D.mesaj);
const cuZi = zi(D.data, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
pune('dataMare', cuZi[0].toUpperCase() + cuZi.slice(1));
pune('povesteTitlu', D.povesteTitlu); D.poveste.forEach(p => $('povesteText').append(el('p', p)));
pune('semn', miri); pune('final', `${lunga(D.data)}, ${D.oras}`); pune('contact', D.contact); $('proba').hidden = !D.proba;
if (D.confirmarePanaLa) pune('termen', `Vă rugăm să ne răspundeți până pe ${lunga(D.confirmarePanaLa)}.`);

[['Părinții miresei', D.parintiMireasa], ['Împreună cu nașii', D.nasi], ['Părinții mirelui', D.parintiMire]]
  .filter(x => x[1]).forEach(([a, b]) => { const d = el('div'); d.append(el('dt', a), el('dd', b)); $('familie').append(d); });

// Program: pictogramă, oră, loc, hartă, calendar
const ICON = {
  inele: '<circle cx="24" cy="36" r="15"/><circle cx="41" cy="36" r="15"/><path d="M24 21l-5-7h10zM19 14l3-4h4l3 4"/>',
  biserica: '<path d="M32 4v12M27 9h10M20 30c0-8 12-14 12-14s12 6 12 14v26H20zM8 56V38l12-6M56 56V38l-12-6M5 56h54M27 56V44a5 5 0 0 1 10 0v12"/>',
  pahare: '<path d="M14 10l14 3-3 15a7 7 0 0 1-14-3zM18 33l-4 20M8 52l12 3M50 10l-14 3 3 15a7 7 0 0 0 14-3zM46 33l4 20M56 52l-12 3M13 18l14 3M51 18l-14 3M32 2v5"/>' };
const utc = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
D.momente.forEach(m => {
  const li = el('li'), l = el('div', '', 'link'), unde = `${m.loc}, ${m.adresa}`;
  li.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[m.semn] || ICON.inele}</svg>`;
  const link = (t, h) => { const a = el('a', t); a.href = h; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', `${t}: ${m.titlu}`); l.append(a); };
  link('Vezi harta', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(unde));
  link('Pune în calendar', 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: `${m.titlu}: ${miri}`, dates: `${utc(m.ora)}/${utc(+new Date(m.ora) + m.minute * 6e4)}`, location: unde, ctz: TZ }));
  li.append(el('p', zi(m.ora, { hour: '2-digit', minute: '2-digit' }), 'ora'), el('h3', m.titlu), el('p', m.loc), el('p', m.adresa), l);
  $('momente').append(li);
});

// Numărătoarea inversă (în română: „20 de zile”, dar „19 zile”)
const forma = (n, unu, multe) => n === 1 ? unu : (n % 100 === 0 && n) || n % 100 > 19 ? 'de ' + multe : multe;
let ceas;
const numara = () => {
  const m = Math.floor((new Date(D.data) - Date.now()) / 6e4), c = $('numar'); c.replaceChildren();
  if (m <= 0) { c.append(el('p', 'Ziua cea mare a sosit!', 'gata')); clearInterval(ceas); return; }
  [[Math.floor(m / 1440), 'zi', 'zile'], [Math.floor(m / 60) % 24, 'oră', 'ore'], [m % 60, 'minut', 'minute']]
    .forEach(([n, a, b]) => { const d = el('div'); d.append(el('b', String(n)), forma(n, a, b)); c.append(d); });
};
ceas = setInterval(numara, 2e4); numara();

// Formularul
const F = $('formular');
for (const id of ['meniu', 'meniu2']) D.meniuri.forEach(x => $(id).append(el('option', x)));
const potrivire = () => {
  $('detalii').hidden = $('participaNu').checked;
  const doi = $('adulti').value === '2';
  F.querySelectorAll('.doi').forEach(e => { e.hidden = !doi; });
  if (!D.meniuri.length) for (const id of ['meniu', 'meniu2']) $(id).parentElement.hidden = true;
  pune('etMeniu', doi ? 'Meniul primei persoane' : 'Meniul preferat');
  $('blocCazare').hidden = !D.cazare;
};
F.addEventListener('change', potrivire); potrivire();
$('nume').addEventListener('input', () => $('nume').removeAttribute('aria-invalid'));
if (D.confirmarePanaLa && Date.now() > new Date(D.confirmarePanaLa)) pune('termen', 'Termenul de confirmare a trecut. Vă rugăm să ne contactați direct.');

F.addEventListener('submit', async e => {
  e.preventDefault();
  if (!$('nume').value.trim()) { $('nume').setAttribute('aria-invalid', 'true'); $('nume').focus(); pune('stare', 'Vă rugăm să completați numele.'); return; }
  const d = Object.fromEntries(new FormData(F)), vin = d.participa === 'Da';
  if (!vin) for (const k of ['adulti', 'copii', 'partener', 'meniu', 'meniu2', 'cazare']) d[k] = '';
  if (d.adulti !== '2') d.partener = d.meniu2 = '';
  if (!D.cazare) d.cazare = '';
  if (!D.adresaConfirmari) { pune('stare', 'Formularul e în regim de probă: răspunsul nu a fost trimis.'); if (vin) document.dispatchEvent(new Event('confirmat')); return; }
  $('trimite').disabled = true; pune('stare', 'Se trimite…');
  try {
    const r = await fetch(D.adresaConfirmari, { method: 'POST', body: new URLSearchParams(d) });
    if (!(await r.json()).ok) throw 0;
    F.reset(); potrivire();
    pune('stare', vin ? 'Mulțumim! Am primit confirmarea și abia așteptăm să vă vedem.' : 'Mulțumim că ne-ați anunțat. Ne veți lipsi!');
    if (vin) document.dispatchEvent(new Event('confirmat'));
  } catch { pune('stare', 'Răspunsul nu a putut fi trimis. Verificați conexiunea și încercați din nou.'); }
  $('trimite').disabled = false;
});
}
