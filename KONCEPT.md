# Blickfånget – läs bilden som en bildanalytiker

**Mål (en sak):** barnet ska kunna peka på *hur* en bild är byggd och *vad* den vill – inte bara
vad den föreställer.

**Målgrupp:** bild, åk 4–6 (9–12 år). Läskunniga, men korta meningar och bilden bär frågan.

**Kärnmekanik:** en ritad scen, en fråga, tre kort. Tryck på kortet. Rätt svar → förklaring som
säger *varför*, talad och skriven. Fel svar → "titta igen", andra felet → rätt kort pulserar och
förklaringen visas. Stjärna bara vid rätt på första försöket.

**Session:** 15 uppgifter i tre nivåer om fem, ca 4–6 minuter. Max 15 stjärnor.

**Belöning barnet kan berätta om:** "Jag såg att vägen leder blicken mot huset" eller "kameran stod
lågt, så han såg stor ut".

**Vad barnet lär:** ledande linjer, förgrund/bakgrund, varma och kalla färger, ljuskälla och skugga,
perspektiv, reklamens val (storlek, kameravinkel, beskärning, vad som lämnas utanför), bild + text
som budskap, dokumentär kontra reklam, bildens funktion.

**Lgr22 (bild åk 4–6), citaten ordagrant:**
- BL.4-6.2.1 – "Olika element som bygger upp och skapar rumslighet i två- och tredimensionella bilder, till exempel linjer, färg och hur kombinationer av dessa kan användas i bildskapande arbete."
- BL.4-6.3.2 – "Mediebilder, till exempel reklam- och nyhetsbilder."
- BL.4-6.3.4 – "Hur bilder påverkar och förmedlar budskap. Ord och begrepp för att kunna samtala om bilders innehåll, uttryck och funktioner."

**Källor:** citaten är hämtade ur Skolverkets syllabus-API (Bild, åk 4–6) via katalogens
`get_curriculum`, hämtad 2026-12-06. Inga bilder är lånade – alla scener ritas i kod.

**Varför iPad:** allt ritas i kod (SVG), inga bildfiler att ladda, tre stora kort, inget att scrolla.
Fungerar tyst i klassrummet (mp3-röst som går att stänga av) och utan röst (allt står också som text).

**Testplan (mätbar):**
1. `node verify.cjs` – 15 uppgifter, 5/nivå, tre olika alternativ, rätt index, förklaring > 60
   tecken, varje ritning finns i app.js, fakta per fråga, varje replik har mp3, 0 `speechSynthesis`,
   kotten.js, `lang="sv"`, inga länkar ut.
2. Riktig webbläsare 1024×768, 768×1024, 390×844, 1440×900: `scrollHeight-innerHeight = 0` och
   `scrollWidth-innerWidth = 0` efter att startskärmen stängts.
3. Hela sessionen spelas med `Input.dispatchTouchEvent`; stjärnor, nivåbyte och slutskärm stämmer.
4. `performance.getEntriesByType('resource')` filtrerat på `.mp3` > 0 efter spelstart, cache-bustad.
5. Alla synliga knappar ≥ 48 px, Kottens 80×80-hörn tomt på start-, spel- och slutskärm.
6. Skärmdump av ett spelmoment 1200×900 → kortbild.

**Egen hård prövning före bygget:**
(a) *Spelar ett barn frivilligt 5 minuter?* Ja om scenen är tydlig och frågan handlar om bilden och
inte om texten – därför ritad scen överst och kort fråga. Risken är att nivå 1 känns för lätt för de
äldsta; därför går nivå 3 till budskap och funktion.
(b) *Verkligt kunskapskrav?* Ja: BL.4-6.3.2 och 3.4 är exakt mediebilder och bilders budskap, och
2.1 täcker linjer, färg och rumslighet.
(c) *Teknisk risk?* Låg – samma beprövade motor som Troslivet (data → 15 frågor, mp3-röst,
verify.cjs). Det nya är 15 SVG-scener, och verify.cjs kontrollerar att varje ritning finns.
