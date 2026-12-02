/* ============================================================
   gong-bu · flyt · kortstokken

   Øvingsskjermen for teorifag. Kortene kommer fra kort/*.js
   (window.GONGBU_KORTSTOKK), framdriften fra flyt-data.js — samme
   trapp som resten av appen: 0 · 1 · 3 · 7 · 16 · 35 · 75 dager.

   En økt er inntil tolv kort. Forfalte kommer først. Er det plass
   til flere, fylles den med nye kort i bokas rekkefølge, delkapittel
   for delkapittel og nivå for nivå oppover i hvert: du kjenner igjen
   før du forklarer, og forklarer før du bruker.

   Hva som teller som «satt»:
     flervalg, finn feilen   riktig første gang
     koble par               ingen bom = satt, én–to = delvis
     sorter                  alt riktig = satt, minst halvparten = delvis
     skriv, case             du vurderer selv: satt · nesten · bomma
   «Delvis» holder kortet på trinnet det står på (se flyt-data.js).
   Bommer du, kommer kortet tilbake én gang til i samme økt.
   ============================================================ */

(function () {
  "use strict";

  var OKT = 12;
  var NIVAA = { 1: "Nivå 01", 2: "Nivå 02", 3: "Nivå 03", 4: "Eksamen" };
  var TITTEL = {
    begrep: "Gjenkjenning", praksis: "Kjenn igjen i praksis", par: "Hvem sa det",
    skriv: "Forklar", sorter: "Sorter", feil: "Finn feilen", case: "Bruk teorien",
    hurtig: "Hurtig", eksamen: "Eksamen"
  };

  var el = {};
  var ko = [];          /* køen i denne økta */
  var pos = 0;
  var gjentatt = {};    /* id → true når et bommet kort er lagt bakerst */
  var tellinger = { satt: 0, delvis: 0, bomma: 0 };
  var filter = {};

  function $(s) { return document.querySelector(s); }
  function lag(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    /* flyt-ui.js skjuler .seksjon til den er «inne», men kikker bare
       på det som fantes ved oppstart. Nye seksjoner merkes selv. */
    if (cls && /\bseksjon\b/.test(cls)) e.classList.add("inne");
    if (html != null) e.innerHTML = html;
    return e;
  }
  function knapp(tekst, cls) {
    var b = lag("button", "pille " + (cls || ""));
    b.type = "button";
    b.innerHTML = "<span>" + tekst + "</span>";
    return b;
  }
  function bland(a) { return window.gongbu.bland(a); }
  function rull(e) { e.scrollIntoView({ behavior: "smooth", block: "nearest" }); }

  /* ------------------------------------------------ økta */

  function stokken() {
    return (window.GONGBU_KORTSTOKK || []).filter(function (k) {
      if (k.fag !== filter.fag) return false;
      /* Egne stokker (f.eks. Nyby-presentasjonen) vises bare når de
         er bedt om med ?stokk=, og blandes aldri inn i kapitlene. */
      if ((k.stokk || null) !== filter.stokk) return false;
      if (filter.nivaa && k.nivaa !== filter.nivaa) return false;
      if (filter.seksjon && k.seksjon !== filter.seksjon) return false;
      return true;
    });
  }

  async function byggOkt(likevel) {
    var alle = stokken();
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();
    var orden = {};
    alle.forEach(function (k, i) { orden[k.id] = i; });

    var sett = alle.filter(function (k) { return fram[k.id] && fram[k.id].sett; });
    var forfalte = sett.filter(function (k) { return naa >= fram[k.id].neste; })
      .sort(function (a, b) { return fram[a.id].neste - fram[b.id].neste; });
    var nye = alle.filter(function (k) { return !fram[k.id] || !fram[k.id].sett; });
    /* Egne stokker (Nyby, begrepene) kommer i tilfeldig rekkefølge, så
       du ikke lærer deg rekka i stedet for svarene. Kapitlene går i
       bokas rekkefølge, nivå for nivå. */
    if (filter.stokk) nye = bland(nye);
    else nye = nye.sort(function (a, b) {
        return (a.kapittel - b.kapittel)
          || a.seksjon.localeCompare(b.seksjon, "nb", { numeric: true })
          || (a.nivaa - b.nivaa)
          || (orden[a.id] - orden[b.id]);
      });

    var ut = forfalte.slice(0, OKT);
    ut = ut.concat(nye.slice(0, OKT - ut.length));

    if (!ut.length && likevel) {
      ut = sett.slice().sort(function (a, b) { return fram[a.id].neste - fram[b.id].neste; }).slice(0, OKT);
    }
    return { ko: ut, alle: alle.length, sett: sett.length };
  }

  async function startOkt(likevel) {
    var o = await byggOkt(likevel);
    ko = o.ko; pos = 0; gjentatt = {};
    tellinger = { satt: 0, delvis: 0, bomma: 0 };
    if (!ko.length) return visTom(o);
    vis();
  }

  async function dom(k, d) {
    tellinger[d] += 1;
    await window.gongbu.svar(k.id, d);
    if (d === "bomma" && !gjentatt[k.id]) { gjentatt[k.id] = true; ko.push(k); }
    oppdaterTopp();
  }

  function neste() {
    pos += 1;
    if (pos >= ko.length) return visSlutt();
    vis();
  }

  /* ------------------------------------------------ felles biter */

  function nesteKnapp() {
    var n = knapp(pos + 1 >= ko.length ? "AVSLUTT ØKTA" : "NESTE KORT", "pille--sterk");
    n.onclick = neste;
    el.sokkel.innerHTML = "";
    el.sokkel.append(n);
    return n;
  }

  function kildeLinje(k) {
    var kl = lag("p", "kilde"); kl.textContent = k.kilde;
    if (!k.sjekket) {
      var u = lag("span", "merke-ukontrollert"); u.textContent = " · ukontrollert";
      kl.append(u);
    }
    return kl;
  }

  function sporsmaalKort(k, etikett) {
    var kort = lag("div", "kort kort--tett");
    kort.append(lag("p", "etikett", etikett));
    var s = lag("p", "sporsmaal"); s.textContent = k.sporsmaal; s.style.marginTop = "8px";
    kort.append(s);
    return kort;
  }

  function fasitKort(k, html) {
    var f = lag("div", "kort fasit");
    f.append(lag("p", "etikett", "Fasit"));
    var p = lag("p", "brod", html); p.style.marginTop = "8px";
    f.append(p);
    if (k.sitat) { var s = lag("p", "hjelp"); s.textContent = k.sitat; s.style.marginTop = "8px"; f.append(s); }
    f.append(kildeLinje(k));
    return f;
  }

  function etterKort(k) {
    var e = lag("div", "seksjon");
    var ek = lag("div", "kort kort--tynn");
    if (k.etter) ek.append(lag("p", "brod etterord", k.etter));
    ek.append(kildeLinje(k));
    e.append(ek);
    return e;
  }

  function vurdering(k) {
    var vt = lag("div", "seksjon");
    vt.append(lag("p", "etikett", "Hvor nær var du?"));
    var rad = lag("div", "vurdering"); rad.style.marginTop = "10px";
    [["SATT", "satt"], ["NESTEN", "delvis"], ["BOMMA", "bomma"]].forEach(function (v) {
      var b = knapp(v[0]);
      b.setAttribute("aria-pressed", "false");
      b.onclick = async function () {
        if (rad.dataset.svart) return;
        rad.dataset.svart = "1";
        b.setAttribute("aria-pressed", "true");
        rad.querySelectorAll(".pille").forEach(function (x) { x.disabled = true; });
        await dom(k, v[1]);
        nesteKnapp().focus();
      };
      rad.append(b);
    });
    vt.append(rad);
    return vt;
  }

  /* ------------------------------------------------ Claude
     «Vurder med Claude» på kort der du skriver selv. Se flyt-vurder.js.
     Uten svar i feltet sier knappen fra i stedet for å sende. */
  function kanVurdere() {
    return !!(window.gongbuVurder && window.gongbuVurder.finnes());
  }
  function claudeKnapp(felt, gjor) {
    var b = knapp("Vurder med Claude", "pille--stor pille--lys");
    var varsel = lag("p", "hjelp feilmelding");
    varsel.setAttribute("role", "alert");
    b.onclick = function () {
      if (!felt.value.trim()) {
        varsel.textContent = "Skriv et svar først, så kan Claude vurdere det.";
        if (!varsel.isConnected) felt.after(varsel);
        felt.focus();
        return;
      }
      gjor();
    };
    felt.addEventListener("input", function () { if (varsel.isConnected) varsel.remove(); });
    return b;
  }
  function medClaude(k, felt, rom) {
    if (window.gongbuTale) window.gongbuTale.stopp();
    return window.gongbuVurder.vis(k, felt.value.trim(), rom, { muntlig: filter.modus === "muntlig" });
  }

  /* Snakk inn svaret. Se flyt-tale.js. */
  function taleRad(felt, s) {
    if (!window.gongbuTale) return;
    var rad = lag("div", "tale-rad");
    s.append(rad);
    window.gongbuTale.kobl(felt, rad);
  }

  /* Svar høyt: en klokke som går mens du svarer. Et godt muntlig svar
     på et spørsmål fra sensor er 30–60 sekunder. */
  var klokkeTid = null;
  function klokke(s, lang) {
    clearInterval(klokkeTid);
    var p = lag("p", "etikett muntlig-klokke");
    var start = Date.now();
    /* Eksamensspørsmål: 1–2 minutter. Spørsmål fra sensor: 30–60 s. */
    var fra = lang ? 60 : 30, til = lang ? 120 : 60;
    var maal = lang ? "1–2 min" : "30–60 s";
    function tikk() {
      var sek = Math.floor((Date.now() - start) / 1000);
      p.textContent = "Tid " + Math.floor(sek / 60) + ":" + String(sek % 60).padStart(2, "0")
        + (sek < fra ? " · sikt på " + maal : sek <= til ? " · bra lengde" : " · stram inn");
    }
    tikk();
    klokkeTid = setInterval(function () { if (!p.isConnected) clearInterval(klokkeTid); else tikk(); }, 1000);
    s.append(p);
    return function () { clearInterval(klokkeTid); };
  }

  /* ------------------------------------------------ typene */

  function flervalg(k, rom) {
    var top = lag("div", "seksjon");
    top.append(sporsmaalKort(k, k.type === "begrep" ? "Hvilket begrep?" : "Hva er dette?"));
    var s = lag("div", "seksjon stabel");
    s.style.gap = "10px";
    var fasit = k.valg[0];
    var svart = false;
    bland(k.valg).forEach(function (t, vi) {
      var b = lag("button", "pille svar");
      b.type = "button";
      var nr = lag("span", "nr"); nr.textContent = String(vi + 1).padStart(2, "0");
      var tx = lag("span"); tx.textContent = t;
      b.append(nr, tx);
      if (t === fasit) b.dataset.fasit = "1";
      b.onclick = async function () {
        if (svart) return; svart = true;
        var riktig = t === fasit;
        s.querySelectorAll(".svar").forEach(function (x) { x.classList.add("laast"); x.disabled = true; });
        b.classList.add(riktig ? "rett" : "feil");
        s.querySelector("[data-fasit]").classList.add("rett");
        var e = etterKort(k); rom.append(e);
        await dom(k, riktig ? "satt" : "bomma");
        nesteKnapp(); rull(e);
      };
      s.append(b);
    });
    rom.append(top, s);
  }

  var TEGN = {
    begrep: flervalg,
    praksis: flervalg,

    par: function (k, rom) {
      var top = lag("div", "seksjon");
      top.append(sporsmaalKort(k, "Koble"));
      var s = lag("div", "seksjon");
      var g = lag("div", "par");
      var v = lag("div", "kol"), h = lag("div", "kol");
      var valgt = null, koblet = 0, bom = 0;

      k.venstre.forEach(function (navn, vi) {
        var b = lag("button", "pille svar"); b.type = "button";
        var sp = lag("span"); sp.textContent = navn; b.append(sp);
        b.setAttribute("aria-pressed", "false"); b.dataset.i = vi;
        b.onclick = function () {
          if (b.classList.contains("laast")) return;
          v.querySelectorAll(".svar").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true"); valgt = vi;
        };
        v.append(b);
      });
      bland(k.hoyre.map(function (t, i) { return { t: t, i: i }; })).forEach(function (o) {
        var b = lag("button", "pille svar"); b.type = "button";
        var sp = lag("span"); sp.textContent = o.t; b.append(sp);
        b.onclick = async function () {
          if (valgt == null || b.classList.contains("laast")) return;
          var vb = v.querySelector('[data-i="' + valgt + '"]');
          var ok = k.fasit[valgt] === o.i;
          if (ok) {
            vb.classList.add("rett", "laast"); b.classList.add("rett", "laast");
            vb.setAttribute("aria-pressed", "false"); valgt = null; koblet++;
            if (koblet === k.venstre.length) {
              var e = etterKort(k); rom.append(e);
              await dom(k, bom === 0 ? "satt" : bom <= 2 ? "delvis" : "bomma");
              nesteKnapp(); rull(e);
            }
          } else {
            bom++;
            vb.classList.add("feil"); b.classList.add("feil");
            setTimeout(function () { vb.classList.remove("feil"); b.classList.remove("feil"); }, 650);
          }
        };
        h.append(b);
      });
      g.append(v, h); s.append(g);
      rom.append(top, s);
    },

    skriv: function (k, rom) {
      var top = lag("div", "seksjon");
      var h2 = lag("h2", "sporsmaal"); h2.textContent = k.sporsmaal; top.append(h2);
      if (k.hjelp) { var hj = lag("p", "hjelp"); hj.textContent = k.hjelp; hj.style.marginTop = "8px"; top.append(hj); }
      var s = lag("div", "seksjon");
      var muntlig = filter.modus === "muntlig";
      var felt = lag("textarea", "felt");
      felt.rows = muntlig ? 6 : 5;
      felt.placeholder = muntlig ? "Svar høyt. Det du sier, havner her …" : "Skriv med dine egne ord …";
      felt.setAttribute("aria-label", "Ditt svar");
      var stoppKlokke = muntlig ? klokke(s, k.type === "eksamen") : null;
      s.append(felt);
      taleRad(felt, s);
      rom.append(top, s);

      function apne(claude) {
        if (stoppKlokke) stoppKlokke();
        if (window.gongbuTale) window.gongbuTale.stopp();
        el.sokkel.innerHTML = "";
        felt.readOnly = true;
        var forslag = claude ? medClaude(k, felt, rom) : null;
        var f = lag("div", "seksjon"); f.append(fasitKort(k, k.fasit));
        var vt = vurdering(k);
        rom.append(f, vt);
        if (forslag) forslag.then(function (d) { window.gongbuVurder.marker(vt, d); });
        (claude ? rom.querySelector(".ai-kort") : f).scrollIntoView({ behavior: "smooth", block: "start" });
      }
      var vis = knapp("Vis fasit", kanVurdere() ? "pille--stille" : "pille--stor pille--lys");
      var vet = knapp("JEG VET IKKE, VIS MEG DET", "pille--stille");
      vis.onclick = function () { apne(false); };
      vet.onclick = function () { apne(false); };
      if (kanVurdere()) el.sokkel.append(claudeKnapp(felt, function () { apne(true); }));
      el.sokkel.append(vis, vet);
    },

    sorter: function (k, rom) {
      var top = lag("div", "seksjon");
      top.append(sporsmaalKort(k, "Sorter"));
      var s = lag("div", "seksjon sorter");
      var svar = {};
      var utsagn = bland(k.utsagn);
      var sjekk = knapp("Sjekk", "pille--stor pille--lys");
      sjekk.disabled = true;

      utsagn.forEach(function (u, ui) {
        var rad = lag("div", "kort kort--tynn sortrad");
        var p = lag("p"); p.textContent = u[0]; rad.append(p);
        var vr = lag("div", "valgrad");
        k.kategorier.forEach(function (kat, ki) {
          var b = lag("button", "sortvalg"); b.type = "button"; b.textContent = kat;
          b.setAttribute("aria-pressed", "false");
          b.onclick = function () {
            if (rad.dataset.laast) return;
            vr.querySelectorAll(".sortvalg").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
            b.setAttribute("aria-pressed", "true"); svar[ui] = ki;
            if (Object.keys(svar).length === utsagn.length) sjekk.disabled = false;
          };
          vr.append(b);
        });
        rad.append(vr); s.append(rad);
      });
      rom.append(top, s);

      sjekk.onclick = async function () {
        var riktige = 0;
        s.querySelectorAll(".sortrad").forEach(function (rad, ui) {
          rad.dataset.laast = "1";
          var b = rad.querySelectorAll(".sortvalg");
          var fasit = utsagn[ui][1];
          if (svar[ui] === fasit) riktige++;
          else b[svar[ui]].classList.add("feil");
          b[fasit].classList.add("rett");
        });
        el.sokkel.innerHTML = "";
        var res = lag("div", "seksjon");
        var kort = lag("div", "kort kort--tynn");
        kort.append(lag("p", "brod etterord", "<b>" + riktige + " av " + utsagn.length + "</b> riktig."));
        if (k.etter) { var et = lag("p", "brod etterord", k.etter); kort.append(et); }
        kort.append(kildeLinje(k));
        res.append(kort); rom.append(res);
        var d = riktige === utsagn.length ? "satt" : riktige * 2 >= utsagn.length ? "delvis" : "bomma";
        await dom(k, d);
        nesteKnapp(); rull(res);
      };
      el.sokkel.append(sjekk);
    },

    feil: function (k, rom) {
      var top = lag("div", "seksjon");
      var kort = lag("div", "kort kort--tett");
      kort.append(lag("p", "etikett", "Én del er feil. Trykk på den."));
      var p = lag("p", "setning");
      var ferdig = false;
      k.biter.forEach(function (t, bi) {
        var b = lag("button", "bit"); b.type = "button"; b.textContent = t;
        b.onclick = async function () {
          if (ferdig) return; ferdig = true;
          var riktig = bi === k.rett;
          b.classList.add(riktig ? "rett" : "feil");
          if (!riktig) p.querySelectorAll(".bit")[k.rett].classList.add("rett");
          var f = lag("div", "seksjon"); f.append(fasitKort(k, k.fasit)); rom.append(f);
          await dom(k, riktig ? "satt" : "bomma");
          nesteKnapp(); rull(f);
        };
        p.append(b, document.createTextNode(" "));
      });
      kort.append(p); top.append(kort); rom.append(top);
    },

    /* Eksamen. I hurtigrunden ser du spørsmålet, sier svaret høyt og
       snur kortet. Ellers er det et skrivekort: skriv eller snakk inn
       svaret, og få det vurdert av Claude mot stikkordene. */
    eksamen: function (k, rom) {
      if (filter.modus !== "hurtig") return TEGN.skriv(k, rom);
      var top = lag("div", "seksjon");
      var kort = lag("div", "kort kort--tett");
      kort.append(lag("p", "etikett", "Si svaret høyt: definer → forklar → eksempel"));
      var h = lag("h2", "sporsmaal"); h.textContent = k.sporsmaal; h.style.marginTop = "10px";
      kort.append(h);
      top.append(kort);
      rom.append(top);
      function snu() {
        el.sokkel.innerHTML = "";
        var f = lag("div", "seksjon");
        var fk = lag("div", "kort fasit");
        var kj = lag("p", "sporsmaal hurtig-setning"); kj.textContent = k.kjerne;
        var ul = lag("ul", "eksamen-punkter");
        k.punkter.forEach(function (p) { var li = lag("li"); li.textContent = p; ul.append(li); });
        var e = lag("p", "etikett"); e.textContent = "Eksempel"; e.style.marginTop = "14px";
        var et = lag("p", "brod"); et.textContent = k.eksempel; et.style.marginTop = "6px";
        fk.append(kj, ul, e, et, kildeLinje(k));
        f.append(fk);
        rom.append(f, vurdering(k));
        f.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      var vis = knapp("Snu kortet", "pille--stor pille--lys");
      var vet = knapp("JEG VET IKKE", "pille--stille");
      vis.onclick = snu; vet.onclick = snu;
      el.sokkel.append(vis, vet);
    },

    /* Hurtiglæring: begrepet, si setningen høyt, snu kortet. */
    hurtig: function (k, rom) {
      var top = lag("div", "seksjon");
      var kort = lag("div", "kort kort--tett hurtig-kort");
      kort.append(lag("p", "etikett", k.etikett === "Tall" ? "Hva handler tallet om?" : "Si det i én setning"));
      var b = lag("p", "hurtig-begrep"); b.textContent = k.begrep;
      kort.append(b);
      top.append(kort);
      rom.append(top);
      function snu() {
        el.sokkel.innerHTML = "";
        var f = lag("div", "seksjon");
        var fk = lag("div", "kort fasit");
        var p = lag("p", "sporsmaal hurtig-setning"); p.textContent = k.setning;
        fk.append(p);
        if (k.manus) {
          var m = lag("p", "etikett"); m.textContent = "I manuset"; m.style.marginTop = "16px";
          var mt = lag("p", "brod"); mt.textContent = k.manus; mt.style.marginTop = "6px";
          fk.append(m, mt);
        }
        fk.append(kildeLinje(k));
        f.append(fk);
        rom.append(f, vurdering(k));
        f.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      var vis = knapp("Snu kortet", "pille--stor pille--lys");
      var vet = knapp("JEG VET IKKE", "pille--stille");
      vis.onclick = snu; vet.onclick = snu;
      el.sokkel.append(vis, vet);
    },

    case: function (k, rom) {
      var top = lag("div", "seksjon");
      var kort = lag("div", "kort kort--tett");
      kort.append(lag("p", "etikett", "Case"));
      var c = lag("p", "casetekst"); c.textContent = k.casetekst;
      var sp = lag("p", "sporsmaal"); sp.textContent = k.sporsmaal; sp.style.fontSize = "19px";
      kort.append(c, sp); top.append(kort);
      var s = lag("div", "seksjon");
      var felt = lag("textarea", "felt");
      felt.rows = 6; felt.placeholder = "Påstand → teori → eksempel fra casen …";
      felt.setAttribute("aria-label", "Ditt svar");
      s.append(felt);
      taleRad(felt, s);
      rom.append(top, s);

      function apne(claude) {
        el.sokkel.innerHTML = "";
        felt.readOnly = true;
        var forslag = claude ? medClaude(k, felt, rom) : null;
        var sj = lag("div", "seksjon");
        var sk = lag("div", "kort");
        sk.append(lag("p", "etikett", "Sjekkliste"));
        var ul = lag("ul", "sjekk");
        k.sjekk.forEach(function (t) {
          var li = lag("li"), l = lag("label"), cb = lag("input");
          cb.type = "checkbox";
          l.append(cb, document.createTextNode(t)); li.append(l); ul.append(li);
        });
        sk.append(ul); sj.append(sk);
        var f = lag("div", "seksjon"); f.append(fasitKort(k, k.fasit));
        var vt = vurdering(k);
        rom.append(sj, f, vt);
        if (forslag) forslag.then(function (d) { window.gongbuVurder.marker(vt, d); });
        (claude ? rom.querySelector(".ai-kort") : sj).scrollIntoView({ behavior: "smooth", block: "start" });
      }
      var vis = knapp(kanVurdere() ? "Sjekk selv" : "Vurder svaret", kanVurdere() ? "pille--stille" : "pille--stor pille--lys");
      vis.onclick = function () { apne(false); };
      if (kanVurdere()) el.sokkel.append(claudeKnapp(felt, function () { apne(true); }));
      el.sokkel.append(vis);
    }
  };

  /* ------------------------------------------------ visning */

  function oppdaterTopp() {
    el.indeks.textContent = String(Math.min(pos + 1, ko.length)).padStart(2, "0") + " / " + String(ko.length).padStart(2, "0");
    el.fremdrift.style.width = Math.round(pos / Math.max(ko.length, 1) * 100) + "%";
  }

  function vis() {
    var k = ko[pos];
    el.innhold.innerHTML = "";
    el.sokkel.innerHTML = "";
    oppdaterTopp();
    el.nivaa.innerHTML = (k.etikett || NIVAA[k.nivaa]) + ' · <span class="typeord"></span>';
    el.nivaa.querySelector(".typeord").textContent = k.tittel || TITTEL[k.type];
    /* Plass til ett ord her oppe. Ukontrollert står i full tekst ved
       kilden, der du faktisk sjekker kortet; her er det bare en prikk. */
    var merke = k.merke || k.seksjon;
    el.merke.innerHTML = (k.sjekket ? "" : '<span class="merke-ukontrollert" aria-hidden="true">● </span>') + merke;
    el.merke.setAttribute("aria-label", (/^\d/.test(merke) ? "Kapittel " : "") + merke + (k.sjekket ? "" : ", ukontrollert"));
    TEGN[k.type](k, el.innhold);
    el.innhold.scrollTop = 0;
  }

  function visSlutt() {
    el.fremdrift.style.width = "100%";
    el.nivaa.textContent = "Økta er ferdig";
    el.merke.textContent = "";
    el.innhold.innerHTML = "";
    var s = lag("div", "seksjon oktslutt");
    var h = lag("p", "sporsmaal"); h.textContent = "Bra jobba. Det var " + ko.length + " kort.";
    var t = lag("div", "tall");
    [["satt", "Satt"], ["delvis", "Nesten"], ["bomma", "Bomma"]].forEach(function (x) {
      var d = lag("div"); var b = lag("b"); b.textContent = tellinger[x[0]];
      var sp = lag("span"); sp.textContent = x[1]; d.append(b, sp); t.append(d);
    });
    var hj = lag("p", "hjelp");
    hj.textContent = "Det du bommet på, kommer tilbake om ti minutter. Det som satt, venter til det er på tide.";
    hj.style.marginTop = "22px";
    s.append(h, t, hj);
    el.innhold.append(s);
    el.sokkel.innerHTML = "";
    var ny = knapp("Ny økt", "pille--stor pille--lys");
    ny.onclick = function () { startOkt(false); };
    var hjem = lag("a", "pille pille--stille", "<span>TILBAKE TIL HJEM</span>");
    hjem.href = "hjem.html?fag=" + filter.fag;
    el.sokkel.append(ny, hjem);
  }

  function visTom(o) {
    el.nivaa.textContent = "Ingenting forfalt";
    el.merke.textContent = "";
    el.indeks.textContent = "— / —";
    el.innhold.innerHTML = "";
    var s = lag("div", "seksjon oktslutt");
    var h = lag("p", "sporsmaal");
    h.textContent = o.alle ? "Alt du har øvd på, sitter for nå." : "Ingen kort her ennå.";
    var hj = lag("p", "hjelp");
    hj.textContent = o.alle
      ? "Kortene kommer tilbake når det er på tide. En dag uten lesing koster ingenting."
      : "Det finnes ingen kort for dette valget.";
    hj.style.marginTop = "14px";
    s.append(h, hj);
    el.innhold.append(s);
    el.sokkel.innerHTML = "";
    if (o.alle) {
      var lik = knapp("Øv likevel", "pille--stor pille--lys");
      lik.onclick = function () { startOkt(true); };
      el.sokkel.append(lik);
    }
  }

  /* ------------------------------------------------ valget
     Spørsmål-flisa på hjem sender hit uten modus. Da velger du:
     skrive svar, svare høyt, eller hurtiglæring av begrepene. */
  async function visValg() {
    el.nivaa.textContent = "Spørsmål";
    el.merke.textContent = "Nyby";
    el.indeks.textContent = "";
    el.innhold.innerHTML = "";
    el.sokkel.innerHTML = "";
    await window.gongbu.klar();
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();
    function tall(stokk) {
      var a = (window.GONGBU_KORTSTOKK || []).filter(function (k) { return k.fag === filter.fag && k.stokk === stokk; });
      var forf = 0, mott = 0;
      a.forEach(function (k) { var f = fram[k.id]; if (f && f.sett) { mott++; if (naa >= f.neste) forf++; } });
      return forf ? forf + " forfalt" : mott + " / " + a.length;
    }
    var VALG = [
      { navn: "Spørsmål", under: "Les, skriv svaret, få vurdering", tall: tall("nyby"), href: "&stokk=nyby&modus=skriv" },
      { navn: "Svar høyt", under: "Snakk inn svaret, som foran sensor", tall: tall("nyby"), href: "&stokk=nyby&modus=muntlig" },
      { navn: "Hurtiglæring", under: "Begreper og tall i én setning", tall: tall("nyby-begreper"), href: "&stokk=nyby-begreper" }
    ];
    var s = lag("div", "seksjon");
    var h = lag("p", "sporsmaal"); h.textContent = "Hvordan vil du øve?";
    var st = lag("div", "stabel valgliste"); st.style.marginTop = "16px";
    VALG.forEach(function (v) {
      var a = lag("a", "kort stokkflis valgflis");
      a.href = "kortstokk.html?fag=" + filter.fag + v.href;
      var n = lag("span", "stokkflis-navn"); n.textContent = v.navn;
      var u = lag("span", "stokkflis-under"); u.textContent = v.under;
      var t = lag("span", "stokkflis-tall"); t.textContent = v.tall;
      a.append(n, u, t);
      st.append(a);
    });
    var hj = lag("p", "hjelp"); hj.style.marginTop = "16px";
    hj.textContent = "Spørsmålene kommer i tilfeldig rekkefølge. Forfalte kommer først.";
    s.append(h, st, hj);
    el.innhold.append(s);
  }

  /* ------------------------------------------------ eksamensvalget
     Eksamen-flisa på hjem sender hit. Tre måter å øve på, og under
     dem temaene, ett om gangen. */
  async function visEksamenValg() {
    el.nivaa.textContent = "Eksamen";
    el.merke.textContent = "Individuell";
    el.indeks.textContent = "";
    el.innhold.innerHTML = "";
    el.sokkel.innerHTML = "";
    await window.gongbu.klar();
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();
    var alle = (window.GONGBU_KORTSTOKK || []).filter(function (k) { return k.fag === filter.fag && k.stokk === "eksamen"; });
    function tall(a) {
      var forf = 0, mott = 0, sitter = 0;
      a.forEach(function (k) { var f = fram[k.id]; if (f && f.sett) { mott++; if (naa >= f.neste) forf++; if (f.trinn >= 3) sitter++; } });
      return { forf: forf, mott: mott, sitter: sitter, alle: a.length,
        tekst: forf ? forf + " forfalt" : mott + " / " + a.length };
    }
    var t = tall(alle);
    var base = "kortstokk.html?fag=" + filter.fag + "&stokk=eksamen";

    var s = lag("div", "seksjon");
    var h = lag("p", "sporsmaal"); h.textContent = "Hvordan vil du øve?";
    var mal = lag("p", "hjelp");
    mal.textContent = "Svar alltid i samme rekkefølge: definer → forklar to–tre punkter → gi et eksempel → drøft hvis du har tid.";
    mal.style.marginTop = "8px";
    var st = lag("div", "stabel valgliste"); st.style.marginTop = "16px";
    [
      { navn: "Hurtigrunde", under: "Se spørsmålet, si svaret, snu kortet", href: "&modus=hurtig" },
      { navn: "Svar høyt", under: "Snakk 1–2 minutter, Claude vurderer", href: "&modus=muntlig" },
      { navn: "Skriv svar", under: "Skriv kort, Claude vurderer", href: "&modus=skriv" }
    ].forEach(function (v) {
      var a = lag("a", "kort stokkflis valgflis");
      a.href = base + v.href;
      a.append(lag("span", "stokkflis-navn", v.navn), lag("span", "stokkflis-under", v.under), lag("span", "stokkflis-tall", t.tekst));
      st.append(a);
    });
    s.append(h, mal, st);

    var tt = lag("p", "etikett"); tt.textContent = "Ett tema om gangen · hurtigrunde"; tt.style.marginTop = "26px";
    var tl = lag("div", "eksamen-temaer");
    var TEMA = window.GONGBU_EKSAMEN_TEMA || {};
    Object.keys(TEMA).forEach(function (nr) {
      var a1 = alle.filter(function (k) { return k.seksjon === nr; });
      if (!a1.length) return;
      var x = tall(a1);
      var a = lag("a", "eksamen-tema");
      a.href = base + "&modus=hurtig&seksjon=" + nr;
      var n = lag("span", "eksamen-tema-navn"); n.textContent = TEMA[nr];
      var m = lag("span", "eksamen-tema-tall"); m.textContent = x.forf ? x.forf + " forfalt" : x.mott + "/" + x.alle;
      if (x.forf) m.classList.add("stokkflis-tall--varm");
      a.append(n, m);
      tl.append(a);
    });
    s.append(tt, tl);
    var hj = lag("p", "hjelp"); hj.style.marginTop = "16px";
    hj.textContent = "Spørsmålene kommer i tilfeldig rekkefølge, og forfalte kommer først. Svarene i økonomi, metode, innovasjon og KI er ikke fra J&T. Sjekk dem mot forelesningene.";
    s.append(hj);
    el.innhold.append(s);
  }

  /* ------------------------------------------------ begreper og dybde
     Begreper- og Dybde-flisene på hjem sender hit. Samme oppsett som
     eksamensvalget: én knapp for blandet økt, og under den ett tema
     eller én modell om gangen. modus=okt hopper over dette valget. */
  async function visKlyngeValg(cfg) {
    el.nivaa.textContent = cfg.nivaa;
    el.merke.textContent = cfg.merke;
    el.indeks.textContent = "";
    el.innhold.innerHTML = "";
    el.sokkel.innerHTML = "";
    await window.gongbu.klar();
    var fram = await window.gongbu.allFramdrift();
    var naa = Date.now();
    var alle = (window.GONGBU_KORTSTOKK || []).filter(function (k) { return k.fag === filter.fag && k.stokk === filter.stokk; });
    function tall(a) {
      var forf = 0, mott = 0;
      a.forEach(function (k) { var f = fram[k.id]; if (f && f.sett) { mott++; if (naa >= f.neste) forf++; } });
      return { forf: forf, tekst: forf ? forf + " forfalt" : mott + " / " + a.length };
    }
    var t = tall(alle);
    var base = "kortstokk.html?fag=" + filter.fag + "&stokk=" + filter.stokk + "&modus=okt";

    var s = lag("div", "seksjon");
    var h = lag("p", "sporsmaal"); h.textContent = "Hvordan vil du øve?";
    var mal = lag("p", "hjelp"); mal.textContent = cfg.hjelp; mal.style.marginTop = "8px";
    var st = lag("div", "stabel valgliste"); st.style.marginTop = "16px";
    cfg.valg.forEach(function (v) {
      var a = lag("a", "kort stokkflis valgflis");
      a.href = base + (v.href || "");
      var x = v.nivaa ? tall(alle.filter(function (k) { return k.nivaa === v.nivaa; })) : t;
      a.append(lag("span", "stokkflis-navn", v.navn), lag("span", "stokkflis-under", v.under), lag("span", "stokkflis-tall", x.tekst));
      st.append(a);
    });
    s.append(h, mal, st);

    var tt = lag("p", "etikett"); tt.textContent = cfg.tematittel; tt.style.marginTop = "26px";
    var tl = lag("div", "eksamen-temaer");
    var TEMA = cfg.tema || {};
    Object.keys(TEMA).forEach(function (nr) {
      var a1 = alle.filter(function (k) { return k.seksjon === nr; });
      if (!a1.length) return;
      var x = tall(a1);
      var a = lag("a", "eksamen-tema");
      a.href = base + "&seksjon=" + nr;
      var n = lag("span", "eksamen-tema-navn"); n.textContent = TEMA[nr];
      var m = lag("span", "eksamen-tema-tall"); m.textContent = x.forf ? x.forf + " forfalt" : x.tekst.replace(" / ", "/");
      if (x.forf) m.classList.add("stokkflis-tall--varm");
      a.append(n, m);
      tl.append(a);
    });
    s.append(tt, tl);
    var hj = lag("p", "hjelp"); hj.style.marginTop = "16px"; hj.textContent = cfg.fot;
    s.append(hj);
    el.innhold.append(s);
  }

  var KLYNGEVALG = {
    begreper: function () { return {
      nivaa: "Begreper", merke: "Begrepslista",
      hjelp: "Hvert begrep har to kort: si definisjonen høyt, og kjenn igjen begrepet fra definisjonen.",
      valg: [
        { navn: "Blandet økt", under: "Begge retninger, alle temaer", href: "" },
        { navn: "Hurtigkort", under: "Se begrepet, si det høyt, snu", href: "&nivaa=1", nivaa: 1 },
        { navn: "Hvilket begrep?", under: "Definisjon → velg blant like begreper", href: "&nivaa=2", nivaa: 2 }
      ],
      tematittel: "Ett tema om gangen", tema: window.GONGBU_BEGREPSLISTE_TEMA,
      fot: "Forfalte kort kommer først. Økonomi, metode og digitalisering/KI er ikke fra J&T. Sjekk dem mot forelesningene."
    }; },
    dybde: function () { return {
      nivaa: "Dybde", merke: "Modellene",
      hjelp: "Samme modell fra mange vinkler: gjenkjenn, scenario, koble, sorter, finn feilen og forklar.",
      valg: [
        { navn: "Blandet økt", under: "Veksler mellom modellene. Lærer best", href: "" }
      ],
      tematittel: "Drill én modell", tema: window.GONGBU_DYBDE_KLYNGE,
      fot: "Blandet økt er best for læringen. Bruk én modell når du vet at den ikke sitter."
    }; }
  };

  /* ------------------------------------------------ start */

  async function opp() {
    el.innhold = $("[data-innhold]");
    if (!el.innhold) return;
    el.sokkel = $("[data-sokkel]");
    el.indeks = $("[data-indeks]");
    el.fremdrift = $("[data-fremdrift]");
    el.nivaa = $("[data-nivaa]");
    el.merke = $("[data-merke]");

    var q = new URLSearchParams(location.search);
    filter.fag = q.get("fag") || ($("#skjerm") && $("#skjerm").dataset.fag) || "inec1821";
    filter.nivaa = q.get("nivaa") ? parseInt(q.get("nivaa"), 10) : null;
    filter.seksjon = q.get("seksjon") || null;
    filter.stokk = q.get("stokk") || null;
    filter.modus = q.get("modus") || null;
    if (filter.stokk === "nyby" && !filter.modus) return visValg();
    if (filter.stokk === "eksamen" && !filter.modus) return visEksamenValg();
    if (KLYNGEVALG[filter.stokk] && !filter.modus) return visKlyngeValg(KLYNGEVALG[filter.stokk]());
    if (filter.modus === "muntlig") document.title = "Svar høyt · gong-bu";
    await window.gongbu.klar();
    startOkt(false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", opp);
  else opp();
})();
