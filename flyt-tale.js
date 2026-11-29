/* ============================================================
   gong-bu · flyt · tale

   Snakk inn svaret i stedet for å skrive. To veier, og siden
   bruker den som finnes:

     1  Claude-diktering (capability «dictation»). Finnes i Chrome
        og i Claude-appen på Mac, men IKKE i Claude-appen på
        mobil og ikke i Safari.
     2  Mikrofonen på tastaturet. Virker overalt: trykk i feltet,
        så på mikrofonen nede på tastaturet, og snakk.

   Når 1 finnes, får feltet en «Snakk»-knapp. Ellers står et hint
   under feltet om tastaturmikrofonen.

   Bruk:  gongbuTale.kobl(felt, rad)   legger knapp eller hint i rad
   ============================================================ */

(function () {
  "use strict";

  var d = null;          /* dikteringen, når den finnes */
  var klar = null;       /* løftet om den */
  var aktivtFelt = null; /* feltet ordene skal inn i */
  var aktivKnapp = null;
  var foreloepig = null; /* linja som viser det som sies akkurat nå */

  function hent() {
    if (klar) return klar;
    if (!(window.claude && typeof window.claude.use === "function")) {
      klar = Promise.resolve(null);
      return klar;
    }
    klar = window.claude.use("dictation").then(function (x) {
      d = x || null;
      if (d) {
        d.onFinal(function (e) {
          if (!aktivtFelt) return;
          var t = e.text || "";
          if (!aktivtFelt.value) t = t.replace(/^\s+/, "");
          aktivtFelt.value += t;
          aktivtFelt.dispatchEvent(new Event("input", { bubbles: true }));
        });
        d.onPartial(function (e) {
          if (foreloepig) foreloepig.textContent = e.text ? "… " + e.text : "";
        });
        d.onState(function (e) {
          if (!aktivKnapp) return;
          var lytter = e.state !== "idle";
          aktivKnapp.setAttribute("aria-pressed", String(lytter));
          aktivKnapp.querySelector("span").textContent = lytter ? "STOPP OPPTAK" : "SNAKK INN SVARET";
          if (!lytter && foreloepig) foreloepig.textContent = "";
          if (!lytter && e.reason && e.reason !== "stopped" && e.reason !== "viewer_stopped" && e.reason !== "hidden") {
            if (foreloepig) foreloepig.textContent =
              e.reason === "not_granted" ? "Mikrofonen er ikke tillatt her. Bruk mikrofonen på tastaturet." :
              e.reason === "unavailable" ? "Diktering finnes ikke her. Bruk mikrofonen på tastaturet." :
              e.reason === "time_limit" ? "Opptaket ble stoppet etter en time." :
              "Opptaket stoppet. Prøv igjen.";
          }
        });
      }
      return d;
    }).catch(function () { return null; });
    return klar;
  }

  function hint(rad) {
    var h = document.createElement("p");
    h.className = "hjelp tale-hint";
    h.textContent = "Snakk i stedet for å skrive: trykk i feltet og så på mikrofonen på tastaturet.";
    rad.append(h);
  }

  /* felt: textarea. rad: der knappen eller hintet legges. */
  function kobl(felt, rad) {
    foreloepig = document.createElement("p");
    foreloepig.className = "hjelp tale-naa";
    foreloepig.setAttribute("aria-live", "polite");
    hint(rad);
    var h = rad.lastChild;
    rad.append(foreloepig);

    hent().then(function (dikt) {
      if (!dikt || !felt.isConnected) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pille pille--stille tale-knapp";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = "<span>SNAKK INN SVARET</span>";
      b.onclick = function () {
        aktivtFelt = felt; aktivKnapp = b;
        if (dikt.active()) { dikt.stop(); return; }
        /* start() må kalles rett fra trykket, uten noe ventet først. */
        /* Uten språk: da brukes språket ditt i Claude. */
        dikt.start().catch(function (e) {
          var kode = e && e.code;
          if (kode === "not_granted" || kode === "unavailable") b.remove();
        });
      };
      h.replaceWith(b);
    });
  }

  function stopp() {
    if (d && d.active()) return d.stop();
    return Promise.resolve();
  }

  window.gongbuTale = { kobl: kobl, stopp: stopp, hent: hent };
})();
