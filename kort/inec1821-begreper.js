/* ============================================================
   gong-bu · kortstokk · INEC1821 · hurtiglæring

   Begrepene manuset bruker, og de du bør kunne hvis sensor spør,
   hver i én setning. Kortene er raske: du ser begrepet, sier
   setningen høyt, snur kortet og sier hvor nær du var.

   Definisjonene følger Jacobsen & Thorsvik (6. utg.) og
   bokoppsummeringen din. «I manuset» viser hvor begrepet brukes.
   Den siste gruppen er tallene i manuset.

     kortstokk.html?fag=inec1821&stokk=nyby-begreper

   [nr, gruppe, merke, begrep, setning, i manuset]
   Alle står som «sjekket: false» til du har sjekket dem mot boka.
   ============================================================ */

(function () {
  "use strict";

  var F = "inec1821/begrep/";
  var GRUPPE = {
    1: "Mål og måling", 2: "Målforskyvning", 3: "Struktur",
    4: "Makt", 5: "Omgivelser og samarbeid", 6: "Læring og endring", 7: "Tallene"
  };

  var B = [
    /* 1 Mål og måling */
    [1, 1, "2.3", "Kompleks tjenesteyting",
      "Målet er ikke bare å levere en tjeneste, men å endre mottakeren, og derfor er det vanskelig å vite hva som virker.",
      "Nyby skal gjøre de eldre mindre ensomme, ikke bare levere besøk."],
    [2, 1, "2.3", "Sammenheng mellom mål og midler",
      "Innsikt i hvilke tiltak som faktisk gir resultat; den er svak når mange ting påvirker utfallet.",
      "Går ensomheten ned, skyldes det Nyby eller noe annet?"],
    [3, 1, "2.3", "Realistiske mål",
      "Mål organisasjonen faktisk kan nå med de ressursene og den innsikten den har; urealistiske mål kan demotivere.",
      "43 000 heltidsstillinger er et løfte som ikke nødvendigvis holder."],
    [4, 1, "2.6", "Effektivitet",
      "I hvilken grad organisasjonen når målene sine med knappe ressurser.",
      "Nivå 5, Kostnad: hvor godt kommunen når målet, sett opp mot hva det koster."],
    [5, 1, "2.6", "Produktivitet",
      "Ressursene som går med til å produsere én enhet, altså kostnad per enhet.",
      "Billige oppdrag betyr ikke at de eldre har fått det bedre. Derfor holder ikke produktivitet."],
    [6, 1, "2.6", "Balansert målstyring",
      "Å måle effektivitet med flere indikatorer i fire dimensjoner, både på kort og lang sikt, i stedet for ett snevert tall.",
      "De fem nivåene ligner balansert målstyring."],
    [7, 1, "2.8", "Målkonflikt",
      "Når ulike mål ikke kan nås samtidig, for eksempel lave kostnader og høy kvalitet.",
      "Spar penger på omsorg eller gi de eldre mer kontakt."],

    /* 2 Målforskyvning */
    [8, 2, "2.8", "Målforskyvning",
      "At organisasjonens egentlige mål blir skjøvet til side til fordel for andre mål.",
      "Når kommunen bare teller oppdrag, forsvinner målet om at de eldre skal få det bedre."],
    [9, 2, "2.8", "Suboptimalisering",
      "Silotenkning: hver enhet jobber for sitt eget beste i stedet for helhetens.",
      "Helse og omsorg betaler, mens gevinsten kan havne hos NAV."],
    [10, 2, "2.8", "Overmåling",
      "Man måler det som er lett å måle, og da jobber folk for tallet i stedet for målet: du får det du måler.",
      "Ett stort oppdrag kan bli delt i fem små."],
    [11, 2, "2.8", "Regelfokusering",
      "Når det å følge reglene blir viktigere enn målet reglene skulle tjene.",
      "Ikke i manuset, men den tredje formen for målforskyvning."],

    /* 3 Struktur */
    [12, 3, "2.5", "Digital plattform",
      "En infrastruktur der tilbydere og brukere finner hverandre og utveksler informasjon og tjenester.",
      "Nyby kobler eldre, frivillige og kommunen. Plattformen har flere sider."],
    [13, 3, "3.3", "Funksjonsbasert struktur",
      "Inndeling etter fagfunksjoner; den gir faglig dybde, men kan skape siloer.",
      "Kommunen er delt i siloer med ulike insentiver."],
    [14, 3, "3.5", "Integratorposisjon",
      "En stilling som koordinerer mellom flere avdelinger uten å ha beslutningsmyndighet over dem.",
      "En nøytral måleansvarlig på tvers av siloene."],
    [15, 3, "3.4", "Linje og stab",
      "Linjen har beslutningsmyndighet langs hierarkiet; staben gir faglig støtte og råd uten linjemyndighet.",
      "Måleansvarlig kan være en stabsfunksjon som rapporterer til ledelsen."],

    /* 4 Makt */
    [16, 4, "5.2", "Makt",
      "At en person eller gruppe kan påvirke en situasjon til egen fordel.",
      "Den som forteller om verdien, har makt over hva kommunen tror."],
    [17, 4, "5.4", "Kontroll over informasjon",
      "Maktbase nr. 3: Den som har informasjon andre mangler, kan styre hva de tror og bestemmer.",
      "I dag er det Nyby som forteller om verdien."],
    [18, 4, "5.4", "Asymmetrisk informasjon",
      "Informasjonen er ujevnt fordelt, og den som vet mest, kan fremheve det positive og la det negative ligge.",
      "Leverandøren vet mer enn kunden."],
    [19, 4, "5.4", "Ufullstendig informasjon",
      "Ingen kan ha full informasjon om en sak som ikke er helt enkel.",
      "Kommunen kan aldri vite alt om hva Nyby gjør, og trenger derfor egne tall."],
    [20, 4, "5.4", "Kontroll over dagsordenen",
      "Maktbase nr. 2: å bestemme hvem som deltar, og dermed hvilke synspunkter som blir hørt.",
      "Hvem får si noe om verdien: Nyby, kommunen eller de eldre?"],
    [21, 4, "5.2", "Overtalelse",
      "Å få gjennomslag med argumenter og retorikk. Kunnskap og gode historier kan også kjøpes.",
      "43 000 brukt som salgstall, og forsøk som skal gi sterke fortellinger."],
    [22, 4, "5.2", "Manipulering",
      "Å holde saker eller opplysninger skjult, så beslutninger tas på feil grunnlag.",
      "Bare de gode tallene vises fram."],
    [23, 4, "5.3", "Interessentmodellen",
      "Organisasjonen er en arena der interne og eksterne grupper har ulike interesser i den.",
      "Kommunen, Nyby, de eldre, de frivillige og NAV vil ikke det samme."],

    /* 5 Omgivelser og samarbeid */
    [24, 5, "6.7", "Dekobling",
      "Tilsynelatende konformitet: Organisasjonen gir inntrykk av å følge kravene, men gjør noe annet i praksis.",
      "Rapporten viser én ting, mens praksis er en annen."],
    [25, 5, "6", "Legitimitet",
      "At organisasjonen oppfattes som akseptabel og passende av omgivelsene.",
      "En app kan gi kommunen et moderne preg, selv om den ikke virker."],
    [26, 5, "6.8", "Prinsipal–agent",
      "Bestilleren (prinsipalen) setter ut en oppgave til en utfører (agenten), som kan ha andre interesser og mer informasjon.",
      "Kommunen er prinsipal, og Nyby er agent."],
    [27, 5, "6.8", "Partnerskap",
      "Samarbeid mellom mer likeverdige parter, med mindre hierarki enn en kontrakt.",
      "Nyby kaller det samarbeid, men kommunen bør ha egne tall."],
    [28, 5, "7.2", "Indre og ytre motivasjon",
      "Indre motivasjon kommer fra selve arbeidet. Ytre motivasjon kommer fra belønning utenfor, som lønn og status.",
      "Nivå 4: Trives de frivillige?"],

    /* 6 Læring og endring */
    [29, 6, "10.3", "Enkeltkretslæring",
      "Å rette feil innenfor de målene og rammene man allerede har. Det er «hvordan»-læring.",
      "Hvordan kunne appen vært brukt bedre?"],
    [30, 6, "10.3", "Dobbeltkretslæring",
      "Å stille spørsmål ved selve målene og antakelsene. Det er «hvorfor»-læring.",
      "Var en app riktig løsning for de eldre?"],
    [31, 6, "10", "Organisatorisk læring",
      "Når kollektiv kunnskap endrer kollektiv atferd i organisasjonen.",
      "Det Tynset lærte, kan andre kommuner bruke."],
    [32, 6, "11", "Digital transformasjon",
      "Radikal endring skapt av at samfunnet digitaliseres.",
      "Oppgaven: endring, digital innovasjon og transformasjon."],
    [33, 6, "—", "Gevinstrealisering",
      "Å planlegge, måle og følge opp at et tiltak faktisk gir de gevinstene man ventet, med et nullpunkt å måle mot.",
      "Modellen bygger på gevinstrealisering, men kommunen eier tallene."],

    /* 7 Tallene */
    [34, 7, "Side 1", "337 og 665",
      "337 personer over 80 år i Tynset i dag. SSB forutser rundt 665 i 2050, og selv det laveste anslaget gir 75 prosent økning.",
      "Behovet for hjelp har ikke blitt borte."],
    [35, 7, "Side 1", "75 av 180",
      "I 2023 var 75 av 180 fra frivillighetssentralen registrert i Nyby.",
      "Det viser bruk, ikke virkning."],
    [36, 7, "Side 1", "2019 til 1. juli 2026",
      "Tynset brukte Nyby i sju år og avsluttet samarbeidet første juli i år.",
      "Hva fikk kommunen igjen for sju år?"],
    [37, 7, "Side 2", "3, 6 og 12 måneder",
      "Kommunen sammenligner med nullpunktet etter tre, seks og tolv måneder.",
      "Plattformen sender data underveis."],
    [38, 7, "Side 2", "43 000",
      "Nyby regner seg frem til 43 000 heltidsstillinger. Tallet bygger på 19 personer på ett sykehjem i Lillestrøm over fem dager.",
      "Brukes som salgstall."],
    [39, 7, "Side 2", "Tre spørsmål til den eldre",
      "Følte du deg trygg? Fikk du kontakt? Vil du ha samme frivillige igjen? Den eldre svarer anonymt to dager etter besøket.",
      "Nivå 2, Brukerne."]
  ];

  var kort = B.map(function (b) {
    return {
      id: F + String(b[0]).padStart(2, "0"),
      fag: "inec1821",
      stokk: "nyby-begreper",
      kapittel: 0,
      seksjon: String(b[1]),
      gruppe: GRUPPE[b[1]],
      nivaa: 1,
      type: "hurtig",
      tittel: GRUPPE[b[1]],
      etikett: b[1] === 7 ? "Tall" : "Begrep",
      merke: b[2],
      begrep: b[3],
      setning: b[4],
      manus: b[5],
      kilde: b[1] === 7 ? "Manuset" : "Jacobsen & Thorsvik, " + b[2],
      sjekket: false
    };
  });

  window.GONGBU_KORTSTOKK = (window.GONGBU_KORTSTOKK || []).concat(kort);
})();
