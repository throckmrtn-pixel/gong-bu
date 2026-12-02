/* ============================================================
   gong-bu · flyt · hjem for fag med kortstokk

   Hjem-skjermen er tegnet med plassholdere for IN1020. For fag som
   øver i kortstokken (i dag INEC1821) bytter dette skriptet dem ut
   med ekte tall fra kortene og framdriften din:

     toppbaren      kilden er kortstokken, ikke vaulten
     sesjon         kort du har møtt / kort i alt
     trappa         nivået du er på, med Bruke som fjerde trinn
     dagens plan    hvert nivå: møtt / antall, huket av når ferdig
     flisene        Nivå 1–3 og Case går til kortstokken
     beredskap      andel som sitter, og hvor mange som er forfalt
     kua            hva som er lurt å gjøre nå
     vaulten        blir kortstokken: kort, sitter, ukontrollert
     begrepskartet  delkapitlene

   Andre fag røres ikke.

   Bruk (etter flyt-fag.js og flyt-data.js):
     <script src="kort/inec1821-kap3.js"></script>
     <script src="flyt-hjem-stokk.js"></script>
   ============================================================ */

(function () {
  "use strict";

  var STOKK = { inec1821: { kapittel: "Kapittel 3", tittel: "Organisasjonsstruktur" } };
  var NIVAA = [
    { n: 1, navn: "Nivå 1 · gjenkjenning", trapp: "Kjenne igjen" },
    { n: 2, navn: "Nivå 2 · forklaring",   trapp: "Forklare" },
    { n: 3, navn: "Nivå 3 · skille",       trapp: "Skille" },
    { n: 4, navn: "Case · bruke teorien",  trapp: "Bruke" }
  ];
  var DELER = {
    "3.1": "Hvorfor struktur", "3.2": "Hva er struktur", "3.3": "Arbeidsdeling",
    "3.4": "Linje og stab", "3.5": "Koordinering"
  };

  function $(s) { return document.querySelector(s); }
  function tekst(sel, t) { var e = $(sel); if (e) e.textContent = t; return e; }
  /* flyt-ui.js teller opp alt med data-tall. Et tall vi setter selv
     byttes ut med et nytt element, så opptellingen ikke skriver over. */
  function tall(e, verdi) {
    if (!e) return;
    var ny = document.createElement(e.tagName);
    ny.className = e.className;
    ny.textContent = verdi;
    e.replaceWith(ny);
  }
  function pad(n) { return String(n).padStart(2, "0"); }

  /* ------------------------------------------------ lenkene */

  function lenker(fag) {
    var base = "kortstokk.html?fag=" + fag;
    var fliser = document.querySelectorAll(".fliser .flisknapp");
    for (var i = 0; i < fliser.length; i++) fliser[i].setAttribute("href", base + "&nivaa=" + (i + 1));
    if (fliser[3]) {
      fliser[3].innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/></svg>\n          Case';
    }
    var ov = document.querySelector('.tab a[href^="nivaa1.html"]');
    if (ov) ov.setAttribute("href", base);
  }

  /* ------------------------------------------------ de fire flisene
     Kortet der det sto «Kapittel 3 · Organisasjonsstruktur» byttes ut
     med fire fliser: Presentasjon, Spørsmål, Kapittel 3 og plass til
     neste gruppe. Hver flis viser møtt / i alt og hvor mange som er
     forfalt. Fliser uten lenke er ikke bygd ennå. */
  var IKON = {
    mik:  '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0"/><path d="M12 18v3"/>',
    kort: '<rect x="3" y="8" width="13" height="13" rx="2"/><path d="M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3"/>',
    bok:  '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5a2.5 2.5 0 0 0 0 5H19"/>',
    pluss:'<path d="M12 5v14M5 12h14"/>',
    maal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'
  };
  var FLISER = [
    { navn: "Presentasjon", ikon: "mik",  under: "Lær og fremfør 10–12", side: "presentasjon.html" },
    { navn: "Spørsmål",     ikon: "kort", under: "Svar · si høyt · begreper", stokk: "nyby", ogsaa: "nyby-begreper" },
    { navn: "Eksamen",      ikon: "bok",  under: "Individuell · 91 spørsmål", stokk: "eksamen" },
    { navn: "Begreper",     ikon: "kort", under: "Begrepslista · si det høyt", stokk: "begreper" },
    { navn: "Dybde",        ikon: "maal", under: "Modellene · mange vinkler", stokk: "dybde" }
  ];

  function telle(alle, fram, naa) {
    var t = { alle: alle.length, mott: 0, forfalt: 0 };
    alle.forEach(function (k) {
      var f = fram[k.id];
      if (f && f.sett) { t.mott++; if (naa >= f.neste) t.forfalt++; }
    });
    return t;
  }

  function fliser(fag, fram) {
    var plan = $(".plan");
    var gammel = plan && plan.closest(".seksjon");
    if (!gammel) return;
    var naa = Date.now();
    var alle = (window.GONGBU_KORTSTOKK || []).filter(function (k) { return k.fag === fag; });

    var s = document.createElement("div");
    s.className = "seksjon inne";
    var g = document.createElement("nav");
    g.className = "stokkfliser";
    g.setAttribute("aria-label", "Velg hva du vil øve på");

    FLISER.forEach(function (f) {
      var lenke = !!f.side || f.stokk !== undefined;
      var a = document.createElement(lenke ? "a" : "div");
      a.className = "kort stokkflis" + (f.tom ? " stokkflis--tom" : "") + (lenke ? "" : " stokkflis--av");
      if (lenke) a.href = f.side ? f.side + "?fag=" + fag : "kortstokk.html?fag=" + fag + (f.stokk ? "&stokk=" + f.stokk : "");

      var ik = document.createElement("span");
      ik.className = "stokkflis-ikon";
      ik.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IKON[f.ikon] + "</svg>";
      var n = document.createElement("span"); n.className = "stokkflis-navn"; n.textContent = f.navn;
      var u = document.createElement("span"); u.className = "stokkflis-under"; u.textContent = f.under;
      var tl = document.createElement("span"); tl.className = "stokkflis-tall";

      if (f.side) {
        /* Presentasjonen: bitene har egne id-er i framdriften. */
        var pres = window.GONGBU_PRESENTASJON;
        var biter = pres && pres.fag === fag ? pres.biter.map(function (b) { return { id: fag + "/pres/bit-" + b.nr }; }) : [];
        var tp = telle(biter, fram, naa);
        tl.textContent = tp.forfalt ? tp.forfalt + " biter forfalt" : tp.mott + " / " + tp.alle + " biter";
        if (tp.forfalt) tl.classList.add("stokkflis-tall--varm");
      } else if (lenke) {
        var kort = alle.filter(function (k) { var s = k.stokk || null; return s === f.stokk || (f.ogsaa && s === f.ogsaa); });
        var t = telle(kort, fram, naa);
        tl.textContent = t.forfalt ? t.forfalt + " forfalt" : t.mott + " / " + t.alle;
        if (t.forfalt) tl.classList.add("stokkflis-tall--varm");
      } else {
        tl.textContent = f.kommer;
      }
      a.append(ik, n, u, tl);
      g.append(a);
    });
    s.append(g);
    gammel.replaceWith(s);
  }

  /* ------------------------------------------------ tallene */

  async function fyll(fag, info) {
    var kort = (window.GONGBU_KORTSTOKK || []).filter(function (k) { return k.fag === fag && !k.stokk; });
    if (!kort.length || !window.gongbu) return;
    await window.gongbu.klar();
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();

    var t = { alle: kort.length, mott: 0, sitter: 0, forfalt: 0, nye: 0, ukontrollert: 0 };
    var perNivaa = {};
    NIVAA.forEach(function (v) { perNivaa[v.n] = { alle: 0, mott: 0 }; });
    kort.forEach(function (k) {
      var f = fram[k.id];
      var sett = f && f.sett;
      perNivaa[k.nivaa].alle++;
      if (sett) { t.mott++; perNivaa[k.nivaa].mott++; } else t.nye++;
      if (sett && f.trinn >= 3) t.sitter++;
      if (sett && naa >= f.neste) t.forfalt++;
      if (!k.sjekket) t.ukontrollert++;
    });

    /* Toppbaren: kilden er kortstokken. */
    tekst(".toppbar .vault .navn", "Kortstokk");
    tekst(".toppbar .vault .etikett", info.kapittel);

    /* Sesjon: hvor langt du har kommet gjennom kapittelet. */
    var idx = $(".indeks");
    if (idx) idx.innerHTML = "<b>" + pad(t.mott) + "</b> / " + pad(t.alle);
    var sesjon = idx && idx.previousElementSibling;
    if (sesjon) sesjon.textContent = info.kapittel;

    /* Trappa: nivået med første urørte kort, eller Bruke når alt er møtt. */
    var her = NIVAA.filter(function (v) { return perNivaa[v.n].mott < perNivaa[v.n].alle; })[0] || NIVAA[3];
    var trapp = $(".trapp");
    if (trapp) {
      trapp.innerHTML = "";
      NIVAA.forEach(function (v) {
        var li = document.createElement("li");
        li.textContent = v.trapp;
        if (v === her) li.className = "naa";
        trapp.append(li);
      });
    }

    /* Dagens plan: nivåene, huket av når alle kortene er møtt. */
    var plan = $(".plan");
    if (plan) {
      var ferdige = 0;
      plan.innerHTML = "";
      NIVAA.forEach(function (v) {
        var p = perNivaa[v.n];
        var ferdig = p.alle && p.mott === p.alle;
        if (ferdig) ferdige++;
        var li = document.createElement("li");
        var rute = document.createElement("span");
        rute.className = "rute" + (ferdig ? " rute--av" : "");
        rute.setAttribute("aria-hidden", "true");
        if (ferdig) rute.innerHTML = '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>';
        var a = document.createElement("a");
        a.href = "kortstokk.html?fag=" + fag + "&nivaa=" + v.n;
        a.textContent = v.navn;
        a.style.color = "inherit"; a.style.textDecoration = "none";
        if (ferdig) a.className = "gjort";
        var maal = document.createElement("span");
        maal.className = "maal";
        maal.textContent = p.mott + " / " + p.alle;
        li.append(rute, a, maal);
        plan.append(li);
      });
      var kort1 = plan.closest(".kort");
      if (kort1) {
        var navn = kort1.querySelector(".mikro .navn"); if (navn) navn.textContent = info.kapittel + " · " + info.tittel;
        var verdi = kort1.querySelector(".mikro .verdi"); if (verdi) verdi.textContent = ferdige + " / " + NIVAA.length;
        var andel = Math.round(t.mott / t.alle * 100);
        var stolpe = kort1.querySelector(".stolpe i"); if (stolpe) stolpe.style.width = andel + "%";
        var tallEl = kort1.querySelector(".stolperad .tall");
        if (tallEl) tallEl.innerHTML = andel + "&#8202;%";
      }
    }

    /* Kapittel 3-kortet blir fire fliser. */
    fliser(fag, fram);
    /* Beredskap: andelen som sitter (trinn 3 og oppover, som i oversikten). */
    var ring = $(".ringlite");
    if (ring) {
      var pst = Math.round(t.sitter / t.alle * 100);
      var bue = ring.querySelectorAll("circle")[1];
      if (bue) bue.setAttribute("stroke-dasharray", (188.5 * pst / 100).toFixed(1) + " 188.5");
      var b = ring.querySelector("b");
      if (b) b.innerHTML = pst + '<span style="font-size:8px; letter-spacing:.1em">%</span>';
    }
    tall($(".storverdi span"), t.forfalt);

    /* Kua sier hva som er lurt nå. */
    var kua = $(".kua-liten + .brod");
    if (kua) {
      kua.textContent = t.forfalt
        ? (t.forfalt === 1 ? "Ett kort" : t.forfalt + " kort") + " venter på deg. Én økt, så er du à jour."
        : t.nye
          ? t.nye + " nye kort igjen i " + info.kapittel.toLowerCase() + ". Ta en økt når du vil."
          : "Alt du har øvd på, sitter for nå. Kortene kommer tilbake når det er på tide.";
    }

    /* Vaulten blir kortstokken. */
    var avl = $(".avlesning");
    if (avl) {
      var vk = avl.closest(".kort");
      if (vk) {
        var vn = vk.querySelector(".mikro .navn"); if (vn) vn.textContent = "Kortstokken";
        var vv = vk.querySelector(".mikro .verdi"); if (vv) vv.textContent = info.kapittel;
      }
      avl.innerHTML = "";
      [[t.alle, "Kort"], [t.sitter, "Sitter"], [t.ukontrollert, "Ukontrollert"]].forEach(function (x) {
        var d = document.createElement("div");
        var bb = document.createElement("b"); bb.textContent = x[0];
        var sp = document.createElement("span"); sp.textContent = x[1];
        d.append(bb, sp); avl.append(d);
      });
    }
    tekst(".sistnotat .sti", "Notatene dine · " + info.tittel);
    var deler = Object.keys(DELER).filter(function (d) { return kort.some(function (k) { return k.seksjon === d; }); });
    tekst(".sistnotat .lenker", deler[0] + "–" + deler[deler.length - 1] + " · " + t.alle + " kort");

    /* Begrepskartet: delkapitlene. */
    var emner = $(".emner");
    if (emner) {
      emner.innerHTML = "";
      deler.slice(-4).forEach(function (d) {
        var s = document.createElement("span"); s.className = "emne"; s.textContent = DELER[d];
        emner.append(s);
      });
      var gk = emner.closest(".kort");
      var gv = gk && gk.querySelector(".mikro .verdi");
      if (gv) gv.textContent = deler.length + " deler";
      var gn = gk && gk.querySelector(".mikro .navn");
      if (gn) gn.textContent = "Kapittelkart";
    }
  }

  function start() {
    var skjerm = document.getElementById("skjerm");
    var fag = skjerm && skjerm.dataset.fag;
    var info = STOKK[fag];
    if (!info) return;
    lenker(fag);
    fyll(fag, info).catch(function () { /* plassholderne står, alt annet virker */ });
  }

  /* flyt-fag.js setter faget ved DOMContentLoaded. Lytteren her er
     registrert etter dens, og kjører derfor etter. */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
