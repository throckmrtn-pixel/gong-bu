/* ============================================================
   gong-bu · flyt · kart for fag med kortstokk

   oversikt.html er tegnet for IN1020: begreper i grupper. For fag
   som øver i kortstokken (i dag INEC1821) bygges kartet i stedet av
   delkapitlene, med én brikke per nivå i hvert:

     Gjenkjenning 4/9   Forklaring 0/2   Skille 0/3   Case 0/1

   Brikken er «sitter» når alle kortene på nivået sitter (trinn 3+),
   «ikke rørt» når ingen er møtt, ellers «på vei». Tallet er hvor
   mange som sitter. Knappen nederst øver på det som ikke sitter.

   Andre fag røres ikke.
   ============================================================ */

(function () {
  "use strict";

  var STOKK = { inec1821: { kode: "INEC1821" } };
  var NIVAA = [[1, "Gjenkjenning"], [2, "Forklaring"], [3, "Skille"], [4, "Case"]];
  var DELER = {
    "3.1": "Hvorfor studere struktur", "3.2": "Hva er struktur",
    "3.3": "Arbeidsdeling og spesialisering", "3.4": "Linje, stab og sentralisering",
    "3.5": "Koordineringsmekanismer"
  };

  function lag(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  async function fyll(fag, info) {
    var alleKort = (window.GONGBU_KORTSTOKK || []).filter(function (k) { return k.fag === fag; });
    var kort = alleKort.filter(function (k) { return !k.stokk; });
    if (!kort.length || !window.gongbu) return;
    await window.gongbu.klar();
    var fram = await window.gongbu.allFramdrift();

    function tilstand(k) { return window.gongbu.tilstand(fram[k.id]); }

    var deler = [];
    kort.forEach(function (k) { if (deler.indexOf(k.seksjon) < 0) deler.push(k.seksjon); });
    var sitterAlle = kort.filter(function (k) { return tilstand(k) === "sitter"; }).length;

    /* Toppen. Tallet byttes ut, så opptellingen i flyt-ui ikke skriver over. */
    var idx = document.querySelector(".indeks");
    if (idx) idx.innerHTML = "<b>" + sitterAlle + "</b> / " + kort.length;
    var under = document.querySelector("h1 + .hjelp");
    if (under) under.textContent = info.kode + " · " + kort.length + " kort i " + deler.length + " deler";

    /* Kartet. */
    var stabel = document.querySelector(".rull .stabel");
    if (!stabel) return;
    var bunn = stabel.querySelector(".rad");
    Array.prototype.slice.call(stabel.querySelectorAll(":scope > .kort")).forEach(function (e) { e.remove(); });

    var urorteDeler = [];
    deler.forEach(function (d, i) {
      var iDel = kort.filter(function (k) { return k.seksjon === d; });
      var sitter = iDel.filter(function (k) { return tilstand(k) === "sitter"; }).length;
      if (iDel.every(function (k) { return tilstand(k) === "urort"; })) urorteDeler.push(DELER[d] || d);

      var boks = lag("div", "kort");
      var m = lag("p", "mikro");
      m.append(lag("span", "nr", String(i + 1).padStart(2, "0")),
               lag("span", "navn", d + " " + (DELER[d] || "")),
               lag("span", "leder"),
               lag("span", "verdi", sitter + " / " + iDel.length));
      var b = lag("div", "brikker");
      NIVAA.forEach(function (n) {
        var paa = iDel.filter(function (k) { return k.nivaa === n[0]; });
        if (!paa.length) return;
        var st = paa.map(tilstand);
        var s = st.filter(function (x) { return x === "sitter"; }).length;
        var klasse = s === paa.length ? "sitter" : st.every(function (x) { return x === "urort"; }) ? "urort" : "paavei";
        var a = lag("a", "brikke brikke--" + klasse);
        a.href = "kortstokk.html?fag=" + fag + "&seksjon=" + d + "&nivaa=" + n[0];
        a.style.textDecoration = "none";
        a.append(lag("i"), document.createTextNode(n[1] + " " + s + "/" + paa.length));
        b.append(a);
      });
      boks.append(m, b);
      stabel.insertBefore(boks, bunn);
    });

    /* Egne stokker (Nyby-presentasjonen) får én boks under kapitlene,
       med én brikke per gruppe. Tittelen øver på hele stokken. */
    var stokker = {};
    alleKort.forEach(function (k) { if (k.stokk) (stokker[k.stokk] = stokker[k.stokk] || []).push(k); });
    Object.keys(stokker).forEach(function (navn) {
      var sk = stokker[navn];
      var sitterS = sk.filter(function (k) { return tilstand(k) === "sitter"; }).length;
      var boks = lag("div", "kort");
      var m = lag("p", "mikro");
      var tittel = lag("a", "navn", ({ nyby: "Nyby-presentasjonen · spørsmål", eksamen: "Eksamen · spørsmålslista", begreper: "Begreper · begrepslista", dybde: "Dybde · modellene" })[navn] || navn);
      tittel.href = "kortstokk.html?fag=" + fag + "&stokk=" + navn;
      tittel.style.color = "inherit";
      m.append(lag("span", "nr", "P"), tittel, lag("span", "leder"), lag("span", "verdi", sitterS + " / " + sk.length));
      var b = lag("div", "brikker");
      var grupper = [];
      sk.forEach(function (k) { if (grupper.indexOf(k.seksjon) < 0) grupper.push(k.seksjon); });
      grupper.forEach(function (g) {
        var paa = sk.filter(function (k) { return k.seksjon === g; });
        var st = paa.map(tilstand);
        var s = st.filter(function (x) { return x === "sitter"; }).length;
        var klasse = s === paa.length ? "sitter" : st.every(function (x) { return x === "urort"; }) ? "urort" : "paavei";
        var a = lag("a", "brikke brikke--" + klasse);
        a.href = "kortstokk.html?fag=" + fag + "&stokk=" + navn + "&seksjon=" + g;
        a.style.textDecoration = "none";
        a.append(lag("i"), document.createTextNode((paa[0].gruppe || g) + " " + s + "/" + paa.length));
        b.append(a);
      });
      boks.append(m, b);
      stabel.insertBefore(boks, bunn);
    });

    /* Kua oppsummerer. */
    var tekst = bunn && bunn.querySelector(".brod");
    if (tekst) {
      var ikke = kort.length - sitterAlle;
      tekst.textContent = !sitterAlle && urorteDeler.length === deler.length
        ? "Ingenting er rørt ennå. Start med " + DELER[deler[0]].toLowerCase() + "."
        : urorteDeler.length
          ? ikke + " kort sitter ikke ennå. Ikke rørt: " + urorteDeler.join(", ") + "."
          : ikke ? ikke + " kort sitter ikke ennå. Alle delene er i gang." : "Alt sitter. Kortene kommer tilbake når det er på tide.";
    }

    /* Knappen og ØV-fanen går til kortstokken. */
    var knapp = document.querySelector(".sokkel .pille--lys");
    if (knapp) knapp.setAttribute("href", "kortstokk.html?fag=" + fag);
    var ov = document.querySelector('.tab a[href^="nivaa1.html"]');
    if (ov) ov.setAttribute("href", "kortstokk.html?fag=" + fag);
  }

  function start() {
    var skjerm = document.getElementById("skjerm");
    var fag = skjerm && skjerm.dataset.fag;
    if (STOKK[fag]) fyll(fag, STOKK[fag]).catch(function () {});
  }

  /* Etter flyt-fag.js, som setter faget ved DOMContentLoaded. */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
