/* ============================================================
   gong-bu · kortstokk · INEC1821 · begrepslista

   Alle begrepene fra eksamenslista (HT2026), pluss modellene og
   navnene du kan bli spurt om. Hvert begrep gir to kort:

     nivå 1  hurtig    du ser begrepet, sier definisjonen høyt, snur
     nivå 2  begrep    du ser definisjonen og velger begrepet.
                       De gale svarene er fra samme tema, altså de
                       du faktisk forveksler.

   Kjenner du igjen begrepet før du kan si det selv, er det nivå 1
   som skal sitte. Begge retningene gjør at det sitter bedre.

     kortstokk.html?fag=inec1821&stokk=begreper            valget
     kortstokk.html?fag=inec1821&stokk=begreper&modus=okt  blandet økt
     …&nivaa=1   bare hurtigkort    …&seksjon=3   bare ett tema

   Definisjonene følger Jacobsen & Thorsvik (6. utg.) der temaet står
   i boka. Økonomi, metode og digitalisering/KI er skrevet ut fra
   vanlig fagkunnskap og må sjekkes mot forelesningene.
   Alle står som «sjekket: false».

   [tema, begrep, definisjon]  Definisjonen nevner ikke selve
   begrepet, så den kan brukes som spørsmål i flervalget.
   ============================================================ */

(function () {
  "use strict";

  var F = "inec1821/begrepsliste/";
  var TEMA = {
    1: "Organisasjon, mål og strategi",
    2: "Formell struktur",
    3: "Mintzberg",
    4: "Kultur",
    5: "Makt",
    6: "Omgivelser",
    7: "Motivasjon",
    8: "Kommunikasjon",
    9: "Beslutninger",
    10: "Læring og innovasjon",
    11: "Ledelse og endring",
    12: "Økonomi",
    13: "Metode",
    14: "Digitalisering, KI og etikk",
    15: "Navn og teorier"
  };
  var IKKE_BOKA = { 12: 1, 13: 1, 14: 1 };

  var B = [
    /* 1 Organisasjon, mål og strategi */
    [1, "Organisasjon", "Et sosialt system som er bevisst konstruert for å løse oppgaver og nå mål."],
    [1, "Mål", "En ønsket fremtidig tilstand som gir retning, motiverer og er grunnlag for evaluering."],
    [1, "Visjon", "Et langsiktig, inspirerende fremtidsbilde. Vagere og mer motiverende enn et konkret mål."],
    [1, "Formål (misjon)", "Hvorfor organisasjonen finnes: hva den skal gjøre, og for hvem."],
    [1, "Operative mål", "Målene som faktisk styrer arbeidet, i motsetning til dem som står i vedtekter og planer."],
    [1, "Målforskyvning", "Når middelet blir målet, for eksempel at det å følge regler blir viktigere enn det reglene skulle oppnå."],
    [1, "Strategi", "Den langsiktige planen for hvordan organisasjonen skal nå målene og skape konkurransefortrinn."],
    [1, "Ressursbasert perspektiv", "«Innenfra og ut»: fortrinn kommer fra ressurser som er verdifulle, sjeldne og vanskelige å kopiere."],
    [1, "Produktivitet", "Forholdet mellom ressursinnsats og resultat: hvor mye vi får ut per innsatsenhet."],
    [1, "Effektivitet", "I hvilken grad organisasjonen når målene sine."],
    [1, "Economic man", "Idealmodellen der beslutningstakeren har full informasjon, klare mål, vurderer alle alternativer og velger det beste."],

    /* 2 Formell struktur */
    [2, "Formell struktur", "De vedtatte reglene for hvordan arbeidet fordeles, styres og koordineres. Organisasjonens skjelett."],
    [2, "Horisontal differensiering", "Hvor mange ulike enheter og spesialiseringer organisasjonen har: bredden."],
    [2, "Vertikal differensiering", "Hvor mange nivåer det er fra toppleder til den som gjør arbeidet: høyden."],
    [2, "Vertikal spesialisering", "Hvor mye kontroll den ansatte har over planlegging av eget arbeid."],
    [2, "Formalisering", "Hvor mye som er skrevet ned i regler, prosedyrer og stillingsbeskrivelser."],
    [2, "Kontrollspenn", "Hvor mange ansatte én leder kan følge opp. Bredt gir flat organisasjon."],
    [2, "Funksjonsbasert organisering", "Enheter etter fag (økonomi, produksjon, salg). Faglig dybde, men fare for siloer."],
    [2, "Markedsbasert organisering", "Enheter etter produkt, kunde eller geografi. Nær kunden, men fagmiljøene dobles."],
    [2, "Matrise", "Fag og marked på samme tid, med to likestilte ledere for den ansatte."],
    [2, "Sentralisering", "Beslutningene tas høyt i hierarkiet. Gir kontroll og likebehandling, men er tregt."],
    [2, "Desentralisering", "Beslutningene tas nær oppgaven. Raskt og motiverende, men fare for suboptimalisering."],
    [2, "Koordineringsmekanismer", "Måtene å binde oppdelt arbeid sammen på igjen. Boka har sju av dem."],
    [2, "Gjensidig tilpasning", "Folk snakker direkte sammen. Virker i små grupper og i svært komplekse oppgaver."],
    [2, "Integratorrolle", "En koordinator mellom enheter, uten formell myndighet over dem."],
    [2, "Mekanisk organisasjon", "Mange regler, klart hierarki og vertikal kommunikasjon. Passer i stabile omgivelser (Burns & Stalker)."],
    [2, "Organisk organisasjon", "Løst organisert, uklare linjer og horisontal kommunikasjon. Passer i dynamiske omgivelser (Burns & Stalker)."],

    /* 3 Mintzberg */
    [3, "Strategisk toppledelse", "Mintzberg-delen med overordnet ansvar for strategi og helhet."],
    [3, "Operativ kjerne", "Mintzberg-delen som gjør selve arbeidet, for eksempel legene eller fabrikkarbeiderne."],
    [3, "Teknostrukturen", "Stab som planlegger, standardiserer og kontrollerer, som økonomi og kvalitet."],
    [3, "Støttestrukturen", "Stab som gir service, som IT, kantine og resepsjon."],
    [3, "Entreprenørorganisasjon", "Toppledelsen styrer med direkte tilsyn. Liten, sentralisert, enkle og dynamiske omgivelser."],
    [3, "Maskinbyråkrati", "Teknostrukturen standardiserer arbeidet. Stabile og enkle omgivelser, som McDonald's."],
    [3, "Profesjonelt byråkrati", "Fagfolk koordineres med standardisert kunnskap. Stabile og komplekse omgivelser, som sykehus."],
    [3, "Divisjonalisert struktur", "Selvstendige enheter styrt på resultater. Passer når man er i mange markeder, som Orkla."],
    [3, "Adhokrati", "Eksperter i skiftende team, gjensidig tilpasning. Dynamiske og komplekse omgivelser."],

    /* 4 Kultur */
    [4, "Organisasjonskultur", "Felles verdier, normer og grunnleggende antakelser som læres videre til nye medlemmer."],
    [4, "Artefakter", "Det synlige og hørbare i en kultur: bygninger, klær, logo, språk og ritualer."],
    [4, "Symboler", "Det synlige som bærer en dypere mening, som hjørnekontoret som tegn på status."],
    [4, "Verdier", "Det vi mener er viktig og ønskelig, for eksempel ærlighet."],
    [4, "Normer", "Konkrete regler for hva man bør gjøre, som bygger på det vi mener er viktig."],
    [4, "Grunnleggende antakelser", "Det dypeste kulturnivået: ubevisst og tatt for gitt (Schein)."],
    [4, "Klankultur", "Kulturtype preget av samhold, lojalitet og familiefølelse."],
    [4, "Hierarkikultur", "Kulturtype preget av regler, kontroll og forutsigbarhet."],
    [4, "Markedskultur", "Kulturtype preget av resultater og konkurranse."],
    [4, "Subkulturer", "Egne kulturer i deler av organisasjonen, for eksempel etter profesjon, kjønn eller alder."],
    [4, "Gruppetenkning", "Gruppen overvurderer seg selv, blir trangsynt og presser mot enighet."],

    /* 5 Makt */
    [5, "Makt", "Å kunne påvirke en situasjon til sin fordel, også når andre er uenige."],
    [5, "Byttemakt", "Makt fordi man kontrollerer noe andre trenger. Avhengighet er nøkkelordet."],
    [5, "Overtalelse", "Makt gjennom argumentenes innhold og retorikk."],
    [5, "Manipulering", "Skjult makt der noen holder saker eller informasjon unna dagsordenen."],
    [5, "Systemisk makt", "Skjult makt som ligger i struktur, kultur og normer og ikke kan plasseres hos én person."],
    [5, "Autoritet", "Legitim makt som de underordnede gir lederen."],
    [5, "Aksepteringssonen", "Området der ansatte godtar ordrer fordi de ligger innenfor det kontrakten tilsier."],
    [5, "Bemyndiggjøring", "Å gi makt og handlingsrom til ansatte, strukturelt og psykologisk (empowerment)."],
    [5, "Avmakt", "Å ikke kunne bestemme over egen situasjon: forsøk, hjelpeløshet, gi opp."],
    [5, "Funksjonell konflikt", "Uenighet på et moderat nivå som gir bedre beslutninger."],

    /* 6 Omgivelser */
    [6, "Omgivelser", "Alt utenfor organisasjonen som påvirker den: marked, myndigheter, teknologi, kultur."],
    [6, "Domene", "Den delen av omgivelsene organisasjonen samhandler direkte med: kunder, leverandører, konkurrenter, tilsyn."],
    [6, "Organisatorisk felt", "Alle organisasjoner som til sammen utgjør et anerkjent område, som høyere utdanning."],
    [6, "Tekniske omgivelser", "Marked og konkurranse, der organisasjonen belønnes for effektivitet og det den produserer."],
    [6, "Institusjonelle omgivelser", "Normer og forventninger i samfunnet, der organisasjonen belønnes for å fremstå legitim."],
    [6, "Legitimitet", "At omgivelsene oppfatter organisasjonen som riktig og akseptabel."],
    [6, "Isomorfi", "At organisasjoner i samme felt blir like fordi de kopierer hverandres oppskrifter."],
    [6, "Dynamiske omgivelser", "Omgivelser som endrer seg raskt og uforutsigbart."],
    [6, "Heterogene omgivelser", "Mange og ulike aktører med ulike krav."],
    [6, "Ressursavhengighet", "Organisasjonen trenger ressurser utenfra, og den som er minst avhengig, får makt."],

    /* 7 Motivasjon */
    [7, "Motivasjon", "En indre psykologisk prosess som får oss til å handle, gir retning og forsterker viljen."],
    [7, "Indre motivasjon", "Selve oppgaven motiverer, fordi den er interessant eller gir mestring."],
    [7, "Ytre motivasjon", "Det som motiverer ligger utenfor oppgaven, som lønn eller bonus."],
    [7, "Prososial motivasjon", "Ønsket om å gjøre noe godt for andre."],
    [7, "Selvrealisering", "Det øverste nivået hos Maslow: å utvikle seg og bli den man kan bli."],
    [7, "Hygienefaktorer", "Lønn, arbeidsforhold og ledelse: forhindrer misnøye, men skaper ikke motivasjon (Herzberg)."],
    [7, "Forventning (Vroom)", "Troen på at innsats fører til prestasjon: «klarer jeg det?»"],
    [7, "Instrumentalitet", "Troen på at prestasjon fører til belønning: «får jeg den?»"],
    [7, "Valens", "Hvor mye man ønsker belønningen: «vil jeg ha den?»"],

    /* 8 Kommunikasjon */
    [8, "Hjulnettverk", "Alt går via én person i midten. Raskt ved enkle oppgaver, men lite tilfredsstillende for de andre."],
    [8, "Sirkelnettverk", "Hver snakker bare med naboene. Tregt, ingen klar leder."],
    [8, "Alle kanaler", "Hver person snakker direkte med hver av de andre. Best ved komplekse oppgaver, men tidkrevende."],
    [8, "Strukturelle hull", "Manglende forbindelser i et nettverk. Den som bygger bro, får makt og ny informasjon."],
    [8, "Virtuelle team", "Team som samarbeider digitalt. Vanskeligst er å bygge tillit uten fysisk nærhet."],

    /* 9 Beslutninger */
    [9, "Begrenset rasjonalitet", "Vi har for lite informasjon, tid og kapasitet til å finne det beste, og velger det første som er godt nok (Simon)."],
    [9, "Satisficing", "Å velge det første alternativet som er godt nok, ikke det beste."],
    [9, "Regelmodellen", "Beslutninger tas ved å følge regler og rutiner: «hva gjør vi i slike situasjoner?»"],
    [9, "Forhandlingsmodellen", "Beslutningen blir et kompromiss mellom grupper med ulike interesser og makt."],
    [9, "Kommunikativ rasjonalitet", "Man diskuterer seg frem til enighet gjennom de beste argumentene."],
    [9, "Inkrementell modell", "Små skritt fra det man har i dag, i stedet for store omveltninger."],
    [9, "Garbage can", "Problemer, løsninger, deltakere og valgsituasjoner flyter fritt og møtes tilfeldig."],

    /* 10 Læring og innovasjon */
    [10, "Individuell læring", "Den enkelte tilegner seg ny kunnskap eller atferd."],
    [10, "Organisatorisk læring", "Kunnskapen blir en del av rutiner, systemer og kultur, og blir værende når folk slutter."],
    [10, "Kognitiv læringsteori", "Læring skjer gjennom indre tankeprosesser: forståelse, refleksjon og innsikt."],
    [10, "Sosial læringsteori", "Vi lærer ved å observere og etterligne andre (Bandura)."],
    [10, "Taus kunnskap", "Kunnskap i hodet og kroppen som er vanskelig å sette ord på, som erfaring."],
    [10, "Eksplisitt kunnskap", "Kunnskap som kan skrives ned og deles, som manualer og rapporter."],
    [10, "Enkelkretslæring", "Å rette feil innenfor dagens regler og mål."],
    [10, "Dobbeltkretslæring", "Å stille spørsmål ved selve reglene og målene."],
    [10, "Absorptiv kapasitet", "Evnen til å fange opp, forstå og bruke ny kunnskap utenfra."],
    [10, "Innovasjon", "En ny idé som blir tatt i bruk og skaper verdi."],
    [10, "Oppfinnelse", "En ny idé eller ting som ennå ikke er tatt i bruk kommersielt."],
    [10, "Inkrementell innovasjon", "Små forbedringer av noe som finnes fra før."],
    [10, "Radikal innovasjon", "Noe helt nytt som endrer et marked eller en bransje."],
    [10, "Stiavhengighet", "Tidligere valg låser fremtidige valg, som QWERTY-tastaturet."],

    /* 11 Ledelse og endring */
    [11, "Direkte ledelse", "Å påvirke ansatte ansikt til ansikt: samtaler, ordrer, støtte og inspirasjon."],
    [11, "Indirekte ledelse", "Å påvirke gjennom mål, strategi, struktur og kultur."],
    [11, "Autoritær lederstil", "Lederen bestemmer alene. Raskt, men kan gi lav motivasjon."],
    [11, "Demokratisk lederstil", "De ansatte er med på beslutningene. Gir eierskap, men tar tid."],
    [11, "Oppgaveorientert ledelse", "Fokus på struktur, mål og resultater."],
    [11, "Relasjonsorientert ledelse", "Fokus på trivsel, støtte og gode relasjoner."],
    [11, "Transformasjonsledelse", "Lederen inspirerer og løfter de ansatte gjennom visjon og verdier."],
    [11, "Proaktiv endring", "Å endre seg i forkant, før omgivelsene tvinger en til det."],
    [11, "Reaktiv endring", "Å endre seg som svar på press eller krise."],

    /* 12 Økonomi */
    [12, "Årsregnskap", "Resultatregnskap, balanse og noter. Gir eiere, långivere og myndigheter et pålitelig bilde av virksomheten."],
    [12, "Resultatregnskap", "Inntekter minus kostnader over en periode. Viser overskudd eller underskudd."],
    [12, "Balanse", "Et øyeblikksbilde av eiendeler, egenkapital og gjeld på én dato."],
    [12, "Anleggsmidler", "Eiendeler til varig bruk, som bygninger, maskiner og biler."],
    [12, "Omløpsmidler", "Eiendeler som omsettes raskt: lager, kundefordringer og kontanter."],
    [12, "Likviditet", "Evnen til å betale regningene når de forfaller."],
    [12, "Soliditet", "Evnen til å tåle tap over tid, ofte målt som egenkapitalandel."],
    [12, "Lønnsomhet", "Hvor godt virksomheten tjener penger på det den gjør."],
    [12, "Arbeidskapital", "Omløpsmidler minus kortsiktig gjeld. En buffer, men lager er ikke kontanter."],
    [12, "Avskrivninger", "Kostnaden for et anleggsmiddel fordelt over levetiden. En kostnad, men ingen utbetaling."],
    [12, "Egenkapital", "Eiernes andel av eiendelene: eiendeler minus gjeld."],

    /* 13 Metode */
    [13, "Kvantitativ metode", "Tall og målinger, mange enheter, statistikk. Svarer på hvor mange og hvor ofte."],
    [13, "Kvalitativ metode", "Ord og tolkning, få enheter, dybde. Svarer på hvorfor og hvordan noe oppleves."],
    [13, "Forskningsløken", "Saunders' modell i seks lag, fra filosofi ytterst til teknikker innerst."],
    [13, "Ontologi", "Læren om hva virkeligheten er, altså hva som finnes."],
    [13, "Epistemologi", "Læren om hva som er gyldig kunnskap, og hvordan vi kan vite noe."],
    [13, "Aksiologi", "Hvilken rolle forskerens egne verdier spiller."],
    [13, "Positivisme", "Virkeligheten er objektiv og kan måles. Henger ofte sammen med tall."],
    [13, "Interpretivisme", "Virkeligheten tolkes subjektivt og må forstås innenfra."],
    [13, "Deduktiv tilnærming", "Fra teori til data: man tester en teori."],
    [13, "Induktiv tilnærming", "Fra data til teori: man bygger teori ut fra det man finner."],
    [13, "Longitudinell studie", "Data samles inn over tid, ikke på ett tidspunkt."],
    [13, "Vitenskapelig kunnskap", "Systematisk, etterprøvbar og bygger på metode. Står i motsetning til en personlig mening."],

    /* 14 Digitalisering, KI og etikk */
    [14, "Digitalt materiale", "Analog informasjon gjort digital, som skannede dokumenter og e-bøker."],
    [14, "Digitalisering", "Å bruke digital teknologi til å forbedre prosesser som finnes fra før."],
    [14, "Digital transformasjon", "Grunnleggende endring av forretningsmodell, prosesser og kultur ved hjelp av digital teknologi."],
    [14, "Digital innovasjon", "Nye produkter, tjenester eller prosesser basert på digital teknologi."],
    [14, "Overvåkningskapitalisme", "Selskaper samler data om atferden vår og selger forutsigelser om den (Zuboff)."],
    [14, "KI-bias", "KI lærer av skjeve data og kan forsterke diskriminering."],
    [14, "Representational harm", "KI fremstiller grupper på en stereotyp eller nedverdigende måte."],
    [14, "KI-loven (AI Act)", "EU-regulering som deler KI inn etter risikonivå, fra uakseptabel til minimal."],
    [14, "Wicked problems", "Floker uten én riktig løsning og uten klar slutt, der hvert forsøk endrer problemet (Rittel & Webber)."],

    /* 15 Navn og teorier */
    [15, "Mintzberg", "Fem deler, koordineringsmekanismer og fem strukturkonfigurasjoner."],
    [15, "Porter", "Tre generiske strategier: kostnadsledelse, differensiering og fokus."],
    [15, "Weber", "Byråkratiet og tre typer autoritet: legal, tradisjonell og karismatisk."],
    [15, "Fayol", "Kontrollspenn og klassisk administrasjonsteori."],
    [15, "Chandler", "Struktur følger strategi."],
    [15, "Burns & Stalker", "Mekanisk og organisk struktur."],
    [15, "Schein", "Tre kulturnivåer: artefakter, verdier og grunnleggende antakelser."],
    [15, "Cameron & Quinn", "Fire kulturtyper: klan, adhokrati, hierarki og marked."],
    [15, "Cyert & March", "Organisasjonen som en koalisjon av interessegrupper."],
    [15, "Lukes", "Maktens tre dimensjoner: åpen, dagsorden og tanker og ønsker."],
    [15, "Milgram", "Lydighetsforsøket som viser hvor sterk profesjonell autoritet er."],
    [15, "Maslow", "Behovspyramiden, fra fysiologiske behov til selvrealisering."],
    [15, "Herzberg", "Tofaktorteorien: hygienefaktorer og motivasjonsfaktorer."],
    [15, "Vroom", "Forventningsteori: forventning × instrumentalitet × valens."],
    [15, "Simon", "Begrenset rasjonalitet og satisficing."],
    [15, "Cohen, March & Olsen", "Garbage can-modellen for beslutninger."],
    [15, "Nonaka & Takeuchi", "SECI-modellen for kunnskapsdeling mellom taus og eksplisitt kunnskap."],
    [15, "Argyris & Schön", "Enkelkrets- og dobbeltkretslæring."],
    [15, "Bandura", "Sosial læringsteori: vi lærer av rollemodeller."],
    [15, "Blake & Mouton", "Ledergitteret: omsorg for oppgaven og for menneskene."],
    [15, "Dunphy & Stace", "Endringsstrategier etter omfang og stil."],
    [15, "Saunders", "Forskningsløken."],
    [15, "Zuboff", "Overvåkningskapitalisme."],
    [15, "Rittel & Webber", "Wicked problems."]
  ];

  function slug(t) {
    return t.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function kilde(tema) {
    return IKKE_BOKA[tema] ? "Forelesning – sjekk notatene" : "Jacobsen & Thorsvik";
  }

  var kort = [];
  B.forEach(function (b, i) {
    var tema = b[0], navn = b[1], def = b[2], id = slug(navn);
    var felles = {
      fag: "inec1821", stokk: "begreper", kapittel: 0,
      seksjon: String(tema), gruppe: TEMA[tema], tittel: TEMA[tema],
      merke: TEMA[tema], kilde: kilde(tema), sjekket: false
    };
    kort.push(Object.assign({}, felles, {
      id: F + "h-" + id, nivaa: 1, type: "hurtig", etikett: "Begrep",
      begrep: navn, setning: def
    }));
    /* Tre gale svar fra samme tema, nærmeste naboer i lista først. */
    var sosken = B.filter(function (x) { return x[0] === tema && x[1] !== navn; }).map(function (x) { return x[1]; });
    var pos = B.filter(function (x) { return x[0] === tema; }).map(function (x) { return x[1]; }).indexOf(navn);
    var naer = sosken.slice().sort(function (a, c) {
      var ia = B.filter(function (x) { return x[0] === tema; }).map(function (x) { return x[1]; }).indexOf(a);
      var ic = B.filter(function (x) { return x[0] === tema; }).map(function (x) { return x[1]; }).indexOf(c);
      return Math.abs(ia - pos) - Math.abs(ic - pos);
    });
    if (naer.length >= 3) {
      kort.push(Object.assign({}, felles, {
        id: F + "d-" + id, nivaa: 2, type: "begrep", etikett: "Definisjon",
        sporsmaal: def, valg: [navn].concat(naer.slice(0, 3)),
        etter: "<b>" + navn + "</b>. " + def
      }));
    }
  });

  window.GONGBU_BEGREPSLISTE_TEMA = TEMA;
  window.GONGBU_KORTSTOKK = (window.GONGBU_KORTSTOKK || []).concat(kort);
})();
