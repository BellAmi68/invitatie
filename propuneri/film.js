// Filmarea din antet și panoul de tematici; lista este în fundaluri.js
window.FILM = (() => {
  const F = window.FUNDALURI, H = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const linistit = matchMedia('(prefers-reduced-motion:reduce)').matches, panou = $('#tematici'), buton = $('#fundal');
  const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
  const film = el('div'); film.className = 'film'; film.setAttribute('aria-hidden', 'true');
  const implicit = { a: 'bujori', b: 'becuri', c: 'masa' }; // până se alege o tematică
  let alegere = null, ales = '';

  // Filmarea stă pe loc cât timp antetul nu se vede
  const ecran = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }));

  const pune = () => {
    ales = alegere === null ? implicit[H.dataset.v] : alegere;
    const f = F.find(x => x.id === ales), cap = $('header.v' + H.dataset.v);
    ecran.disconnect(); film.replaceChildren();
    $$('header').forEach(e => e.classList.toggle('cuFilm', Boolean(f) && e === cap));
    $$('#tematici button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === ales));
    film.hidden = !f;
    if (!f) return;
    const poza = el('img'); poza.src = `fundal/${f.id}.jpg`; poza.alt = ''; film.append(poza);
    if (!linistit) {
      const v = el('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.poster = poza.src; v.src = `fundal/${f.id}.mp4`; film.append(v); ecran.observe(v);
    }
    cap.prepend(film);
  };
  const deschide = da => { panou.hidden = !da; buton.setAttribute('aria-expanded', da); };

  [...F, { id: '', nume: 'Fără filmare' }].forEach(f => {
    const b = el('button'), p = el(f.id ? 'img' : 'i'); b.type = 'button'; b.dataset.id = f.id;
    if (f.id) { p.src = `fundal/${f.id}.jpg`; p.alt = ''; }
    b.append(p, el('span', f.nume)); panou.append(b);
    b.addEventListener('click', () => { alegere = f.id; pune(); deschide(false); buton.focus({ preventScroll: true }); scrollTo({ top: 0 }); });
  });
  const credite = el('p', 'Filmări gratuite de pe Pexels, de: ');
  F.forEach((f, i) => { const a = el('a', f.autor); a.href = f.sursa; a.target = '_blank'; a.rel = 'noopener'; credite.append(i ? ', ' : '', a); });
  if (F.length) panou.append(credite);
  buton.addEventListener('click', () => deschide(panou.hidden));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panou.hidden) { deschide(false); buton.focus(); } });
  return { pune, inchide: () => deschide(false) };
})();
