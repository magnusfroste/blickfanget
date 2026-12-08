/* verify.cjs – Blickfånget. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.BLICKFANG;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 60, "uppgift " + (i + 1) + " har förklaring på minst 60 tecken");
  ok(!!u.ritning, "uppgift " + (i + 1) + " har ritning");
  ok(u.fraga.includes("?"), "uppgift " + (i + 1) + " är en fråga");
  ok(u.alt[u.r].length <= 42, "uppgift " + (i + 1) + ": rätt svar ryms på ett kort");
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);
const rattIndex = D.UPPGIFTER.map(u => u.r);
ok(new Set(rattIndex).size === 3, "rätt svar ligger på olika platser i datan");

// ritningar som app.js kan rita
const app = fs.readFileSync("./public/app.js", "utf8");
D.UPPGIFTER.forEach((u, i) => {
  const re = new RegExp("^\\s*" + u.ritning + ":\\s*function", "m");
  ok(re.test(app), "uppgift " + (i + 1) + ": app.js saknar scenen " + u.ritning);
});
ok(D.UPPGIFTER.every(u => app.includes('"' + u.ritning + '"') || new RegExp("\\b" + u.ritning + ":\\s*function").test(app)), "varje ritning finns i SCENER");

// fakta – rätt svar ska vara det som står i facit
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
const svar = (t) => q(t).alt[q(t).r];
ok(svar("Vart leder vägen") === "Mot huset i fjärran", "ledande linjer leder mot huset");
ok(svar("närmast oss") === "Förgrunden", "närmast = förgrunden");
ok(svar("kallas varm") === "Den röda", "rött är en varm färg");
ok(svar("faller skuggan") === "Åt höger", "ljus från vänster ger skugga åt höger");
ok(svar("djup och rymlig") === "Linjer som möts i fjärran", "perspektiv = linjer möts i fjärran");
ok(svar("glad familj") === "Glädje och gemenskap", "reklam kopplar varan till gemenskap");
ok(svar("varan stor") === "Varan ska kännas viktigast", "storlek styr blicken");
ok(svar("Kameran står lågt") === "Hen ser mäktig ut", "låg kamera gör personen mäktig");
ok(svar("syns inte i bilden") === "Hur mycket socker och fett den har", "reklam väljer bort näringsinnehåll");
ok(svar("beskuren?") === "En del av motivet är bortklippt", "beskära = klippa bort kanter");
ok(svar("ensam på en bänk") === "Ensamhet", "regn + tom yta = ensamhet");
ok(svar("Alla kan lyckas") === "Att man kan klara svåra saker", "bild + text bildar budskap");
ok(svar("dokumentär bild") === "Den visar verklighet, reklamen säljer", "dokumentär ≠ reklam");
ok(svar("bara händerna") === "För att rikta blicken mot det viktiga", "beskärning riktar blicken");
ok(svar("bildens funktion") === "Vad bilden används till", "funktion = uppgift i sammanhanget");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");
ok(Object.keys(lines).filter(k => k.includes("?")).length >= 15, "frågorna är inlästa som hela meningar");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
ok(html.includes('lang="sv"'), "lang=sv");
ok(html.includes("BL.4-6.2.1") || html.includes("Olika element som bygger upp"), "Lgr22-citat finns på startsidan");
const lankar = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(m => m[1]);
ok(lankar.filter(h => !h.startsWith("#") && !h.startsWith("./")).length === 0, "inga länkar ut: " + lankar.join(","));
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);
