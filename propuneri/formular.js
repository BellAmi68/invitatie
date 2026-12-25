// Formularul de confirmare (aceeași logică precum pe site)
{
const D = window.INVITATIE, $ = id => document.getElementById(id);
const pune = (id, t) => { $(id).textContent = t; };
const el = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };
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
