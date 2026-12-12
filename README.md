# Blickfånget – läs bilden som en bildanalytiker

Läs bilden som en bildanalytiker: ledande linjer, förgrund och bakgrund, varmt och kallt ljus, varifrån ljuset kommer, vad reklamen vill att du ska välja och vad en bild säger tillsammans med sin text. 15 uppgifter i tre nivåer med förinspelad röst, förklaring efter varje svar och en stjärna när svaret är rätt direkt.

![Blickfånget – läs bilden som en bildanalytiker](public/kort.png)

**Spela:** https://blickfanget.skolappar.org · **På Skolappar:** [skolappar.org/app/blickfanget](https://www.skolappar.org/app/blickfanget) · öppen källkod (MIT)

## Om appen

Blickfånget tränar bildanalys för åk 4–6 (Lgr22 bild: BL.4-6.2.1, BL.4-6.3.2, BL.4-6.3.4). Varje uppgift visar en bild som ritas i appen och tre svarskort; barnet trycker på det som stämmer och får en kort förklaring, uppläst och skriven. Nivå 1 Bildens byggstenar: ledande linjer, förgrund och bakgrund, varmt och kallt ljus, ljuskällans riktning, perspektiv. Nivå 2 Reklambilden: vad bilden vill att du ska göra, vad som är bortvalt ur bilden, färg som lockar, texten som förstärker, vem bilden är gjord för. Nivå 3 Bildens budskap: bild och text tillsammans, dokumentär bild mot reklambild, vad en bild inte visar, begrepp som budskap och mottagare. Stjärna bara när svaret är rätt på första försöket; fel kostar ingenting – efter ett fel kommer en ledtråd, efter två pulserar rätt kort. 15 stjärnor totalt och en tydlig slutsida. Alla scener ritas i kod (SVG), ingen bildfil behövs. Röst: OmniVoice (omni), attribution i appen. Ingen inloggning, inga länkar ut, inga uppgifter om barn sparas.

## Läroplanen

Blickfånget följer Lgr22 och tränar det här centrala innehållet:

- **Bild, åk 4–6 – Tekniker, verktyg och material:** Olika element som bygger upp och skapar rumslighet i två- och tredimensionella bilder, till exempel linjer, färg och hur kombinationer av dessa kan användas i bildskapande arbete. (BL.4-6.2.1)
- **Bild, åk 4–6 – Bildanalys:** Mediebilder, till exempel reklam- och nyhetsbilder. (BL.4-6.3.2)
- **Bild, åk 4–6 – Bildanalys:** Hur bilder påverkar och förmedlar budskap. Ord och begrepp för att kunna samtala om bilders innehåll, uttryck och funktioner. (BL.4-6.3.4)

## Om Skolappar

Blickfånget är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Blickfånget körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Bygg och testa lokalt

```bash
python3 mp3.py          # röstfiler (kräver SHIPHOLM_API_KEY i miljön)
python3 gor_ikon.py     # ikoner och og-bild
node verify.cjs         # 171 kontroller: data, fakta, röst, kodkrav
cd public && python3 -m http.server 8123   # http://127.0.0.1:8123/
```

## Filer

- `public/data.js` – nivåer och 15 uppgifter (den enda sanningen för text och röst)
- `public/app.js` – spel, HUD och de 15 SVG-scenerna (`SCENER`)
- `public/ljud/` – mp3 + `lines.js` (text → fil) + `rosten.js` (uppspelning, en röst i taget)
- `mp3.py` – läser data.js och spelar in varje mening appen säger
- `verify.cjs` – data, fakta per fråga, rösttäckning, inga länkar ut, ingen talsyntes

Röst: OmniVoice (omni) · CC BY-NC. Inga uppgifter om barn sparas, inget skickas vidare.

## Publicering

Push till `main` bygger appen på Shipholm. Ingen `rebuild_app` behövs.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
