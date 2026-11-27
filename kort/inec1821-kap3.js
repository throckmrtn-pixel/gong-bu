/* ============================================================
   gong-bu · kortstokk · INEC1821 · kapittel 3 · Organisasjonsstruktur

   Bygd på Idas egne notater til 3.1–3.5, kontrollert mot
   Jacobsen & Thorsvik, «Hvordan organisasjoner fungerer», kap. 3.
   3.6 og utover kommer når notatene er der.

   Alle kort står som «sjekket: false» til du har lest dem. Appen
   viser da et UKONTROLLERT-merke, akkurat som kortene i «50 Kort/».
   Er et kort feil: rett det her eller slett det. Har du lest et
   kort og det stemmer: sett sjekket til true.

   Feltene
     id        fast og unikt — framdriften henger på den
     seksjon   delkapittel i boka
     nivaa     1 gjenkjenning · 2 forklaring · 3 skille · 4 eksamen
     type      begrep · praksis · par · skriv · sorter · feil · case
     tittel    navnet på korttypen øverst (valgfritt)
     valg      flervalg: FØRSTE alternativ er fasit, appen stokker
     etter     vises etter svaret
     fasit     skrivekort, finn feilen og case (enkel HTML: <b>)
     kategorier / utsagn   sorter: [tekst, indeks i kategorier]
     biter / rett          finn feilen: setningen i biter, rett = feil bit
     venstre / hoyre / fasit   par: fasit[venstre] = indeks i hoyre
     sjekk     case: kriterier du måler svaret mot
     kilde     hvor du slår det opp
   ============================================================ */

(function () {
  "use strict";

  var F = "inec1821/k3/";

  var KORT = [

    /* ====================================================== 3.1 */

    {
      id: F + "formell-struktur", seksjon: "3.1", nivaa: 1, type: "begrep",
      sporsmaal: "Arbeidsdeling og systemer for koordinering, styring og kontroll, vedtatt i et formelt beslutningsforum og vanligvis skriftlig nedfelt.",
      valg: ["Formell organisasjonsstruktur", "Organisasjonskultur", "Koordineringsmekanisme", "Linjeorganisasjon"],
      etter: "Strukturen kalles organisasjonens <b>skjelett</b>. Den står i regelverk og organisasjonskart.",
      kilde: "Notatet ditt, 3.1"
    },
    {
      id: F + "hvorfor-makt", seksjon: "3.1", nivaa: 1, type: "praksis",
      sporsmaal: "To avdelinger krangler om hvem som skal få budsjettøkningen neste år. Hvilken grunn til å studere struktur viser dette?",
      valg: ["Makt og konflikt", "Beslutninger", "Kommunikasjon", "Arbeidsmiljø og motivasjon"],
      etter: "Strukturen fordeler <b>ressurser</b>, og folk er sjelden enige om riktig fordeling. Strukturen gir også formell makt gjennom lederstillinger.",
      kilde: "Notatet ditt, 3.1"
    },
    {
      id: F + "hvorfor-arbeidsmiljo", seksjon: "3.1", nivaa: 1, type: "praksis",
      sporsmaal: "Hvor mye du selv får bestemme i jobben, hvilke ferdigheter den krever og hvem du jobber tett med. Hva handler dette om?",
      valg: ["Arbeidsmiljø og motivasjon", "Effektivitet og produktivitet", "Innovasjon", "Beslutninger"],
      etter: "Strukturen bestemmer i stor grad den enkeltes <b>arbeidsforhold</b>.",
      kilde: "Notatet ditt, 3.1"
    },
    {
      id: F + "skjelettet", seksjon: "3.1", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Strukturen kalles organisasjonens skjelett. Velg ett område den påvirker, og forklar hvordan.",
      hjelp: "Seks å velge mellom. Én god forklaring er bedre enn seks navn.",
      fasit: "Seks områder: <b>effektivitet og produktivitet</b> (arbeidsdeling gir spesialisering), <b>arbeidsmiljø og motivasjon</b>, <b>kommunikasjon</b> (hvem snakker med hvem), <b>beslutninger</b> (hvem deltar og med hvilket mandat), <b>makt og konflikt</b> (fordeling av ressurser) og <b>innovasjon</b> (noen strukturer fanger opp nye ideer bedre).",
      kilde: "Notatet ditt, 3.1"
    },

    /* ====================================================== 3.2 */

    {
      id: F + "fire-sporsmal", seksjon: "3.2", nivaa: 3, type: "sorter", tittel: "Sorter",
      sporsmaal: "Hvilket av de fire spørsmålene må strukturen svare på her?",
      kategorier: ["Oppgaver", "Myndighet", "Koord.", "Kontroll"],
      utsagn: [
        ["Hvem skal ha ansvar for innkjøp?", 0],
        ["En kunde bestiller plutselig dobbelt så mye. Hvem avgjør?", 1],
        ["To ansatte som ikke vil samarbeide, må likevel", 2],
        ["Man registrerer når ansatte kommer og går", 3],
        ["Over 15–20 ansatte må folk deles inn i grupper", 0],
        ["To ansatte blir ikke enige om beste fremgangsmåte", 1]
      ],
      etter: "Fire spørsmål: hvordan <b>fordele oppgaver</b>, hvordan <b>fordele myndighet</b>, hvordan <b>koordinere</b>, og hvordan sikre at ansatte <b>gjør det de er betalt for</b>.",
      kilde: "Notatet ditt, 3.2"
    },
    {
      id: F + "struktur-feil", seksjon: "3.2", nivaa: 3, type: "feil",
      biter: ["Formell struktur skaper stabilitet og regularitet,", "gjør atferden forutsigbar,", "og bestemmes av hver ansatt underveis i arbeidet."],
      rett: 2,
      fasit: "Formell struktur er <b>vedtatt i et formelt beslutningsforum</b> og vanligvis skriftlig nedfelt, ikke noe hver enkelt avgjør underveis.",
      kilde: "Notatet ditt, 3.1–3.2"
    },
    {
      id: F + "byggeklossene", seksjon: "3.2", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Du starter en bedrift med tre venner. Hvorfor holder det ikke i lengden at alle bare samarbeider som de vil?",
      hjelp: "Tenk vekst, uenighet og folk som ikke vil.",
      fasit: "Med mange ansatte <b>kan ikke alle snakke med alle</b>, og det er vanskelig å se hvem man bør samarbeide med. Noen <b>vil ikke</b> samarbeide, og ved uenighet eller uforutsette saker må <b>noen ha myndighet</b> til å avgjøre. Strukturen gir stabilitet og forutsigbarhet.",
      kilde: "Notatet ditt, 3.2"
    },

    /* ====================================================== 3.3 · arbeidsdeling */

    {
      id: F + "scientific-management", seksjon: "3.3", nivaa: 1, type: "begrep",
      sporsmaal: "Sterk spesialisering der enkle oppgaver deles i så mange deloppgaver som mulig, og hver ansatt får sin egen avgrensede oppgave.",
      valg: ["Scientific Management", "Funksjonsbasert gruppering", "Byråkratiet", "Standardisering av arbeidsoppgaver"],
      etter: "Taylors retning, også kalt <b>taylorismen</b>. Eksempelet hans var stålkuler laget i over 20 operasjoner av ulike personer.",
      kilde: "Margnotatet ditt, 3.3"
    },
    {
      id: F + "taylor-kritikk", seksjon: "3.3", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Hva er hovedkritikken mot taylorismen, og hvorfor brukes sterk spesialisering likevel i dag?",
      hjelp: "To ledd: kritikken og grunnen.",
      fasit: "Kritikken: <b>monotone og kjedelige jobber</b>, fremmedgjøring og motivasjonsproblemer. Likevel brukes den fordi den <b>fremmer produktiviteten</b>: man utvikler spisskompetanse og sparer tid på å bytte verktøy og sted.",
      kilde: "Notatet ditt, 3.3 · individnivå"
    },
    {
      id: F + "funksjonsbasert", seksjon: "3.3", nivaa: 1, type: "begrep",
      sporsmaal: "Likeartede oppgaver, og kunnskapen som trengs for å løse dem, samles i samme enhet.",
      valg: ["Funksjonsbasert gruppering", "Markedsbasert gruppering", "Matrisestruktur", "Prosjektorganisasjon"],
      etter: "To varianter: etter <b>funksjon i produksjonsprosessen</b> eller etter <b>samme kunnskap/teknologi</b>.",
      kilde: "Notatet ditt, 3.3 · prinsipp 1"
    },
    {
      id: F + "markedsbasert", seksjon: "3.3", nivaa: 1, type: "begrep",
      sporsmaal: "Alle funksjoner som trengs for å betjene ett produkt, én kundegruppe eller ett geografisk område, samles i samme enhet.",
      valg: ["Markedsbasert gruppering", "Funksjonsbasert gruppering", "Flerdimensjonal struktur", "Linjeorganisasjon"],
      etter: "Det motsatte av funksjonsbasert: likeartede oppgaver (som salg) blir <b>spredt</b> på flere enheter.",
      kilde: "Notatet ditt, 3.3 · prinsipp 2"
    },
    {
      id: F + "praksis-hoyskole", seksjon: "3.3", nivaa: 1, type: "praksis",
      sporsmaal: "En høyskole samler alle økonomene i én enhet og alle matematikerne i en annen. Alle underviser. Hvilket prinsipp er dette?",
      valg: ["Funksjonsbasert, etter kunnskap", "Funksjonsbasert, etter funksjon i prosessen", "Markedsbasert, etter klientell", "Markedsbasert, etter produkt"],
      etter: "De yter samme tjeneste, men er gruppert etter <b>hva de kan</b>.",
      kilde: "Notatet ditt, 3.3 · prinsipp 1"
    },
    {
      id: F + "praksis-parfyme", seksjon: "3.3", nivaa: 1, type: "praksis",
      sporsmaal: "En parfymeprodusent har én enhet for markedsundersøkelser, én for utvikling, én for produksjon og én for salg. Hvilket prinsipp er dette?",
      valg: ["Funksjonsbasert, etter funksjon i prosessen", "Funksjonsbasert, etter kunnskap", "Markedsbasert, etter produkt", "Matrisestruktur"],
      etter: "Produksjonsprosessen er delt i <b>funksjoner</b>, og hver funksjon er én enhet.",
      kilde: "Notatet ditt, 3.3 · prinsipp 1"
    },
    {
      id: F + "praksis-flyktning", seksjon: "3.3", nivaa: 1, type: "praksis",
      sporsmaal: "En kommune samler alt som har med flyktninger å gjøre i ett eget flyktningkontor. Hvilket prinsipp er dette?",
      valg: ["Markedsbasert, etter klientell", "Markedsbasert, etter produkt", "Funksjonsbasert, etter funksjon i prosessen", "Funksjonsbasert, etter kunnskap"],
      etter: "Alle oppgaver rettet mot <b>samme brukergruppe</b> i én enhet. Var det samlet etter fag (alle jurister for seg), hadde det vært funksjonsbasert.",
      kilde: "Notatet ditt, 3.3 · prinsipp 2"
    },
    {
      id: F + "praksis-medie", seksjon: "3.3", nivaa: 1, type: "praksis",
      sporsmaal: "En mediebedrift har én avdeling for TV-program, én for dataspill og én for musikk. Hvilket prinsipp er dette?",
      valg: ["Markedsbasert, etter produkt", "Markedsbasert, etter klientell", "Markedsbasert, etter geografi", "Funksjonsbasert, etter kunnskap"],
      etter: "Alle oppgaver knyttet til <b>ett produkt</b> samles i samme enhet.",
      kilde: "Notatet ditt, 3.3 · prinsipp 2"
    },
    {
      id: F + "praksis-geografi", seksjon: "3.3", nivaa: 1, type: "praksis",
      sporsmaal: "En bedrift oppretter én avdeling for Europa og én for Asia. Hvilket prinsipp er dette?",
      valg: ["Markedsbasert, etter geografi", "Markedsbasert, etter klientell", "Funksjonsbasert, etter funksjon i prosessen", "Flerdimensjonal struktur"],
      etter: "Alt som retter seg mot <b>samme område</b> havner i samme enhet.",
      kilde: "Notatet ditt, 3.3 · prinsipp 2"
    },
    {
      id: F + "sorter-funksjon-marked", seksjon: "3.3", nivaa: 3, type: "sorter", tittel: "Sorter",
      sporsmaal: "Fordeler og ulemper om hverandre. Hvilken inndeling hører dette til?",
      kategorier: ["Funksjon", "Marked"],
      utsagn: [
        ["Maksimal spesialisering", 0],
        ["Nærhet til og fokus på markedet", 1],
        ["Silotenkning og avdelingsegoisme", 0],
        ["Fare for dobbeltarbeid", 1],
        ["Stordriftsfordeler", 0],
        ["Helhetlig produkt- og kundetenkning", 1]
      ],
      etter: "Fordelene ved den ene er ulempene ved den andre. Kan du den ene siden, kan du utlede den andre.",
      kilde: "Notatet ditt, 3.3"
    },
    {
      id: F + "speil-marked", seksjon: "3.3", nivaa: 2, type: "skriv", tittel: "Speilkortet",
      sporsmaal: "Funksjonsbasert inndeling gir stordriftsfordeler og hindrer dobbeltarbeid. Hva blir da ulempene ved markedsbasert inndeling?",
      hjelp: "Én setning holder. Du vurderer selv etterpå.",
      fasit: "Markedsbasert inndeling <b>utnytter ikke stordriftsfordeler</b>, gir <b>fare for dobbeltarbeid</b> og bygger <b>ikke spisskompetanse</b> rundt like funksjoner.",
      sitat: "«Fordel ved denne = ulempe i andre.»",
      kilde: "Notatet ditt, 3.3"
    },
    {
      id: F + "speil-funksjon", seksjon: "3.3", nivaa: 2, type: "skriv", tittel: "Speilkortet",
      sporsmaal: "Markedsbasert inndeling gir nærhet til markedet og helhetlig kundetenkning. Hva blir da svakheten ved funksjonsbasert inndeling?",
      hjelp: "Tenk på kunden.",
      fasit: "<b>Kundenes behov trenger vanskelig inn</b> i enhetene som ikke jobber med salg, og krav til pris og kvalitet forsvinner i spesialistenes <b>båstenkning</b>.",
      sitat: "«Fordel ved denne = ulempe i andre.»",
      kilde: "Notatet ditt, 3.3"
    },
    {
      id: F + "handlingslammelse", seksjon: "3.3", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Hvorfor kan funksjonsbasert inndeling føre til handlingslammelse?",
      hjelp: "Tenk kultur og samordning.",
      fasit: "Det utvikles en <b>fagorientert spesialistkultur</b> (silotenkning) med lite forståelse for de andres arbeid. Lederne sitter <b>hver for seg uten informasjon</b> om hverandre og uten samhandlingen som trengs for å ta beslutninger.",
      kilde: "Notatet ditt, 3.3 · ulemper"
    },
    {
      id: F + "funksjon-feil", seksjon: "3.3", nivaa: 3, type: "feil",
      biter: ["Funksjonsbasert inndeling gir maksimal spesialisering,", "unngår dobbeltarbeid", "og gir sterkt fokus på kundenes behov."],
      rett: 2,
      fasit: "Fokus på kunden er fordelen ved <b>markedsbasert</b> inndeling. Ved funksjonsbasert har kundenes behov tvert imot vanskelig for å trenge inn.",
      kilde: "Notatet ditt, 3.3"
    },
    {
      id: F + "case-mediehus", seksjon: "3.3", nivaa: 4, type: "case",
      casetekst: "Et mediehus er delt i papiravis, digitale medier og TV. Inne i hver av disse jobber nyhets-, kultur- og sportsjournalister hver for seg.",
      sporsmaal: "Hvilke grupperingsprinsipper brukes her, og på hvilket nivå? Begrunn med teori.",
      fasit: "Øverst: <b>markedsbasert gruppering etter produkt</b>, fordi produktene henvender seg til ulike markeder. Under: <b>funksjonsbasert gruppering etter fag</b>. Poenget er at én organisasjon kan bruke <b>ulike prinsipper på ulike nivåer</b>.",
      sjekk: [
        "Jeg navnga begge prinsippene",
        "Jeg sa hvilket nivå hvert av dem ligger på",
        "Jeg begrunnet hvorfor (marked / fagkunnskap)",
        "Jeg brukte minst ett begrep fra pensum riktig"
      ],
      kilde: "Notatet ditt, 3.3 · ulike prinsipper i samme organisasjon"
    },
    {
      id: F + "case-ingenior", seksjon: "3.3", nivaa: 4, type: "case",
      casetekst: "Et rådgivende ingeniørfirma har kontorer i Nord-, Midt- og Sør-Norge, en fagavdeling for prosjektering og egne forretningsområder for infrastruktur og for energi, olje og gass.",
      sporsmaal: "Hvilke prinsipper kombineres her? Hva er fordelen, og hva blir utfordringen?",
      fasit: "Tre prinsipper <b>på samme nivå</b>: geografi og forretningsområde (markedsbasert) og fag (funksjonsbasert). Fordelen: firmaet <b>utnytter ulike måter å spesialisere seg på</b>, rundt regionen, rundt faget og rundt kundene. Utfordringen: å <b>bruke kunnskapen på tvers</b> av enhetene. Det løses med markedslignende kjøp og salg mellom enhetene, eller oftere med <b>prosjekter på tvers</b>.",
      sjekk: [
        "Jeg fant alle tre prinsippene",
        "Jeg så at de ligger på samme nivå",
        "Jeg nevnte både fordelen og utfordringen",
        "Jeg sa hvordan utfordringen kan løses"
      ],
      kilde: "Notatet ditt, 3.3 · ulike prinsipper i samme organisasjon"
    },

    /* ====================================================== 3.3 · matrise og prosjekt */

    {
      id: F + "matrise", seksjon: "3.3", nivaa: 1, type: "begrep",
      sporsmaal: "En horisontal kobling mellom funksjonsbaserte og markedsbaserte enheter, der den ansatte har to likestilte ledere.",
      valg: ["Matrisestruktur", "Prosjektorganisasjon", "Markedsbasert gruppering", "Linjeorganisasjon"],
      etter: "Ved uenighet mellom de to lederne må det forhandles, eller saken går helt til toppledelsen. Den ansatte må holde «to tanker i hodet samtidig».",
      kilde: "Notatet ditt, 3.3 · matrise"
    },
    {
      id: F + "prosjekt", seksjon: "3.3", nivaa: 1, type: "begrep",
      sporsmaal: "En spesifikk oppgave som skal løses innen en tidsfrist, med deltakere fra flere avdelinger.",
      valg: ["Prosjekt", "Basisenhet", "Matrisestruktur", "Team"],
      etter: "Deltakerne må forholde seg både til <b>linjelederen i basisenheten</b> og til <b>prosjektlederen</b>.",
      kilde: "Notatet ditt, 3.3 · prosjekt"
    },
    {
      id: F + "flerdimensjonal", seksjon: "3.3", nivaa: 1, type: "begrep",
      sporsmaal: "En organisasjon som kombinerer mange grupperingsprinsipper, for eksempel fag, geografi og kundegruppe.",
      valg: ["Flerdimensjonal struktur", "Todimensjonal matrise", "Markedsbasert gruppering", "Funksjonsbasert gruppering"],
      etter: "Todimensjonal = to prinsipper. Flerdimensjonal = <b>mange</b>. Folk er ansatt i basisenheter, men det operative arbeidet skjer i prosjekter.",
      kilde: "Notatet ditt, 3.3"
    },
    {
      id: F + "praksis-sykehus", seksjon: "3.3", nivaa: 1, type: "praksis",
      sporsmaal: "Sykehuset beholder fagavdelingene, men får også ledere med ansvar for hele pasientforløpet fra innleggelse til utskriving. Hva er dette?",
      valg: ["Matrisestruktur", "Funksjonsbasert gruppering", "Prosjektorganisasjon", "Markedsbasert gruppering"],
      etter: "Fagavdelingene sikrer <b>god fagkunnskap</b>, og pasientforløpene sikrer at pasienten får et <b>helhetlig forløp</b>. To prinsipper samtidig.",
      kilde: "Notatet ditt, 3.3 · matrise"
    },
    {
      id: F + "sorter-matrise", seksjon: "3.3", nivaa: 3, type: "sorter", tittel: "Sorter",
      sporsmaal: "Fordel eller ulempe ved en matrisestruktur?",
      kategorier: ["Fordel", "Ulempe"],
      utsagn: [
        ["Spesialisering i dybden på både funksjon og marked", 0],
        ["Krysspress og lojalitetsproblemer", 1],
        ["Fleksibel bruk av ressurser på tvers", 0],
        ["Mange møter, tidkrevende og slitsomt", 1],
        ["Kan møte tosidige krav: billig og tilpasset", 0],
        ["Uklart hvem som bestemmer ved uenighet", 1]
      ],
      kilde: "Notatet ditt, 3.3 · matrise"
    },
    {
      id: F + "matrise-praksis", seksjon: "3.3", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Forskning tyder på at matriser er vanskelige å få til i praksis. Hvorfor, og hva skjer ofte med dem over tid?",
      hjelp: "To ledd: hvorfor det er vanskelig, og hvor det ender.",
      fasit: "De er så <b>komplekse</b>, med så mange kryssende linjer og lojaliteter, at de ofte plages av misforståelser, uklarhet og konflikt. Matrisen er ofte en <b>overgangsfase</b>: organisasjonen ender i en struktur der <b>ett av grunnprinsippene dominerer</b>.",
      kilde: "Notatet ditt, 3.3 · matrise"
    },
    {
      id: F + "prosjekt-feil", seksjon: "3.3", nivaa: 3, type: "feil",
      biter: ["I en prosjektorganisasjon er folk ansatt i basisenheter,", "men mye av det operative arbeidet skjer i prosjekter,", "og prosjektlederen er den eneste lederen de forholder seg til."],
      rett: 2,
      fasit: "De må forholde seg til <b>flere ledere</b>: linjelederen i basisenheten og prosjektlederen. Uenighet løses gjennom forhandlinger.",
      kilde: "Notatet ditt, 3.3 · prosjekt"
    },

    /* ====================================================== 3.4 · linje og stab */

    {
      id: F + "hierarki", seksjon: "3.4", nivaa: 1, type: "begrep",
      sporsmaal: "Formell fordeling av beslutningsmyndighet: hvem som kan bestemme hva, og i hvilke situasjoner.",
      valg: ["Hierarki", "Linjeorganisasjon", "Sentralisering", "Direkte tilsyn"],
      etter: "Når ansatte ikke blir enige, går saken oppover til en leder. Linjeorganisasjonen er den «rette linjen» i hierarkiet, ikke hierarkiet selv.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "linjeorganisasjon", seksjon: "3.4", nivaa: 1, type: "begrep",
      sporsmaal: "Den rette linjen fra toppleder via mellomledere til de ansatte.",
      valg: ["Linjeorganisasjonen", "Teknostrukturen", "Kontrollspennet", "Organigrammet"],
      etter: "Tre nivåer: <b>operativ kjerne</b>, <b>mellomledelse</b> og <b>toppledelse</b>.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "teknostruktur", seksjon: "3.4", nivaa: 1, type: "begrep",
      sporsmaal: "Planlegging, administrasjon og spesialister som legger til rette for produksjonen og gir ledelsen råd, men som ikke kan bestemme over linjen.",
      valg: ["Teknostruktur", "Støttestruktur", "Mellomledelse", "Operativ kjerne"],
      etter: "Lager budsjetter, planer, rutiner og regler, og gir råd om for eksempel juss og økonomi.",
      kilde: "Notatet ditt, 3.4 · punkt 4"
    },
    {
      id: F + "stottestruktur", seksjon: "3.4", nivaa: 1, type: "begrep",
      sporsmaal: "Fellesfunksjoner som kantine, renhold og vaktmester, uten direkte betydning for produksjonen og uten innflytelse på beslutningene.",
      valg: ["Støttestruktur", "Teknostruktur", "Operativ kjerne", "Linjeorganisasjon"],
      etter: "Begge stabene ligger «på siden» av linjen, men bare teknostrukturen gir råd til ledelsen.",
      kilde: "Notatet ditt, 3.4 · punkt 5"
    },
    {
      id: F + "vertikal", seksjon: "3.4", nivaa: 1, type: "begrep",
      sporsmaal: "Jo flere hierarkiske nivåer en organisasjon har, desto sterkere sier vi at den er …",
      valg: ["Vertikalt differensiert", "Horisontalt differensiert", "Sentralisert", "Formalisert"],
      etter: "<b>Vertikalt</b> = nivåer oppover. <b>Horisontalt</b> = flere spesialiseringer og avdelinger side om side.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "organigram", seksjon: "3.4", nivaa: 3, type: "sorter", tittel: "Plasser i organigrammet",
      sporsmaal: "Hvor i Mintzbergs organigram hører dette hjemme?",
      kategorier: ["Linje", "Tekno", "Støtte"],
      utsagn: [
        ["Lærerne på en skole", 0],
        ["Lager budsjetter og planer", 1],
        ["Kantine og renhold", 2],
        ["Gir ledelsen juridiske råd", 1],
        ["Bestemmer strategien", 0],
        ["Vaktmestertjenester", 2]
      ],
      etter: "Søylen i midten er <b>linjen</b> (toppledelse, mellomledelse, operativ kjerne). På sidene: <b>teknostruktur</b> og <b>støttestruktur</b>.",
      kilde: "Notatet ditt, 3.4 · punkt 1–5"
    },
    {
      id: F + "stab-feil", seksjon: "3.4", nivaa: 3, type: "feil",
      biter: ["Teknostrukturen ligger «på siden» av linjen,", "planlegger og lager budsjetter,", "og kan instruere mellomlederne i linjen."],
      rett: 2,
      fasit: "Staben kan gi råd og avlaste, men <b>en leder i staben kan ikke bestemme over en leder i linjen</b>.",
      kilde: "Notatet ditt, 3.4"
    },

    /* ====================================================== 3.4 · sentralisering */

    {
      id: F + "sentral-desentral", seksjon: "3.4", nivaa: 3, type: "sorter", tittel: "Sorter",
      sporsmaal: "Hører dette til sentralisering eller desentralisering?",
      kategorier: ["Sentral", "Desentral"],
      utsagn: [
        ["Klare styringssignaler", 0],
        ["Lokal tilpasning", 1],
        ["Lokal informasjon går tapt i hierarkiet", 0],
        ["Uklart ansvar", 1],
        ["Ensartet, forutsigbar praksis", 0],
        ["Hurtighet", 1],
        ["Treghet", 0],
        ["Ulik praksis", 1]
      ],
      etter: "Fordeler og ulemper er blandet med vilje. Det du sorterer etter, er <b>hvor beslutningene tas</b>, ikke om noe høres positivt ut.",
      kilde: "Notatet ditt, 3.4 · tabell 3.1"
    },
    {
      id: F + "sentral-feil", seksjon: "3.4", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Hvorfor tar en sentralisert organisasjon færre gale beslutninger, og hva er prisen?",
      hjelp: "To ledd: årsaken og kostnaden.",
      fasit: "Saken <b>tas opp i flere fora</b> og drøftes grundigere, så færre feil slipper gjennom. Prisen er <b>tid</b>: muligheter går fra organisasjonen, eller en konkurrent kommer først.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "praksis-likebehandling", seksjon: "3.4", nivaa: 1, type: "praksis",
      sporsmaal: "En offentlig etat er under sterkt press for at like saker skal behandles likt. Hva vil den typisk gjøre?",
      valg: ["Sentralisere beslutningsmyndighet", "Desentralisere beslutningsmyndighet", "Flytte myndigheten til teknostrukturen"],
      etter: "Krav til <b>likebehandling og forutsigbarhet</b> trekker mot sentralisering.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "praksis-fleksibel", seksjon: "3.4", nivaa: 1, type: "praksis",
      sporsmaal: "Et teknologiselskap må kunne tilpasse seg raskt når markedet endrer seg. Hva vil det typisk gjøre?",
      valg: ["Desentralisere beslutningsmyndighet", "Sentralisere beslutningsmyndighet", "Flytte myndigheten til teknostrukturen"],
      etter: "Behov for <b>fleksibilitet</b> trekker mot desentralisering: de ansatte tar flere av beslutningene selv.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "sentral-grad-feil", seksjon: "3.4", nivaa: 3, type: "feil",
      biter: ["Sentralisering betyr at beslutningsmyndighet flyttes opp i hierarkiet,", "og graden er alltid den samme for alle oppgaver i organisasjonen,", "mens ytterpunktet der toppleder avgjør alt kalles autokratisk."],
      rett: 1,
      fasit: "Graden kan <b>variere sterkt mellom typer oppgaver</b> i samme organisasjon. Ansatte kan ha stor frihet på noen områder og være sterkt bundet på andre.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "regnskap-stab", seksjon: "3.4", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Skal hver avdeling ha sin egen regnskapsmedarbeider, eller skal regnskapet samles i en sentral stab? Gi ett argument for hver løsning.",
      hjelp: "Ett for å spre, ett for å samle.",
      fasit: "<b>Spre:</b> nærhet som styrke, fordi de får førstehåndskjennskap til hva som skjer i avdelingen. <b>Samle:</b> ellers blir fagmiljøet spredt, og mange avdelinger er for små til å ha råd til en regnskapsmedarbeider i full stilling.",
      kilde: "Notatet ditt, 3.4"
    },
    {
      id: F + "case-skole", seksjon: "3.4", nivaa: 4, type: "case",
      casetekst: "En kommune vurderer om skolene selv skal bestemme timeplaner og innkjøp, eller om rådhuset skal bestemme for alle skolene.",
      sporsmaal: "Drøft sentralisering og desentralisering for kommunen. Hva ville du anbefalt?",
      fasit: "<b>Desentralisering</b> gir lokal tilpasning, fleksibilitet, hurtighet og motivasjon, men kan gi ulik praksis, uklart ansvar og svakere styring. <b>Sentralisering</b> gir klare styringssignaler, klart ansvar og ensartet praksis, men lokal informasjon går tapt, og det blir tregt og kan virke demotiverende. Et godt svar ser at graden <b>kan variere mellom oppgaver</b>: innkjøp kan samles, mens undervisning trenger lokal tilpasning.",
      sjekk: [
        "Jeg drøftet begge sider, ikke bare én",
        "Jeg brukte fordeler og ulemper fra tabell 3.1",
        "Jeg så at svaret kan være ulikt for ulike oppgaver",
        "Jeg endte med en begrunnet anbefaling"
      ],
      kilde: "Notatet ditt, 3.4"
    },

    /* ====================================================== 3.5 · koordinering */

    {
      id: F + "gjensidig-tilpasning", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "Folk tilpasser seg automatisk til dem de er avhengige av, slik to som ror i samme båt følger hverandres tempo.",
      valg: ["Gjensidig tilpasning", "Direkte tilsyn", "Standardisering av normer", "Standardisering av kunnskap"],
      etter: "Den enkleste formen. Fungerer bare der man kan <b>følge med på hva de andre gjør</b>.",
      kilde: "Notatet ditt, 3.5 · 1"
    },
    {
      id: F + "direkte-tilsyn", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "En overordnet med formell myndighet gir ordre til underordnede.",
      valg: ["Direkte tilsyn", "Gjensidig tilpasning", "Standardisering av resultater", "Hierarki"],
      etter: "Begrensningen er <b>kontrollspennet</b>: hvor mange én leder kan følge med på.",
      kilde: "Notatet ditt, 3.5 · 2"
    },
    {
      id: F + "std-arbeid", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "Regler, skriftlige rutiner og prosedyrer sørger for at oppgaven blir utført likt hver gang.",
      valg: ["Standardisering av arbeidsoppgaver", "Standardisering av resultater", "Standardisering av normer", "Direkte tilsyn"],
      etter: "Gir forutsigbarhet og lavere beslutningskostnader. Organisasjonen blir en «velsmurt maskin». Henger sammen med Webers byråkrati.",
      kilde: "Notatet ditt, 3.5 · 3"
    },
    {
      id: F + "std-resultat", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "Man bestemmer hva arbeidet skal gi, og overlater til de ansatte å finne ut hvordan.",
      valg: ["Standardisering av resultater", "Standardisering av arbeidsoppgaver", "Standardisering av kunnskap", "Gjensidig tilpasning"],
      etter: "Samme logikk som <b>målstyring</b>. Passer der oppgaven er kompleks eller endrer seg over tid.",
      kilde: "Notatet ditt, 3.5 · 4"
    },
    {
      id: F + "std-kunnskap", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "Gjennom utdanning og opplæring vet alle i teamet hvordan de andre vil handle i en gitt situasjon.",
      valg: ["Standardisering av kunnskap", "Standardisering av normer", "Gjensidig tilpasning", "Standardisering av arbeidsoppgaver"],
      etter: "Begrensningen: få organisasjoner kan ansette bare folk med <b>lik forståelse</b> av hvordan ting skal gjøres.",
      kilde: "Notatet ditt, 3.5 · 5"
    },
    {
      id: F + "std-normer", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "Verdigrunnlag og felles holdninger angir hvilken informasjon som er viktig, og hva som er «passende» atferd når man velger på vegne av organisasjonen.",
      valg: ["Standardisering av normer", "Standardisering av kunnskap", "Standardisering av arbeidsoppgaver", "Direkte tilsyn"],
      etter: "Krever <b>systematisk holdningsskapende arbeid</b>. Dette tas opp igjen i kapittel 4 om kultur.",
      kilde: "Notatet ditt, 3.5 · 6"
    },
    {
      id: F + "kontrollspenn", seksjon: "3.5", nivaa: 1, type: "begrep",
      sporsmaal: "Hvor mange personer en leder i praksis klarer å føre tilsyn med.",
      valg: ["Kontrollspenn", "Vertikal differensiering", "Direkte tilsyn", "Hierarki"],
      etter: "Fayol: vanskelig med mer enn <b>seks til åtte</b>, maks <b>tolv</b>.",
      kilde: "Margnotatet ditt, 3.5"
    },
    {
      id: F + "praksis-akutt", seksjon: "3.5", nivaa: 1, type: "praksis",
      sporsmaal: "I akuttmottaket vet legen hvordan sykepleieren vil handle, uten at de rekker å sette seg ned og snakke sammen. Hvilken mekanisme er dette?",
      valg: ["Standardisering av kunnskap", "Gjensidig tilpasning", "Standardisering av arbeidsoppgaver", "Direkte tilsyn"],
      etter: "Tidspresset gjør at de <b>ikke</b> kan snakke seg fram til hva de skal gjøre. Det er den felles opplæringen som koordinerer.",
      kilde: "Boka, 3.5 · punkt 5"
    },
    {
      id: F + "praksis-ropert", seksjon: "3.5", nivaa: 1, type: "praksis",
      sporsmaal: "I robåten sitter nå en leder akter og roper takten gjennom en ropert. Hvilken mekanisme er dette?",
      valg: ["Direkte tilsyn", "Gjensidig tilpasning", "Standardisering av arbeidsoppgaver", "Standardisering av normer"],
      etter: "Koordinering gjennom <b>ordre</b> fra en overordnet.",
      kilde: "Notatet ditt, 3.5 · 2"
    },
    {
      id: F + "praksis-regatta", seksjon: "3.5", nivaa: 1, type: "praksis",
      sporsmaal: "Før regattaen lager mannskapet en plan: høyt tempo først, så roligere, så innspurt etter en viss distanse. Ingen trenger å si noe underveis. Hvilken mekanisme er dette?",
      valg: ["Standardisering av arbeidsoppgaver", "Standardisering av resultater", "Direkte tilsyn", "Gjensidig tilpasning"],
      etter: "En plan alle kjenner, gjør både praten og lederen overflødig.",
      kilde: "Notatet ditt, 3.5 · 3"
    },
    {
      id: F + "praksis-maal", seksjon: "3.5", nivaa: 1, type: "praksis",
      sporsmaal: "Avdelingen får et mål om flere fornøyde kunder neste år, men bestemmer selv hvordan den kommer dit. Hvilken mekanisme er dette?",
      valg: ["Standardisering av resultater", "Standardisering av arbeidsoppgaver", "Standardisering av normer", "Direkte tilsyn"],
      etter: "Oppmerksomheten flyttes fra <b>hvordan</b> til <b>hva</b>: målstyring.",
      kilde: "Notatet ditt, 3.5 · 4"
    },
    {
      id: F + "praksis-lean", seksjon: "3.5", nivaa: 1, type: "praksis",
      sporsmaal: "Lean production, Just-in-Time og Business Process Re-engineering. Hvilken koordineringsmekanisme bygger de på?",
      valg: ["Standardisering av arbeidsoppgaver", "Standardisering av resultater", "Standardisering av kunnskap", "Gjensidig tilpasning"],
      etter: "Teknikker for å <b>standardisere prosesser</b> og sikre god flyt når arbeid overleveres mellom avdelinger.",
      kilde: "Margnotatet ditt, 3.5"
    },
    {
      id: F + "teoretikere", seksjon: "3.5", nivaa: 1, type: "par", tittel: "Hvem sa det",
      sporsmaal: "Koble teoretikeren til ideen. Trykk ett navn, så én idé.",
      venstre: ["Taylor", "Fayol", "Weber", "Mintzberg"],
      hoyre: ["Organigrammet med fem deler", "Sterk spesialisering: Scientific Management", "Kontrollspenn: 6–8, maks 12", "Byråkratiet: regler som kan læres"],
      fasit: { 0: 1, 1: 2, 2: 3, 3: 0 },
      kilde: "Margnotatene dine, 3.3–3.5"
    },
    {
      id: F + "mekanisme-begrensning", seksjon: "3.5", nivaa: 3, type: "sorter", tittel: "Sorter",
      sporsmaal: "Hvilken mekanisme har denne begrensningen?",
      kategorier: ["Tilsyn", "Arbeid", "Resultat", "Kunnskap"],
      utsagn: [
        ["En leder kan bare følge med på et visst antall", 0],
        ["Ikke alt kan standardiseres, og det kan gi rigid atferd", 1],
        ["Mange oppgaver har mål som er vanskelige å definere", 2],
        ["Få kan ansette bare folk med lik forståelse", 3]
      ],
      etter: "Hver mekanisme har en grense. Når én når grensen, tar en annen over.",
      kilde: "Notatet ditt, 3.5"
    },
    {
      id: F + "tilpasning-liten", seksjon: "3.5", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Hvorfor fungerer gjensidig tilpasning bare i små, oversiktlige grupper?",
      hjelp: "Tenk på robåten med 10–15 roere.",
      fasit: "Man må kunne <b>følge med på hva de andre gjør</b>. I en stor båt med 10–15 roere mister man oversikten, og da trengs <b>andre mekanismer</b>, som en leder eller faste planer.",
      kilde: "Notatet ditt, 3.5 · 1"
    },
    {
      id: F + "resultat-grense", seksjon: "3.5", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Hva er begrensningen ved standardisering av resultater, og hva tyr organisasjoner ofte til i stedet?",
      hjelp: "Tenk sykehus, konsulentselskap, universitet.",
      fasit: "For mange oppgaver er det <b>vanskelig å definere klart hva resultatet skal være</b>, særlig i kompleks tjenesteyting. Da må organisasjonen ofte bruke <b>standardisering av kunnskap</b>.",
      kilde: "Notatet ditt, 3.5 · 4–5"
    },
    {
      id: F + "normer-regler", seksjon: "3.5", nivaa: 2, type: "skriv", tittel: "Forklar hvorfor",
      sporsmaal: "Hvordan henger standardisering av normer sammen med regelstyring?",
      hjelp: "Motsetning, erstatning eller forsterkning?",
      fasit: "I prinsippet er det <b>ingen motsetning</b>. I praksis kan de både <b>erstatte</b> hverandre og <b>forsterke</b> hverandres styringseffekt. Normer krever systematisk holdningsskapende arbeid.",
      kilde: "Notatet ditt, 3.5 · 6"
    },
    {
      id: F + "std-arbeid-feil", seksjon: "3.5", nivaa: 3, type: "feil",
      biter: ["Standardisering av arbeidsoppgaver skaper forutsigbarhet", "og reduserer beslutningskostnadene,", "og jo mer den brukes, desto mer fleksibel blir organisasjonen."],
      rett: 2,
      fasit: "For sterk standardisering gir <b>rigid atferd</b> som hemmer fleksibilitet og omstilling.",
      kilde: "Notatet ditt, 3.5 · 3"
    },
    {
      id: F + "koordineringsbehov-feil", seksjon: "3.5", nivaa: 3, type: "feil",
      biter: ["Behovet for koordinering", "øker når organisasjonen får", "færre spesialiseringer og avdelinger."],
      rett: 2,
      fasit: "Behovet øker med <b>flere</b> spesialiseringer og avdelinger: økende <b>horisontal differensiering</b>.",
      kilde: "Margnotatet ditt, 3.5"
    },
    {
      id: F + "fayol-feil", seksjon: "3.5", nivaa: 3, type: "feil",
      biter: ["Fayol mente at en leder", "vanskelig kan ha oversikt over mer enn seks til åtte personer,", "maksimum tjue."],
      rett: 2,
      fasit: "Maksimum <b>tolv</b>. For hver tolvte ansatt trengs en leder, for hver tolvte leder en ny leder over, og så videre.",
      kilde: "Margnotatet ditt, 3.5"
    },
    {
      id: F + "weber-feil", seksjon: "3.5", nivaa: 3, type: "feil",
      biter: ["Weber mente at byråkratisk regelstyring", "var vårt beste middel for administrativ effektivitet,", "fordi reglene var ustabile og laget på nytt i hvert tilfelle."],
      rett: 2,
      fasit: "Reglene i byråkratiet er <b>generelle, mer eller mindre stabile og uttømmende</b>, og de <b>kan læres</b>.",
      kilde: "Margnotatet ditt, 3.5"
    },
    {
      id: F + "case-startup", seksjon: "3.5", nivaa: 4, type: "case",
      casetekst: "En app-startup har seks ansatte som sitter i samme rom og bare snakker sammen. To år senere er de 80, fordelt på tre kontorer.",
      sporsmaal: "Hvordan bør koordineringen endre seg, og hvorfor?",
      fasit: "I starten holder <b>gjensidig tilpasning</b>: de er få og kan følge med på hverandre. Med 80 ansatte på tre steder blir det uoversiktlig. Da trengs <b>direkte tilsyn</b> (ledere, og kontrollspennet gir flere nivåer) og <b>standardisering</b>: rutiner der oppgavene er like, resultatmål der de er komplekse, og felles <b>normer</b> for å holde kulturen samlet. De gamle mekanismene forsvinner ikke, de får følge av nye.",
      sjekk: [
        "Jeg navnga mekanismen i starten og forklarte hvorfor den virket",
        "Jeg pekte på hva veksten gjør (oversikt, kontrollspenn)",
        "Jeg foreslo minst to nye mekanismer og begrunnet dem",
        "Jeg brukte et eksempel fra casen"
      ],
      kilde: "Notatet ditt, 3.5"
    }
  ];

  KORT.forEach(function (k) {
    k.fag = "inec1821";
    k.kapittel = 3;
    if (k.sjekket == null) k.sjekket = false;
  });

  window.GONGBU_KORTSTOKK = (window.GONGBU_KORTSTOKK || []).concat(KORT);
})();
