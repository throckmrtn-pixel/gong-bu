/* ============================================================
   gong-bu · INEC1821 · presentasjonen (Idas del, side 10–12)

   Manuset delt i tretten biter. Én bit er én tanke du kan si i ett
   pust. Bitene læres i kjede, med gradvis færre stikkord:

     trinn 0  hele teksten
     trinn 1  forbokstavene
     trinn 2  stikkordene
     trinn 3  bare tittelen

   Teksten er manuset slik Ida limte det inn 29.11 kl. 23.40.
   Endres manuset, endres det her. ordrett: true betyr at biten skal
   sitte ord for ord (åpningen og siste setning).

   Brukes av presentasjon.html og av flisa på hjem.
   ============================================================ */

(function () {
  "use strict";

  window.GONGBU_PRESENTASJON = {
    fag: "inec1821",
    tittel: "Nyby · side 10–12",
    maalSek: 330,
    biter: [
      {
        nr: 1, side: 1, tittel: "Åpningen", ordrett: true,
        tekst: "I 2019 tok Tynset kommune i bruk Nyby. Første juli i år avsluttet de samarbeidet. Den eneste offentlige forklaringen er én uttalelse fra kommunens talsperson: Løsningen passet ikke behovene deres, og plattformen var utfordrende for de eldre å mestre.",
        stikkord: ["2019 → 1. juli i år", "én uttalelse", "passet ikke behovene", "vanskelig for de eldre"]
      },
      {
        nr: 2, side: 1, tittel: "Behovet vokser",
        tekst: "Behovet for hjelp har ikke blitt borte. I dag bor det 337 personer over 80 år i Tynset. SSB forutser rundt 665 i 2050, og selv det laveste anslaget gir 75 prosent økning.",
        stikkord: ["behovet er ikke borte", "337 over 80 i dag", "665 i 2050 (SSB)", "laveste: +75 %"]
      },
      {
        nr: 3, side: 1, tittel: "Bruk, ikke virkning",
        tekst: "Hva fikk kommunen igjen for sju år? Tallene vi finner, handler om de frivillige. I 2023 var 75 av 180 fra frivillighetssentralen registrert i Nyby. Det viser bruk, ikke virkning. Vi har ikke funnet noen sluttevaluering, bare den ene uttalelsen. I motsetning til en bedrift får ikke kommunen tilbakemelding fra markedet. Så hvordan kan en kommune vite hvilken verdi Nyby faktisk gir?",
        stikkord: ["sju år – hva fikk de?", "75 av 180 frivillige (2023)", "bruk, ikke virkning", "ingen sluttevaluering", "ikke marked → spørsmålet"]
      },
      {
        nr: 4, side: 2, tittel: "Kompleks tjenesteyting",
        tekst: "Nyby driver med kompleks tjenesteyting. Målet er ikke bare å levere en tjeneste, men å endre noe hos den som mottar den. Den eldre skal bli mindre ensom. En som står utenfor, skal komme i arbeid. Da blir sammenhengen mellom mål og midler uklar. Går ensomheten ned, skyldes det Nyby eller noe annet?",
        stikkord: ["kompleks tjenesteyting", "endre mottakeren", "mindre ensom · i arbeid", "mål og midler uklar", "Nyby eller noe annet?"]
      },
      {
        nr: 5, side: 2, tittel: "Nullpunktet",
        tekst: "Vi kan ikke bevise at Nyby er årsaken, men vi kan gi kommunen et bedre grunnlag for å skille virkning fra tilfeldigheter. Metoden er ikke ny. Den bygger på gevinstrealisering, men her er det kommunen, ikke leverandøren, som eier tallene. Modellen starter med et nullpunkt: Hvor står kommunen i dag, og hva er målet? Så måler vi på fem nivåer.",
        stikkord: ["ikke bevise årsak", "virkning fra tilfeldigheter", "gevinstrealisering", "kommunen eier tallene", "nullpunkt → fem nivåer"]
      },
      {
        nr: 6, side: 2, tittel: "Bruk og brukerne",
        tekst: "Én: Bruk. Plattformen har flere sider. I Tynset virket den for de frivillige, men ikke for de eldre. Derfor teller vi alle sidene og utførte oppdrag, ikke bare utlagte. To: Brukerne. To dager etter besøket svarer den eldre anonymt på tre spørsmål: Følte du deg trygg? Fikk du kontakt? Vil du ha samme frivillige igjen? Et fast besøk kan gi mer enn hjelp: mindre ensomhet. Er appen en utfordring, kan svaret gis på telefon.",
        stikkord: ["1 Bruk: alle sidene", "utførte, ikke utlagte", "2 Brukerne: tre spørsmål", "trygg · kontakt · samme igjen", "telefon hvis appen er vanskelig"]
      },
      {
        nr: 7, side: 2, tittel: "Tjenesten, samfunnet, kostnad",
        tekst: "Tre: Tjenesten. En fast gruppe ansatte registrerer tiden sin før oppstart og hvert kvartal. Får de mer tid til fagoppgavene? Fire: Samfunnet. Kommer flere i arbeid, og trives de frivillige? Fem: Kostnad. Her holder ikke produktivitet. Det som teller, er effektivitet: hvor godt kommunen når målet, sett opp mot hva det koster.",
        stikkord: ["3 Tjenesten: ansattes tid", "før og hvert kvartal", "4 Samfunnet: arbeid, trivsel", "5 Kostnad: effektivitet, ikke produktivitet"]
      },
      {
        nr: 8, side: 2, tittel: "Målstyring og overmåling",
        tekst: "Dette ligner balansert målstyring. Det nye er at plattformen sender data underveis, og kommunen sammenligner med nullpunktet etter tre, seks og tolv måneder. Men tallene plattformen teller selv, hører bare til det første nivået. Teller kommunen bare oppdrag, kan ett stort oppdrag bli delt i fem små. Det er overmåling, en form for målforskyvning. Da forsvinner spørsmålet om de eldre faktisk har fått det bedre.",
        stikkord: ["balansert målstyring", "data underveis · 3, 6, 12 mnd", "plattformens tall = nivå 1", "ett stort → fem små", "overmåling = målforskyvning"]
      },
      {
        nr: 9, side: 2, tittel: "43 000",
        tekst: "Nyby regner seg frem til at 43 000 heltidsstillinger kan frigjøres. Tallet bygger på 19 personer på ett sykehjem i Lillestrøm over fem dager, i et forsøk som skulle bevise at det virker. Likevel brukes det som et salgstall. Uten realistiske mål sitter kunden igjen med et løfte som ikke nødvendigvis holder i praksis.",
        stikkord: ["43 000 heltidsstillinger", "19 personer · 1 sykehjem · 5 dager", "skulle bevise", "salgstall", "realistiske mål"]
      },
      {
        nr: 10, side: 3, tittel: "Siloene",
        tekst: "Hvem skal følge opp? Kommunen er delt i siloer med ulike insentiver. Det påpekte Nybys daglige leder selv, men han er ikke nøytral. Likevel er suboptimalisering et kjent problem. Helse og omsorg betaler, mens gevinsten kan havne hos NAV. Da er det lett å avslutte et samarbeid som kanskje virker.",
        stikkord: ["hvem følger opp?", "siloer · ulike insentiver", "daglig leder – ikke nøytral", "suboptimalisering", "helse betaler, NAV får gevinsten"]
      },
      {
        nr: 11, side: 3, tittel: "Broen",
        tekst: "Nyby kobler siloene, men den som bygger broen, bør ikke telle trafikken. I dag er det Nyby som forteller om verdien, med tall fra kommunenes egne prosjekter. Leverandøren vet mer enn kunden. Det er asymmetrisk informasjon, og kontroll over informasjon er makt. Kommunen bør derfor ha en nøytral måleansvarlig på tvers av siloene, og selv fortelle politikerne, de ansatte og de eldre hva den har fått. Her ga Tynset bare én uttalelse.",
        stikkord: ["bygger broen ≠ teller trafikken", "Nyby forteller verdien", "asymmetrisk informasjon = makt", "nøytral måleansvarlig", "fortelle selv · Tynset: én uttalelse"]
      },
      {
        nr: 12, side: 3, tittel: "Rapporteringen",
        tekst: "Resultatene bør inn i den vanlige rapporteringen. Ellers kan det oppstå dekobling: Rapporten viser én ting, mens praksis er en annen. Hvert tall må derfor merkes med hva det bygger på. Kan kommunen gjenta forsøket selv, under vanlige forhold, blir resultatene fra Nyby mer troverdige.",
        stikkord: ["vanlig rapportering", "dekobling", "merk hva tallet bygger på", "gjenta forsøket selv"]
      },
      {
        nr: 13, side: 3, tittel: "Avslutningen", ordrett: true,
        tekst: "Når en kommune avslutter, holder det ikke å spørre hvordan appen kunne vært brukt bedre. Den må også spørre om en app var riktig løsning for de eldre. Det er dobbeltkretslæring, og det gir kunnskap andre kan bruke. Så hva bør en kommune kreve? Et nullpunkt, egne mål, målinger over tid og en ærlig rapport. Først da vet den hvilken verdi Nyby faktisk gir.",
        stikkord: ["hvordan → om en app", "dobbeltkretslæring", "kunnskap andre kan bruke", "nullpunkt · egne mål · over tid · ærlig rapport", "«Først da vet den …»"]
      }
    ]
  };
})();
