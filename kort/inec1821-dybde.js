/* ============================================================
   gong-bu · kortstokk · INEC1821 · dybde

   Mengdetrening på modellene du kan få spørsmål om. Hver modell er
   en klynge med kort i mange formater, slik at du møter den samme
   modellen fra flere vinkler:

     begrep   gjenkjenn: beskrivelse → hvilken?
     praksis  et scenario: hva er dette?
     par      koble begrep og kjennetegn
     sorter   plasser utsagn i riktig kategori
     feil     én del av en påstand er feil
     skriv    forklar med egne ord (Claude kan vurdere)

   Blandet økt veksler mellom modellene (interleaving), og det er
   der læringen sitter best. Én klynge om gangen er for drilling.

     kortstokk.html?fag=inec1821&stokk=dybde            valget
     kortstokk.html?fag=inec1821&stokk=dybde&modus=okt  blandet økt
     kortstokk.html?fag=inec1821&stokk=dybde&modus=okt&seksjon=2

   Klynge 19–24 (metode, økonomi, wicked problems) er ikke fra J&T.
   Sjekk dem mot forelesningene. Alle står som «sjekket: false».
   ============================================================ */

(function () {
  "use strict";

  var F = "inec1821/dybde/";
  var KLYNGE = {
    1: "Hva er en organisasjon?",
    2: "Mintzbergs fem deler",
    3: "Mintzbergs konfigurasjoner",
    4: "Koordineringsmekanismer",
    5: "Sentralisering og desentralisering",
    6: "Funksjon, marked og matrise",
    7: "Porter og ressursbasert",
    8: "Tekniske og institusjonelle omgivelser",
    9: "Schein og kulturtyper",
    10: "Makt og autoritet",
    11: "Maslow",
    12: "Herzberg",
    13: "Vroom",
    14: "Kommunikasjonsnettverk",
    15: "Beslutningsmodeller",
    16: "Læring: SECI og kretser",
    17: "QWERTY og innovasjon",
    18: "Ledelse",
    19: "Forskningsløken",
    20: "Ontologi og epistemologi",
    21: "Kvalitativ og kvantitativ",
    22: "Likviditet, soliditet, lønnsomhet",
    23: "Arbeidskapital og avskrivninger",
    24: "Wicked problems",
    25: "Endring og motstand",
    26: "Digitalisering og transformasjon"
  };
  var IKKE_BOKA = { 19: 1, 20: 1, 21: 1, 22: 1, 23: 1, 24: 1, 26: 1 };

  var KORT = [];
  var teller = {};
  function legg(k, o) {
    teller[k] = (teller[k] || 0) + 1;
    o.id = F + k + "-" + String(teller[k]).padStart(2, "0");
    o.fag = "inec1821"; o.stokk = "dybde"; o.kapittel = 0;
    o.seksjon = String(k); o.gruppe = KLYNGE[k]; o.merke = KLYNGE[k];
    o.kilde = o.kilde || (IKKE_BOKA[k] ? "Forelesning – sjekk notatene" : "Jacobsen & Thorsvik");
    o.sjekket = false;
    KORT.push(o);
  }
  /* Gjenkjenn. valg: FØRSTE er fasit, appen stokker. */
  function G(k, spm, valg, etter) { legg(k, { nivaa: 1, type: "begrep", sporsmaal: spm, valg: valg, etter: etter || "" }); }
  /* Scenario. */
  function P(k, spm, valg, etter) { legg(k, { nivaa: 2, type: "praksis", tittel: "Kjenn igjen i praksis", sporsmaal: spm, valg: valg, etter: etter || "" }); }
  /* Koble. fasit[i] = indeks i hoyre for venstre[i]. */
  function K(k, spm, venstre, hoyre, fasit, etter) { legg(k, { nivaa: 2, type: "par", tittel: "Koble", sporsmaal: spm, venstre: venstre, hoyre: hoyre, fasit: fasit, etter: etter || "" }); }
  /* Sorter. utsagn: [tekst, indeks i kategorier]. */
  function S(k, spm, kat, utsagn, etter) { legg(k, { nivaa: 3, type: "sorter", tittel: "Sorter", sporsmaal: spm, kategorier: kat, utsagn: utsagn, etter: etter || "" }); }
  /* Finn feilen. rett = indeksen til biten som er feil. */
  function X(k, biter, rett, fasit) { legg(k, { nivaa: 3, type: "feil", tittel: "Finn feilen", biter: biter, rett: rett, fasit: fasit }); }
  /* Forklar. */
  function W(k, spm, fasit, hjelp) { legg(k, { nivaa: 4, type: "skriv", tittel: "Forklar", sporsmaal: spm, fasit: fasit, hjelp: hjelp || "" }); }

  /* ============================================ 1 Organisasjon */
  G(1, "Et sosialt system som er bevisst konstruert for å løse oppgaver og nå mål.",
    ["Organisasjon", "Institusjon", "Nettverk", "Gruppe"],
    "J&Ts definisjon har fire deler: <b>sosialt system</b>, <b>bevisst konstruert</b>, <b>oppgaver</b> og <b>mål</b>.");
  P(1, "En vennegjeng som møtes på fredager uten regler eller faste roller. Hvorfor er det ikke en organisasjon etter boka?",
    ["Den er ikke bevisst konstruert med roller og mål", "Den har for få medlemmer", "Den tjener ikke penger", "Den har ingen omgivelser"],
    "Det er det <b>bevisst konstruerte</b> som skiller en formell organisasjon fra en gruppe.");
  X(1, ["En organisasjon er", "et sosialt system", "som oppstår helt spontant", "for å løse oppgaver og nå mål."], 2,
    "Den er <b>bevisst konstruert</b>, ikke spontan.");
  K(1, "Koble hver del av definisjonen til hva den betyr.",
    ["Sosialt system", "Bevisst konstruert", "Oppgaver", "Mål"],
    ["Noe skal produseres eller leveres", "Mennesker som samhandler", "En ønsket fremtidig tilstand", "Formelle roller, regler og struktur"],
    [1, 3, 0, 2]);
  W(1, "Hva er en organisasjon? Bruk definisjonen og gi et eksempel.",
    "<b>Et sosialt system bevisst konstruert for å løse oppgaver og nå mål.</b> Sosialt system: mennesker samhandler. Bevisst konstruert: formell struktur, roller, regler. Den henter ressurser fra omgivelsene og leverer resultater tilbake. Eksempel: et sykehus.",
    "Definer → forklar de fire delene → eksempel.");

  /* ============================================ 2 Mintzbergs fem deler */
  G(2, "Stab som planlegger, standardiserer og kontrollerer arbeidet, som økonomi og kvalitet.",
    ["Teknostrukturen", "Støttestrukturen", "Mellomledelsen", "Den operative kjernen"],
    "Teknostrukturen <b>standardiserer</b>. Støttestrukturen gir <b>service</b>.");
  G(2, "De som gjør selve arbeidet organisasjonen finnes for.",
    ["Den operative kjernen", "Mellomledelsen", "Støttestrukturen", "Teknostrukturen"]);
  P(2, "Kantina og IT-avdelingen på et universitet. Hvilken del er det?",
    ["Støttestrukturen", "Teknostrukturen", "Den operative kjernen", "Mellomledelsen"],
    "Service som ikke er kjernen i jobben: <b>støttestrukturen</b>.");
  P(2, "Legene og sykepleierne på et sykehus. Hvilken del?",
    ["Den operative kjernen", "Teknostrukturen", "Strategisk toppledelse", "Støttestrukturen"]);
  K(2, "Koble delen til et eksempel.",
    ["Strategisk toppledelse", "Mellomledelsen", "Operativ kjerne", "Teknostruktur", "Støttestruktur"],
    ["Avdelingslederen", "Kvalitetsavdelingen", "Konsernsjefen", "Resepsjonen", "Montørene"],
    [2, 0, 4, 1, 3]);
  X(2, ["Staben", "gir råd", "og har formell myndighet over linjen", "men kan få makt gjennom ekspertise."], 2,
    "Staben har <b>ikke</b> myndighet over linjen. Linjen har beslutningsmyndighet nedover.");
  W(2, "Hva er forskjellen på linje og stab? Gi et eksempel.",
    "<b>Linjen</b> (toppledelse, mellomledelse, operativ kjerne) har beslutningsmyndighet. <b>Staben</b> (teknostruktur og støttestruktur) gir råd og service uten myndighet over linjen, men kan få stor makt gjennom ekspertise. Eksempel: økonomiavdelingen lager budsjettreglene som alle må følge.");

  /* ============================================ 3 Mintzbergs konfigurasjoner */
  G(3, "Fagfolk med lang utdanning koordineres gjennom standardisert kunnskap. Stabile, komplekse omgivelser.",
    ["Profesjonelt byråkrati", "Adhokrati", "Maskinbyråkrati", "Divisjonalisert struktur"],
    "Nøkkeldel: <b>den operative kjernen</b>. Eksempel: sykehus, universitet.");
  G(3, "Eksperter i skiftende team som koordinerer seg gjennom gjensidig tilpasning. Dynamiske, komplekse omgivelser.",
    ["Adhokrati", "Profesjonelt byråkrati", "Entreprenørorganisasjon", "Matrise"]);
  G(3, "Teknostrukturen standardiserer arbeidsoppgavene. Stabile, enkle omgivelser.",
    ["Maskinbyråkrati", "Profesjonelt byråkrati", "Entreprenørorganisasjon", "Divisjonalisert struktur"]);
  G(3, "Selvstendige enheter styrt på resultater, når virksomheten er i mange ulike markeder.",
    ["Divisjonalisert struktur", "Maskinbyråkrati", "Adhokrati", "Markedsbasert matrise"]);
  G(3, "Liten og sentralisert, der toppleder styrer med direkte tilsyn. Enkle, dynamiske omgivelser.",
    ["Entreprenørorganisasjon", "Adhokrati", "Maskinbyråkrati", "Profesjonelt byråkrati"]);
  P(3, "En frisør har akkurat åpnet salong med to ansatte, og bestemmer alt selv.",
    ["Entreprenørorganisasjon", "Maskinbyråkrati", "Adhokrati", "Profesjonelt byråkrati"]);
  P(3, "Et konsulentselskap setter sammen nye team for hvert kundeprosjekt, og markedet endrer seg hele tiden.",
    ["Adhokrati", "Divisjonalisert struktur", "Profesjonelt byråkrati", "Entreprenørorganisasjon"]);
  P(3, "En hurtigmatkjede der hver burger lages likt etter manualen.",
    ["Maskinbyråkrati", "Profesjonelt byråkrati", "Entreprenørorganisasjon", "Adhokrati"]);
  K(3, "Hvordan koordineres hver konfigurasjon?",
    ["Entreprenør", "Maskinbyråkrati", "Profesjonelt byråkrati", "Divisjonalisert", "Adhokrati"],
    ["Gjensidig tilpasning", "Standardiserte resultater", "Direkte tilsyn", "Standardisert kunnskap", "Standardiserte oppgaver"],
    [2, 4, 3, 1, 0]);
  K(3, "Hvilken del er nøkkeldelen?",
    ["Entreprenør", "Maskinbyråkrati", "Profesjonelt byråkrati", "Divisjonalisert", "Adhokrati"],
    ["Mellomledelsen", "Støttestruktur og eksperter", "Strategisk toppledelse", "Teknostrukturen", "Den operative kjernen"],
    [2, 3, 4, 0, 1]);
  S(3, "Hvilken konfigurasjon passer til virksomheten?",
    ["Maskin", "Prof.", "Adhokr.", "Divisj."],
    [["Pakkeleveranse med faste ruter og lite som endrer seg", 0],
     ["Et universitet der forskerne bestemmer over faget sitt", 1],
     ["Et spillstudio med nye team for hvert prosjekt", 2],
     ["Orkla, med egne selskaper for mat, vaskemidler og helse", 3],
     ["Et regnskapsbyrå med autoriserte revisorer", 1],
     ["En fabrikk som produserer samme flaske millioner av ganger", 0]]);
  X(3, ["Et profesjonelt byråkrati", "passer i dynamiske omgivelser", "og koordineres", "gjennom standardisert kunnskap."], 1,
    "Profesjonelt byråkrati passer i <b>stabile</b>, komplekse omgivelser. Dynamiske og komplekse gir adhokrati.");
  X(3, ["Et maskinbyråkrati", "er sentralisert", "og koordineres gjennom", "gjensidig tilpasning."], 3,
    "Maskinbyråkratiet koordineres med <b>standardiserte arbeidsoppgaver</b>.");
  W(3, "Hvorfor passer ikke et maskinbyråkrati for en IT-startup? Bruk omgivelsene i svaret.",
    "En IT-startup har <b>dynamiske og komplekse</b> omgivelser. Maskinbyråkratiet bygger på faste regler og standardisering, som passer når ting er stabile og enkle. I et raskt marked blir det for tregt og stivt. En startup trenger <b>adhokrati</b> (eller entreprenørform når den er liten): eksperter i team, gjensidig tilpasning, desentralisert.");

  /* ============================================ 4 Koordineringsmekanismer */
  G(4, "Folk koordinerer ved å snakke direkte sammen. Virker i små grupper og i svært komplekse oppgaver.",
    ["Gjensidig tilpasning", "Direkte tilsyn", "Standardisering av normer", "Horisontale samarbeidsordninger"]);
  G(4, "Alle har samme utdanning og vet derfor hva de andre gjør, som på en operasjonsstue.",
    ["Standardisering av kunnskap", "Standardisering av arbeidsoppgaver", "Standardisering av normer", "Gjensidig tilpasning"]);
  G(4, "Felles verdier styrer hva folk gjør, uten regler. Klanstyring.",
    ["Standardisering av normer", "Standardisering av kunnskap", "Direkte tilsyn", "Standardisering av resultater"]);
  P(4, "Ledelsen gir hver divisjon et resultatmål og blander seg ikke i hvordan det nås.",
    ["Standardisering av resultater", "Direkte tilsyn", "Standardisering av arbeidsoppgaver", "Gjensidig tilpasning"]);
  P(4, "En koordinator uten myndighet skal få to avdelinger til å samarbeide.",
    ["Horisontale samarbeidsordninger (integrator)", "Direkte tilsyn", "Standardisering av normer", "Standardisering av resultater"]);
  S(4, "Hvilken mekanisme?",
    ["Tilsyn", "Oppgaver", "Resultater", "Kunnskap"],
    [["Sjefen sier hva hver enkelt skal gjøre i dag", 0],
     ["Manualen beskriver hvert steg", 1],
     ["Hver butikk må nå budsjettet sitt", 2],
     ["Alle sykepleierne har samme utdanning", 3],
     ["Sjekklista på fabrikken følges punkt for punkt", 1],
     ["Salgssjefen får bonus etter omsetning", 2]]);
  X(4, ["Boka har", "seks koordineringsmekanismer", "der den siste er", "horisontale samarbeidsordninger."], 1,
    "Boka har <b>sju</b>: gjensidig tilpasning, direkte tilsyn, standardisering av oppgaver, resultater, kunnskap og normer, og horisontale ordninger.");
  W(4, "Nevn de sju koordineringsmekanismene og forklar hvorfor man går fra den ene til den andre når oppgavene blir mer komplekse.",
    "Gjensidig tilpasning, direkte tilsyn, standardisering av <b>arbeidsoppgaver</b>, <b>resultater</b>, <b>kunnskap</b> og <b>normer</b>, og <b>horisontale ordninger</b>. Når kompleksiteten øker, går man fra tilsyn, via regler, til kunnskap og normer, og til slutt tilbake til gjensidig tilpasning i team, fordi ingen regel kan dekke alt.");

  /* ============================================ 5 Sentralisering */
  G(5, "Beslutningene tas høyt i hierarkiet.", ["Sentralisering", "Desentralisering", "Formalisering", "Vertikal spesialisering"]);
  G(5, "Myndighet flyttes ut til stab og eksperter, ikke nedover i linjen.",
    ["Horisontal desentralisering", "Vertikal desentralisering", "Delegering", "Horisontal spesialisering"]);
  S(5, "Fordel ved sentralisering eller desentralisering?",
    ["Sentral.", "Desentral."],
    [["Likebehandling av alle kunder", 0],
     ["Raske beslutninger nær kunden", 1],
     ["Bruker lokal kunnskap", 1],
     ["Helhetlig kontroll fra toppen", 0],
     ["Motiverer gjennom autonomi", 1],
     ["Unngår at enhetene suboptimaliserer", 0]]);
  P(5, "Hver butikksjef i kjeden bestemmer selv sortimentet, og noen butikker begynner å konkurrere mot hverandre.",
    ["Suboptimalisering ved desentralisering", "Målforskyvning", "Byråkratisering", "Filtrering av informasjon"]);
  X(5, ["Sentralisering", "passer best", "i dynamiske og komplekse omgivelser", "fordi den gir kontroll."], 2,
    "Sentralisering passer i <b>stabile og enkle</b> omgivelser. Dynamiske og komplekse krever desentralisering.");
  W(5, "Hva er forskjellen på sentralisering og desentralisering? Drøft fordeler og ulemper, og når passer de best?",
    "<b>Sentralisering</b>: beslutninger høyt oppe. Kontroll, likebehandling, helhet, men tregt, informasjon filtreres, kan demotivere. Passer i stabile, enkle omgivelser. <b>Desentralisering</b>: beslutninger nær oppgaven. Raskt, lokal kunnskap, motiverer, men fare for suboptimalisering. Passer i dynamiske, komplekse omgivelser (Burns & Stalker: organisk).");

  /* ============================================ 6 Funksjon, marked, matrise */
  G(6, "Enheter etter fag: økonomi, produksjon, salg.", ["Funksjonsbasert", "Markedsbasert", "Matrise", "Prosjektorganisering"]);
  G(6, "Enheter etter produkt, kunde eller geografi.", ["Markedsbasert", "Funksjonsbasert", "Matrise", "Nettverk"]);
  G(6, "Den ansatte har to likestilte ledere: én for faget og én for markedet.", ["Matrise", "Prosjektorganisering", "Divisjonalisert", "Nettverk"]);
  S(6, "Fordel eller ulempe ved funksjonsbasert?",
    ["Funksjon", "Marked"],
    [["Faglig dybde og stordrift", 0],
     ["Nærhet til kunden", 1],
     ["Siloer og avdelingsegoisme", 0],
     ["Fagmiljøene dobles og det blir dyrere", 1],
     ["Karrierevei innen faget", 0],
     ["Raske tilpasninger til markedet", 1]], "Venstre = kjennetegn ved funksjonsbasert, høyre = ved markedsbasert.");
  X(6, ["En matrise", "har en klar kommandolinje", "men kan gi krysspress", "og mange møter."], 1,
    "Matrisen har <b>to</b> ledere, så det er ofte <b>uklart</b> hvem som bestemmer.");
  W(6, "Hva er forskjellen på funksjonsbasert og markedsbasert organisering?",
    "<b>Funksjonsbasert</b>: etter fag. Faglig dybde, stordrift, men siloer og treg koordinering. Passer i stabile omgivelser. <b>Markedsbasert</b>: etter produkt, kunde eller geografi. Kundenær og rask, men dobling av fagmiljøer og intern konkurranse. Passer når markedene er ulike.");

  /* ============================================ 7 Porter */
  G(7, "Konkurrere ved å være billigst i bransjen.", ["Kostnadsledelse", "Differensiering", "Fokus", "Ressursbasert strategi"]);
  G(7, "Konkurrere ved å være unik, så kunden betaler mer.", ["Differensiering", "Kostnadsledelse", "Fokus", "Inkrementell innovasjon"]);
  P(7, "Et lite bryggeri lager bare surøl for et lite, smalt marked.", ["Fokus (nisje)", "Kostnadsledelse", "Differensiering i hele markedet", "Divisjonalisering"]);
  K(7, "Koble perspektivet til retningen.",
    ["Porter", "Ressursbasert"], ["Innenfra og ut", "Utenfra og inn"], [1, 0],
    "Porter: tilpass deg markedet. Ressursbasert: bygg på det du er unikt god på.");
  X(7, ["Det ressursbaserte perspektivet", "sier at fortrinn kommer fra", "ressurser som er lette å kopiere", "som kompetanse og kultur."], 2,
    "Ressursene må være <b>vanskelige</b> å kopiere, ellers forsvinner fortrinnet.");
  W(7, "Hva er et ressursbasert perspektiv på strategi, og hvordan skiller det seg fra Porter?",
    "<b>Innenfra og ut</b>: varige fortrinn kommer fra ressurser som er verdifulle, sjeldne og vanskelige å kopiere (kompetanse, kultur, tillit). <b>Porter</b> er utenfra og inn: velg kostnadsledelse, differensiering eller fokus ut fra markedet. Det ressursbaserte er en kritikk av Porter.");

  /* ============================================ 8 Omgivelser */
  G(8, "Organisasjonen belønnes for effektivitet og det den produserer, i et marked med konkurranse.",
    ["Tekniske omgivelser", "Institusjonelle omgivelser", "Domene", "Organisatorisk felt"]);
  G(8, "Organisasjonen belønnes for å fremstå legitim og følge forventninger i samfunnet.",
    ["Institusjonelle omgivelser", "Tekniske omgivelser", "Domene", "Heterogene omgivelser"]);
  G(8, "Den delen av omgivelsene organisasjonen samhandler direkte med.",
    ["Domene", "Organisatorisk felt", "Bransje", "Tekniske omgivelser"]);
  P(8, "Alle kommunene innfører «lean» fordi det er moderne, ikke fordi noen har målt at det virker.",
    ["Institusjonelle omgivelser (isomorfi)", "Tekniske omgivelser", "Ressursavhengighet", "Domene"]);
  S(8, "Teknisk eller institusjonelt press?",
    ["Teknisk", "Institusj."],
    [["Konkurrenten senker prisen", 0],
     ["Det forventes at man har en bærekraftsrapport", 1],
     ["Kundene kjøper billigere varer", 0],
     ["Bransjen har en felles etisk standard", 1],
     ["Leverandøren øker prisen på råvarer", 0],
     ["Media krever likestilling i ledelsen", 1]]);
  K(8, "Koble begrep og eksempel.",
    ["Domene", "Felt", "Stabile/dynamiske", "Homogene/heterogene"],
    ["Hvor raskt omgivelsene endrer seg", "Kundene og leverandørene til ett universitet", "Hvor mange og ulike aktører", "Hele høyere utdanning"],
    [1, 3, 0, 2]);
  W(8, "Hva kjennetegner tekniske og institusjonelle omgivelser?",
    "<b>Tekniske</b>: marked, konkurranse, kunder og leverandører. Belønning for effektivitet og resultater. <b>Institusjonelle</b>: normer, verdier og forventninger i samfunnet. Belønning for legitimitet, så organisasjoner kopierer oppskrifter (isomorfi). De fleste organisasjoner møter begge.");

  /* ============================================ 9 Schein og kulturtyper */
  G(9, "Det dypeste kulturnivået: ubevisst og tatt for gitt.", ["Grunnleggende antakelser", "Uttalte verdier", "Artefakter", "Normer"]);
  P(9, "Logoen, de åpne kontorlandskapene og at alle går i hettegenser.", ["Artefakter", "Verdier", "Grunnleggende antakelser", "Normer"]);
  K(9, "Koble kulturtype (Cameron & Quinn) og kjennetegn.",
    ["Klan", "Adhokrati", "Hierarki", "Marked"],
    ["Regler og kontroll", "Resultater og konkurranse", "Samhold og familiefølelse", "Innovasjon og risiko"],
    [2, 3, 0, 1]);
  S(9, "Hvilket nivå hos Schein?",
    ["Artefakt", "Verdi", "Antakelse"],
    [["Hjørnekontoret til sjefen", 0],
     ["«Vi setter kunden først»", 1],
     ["Alle tar for gitt at menn leder", 2],
     ["Fredagspils hver uke", 0],
     ["Ærlighet er viktig hos oss", 1],
     ["Ingen stiller spørsmål ved at hierarki er naturlig", 2]]);
  X(9, ["En sterk kultur", "er alltid en fordel", "fordi den gir samhold", "og koordinering."], 1,
    "Ikke alltid: en sterk kultur kan gi <b>gruppetenkning</b> og hindre endring.");
  W(9, "Er en sterk organisasjonskultur alltid en fordel? Drøft.",
    "<b>Fordeler</b>: samhold, lojalitet, koordinering uten regler (klanstyring), motivasjon. <b>Ulemper</b>: gruppetenkning, motstand mot endring, utestenging av avvikere, blindhet for omgivelsene. Konklusjon: en fordel i stabile omgivelser, men kan bli et hinder når man må endre seg.");

  /* ============================================ 10 Makt og autoritet */
  G(10, "Makt som de underordnede godtar som legitim.", ["Autoritet", "Byttemakt", "Systemisk makt", "Tvangsmakt"]);
  K(10, "Koble Webers autoritetstyper (og bokas fjerde).",
    ["Legal", "Tradisjonell", "Karismatisk", "Profesjonell"],
    ["«Slik har det alltid vært»", "Regler og lover", "«Legen vet best»", "Personens utstråling"],
    [1, 0, 3, 2]);
  S(10, "Åpen eller skjult maktbruk?",
    ["Åpen", "Skjult"],
    [["Sjefen truer med oppsigelse", 0],
     ["En sak holdes bevisst unna styremøtet", 1],
     ["Et godt argument vinner diskusjonen", 0],
     ["Kulturen gjør at ingen tør å si imot", 1],
     ["Lønnsøkning mot at du tar ekstravakter", 0],
     ["Strukturen gir én profesjon fast plass i ledelsen", 1]]);
  P(10, "Legene har stor makt på sykehuset selv uten lederstillinger.",
    ["Kontroll over kritiske oppgaver og kunnskap", "Hierarkisk posisjon", "Kontroll over sosialisering", "Personlige ressurser"]);
  X(10, ["Konflikter blir mest intense", "når én gruppe", "har klart mest makt", "over lang tid."], 1,
    "Konflikter blir mest intense når makten er <b>likt fordelt</b>, fordi ingen kan skjære igjennom.");
  W(10, "Hva er forskjellen på makt og autoritet?",
    "<b>Makt</b>: å påvirke en situasjon til sin fordel, også når andre er uenige. <b>Autoritet</b>: legitim makt, gitt nedenfra, innenfor aksepteringssonen. Weber: legal, tradisjonell, karismatisk. Boka legger til profesjonell (Milgram). Makt uten autoritet gir motstand og fremmedgjøring.");

  /* ============================================ 11 Maslow */
  G(11, "Det øverste nivået i behovspyramiden.", ["Selvrealisering", "Anerkjennelse", "Sosiale behov", "Trygghet"]);
  G(11, "Nivå 2 i behovspyramiden, rett over de fysiologiske.", ["Trygghet", "Sosiale behov", "Anerkjennelse", "Selvrealisering"]);
  S(11, "Hvilket behov dekker tiltaket?",
    ["Trygghet", "Sosialt", "Anerk.", "Selvreal."],
    [["Fast ansettelse", 0],
     ["Teambuilding og fredagspils", 1],
     ["Månedens ansatt", 2],
     ["Frihet til å lage egne prosjekter", 3],
     ["Pensjonsordning", 0],
     ["Ny tittel og større kontor", 2]]);
  K(11, "Sett nivåene i rekkefølge nedenfra.",
    ["1", "2", "3", "4", "5"],
    ["Anerkjennelse", "Fysiologiske behov", "Selvrealisering", "Trygghet", "Sosiale behov"],
    [1, 3, 4, 0, 2]);
  X(11, ["Ifølge Maslow", "må et lavere behov", "dekkes etter et høyere", "før det motiverer."], 2,
    "Et lavere behov må dekkes <b>før</b> neste nivå motiverer.");
  W(11, "Forklar Maslows behovsteori, og gi én kritikk.",
    "Fem nivåer nedenfra: <b>fysiologiske</b>, <b>trygghet</b>, <b>sosiale</b>, <b>anerkjennelse</b>, <b>selvrealisering</b>. Et lavere behov må dekkes før det neste motiverer. Et dekket behov motiverer ikke lenger. Kritikk: rekkefølgen er ikke så fast i virkeligheten, og den varierer mellom kulturer.");

  /* ============================================ 12 Herzberg */
  G(12, "Faktorer som forhindrer misnøye, men ikke skaper motivasjon.", ["Hygienefaktorer", "Motivasjonsfaktorer", "Valens", "Ytre motivasjon"]);
  S(12, "Hygiene- eller motivasjonsfaktor?",
    ["Hygiene", "Motivasjon"],
    [["Lønn", 0], ["Ansvar", 1], ["Arbeidsforhold", 0], ["Mestring", 1], ["Forholdet til sjefen", 0], ["Anerkjennelse for godt arbeid", 1]]);
  X(12, ["Ifølge Herzberg", "gir høyere lønn", "varig motivasjon", "fordi lønn er en motivasjonsfaktor."], 3,
    "Lønn er en <b>hygienefaktor</b>: den fjerner misnøye, men skaper ikke motivasjon.");

  /* ============================================ 13 Vroom */
  G(13, "Troen på at innsats fører til prestasjon: «klarer jeg det?»", ["Forventning", "Instrumentalitet", "Valens", "Mestring"]);
  G(13, "Troen på at prestasjon fører til belønning: «får jeg den?»", ["Instrumentalitet", "Forventning", "Valens", "Rettferdighet"]);
  G(13, "Hvor mye man ønsker belønningen: «vil jeg ha den?»", ["Valens", "Instrumentalitet", "Forventning", "Indre motivasjon"]);
  P(13, "Hun vet at hun klarer salgsmålet og at hun får bonus, men hun bryr seg ikke om penger.",
    ["Valens er lav", "Forventning er lav", "Instrumentalitet er lav", "Hygienefaktorene mangler"]);
  P(13, "Han jobber hardt, men sjefen gir alltid bonusen til de samme to, uansett resultat.",
    ["Instrumentalitet er lav", "Valens er lav", "Forventning er lav", "Han mangler selvrealisering"]);
  X(13, ["Ifølge Vroom", "handler instrumentalitet om", "om den ansatte vil ha belønningen,", "mens forventning er om innsats gir prestasjon."], 2,
    "«Vil jeg ha belønningen?» er <b>valens</b>. Instrumentalitet er «får jeg den?».");
  K(13, "Koble leddet til spørsmålet.",
    ["Forventning", "Instrumentalitet", "Valens"],
    ["Vil jeg ha den?", "Klarer jeg det?", "Får jeg belønningen?"], [1, 2, 0]);
  W(13, "Hvordan henger forventningsteori sammen med motivasjon?",
    "Motivasjon = <b>forventning</b> (klarer jeg det?) × <b>instrumentalitet</b> (får jeg belønningen?) × <b>valens</b> (vil jeg ha den?). Er ett ledd null, blir motivasjonen null. Leder kan påvirke alle tre: opplæring, tydelig kobling mellom prestasjon og belønning, og belønninger folk faktisk ønsker.");

  /* ============================================ 14 Kommunikasjonsnettverk */
  G(14, "Alt går via én person i midten.", ["Hjul", "Sirkel", "Alle kanaler", "Kjede"]);
  G(14, "Hver snakker bare med de to nærmeste.", ["Sirkel", "Hjul", "Alle kanaler", "Strukturelt hull"]);
  S(14, "Hvilket nettverk passer beskrivelsen?",
    ["Hjul", "Sirkel", "Alle"],
    [["Raskest ved enkle oppgaver", 0],
     ["Best ved komplekse oppgaver", 2],
     ["Ingen klar leder, tregt", 1],
     ["Lav tilfredshet for alle utenom midten", 0],
     ["Høyest tilfredshet, men tidkrevende", 2],
     ["Ligner en sentralisert struktur", 0]]);
  P(14, "Én person er det eneste bindeleddet mellom to avdelinger og får mye makt av det.",
    ["Strukturelt hull", "Hjulnettverk", "Integratorrolle", "Gjensidig tilpasning"]);
  W(14, "Forklar de tre kommunikasjonsnettverkene sirkel, hjul og alle kanaler.",
    "<b>Hjul</b>: alt via én i midten. Raskt ved enkle oppgaver, sentralisert, lav tilfredshet for de andre. <b>Sirkel</b>: bare naboene. Tregt, ingen leder. <b>Alle kanaler</b>: alle med alle. Best ved komplekse oppgaver, høy tilfredshet, men tidkrevende. Bro: struktur og sentralisering.");

  /* ============================================ 15 Beslutningsmodeller */
  G(15, "Full informasjon, klare mål, alle alternativer vurderes og det beste velges.",
    ["Rasjonell aktør (economic man)", "Begrenset rasjonalitet", "Inkrementell modell", "Regelmodellen"]);
  G(15, "Problemer, løsninger og deltakere flyter fritt og møtes tilfeldig.",
    ["Garbage can", "Forhandlingsmodellen", "Inkrementell modell", "Kommunikativ rasjonalitet"]);
  P(15, "Avdelingene inngår et kompromiss om budsjettet der den sterkeste får mest.",
    ["Forhandlingsmodellen", "Regelmodellen", "Garbage can", "Rasjonell aktør"]);
  P(15, "Komiteen velger den første kandidaten som er god nok, uten å se på alle søkerne.",
    ["Begrenset rasjonalitet (satisficing)", "Rasjonell aktør", "Regelmodellen", "Garbage can"]);
  K(15, "Koble modell og kjennetegn.",
    ["Regelmodellen", "Inkrementell", "Kommunikativ rasjonalitet", "Forhandling"],
    ["Små skritt fra i dag", "Kompromiss etter makt", "Følg rutinen", "Beste argument vinner"],
    [2, 0, 3, 1]);
  X(15, ["Begrenset rasjonalitet", "kommer fra March", "og betyr at vi velger", "det som er godt nok."], 1,
    "Begrenset rasjonalitet kommer fra <b>Simon</b>. March er garbage can (med Cohen og Olsen) og utforsking/utnytting.");
  W(15, "Forklar én organisatorisk beslutningsmodell, og sammenlign den med den rasjonelle.",
    "Eksempel: <b>begrenset rasjonalitet</b> (Simon). Vi har begrenset informasjon, tid og kapasitet, så vi velger det første som er godt nok (satisficing). Den rasjonelle modellen (economic man) forutsetter full informasjon og at det beste velges. Andre: regel, forhandling, kommunikativ rasjonalitet, inkrementell, garbage can.");

  /* ============================================ 16 Læring */
  K(16, "Koble SECI-steget til overgangen.",
    ["Sosialisering", "Eksternalisering", "Kombinasjon", "Internalisering"],
    ["Eksplisitt → eksplisitt", "Taus → taus", "Eksplisitt → taus", "Taus → eksplisitt"],
    [1, 3, 0, 2], "Nonaka & Takeuchi.");
  P(16, "En nyansatt lærer faget ved å jobbe ved siden av en erfaren kollega.",
    ["Sosialisering (taus → taus)", "Eksternalisering", "Kombinasjon", "Internalisering"]);
  P(16, "En erfaren ansatt skriver ned det hun kan i en manual.",
    ["Eksternalisering (taus → eksplisitt)", "Sosialisering", "Kombinasjon", "Internalisering"]);
  S(16, "Enkelkrets eller dobbeltkrets?",
    ["Enkel", "Dobbel"],
    [["Vi retter feilen og følger rutinen bedre", 0],
     ["Vi spør om rutinen i det hele tatt er riktig", 1],
     ["Termostaten skrur på varmen når det blir kaldt", 0],
     ["Vi endrer målet vi måler oss på", 1]]);
  S(16, "Taus eller eksplisitt kunnskap?",
    ["Taus", "Eksplisitt"],
    [["Erfaringen til en dyktig snekker", 0], ["Brukermanualen", 1], ["Å «lese» en kunde", 0], ["Et regneark med prosedyrer", 1]]);
  G(16, "Vi lærer ved å observere og etterligne rollemodeller.", ["Sosial læringsteori", "Kognitiv læringsteori", "Behavioristisk læring", "Dobbeltkretslæring"]);
  W(16, "Hva er forskjellen på individuell og organisatorisk læring?",
    "<b>Individuell</b>: den enkelte lærer noe nytt. <b>Organisatorisk</b>: kunnskapen blir en del av rutiner, systemer og kultur og blir værende når folk slutter. Individuell læring er en forutsetning, men ikke nok. SECI viser hvordan taus kunnskap kan bli felles.");

  /* ============================================ 17 QWERTY og innovasjon */
  G(17, "Tidligere valg låser fremtidige valg, selv når bedre alternativer finnes.",
    ["Stiavhengighet", "Inkrementell innovasjon", "Isomorfi", "Målforskyvning"]);
  P(17, "Tastaturet vi bruker i dag ble laget for gamle skrivemaskiner, men har aldri blitt byttet ut.",
    ["Stiavhengighet (QWERTY)", "Radikal innovasjon", "Kopiering", "Dobbeltkretslæring"]);
  S(17, "Inkrementell eller radikal innovasjon?",
    ["Inkrem.", "Radikal"],
    [["Ny farge på en telefon", 0], ["Den første smarttelefonen", 1], ["Litt bedre batteri", 0], ["Strømmetjenester i stedet for DVD", 1]]);
  X(17, ["En oppfinnelse", "blir en innovasjon", "når den blir patentert", "og tatt i bruk."], 2,
    "Det er <b>bruken</b> og verdien som gjør en oppfinnelse til innovasjon, ikke patentet.");
  W(17, "Hvorfor er kopiering den største utfordringen for innovatører?",
    "Kopisten slipper utviklingskostnad og risiko og lærer av pionerens feil. Jo enklere, mer synlig og mindre beskyttet innovasjonen er, desto lettere å kopiere. Beskyttelse: patent, varemerke, hemmeligheter, være først, og komplementære ressurser.");

  /* ============================================ 18 Ledelse */
  G(18, "Å påvirke gjennom mål, struktur og kultur, ikke ansikt til ansikt.", ["Indirekte ledelse", "Direkte ledelse", "Transformasjonsledelse", "Delegering"]);
  K(18, "Koble lederstil og effekt.",
    ["Oppgaveorientert", "Relasjonsorientert", "Autoritær", "Demokratisk"],
    ["Trivsel og lojalitet", "Effektivitet og struktur", "Eierskap, men tar tid", "Raskt, men kan demotivere"],
    [1, 0, 3, 2]);
  P(18, "Lederen er høy på både omsorg for oppgaven og for menneskene.",
    ["Teamledelse i ledergitteret", "Autoritær ledelse", "Laissez-faire", "Indirekte ledelse"],
    "Ledergitteret (Blake & Mouton) har to akser.");
  W(18, "Hva er forskjellen på direkte og indirekte ledelse?",
    "<b>Direkte</b>: påvirke ansikt til ansikt, gjennom samtaler, ordrer, støtte og inspirasjon. <b>Indirekte</b>: påvirke gjennom mål, strategi, struktur og kultur. I desentraliserte og virtuelle organisasjoner blir indirekte ledelse viktigere.");

  /* ============================================ 19 Forskningsløken */
  K(19, "Sett lagene i rekkefølge utenfra og inn.",
    ["1", "2", "3", "4", "5", "6"],
    ["Strategi", "Filosofi", "Teknikker og prosedyrer", "Tilnærming", "Tidshorisont", "Metodevalg"],
    [1, 3, 5, 0, 4, 2], "Saunders.");
  S(19, "Hvilket lag i løken?",
    ["Filosofi", "Tilnærm.", "Strategi", "Tid"],
    [["Positivisme", 0], ["Induktiv", 1], ["Case-studie", 2], ["Longitudinell", 3], ["Interpretivisme", 0], ["Deduktiv", 1], ["Spørreundersøkelse (survey)", 2], ["Tverrsnitt", 3]]);
  X(19, ["Forskningsløken", "har seks lag", "der det innerste", "er filosofi."], 3,
    "Filosofi er det <b>ytterste</b> laget. Det innerste er teknikker og prosedyrer.");
  W(19, "Hva er de seks lagene i forskningsløken?",
    "Utenfra og inn: 1 <b>filosofi</b> (positivisme, interpretivisme …), 2 <b>tilnærming</b> (deduktiv, induktiv, abduktiv), 3 <b>metodevalg</b> (kvalitativ, kvantitativ, flere), 4 <b>strategi</b> (eksperiment, survey, case …), 5 <b>tidshorisont</b> (tverrsnitt, longitudinell), 6 <b>teknikker og prosedyrer</b> (innsamling og analyse).");

  /* ============================================ 20 Ontologi */
  G(20, "Læren om hva virkeligheten er.", ["Ontologi", "Epistemologi", "Aksiologi", "Metodologi"]);
  G(20, "Læren om hva som er gyldig kunnskap og hvordan vi kan vite noe.", ["Epistemologi", "Ontologi", "Aksiologi", "Positivisme"]);
  S(20, "Ontologi eller epistemologi?",
    ["Ontologi", "Epistemologi"],
    [["Finnes det én objektiv virkelighet?", 0], ["Hvordan kan vi vite at noe er sant?", 1], ["Er ensomhet noe som finnes uavhengig av oss?", 0], ["Er en spørreundersøkelse gyldig kunnskap?", 1]]);
  X(20, ["Ontologi handler om", "hvordan vi kan få kunnskap", "mens epistemologi handler om", "hva som er gyldig kunnskap."], 1,
    "Ontologi handler om <b>hva virkeligheten er</b>.");

  /* ============================================ 21 Kvalitativ og kvantitativ */
  S(21, "Kvalitativ eller kvantitativ?",
    ["Kvalitativ", "Kvantitativ"],
    [["Hvor mange ansatte opplever stress?", 1], ["Hvorfor opplever ansatte stress?", 0], ["Dybdeintervju med fem ledere", 0], ["Spørreskjema til 2000 kunder", 1], ["Hvor ofte bruker folk appen?", 1], ["Hvordan oppleves det å bli leid inn?", 0]],
    "Les spørsmålsordet: <b>hvor mange/hvor ofte</b> = kvantitativ, <b>hvorfor/hvordan oppleves</b> = kvalitativ.");
  X(21, ["Kvantitativ metode", "går i dybden", "på få enheter", "med statistikk."], 1,
    "Kvantitativ går i <b>bredden</b> på mange enheter. Kvalitativ går i dybden.");
  W(21, "Hva er forskjellen på kvalitativ og kvantitativ metode? Gi eksempler.",
    "<b>Kvantitativ</b>: tall, mange enheter, statistikk, generalisering. Eksempel: spørreundersøkelse. <b>Kvalitativ</b>: ord, få enheter, dybde og forståelse. Eksempel: intervju, observasjon. De kan kombineres.");

  /* ============================================ 22 Likviditet, soliditet, lønnsomhet */
  G(22, "Evnen til å betale regningene når de forfaller.", ["Likviditet", "Soliditet", "Lønnsomhet", "Arbeidskapital"]);
  G(22, "Evnen til å tåle tap over tid, ofte målt som egenkapitalandel.", ["Soliditet", "Likviditet", "Lønnsomhet", "Avskrivning"]);
  S(22, "Hvilket mål sier noe om dette?",
    ["Likvid.", "Solid.", "Lønns."],
    [["Kan vi betale lønn neste uke?", 0], ["Tåler vi tre dårlige år?", 1], ["Tjener vi penger på det vi selger?", 2], ["Har vi nok kontanter?", 0], ["Hvor stor andel er egenkapital?", 1], ["Hva er overskuddet i prosent av omsetningen?", 2]]);
  X(22, ["Balansen viser", "inntekter og kostnader", "på én bestemt dato", "som et øyeblikksbilde."], 1,
    "Balansen viser <b>eiendeler, egenkapital og gjeld</b>. Inntekter og kostnader er resultatregnskapet.");
  K(22, "Koble begrep og eksempel.",
    ["Anleggsmiddel", "Omløpsmiddel", "Egenkapital", "Gjeld"],
    ["Banklån", "Varelager", "Eiernes innskudd", "Maskin"], [3, 1, 2, 0]);

  /* ============================================ 23 Arbeidskapital og avskrivninger */
  G(23, "Omløpsmidler minus kortsiktig gjeld.", ["Arbeidskapital", "Egenkapital", "Likviditetsgrad", "Driftsresultat"]);
  X(23, ["Avskrivninger", "er en kostnad", "som betyr at bedriften", "betaler ut penger hvert år."], 3,
    "Avskrivninger er en kostnad i regnskapet, men <b>ingen utbetaling</b>. Pengene gikk ut da maskinen ble kjøpt.");
  P(23, "Bedriften har positiv arbeidskapital, men nesten alt ligger i usolgte varer og ubetalte fakturaer.",
    ["Den kan likevel mangle penger", "Den har høy soliditet", "Den har negativ egenkapital", "Den har ingen avskrivninger"]);
  W(23, "Hvorfor kan en bedrift ha overskudd, men likevel gå tom for penger?",
    "Overskudd er ikke kontanter. Pengene kan være bundet i <b>lager</b> og <b>kundefordringer</b>, eller brukt på investeringer og nedbetaling av lån. Avskrivninger er en kostnad uten utbetaling. Derfor må man se på likviditet og kontantstrøm, ikke bare resultatet.");

  /* ============================================ 24 Wicked problems */
  G(24, "Floker uten én riktig løsning og uten klar slutt, der hvert forsøk endrer problemet.",
    ["Wicked problems", "Tame problems", "Garbage can", "Målkonflikt"], "Rittel & Webber (1973).");
  S(24, "Wicked eller tamt problem?",
    ["Wicked", "Tamt"],
    [["Klimaendringer", 0], ["Bygge en bro etter tegning", 1], ["Ensomhet blant eldre", 0], ["Regne ut lønn", 1], ["Rusproblemer i en by", 0], ["Bytte dekk på en bil", 1]]);
  X(24, ["Et wicked problem", "har mange aktører", "ulike verdier", "og én riktig løsning."], 3,
    "Et wicked problem har <b>ingen</b> riktig løsning, bare bedre eller verre.");
  W(24, "Hva er et wicked problem, og hva betyr det for organisasjoner?",
    "Rittel & Webber: problemer uten klar definisjon, uten én riktig løsning og uten slutt. Mange aktører med ulike verdier, og hvert tiltak endrer problemet. For organisasjoner: krever samarbeid på tvers, læring underveis og tåle at man ikke blir ferdig. Eksempel: klima, ensomhet.");

  /* ============================================ 25 Endring */
  G(25, "Å endre seg i forkant, før omgivelsene tvinger en.", ["Proaktiv endring", "Reaktiv endring", "Inkrementell endring", "Transformasjon"]);
  S(25, "Proaktiv eller reaktiv?",
    ["Proaktiv", "Reaktiv"],
    [["Innfører KI før konkurrentene", 0], ["Kutter kostnader etter et stort tap", 1], ["Endrer rutiner etter en skandale", 1], ["Utdanner ansatte til morgendagens teknologi", 0]]);
  X(25, ["Motstand mot endring", "er alltid irrasjonell", "men kan skyldes", "frykt for å miste makt."], 1,
    "Motstand er ofte <b>rasjonell</b>: den har en grunn og gir nyttig informasjon.");
  W(25, "Hvordan kan ledelsen få de ansatte med på endringer?",
    "Informasjon og tydelig begrunnelse, <b>medvirkning</b>, støtte og opplæring, og forhandling der noen taper. Ta motstand på alvor, den er ofte rasjonell. Dunphy & Stace: velg strategi etter omfang (inkrementell–transformerende) og stil (samarbeid–tvang).");

  /* ============================================ 26 Digitalisering */
  S(26, "Digitalisering eller digital transformasjon?",
    ["Digitalisering", "Transform."],
    [["Papirskjema blir nettskjema", 0], ["Banken blir en app uten filialer", 1], ["Timelister i Excel i stedet for på papir", 0], ["Ny forretningsmodell basert på data", 1]],
    "Digitalisering <b>forbedrer</b>. Transformasjon <b>endrer</b> grunnleggende.");
  G(26, "Selskaper samler data om atferden vår og selger forutsigelser om den.",
    ["Overvåkningskapitalisme", "Digital transformasjon", "KI-bias", "Plattformøkonomi"], "Zuboff.");
  P(26, "En bildegenerator lager nesten bare menn når man ber om «leder».",
    ["Representational harm", "Allocational harm", "Overvåkningskapitalisme", "Digitalisering"]);
  W(26, "Hva er forskjellen på vanlig digitalisering og digital transformasjon?",
    "<b>Digitalisering</b>: digital teknologi forbedrer prosesser som finnes. <b>Digital transformasjon</b>: grunnleggende endring av forretningsmodell, prosesser, kultur og struktur. Eksempel: nettskjema vs. bank uten filialer. Transformasjon påvirker struktur og makt.");

  window.GONGBU_DYBDE_KLYNGE = KLYNGE;
  window.GONGBU_KORTSTOKK = (window.GONGBU_KORTSTOKK || []).concat(KORT);
})();
