/* ============================================================
   gong-bu · flyt · ikonene

   Ikonene i menyen lå som rå SVG i åtte filer. Skulle ett bytte
   form måtte åtte filer endres, og meny.html — som bygger sine
   navs med skript — hadde sine egne kopier som drev fra de andre.
   Her er de én tabell i stedet, slått opp på hvor lenka peker.

   Banene er Lucide sine, hentet fra pakka og ikke skrevet etter
   hukommelsen. Det er verdt å si fordi de ser enkle ut: house har
   `l7-6`, ikke `l7-5.999`, og square-stack har andre tall enn du
   tror. Skal du bytte et ikon, hent det fra lucide-static.

   ---------------------------------------------------------------
   Bevegelsen

   animate-ui har tre varianter: `default` (hvert ikons egen
   bevegelse), `path` (strekene tegner seg) og `path-loop` (samme,
   om og om igjen). Her er `path` bygget, fordi den er den eneste
   av de tre som ikke leser som en animasjon: en strek som tegner
   seg er en hånd som skriver, og det er hva appen handler om.

   Triggeren deres er `animateOnHover`. Den er ubrukelig her. Du
   er på telefon, og en finger kan ikke holde seg over et ikon og
   så forlate det — hover finnes ikke på touch. Så vi tegner ved
   to anledninger i stedet, og begge er svar på noe du gjorde:

     · ikonet på sida du kommer til, én gang, etter at pilla har
       glidd på plass (den glir alt, via view-transition-name:
       menypille — sideovergangen eier den bevegelsen)
     · ikonet du trykker på, i det du trykker

   path-loop finnes, men bare bundet til en tilstand som faktisk
   varer: urskiva på studie.html, mens økta går. En løkke uten
   noe som varer er dekor, og dekor hører i scenen, ikke her.

   Alt dette er av under prefers-reduced-motion. Ikonene står da
   som strek, slik de alltid har gjort.

   Bruk:  <script src="flyt-ikon.js"></script>   (etter nav-en)
          window.byttIkoner()        bygg om, etter at du har
                                     laget nye .tab-er med skript
          window.tegnIkon(svg)       tegn en gang
          window.ikonLoop(svg, pa)   løkke av og på
   ============================================================ */

(function () {
  "use strict";

  /* ---------------------------------------------------- tabellen */

  /* Nøkkelen er filnavnet lenka peker på, uten .html. Alt som ikke
     står her beholder ikonet sitt fra markupen — tabellen er et
     tilbud, ikke et krav.

     `klasse="skive"` merker den delen som skal kunne gå i løkke.
     Bare urskiva har en. */
  var IKON = {
    /* house — HJEM */
    hjem: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>'
        + '<path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',

    /* layers — ØV. En kortstokk sett på skrå. Valget er målt, ikke
       smakt: square-stack er det semantisk riktige ikonet for
       kort, men på nitten piksler faller de to bakerste kortene
       sammen til løse streker, og gallery-vertical-end leser som
       en boks. layers er den eneste av de tre som sier «stabel»
       med en gang. Den tegner seg ovenfra og ned, som en stokk
       som legges opp. */
    nivaa1: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/>'
          + '<path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/>'
          + '<path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',

    /* timer — ØKT. Knotten, viseren, og skiva. Skiva er den som
       kan gå i løkke. */
    studie: '<line x1="10" x2="14" y1="2" y2="2"/>'
          + '<line x1="12" x2="15" y1="14" y2="11"/>'
          + '<circle cx="12" cy="14" r="8" class="skive"/>',

    /* waypoints — KART. Noder med vei mellom. Tegninga følger
       veien, så ikonet blir en rute som legges ut. */
    oversikt: '<circle cx="12" cy="4.5" r="2.5"/>'
            + '<path d="m10.2 6.3-3.9 3.9"/>'
            + '<circle cx="4.5" cy="12" r="2.5"/>'
            + '<path d="M7 12h10"/>'
            + '<circle cx="19.5" cy="12" r="2.5"/>'
            + '<path d="m13.8 17.7 3.9-3.9"/>'
            + '<circle cx="12" cy="19.5" r="2.5"/>',

    /* braces — KODE */
    kode: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/>'
        + '<path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>'
  };

  /* Lucide tegner i et 24×24-rutenett med runde ender. Ikonene i
     markupen gjør det samme, men ikke alle oppgir det, så vi setter
     det her i stedet for å stole på at de gjorde det. */
  function kleall(svg) {
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    if (!svg.getAttribute('stroke-width')) svg.setAttribute('stroke-width', '1.7');
    svg.setAttribute('aria-hidden', 'true');
  }

  /* Normalt er lenka svaret: href forteller hvilken side ikonet
     hører til. Galleriet i meny.html er unntaket — der peker alle
     lenkene på «#», fordi en meny som faktisk navigerer bort fra
     galleriet er ubrukelig å se på. Den sier det med
     data-ikon-navn i stedet. */
  function navn(a) {
    if (a.dataset && a.dataset.ikonNavn) return a.dataset.ikonNavn;
    var h = a.getAttribute('href') || '';
    var m = /([a-z0-9-]+)\.html(?:[?#].*)?$/i.exec(h);
    return m ? m[1] : null;
  }

  function rolig() {
    return !!(window.matchMedia
           && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ------------------------------------------------------ bytting */

  function bytt() {
    var lenker = document.querySelectorAll('.tab a');
    for (var i = 0; i < lenker.length; i++) {
      var a = lenker[i];
      var n = navn(a);
      if (!n || !IKON[n]) continue;

      var svg = a.querySelector('svg');
      if (!svg) continue;
      /* Allerede byttet? Da er vi her på nytt fordi noen bygde om
         en meny, og ikonet trenger ingenting. */
      if (svg.dataset.ikon === n) continue;

      svg.innerHTML = IKON[n];
      svg.dataset.ikon = n;
      kleall(svg);
      maal(svg);
    }
  }

  /* -------------------------------------------------------- måling */

  /* Hver bane får sin egen lengde som --strek, og sin plass i køen
     som --i. Uten den ekte lengden måtte vi gjettet på ett tall for
     alle, og da tegner den korte streken seg ferdig lenge før den
     lange har begynt.

     getTotalLength finnes på path, line, circle og rect i alle
     nettlesere som er aktuelle, men den kaster hvis elementet ikke
     er lagt ut ennå — derfor try. */
  function maal(svg) {
    var deler = svg.children;
    for (var i = 0; i < deler.length; i++) {
      var d = deler[i];
      var l = 0;
      try { l = d.getTotalLength ? d.getTotalLength() : 0; } catch (e) { l = 0; }
      /* Faller målinga igjennom, setter vi et tall som er langt nok
         for et 24×24-ikon. Da tegner den seg litt feil, men den
         tegner seg. */
      d.style.setProperty('--strek', (l ? Math.ceil(l) : 70));
      d.style.setProperty('--i', i);
    }
  }

  /* ----------------------------------------------------- tegninga */

  function tegn(svg) {
    if (!svg || rolig()) return;
    if (!svg.children.length) return;
    /* Står den midt i en tegning, begynner vi forfra: klassen må
       vekk et bilde før den settes igjen, ellers starter ikke
       animasjonen på nytt. */
    svg.classList.remove('ikon--tegn');
    /* Lengdene kan mangle hvis ikonet ble lagt ut etter bytt(). */
    if (!svg.children[0].style.getPropertyValue('--strek')) maal(svg);
    requestAnimationFrame(function () {
      svg.classList.add('ikon--tegn');
    });
  }

  /* Klassen tas av når siste del er ferdig, så ikonet står igjen
     som ren strek uten rester av animasjonen. */
  document.addEventListener('animationend', function (e) {
    if (e.animationName !== 'ikon-tegn') return;
    var svg = e.target.parentNode;
    if (!svg || !svg.classList || !svg.classList.contains('ikon--tegn')) return;
    if (e.target === svg.children[svg.children.length - 1]) {
      svg.classList.remove('ikon--tegn');
    }
  });

  function loop(svg, pa) {
    if (!svg) return;
    svg.classList.toggle('ikon--loop', !!pa && !rolig());
  }

  /* ----------------------------------------------- anledningene */

  /* Sida du kom til. Pilla glir på plass i sideovergangen, og
     ikonet venter til den har landet — ellers skjer to ting
     oppå hverandre og ingen av dem leses. */
  function velkommen() {
    var a = document.querySelector('.tab a[aria-current="page"]');
    if (!a) return;
    var svg = a.querySelector('svg');
    if (!svg) return;
    setTimeout(function () { tegn(svg); }, 240);
  }

  /* Trykket. pointerdown, ikke click: tegninga skal begynne i det
     fingeren treffer, ikke når den slipper. */
  function lyttTrykk() {
    document.addEventListener('pointerdown', function (e) {
      var a = e.target.closest && e.target.closest('.tab a');
      if (!a) return;
      tegn(a.querySelector('svg'));
    }, { passive: true });
  }

  /* ------------------------------------------------------ rulling */

  /* animate-ui krymper baren når du ruller nedover. Her ruller
     ikke vinduet — innholdet ruller inni .rull eller .innhold — så
     det er de vi må lytte på. Lytter vi på window skjer ingenting
     i det hele tatt.

     Seks piksler er terskelen deres, og den er riktig: lavere og
     baren flakker av at du så vidt rører skjermen.

     ROM er mitt tillegg, og det kom av å måle. oversikt.html har
     27 px å rulle på — og en bar som krymper fjorten piksler for å
     gi plass til tjuesju, og så spretter tilbake, er ikke en bar
     som kommer seg unna. Den er en bar som vipper. Så den rører
     seg bare når det finnes noe å komme unna. */
  var TERSKEL = 6;
  var ROM     = 80;

  function lyttRulling() {
    if (rolig() || window.gongbuLett) return;
    var bar = document.querySelector('.tab');
    if (!bar) return;

    var felt = document.querySelectorAll('.rull, .innhold');
    for (var i = 0; i < felt.length; i++) {
      (function (f) {
        var sist = f.scrollTop;
        f.addEventListener('scroll', function () {
          /* Måles her og ikke én gang i starten: innholdet vokser
             når kort lastes inn, og da endrer rommet seg. */
          if (f.scrollHeight - f.clientHeight < ROM) {
            bar.classList.remove('tab--liten');
            return;
          }
          var na = f.scrollTop;
          var d = na - sist;
          if (Math.abs(d) < TERSKEL) return;
          sist = na;
          /* Helt øverst skal baren alltid være hel, uansett hvilken
             vei siste bevegelse gikk. */
          bar.classList.toggle('tab--liten', d > 0 && na > TERSKEL);
        }, { passive: true });
      })(felt[i]);
    }
  }

  /* ----------------------------------------------------------- opp */

  window.byttIkoner = function () { bytt(); };
  window.tegnIkon   = tegn;
  window.ikonLoop   = loop;

  /* Ikoner utenfor menyen kan be om den samme tegninga ved
     innlasting. studie.html har ett: skiva i toppbaren, som siden
     går i løkke mens økta varer. */
  function frie() {
    var alle = document.querySelectorAll('svg[data-tegn]');
    for (var i = 0; i < alle.length; i++) {
      (function (s) {
        maal(s);
        setTimeout(function () { tegn(s); }, 240);
      })(alle[i]);
    }
  }

  function opp() {
    bytt();
    velkommen();
    frie();
    lyttTrykk();
    lyttRulling();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', opp);
  } else {
    opp();
  }
})();
