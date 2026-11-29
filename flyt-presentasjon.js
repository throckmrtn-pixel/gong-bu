/* ============================================================
   gong-bu · flyt · presentasjonen

   Øv på din del av presentasjonen uten manus. Bitene står i
   kort/inec1821-presentasjon.js. Fire moduser:

     LÆR         bit for bit i kjede. Hver bit har sitt eget trinn:
                 0 hele teksten · 1 forbokstaver · 2 stikkord ·
                 3 bare tittelen. Satt = ett trinn opp, bomma = ett
                 ned. Bitene står også i repetisjonstrappa (0/1/3/7 …)
                 med id-er inec1821/pres/bit-N, så de kommer tilbake.
     OVERGANGER  siste setning i én bit → hva kommer nå?
     FREMFØR     hele, én side, eller fra en tilfeldig bit. Klokke mot
                 målet. Du snakker, taleskriveren skriver (tastaturets
                 mikrofon, eller Claude-diktering der den finnes), og
                 Claude sammenligner teksten med manuset: hvilke biter
                 som kom med, hva som mangler, feil tall, tid.
     LES         hele manuset, eller bare stikkordene.

   Trinnene ligger i localStorage (gongbu:pres:trinn). Mister du
   dem, starter alle bitene på trinn 0 igjen — ingenting annet går
   tapt.
   ============================================================ */

(function () {
  "use strict";

  var P = window.GONGBU_PRESENTASJON;
  if (!P) return;
  var BITER = P.biter;
  var FART = 127;          /* ord per minutt, regnet fra manuset: ca. 700 ord på 5:30 */
  var TRINN = ["Hele teksten", "Forbokstaver", "Stikkord", "Bare tittelen"];
  var NOKKEL = "gongbu:pres:trinn";

  var el = {};
  var fag = P.fag;

  /* ------------------------------------------------ små verktøy */

  function $(s) { return document.querySelector(s); }
  function lag(tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (cls && /\bseksjon\b/.test(cls)) e.classList.add("inne");
    if (tekst != null) e.textContent = tekst;
    return e;
  }
  function knapp(tekst, cls) {
    var b = lag("button", "pille " + (cls || ""));
    b.type = "button";
    var s = lag("span"); s.textContent = tekst; b.append(s);
    return b;
  }
  function id(b) { return fag + "/pres/bit-" + b.nr; }
  function ord(t) { return t.split(/\s+/).filter(Boolean).length; }
  function sekFor(biter) { return Math.round(biter.reduce(function (n, b) { return n + ord(b.tekst); }, 0) / FART * 60); }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function pad(n) { return String(n).padStart(2, "0"); }

  function lesTrinn() {
    try { return JSON.parse(localStorage.getItem(NOKKEL) || "{}") || {}; } catch (e) { return {}; }
  }
  function trinnFor(b) { var t = lesTrinn()[b.nr]; return typeof t === "number" ? t : 0; }
  function settTrinn(b, t) {
    var a = lesTrinn(); a[b.nr] = Math.max(0, Math.min(3, t));
    try { localStorage.setItem(NOKKEL, JSON.stringify(a)); } catch (e) { /* lever uten */ }
  }

  /* «I 2019 tok Tynset» → «I 2019 t T». Tall står hele: de skal
     sitte nøyaktig, og en forbokstav hjelper ikke på 337. */
  function forbokstaver(t) {
    return t.replace(/[A-Za-zÆØÅæøåÉé]+/g, function (w) { return w.charAt(0); });
  }

  function topp(nivaa, merke, indeks) {
    el.nivaa.textContent = nivaa;
    el.merke.textContent = merke || "";
    el.indeks.textContent = indeks || "";
  }
  function fremdrift(p) { el.fremdrift.style.width = Math.round(p * 100) + "%"; }
  function tom() {
    stoppKlokke();
    if (window.gongbuTale) window.gongbuTale.stopp();
    el.innhold.innerHTML = "";
    el.sokkel.innerHTML = "";
    el.innhold.scrollTop = 0;
  }

  /* ------------------------------------------------ startsiden */

  async function meny() {
    tom();
    fremdrift(0);
    topp("Presentasjon", P.tittel, mmss(P.maalSek));
    await window.gongbu.klar();
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();
    var forfalt = 0, sitter = 0, nye = 0;
    BITER.forEach(function (b) {
      var f = fram[id(b)];
      if (!f || !f.sett) nye++;
      else { if (naa >= f.neste) forfalt++; if (trinnFor(b) >= 2) sitter++; }
    });

    var s = lag("div", "seksjon");
    var h = lag("p", "sporsmaal", "Hva vil du øve på?");
    var t = lag("div", "tallpar pres-tall");
    [[sitter + "/" + BITER.length, "Uten manus"], [forfalt || "0", "Forfalt"], [mmss(P.maalSek), "Mål"]].forEach(function (x) {
      var d = lag("div"); var bb = lag("b", null, String(x[0])); var sp = lag("span", null, x[1]); d.append(bb, sp); t.append(d);
    });
    s.append(h, t);

    var liste = lag("div", "stabel valgliste");
    liste.style.marginTop = "16px";
    [
      ["Lær bit for bit", forfalt ? forfalt + " forfalt" : nye ? nye + " nye biter" : "Alt sitter for nå", "Stikkordene forsvinner etter hvert som du kan det", laer],
      ["Fremfør med opptak", "Claude vurderer", "Snakk, taleskriveren skriver, Claude sjekker mot manuset", fremforValg],
      ["Overganger", BITER.length - 1 + " overganger", "Hva kommer etter denne setningen?", overganger],
      ["Les manuset", "Tekst eller stikkord", "Hele manuset, delt i bitene", les]
    ].forEach(function (v) {
      var a = lag("button", "kort stokkflis valgflis");
      a.type = "button";
      a.append(lag("span", "stokkflis-navn", v[0]), lag("span", "stokkflis-under", v[2]), lag("span", "stokkflis-tall", v[1]));
      a.onclick = function () { v[3](); };
      liste.append(a);
    });
    s.append(liste);
    el.innhold.append(s);
  }

  /* ------------------------------------------------ LÆR */

  var lko = [], lpos = 0, lteller = { satt: 0, delvis: 0, bomma: 0 };

  async function laer(likevel) {
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();
    var forfalte = BITER.filter(function (b) { var f = fram[id(b)]; return f && f.sett && naa >= f.neste; });
    var nye = BITER.filter(function (b) { var f = fram[id(b)]; return !f || !f.sett; });
    /* Kjede: forfalte i manusrekkefølge, så inntil fire nye — nok til
       én side om gangen. */
    lko = forfalte.concat(nye.slice(0, 4)).sort(function (a, b) { return a.nr - b.nr; });
    if (!lko.length && likevel !== false) lko = BITER.slice().sort(function (a, b) { return trinnFor(a) - trinnFor(b); }).slice(0, 5).sort(function (a, b) { return a.nr - b.nr; });
    lpos = 0; lteller = { satt: 0, delvis: 0, bomma: 0 };
    visBit();
  }

  function visBit() {
    tom();
    if (lpos >= lko.length) return laerSlutt();
    var b = lko[lpos];
    var trinn = trinnFor(b);
    fremdrift(lpos / lko.length);
    topp("Bit " + pad(b.nr) + " · " + TRINN[trinn], "Side " + b.side, pad(lpos + 1) + " / " + pad(lko.length));

    var s = lag("div", "seksjon");
    var forrige = BITER.filter(function (x) { return x.nr === b.nr - 1; })[0];
    if (forrige) {
      var fr = lag("p", "hjelp pres-forrige");
      fr.textContent = "Etter «" + forrige.tittel + "» kommer …";
      s.append(fr);
    }
    var kort = lag("div", "kort kort--tett");
    var tt = lag("p", "etikett", b.ordrett ? "Ord for ord" : "Si den høyt");
    var navn = lag("p", "hurtig-begrep", b.tittel);
    kort.append(tt, navn);
    if (trinn === 0) {
      kort.append(lag("p", "pres-tekst", b.tekst));
    } else if (trinn === 1) {
      kort.append(lag("p", "pres-tekst pres-forbokstav", forbokstaver(b.tekst)));
    } else if (trinn === 2) {
      var rad = lag("div", "emner pres-stikk");
      b.stikkord.forEach(function (k) { rad.append(lag("span", "emne", k)); });
      kort.append(rad);
    }
    s.append(kort);

    /* Valgfritt: snakk inn, så kan Claude sjekke biten. */
    var felt = lag("textarea", "felt");
    felt.rows = 4;
    felt.placeholder = "Valgfritt: snakk inn biten her, så kan Claude sjekke den";
    felt.setAttribute("aria-label", "Det du sa");
    felt.style.marginTop = "14px";
    s.append(felt);
    var rad2 = lag("div", "tale-rad"); s.append(rad2);
    if (window.gongbuTale) window.gongbuTale.kobl(felt, rad2);
    el.innhold.append(s);

    function vis(claude) {
      if (window.gongbuTale) window.gongbuTale.stopp();
      el.sokkel.innerHTML = "";
      felt.readOnly = true;
      var forslag = null;
      if (claude && window.gongbuVurder) {
        forslag = window.gongbuVurder.vis({
          sporsmaal: "Si bit " + b.nr + " av presentasjonen, «" + b.tittel + "», uten manus.",
          fasit: b.tekst,
          kilde: "Manuset, side " + b.side,
          instruks: "Dette er en øvelse i å huske manuset, ikke et eksamensspørsmål. Sammenlign med manuset: kom hun med hovedpoengene, tallene og begrepene? " +
            (b.ordrett ? "Denne biten skal sitte ord for ord, så vær streng på ordlyden. " : "Egne ord er helt greit så lenge poengene er med. ") +
            "Under SI DET SÅNN skriver du det hun glemte, ordnet som i manuset. Ikke skriv om manuset."
        }, felt.value.trim(), el.innhold, { muntlig: true });
      }
      var f = lag("div", "seksjon");
      var fk = lag("div", "kort fasit");
      fk.append(lag("p", "etikett", "Manuset"));
      var p = lag("p", "pres-tekst", b.tekst); p.style.marginTop = "8px";
      fk.append(p);
      f.append(fk);
      var vt = vurdering(b);
      el.innhold.append(f, vt);
      if (forslag) forslag.then(function (d) { window.gongbuVurder.marker(vt, d); });
      (claude ? el.innhold.querySelector(".ai-kort") : f).scrollIntoView({ behavior: "smooth", block: "start" });
    }

    var kanClaude = window.gongbuVurder && window.gongbuVurder.finnes();
    if (kanClaude) {
      var cb = knapp("Sjekk med Claude", "pille--stor pille--lys");
      var varsel = lag("p", "hjelp feilmelding");
      cb.onclick = function () {
        if (!felt.value.trim()) { varsel.textContent = "Snakk eller skriv biten først, eller trykk Vis teksten."; if (!varsel.isConnected) felt.after(varsel); return; }
        vis(true);
      };
      el.sokkel.append(cb);
    }
    var vb = knapp("Vis teksten", kanClaude ? "pille--stille" : "pille--stor pille--lys");
    vb.onclick = function () { vis(false); };
    el.sokkel.append(vb);
  }

  function vurdering(b) {
    var vt = lag("div", "seksjon");
    vt.append(lag("p", "etikett", "Hvor nær var du?"));
    var rad = lag("div", "vurdering"); rad.style.marginTop = "10px";
    [["SATT", "satt", 1], ["NESTEN", "delvis", 0], ["BOMMA", "bomma", -1]].forEach(function (v) {
      var k = knapp(v[0]);
      k.onclick = async function () {
        if (rad.dataset.svart) return;
        rad.dataset.svart = "1";
        k.setAttribute("aria-pressed", "true");
        rad.querySelectorAll(".pille").forEach(function (x) { x.disabled = true; });
        lteller[v[1]]++;
        settTrinn(b, trinnFor(b) + v[2]);
        await window.gongbu.svar(id(b), v[1]);
        /* Bommet bit kommer én gang til i samme økt. */
        if (v[1] === "bomma" && !lko.slice(lpos + 1).some(function (x) { return x.nr === b.nr; })) lko.push(b);
        var n = knapp(lpos + 1 >= lko.length ? "AVSLUTT" : "NESTE BIT", "pille--sterk");
        n.onclick = function () { lpos++; visBit(); };
        el.sokkel.innerHTML = ""; el.sokkel.append(n); n.focus();
      };
      rad.append(k);
    });
    vt.append(rad);
    return vt;
  }

  function laerSlutt() {
    fremdrift(1);
    topp("Ferdig", P.tittel, "");
    var s = lag("div", "seksjon oktslutt");
    var h = lag("p", "sporsmaal", lko.length ? "Bra. " + lko.length + " biter." : "Ingen biter forfalt.");
    var t = lag("div", "tall");
    [["satt", "Satt"], ["delvis", "Nesten"], ["bomma", "Bomma"]].forEach(function (x) {
      var d = lag("div"); d.append(lag("b", null, String(lteller[x[0]])), lag("span", null, x[1])); t.append(d);
    });
    var hj = lag("p", "hjelp", "Bitene som satt, får færre stikkord neste gang. Det du bommet på, kommer tilbake om ti minutter.");
    hj.style.marginTop = "22px";
    s.append(h, t, hj);
    el.innhold.append(s);
    var a = knapp("Lær flere", "pille--stor pille--lys"); a.onclick = function () { laer(); };
    var b = knapp("TIL PRESENTASJONEN", "pille--stille"); b.onclick = meny;
    el.sokkel.append(a, b);
  }

  /* ------------------------------------------------ OVERGANGER */

  function siste(t) { var s = t.match(/[^.!?]+[.!?]+/g) || [t]; return s[s.length - 1].trim(); }
  function forste(t) { var s = t.match(/[^.!?]+[.!?]+/g) || [t]; return s[0].trim(); }

  function overganger() {
    var par = [];
    for (var i = 0; i < BITER.length - 1; i++) par.push([BITER[i], BITER[i + 1]]);
    par = window.gongbu.bland(par);
    var pos = 0, riktig = 0;
    function vis() {
      tom();
      if (pos >= par.length) {
        topp("Overganger", P.tittel, "");
        fremdrift(1);
        var s = lag("div", "seksjon oktslutt");
        s.append(lag("p", "sporsmaal", riktig + " av " + par.length + " overganger satt."));
        el.innhold.append(s);
        var a = knapp("Én runde til", "pille--stor pille--lys"); a.onclick = overganger;
        var b = knapp("TIL PRESENTASJONEN", "pille--stille"); b.onclick = meny;
        el.sokkel.append(a, b);
        return;
      }
      var fra = par[pos][0], til = par[pos][1];
      fremdrift(pos / par.length);
      topp("Overgang", "Side " + fra.side + (til.side !== fra.side ? " → " + til.side : ""), pad(pos + 1) + " / " + pad(par.length));
      var s = lag("div", "seksjon");
      var k = lag("div", "kort kort--tett");
      k.append(lag("p", "etikett", "Du har nettopp sagt"));
      var p = lag("p", "sporsmaal", "… " + siste(fra.tekst)); p.style.marginTop = "8px";
      k.append(p);
      var sp = lag("p", "hjelp", "Hva kommer nå? Si første setning høyt."); sp.style.marginTop = "14px";
      k.append(sp);
      s.append(k);
      el.innhold.append(s);
      var v = knapp("Vis", "pille--stor pille--lys");
      v.onclick = function () {
        el.sokkel.innerHTML = "";
        var f = lag("div", "seksjon");
        var fk = lag("div", "kort fasit");
        fk.append(lag("p", "etikett", "Bit " + til.nr + " · " + til.tittel));
        var t = lag("p", "pres-tekst", forste(til.tekst)); t.style.marginTop = "8px";
        fk.append(t);
        f.append(fk);
        var rad = lag("div", "vurdering seksjon");
        [["SATT", 1], ["BOMMA", 0]].forEach(function (x) {
          var b = knapp(x[0]);
          b.onclick = function () { riktig += x[1]; pos++; vis(); };
          rad.append(b);
        });
        el.innhold.append(f, rad);
        f.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      el.sokkel.append(v);
    }
    vis();
  }

  /* ------------------------------------------------ LES */

  function les(stikk) {
    tom();
    fremdrift(0);
    topp("Les", stikk ? "Stikkord" : "Hele manuset", mmss(P.maalSek));
    var side = 0;
    BITER.forEach(function (b) {
      if (b.side !== side) {
        side = b.side;
        var h = lag("div", "seksjon");
        h.append(lag("p", "etikett", "Side " + side + " · ca. " + mmss(sekFor(BITER.filter(function (x) { return x.side === side; })))));
        el.innhold.append(h);
      }
      var s = lag("div", "seksjon seksjon--tett");
      var k = lag("div", "kort kort--tynn");
      k.append(lag("p", "etikett", pad(b.nr) + " · " + b.tittel + (b.ordrett ? " · ord for ord" : "")));
      if (stikk) {
        var r = lag("div", "emner pres-stikk");
        b.stikkord.forEach(function (x) { r.append(lag("span", "emne", x)); });
        k.append(r);
      } else {
        var p = lag("p", "pres-tekst", b.tekst); p.style.marginTop = "8px"; k.append(p);
      }
      s.append(k);
      el.innhold.append(s);
    });
    var a = knapp(stikk ? "Vis hele teksten" : "Bare stikkord", "pille--stor pille--lys");
    a.onclick = function () { les(!stikk); };
    var b = knapp("TIL PRESENTASJONEN", "pille--stille"); b.onclick = meny;
    el.sokkel.append(a, b);
  }

  /* ------------------------------------------------ FREMFØR */

  var klokkeTid = null;
  function stoppKlokke() { clearInterval(klokkeTid); klokkeTid = null; }

  function fremforValg() {
    tom();
    fremdrift(0);
    topp("Fremfør", P.tittel, "");
    var s = lag("div", "seksjon");
    s.append(lag("p", "sporsmaal", "Hvor mye vil du fremføre?"));
    var liste = lag("div", "stabel valgliste"); liste.style.marginTop = "16px";
    var tilf = BITER[Math.floor(Math.random() * BITER.length)];
    [
      ["Hele", BITER, "Alle tre sidene"],
      ["Side 1", BITER.filter(function (b) { return b.side === 1; }), "Tynset og Nyby"],
      ["Side 2", BITER.filter(function (b) { return b.side === 2; }), "Kommunen burde måle"],
      ["Side 3", BITER.filter(function (b) { return b.side === 3; }), "Hvem eier tallene?"],
      ["Fra bit " + tilf.nr, BITER.filter(function (b) { return b.nr >= tilf.nr; }), "Tilfeldig startpunkt: «" + tilf.tittel + "»"]
    ].forEach(function (v) {
      var a = lag("button", "kort stokkflis valgflis");
      a.type = "button";
      var maal = v[0] === "Hele" ? P.maalSek : sekFor(v[1]);
      a.append(lag("span", "stokkflis-navn", v[0]), lag("span", "stokkflis-under", v[2]), lag("span", "stokkflis-tall", "Mål " + mmss(maal)));
      a.onclick = function () { fremfor(v[0], v[1], maal); };
      liste.append(a);
    });
    s.append(liste);
    var hj = lag("p", "hjelp");
    hj.style.marginTop = "16px";
    hj.textContent = "Trykk i tekstfeltet og så på mikrofonen på tastaturet. Taleskriveren skriver mens du snakker, og Claude får bare teksten.";
    s.append(hj);
    el.innhold.append(s);
    var b = knapp("TIL PRESENTASJONEN", "pille--stille"); b.onclick = meny;
    el.sokkel.append(b);
  }

  function fremfor(navn, biter, maal) {
    tom();
    fremdrift(0);
    topp("Fremfør · " + navn, "Mål " + mmss(maal), "0:00");
    var start = null, brukt = 0;

    var s = lag("div", "seksjon");
    var klokke = lag("p", "pres-klokke", "0:00");
    var under = lag("p", "hjelp", "Klokka starter når du trykker Start.");
    s.append(klokke, under);

    /* Hjelpen du har lov til: ingenting, titlene, eller stikkordene. */
    var hjelp = lag("div", "valgrad pres-hjelpvalg");
    var hjelpBoks = lag("div", "pres-hjelp");
    function tegnHjelp(t) {
      hjelpBoks.innerHTML = "";
      if (t === "ingen") return;
      biter.forEach(function (b) {
        var r = lag("p", "hjelp pres-hjelplinje");
        r.textContent = pad(b.nr) + " " + b.tittel + (t === "stikk" ? " — " + b.stikkord.join(" · ") : "");
        hjelpBoks.append(r);
      });
    }
    [["Ingen hjelp", "ingen"], ["Titler", "titler"], ["Stikkord", "stikk"]].forEach(function (x, i) {
      var b = lag("button", "sortvalg", x[0]);
      b.type = "button";
      b.setAttribute("aria-pressed", String(i === 1));
      b.onclick = function () {
        hjelp.querySelectorAll(".sortvalg").forEach(function (y) { y.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        tegnHjelp(x[1]);
      };
      hjelp.append(b);
    });
    tegnHjelp("titler");
    s.append(hjelp, hjelpBoks);

    var felt = lag("textarea", "felt pres-opptak");
    felt.rows = 8;
    felt.placeholder = "Det du sier, havner her. Trykk her og så på mikrofonen på tastaturet.";
    felt.setAttribute("aria-label", "Det du sa");
    felt.style.marginTop = "14px";
    s.append(felt);
    var rad = lag("div", "tale-rad"); s.append(rad);
    if (window.gongbuTale) window.gongbuTale.kobl(felt, rad);
    el.innhold.append(s);

    function tikk() {
      var sek = brukt + (start ? (Date.now() - start) / 1000 : 0);
      klokke.textContent = mmss(sek);
      el.indeks.textContent = mmss(sek);
      var diff = sek - maal;
      klokke.classList.toggle("pres-klokke--over", diff > 15);
      under.textContent = start
        ? (diff < -15 ? mmss(maal - sek) + " igjen" : diff <= 15 ? "Akkurat i mål" : mmss(diff) + " over")
        : (sek ? "På pause" : "Klokka starter når du trykker Start.");
      fremdrift(Math.min(1, sek / maal));
      return sek;
    }

    var startKnapp = knapp("Start", "pille--stor pille--lys");
    var ferdig = knapp("FERDIG · VURDER", "pille--stille");
    /* Klokka starter også av seg selv når teksten begynner å komme. */
    felt.addEventListener("input", function () { if (!start && !brukt) startKnapp.click(); });
    startKnapp.onclick = function () {
      if (start) { brukt += (Date.now() - start) / 1000; start = null; startKnapp.querySelector("span").textContent = "Fortsett"; stoppKlokke(); tikk(); return; }
      start = Date.now();
      startKnapp.querySelector("span").textContent = "Pause";
      stoppKlokke();
      klokkeTid = setInterval(tikk, 250);
    };
    ferdig.onclick = function () {
      var sek = tikk();
      if (start) { brukt += (Date.now() - start) / 1000; start = null; }
      stoppKlokke();
      if (window.gongbuTale) window.gongbuTale.stopp();
      resultat(navn, biter, maal, Math.round(brukt || sek), felt.value.trim());
    };
    el.sokkel.append(startKnapp, ferdig);
  }

  /* ------------------------------------------------ vurderingen */

  function prompt(biter, maal, sek, tekst) {
    var manus = biter.map(function (b) {
      return "BIT " + b.nr + " (" + b.tittel + (b.ordrett ? ", skal sitte ord for ord" : "") + "): " + b.tekst;
    }).join("\n");
    return [
      "Du hjelper Ida å øve på sin del av en gruppepresentasjon i INEC1821 Organisasjon og ledelse (UiO), om Nyby og Tynset kommune.",
      "Hun fremførte uten manus. Det hun sa, er gjort om til tekst av en taleskriver, så ignorer stavefeil, manglende tegnsetting, «eh» og ord taleskriveren har hørt feil, så lenge meningen er tydelig.",
      "Sammenlign med manuset. Egne ord er greit, men poengene, tallene og begrepene skal være med, og i riktig rekkefølge. Biter merket «ord for ord» skal sitte nesten ordrett.",
      "Tid brukt: " + mmss(sek) + ". Mål: " + mmss(maal) + ".",
      "",
      "MANUSET:",
      manus,
      "",
      "DET HUN SA:",
      tekst,
      "",
      "Svar BARE med JSON, uten markdown, i dette formatet:",
      '{"biter":[{"nr":1,"status":"med|delvis|mangler","kommentar":"maks 12 ord"}],' +
      '"feil":["feil tall eller fakta, maks 15 ord hver, tom liste om ingen"],' +
      '"rekkefolge":"én setning",' +
      '"tid":"én setning",' +
      '"ovPaa":["tre konkrete ting å øve på, maks 12 ord hver"],' +
      '"helhet":"to korte setninger, ærlig og oppmuntrende"}',
      "Ta med alle bitene i lista: " + biter.map(function (b) { return b.nr; }).join(", ") + "."
    ].join("\n");
  }

  function tolk(t) {
    var a = t.indexOf("{"), b = t.lastIndexOf("}");
    if (a < 0 || b < a) return null;
    try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; }
  }

  async function resultat(navn, biter, maal, sek, tekst) {
    tom();
    fremdrift(1);
    topp("Vurdering · " + navn, "Mål " + mmss(maal), mmss(sek));
    var s = lag("div", "seksjon");
    var t = lag("div", "tallpar pres-tall");
    [[mmss(sek), "Din tid"], [mmss(maal), "Mål"], [ord(tekst || ""), "Ord"]].forEach(function (x) {
      var d = lag("div"); d.append(lag("b", null, String(x[0])), lag("span", null, x[1])); t.append(d);
    });
    s.append(t);
    el.innhold.append(s);

    var vent = lag("div", "seksjon");
    var vk = lag("div", "kort ai-kort");
    var hode = lag("p", "etikett", "Claude vurderer");
    var status = lag("p", "hjelp", "Claude sammenligner med manuset …");
    status.style.marginTop = "8px";
    vk.append(hode, status);
    vent.append(vk);
    el.innhold.append(vent);

    var tilbake = knapp("TIL PRESENTASJONEN", "pille--stille"); tilbake.onclick = meny;
    var igjen = knapp("Fremfør igjen", "pille--stor pille--lys"); igjen.onclick = function () { fremfor(navn, biter, maal); };

    if (!tekst) {
      status.textContent = "Ingen tekst ble tatt opp. Gå gjennom bitene selv, og trykk på dem du glemte.";
      selvsjekk(biter);
      el.sokkel.append(igjen, tilbake);
      return;
    }

    var sample = null;
    if (window.claude && typeof window.claude.use === "function") {
      try { sample = await window.claude.use("sample"); } catch (e) { sample = null; }
    }
    if (!sample) {
      status.textContent = "Claude er ikke tilgjengelig her. Åpne gong-bu i Claude-appen for å få vurdering. Under kan du sjekke selv.";
      selvsjekk(biter);
      el.sokkel.append(igjen, tilbake);
      return;
    }

    try {
      var r = await sample(prompt(biter, maal, sek, tekst), { cache: false, modelTier: "default" });
      var v = tolk(r.text || "");
      if (!v) throw { code: "format" };
      tegnVurdering(vk, hode, status, v, biter);
    } catch (e) {
      status.textContent =
        e && e.code === "not_granted" ? "Du sa nei til at gong-bu spør Claude. Sjekk selv under." :
        e && e.code === "rate_limited" ? "Claude trenger en pause. Prøv igjen om litt, eller sjekk selv under." :
        "Fikk ikke en vurdering fra Claude. Sjekk selv under.";
      selvsjekk(biter);
    }
    el.sokkel.append(igjen, tilbake);
  }

  function tegnVurdering(vk, hode, status, v, biter) {
    status.remove();
    var med = 0, svake = [];
    (v.biter || []).forEach(function (x) { if (x.status === "med") med++; else svake.push(x.nr); });
    hode.textContent = "Claude: " + med + " av " + biter.length + " biter kom med";
    if (v.helhet) { var h = lag("p", "brod ai-svar", v.helhet); h.style.marginTop = "8px"; vk.append(h); }

    function blokk(tittel, linjer) {
      if (!linjer || !linjer.length) return;
      var e = lag("p", "etikett", tittel); e.style.marginTop = "14px";
      vk.append(e);
      linjer.forEach(function (l) { var p = lag("p", "brod ai-svar", "· " + l); p.style.marginTop = "4px"; vk.append(p); });
    }
    blokk("Øv på dette", v.ovPaa);
    blokk("Feil tall eller fakta", v.feil);
    blokk("Rekkefølge", v.rekkefolge ? [v.rekkefolge] : null);
    blokk("Tid", v.tid ? [v.tid] : null);

    var s = lag("div", "seksjon");
    var k = lag("div", "kort kort--tynn");
    k.append(lag("p", "etikett", "Bit for bit"));
    var finn = {};
    (v.biter || []).forEach(function (x) { finn[x.nr] = x; });
    biter.forEach(function (b) {
      var x = finn[b.nr] || { status: "mangler", kommentar: "" };
      var r = lag("div", "pres-bitrad pres-bitrad--" + (x.status === "med" ? "med" : x.status === "delvis" ? "delvis" : "mangler"));
      r.append(lag("span", "pres-bitmerke", x.status === "med" ? "✓" : x.status === "delvis" ? "½" : "✕"));
      var tx = lag("span", null, pad(b.nr) + " " + b.tittel + (x.kommentar ? " — " + x.kommentar : ""));
      r.append(tx);
      k.append(r);
    });
    s.append(k);
    el.innhold.append(s);

    if (svake.length) {
      var ov = knapp("Øv på de " + svake.length + " svake bitene", "pille--stor pille--lys");
      ov.onclick = async function () {
        ov.disabled = true;
        for (var i = 0; i < svake.length; i++) {
          var b = BITER.filter(function (y) { return y.nr === svake[i]; })[0];
          if (!b) continue;
          var st = finn[b.nr].status === "delvis" ? "delvis" : "bomma";
          if (st === "bomma") settTrinn(b, trinnFor(b) - 1);
          await window.gongbu.svar(id(b), st);
        }
        lko = BITER.filter(function (y) { return svake.indexOf(y.nr) >= 0; });
        lpos = 0; lteller = { satt: 0, delvis: 0, bomma: 0 };
        visBit();
      };
      el.sokkel.prepend(ov);
    }
  }

  /* Uten Claude: trykk på bitene du glemte, så kommer de i Lær. */
  function selvsjekk(biter) {
    var s = lag("div", "seksjon");
    var k = lag("div", "kort kort--tynn");
    k.append(lag("p", "etikett", "Trykk på bitene du glemte"));
    var valgt = {};
    biter.forEach(function (b) {
      var r = lag("button", "pres-bitrad pres-bitknapp");
      r.type = "button";
      r.setAttribute("aria-pressed", "false");
      r.append(lag("span", "pres-bitmerke", "·"), lag("span", null, pad(b.nr) + " " + b.tittel));
      r.onclick = function () {
        valgt[b.nr] = !valgt[b.nr];
        r.setAttribute("aria-pressed", String(!!valgt[b.nr]));
        r.firstChild.textContent = valgt[b.nr] ? "✕" : "·";
      };
      k.append(r);
    });
    var lagre = knapp("Øv på dem jeg glemte", "pille--stor pille--lys");
    lagre.style.marginTop = "14px";
    lagre.onclick = async function () {
      var glemt = biter.filter(function (b) { return valgt[b.nr]; });
      if (!glemt.length) { meny(); return; }
      for (var i = 0; i < glemt.length; i++) { settTrinn(glemt[i], trinnFor(glemt[i]) - 1); await window.gongbu.svar(id(glemt[i]), "bomma"); }
      lko = glemt; lpos = 0; lteller = { satt: 0, delvis: 0, bomma: 0 };
      visBit();
    };
    k.append(lagre);
    s.append(k);
    el.innhold.append(s);
  }

  /* ------------------------------------------------ opp */

  async function opp() {
    el.innhold = $("[data-innhold]");
    if (!el.innhold) return;
    el.sokkel = $("[data-sokkel]");
    el.indeks = $("[data-indeks]");
    el.fremdrift = $("[data-fremdrift]");
    el.nivaa = $("[data-nivaa]");
    el.merke = $("[data-merke]");
    var tilbake = document.querySelector(".topp .rund");
    if (tilbake) tilbake.setAttribute("href", "hjem.html?fag=" + fag);
    await window.gongbu.klar();
    meny();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", opp);
  else opp();
})();
