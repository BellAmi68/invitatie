// Animațiile invitației. Cine are „Reducere mișcare” pornit pe telefon vede varianta statică.
{
const H = document.documentElement, D = window.INVITATIE;
if (matchMedia('(prefers-reduced-motion:reduce)').matches) H.classList.remove('acoperit');
else {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const intre = (a, b) => a + Math.random() * (b - a);
  H.classList.add('anim');

  // Petale care cad o singură dată, apoi dispar
  const CULORI = [['#f7cfcb', '#d98290'], ['#fff1e8', '#e9b9a8'], ['#a83c58', '#5d1430'], ['#f8cfa0', '#db864c']];
  const petale = (unde, cate, fix, intarziere) => {
    const p = document.createElement('div'); p.className = 'ploaie' + (fix ? ' fix' : ''); p.setAttribute('aria-hidden', 'true'); unde.append(p);
    const h = (fix ? innerHeight : unde.offsetHeight) + 60, gata = [];
    for (let i = 0; i < cate; i++) {
      const e = document.createElement('i'), m = intre(11, 21), [a, b] = CULORI[i % 4], dx = intre(-90, 90), r = intre(0, 360);
      e.style.cssText = `left:${intre(0, 98)}%;width:${m}px;height:${m * 1.2}px;background:linear-gradient(140deg,${a},${b})`;
      p.append(e);
      const pas = [0, .25, .5, .75, 1].map((t, k) => ({ transform: `translate(${dx * t + (k % 2 ? 26 : -14)}px,${h * t}px) rotate(${r + t * 300}deg) rotateY(${t * 540}deg)`, opacity: t === 1 ? 0 : 1 }));
      gata.push(e.animate(pas, { duration: intre(4500, 8500), delay: intre(0, intarziere), fill: 'both' }).finished);
    }
    Promise.allSettled(gata).then(() => p.remove());
  };

  // Coperta
  $$('.card>*').forEach((e, i) => e.style.setProperty('--i', i));
  const porneste = () => { H.classList.add('pornit'); setTimeout(() => petale($('header'), 22, false, 6000), 900); };

  // Plicul
  if (H.classList.contains('acoperit')) {
    const P = document.createElement('div'), resto = $$('body>header,body>nav,body>main,body>footer');
    P.id = 'plic'; P.setAttribute('role', 'dialog'); P.setAttribute('aria-modal', 'true'); P.setAttribute('aria-label', 'Plicul invitației');
    P.innerHTML = `<p>Aveți o invitație</p><div class="corp"><div class="dos"></div><div class="scrisoare" aria-hidden="true"></div>
<svg class="buzunar" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L140 101L140 109L0 200Z" fill="#5c1735"/><path d="M300 0L160 101L160 109L300 200Z" fill="#5c1735"/><path d="M0 200L138 97Q150 88 162 97L300 200Z" fill="#702244" stroke="#8d3a5c"/></svg>
<svg class="clapa" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path d="M3 0H297Q299 3 295 6L162 113Q150 122 138 113L5 6Q1 3 3 0Z" fill="#7d2a4d" stroke="#a04f70"/></svg>
<button class="sigiliu" type="button" aria-label="Deschide invitația"></button></div><p class="indiciu">Atingeți sigiliul pentru a o deschide</p>`;
    P.querySelector('.scrisoare').textContent = `${D.mireasa} & ${D.mire}`;
    P.querySelector('.sigiliu').textContent = `${D.mireasa[0]}&${D.mire[0]}`;
    document.body.append(P); H.classList.remove('acoperit');
    H.style.overflow = 'hidden'; resto.forEach(e => { e.inert = true; });
    P.tabIndex = -1; P.focus({ preventScroll: true });
    P.addEventListener('keydown', e => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); P.click(); } });
    P.addEventListener('click', () => {
      try { sessionStorage.plicDeschis = 1; } catch {}
      P.classList.add('deschis');
      setTimeout(porneste, 1800);
      setTimeout(() => { P.remove(); H.style.overflow = ''; resto.forEach(e => { e.inert = false; }); }, 2450);
    }, { once: true });
  } else porneste();

  // Apariția la derulare
  $$('#momente svg *').forEach(e => e.setAttribute('pathLength', '1'));
  const arata = (s, dx, dy) => $$(s).forEach((e, i) => { e.classList.add('apare'); e.style.setProperty('--d', Math.min(i, 5) * .14 + 's'); if (dx) e.style.setProperty('--dx', dx); if (dy) e.style.setProperty('--dy', dy); });
  arata('.mare,#familie>div,#program h2,#momente li,#numar,form,footer>p'); arata('#povesteTitlu', '-50px', '0px'); arata('#povesteText p', '50px', '0px');
  const vede = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vazut'); vede.unobserve(e.target); } }));
  $$('.apare,#confirmare>img').forEach(e => vede.observe(e));

  // Florile se mișcă mai încet decât pagina; stau pe loc când nu se văd
  const cap = $('header'); let cadru = 0;
  new IntersectionObserver(([e]) => H.classList.toggle('odihna', !e.isIntersecting)).observe(cap);
  addEventListener('scroll', () => { cadru ||= requestAnimationFrame(() => { cadru = 0; if (scrollY < cap.offsetHeight) cap.style.setProperty('--y', scrollY); }); }, { passive: true });

  document.addEventListener('confirmat', () => petale(document.body, 46, true, 1800));
}
}
