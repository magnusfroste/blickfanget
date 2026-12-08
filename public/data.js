/* Blickfånget – data. Bildanalys och bildens budskap. Bild åk 4–6
   (Lgr22 BL.4-6.2.1, BL.4-6.3.2 och BL.4-6.3.4). 15 uppgifter i tre nivåer.
   All text som appen säger står här, så mp3.py kan spela in exakt samma meningar. */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Bildens byggstenar. Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Reklambilden. Vad vill bilden få dig att känna och göra?" },
    { intro: "Nivå tre. Bildens budskap. Vad säger bilden, och vad vill den?" }
  ];

  var U = [
    /* Nivå 1 – bildens byggstenar */
    { niva: 1, ritning: "vag",
      fraga: "Vart leder vägen blicken i bilden?",
      alt: ["Mot huset i fjärran", "Upp mot himlen", "Ut ur bilden till vänster"], r: 0,
      forklaring: "Vägens kanter möts i fjärran vid huset. Sådana linjer kallas ledande linjer, för de leder blicken dit bilden vill." },
    { niva: 1, ritning: "forgrund",
      fraga: "Vad kallas det som ligger närmast oss i bilden?",
      alt: ["Bakgrunden", "Förgrunden", "Horisonten"], r: 1,
      forklaring: "Det stora trädet står i förgrunden, längst fram. Huset bakom ligger i bakgrunden, och horisonten är där himlen möter marken." },
    { niva: 1, ritning: "farg",
      fraga: "Vilken av färgerna brukar kallas varm?",
      alt: ["Den blå", "Den röda", "Den gröna"], r: 1,
      forklaring: "Rött, orange och gult kallas varma färger. Blått och grönt känns svalare. Färgerna styr vilken känsla en bild ger." },
    { niva: 1, ritning: "skugga",
      fraga: "Solen lyser från vänster. Åt vilket håll faller skuggan?",
      alt: ["Åt vänster", "Rakt upp", "Åt höger"], r: 2,
      forklaring: "Ljuset kommer från vänster, så skuggan faller åt höger, bort från solen. Skuggans riktning visar var ljuskällan finns." },
    { niva: 1, ritning: "rymd",
      fraga: "Vad gör att bilden känns djup och rymlig?",
      alt: ["Att allt är lika stort", "Linjer som möts i fjärran", "Att färgerna är starka"], r: 1,
      forklaring: "När linjer möts i en punkt i fjärran uppstår ett perspektiv. Ögat läser det som djup, fast bilden är alldeles platt." },

    /* Nivå 2 – reklambilden */
    { niva: 2, ritning: "reklam",
      fraga: "Reklamen visar en glad familj med juice. Vad vill den att du ska känna?",
      alt: ["Trötthet och kyla", "Rädsla och stress", "Glädje och gemenskap"], r: 2,
      forklaring: "Reklamen kopplar drycken till glada människor. Då känns det som att du köper gemenskapen också, inte bara drycken." },
    { niva: 2, ritning: "vara",
      fraga: "Varför är varan stor i bilden och människan liten?",
      alt: ["Varan ska kännas viktigast", "Människan står längre bort", "Bilden är tagen av misstag"], r: 0,
      forklaring: "Storleken styr vad vi tittar på först. När varan är störst blir den bildens huvudperson och känns viktigare än allt annat." },
    { niva: 2, ritning: "lagkamera",
      fraga: "Kameran står lågt och tittar uppåt på personen. Vad gör det med personen?",
      alt: ["Hen ser liten ut", "Hen ser mäktig ut", "Hen försvinner ur bild"], r: 1,
      forklaring: "Underifrån blir den fotograferade stor och stark, som ett hjälteskott. Ovanifrån blir samma person liten i stället." },
    { niva: 2, ritning: "utanfor",
      fraga: "Bilden visar en hamburgare med pommes. Vad syns inte i bilden?",
      alt: ["Att det är mat", "Att den ligger på ett fat", "Hur mycket socker och fett den har"], r: 2,
      forklaring: "Reklambilden väljer bort det som inte passar budskapet. Näringsinnehåll och pris syns sällan, för då blir maten mindre lockande." },
    { niva: 2, ritning: "beskuren",
      fraga: "Vad betyder det att en bild är beskuren?",
      alt: ["Bilden är suddig", "En del av motivet är bortklippt", "Bilden är tagen på natten"], r: 1,
      forklaring: "Att beskära är att klippa bort kanter. Det man tar bort syns inte längre, så beskärningen avgör vad bilden berättar." },

    /* Nivå 3 – budskapet */
    { niva: 3, ritning: "ensam",
      fraga: "En person sitter ensam på en bänk i regnet. Vad förmedlar bilden mest?",
      alt: ["Feststämning", "Stolthet", "Ensamhet"], r: 2,
      forklaring: "Regn, tom yta och en enda person ger känslan av ensamhet. Bildens uttryck kommer från miljön, ljuset och allt som fattas." },
    { niva: 3, ritning: "bildtext",
      fraga: "Bilden visar en glad pojke, och texten säger: Alla kan lyckas. Vad blir budskapet?",
      alt: ["Att det regnar ute", "Att man kan klara svåra saker", "Att pojken är trött"], r: 1,
      forklaring: "Bild och text arbetar ihop. Pojkens glädje tillsammans med orden gör budskapet till en uppmuntran: du kan också lyckas." },
    { niva: 3, ritning: "dokumentar",
      fraga: "Vad skiljer en dokumentär bild från en reklambild?",
      alt: ["Den visar verklighet, reklamen säljer", "Dokumentären är alltid svartvit", "Reklamen är alltid tecknad"], r: 0,
      forklaring: "En dokumentär bild vill berätta om något som hänt på riktigt. En reklambild är gjord för att sälja en vara och väljer därför vad som får synas." },
    { niva: 3, ritning: "handarbeta",
      fraga: "Fotografen beskär bilden så att bara händerna syns. Varför?",
      alt: ["För att bilden ska bli billigare", "För att rikta blicken mot det viktiga", "För att dölja att det är en bild"], r: 1,
      forklaring: "Beskärning är ett val. Att visa bara händerna gör att vi tittar på arbetet och glömmer resten av rummet." },
    { niva: 3, ritning: "funktion",
      fraga: "Samma bild på en katt kan stå i en tidning och i en annons. Vad menas med bildens funktion?",
      alt: ["Hur många färger den har", "Hur stor filen är", "Vad bilden används till"], r: 2,
      forklaring: "Bildens funktion är dess uppgift i sammanhanget: att informera, sälja, väcka känslor eller lära ut. Samma bild kan ha olika funktion på olika ställen." }
  ];

  U.forEach(function (u, i) { u.nr = i + 1; });

  window.BLICKFANG = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Nästan. Titta på bilden en gång till.",
    FEL2: "Titta, nu lyser rätt svar.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan läsa bilder."
  };
})();
