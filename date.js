// ─────────────────────────────────────────────────────────────
// TOATE DATELE INVITAȚIEI SUNT AICI. Modifici doar textele dintre ghilimele.
// Orele se scriu AAAA-LL-ZZTHH:MM:00+03:00 (ora României: +03:00 vara, +02:00 iarna).
// ─────────────────────────────────────────────────────────────
window.INVITATIE = {
  proba: true,               // true = arată nota „date provizorii”. Pune false la final.
  mireasa: "Isabella",
  mire: "Mirele",
  oras: "Orașul, România",
  data: "2027-09-11T14:00:00+03:00",

  mesaj: "Cu inimile pline de bucurie, vă invităm să fiți alături de noi în ziua în care ne spunem „Da”.",
  nasi: "Numele nașilor",
  parintiMireasa: "Numele părinților miresei",
  parintiMire: "Numele părinților mirelui",

  povesteTitlu: "Povestea noastră începe un nou capitol",
  poveste: [
    "Unele zile le aștepți cu nerăbdare și le ții minte toată viața. Pentru noi, aceasta este una dintre ele.",
    "Ne dorim să o trăim înconjurați de oamenii care ne-au crescut, ne-au sfătuit și ne-au făcut să râdem. Adică de voi."
  ],

  // Harta se deschide după câmpul „adresa”.
  momente: [
    { titlu: "Cununia civilă",    ora: "2027-09-11T14:00:00+03:00", minute: 45,  loc: "Locul cununiei civile", adresa: "Strada și numărul, orașul" },
    { titlu: "Cununia religioasă", ora: "2027-09-11T16:00:00+03:00", minute: 60,  loc: "Numele bisericii",      adresa: "Strada și numărul, orașul" },
    { titlu: "Petrecerea",        ora: "2027-09-11T19:00:00+03:00", minute: 540, loc: "Numele restaurantului", adresa: "Strada și numărul, orașul" }
  ],

  confirmarePanaLa: "2027-08-11T23:59:00+03:00",
  cazare: true,              // false = ascunde întrebarea despre cazare
  meniuri: ["Meniu standard", "Meniu vegetarian"],
  contact: "",               // opțional, ex. "Isabella, 07xx xxx xxx" (va fi public!)

  // Adresa scriptului Google care salvează confirmările (vezi README.md).
  // Cât timp e goală, formularul merge doar de probă și nu trimite nimic.
  adresaConfirmari: ""
};
