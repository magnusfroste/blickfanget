# Blickfånget

Läs bilden som en bildanalytiker. Bild åk 4–6 (Lgr22 BL.4-6.2.1, BL.4-6.3.2, BL.4-6.3.4).
15 uppgifter i tre nivåer: bildens byggstenar, reklambilden, bildens budskap. Alla scener ritas i
kod (SVG), förinspelat ljud (omni), ingen inloggning, inga länkar ut.

Live: https://blickfanget.shipholm.dev/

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
