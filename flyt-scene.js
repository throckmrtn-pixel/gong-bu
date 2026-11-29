/* ============================================================
   gong-bu · flyt · scenen

   Atmosfæren bak glasset.

   Forrige utgave tegnet lyset som bånd: streker som strømmet over
   flaten. Det ga striper. Her er det samme lyset gjort om til
   volum — store uskarpe flekker, en myk kuleform og en dis langs
   bunnen. Ingen kanter, ingen linjer, ingenting som gjentar seg.

   Reglene for laget, hvis du skal røre det:

     · Ingenting her har en skarp kant. Alt som er en flekk har
       blur, og de eneste punktene — stjernene — har glød.
     · Ingenting beveger seg raskere enn førti sekunder. Går det
       fortere leses det som en animasjon i stedet for som luft.
     · Alt er dekorativt. Skjermene virker uten scenen.

   Lagene, bakfra og fram:

     0  foto      bakgrunnsbildet, og en vask av temaets grunnfarge
                   over det
     1  stjerner  valgfritt: tre lag med lyspunkter som siger oppover
                   i ulik fart, over hvilket som helst bilde
     2  dis       tre blåhvite lysflekker som driver, og to farger —
                   en kjølig og en varm — lagt additivt oppå
     3  bue       en diger, myk kulekant oppe til høyre
     4  dugg      lysdisen langs nedre kant
     5  skrim     slør som gir tekst øverst noe å stå på
     6  korn      så gradientene ikke ser digitale ut

   Peker: hele scenen forskyves bort fra musa eller fingeren, hvert
   lag litt ulikt, så flaten får dybde. Bevegelsen dempes mot målet i
   stedet for å følge pekeren direkte — ellers rykker den.

   Bruk:  <div class="scene"></div>
          <div class="scene" data-form="bred"></div>   (1280 × 800)
          <script src="flyt-scene.js"></script>
   ============================================================ */

(function () {
  "use strict";

  /* Hver flekk: venstre, topp, bredde, høyde, farge, takt.
     Verdiene er i prosent av flaten, så de samme tallene virker
     i begge formatene. */
  var FORM = {
    smal: {
      dis: [
        { x:  26, y: -26, b:  84, h:  54, f: 1, takt: 'a' },   /* glød, oppe til høyre */
        { x: -42, y:  40, b: 100, h:  64, f: 2, takt: 'b' },   /* dyp blå, nede til venstre */
        { x: -16, y:  -2, b:  76, h:  44, f: 3, takt: 'c' }    /* mykner overgangen */
      ],
      farge: [
        { x: -20, y: 10, b: 86, h: 52, f: 4, takt: 'a' },   /* kjølig, til venstre */
        { x:  40, y: 48, b: 92, h: 58, f: 5, takt: 'b' }    /* varm, nede til høyre */
      ],
      bue:    { x: 38, y: -30, d: 104 },
    },
    bred: {
      dis: [
        { x:  46, y: -40, b:  62, h:  96, f: 1, takt: 'a' },
        { x: -22, y:  26, b:  74, h:  92, f: 2, takt: 'b' },
        { x:  10, y: -16, b:  58, h:  70, f: 3, takt: 'c' }
      ],
      farge: [
        { x: -12, y:  6, b: 60, h: 86, f: 4, takt: 'a' },
        { x:  58, y: 34, b: 64, h: 90, f: 5, takt: 'b' }
      ],
      bue:    { x: 58, y: -46, d: 62 },
    }
  };

  function boks(d) {
    return 'left:' + d.x + '%; top:' + d.y + '%; width:' + d.b + '%; height:' + d.h + '%';
  }

  /* ---------------------------------------------------- stjerner */

  /* Tre lag, minst og raskest først. Feltet er 2000 px høyt og
     gjentas av et ::after rett under, så sløyfa er sømløs.

     Hvert punkt får en liten glød i stedet for å være en hard
     piksel. Regel én i dette laget er at ingenting har skarp kant,
     og en stjerne er ikke noe unntak — det er et lys, ikke en prikk. */
  var LAG = [
    { antall: 150, r: 0.5, glod: 1.2, fart: 52  },
    { antall:  60, r: 1,   glod: 2,   fart: 104 },
    { antall:  26, r: 1.5, glod: 3,   fart: 156 }
  ];

  /* Bredden må være flatens egen. Sprer vi punktene over en fast
     bredde, havner de fleste utenfor kanten på en telefon — og det
     som er igjen leses som støv, ikke som en himmel. */
  function felt(antall, bredde, glod) {
    var ut = [];
    for (var i = 0; i < antall; i++) {
      /* Litt ulik styrke per punkt, ellers leses feltet som et raster. */
      var a = (0.35 + Math.random() * 0.65).toFixed(2);
      ut.push(Math.round(Math.random() * bredde) + 'px '
            + Math.round(Math.random() * 2000) + 'px '
            + glod + 'px '
            + 'rgba(255,255,255,' + a + ')');
    }
    return ut.join(',');
  }

  function stjerner(bredde) {
    /* Tettheten holdes konstant per flate: en bred skjerm skal ikke
       få den samme håndfullen punkter spredt tynnere utover. */
    var skala = Math.max(0.6, Math.min(3, bredde / 390));
    var ut = '<div class="stjerner">';
    for (var i = 0; i < LAG.length; i++) {
      var l = LAG[i];
      ut += '<div class="stjernelag" style="'
          + 'width:' + (l.r * 2) + 'px; height:' + (l.r * 2) + 'px;'
          + 'box-shadow:' + felt(Math.round(l.antall * skala), bredde, l.glod) + ';'
          + 'animation-duration:' + l.fart + 's"></div>';
    }
    return ut + '</div>';
  }

  function bygg() {
    var alle = document.querySelectorAll('.scene');
    for (var i = 0; i < alle.length; i++) {
      var hus = alle[i];
      /* Fotolaget kan stå der fra før: siden legger det inn mens den
         leses, så bildet er der fra første bilde. Resten bygges her. */
      if (hus.querySelector('.dis')) continue;
      var f = FORM[hus.dataset.form === 'bred' ? 'bred' : 'smal'];
      var ut = hus.querySelector('.foto') ? '' : '<div class="foto"></div><div class="vask"></div>';

      /* Stjernefeltet bygges bare for sitt eget motiv. Skjermen eier
         valget, så vi leser det av forelderen. */
      var skjerm = hus.closest ? hus.closest('.skjerm') : null;
      if (skjerm && skjerm.dataset.stjerner === 'ja') {
        ut += stjerner(hus.offsetWidth || skjerm.offsetWidth || 390);
      }

      for (var j = 0; j < f.dis.length; j++) {
        var d = f.dis[j];
        ut += '<div class="dis dis--' + d.f + ' driv-' + d.takt + '" style="' + boks(d) + '"></div>';
      }

      /* Fargene legges additivt oppå disen: de maler ikke, de legger
         til lys. Derfor leses de som prisme i glasset og ikke som
         kulørte flekker. */
      for (var m = 0; m < f.farge.length; m++) {
        var g = f.farge[m];
        ut += '<div class="dis dis--' + g.f + ' farge-' + g.takt + '" style="'
            + boks(g) + '"></div>';
      }

      ut += '<div class="bue driv-a" style="left:' + f.bue.x + '%; top:' + f.bue.y
          + '%; width:' + f.bue.d + '%; aspect-ratio:1"></div>';

      ut += '<div class="dugg"></div>'
          + '<div class="skrim"></div>'
          + '<div class="korn"></div>';

      hus.insertAdjacentHTML('beforeend', ut);
    }
  }

  /* ------------------------------------------------------ pekeren */

  var DEMPING = 0.055;   /* hvor fort vi nærmer oss målet per bilde */
  var KRAFT   = 0.05;    /* andel av avstanden fra midten, som animate-ui */
  var maalX = 0, maalY = 0, naaX = 0, naaY = 0, gaar = false;

  function rolig() {
    return !!(window.matchMedia
           && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function sett() {
    var alle = document.querySelectorAll('.scene');
    for (var i = 0; i < alle.length; i++) {
      alle[i].style.setProperty('--px', naaX.toFixed(2));
      alle[i].style.setProperty('--py', naaY.toFixed(2));
    }
  }

  /* Vi følger ikke pekeren, vi nærmer oss den. Uten dempingen rykker
     flaten med hver eneste musebevegelse, og da leses den som et
     grensesnitt i stedet for som luft. */
  function puls() {
    naaX += (maalX - naaX) * DEMPING;
    naaY += (maalY - naaY) * DEMPING;
    sett();
    if (Math.abs(maalX - naaX) > 0.05 || Math.abs(maalY - naaY) > 0.05) {
      requestAnimationFrame(puls);
    } else {
      gaar = false;
    }
  }

  function sikt(e) {
    if (rolig()) return;
    var m = (e.target && e.target.closest && e.target.closest('.skjerm'))
         || document.querySelector('.skjerm');
    if (!m) return;
    var r = m.getBoundingClientRect();
    if (!r.width || !r.height) return;
    maalX = -(e.clientX - (r.left + r.width / 2)) * KRAFT;
    maalY = -(e.clientY - (r.top + r.height / 2)) * KRAFT;
    if (!gaar) { gaar = true; requestAnimationFrame(puls); }
  }

  function slipp() {
    if (rolig()) return;
    maalX = 0; maalY = 0;
    if (!gaar) { gaar = true; requestAnimationFrame(puls); }
  }

  /* Pause når fanen ligger i bakgrunnen. Animasjonene er lange og
     billige, men de koster batteri på en telefon som ligger i lomma. */
  function synlighet() {
    var alle = document.querySelectorAll('.scene');
    for (var i = 0; i < alle.length; i++) {
      alle[i].classList.toggle('scene--pause', document.hidden);
    }
  }

  function lytt() {
    if (rolig()) return;
    document.addEventListener('visibilitychange', synlighet);
    if (window.gongbuLett) return;   /* rolig modus: ingen parallakse */
    document.addEventListener('pointermove', sikt, { passive: true });
    document.addEventListener('pointerdown', sikt, { passive: true });
    document.addEventListener('pointerleave', slipp, { passive: true });
  }

  /* Eksponert så sider som bygger scener etter innlasting — galleriet
     og menysiden — kan be om en ny runde. */
  window.byggScene = bygg;

  /* Bytter du motiv mens siden står åpen, holder det ikke å bytte
     bildet: stjernefeltet finnes bare for sitt eget motiv, så scenen
     må bygges på nytt. */
  function folgMotiv() {
    var skjerm = document.querySelector('.skjerm');
    if (!skjerm || !window.MutationObserver) return;
    var forrige = skjerm.dataset.bak + '|' + skjerm.dataset.stjerner;
    new MutationObserver(function () {
      var naa = skjerm.dataset.bak + '|' + skjerm.dataset.stjerner;
      if (naa === forrige) return;
      forrige = naa;
      var alle = document.querySelectorAll('.scene');
      for (var i = 0; i < alle.length; i++) alle[i].innerHTML = '';
      bygg();
    }).observe(skjerm, { attributes: true, attributeFilter: ['data-bak', 'data-stjerner'] });
  }

  /* Feltet er bygget for én bredde. Snur du telefonen, eller drar i
     et vindu, må det bygges om — ellers står halve himmelen utenfor
     kanten. Bare ved reell endring, ikke ved hver piksel. */
  function folgBredde() {
    var sist = window.innerWidth;
    var klokke;
    window.addEventListener('resize', function () {
      if (Math.abs(window.innerWidth - sist) < 80) return;
      sist = window.innerWidth;
      var skjerm = document.querySelector('.skjerm');
      if (!skjerm || skjerm.dataset.stjerner !== 'ja') return;
      clearTimeout(klokke);
      klokke = setTimeout(function () {
        var alle = document.querySelectorAll('.scene');
        for (var i = 0; i < alle.length; i++) alle[i].innerHTML = '';
        bygg();
      }, 250);
    }, { passive: true });
  }

  function opp() { bygg(); lytt(); folgMotiv(); folgBredde(); }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', opp);
  } else {
    opp();
  }
})();
