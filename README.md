# Invitație de nuntă

Pagină statică (HTML, CSS, JS), fără build. **Toate datele se schimbă în `date.js`.**

## Confirmările în Google Sheet
1. Creează un Google Sheet gol și privat, apoi deschide Extensii > Apps Script.
2. Lipește conținutul din `confirmari-google-sheet.txt` și salvează.
3. Implementează > Implementare nouă > Aplicație web. Se execută ca: tu. Acces: oricine. Autorizează.
4. Copiază adresa care se termină în `/exec` în `date.js`, la `adresaConfirmari`.
5. Trimite o confirmare de probă și verifică rândul din Sheet.

Dacă cineva răspunde de două ori, apar două rânduri; contează ultimul.

## Publicarea pe GitHub Pages
1. Settings > Pages > Deploy from a branch > `main`, folderul `/`.
2. În cPanel, la Zone Editor: CNAME `isabella` către `bellami68.github.io`.
3. Settings > Pages > Custom domain: `isabella.aisucces.ro`, apoi bifează Enforce HTTPS.
4. Dacă alegi alt subdomeniu, schimbă și adresa `og:image` din `index.html`.

Repo-ul și pagina sunt publice: nu pune aici lista de invitați sau telefoane.

Ilustrațiile sunt originale. Fonturile (Pinyon Script, Cormorant, Mulish) au licență SIL OFL.
