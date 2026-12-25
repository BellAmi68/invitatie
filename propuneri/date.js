// ─────────────────────────────────────────────────────────────
// TOATE DATELE INVITAȚIEI SUNT AICI. Modifici doar textele dintre ghilimele.
// Orele se scriu AAAA-LL-ZZTHH:MM:00+03:00 (ora României: +03:00 vara, +02:00 iarna).
// ─────────────────────────────────────────────────────────────
window.INVITATIE = {
  proba: true,               // true = arată nota „versiune în lucru”. Pune false la final.
  invitat: "familia Popescu", // EXEMPLU; pe site va veni din linkul fiecărui invitat
  ea: "Am spus „da” imediat. La flori m-am gândit ceva mai mult.",      // text de probă
  el: "Am promis că învăț să dansez până în iulie. Veniți să vedeți.", // text de probă
  mireasa: "Isabella",
  mire: "David",
  oras: "Iași, România",
  data: "2027-07-18T18:00:00+03:00",

  mesaj: "Cu inimile pline de bucurie, vă invităm să fiți alături de noi în ziua în care ne spunem „Da”.",
  nasi: "",                  // gol = nu apare
  parintiMireasa: "Marta și Adrian",
  parintiMire: "Cristina și Gabriel",

  povesteTitlu: "Povestea noastră începe un nou capitol",
  poveste: [
    "Unele zile le aștepți cu nerăbdare și le ții minte toată viața. Pentru noi, aceasta este una dintre ele.",
    "Ne dorim să o trăim înconjurați de oamenii care ne-au crescut, ne-au sfătuit și ne-au făcut să râdem. Adică de voi."
  ],

  // Harta caută „loc, adresa”. „semn” poate fi: inele, biserica, pahare.
  momente: [
    { titlu: "Sărbătoarea nunții", semn: "pahare", ora: "2027-07-18T18:00:00+03:00", minute: 540, loc: "Diamond Ballroom", adresa: "Comuna Mogoșești, 707335, județul Iași" }
  ],

  confirmarePanaLa: "",      // ex. "2027-06-18T23:59:00+03:00"; gol = nu apare
  cazare: true,              // false = ascunde întrebarea despre cazare
  meniuri: [],               // ex. ["Meniu standard", "Meniu vegetarian"]; gol = întrebarea nu apare
  contact: "",               // opțional, ex. "Isabella, 07xx xxx xxx" (va fi public!)

  // Adresa scriptului Google care salvează confirmările (vezi README.md, în folderul principal).
  // Cât timp e goală, formularul merge doar de probă și nu trimite nimic.
  adresaConfirmari: ""
};
