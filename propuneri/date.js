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

  mesaj: "Ne-am ales unul pe altul. Apoi i-am ales pe cei cu care vrem să sărbătorim, iar la voi n-am stat pe gânduri.",
  nasi: "",                  // gol = nu apare
  parintiMireasa: "Marta și Adrian",
  parintiMire: "Cristina și Gabriel",

  povesteTitlu: "Cum am ajuns la o sală de bal", // text de probă, până vine povestea adevărată
  poveste: [
    "Am pornit de la o listă scurtă, cu oamenii fără de care nu se poate.",
    "Lista s-a tot lungit. N-am tăiat pe nimeni, așa că am căutat o sală mai mare."
  ],

  // Încheierea. Pe 18 iulie 2027 luna e plină la 18:44; la Iași soarele apune pe la 20:59, iar luna răsare pe la 21:05.
  luna: "În seara aceea va fi lună plină. Am verificat! ☺️",
  lunaDetaliu: "Soarele apune pe la nouă, iar luna răsare imediat după el.",
  incheiere: "Restul poveștii îl scriem cu voi de față.",

  // Răspunsurile de după trimiterea formularului
  dupaDa: "Mulțumim! Am primit confirmarea, v-am rezervat locurile. Așteptăm să ne revedem cu drag pe 18 iulie!",
  dupaNu: "Mulțumim că ne-ați răspuns! Ne veți lipsi, dar vom ciocni un pahar și pentru voi. 🙏",

  muzica: { fisier: "muzica/nocturna.mp3", titlu: "Chopin, Nocturna op. 9 nr. 2" }, // înregistrare Musopen, CC0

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
