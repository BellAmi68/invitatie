// ─────────────────────────────────────────────────────────────
// TOATE DATELE INVITAȚIEI SUNT AICI. Modifici doar textele dintre ghilimele.
// Orele se scriu AAAA-LL-ZZTHH:MM:00+03:00 (ora României: +03:00 vara, +02:00 iarna).
// ─────────────────────────────────────────────────────────────
window.INVITATIE = {
  mireasa: "Isabella",
  mire: "David",
  oras: "Iași, România",
  data: "2027-07-18T18:00:00+03:00",

  titlu: "Vă invităm să celebrați iubirea noastră", // apare cu majuscule
  salut: "Dragii noștri,",
  mesaj: "Ne-am ales unul pe altul. Apoi i-am ales pe cei cu care vrem să sărbătorim, iar la voi n-am stat pe gânduri.",
  poveste: "Aici vine povestea lor adevărată, în 2-3 propoziții.", // de înlocuit

  familieSus: "„Nimic nu ar fi la fel fără oamenii care ne-au ghidat, susținut și iubit.”",
  familieJos: "„Le suntem recunoscători pentru sprijinul, înțelepciunea și dragostea lor necondiționată.”",
  parintiMireasa: "Marta și Adrian",
  parintiMire: "Cristina și Gabriel",
  nasi: "Ana și Dumitru Daniel Verdeș",

  // Cât timp „ora” este goală, caseta arată textul din „curand”. Exemplu de completare:
  // { titlu: "Cununia civilă", ora: "2027-07-17T12:00:00+03:00", minute: 60, loc: "Numele locului", adresa: "Strada, orașul", poza: "poze/verighete.jpg" }
  momente: [
    { titlu: "Cununia civilă", ora: "", minute: 60, loc: "", adresa: "", curand: "Ora și locul, în curând", poza: "poze/verighete.jpg" },
    { titlu: "Cununia religioasă", ora: "", minute: 90, loc: "", adresa: "", curand: "Ora și locul, în curând", poza: "poze/lumanare.jpg" },
    { titlu: "Sărbătoarea nunții", ora: "2027-07-18T18:00:00+03:00", minute: 540, loc: "Diamond Ballroom", adresa: "Comuna Mogoșești, 707335, județul Iași", poza: "poze/sala.jpg" }
  ],

  luna: "În seara aceea va fi lună plină. Am verificat! ☺️",
  lunaDetaliu: "Soarele apune pe la nouă, iar luna răsare imediat după el.",
  incheiere: "Restul poveștii îl scriem cu voi de față.",

  dupaDa: "Mulțumim! Am primit confirmarea, v-am rezervat locurile. Așteptăm să ne revedem cu drag pe 18 iulie!",
  dupaNu: "Mulțumim că ne-ați răspuns! Ne veți lipsi, dar vom ciocni un pahar și pentru voi. 🙏",

  muzica: { fisier: "muzica/nocturna.mp3", titlu: "Chopin, Nocturna op. 9 nr. 2" }, // Frank Levy, Musopen, CC0

  confirmarePanaLa: "",      // ex. "2027-06-18T23:59:00+03:00"; gol = nu apare
  cazare: true,
  meniuri: [],               // ex. ["Meniu standard", "Meniu vegetarian"]; gol = întrebarea nu apare
  // Goală = formularul merge doar de probă și nu trimite nimic.
  adresaConfirmari: ""
};
