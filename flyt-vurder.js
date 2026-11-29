/* ============================================================
   gong-bu · flyt · vurder

   «Vurder med Claude» på skrive- og casekortene. Svaret ditt, fasiten
   og kilden sendes til Claude, som svarer med en vurdering (satt,
   nesten eller bomma), hva som var bra, hva som mangler, hvilke
   begreper fra pensum som hører hjemme, og en bedre formulering du
   kan si høyt.

   Virker bare når appen åpnes som artifact i Claude (mobilappen eller
   claude.ai). Lokalt finnes ikke window.claude, og da vises ikke
   knappen. Første gang spør Claude om lov.

   Claude foreslår, du bestemmer: knappen Claude mener passer, får en
   ring rundt seg, men det er du som trykker.

   Bruk:  gongbuVurder.finnes()                 true hvis knappen bør vises
          gongbuVurder.vis(k, svar, rom, rad?)  legger vurderingen i rom
   ============================================================ */

(function () {
  "use strict";

  var sample = null;      /* løftet om sample-navnerommet */

  function finnes() {
    return !!(window.claude && typeof window.claude.use === "function");
  }

  function hent() {
    if (!sample) sample = window.claude.use("sample").catch(function () { return null; });
    return sample;
  }

  /* Fasiten kan ha <b> og lignende. Til Claude sendes ren tekst. */
  function ren(html) {
    var d = document.createElement("div");
    d.innerHTML = html || "";
    return (d.textContent || "").trim();
  }

  function lagSporsmaal(k, svar, ekstra) {
    var deler = [
      "Du vurderer et eksamenssvar i INEC1821 Organisasjon og ledelse (UiO).",
      "Pensum: Jacobsen & Thorsvik, «Hvordan organisasjoner fungerer», 6. utg. (2025).",
      "Studenten heter Ida. Hun øver til en gruppepresentasjon om Nyby med Tynset kommune som case, og til spørsmål fra sensor etterpå.",
      "Vær ærlig og konkret, men kort. Skriv på norsk bokmål, i korte setninger som er lette å si høyt.",
      "Vurder mot fasiten og pensum. Ikke trekk for formuleringer, bare for innhold. Har hun med noe riktig som ikke står i fasiten, er det bra.",
      ""
    ];
    if (ekstra && ekstra.muntlig) deler.splice(5, 0,
      "Svaret er sagt høyt og gjort om til tekst. Ikke trekk for stavefeil, manglende tegnsetting eller småord som «eh». Vurder om hun ville klart seg muntlig foran sensor.");
    if (k.instruks) deler.push(k.instruks);
    deler.push("SPØRSMÅL: " + (k.sporsmaal || ""));
    if (k.casetekst) deler.push("CASE: " + k.casetekst);
    deler.push("FASIT: " + ren(k.fasit));
    if (k.sjekk && k.sjekk.length) deler.push("SJEKKLISTE: " + k.sjekk.join(" · "));
    if (k.kilde) deler.push("KILDE: " + k.kilde);
    deler.push("IDAS SVAR: " + svar);
    deler.push("",
      "Svar i nøyaktig dette formatet, uten markdown og uten noe før første linje:",
      "VURDERING: SATT, NESTEN eller BOMMA",
      "BRA: én eller to setninger",
      "MANGLER: én eller to setninger (skriv «Ingenting viktig» hvis svaret er fullt)",
      "PENSUM: de begrepene som hører hjemme her, med kapittel, for eksempel «målforskyvning (2.8)»",
      "SI DET SÅNN: et forbedret svar på to til fire korte setninger, i Idas stemme, klart til å sies høyt");
    return deler.join("\n");
  }

  var ETIKETT = { BRA: "Bra", MANGLER: "Mangler", PENSUM: "Pensum", "SI DET SÅNN": "Si det sånn" };

  /* Teksten kommer i biter. Hver gang tegnes kortet på nytt fra hele
     teksten så langt, med textContent: det Claude skriver er tekst,
     aldri markup. */
  function tegn(boks, tekst) {
    boks.innerHTML = "";
    var dom = null;
    var linjer = tekst.split("\n");
    var naa = null;
    linjer.forEach(function (l) {
      var m = l.match(/^\s*(VURDERING|BRA|MANGLER|PENSUM|SI DET SÅNN)\s*:\s*(.*)$/i);
      if (m) {
        var nokkel = m[1].toUpperCase();
        if (nokkel === "VURDERING") {
          var v = m[2].toUpperCase();
          dom = /BOMMA/.test(v) ? "bomma" : /NESTEN/.test(v) ? "delvis" : /SATT/.test(v) ? "satt" : null;
          return;
        }
        var e = document.createElement("p");
        e.className = "etikett";
        e.style.marginTop = boks.children.length ? "14px" : "0";
        e.textContent = ETIKETT[nokkel] || nokkel;
        naa = document.createElement("p");
        naa.className = "brod ai-svar";
        naa.style.marginTop = "6px";
        naa.textContent = m[2];
        if (nokkel === "SI DET SÅNN") naa.classList.add("ai-si");
        boks.append(e, naa);
      } else if (l.trim()) {
        if (!naa) {
          naa = document.createElement("p");
          naa.className = "brod ai-svar";
          boks.append(naa);
        }
        naa.textContent += (naa.textContent ? " " : "") + l.trim();
      }
    });
    if (!boks.children.length) {
      var t = document.createElement("p");
      t.className = "hjelp";
      t.textContent = "Claude leser svaret ditt …";
      boks.append(t);
    }
    return dom;
  }

  var ORD = { satt: "SATT", delvis: "NESTEN", bomma: "BOMMA" };

  /* rom: der kortet legges. Returnerer et løfte om forslaget
     ("satt" | "delvis" | "bomma" | null). */
  async function vis(k, svar, rom, ekstra) {
    var seksjon = document.createElement("div");
    seksjon.className = "seksjon inne";
    var kort = document.createElement("div");
    kort.className = "kort ai-kort";
    var hode = document.createElement("p");
    hode.className = "etikett";
    hode.textContent = "Claude vurderer";
    var boks = document.createElement("div");
    boks.style.marginTop = "10px";
    kort.append(hode, boks);
    seksjon.append(kort);
    rom.append(seksjon);
    tegn(boks, "");

    var s = await hent();
    if (!s) {
      boks.innerHTML = "";
      var x = document.createElement("p");
      x.className = "hjelp";
      x.textContent = "Claude er ikke tilgjengelig her. Åpne gong-bu i Claude-appen for å få vurdering.";
      boks.append(x);
      return null;
    }

    var forslag = null;
    try {
      var r = await s(lagSporsmaal(k, svar, ekstra), {
        cache: false,
        onText: function (o) { forslag = tegn(boks, o.text || ""); }
      });
      forslag = tegn(boks, r.text || "");
      hode.textContent = forslag ? "Claude foreslår: " + ORD[forslag] : "Claude sier";
      return forslag;
    } catch (e) {
      boks.innerHTML = "";
      var f = document.createElement("p");
      f.className = "hjelp";
      f.textContent =
        e && e.code === "not_granted" ? "Du sa nei til at gong-bu spør Claude. Fasiten står under." :
        e && e.code === "rate_limited" ? "Claude trenger en pause. Prøv igjen om litt." :
        "Fikk ikke svar fra Claude. Fasiten står under.";
      boks.append(f);
      return null;
    }
  }

  /* Ring rundt knappen Claude foreslår, i raden med SATT · NESTEN · BOMMA. */
  function marker(rad, forslag) {
    if (!rad || !forslag) return;
    var tekst = ORD[forslag];
    rad.querySelectorAll(".pille").forEach(function (b) {
      if (b.textContent.trim() === tekst) b.classList.add("foreslaatt");
    });
  }

  window.gongbuVurder = { finnes: finnes, vis: vis, marker: marker };
})();
