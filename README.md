# Invitații

Mini-site pentru `invitatii.aisucces.ro`. Fiecare invitație stă în folderul ei; `index.html` din folderul principal trimite acum la `isabella-david/`.

Pagină statică (HTML, CSS, JS), fără build. **Toate datele se schimbă în `isabella-david/date.js`.**

## Confirmările în Google Sheet
1. Creează un Google Sheet gol și privat, apoi deschide Extensii > Apps Script.
2. Lipește conținutul din `confirmari-google-sheet.txt` și salvează.
3. Implementează > Implementare nouă > Aplicație web. Se execută ca: tu. Acces: oricine. Autorizează.
4. Copiază adresa care se termină în `/exec` în `isabella-david/date.js`, la `adresaConfirmari`.
5. Trimite o confirmare de probă și verifică rândul din Sheet.

Dacă cineva răspunde de două ori, apar două rânduri; contează ultimul.

## Publicarea pe GitHub Pages
1. Settings > Pages > Deploy from a branch > `main`, folderul `/`.
2. În cPanel, la Zone Editor: CNAME `invitatii` către `bellami68.github.io`.
3. După ce GitHub verifică domeniul, Settings > Pages > Enforce HTTPS.

Repo-ul și pagina sunt publice: nu pune aici lista de invitați sau telefoane.

Ilustrațiile sunt originale. Fonturile (Pinyon Script, Cormorant, Mulish) au licență SIL OFL.

## Propuneri de design

`propuneri/` conține trei variante ale invitației, pe aceeași pagină (`#a`, `#b`, `#c`), pentru alegere. Nu este legată de pagina publicată, iar formularul din ea nu trimite nimic.
