// Muzica: pornește la atingerea sigiliului (A) sau din buton (A, B, C). Browserele nu permit pornirea singură.
{
const M = window.INVITATIE.muzica, b = document.querySelector('#muzica');
if (M && M.fisier) {
  const a = new Audio(); a.preload = 'none'; a.loop = true; a.src = M.fisier;
  let oprita = false, ceas = 0;
  const arata = () => { const canta = !a.paused; b.setAttribute('aria-pressed', canta); b.querySelector('span').textContent = canta ? 'Oprește muzica' : 'Pornește muzica'; b.classList.toggle('mic', canta || oprita || scrollY > 160); };
  const porneste = () => { a.volume = 0; clearInterval(ceas); a.play().then(() => { ceas = setInterval(() => { a.volume = Math.min(.7, a.volume + .035); if (a.volume >= .7) clearInterval(ceas); }, 120); }).catch(arata); };
  for (const e of ['play', 'pause']) a.addEventListener(e, arata);
  a.addEventListener('error', () => { b.hidden = true; });
  b.hidden = false; b.title = M.titlu; arata();
  addEventListener('scroll', arata, { passive: true }); // după ce derulezi, rămâne doar nota
  b.addEventListener('click', () => { if (a.paused) { oprita = false; porneste(); } else { oprita = true; a.pause(); } });
  document.addEventListener('click', e => { if (e.target.closest('#plic') && a.paused && !oprita) porneste(); });
  // Se oprește când se schimbă aplicația sau fila și revine odată cu invitatul
  let ascunsa = false;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { ascunsa = !a.paused; a.pause(); } else if (ascunsa) porneste(); });
}
}
