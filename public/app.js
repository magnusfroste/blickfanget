/* Blickfånget – spel. Bildanalys och bildens budskap. Bild åk 4–6. */
(function () {
  "use strict";
  var D = window.BLICKFANG;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var P = "#f7f2e6", K = "#2b2b33", G = "#b5532a", L = "#e8c9b6", S1 = "#e8b53a",
      BL = "#4a7fa5", ROD = "#c2503f", GRON = "#6f9a5f", HUD = "#e8b48c", HUD2 = "#c98a63";

  /* ---------- ritverktyg ---------- */
  function r(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function c(cx, cy, rad, f) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="' + f + '"/>'; }
  function p(pts, f, op) { return '<polygon points="' + pts + '" fill="' + f + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function lin(x1, y1, x2, y2, col, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function txt(x, y, s, size, col, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 700) + '" fill="' + (col || K) + '">' + s + '</text>';
  }
  function person(x, y, s, skala) {
    skala = skala || 1;
    var h = 62 * skala;
    return c(x, y - h, 12 * skala, HUD) + c(x, y - h - 6 * skala, 11 * skala, "#3a2b22") +
      r(x - 13 * skala, y - h + 11 * skala, 26 * skala, 34 * skala, s || BL, 9 * skala) +
      r(x - 10 * skala, y - h + 44 * skala, 8 * skala, 20 * skala, K, 3) +
      r(x + 2 * skala, y - h + 44 * skala, 8 * skala, 20 * skala, K, 3);
  }
  function hus(x, y, w, h, col) {
    return r(x, y, w, h, col || "#fffdf7") + p((x - 6) + "," + y + " " + (x + w / 2) + "," + (y - h * 0.45) + " " + (x + w + 6) + "," + y, ROD) +
      r(x + w * 0.2, y + h * 0.35, w * 0.22, h * 0.32, K) + r(x + w * 0.6, y + h * 0.2, w * 0.22, h * 0.2, "#9ec6d8");
  }
  function moln(x, y, s) { return c(x, y, 16 * s, "#fff") + c(x + 20 * s, y - 8 * s, 20 * s, "#fff") + c(x + 44 * s, y, 15 * s, "#fff"); }
  function svg(inner) { return '<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Bild till frågan">' + inner + '</svg>'; }

  /* ---------- scenerna ---------- */
  var SCENER = {
    vag: function () {
      return r(0, 0, 600, 400, "#dfe9ef") + moln(80, 70, 1) + moln(430, 55, 0.8) +
        r(0, 215, 600, 185, "#e6dcc4") +
        p("180,400 420,400 306,215 294,215", "#c9bda6") +
        p("180,400 240,400 300,215 294,215", "#b7a98f") +
        lin(180, 400, 294, 215, "#8f826c", 3) + lin(420, 400, 306, 215, "#8f826c", 3) +
        hus(276, 190, 48, 32) + c(300, 178, 6, S1) +
        p("60,215 90,150 120,215", GRON) + r(86, 200, 8, 18, "#7a5a3a") +
        p("480,215 512,145 544,215", GRON) + r(508, 198, 8, 20, "#7a5a3a");
    },
    forgrund: function () {
      return r(0, 0, 600, 400, "#dfe9ef") + moln(380, 70, 1) + r(0, 220, 600, 180, "#e6dcc4") +
        hus(250, 175, 70, 48) + p("244,175 285,140 326,175", "#8a4b3a") +
        p("470,220 510,160 550,220", GRON) +
        r(60, 120, 46, 280, "#7a5a3a", 6) +
        p("83,120 10,60 40,20 120,10 160,70 130,120", GRON) +
        c(70, 55, 22, "#5d8a4e") + c(130, 45, 26, "#5d8a4e") + c(105, 85, 24, GRON) +
        lin(83, 120, 60, 20, "#6b4b2e", 6);
    },
    farg: function () {
      return r(0, 0, 600, 400, P) +
        r(50, 90, 140, 220, ROD, 14) + r(230, 90, 140, 220, BL, 14) + r(410, 90, 140, 220, GRON, 14) +
        c(120, 200, 40, "#e0735c") + c(300, 200, 40, "#7fb2cf") + c(480, 200, 40, "#9dc48a");
    },
    skugga: function () {
      var sol = "", i, a;
      for (i = 0; i < 8; i++) {
        a = i * Math.PI / 4;
        sol += lin(95 + Math.cos(a) * 42, 90 + Math.sin(a) * 42, 95 + Math.cos(a) * 62, 90 + Math.sin(a) * 62, S1, 4);
      }
      return r(0, 0, 600, 400, "#e9eef0") + c(95, 90, 34, S1) + sol +
        r(0, 300, 600, 100, "#e6dcc4") +
        '<ellipse cx="400" cy="332" rx="110" ry="20" fill="#9a8f78"/>' +
        r(275, 190, 26, 140, "#7a5a3a", 5) + c(288, 160, 46, GRON) +
        lin(120, 380, 120, 340, "#8f826c", 3);
    },
    rymd: function () {
      var s = r(0, 0, 600, 400, "#dfe9ef") + r(0, 200, 600, 200, "#e6dcc4") + lin(0, 200, 600, 200, "#a9b8bf", 2), i, y;
      for (i = -6; i <= 6; i++) s += lin(300, 200, 300 + i * 90, 400, "#b7a98f", 2);
      for (y = 220; y < 400; y += 28) s += lin(0, y, 600, y, "#c4b79c", 1.5);
      s += r(0, 200, 600, 12, "#8f826c") + c(300, 190, 8, ROD);
      return s;
    },
    reklam: function () {
      var rays = "", i, a;
      for (i = 0; i < 14; i++) {
        a = i * Math.PI / 7;
        rays += lin(300 + Math.cos(a) * 70, 190 + Math.sin(a) * 70, 300 + Math.cos(a) * 120, 190 + Math.sin(a) * 120, "#f6d98a", 5);
      }
      return r(0, 0, 600, 400, "#fdf3df") + rays + c(300, 190, 70, "#f9e6b8") +
        r(275, 110, 50, 130, "#e08a2e", 10) + r(285, 96, 30, 18, "#fffdf7", 4) +
        r(281, 145, 38, 46, "#fffdf7", 3) + txt(300, 178, "100%", 13, "#e08a2e") +
        person(120, 330, ROD, 1.1) + person(185, 335, BL, 0.95) + person(440, 332, GRON, 1) +
        txt(300, 374, "JUICE", 28, "#c46a1d");
    },
    vara: function () {
      return r(0, 0, 600, 400, "#eef1e8") +
        r(140, 70, 250, 300, "#e08a2e", 16) + r(170, 110, 190, 90, "#fffdf7", 8) +
        txt(265, 168, "MJÖLK", 34, "#c46a1d") + r(200, 230, 130, 110, "#f3c78a", 8) +
        person(520, 370, BL, 0.55) + r(490, 330, 60, 12, "#9aa3a8", 4) +
        lin(0, 372, 600, 372, "#cfd6c9", 3);
    },
    lagkamera: function () {
      return r(0, 0, 600, 400, "#dce7ec") +
        p("0,400 600,400 430,120 170,120", "#c9bda6") +
        p("170,120 430,120 400,60 200,60", "#b7a98f") +
        r(270, 210, 60, 120, BL, 14) +
        c(300, 185, 34, HUD) + c(300, 168, 32, "#3a2b22") +
        r(280, 330, 16, 70, K, 5) + r(304, 330, 16, 70, K, 5) +
        lin(300, 400, 300, 60, "#8f826c", 2, "10 8") +
        txt(300, 40, "låg kamera", 15, "#5d6b72", 400);
    },
    utanfor: function () {
      return r(0, 0, 600, 400, "#f6e9d8") +
        '<ellipse cx="300" cy="300" rx="190" ry="40" fill="#e3d2bb"/>' +
        c(300, 210, 105, "#d99a4e") + c(300, 205, 98, "#e8b45e") +
        r(205, 200, 190, 40, "#7a4a2a", 18) + r(210, 178, 180, 26, "#8fbf5a", 12) +
        c(280, 178, 4, "#f7e8c8") + c(310, 174, 4, "#f7e8c8") + c(340, 178, 4, "#f7e8c8") + c(260, 186, 4, "#f7e8c8") +
        r(470, 250, 60, 22, S1, 4) + r(470, 274, 60, 22, S1, 4) + r(470, 298, 60, 22, S1, 4) +
        r(300, 268, 120, 20, "#f2d9a8", 10) +
        c(120, 120, 18, "#f0c96a") + c(500, 100, 12, "#f0c96a");
    },
    beskuren: function () {
      return r(0, 0, 600, 400, P) +
        r(40, 30, 400, 340, "#dfe9ef") + r(40, 300, 400, 70, "#e6dcc4") +
        person(330, 310, ROD, 1.4) +
        r(440, 0, 160, 400, P) + lin(440, 0, 440, 400, K, 3, "12 8") +
        r(455, 40, 130, 60, "#fff", 4) + txt(520, 80, "bild", 22, "#8f826c") +
        txt(240, 382, "det som syns", 15, "#5d6b72", 400);
    },
    ensam: function () {
      var regn = "", i;
      for (i = 0; i < 26; i++) regn += lin(20 + i * 22, 20 + (i % 5) * 26, 8 + i * 22, 66 + (i % 5) * 26, "#9fb6c2", 2);
      return r(0, 0, 600, 400, "#c9d5db") + regn + r(0, 300, 600, 100, "#8f9a9c") +
        '<ellipse cx="200" cy="360" rx="70" ry="10" fill="#a9b4b6"/>' +
        r(150, 300, 100, 12, "#6b5a44", 4) + r(158, 312, 8, 40, "#6b5a44") + r(234, 312, 8, 40, "#6b5a44") +
        r(190, 240, 22, 62, "#3a4a5a", 8) + c(201, 226, 12, HUD) + c(201, 214, 12, "#3a2b22") +
        r(196, 292, 8, 30, K, 3) + r(204, 292, 8, 30, K, 3) +
        r(420, 60, 120, 90, "#a9b6bc", 4) + lin(480, 60, 480, 0, "#7d8a90", 6);
    },
    bildtext: function () {
      return r(0, 0, 600, 400, "#fdf1d6") +
        r(60, 40, 480, 80, G, 12) + txt(300, 92, "Alla kan lyckas", 38, "#fff") +
        c(300, 230, 40, HUD) + c(300, 206, 38, "#3a2b22") +
        r(268, 268, 64, 66, GRON, 14) +
        lin(268, 290, 210, 230, GRON, 12) + lin(332, 290, 390, 230, GRON, 12) +
        c(286, 240, 4, K) + c(314, 240, 4, K) +
        '<path d="M286 252 q14 14 28 0" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    },
    dokumentar: function () {
      return r(0, 0, 600, 400, P) +
        r(30, 40, 255, 320, "#e6ecef", 8) + r(30, 300, 255, 60, "#a9b6a0") +
        r(60, 90, 90, 60, "#c9d5db", 4) + r(70, 105, 70, 30, "#8f9a9c", 2) +
        person(160, 300, "#5b6b7a", 1) + person(215, 305, "#7a6a5a", 0.9) +
        c(95, 250, 18, "#c9d5db") + r(80, 250, 30, 50, "#8f9a9c", 6) +
        r(315, 40, 255, 320, "#fdf3df", 8) +
        r(345, 90, 195, 140, "#f6d98a", 8) + c(400, 160, 40, "#e08a2e") +
        txt(490, 200, "REA", 28, "#c46a1d") +
        r(345, 260, 195, 40, "#fff", 6) + txt(442, 288, "Köp nu!", 22, "#c46a1d") +
        txt(157, 385, "dokumentär", 17, "#3f4a50") + txt(442, 385, "reklam", 17, "#3f4a50");
    },
    handarbeta: function () {
      return r(0, 0, 600, 400, "#cbb9a2") +
        '<ellipse cx="300" cy="230" rx="230" ry="140" fill="#b7a58e"/>' +
        r(150, 170, 300, 40, "#c99a5b", 6) + r(150, 210, 300, 40, "#b9894c", 6) +
        c(230, 260, 42, HUD) + c(370, 260, 42, HUD2) +
        r(205, 230, 50, 26, HUD, 12) + r(345, 230, 50, 26, HUD2, 12) +
        lin(60, 60, 60, 90, K, 4) + lin(60, 60, 90, 60, K, 4) +
        lin(540, 340, 540, 310, K, 4) + lin(540, 340, 510, 340, K, 4) +
        r(250, 130, 100, 30, "#f2e6d2", 4) + txt(300, 152, "virke", 15, "#8f826c", 400);
    },
    funktion: function () {
      return r(0, 0, 600, 400, P) +
        r(30, 40, 255, 320, "#f4efe2", 6) + r(30, 40, 255, 40, "#3f4a50") +
        txt(157, 68, "TIDNINGEN", 19, "#fff") +
        r(55, 100, 205, 150, "#e6ecef", 4) + c(157, 175, 52, "#8a7a6a") + c(157, 165, 40, "#a8927a") +
        c(140, 160, 5, K) + c(174, 160, 5, K) +
        lin(55, 270, 260, 270, "#b9b2a2", 3) + lin(55, 290, 260, 290, "#b9b2a2", 3) + lin(55, 310, 200, 310, "#b9b2a2", 3) +
        r(315, 40, 255, 320, "#fdf3df", 6) +
        r(345, 80, 195, 150, "#f6d98a", 6) + c(442, 155, 46, "#8a7a6a") + c(442, 145, 34, "#a8927a") +
        r(345, 250, 120, 46, ROD, 6) + txt(405, 282, "59 kr", 22, "#fff") +
        txt(157, 385, "tidning", 17, "#3f4a50") + txt(442, 385, "annons", 17, "#3f4a50");
    }
  };

  function rita(u) {
    scen.innerHTML = svg(SCENER[u.ritning] ? SCENER[u.ritning]() : "");
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.setAttribute("aria-label", u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = D.RATT + " " + u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) {
        forklaring.textContent = D.FEL1; forklaring.hidden = false;
        prata(D.FEL1);
      } else {
        markera(u.r, "puls");
        forklaring.textContent = D.FEL2 + " " + u.forklaring; forklaring.hidden = false;
        prata(D.FEL2);
        skicka("hint");
        S.svarad = true;
        visaNasta();
      }
    }
  }

  /* Nästa: rösten får läsa klart förklaringen tills barnet trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $("nastarad").hidden = false;
    $("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    if (S.timer) { clearTimeout(S.timer); S.timer = null; }
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? D.NIVA_KLAR : D.ALLA_KLARA;
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    skicka("level", S.niva);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) {
        S.niva++; S.idx = 0; $("spela").hidden = false; visa();
        skicka("level", S.niva);
        prata(D.NIVAER[S.niva - 1].intro);
      } else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });
  $("nasta").addEventListener("click", nasta);

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
    else { var u = nu(); if (u) prata(u.fraga); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, rita: rita, SCENER: SCENER };
})();
