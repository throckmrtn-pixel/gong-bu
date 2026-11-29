/* ============================================================
   gong-bu · kortstokk · INEC1821 · Nyby-presentasjonen

   De 64 spørsmålene fra «Nyby-presentasjonen · kritikk og
   spørsmål», med svar. 55–64 handler om lysbildene (side 10–12). Svarene bygger på Jacobsen & Thorsvik,
   «Hvordan organisasjoner fungerer», og på manuset. Der svaret er
   vår egen vurdering og ikke boka, står det i kilden.

   Stokken holdes for seg selv: kortene har stokk: "nyby", og
   kortstokken viser dem bare med ?stokk=nyby. Kapittel 3-tallene
   på hjem og kart blandes ikke med disse.

     kortstokk.html?fag=inec1821&stokk=nyby             alle
     kortstokk.html?fag=inec1821&stokk=nyby&seksjon=6   bare makt

   Feltene som kap. 3, pluss
     seksjon   gruppen (1–7), styrer rekkefølgen og kartet
     merke     det som står øverst til høyre: kapittelet i boka
     etikett   erstatter «Nivå 0x» øverst: spørsmålsnummeret

   Alle står som «sjekket: false». Les svaret, sjekk mot boka, og
   sett sjekket til true når det stemmer.
   ============================================================ */

(function () {
  "use strict";

  var F = "inec1821/nyby/";
  var GRUPPE = {
    1: "Begrepene", 2: "Modellen", 3: "Kostnad og eierskap",
    4: "Nyby og Tynset", 5: "Bredere", 6: "Makt", 7: "Siste runde",
    8: "Lysbildene"
  };

  /* [nr, gruppe, merke, spørsmål, svar, kilde] */
  var S = [

    /* ---------------------------------------------- 1 Begrepene */
    [1, 1, "2.3", "Hva er kompleks tjenesteyting, og hvorfor er Nyby et eksempel på det?",
      "Kompleks tjenesteyting er når målet ikke bare er å tilby en tjeneste, men at tjenesten skal <b>endre mottakeren</b> på en bestemt måte. Bokas eksempel er skolen: målet er kunnskap, ikke bare undervisning. Hos Nyby er målet ikke at et oppdrag blir utført, men at den eldre blir mindre ensom, eller at en som står utenfor kommer i arbeid. Det er vanskelig å måle, fordi mange andre forhold også påvirker mottakeren.",
      "Boka, 2.3"],
    [2, 1, "2.3", "Hva menes med sammenheng mellom mål og midler? Gi bokas eget eksempel.",
      "Hvor klart man kan se at det organisasjonen gjør, faktisk gir resultatene. Bokas eksempel er <b>politiet</b>: målet er å forebygge lovbrudd, men går kriminaliteten ned, hvor sikker kan man være på at det skyldes forebyggingen? Samme logikk i manuset: går ensomheten ned, skyldes det Nyby eller noe annet?",
      "Boka, 2.3"],
    [3, 1, "2.6", "Hva er forskjellen på produktivitet og effektivitet? Gi et eksempel der en organisasjon er produktiv, men ikke effektiv.",
      "<b>Produktivitet</b> er ressursene som går med til å produsere én enhet (kostnad per enhet). <b>Effektivitet</b> er grad av måloppnåelse i forhold til ressursbruk. Man må være produktiv for å være effektiv, men ikke omvendt. Bokas eksempel: et sykehus med lave kostnader per liggedøgn fordi pasientene skrives ut for tidlig. Nyby-varianten: mange billige oppdrag, men de eldre blir ikke mindre ensomme.",
      "Boka, 2.6"],
    [4, 1, "2.6", "Hva er formålseffektivitet, og hvorfor brukes det i offentlig sektor?",
      "I hvilken grad ressursbruken gir de <b>ønskede resultatene</b>, for eksempel ventetid, trafikksikkerhet eller utslipp. Det brukes fordi nytten i offentlig sektor ikke kan måles gjennom inntjening, slik en bedrift gjør. Beslektet: <b>allokeringseffektivitet</b>, at ressursene er fordelt mellom enhetene slik at de gir mest mulig samlet nytte.",
      "Boka, 2.6"],
    [5, 1, "2.8", "Hva er overmåling, og hvorfor er det en form for målforskyvning?",
      "Når organisasjonen bare måler det som er lett å måle, selv om det ikke er det viktigste, og de ansatte etter hvert jobber for indikatoren. Bokas eksempel: en sykehusavdeling som evalueres på liggedøgn. Det er <b>målforskyvning</b> fordi det egentlige målet skyves til side for målet om gode tall. I manuset: ett stort oppdrag blir delt i fem små.",
      "Boka, 2.8"],
    [6, 1, "2.8", "Hva er de tre formene for målforskyvning i boka?",
      "1) <b>Suboptimalisering</b> («silotenkning»): man jobber for egen enhet eller eget beste. 2) <b>Overdreven regelfokusering</b>: å følge reglene blir et mål i seg selv. 3) <b>Overmåling</b>: man måler det som er lett å måle.",
      "Boka, 2.8"],
    [7, 1, "6.7", "Hva er dekobling, og hva er sammenhengen med legitimitet?",
      "Dekobling, eller <b>tilsynelatende konformitet</b>, er når organisasjonen gir inntrykk av å ha tilpasset seg krav fra omgivelsene, men gjør noe annet. Legitimitet bygger på hvordan organisasjonen <b>oppfattes</b>, ikke bare på hva den gjør, så det lønner seg å produsere symboler. Eksempler: grønnvasking med selektiv åpenhet, og rapportering som blir et ritual mer enn reell rapportering.",
      "Boka, 6.7"],
    [8, 1, "10.3", "Hva er forskjellen på enkeltkrets- og dobbeltkretslæring? Hvem utviklet teorien?",
      "<b>Chris Argyris</b> (med kolleger). I <b>enkeltkretslæring</b> tas målene for gitt, og man lærer å gjøre ting bedre (hvordan). I <b>dobbeltkretslæring</b> stiller man spørsmål ved selve målene og verdiene (hvorfor). I manuset: å spørre om en app var riktig løsning for de eldre, ikke bare hvordan appen kunne vært brukt bedre.",
      "Boka, 10.3"],
    [9, 1, "2.5", "Hva er en digital plattform, og hva er et organisatorisk økosystem?",
      "En <b>digital plattform</b> er en infrastruktur der kjøpere og selgere finner hverandre, utveksler informasjon og gjennomfører transaksjoner. Et <b>økosystem</b> er en strukturert samhandling mellom organisasjoner som må samhandle for å realisere verdier (bokas eksempel: restauranter, kunder og Foodora). Nyby kobler kommunen, frivillige, eldre og andre aktører.",
      "Boka, 2.5"],
    [10, 1, "3.5", "Hva er en integratorposisjon?",
      "En stilling som har som hovedoppgave å <b>koordinere mellom flere avdelinger</b>, men som ikke har beslutningsmyndighet over noen av dem. Det er én av fem horisontale samordningsformer. Den nøytrale måleansvarlige i manuset er en slik rolle.",
      "Boka, 3.5"],

    /* ---------------------------------------------- 2 Modellen */
    [11, 2, "2.6", "Hvordan skiller de fem nivåene seg fra balansert målstyring?",
      "Balansert målstyring har fire dimensjoner: <b>finansielt, kunde, interne prosesser, læring og vekst</b>, for å unngå et kortsiktig perspektiv. Nivåene ligner: brukerne er kundeperspektivet, tjenesten de interne prosessene, kostnad det finansielle. Forskjellen er at vi legger til <b>bruk</b> og <b>samfunnet</b>, starter med et nullpunkt og måler over tid. Manuset sier selv at det ligner.",
      "Boka, 2.6 · manuset"],
    [12, 2, "Nyby", "Dere sier dere kan skille virkning fra tilfeldigheter. Hvordan, uten en sammenligningsgruppe?",
      "Vi lover ikke bevis, bare <b>et bedre grunnlag</b>. Brukerne svarer om det konkrete besøket, ikke om livet generelt. Når fem nivåer målt over tid peker samme vei, blir tilfeldigheter mindre sannsynlig. Gjentar kommunen forsøket selv under vanlige forhold, blir det sterkere.",
      "Manuset · egen vurdering"],
    [13, 2, "Nyby", "Hvem ringer de eldre, og blir svarene ærlige når de svarer kommunen på telefon?",
      "Ikke den frivillige selv, men for eksempel en ansatt utenfor tjenesten eller den måleansvarlige. Si ærlig at svarene kan bli pyntet, fordi folk vil være høflige, og at full anonymitet er vanskelig på telefon. Derfor er spørsmålene konkrete og like hver gang, og telefonen er et tilbud til dem som ikke bruker appen.",
      "Egen vurdering, ikke boka"],
    [14, 2, "Nyby", "Ansatte måler sin egen tid. Hvordan unngår dere at de overdriver eller underdriver?",
      "Det er <b>selvrapportering</b>, og de ansatte kan ha interesse i resultatet. Si svakheten selv. Den kan dempes med samme faste gruppe før og etter, enkle kategorier, og ved å holde tallene opp mot andre kilder, som antall utførte oppdrag.",
      "Egen vurdering, ikke boka"],
    [15, 2, "2.3", "Hvorfor er nettopp tre, seks og tolv måneder riktige tidspunkter?",
      "Det finnes ingen fasit. Tre måneder fanger opp oppstarten, seks om det holder seg, og tolv et helt år, som passer kommunens budsjett og rapportering. Målene om ensomhet og arbeid er langsiktige og trenger tid. Knytt det til <b>målenes tidshorisont</b>.",
      "Boka, 2.3 · egen vurdering"],
    [16, 2, "2.3", "Hvordan måler dere ensomhet? Er det noe man kan måle med tre spørsmål?",
      "Nei, ikke fullt. De tre spørsmålene måler om besøket ga <b>kontakt og trygghet</b>, ikke ensomhet som helhet. Det kan suppleres med en etablert spørreskala ved nullpunktet og etter tolv måneder. At det er vanskelig å måle, er nettopp kjennetegnet på kompleks tjenesteyting, og grunnen til at modellen har flere nivåer.",
      "Boka, 2.3 · egen vurdering"],
    [17, 2, "2.8", "Hvilke tall teller plattformen selv i dag, og hvorfor holder de ikke?",
      "Tall på <b>bruk</b>: registrerte frivillige, utlagte og utførte oppdrag. De viser aktivitet, ikke virkning. Blir oppdrag det eneste kommunen teller, får man <b>overmåling</b>. Sjekk hva Nyby faktisk måler i dag før presentasjonen.",
      "Boka, 2.8 · manuset"],
    [18, 2, "2.8", "Hvordan hindrer dere at kommunen bare måler det som er lett å måle?",
      "Målene settes ved nullpunktet ut fra <b>hva kommunen vil oppnå</b>, ikke ut fra hva som er lett å telle. Fem nivåer i stedet for ett tall, og brukernes svar og samfunnsnivået er med selv om de er vanskeligere. Det er motgiften mot overmåling.",
      "Boka, 2.8 · manuset"],
    [19, 2, "2.8", "Hvem velger målene ved nullpunktet: helse og omsorg, NAV eller politikerne?",
      "Offentlige mål er ofte <b>uklare og motstridende</b>, fordi de er kompromisser mellom interesser. Helse og omsorg, NAV og politikerne kan ville ulike ting. Forslag: målene settes i fellesskap og forankres politisk, med den nøytrale måleansvarlige som koordinator. Brukerne bør også høres (maktbase nr. 2, kontroll over dagsordenen).",
      "Boka, 2.8 og 5"],

    /* ---------------------------------------------- 3 Kostnad og eierskap */
    [20, 3, "2.6", "Måling koster. Hvordan veier en liten kommune som Tynset kostnaden ved å måle opp mot nytten?",
      "Måling er en <b>transaksjonskostnad</b>: kontroll og overvåking. Den må stå i forhold til nytten: få og enkle spørsmål, data plattformen allerede sender, og målinger etter 3, 6 og 12 måneder i stedet for løpende. Uten måling betalte Tynset i sju år uten å vite hva de fikk.",
      "Boka, 2.6"],
    [21, 3, "3.5", "Hvor i kommunen skal den nøytrale måleansvarlige sitte, og hvorfor blir ikke den rollen en ny silo?",
      "Utenfor etatene som betaler og som får gevinsten, for eksempel i stab hos kommunedirektøren. Som <b>integratorposisjon</b> koordinerer den uten å bestemme, og eier verken budsjett eller tjeneste. Risikoen for en ny silo er der hvis rollen får egne mål. Derfor skal resultatene inn i den vanlige rapporteringen.",
      "Boka, 3.4 og 3.5"],
    [22, 3, "2.8", "Hvorfor er silotenkning et resultat av arbeidsdeling og spesialisering?",
      "Arbeidsdeling gir hver enhet egne <b>delmål</b>. Oppmerksomheten konsentreres om eget område til man mister det overordnede målet av syne, og alle tenker på hva som er best for «vår» enhet. Helse ser omsorgsbudsjettet, NAV ser arbeid.",
      "Boka, 2.8 og 3.3"],
    [23, 3, "3.3", "Kunne kommunen løst silo-problemet med en annen struktur, for eksempel en matrise eller et prosjekt?",
      "Ja, en <b>matrise- eller prosjektstruktur</b> kombinerer to inndelinger, for eksempel et prosjekt på tvers av helse og NAV med felles mål. Ulempen er dobbel kommando, uklart ansvar og høyere kostnad. Forslaget i manuset er lettere: én integratorrolle og felles rapportering.",
      "Boka, 3.3"],
    [24, 3, "5", "Hva er forskjellen på ufullstendig og asymmetrisk informasjon, og hvorfor er det en kilde til makt?",
      "<b>Ufullstendig</b>: ingen kan ha full informasjon om en sak. <b>Asymmetrisk</b>: den ene vet mer enn den andre (bokas eksempel: jobbsøkeren). Det er makt fordi den som vet mest, kan fremheve det positive og holde tilbake det negative. Det er <b>maktbase nr. 3, kontroll over informasjon</b>. Nyby vet mer om bruken enn kommunen.",
      "Boka, kap. 5"],
    [25, 3, "6.8", "Er forholdet mellom kommunen og Nyby et prinsipal–agent-forhold eller et partnerskap?",
      "I et kontraktssamarbeid er bestilleren <b>prinsipal</b> og leverandøren <b>agent</b>, et hierarkisk forhold. Et <b>partnerskap</b> er mellom likeverdige. Kommunen kjøper en tjeneste, så det er et prinsipal–agent-forhold, selv om Nyby kaller seg innovasjonspartner. Derfor må kommunen kunne kontrollere, og det koster.",
      "Boka, 6.8"],
    [26, 3, "2.8", "Nybys daglige leder er kilden til poenget om siloer, men han er ikke nøytral. Hvorfor bruker dere ham likevel?",
      "Fordi poenget ikke hviler på ham. Suboptimalisering er godt beskrevet i boka. Han er bare den som påpekte det i denne saken, og manuset sier selv at han ikke er nøytral. Det er samme poeng som resten av presentasjonen: leverandørens stemme må veies.",
      "Boka, 2.8 · manuset"],

    /* ---------------------------------------------- 4 Nyby og Tynset */
    [27, 4, "Nyby", "Hvorfor sluttet Tynset egentlig? Hvor mange kilder har dere?",
      "Vi vet bare det kommunens talsperson har sagt: løsningen passet ikke behovene, og plattformen var vanskelig for de eldre å mestre. <b>Én kilde, ingen sluttevaluering.</b> Det er selve poenget: kommunen kan ikke vise hva den fikk.",
      "Manuset"],
    [28, 4, "2.3", "43 000 bygger på 19 personer i fem dager. Hvordan vet dere at forsøket var gjort under beste forhold?",
      "Fremtidsforsøket i Lillestrøm: 19 deltakere på ett sykehjem i fem dager, med forberedelse og opplæring, i et forsøk som skulle vise at modellen virker. Nybys egne råd sier at forsøk skal gi «sterke fortellinger om fremtiden». Vanlige forhold er ikke målt. Knytt det til <b>realistiske mål</b>: innsikt i og mulighet til å påvirke det som avgjør resultatet.",
      "Boka, 2.3 · Nybys artikkel og video"],
    [29, 4, "Nyby", "Hvorfor brukte kommunen Nyby i sju år uten å evaluere? Hva sier det om kommunen?",
      "Mulige grunner: ingen eier målingen (siloer), ingen tilbakemelding fra et marked, evaluering koster, og det er lett å fortsette som før. Det sier at kommunen manglet et <b>nullpunkt og egne mål</b> fra starten, ikke nødvendigvis at noen ville skjule noe.",
      "Egen vurdering"],
    [30, 4, "Nyby", "Hvilket SSB-alternativ bygger 665 på?",
      "Sjekk SSBs befolkningsframskrivinger for Tynset, 80 år og eldre. Trolig er det hovedalternativet. Ha svaret klart. Manuset sier at selv det laveste anslaget gir 75 prosent økning.",
      "SSB · ikke kontrollert her"],
    [31, 4, "10.3", "Var Tynsets avslutning enkelt- eller dobbeltkretslæring?",
      "Vi vet ikke. Spurte de bare om appen kunne vært brukt bedre, er det <b>enkeltkretslæring</b>. Spurte de om en app var riktig løsning for de eldre, er det <b>dobbeltkretslæring</b>. At det ikke finnes noen sluttevaluering, betyr at læringen ikke ble dokumentert, så ingen andre kan bruke den.",
      "Boka, 10.3"],
    [32, 4, "2.6", "Hvorfor må en kommune skaffe tilbakemelding selv, når en bedrift får den fra markedet?",
      "En bedrift ser på salg og inntjening om kundene verdsetter produktet. Kommunens tjenester selges ikke i et marked, så nytten må måles på andre måter: <b>formålseffektivitet</b> og <b>allokeringseffektivitet</b>. Kommunen trenger også legitimitet i omgivelsene.",
      "Boka, 2.6 og kap. 6"],

    /* ---------------------------------------------- 5 Bredere */
    [33, 5, "6.7", "Kan for mye måling skade tjenesten, slik rapportering i skolen kan bli en tidstyv?",
      "Ja. Rapportering tar tid fra kjerneoppgaven (bokas «tidstyv»), og kan bli et <b>ritual</b>, altså dekobling. Derfor få og enkle mål, data plattformen allerede samler, og resultater som faktisk brukes.",
      "Boka, 6.7"],
    [34, 5, "7.2", "Hva skjer med de frivilliges motivasjon hvis alt de gjør, blir målt?",
      "Frivillige er i stor grad <b>indre motivert</b>: oppgaven føles meningsfull og viktig. Oppleves målingen som kontroll av dem, kan det svekke motivasjonen. Derfor måler modellen tjenesten, ikke den enkelte frivillige, og spør om de frivillige trives.",
      "Boka, 7.2 · egen vurdering"],
    [35, 5, "3.5", "Hvilken koordineringsmekanisme er en plattform som Nyby?",
      "<b>Informasjonsteknologiske nettverk</b>, én av de horisontale samordningsformene: digitalisert og nettbasert koordinering. Nyby kobler aktører på tvers uten at noen har myndighet over de andre. Den kan også ses som en digital plattform (2.5).",
      "Boka, 3.5"],
    [36, 5, "Nyby", "Hvis dere bare fikk måle én ting, hva ville dere valgt, og hvorfor?",
      "Ingen fasit, men ha et svar. Et godt valg: om den eldre vil ha <b>samme frivillige igjen</b>. Det sier noe om kontakt og kvalitet, ikke bare bruk, og er lett å spørre om. Begrunn det med kompleks tjenesteyting: det er endringen hos mottakeren som teller.",
      "Egen vurdering"],

    /* ---------------------------------------------- 6 Makt */
    [37, 6, "5", "Hvilke maktbaser har Nyby overfor kommunen?",
      "<b>Nr. 3, kontroll over informasjon</b>: Nyby har dataene om bruken. <b>Nr. 4, kontroll over kritiske oppgaver og kunnskap</b>: plattformen og kompetansen. I tillegg overtalelse gjennom tall og fortellinger. Jo mer avhengig kommunen blir, desto mer makt får Nyby.",
      "Boka, kap. 5"],
    [38, 6, "5.2", "Når Nyby legger frem tallene sine, er det overtalelse eller manipulering? Hvor går grensen?",
      "<b>Overtalelse</b> er argumentets kraft, og skjer åpent: innhold og retorikk. <b>Manipulering</b> er å holde saker eller opplysninger skjult, så beslutninger tas på feil grunnlag. Å legge frem 43 000 er overtalelse. Å utelate hva tallet bygger på, nærmer seg manipulering. Vi sier ikke at Nyby manipulerer.",
      "Boka, 5.2"],
    [39, 6, "5", "Hvem kontrollerer dagsordenen når kommunen evaluerer? Hvem sitter rundt bordet, og hvem mangler?",
      "<b>Maktbase nr. 2</b>: den som bestemmer hvem som deltar, bestemmer hvilke synspunkter som høres. Bokas eget eksempel er brukere som holdes utenfor styret i en pleieinstitusjon. Sitter bare helse og omsorg og Nyby rundt bordet, mangler NAV, de frivillige og de eldre.",
      "Boka, kap. 5"],
    [40, 6, "5.3", "Bruk interessentmodellen: Hvilke grupper har interesser i samarbeidet, og hva vil hver av dem?",
      "Politikerne vil ha effektive tjenester og godt omdømme. Ansatte i helse og omsorg vil ha avlastning. NAV vil ha folk i arbeid. De frivillige vil ha meningsfulle oppdrag. De eldre og pårørende vil ha kontakt og trygghet. Nyby vil ha fornøyde kunder og gode tall. Ulike interesser gir ulike syn på hva «verdi» er.",
      "Boka, 5.3"],
    [41, 6, "5.3", "Helse og omsorg mot NAV: Er kommunen her en politisk arena? Hvem vinner og hvem taper på å avslutte?",
      "Ja, med kjennetegnene til en politisk arena: uenighet om mål og ressurser, interessegrupper, og beslutninger preget av tautrekking. Ved avslutning sparer helse og omsorg budsjettet, mens NAV, de eldre og de frivillige kan tape, og Nyby mister en kunde.",
      "Boka, 5.3"],
    [42, 6, "5", "Får den nøytrale måleansvarlige en ny maktbase? Hvem får makt av å eie tallene?",
      "Ja: <b>kontroll over informasjon</b>, og kanskje over dagsordenen. Derfor skal rollen være nøytral, metoden åpen, hvert tall merket med hva det bygger på, og resultatene inn i den vanlige rapporteringen, så andre kan sjekke dem.",
      "Boka, kap. 5"],
    [43, 6, "5.2", "Kan målingen bli systemisk makt, der det som måles, former hva ansatte og frivillige gjør uten at noen bestemmer det?",
      "<b>Systemisk makt</b> er å utforme strukturen eller kulturen slik at andre arbeider for ens interesser, uten åpen konflikt. Blir det som måles, det som belønnes, styrer ansatte og frivillige mot tallene. Det er samme mekanisme som overmåling, og grunnen til fem nivåer.",
      "Boka, 5.2"],
    [44, 6, "5", "De eldre som ikke mestret plattformen: Er det et eksempel på avmakt?",
      "<b>Avmakt</b> er når mennesker ikke kan bestemme over sin egen situasjon. De eldre som ikke mestret appen, fikk ikke brukt tjenesten og hadde lite å si om hvordan den var laget. Telefonalternativet gir dem en stemme. Vær forsiktig: boka knytter avmakt til langvarig dominans, så si «kan ligne på».",
      "Boka, kap. 5"],
    [45, 6, "5.6", "Er uenigheten mellom etatene en sakskonflikt eller en personkonflikt, og kan den være funksjonell?",
      "Uenighet om hvem som betaler og hvem som får gevinsten, er en <b>sakskonflikt</b>. Med moderat intensitet kan den være funksjonell og gi bedre beslutninger. Får den et følelsesmessig preg, slår den over i en destruktiv <b>personkonflikt</b>.",
      "Boka, 5.6"],
    [46, 6, "5.10", "Boka sier at IKT kan gi både mer og mindre sentralisering. Hva avgjør hvilken effekt Nyby får i en kommune?",
      "Ikke egenskapene ved teknologien, men <b>hvordan den brukes</b>. Nyby kan brukes til mer kontroll ovenfra, eller til at frivillige og ansatte får mer selvstendighet.",
      "Boka, 5.10"],

    /* ---------------------------------------------- 7 Siste runde */
    [47, 7, "Nyby", "Metoden er ikke ny. Hva er det dere faktisk tilfører?",
      "Kjent gevinstrealisering, brukt på en digital plattform der leverandøren i dag forteller om verdien. Bidraget: <b>kommunen eier tallene</b>, verdien måles hos mottakeren og ikke bare som bruk, og hvert tall merkes og går inn i den vanlige rapporteringen. Oppgaven ber ikke om en ny metode, men om hvordan kommunen bør gjøre det.",
      "Manuset · egen vurdering"],
    [48, 7, "5", "Nyby har en egen gevinstmodell. Hvorfor skal ikke kommunen bare bruke den?",
      "Den er laget av den som selger tjenesten: <b>asymmetrisk informasjon</b> og maktbase nr. 3. Kommunen kan godt bruke dataene, men må eie målene og tolkningen. I et prinsipal–agent-forhold må prinsipalen kunne kontrollere agenten.",
      "Boka, kap. 5 og 6.8"],
    [49, 7, "5.3", "Hvem skal kommunen kommunisere verdien til, og trenger de de samme tallene?",
      "<b>Politikerne</b>, som bestemmer om samarbeidet fortsetter. <b>De ansatte</b>, som skal merke om de får mer tid. <b>Brukerne og de pårørende</b>, som skal ha tillit til tjenesten. Og <b>andre kommuner</b>, som kan lære. Ikke samme tall: politikerne trenger effektivitet, brukerne og de ansatte å se at det virker for dem. Tynset hadde bare én uttalelse.",
      "Boka, 5.3 · egen vurdering"],
    [50, 7, "Nyby", "Dere er kritiske til leverandørens tall, men bruker Nybys egen video og egne artikler som kilde. Er ikke det et problem?",
      "Nei, fordi vi bruker dem for <b>hva Nyby selv sier og gjør</b>, ikke som bevis for at det virker. Grunnlaget for 43 000 (19 personer, fem dager) er Nybys egne opplysninger, så kritikken bygger på deres tall. Det er det samme poenget: leverandørens kilder må leses med forbehold.",
      "Egen vurdering"],
    [51, 7, "6.7", "Nyby sier at forsøk skal gi «sterke fortellinger om fremtiden». Er det galt at et forsøk også er kommunikasjon?",
      "Nei. Fortellinger kan skape vilje til endring. Problemet oppstår når fortellingen brukes som et resultat, et salgstall for hele landet. Da blir det <b>dekobling</b> mellom det som kommuniseres og det som faktisk er målt.",
      "Boka, 6.7 · Nybys artikkel"],
    [52, 7, "Nyby", "Tynset brukte Nyby til frivillighet, Lillestrøm til oppgavedeling. Er 43 000 relevant for Tynset?",
      "Ikke direkte. Tallet kommer fra oppgavedeling på et sykehjem, mens tallene vi har fra Tynset handler om frivilligsentralen. Vi bruker 43 000 som eksempel på <b>hvordan leverandøren kommuniserer verdi</b>, ikke som et tall for Tynset.",
      "Egen vurdering"],
    [53, 7, "10.3", "Hva ville Tynset gjort annerledes hvis de hadde brukt modellen deres fra 2019?",
      "Et <b>nullpunkt</b> i 2019. Målt alle sidene av plattformen, og da sett tidlig at de eldre ikke brukte appen, og kunnet tilpasse (telefon) eller avslutte tidligere. Ved avslutningen hadde de hatt en rapport andre kunne lære av: dobbeltkretslæring.",
      "Manuset · egen vurdering"],
    [54, 7, "2.6", "Hvem betaler for målingen og den nøytrale måleansvarlige, og er det verdt det?",
      "Kommunen, som kunde. Det er en <b>transaksjonskostnad</b>. Den kan holdes lav: en del av en stilling, data plattformen allerede sender, få spørsmål. Det er verdt det hvis det hindrer at kommunen betaler i sju år uten å vite hva den får, eller avslutter noe som virker.",
      "Boka, 2.6 · egen vurdering"],

    /* ---------------------------------------------- 8 Lysbildene (side 10–12) */
    [55, 8, "2.3", "Lysbildet viser at nivåene går fra «lett å telle» til «vanskelig å måle». Hvorfor er det slik, og hva betyr det for modellen?",
      "Bruk er tall plattformen allerede har. Brukerne krever spørsmål, tjenesten krever tidsregistrering, og på samfunnsnivået virker mange andre forhold inn, så <b>sammenhengen mellom mål og midler</b> er svakest der. Det viktigste er altså det vanskeligste å måle. Fristelsen er å stoppe på nivå 1, og det er <b>overmåling</b>. Derfor måler modellen alle nivåene.",
      "Boka, 2.3 og 2.8 · side 11"],
    [56, 8, "2.6", "Hvorfor ligger kostnad under de andre nivåene på lysbildet, og ikke som et eget trinn?",
      "Fordi kostnaden gjelder hele trappa. <b>Effektivitet</b> er måloppnåelse i forhold til ressursbruk, så det kommunen betaler og det den sparer, må holdes opp mot resultatet på hvert nivå.",
      "Boka, 2.6 · side 11"],
    [57, 8, "2.6", "«Mål tiden fra oppdraget legges ut til det er ferdig.» Hva sier det tallet, og hva sier det ikke?",
      "Det sier noe om hvor raskt plattformen får oppdrag utført, altså <b>produktivitet</b>. Det sier ingenting om den eldre fikk det bedre, altså <b>effektivitet</b>. Derfor står det sammen med «mål også om brukerne er fornøyde».",
      "Boka, 2.6 · side 11"],
    [58, 8, "Nyby", "Lysbildet sier «én uke», manuset sier «fem dager». Hvilket stemmer?",
      "Nybys artikkel sier 25 prosent på <b>én uke</b>, videoen viser <b>fem dager</b>. Velg én formulering og bruk den både på lysbildet og i manuset, ellers får du spørsmålet.",
      "Nybys artikkel og video · side 11"],
    [59, 8, "3.5", "Figuren ser ut som et hierarki. Har den måleansvarlige myndighet over helse og omsorg, NAV og frivilligheten?",
      "Nei. Det er en <b>integratorposisjon</b>: den koordinerer på tvers, men har ikke beslutningsmyndighet over noen av enhetene. Den står over i figuren fordi den skal se alle siloene samtidig, ikke fordi den bestemmer. Den ligner mer på stab enn linje.",
      "Boka, 3.4 og 3.5 · side 12"],
    [60, 8, "6.8", "«Avtal tilgang til dataene.» Hvorfor må det stå i avtalen, og hva skjer hvis det ikke gjør det?",
      "Uten avtale eier leverandøren dataene, og kommunen kan verken sjekke eller gjenta målingene. Det er <b>asymmetrisk informasjon</b> (maktbase nr. 3). I et <b>prinsipal–agent-forhold</b> må prinsipalen sikre seg kontroll i kontrakten, og det må avtales før oppstart, når kommunen har mest forhandlingsmakt.",
      "Boka, kap. 5 og 6.8 · side 12"],
    [61, 8, "6.7", "«Analytikere følger målene og utformer rapportene.» Hvem er analytikerne, og er ikke det en ny kostnad?",
      "Det kan være den måleansvarlige og folk som allerede jobber med analyse og rapportering i kommunen. Ja, det er en <b>transaksjonskostnad</b>, men den holdes lav når resultatene går inn i den rapporteringen som finnes. Åpne tall, internt og eksternt, gjør det vanskeligere å få <b>dekobling</b>.",
      "Boka, 2.6 og 6.7 · egen vurdering · side 12"],
    [62, 8, "6.7", "Hva er forskjellen på målt, bruk, forsøk, anslag og forventet i merkingen av tallene?",
      "<b>Målt</b>: observert (337 eldre). <b>Bruk</b>: registrert aktivitet (75 av 180 frivillige). <b>Forsøk</b>: resultat fra et avgrenset forsøk (25 prosent på en uke). <b>Anslag</b>: regnet ut fra et forsøk (43 000 stillinger). <b>Forventet</b>: en framskrivning (665 eldre i 2050). Poenget er at leseren ser hvor sikkert tallet er, og at rapporten ikke viser noe annet enn det som faktisk er målt.",
      "Boka, 6.7 · side 12"],
    [63, 8, "Nyby", "Tynsets begrunnelse er at løsningen «dessverre ikke har passet våre behov». Hva kan «behov» bety?",
      "Det vet vi ikke. Det kan være de eldres behov (å mestre appen), tjenestens behov eller økonomien. Det er én kilde. Poenget: uten egne mål fra starten kan heller ikke kommunen si hvilket behov som ikke ble møtt.",
      "Side 10 · egen vurdering"],
    [64, 8, "10.3", "«Evaluer også ved avslutning: Nådde vi målene? Var målet riktig?» Hvilken type læring er hvert av spørsmålene?",
      "«Nådde vi målene og delmålene?» er <b>enkeltkretslæring</b>: målet tas for gitt. «Var målet riktig?» er <b>dobbeltkretslæring</b>: man stiller spørsmål ved selve målet.",
      "Boka, 10.3 · side 12"]
  ];

  var KORT = S.map(function (s) {
    return {
      id: F + "s" + String(s[0]).padStart(2, "0"),
      stokk: "nyby",
      fag: "inec1821",
      kapittel: 0,
      seksjon: String(s[1]),
      gruppe: GRUPPE[s[1]],
      merke: s[2],
      nivaa: 2,
      type: "skriv",
      etikett: "Spørsmål " + String(s[0]).padStart(2, "0"),
      tittel: GRUPPE[s[1]],
      sporsmaal: s[3],
      fasit: s[4],
      kilde: s[5],
      sjekket: false
    };
  });

  window.GONGBU_NYBY_GRUPPER = GRUPPE;
  window.GONGBU_KORTSTOKK = (window.GONGBU_KORTSTOKK || []).concat(KORT);
})();
