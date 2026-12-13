/*
  Cursus: Veiligheid en milieu (3EMT)
  ------------------------------------------------------------
  Zo pas je dit bestand aan:
  - Elk hoofdstuk heeft "flashcards" (voor/achter) en "vragen".
  - Soorten vragen:
      meerkeuze : { type: "meerkeuze", vraag: "...", opties: ["A","B","C"], juist: 0, uitleg: "..." }
                  (juist = nummer van het juiste antwoord, tellen vanaf 0)
      invul     : { type: "invul", zin: "Tekst met [antwoord] op de plaats van het gat." }
                  (meerdere goede antwoorden: [geel/groen|groengeel])
      volgorde  : { type: "volgorde", vraag: "...", items: ["eerste","tweede","derde"] }
                  (zet de items in de JUISTE volgorde, de app husselt ze zelf)
      koppel    : { type: "koppel", vraag: "...", paren: [["links","rechts"], ...] }
  - Een afbeelding toevoegen: img: "img/vm/naam.jpg"
  - Zet examen: true bij een vraag om ze ook in de Examentraining te tonen.
  - Let op komma's en aanhalingstekens. Elke regel binnen een lijst eindigt met een komma.
*/
window.CURSUSSEN = window.CURSUSSEN || [];
window.CURSUSSEN.push({
  id: "veiligheid-en-milieu",
  titel: "Veiligheid en milieu",
  kleur: "#1f8a4c",
  hoofdstukken: [
    {
      id: "werkplek",
      titel: "1. Een veilige en zuivere werkplek",
      flashcards: [
        { voor: "Wat bepaalt naast de situatie en het soort werk ook de veiligheid?", achter: "Je eigen gedrag." },
        { voor: "Veiligheidsregel: wat doe je vóór je aan een elektrische installatie werkt?", achter: "Nagaan of de spanning uit is." },
        { voor: "Veiligheidsregel: wat doe je vóór je de spanning aanschakelt?", achter: "Je schakeling controleren en toelating vragen aan de leerkracht." },
        { voor: "Waar moet je altijd van weten waar hij zit?", achter: "De hoofdschakelaar." },
        { voor: "Wat doe je met iets dat je laat vallen?", achter: "Onmiddellijk opruimen." },
        { voor: "Noem 3 arbeidshygiëneregels.", achter: "Propere werkkledij, niet eten of drinken in de werkruimte, geen etenswaren laten rondslingeren (en materiaal en gereedschap onmiddellijk opruimen)." },
        { voor: "Welke soorten afval sorteren we in de werkruimte?", achter: "Papier en karton, koper, metalen, restafval, PVC en lege batterijen." }
      ],
      vragen: [
        { type: "invul", zin: "Niet alleen de situatie of het soort werk bepalen de veiligheid, ook je eigen [gedrag] speelt een belangrijke rol." },
        { type: "meerkeuze", vraag: "Wat doe je vóór je de spanning aanschakelt?", opties: ["Meteen aanschakelen als je klaar bent", "Je schakeling controleren en toelating vragen aan de leerkracht", "Een medeleerling laten aanschakelen", "De hoofdschakelaar uitzetten"], juist: 1, uitleg: "Eerst controleren op onveilige elementen, dan toelating vragen aan de leerkracht." },
        { type: "meerkeuze", vraag: "Welke regel is GEEN veiligheidsregel uit de cursus?", opties: ["Werk nooit onder spanning, tenzij het niet anders kan", "Trek stekkers op de goede manier uit het stopcontact", "Werk zo snel mogelijk, dan ben je minder lang in gevaar", "Weet steeds waar de hoofdschakelaar zit"], juist: 2, uitleg: "Snel werken maakt het juist onveiliger. Eerst denken, dan doen." },
        { type: "meerkeuze", vraag: "Je twijfelt of iets veilig is. Wat doe je?", opties: ["Gewoon doorwerken", "Een verantwoordelijke raadplegen", "Het aan een medeleerling vragen en doen wat die zegt", "Stoppen en naar huis gaan"], juist: 1, uitleg: "Bij twijfel raadpleeg je een verantwoordelijke." },
        { type: "invul", zin: "Zorg ervoor dat niemand kan [struikelen] over draden, kabels en buizen." },
        { type: "meerkeuze", vraag: "Welke afvalsoort wordt NIET apart gesorteerd in de werkruimte?", opties: ["Koper", "PVC", "Glas", "Lege batterijen"], juist: 2, uitleg: "In de werkruimte sorteren we papier en karton, koper, metalen, restafval, PVC en lege batterijen." },
        { type: "meerkeuze", vraag: "Mag je eten en drinken in de werkruimte?", opties: ["Ja, als je voorzichtig bent", "Nee", "Alleen water", "Alleen tijdens de pauze"], juist: 1, uitleg: "Eet en drink niet in de werkruimte. Dat is een arbeidshygiëneregel." }
      ]
    },
    {
      id: "gevaren",
      titel: "2. Gevaren van elektrische energie",
      flashcards: [
        { voor: "Ongeveer 80% van de ongevallen is te wijten aan…", achter: "Onvoorzichtigheid of het niet naleven van de veiligheidsvoorschriften." },
        { voor: "Waarom is elektrische energie extra gevaarlijk?", achter: "Spanning en stroom zijn niet zichtbaar." },
        { voor: "Ontploffingsgevaar", achter: "Door elektrische ontlading ontstaan vonken. In ruimten met ontplofbare stoffen kan zo een ontploffing ontstaan.", img: "img/vm/ontploffing.jpg" },
        { voor: "Brandgevaar", achter: "Te lang een te grote stroom door de leidingen: ze worden oververhit en kunnen brand veroorzaken." },
        { voor: "Elektrocutie", achter: "Wie onder spanning staande delen aanraakt, kan zware letsels oplopen of gedood worden.", img: "img/vm/elektrocutie.jpg" },
        { voor: "Wat zijn de 3 doelen van de reglementeringen?", achter: "Ongevallen vermijden, degelijke en bedrijfszekere installaties bekomen, gelijkheid in alle installaties bekomen." }
      ],
      vragen: [
        { type: "invul", zin: "Ongeveer [80]% van de ongevallen is te wijten aan [onvoorzichtigheid] of het niet naleven van de [veiligheidsvoorschriften]." },
        { type: "invul", zin: "Elektrische spanning en stroom zijn niet [zichtbaar]." },
        { type: "koppel", vraag: "Koppel het gevaar aan de juiste uitleg.", paren: [
          ["Ontploffingsgevaar", "Vonken in een ruimte met ontplofbare stoffen"],
          ["Brandgevaar", "Te lang een te grote stroom, leidingen worden oververhit"],
          ["Elektrocutie", "Aanraken van onder spanning staande delen"]
        ] },
        { type: "meerkeuze", vraag: "Hoe kan je geëlektrocuteerd worden?", opties: ["Alleen door twee geleiders tegelijk aan te raken", "Door twee geleiders aan te raken, of één geleider aan te raken terwijl je niet geïsoleerd bent t.o.v. de aarding", "Alleen bij hoogspanning", "Alleen als je natte handen hebt"], juist: 1 },
        { type: "meerkeuze", vraag: "Welk gevaar ontstaat als er te lang een te grote stroom door een leiding vloeit?", opties: ["Ontploffingsgevaar", "Brandgevaar", "Elektrocutie", "Geen gevaar"], juist: 1 },
        { type: "invul", zin: "Doelen van de reglementering: [ongevallen] vermijden, degelijke en [bedrijfszekere] installaties bekomen en [gelijkheid] in alle installaties bekomen." },
        { type: "invul", examen: true, zin: "De 3 gevaren van elektrische energie voor de omgeving zijn [ontploffingsgevaar|ontploffing], [brandgevaar|brand] en [elektrocutie]." }
      ]
    },
    {
      id: "signalisatie",
      titel: "3. Veiligheidssignalisatie",
      flashcards: [
        { voor: "Reddingstekens: vorm en kleur?", achter: "Rechthoekig, wit symbool op een groene achtergrond.", img: "img/vm/eerste-hulp.jpg" },
        { voor: "Gebodstekens: vorm en kleur?", achter: "Rond, wit symbool op een blauwe achtergrond. Ze tonen welke persoonlijke beschermingsmiddelen je moet dragen.", img: "img/vm/helm.jpg" },
        { voor: "Verbodstekens: vorm en kleur?", achter: "Rond, zwart symbool op een witte achtergrond, met een rode boord en een rode diagonale streep (AREI art. 262).", img: "img/vm/verboden-roken.png" },
        { voor: "Waarschuwingstekens: vorm en kleur?", achter: "Driehoekig, zwart symbool op een gele achtergrond, met een zwarte boord (AREI art. 261).", img: "img/vm/elektrische-spanning.jpg" },
        { voor: "Veiligheidshelm: wanneer en onderhoud?", achter: "Om je hoofd te beschermen tegen een klap of vallende stukken. Bij barstjes vervangen.", img: "img/vm/helm.jpg" },
        { voor: "Oogbescherming: wanneer en onderhoud?", achter: "Tegen spatten en spaanders. Een zwaar bekraste bril direct vervangen.", img: "img/vm/oogbescherming.jpg" },
        { voor: "Gehoorbescherming: wanneer en onderhoud?", achter: "Als je aan machines werkt (vanaf 90 dB). Ophangen aan een beugel.", img: "img/vm/gehoorbescherming.jpg" },
        { voor: "Veiligheidshandschoen: wanneer en onderhoud?", achter: "Tegen brand-, snij- en prikwonden en elektrocutie. Versleten = vervangen.", img: "img/vm/handschoenen.jpg" },
        { voor: "Veiligheidsschoen: wanneer en onderhoud?", achter: "Bij zware voorwerpen of als je in scherpe voorwerpen kan trappen. Geleidende stoffen verwijderen.", img: "img/vm/veiligheidsschoenen.jpg" },
        { voor: "Noem 4 veiligheidstoestellen in de werkruimte.", achter: "Verdeelkast met lijn- en personenbeveiliging, stopcontacten met kinderbeveiliging, nooduitgang, brandblusapparaten, noodverlichting, noodstop." }
      ],
      vragen: [
        { type: "koppel", vraag: "Koppel de soort teken aan de juiste kleur.", paren: [
          ["Reddingsteken", "Groen"], ["Gebodsteken", "Blauw"], ["Verbodsteken", "Rood"], ["Waarschuwingsteken", "Zwart en geel"]
        ] },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/eerste-hulp.jpg", opties: ["Eerste hulp", "Apotheek", "Nooduitgang", "Verboden toegang"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/uitgang.jpg", opties: ["Verboden voor voetgangers", "De plaats en richting van de uitgang", "Eerste hulp", "Hangende lasten"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/te-volgen-richting.jpg", opties: ["De te volgen richting", "Eerste hulp", "Geen drinkwater", "Gevaar elektrische spanning"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat moet je dragen bij dit teken?", img: "img/vm/oogbescherming.jpg", opties: ["Veiligheidshelm", "Oogbescherming", "Gehoorbescherming", "Veiligheidshandschoenen"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat moet je dragen bij dit teken?", img: "img/vm/gehoorbescherming.jpg", opties: ["Gehoorbescherming", "Veiligheidshelm", "Oogbescherming", "Mondmasker"], juist: 0, uitleg: "Gehoorbescherming draag je als je aan machines werkt, vanaf 90 dB." },
        { type: "meerkeuze", vraag: "Wat moet je dragen bij dit teken?", img: "img/vm/handschoenen.jpg", opties: ["Veiligheidsschoenen", "Veiligheidshandschoenen", "Oogbescherming", "Veiligheidshelm"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat moet je dragen bij dit teken?", img: "img/vm/veiligheidsschoenen.jpg", opties: ["Veiligheidsschoenen", "Laarzen", "Veiligheidshandschoenen", "Gehoorbescherming"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/verboden-roken.png", opties: ["Verboden te roken", "Vuur, open vlam en roken verboden", "Ontvlambaar", "Geen drinkwater"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/vuur-open-vlam.png", opties: ["Verboden te roken", "Vuur, open vlam en roken verboden", "Verboden met water te blussen", "Ontvlambaar"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/niet-blussen-met-water.png", opties: ["Geen drinkwater", "Verboden met water te blussen", "Vuur, open vlam en roken verboden", "Bijtende stoffen"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/geen-drinkwater.png", opties: ["Geen drinkwater", "Verboden met water te blussen", "Giftige stoffen", "Verboden te roken"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/verboden-voetgangers.png", opties: ["Nooduitgang", "Verboden voor voetgangers", "Transportvoertuigen", "De te volgen richting"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/elektrische-spanning.jpg", opties: ["Gevaar elektrische spanning", "Laserstraal", "Radioactieve stoffen", "Ontplofbare stoffen"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/hangende-lasten.jpg", opties: ["Transportvoertuigen", "Hangende lasten", "Giftige stoffen", "Ontvlambaar"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/transportvoertuigen.jpg", opties: ["Transportvoertuigen", "Hangende lasten", "Verboden voor voetgangers", "Laserstraal"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/laserstraal.jpg", opties: ["Radioactieve stoffen", "Gevaar elektrische spanning", "Laserstraal", "Ontplofbare stoffen"], juist: 2 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/ontvlambaar.jpg", opties: ["Ontplofbare stoffen", "Ontvlambaar", "Bijtende stoffen", "Vuur, open vlam en roken verboden"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/ontplofbaar.jpg", opties: ["Ontplofbare stoffen", "Ontvlambaar", "Radioactieve stoffen", "Giftige stoffen"], juist: 0 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/giftig.jpg", opties: ["Bijtende stoffen", "Giftige stoffen", "Radioactieve stoffen", "Geen drinkwater"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/bijtend.jpg", opties: ["Giftige stoffen", "Ontvlambaar", "Bijtende stoffen", "Verboden met water te blussen"], juist: 2 },
        { type: "meerkeuze", vraag: "Wat betekent dit teken?", img: "img/vm/radioactief.jpg", opties: ["Laserstraal", "Radioactieve stoffen", "Gevaar elektrische spanning", "Ontplofbare stoffen"], juist: 1 },
        { type: "invul", zin: "Verbodstekens zijn [rond] met een [zwart] symbool op een [witte|wit] achtergrond, met een rode boord en een rode diagonale streep." },
        { type: "invul", zin: "Waarschuwingstekens zijn [driehoekig] met een zwart symbool op een [gele|geel] achtergrond." },
        { type: "invul", zin: "Gebodstekens duiden aan welke [persoonlijke] beschermingsmiddelen [moeten] gedragen worden." },
        { type: "meerkeuze", vraag: "Vanaf hoeveel decibel draag je gehoorbescherming?", opties: ["50 dB", "70 dB", "90 dB", "120 dB"], juist: 2 },
        { type: "meerkeuze", vraag: "In welk artikel van het AREI staan de waarschuwingstekens?", opties: ["Art. 261", "Art. 262", "Art. 279", "Art. 86"], juist: 0, uitleg: "Waarschuwingstekens: AREI art. 261. Verbodstekens: AREI art. 262." },
        { type: "koppel", examen: true, vraag: "Welke VORM heeft het bord?", paren: [["Reddingsteken", "Rechthoekig"], ["Gebodsteken", "Rond (blauw)"], ["Verbodsteken", "Rond (rode boord en streep)"], ["Waarschuwingsteken", "Driehoekig"]] },
        { type: "koppel", examen: true, vraag: "Welke kleur hebben het SYMBOOL en de ACHTERGROND?", paren: [["Reddingsteken", "Wit symbool op groen"], ["Gebodsteken", "Wit symbool op blauw"], ["Verbodsteken", "Zwart symbool op wit"], ["Waarschuwingsteken", "Zwart symbool op geel"]] },
        { type: "invul", examen: true, zin: "Reddingsteken: vorm [rechthoekig|rechthoek], symbool [wit], achtergrond [groen]." },
        { type: "invul", examen: true, zin: "Gebodsteken: vorm [rond], symbool [wit], achtergrond [blauw]." },
        { type: "invul", examen: true, zin: "Verbodsteken: vorm [rond], symbool [zwart], achtergrond [wit]." },
        { type: "invul", examen: true, zin: "Waarschuwingsteken: vorm [driehoekig|driehoek], symbool [zwart], achtergrond [geel]." }
      ]
    },
    {
      id: "ehbo",
      titel: "4-5. EHBO en EHBO bij elektrocutie",
      flashcards: [
        { voor: "Waar staat EHBO voor?", achter: "Eerste Hulp Bij Ongevallen." },
        { voor: "De 6 principes van eerste hulp", achter: "1. Blijf rustig in noodsituaties\n2. Vermijd besmetting\n3. Handel als eerstehulpverlener\n4. Zorg voor het comfort van het slachtoffer\n5. Troost het slachtoffer\n6. Houd rekening met emotionele reacties nadien" },
        { voor: "De 4 stappen van eerste hulp", achter: "A. Zorg voor veiligheid\nB. Beoordeel de toestand van het slachtoffer\nC. Raadpleeg gespecialiseerde hulp\nD. Verleen verdere eerste hulp" },
        { voor: "Stap A: voor wie zorg je voor veiligheid?", achter: "Voor jezelf, het slachtoffer en de omstaanders." },
        { voor: "Stap B: wat controleer je?", achter: "Het bewustzijn en de ademhaling." },
        { voor: "Stap C: welk nummer bel je en wat zeg je?", achter: "112. Waar? Wat? Wie?", img: "img/vm/112.jpg" },
        { voor: "Elektrocutie: het slachtoffer raakt de spanning nog. Wat eerst?", achter: "De spanning uitschakelen vóór je het slachtoffer aanraakt. Lukt dat niet: geleiders of slachtoffer verwijderen terwijl je zelf goed geïsoleerd bent.", img: "img/vm/elektrocutie-2.jpg" },
        { voor: "Elektrocutie: bewusteloos maar ademt?", achter: "In de veiligheidsligging leggen, luchtwegen vrij houden." },
        { voor: "Elektrocutie: ademt niet meer?", achter: "Onmiddellijk kunstmatige beademing toepassen." },
        { voor: "Elektrocutie: geen hartslag meer?", achter: "Onmiddellijk hartmassage en kunstmatige beademing (door een bevoegd helper). Niet stoppen voor de geneesheer er is." }
      ],
      vragen: [
        { type: "invul", zin: "EHBO betekent [Eerste] [Hulp] [Bij] [Ongevallen]." },
        { type: "volgorde", vraag: "Zet de 6 principes van eerste hulp in de juiste volgorde.", items: ["Blijf rustig in noodsituaties", "Vermijd besmetting", "Handel als eerstehulpverlener", "Zorg voor het comfort van het slachtoffer", "Troost het slachtoffer", "Houd rekening met emotionele reacties nadien"] },
        { type: "volgorde", vraag: "Zet de 4 stappen van eerste hulp in de juiste volgorde.", items: ["Zorg voor veiligheid", "Beoordeel de toestand van het slachtoffer", "Raadpleeg gespecialiseerde hulp", "Verleen verdere eerste hulp"] },
        { type: "meerkeuze", vraag: "Welk principe van eerste hulp hoort bij deze tekening?", img: "img/vm/p2-besmetting.jpg", opties: ["Vermijd besmetting", "Troost het slachtoffer", "Blijf rustig in noodsituaties", "Zorg voor het comfort van het slachtoffer"], juist: 0 },
        { type: "meerkeuze", vraag: "Welk principe van eerste hulp hoort bij deze tekening?", img: "img/vm/p5-troost.jpg", opties: ["Handel als eerstehulpverlener", "Troost het slachtoffer", "Vermijd besmetting", "Houd rekening met emotionele reacties nadien"], juist: 1 },
        { type: "meerkeuze", vraag: "Welk noodnummer bel je voor gespecialiseerde hulp?", opties: ["100", "101", "112", "1207"], juist: 2, uitleg: "112 is het Europese noodnummer. Zeg waar het is, wat er gebeurd is en wie je bent." },
        { type: "meerkeuze", vraag: "Bij stap B (beoordeel de toestand) controleer je…", opties: ["De hartslag en de temperatuur", "Het bewustzijn en de ademhaling", "Of er getuigen zijn", "Of de spanning uit is"], juist: 1 },
        { type: "meerkeuze", vraag: "Iemand raakt nog een onder spanning staande geleider. Wat doe je EERST?", opties: ["Het slachtoffer wegtrekken met je handen", "De spanning uitschakelen", "112 bellen", "Kunstmatige beademing geven"], juist: 1, uitleg: "Eerst de spanning uitschakelen. Anders word je zelf ook geëlektrocuteerd." },
        { type: "invul", zin: "Kan je de spanning niet uitschakelen, zorg er dan voor dat je goed [geïsoleerd|geisoleerd] bent voor je het slachtoffer of de geleiders verwijdert." },
        { type: "meerkeuze", vraag: "Het slachtoffer is bewusteloos maar ademt. Wat doe je?", opties: ["Hartmassage geven", "In de veiligheidsligging leggen en luchtwegen vrij houden", "Rechtop zetten", "Water laten drinken"], juist: 1 },
        { type: "invul", zin: "Als de hartslag niet meer voelbaar is: onmiddellijk de [hartmassage] en de kunstmatige [beademing] toepassen." },
        { type: "invul", examen: true, zin: "Stap A: zorg voor [veiligheid]. Stap B: beoordeel de [toestand] van het slachtoffer. Stap C: raadpleeg [gespecialiseerde] hulp. Stap D: verleen verdere [eerste hulp]." },
        { type: "invul", examen: true, zin: "Als je 112 belt, krijg je 3 vragen: [Waar|Waar?], [Wat|Wat?] en [Wie|Wie?]." },
        { type: "invul", examen: true, zin: "Een slachtoffer van elektrocutie staat nog in contact met de elektriciteit. Het eerste wat je MOET doen: de spanning [uitschakelen|afzetten|onderbreken]." },
        { type: "meerkeuze", examen: true, vraag: "Waar of niet waar? Bij elektrocutie gebruik je een isolerend voorwerp om het slachtoffer los te trekken (als je de spanning niet kan uitschakelen).", opties: ["Waar", "Niet waar"], juist: 0, uitleg: "Zorg dat je zelf goed geïsoleerd bent, anders word je ook geëlektrocuteerd." },
        { type: "meerkeuze", examen: true, vraag: "Waar of niet waar? Bij elektrocutie zorg je dat de stroom ingeschakeld blijft.", opties: ["Waar", "Niet waar"], juist: 1, uitleg: "Je schakelt de spanning eerst UIT." },
        { type: "meerkeuze", examen: true, vraag: "Waar of niet waar? Bij een snijwonde dek je de wonde af met een steriel kompres of een pleister.", opties: ["Waar", "Niet waar"], juist: 0 },
        { type: "meerkeuze", examen: true, vraag: "Waar of niet waar? Bij een brandwonde wrijf je in de wonde om het vuil te verwijderen.", opties: ["Waar", "Niet waar"], juist: 1, uitleg: "Nooit wrijven in een brandwonde. Koel ze met lauw stromend water." }
      ]
    },
    {
      id: "reglementering",
      titel: "6-7. Reglementering en kwaliteitsmerk",
      flashcards: [
        { voor: "ARAB", achter: "Algemeen Reglement voor de Arbeidsbescherming: de basiswet voor veiligheid en gezondheid op het werk." },
        { voor: "TR", achter: "Technisch Reglement: waaraan een installatie voor laagspanning moet voldoen." },
        { voor: "AREI", achter: "Algemeen Reglement op de Elektrische Installaties. Geldt voor alle nieuwe installaties en renovaties na mei 1981. 279 artikelen in 6 hoofdstukken.", img: "img/vm/arei.jpg" },
        { voor: "Wat bepalen de stroomleveranciers?", achter: "Zaken om een aansluiting te bekomen, bv. kleur van de geleiders, soort verdeelnet, type meterkast." },
        { voor: "Doel van een kwaliteitsmerk?", achter: "De degelijkheid en de veiligheid van de gebruikte materialen waarborgen." },
        { voor: "Welke 3 soorten proeven ondergaan materialen voor het kwaliteitsmerk?", achter: "Elektrische proeven, mechanische proeven en warmteproeven." },
        { voor: "CEBEC", achter: "Comité Electrotechnique Belge: het Belgische kwaliteitsmerk.", img: "img/vm/cebec.jpg" },
        { voor: "Mag een stekker met alleen randaarding (Duits merk) in België?", achter: "Nee. Onze wetgeving verplicht penaarding." },
        { voor: "Belgisch kwaliteitsmerk bij toestellen: wat staat erop?", achter: "Het nummer van de fabrikant (bv. Vinckier), CEBEC (Comité Electrotechnique Belge) en het jaar van goedkeuring.", img: "img/vm/cebec.jpg" }
      ],
      vragen: [
        { type: "koppel", vraag: "Koppel de afkorting aan de betekenis.", paren: [
          ["ARAB", "Algemeen Reglement voor de Arbeidsbescherming"],
          ["TR", "Technisch Reglement"],
          ["AREI", "Algemeen Reglement op de Elektrische Installaties"],
          ["CEBEC", "Comité Electrotechnique Belge"]
        ] },
        { type: "meerkeuze", vraag: "Vanaf wanneer moeten nieuwe installaties en renovaties aan het AREI voldoen?", opties: ["Januari 1970", "Mei 1981", "Juni 2020", "Januari 2000"], juist: 1 },
        { type: "meerkeuze", vraag: "Hoeveel artikelen telt het AREI (volgens de cursus)?", opties: ["62", "112", "279", "1000"], juist: 2 },
        { type: "meerkeuze", vraag: "Welk reglement is de basiswet voor veiligheid en gezondheid op het werk?", opties: ["AREI", "ARAB", "TR", "CEBEC"], juist: 1 },
        { type: "koppel", vraag: "Koppel de proef aan wat er getest wordt.", paren: [
          ["Elektrische proeven", "Spanningsproeven, langdurige proeven en overbelastingsproeven"],
          ["Mechanische proeven", "Duurzaamheid en weerstand tegen schokken"],
          ["Warmteproeven", "Temperatuur bij normaal gebruik en isolatiematerialen"]
        ] },
        { type: "invul", zin: "Het doel van een kwaliteitsmerk is de [degelijkheid] en de [veiligheid] van de gebruikte materialen te waarborgen." },
        { type: "meerkeuze", vraag: "Wat gebeurt er als gekeurd materiaal later niet meer voldoet?", opties: ["Niets", "Het wordt uit de handel genomen", "Het krijgt een tweede keuring", "Het mag nog 5 jaar verkocht worden"], juist: 1 },
        { type: "meerkeuze", vraag: "Een stekker heeft enkel een Duits kwaliteitsmerk en randaarding. Mag je die in België gebruiken?", opties: ["Ja", "Nee, onze wetgeving verplicht penaarding", "Ja, als hij CE heeft", "Alleen in droge ruimtes"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat staat er op het Belgisch kwaliteitsmerk van een toestel?", opties: ["Nummer van de fabrikant, CEBEC en jaar van goedkeuring", "Alleen de prijs", "Het vermogen en de kleur", "Het adres van de winkel"], juist: 0 },
        { type: "invul", examen: true, zin: "AREI = [Algemeen Reglement op de Elektrische Installaties|Algemeen Reglement op de Elektrische Installatie]" },
        { type: "invul", examen: true, zin: "ARAB = [Algemeen Reglement voor de Arbeidsbescherming|Algemeen Reglement voor Arbeidsbescherming]" },
        { type: "invul", examen: true, zin: "CEBEC = [Comité Electrotechnique Belge|Belgisch Elektrotechnisch Comité]" },
        { type: "invul", examen: true, zin: "Voor een kwaliteitsmerk doet men 3 soorten proeven: [elektrische] proeven, [mechanische] proeven en [warmte|warmteproeven|thermische] proeven." },
        { type: "koppel", examen: true, vraag: "Wat staat er op het Belgisch kwaliteitsmerk bij toestellen?", img: "img/vm/cebec.jpg", paren: [["Bovenaan", "Nummer van de fabrikant (bv. Vinckier)"], ["In het midden", "CEBEC: Comité Electrotechnique Belge"], ["Onderaan", "Jaar van goedkeuring"]] }
      ]
    },
    {
      id: "gouden-acht",
      titel: "8. De gouden acht",
      flashcards: [
        { voor: "Gouden acht – stap 1", achter: "Bereid de werkzaamheden goed voor.", img: "img/vm/g1-voorbereiden.jpg" },
        { voor: "Gouden acht – stap 2", achter: "Scheid de elektrische installatie.", img: "img/vm/g2-scheiden.jpg" },
        { voor: "Gouden acht – stap 3", achter: "Voorkom herinschakeling.", img: "img/vm/g3-herinschakeling.jpg" },
        { voor: "Gouden acht – stap 4", achter: "Controleer de afwezigheid van spanning.", img: "img/vm/g4-controleren.jpg" },
        { voor: "Gouden acht – stap 5", achter: "Aarden, ontladen en kortsluiten.", img: "img/vm/g5-aarden.jpg" },
        { voor: "Gouden acht – stap 6", achter: "De elektrische installatie afbakenen of afschermen.", img: "img/vm/g6-afbakenen.jpg" },
        { voor: "Gouden acht – stap 7", achter: "De elektrische installatie vrijgeven.", img: "img/vm/g7-vrijgeven.jpg" },
        { voor: "Gouden acht – stap 8", achter: "Onder spanning brengen.", img: "img/vm/g8-onder-spanning.jpg" },
        { voor: "Wat moet je altijd in je gereedschapskoffer hebben?", achter: "Het werkplaatsreglement van de afdeling elektriciteit, samen met je BA4-attest." },
        { voor: "Gouden acht in korte woorden", achter: "1 Voorbereiden\n2 Scheiden\n3 Herinschakelen voorkomen\n4 Meten\n5 Aarden, ontladen en kortsluiten\n6 Afbakenen\n7 Vrijgeven\n8 Onder spanning brengen" }
      ],
      vragen: [
        { type: "volgorde", vraag: "Zet de gouden acht in de juiste volgorde.", items: ["Bereid de werkzaamheden goed voor", "Scheid de elektrische installatie", "Voorkom herinschakeling", "Controleer de afwezigheid van spanning", "Aarden, ontladen en kortsluiten", "Afbakenen of afschermen", "De elektrische installatie vrijgeven", "Onder spanning brengen"] },
        { type: "meerkeuze", vraag: "Welke stap van de gouden acht toont deze tekening?", img: "img/vm/g4-controleren.jpg", opties: ["Controleer de afwezigheid van spanning", "Onder spanning brengen", "Voorkom herinschakeling", "Scheid de elektrische installatie"], juist: 0 },
        { type: "meerkeuze", vraag: "Welke stap van de gouden acht toont deze tekening?", img: "img/vm/g3-herinschakeling.jpg", opties: ["Scheid de elektrische installatie", "Voorkom herinschakeling", "Afbakenen of afschermen", "Vrijgeven"], juist: 1 },
        { type: "meerkeuze", vraag: "Welke stap van de gouden acht toont deze tekening?", img: "img/vm/g5-aarden.jpg", opties: ["Aarden, ontladen en kortsluiten", "Scheid de elektrische installatie", "Onder spanning brengen", "Bereid de werkzaamheden goed voor"], juist: 0 },
        { type: "meerkeuze", vraag: "Welke stap van de gouden acht toont deze tekening?", img: "img/vm/g6-afbakenen.jpg", opties: ["Vrijgeven", "Voorkom herinschakeling", "Afbakenen of afschermen", "Aarden"], juist: 2 },
        { type: "meerkeuze", vraag: "Welke stap komt direct NA 'Voorkom herinschakeling'?", opties: ["Scheid de elektrische installatie", "Controleer de afwezigheid van spanning", "Aarden, ontladen en kortsluiten", "Onder spanning brengen"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat is de LAATSTE stap van de gouden acht?", opties: ["De installatie vrijgeven", "Onder spanning brengen", "Controleer de afwezigheid van spanning", "Bereid de werkzaamheden goed voor"], juist: 1 },
        { type: "invul", zin: "Het werkplaatsreglement moet in je [gereedschapskoffer] zitten, samen met je [BA4]-attest." },
        { type: "volgorde", examen: true, vraag: "Zet de acht gouden stappen (korte namen) in de juiste volgorde.", items: ["Voorbereiden", "Scheiden van de elektrische installatie", "Herinschakelen voorkomen", "Meten", "Aarden, ontladen en kortsluiten", "Afbakenen", "Vrijgeven", "Onder spanning brengen"] },
        { type: "meerkeuze", examen: true, vraag: "Welke stap van de gouden acht is \"Meten\"?", opties: ["Stap 2", "Stap 4", "Stap 6", "Stap 8"], juist: 1, uitleg: "Meten = controleer de afwezigheid van spanning (stap 4)." }
      ]
    }
  ]
});
