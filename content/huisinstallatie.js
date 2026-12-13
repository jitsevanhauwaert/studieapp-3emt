/*
  Cursus: Werkzaamheden in en aan een huisinstallatie (3EMT)
  Zie veiligheid-en-milieu.js voor uitleg over hoe je vragen toevoegt.
*/
window.CURSUSSEN = window.CURSUSSEN || [];
window.CURSUSSEN.push({
  id: "huisinstallatie",
  titel: "Werkzaamheden in en aan een huisinstallatie",
  kleur: "#c2571a",
  hoofdstukken: [
    {
      id: "schemas",
      titel: "1. Soorten schema's en kleurcode",
      flashcards: [
        { voor: "Welke 2 verklarende (theoretische) schema's zijn er?", achter: "Grondschema en principeschema." },
        { voor: "Welke 3 uitvoeringsschema's (praktische) zijn er?", achter: "Bedradingschema, leidingschema en installatieschema." },
        { voor: "Principeschema", achter: "Toont eenvoudig de weg die de stroom volgt. Je ziet de 2 polen van de bron, de verbruikers (onderaan of rechts) en de schakelcontacten, elk met een eigen code." },
        { voor: "Bedradingschema", achter: "Hier teken je de draden in de leiding: waar en hoeveel draden, en aan welke klemmen ze komen. Aftakdozen worden altijd getekend." },
        { voor: "Leidingschema", achter: "Toont welke leidingen je gebruikt, met toestelcodes zoals E (lichtpunt) en S (schakelaar)." },
        { voor: "Installatieschema", achter: "Combinatie van een situatieschema en een leidingschema: toestellen, leidingen en aftakdozen." },
        { voor: "Kleur nulleider", achter: "Blauw (wettelijk verplicht)." },
        { voor: "Kleur beschermgeleider", achter: "Geel/groen (wettelijk verplicht)." },
        { voor: "Kleur lijndraad (afspraak op school)", achter: "Zwart." },
        { voor: "Kleur schakeldraad (afspraak op school)", achter: "Oranje of paars. Verbindt de schakelaar met de lamp." },
        { voor: "Kleur wisseldraad (afspraak op school)", achter: "Rood of bruin. Verbindt twee schakelaars bij een wissel- of kruisschakeling." },
        { voor: "Welk schema is dit?", achter: "Principeschema", img: "img/huis/schema_principe.png" },
        { voor: "Welk schema is dit?", achter: "Bedradingschema", img: "img/huis/schema_bedrading.png" },
        { voor: "Welk schema is dit?", achter: "Leidingschema", img: "img/huis/schema_leiding.png" },
        { voor: "Welk schema is dit?", achter: "Installatieschema", img: "img/huis/schema_installatie.png" }
      ],
      vragen: [
        { type: "koppel", vraag: "Koppel de draad aan de kleur (afspraak op school).", paren: [
          ["Nulleider", "Blauw"], ["Beschermgeleider", "Geel/groen"], ["Lijndraad", "Zwart"], ["Schakeldraad", "Oranje of paars"], ["Wisseldraad", "Rood of bruin"]
        ] },
        { type: "meerkeuze", vraag: "Welke kleuren zijn WETTELIJK verplicht?", opties: ["Alleen zwart voor de lijndraad", "Blauw voor de nulleider en geel/groen voor de beschermgeleider", "Alle kleuren zijn wettelijk vastgelegd", "Geen enkele kleur is verplicht"], juist: 1, uitleg: "De andere kleuren zijn vrij. Op school spreken we ze af om overzicht te houden." },
        { type: "meerkeuze", vraag: "Welk schema is een VERKLAREND schema?", opties: ["Bedradingschema", "Leidingschema", "Principeschema", "Installatieschema"], juist: 2 },
        { type: "meerkeuze", vraag: "Op welk schema teken je de draden IN de leiding, met de klemmen waar ze aankomen?", opties: ["Principeschema", "Bedradingschema", "Grondschema", "Situatieschema"], juist: 1 },
        { type: "meerkeuze", vraag: "Op een leidingschema staat 'E1'. Wat is dat?", opties: ["Een schakelaar", "Een lichtpunt", "Een stopcontact", "Een aftakdoos"], juist: 1, uitleg: "E = lichtpunt, S = schakelaar." },
        { type: "invul", zin: "Een installatieschema is een combinatie van een [situatieschema] en een [leidingschema]." },
        { type: "invul", zin: "De draad tussen de schakelaar en de lamp heet de [schakeldraad]." },
        { type: "meerkeuze", vraag: "Waar teken je de verbruikers bij voorkeur in een principeschema?", opties: ["Bovenaan of links", "Onderaan of rechts", "In het midden", "Maakt niet uit"], juist: 1 },
        { type: "meerkeuze", examen: true, vraag: "Welk schema zie je?", img: "img/huis/schema_principe.png", opties: ["Principeschema", "Bedradingschema", "Leidingschema", "Installatieschema"], juist: 0 },
        { type: "meerkeuze", examen: true, vraag: "Welk schema zie je?", img: "img/huis/schema_bedrading.png", opties: ["Principeschema", "Bedradingschema", "Leidingschema", "Installatieschema"], juist: 1, uitleg: "Je ziet de draden in de leidingen, in kleur, met de aftakdoos." },
        { type: "meerkeuze", examen: true, vraag: "Welk schema zie je?", img: "img/huis/schema_leiding.png", opties: ["Principeschema", "Bedradingschema", "Leidingschema", "Installatieschema"], juist: 2, uitleg: "Eenlijnige symbolen, met het aantal draden per leiding (2+Pe, 2) en toestelcodes E1 en S1." },
        { type: "meerkeuze", examen: true, vraag: "Welk schema zie je?", img: "img/huis/schema_installatie.png", opties: ["Principeschema", "Bedradingschema", "Leidingschema", "Installatieschema"], juist: 3, uitleg: "De toestellen en leidingen zijn getekend op het grondplan van de ruimte." }
      ]
    },
    {
      id: "symbolen",
      titel: "2. Symbolen en de schakelaar",
      flashcards: [
        { voor: "Wanneer gebruik je meerlijnige symbolen?", achter: "In het principeschema en het bedradingschema." },
        { voor: "Wanneer gebruik je eenlijnige symbolen?", achter: "In het leidingschema en het installatieschema." },
        { voor: "Enkelpolige schakelaar", achter: "2 klemmen, 1 bediening.", img: "img/huis/e1_enkelpolig.png" },
        { voor: "Dubbelpolige schakelaar", achter: "4 klemmen, 1 bediening.", img: "img/huis/e1_dubbelpolig.png" },
        { voor: "Dubbele aansteking", achter: "3 klemmen, 2 bedieningen.", img: "img/huis/e1_dubbele-aansteking.png" },
        { voor: "Wisselschakelaar", achter: "3 klemmen, 1 bediening.", img: "img/huis/e1_wissel.png" },
        { voor: "Welke technische gegevens staan op een schakelaar?", achter: "Kwaliteitsmerk (CEBEC), nominale stroom (bv. 10 A), nominale spanning (bv. 230 V), referentienummer en aanduiding van de klemmen." },
        { voor: "Waaraan let je bij het monteren van een schakelaar?", achter: "Hij zit recht, alle gegevens zijn leesbaar en hij zit in het midden van de inwerkdoos." },
        { voor: "Uit welke delen bestaat het meerlijnig basissymbool van een schakelaar?", achter: "Toestelcode (S1), aansluitklemmen, schakeldeel, mechanisch gedeelte, bedieningssysteem en blokkeersysteem.", imgAchter: "img/huis/basissymbool.png" },
        { voor: "Referentienummers van de lichtschakelaars", achter: "1 = enkelpolig\n2 = dubbelpolig\n5 = dubbele aansteking\n6 = wissel" }
      ],
      vragen: [
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit eenlijnig symbool?", img: "img/huis/e1_dubbelpolig.png", opties: ["Enkelpolige schakelaar", "Dubbelpolige schakelaar", "Dubbele aansteking", "Wisselschakelaar"], juist: 1 },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit eenlijnig symbool?", img: "img/huis/e1_wissel.png", opties: ["Enkelpolige schakelaar", "Dubbelpolige schakelaar", "Dubbele aansteking", "Wisselschakelaar"], juist: 3 },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit eenlijnig symbool?", img: "img/huis/e1_dubbele-aansteking.png", opties: ["Wisselschakelaar", "Dubbele aansteking", "Enkelpolige schakelaar", "Dubbelpolige schakelaar"], juist: 1 },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit eenlijnig symbool?", img: "img/huis/e1_enkelpolig.png", opties: ["Enkelpolige schakelaar", "Wisselschakelaar", "Dubbelpolige schakelaar", "Dubbele aansteking"], juist: 0 },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit meerlijnig symbool?", img: "img/huis/em_dubbelpolig.png", opties: ["Enkelpolige schakelaar", "Dubbelpolige schakelaar", "Dubbele aansteking", "Wisselschakelaar"], juist: 1 },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit meerlijnig symbool?", img: "img/huis/em_wissel.png", opties: ["Dubbele aansteking", "Enkelpolige schakelaar", "Wisselschakelaar", "Dubbelpolige schakelaar"], juist: 2 },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft dit meerlijnig symbool?", img: "img/huis/em_dubbele-aansteking.png", opties: ["Dubbele aansteking", "Wisselschakelaar", "Dubbelpolige schakelaar", "Enkelpolige schakelaar"], juist: 0 },
        { type: "koppel", vraag: "Koppel de schakelaar aan het aantal klemmen.", paren: [
          ["Enkelpolige schakelaar", "2 klemmen"], ["Dubbelpolige schakelaar", "4 klemmen"], ["Dubbele aansteking of wisselschakelaar", "3 klemmen"]
        ] },
        { type: "meerkeuze", vraag: "Welke schakelaar heeft 2 bedieningen?", opties: ["Enkelpolige", "Dubbelpolige", "Dubbele aansteking", "Wisselschakelaar"], juist: 2 },
        { type: "meerkeuze", vraag: "In welk schema gebruik je het EENLIJNIG symbool?", opties: ["Principeschema", "Bedradingschema", "Leidingschema", "Geen enkel"], juist: 2 },
        { type: "invul", zin: "Op een schakelaar vind je bv. het kwaliteitsmerk [CEBEC], de nominale stroom bv. [10] A en de nominale spanning bv. [230] V." },
        { type: "meerkeuze", vraag: "Waarom kan een schakelaar beschadigd raken bij het onderbreken van de stroom?", opties: ["Door een vonk die de contacten inbrandt", "Door vocht", "Door te weinig stroom", "Door de kleur van de draden"], juist: 0 },
        { type: "invul", examen: true, zin: "Het meerlijnig basissymbool van een schakelaar bestaat uit: de [toestelcode], de [aansluitklemmen], het [schakeldeel], het [mechanisch gedeelte|mechanische gedeelte], het [bedieningssysteem] en het [blokkeersysteem]." },
        { type: "koppel", examen: true, vraag: "Koppel het referentienummer aan de schakelaar.", paren: [["1", "Enkelpolige schakelaar"], ["2", "Dubbelpolige schakelaar"], ["5", "Dubbele aansteking"], ["6", "Wisselschakelaar"]] },
        { type: "invul", examen: true, zin: "Het referentienummer van een wisselschakelaar is [6]." },
        { type: "meerkeuze", examen: true, vraag: "Welke schakelaars hebben 3 aansluitklemmen?", opties: ["Enkelpolige en dubbelpolige", "Dubbele aansteking en wisselschakelaar", "Alleen de wisselschakelaar", "Dubbelpolige en wisselschakelaar"], juist: 1 },
        { type: "meerkeuze", examen: true, vraag: "Welke schakelaar heeft 4 aansluitklemmen?", opties: ["Enkelpolige", "Dubbelpolige", "Dubbele aansteking", "Wisselschakelaar"], juist: 1 },
        { type: "invul", examen: true, zin: "3 technische gegevens op een schakelaar: het kwaliteitsmerk [CEBEC], de nominale [stroom|bedrijfsstroom] en de nominale [spanning|bedrijfsspanning]." }
      ]
    },
    {
      id: "lichtschakelingen",
      titel: "3. Basislichtschakelingen",
      flashcards: [
        { voor: "Enkelpolige schakeling: doel?", achter: "Eén of meerdere lichtpunten vanop één plaats bedienen in droge ruimtes (bv. WC)." },
        { voor: "Dubbelpolige schakeling: doel?", achter: "Eén of meerdere lichtpunten vanop één plaats bedienen in vochtige ruimtes (bv. badkamer)." },
        { voor: "Dubbele aansteking: doel?", achter: "Vanop één plaats twee lichtpunten (afzonderlijk) bedienen in droge ruimtes. Het zijn twee enkelpolige schakelaars in één behuizing." },
        { voor: "Wisselschakeling: doel?", achter: "Vanop twee plaatsen één of meerdere lichtpunten bedienen in droge ruimtes (bv. slaapkamer, kamer met twee deuren)." },
        { voor: "Minimum draaddoorsnede en maximum automaat bij een lichtschakeling?", achter: "1,5 mm² en maximum 16 A." },
        { voor: "2 lampen die tegelijk op volle sterkte branden: hoe aansluiten?", achter: "Parallel." },
        { voor: "Welke draden gaan altijd naar een lichtpunt?", achter: "Schakeldraad, nulleider (blauw) en beschermgeleider (geel/groen): 2+PE." },
        { voor: "Tekenen op het examen: waar let je op?", achter: "Lat gebruiken, rechte lijnen die aansluiten, haaks en evenwijdig, juiste kleuren, klemnummers, coderingen (S1, E1, F1), alle aftakkingen, het leidingschema volgen en alle gevraagde schema's tekenen." },
        { voor: "Beveiliging van een lichtkring: smeltveiligheid of automaat?", achter: "Smeltveiligheid: 10 A.\nAutomaat: 16 A." }
      ],
      vragen: [
        { type: "meerkeuze", vraag: "Je wil in een badkamer het licht bedienen vanop één plaats. Welke schakeling?", opties: ["Enkelpolige", "Dubbelpolige", "Dubbele aansteking", "Wisselschakeling"], juist: 1, uitleg: "In vochtige ruimtes is de dubbelpolige schakeling aanbevolen." },
        { type: "meerkeuze", vraag: "Een slaapkamer met het licht te bedienen bij de deur én bij het bed. Welke schakeling?", opties: ["Enkelpolige", "Dubbelpolige", "Dubbele aansteking", "Wisselschakeling"], juist: 3 },
        { type: "meerkeuze", vraag: "Een WC met één lichtpunt. Welke schakeling?", opties: ["Enkelpolige", "Wisselschakeling", "Dubbele aansteking", "Dubbelpolige"], juist: 0 },
        { type: "meerkeuze", vraag: "Een zithoek met twee lampen die je apart wil bedienen vanop één plaats. Welke schakeling?", opties: ["Wisselschakeling", "Enkelpolige", "Dubbele aansteking", "Dubbelpolige"], juist: 2 },
        { type: "koppel", vraag: "Koppel de schakeling aan de typische ruimte.", paren: [
          ["Enkelpolige", "WC (droog, één deur)"], ["Dubbelpolige", "Badkamer (vochtig)"], ["Dubbele aansteking", "Lokaal met twee lichtpunten"], ["Wisselschakeling", "Kamer met twee deuren"]
        ] },
        { type: "invul", zin: "Een dubbele aansteking is een samenstelling van twee [enkelpolige] schakelaars in één behuizing." },
        { type: "invul", zin: "Met een wisselschakeling bedien je lichtpunten vanop [twee|2] verschillende plaatsen." },
        { type: "meerkeuze", vraag: "Welke schakelaar zie je op deze foto?", img: "img/huis/foto_dubbele-aansteking.png", opties: ["Enkelpolige schakelaar", "Dubbele aansteking", "Wisselschakelaar", "Dubbelpolige schakelaar"], juist: 1, uitleg: "Je herkent ze aan de twee bedieningstoetsen." },
        { type: "invul", examen: true, zin: "Met een dubbele aansteking kan je van op [1|één|een] plaats [2|twee] verschillende lichtpunten [afzonderlijk|apart] bedienen in [droge] ruimtes." },
        { type: "meerkeuze", examen: true, vraag: "Welke draaddoorsnede gebruik je minimum voor een lichtschakeling?", opties: ["0,75 mm²", "1 mm²", "1,5 mm²", "2 mm²"], juist: 2 },
        { type: "meerkeuze", examen: true, vraag: "Een automaat die een lichtschakeling beveiligt, mag maximum … zijn.", opties: ["10 A", "16 A", "20 A", "25 A"], juist: 1 },
        { type: "meerkeuze", examen: true, vraag: "Hoe sluit je 2 lampen aan die tegelijk op volle lichtsterkte moeten branden?", opties: ["In serie", "Parallel", "Gemengd", "Om het even"], juist: 1, uitleg: "In parallel krijgt elke lamp de volle netspanning." },
        { type: "meerkeuze", examen: true, vraag: "Waarom is de nulgeleider naar de lamp blauw?", opties: ["Om het de elektricien gemakkelijker te maken", "Omdat blauw een mooie kleur is", "Omdat de nulgeleider volgens het AREI blauw moet zijn"], juist: 2 },
        { type: "meerkeuze", examen: true, vraag: "Kan je met 2 dubbelpolige schakelaars vanop 2 plaatsen 1 lichtpunt normaal bedienen?", opties: ["Ja", "Nee"], juist: 1, uitleg: "Vanop 2 plaatsen bedienen doe je met een wisselschakeling." },
        { type: "meerkeuze", examen: true, vraag: "In een vochtige ruimte wil je een lamp bedienen vanop 1 plaats. Welke schakeling?", opties: ["Enkelpolige", "Dubbelpolige", "Dubbele aansteking", "Wisselschakeling"], juist: 1 },
        { type: "meerkeuze", examen: true, vraag: "Je maakt een schakeling voor een badkamer met 2 lampen die samen aan en uit gaan. Wat gebruik je?", opties: ["Een dubbelpolige schakelaar met de 2 lampen parallel", "Een dubbele aansteking", "Een enkelpolige schakelaar met de lampen in serie", "Een wisselschakeling"], juist: 0, uitleg: "Badkamer = vochtige ruimte = dubbelpolig. Lampen die samen branden staan parallel." },
        { type: "meerkeuze", examen: true, vraag: "Je wil vanop 1 plaats 2 lampen gelijktijdig OF afzonderlijk bedienen. Welke schakeling?", opties: ["Enkelpolige", "Dubbelpolige", "Dubbele aansteking", "Wisselschakeling"], juist: 2 },
        { type: "meerkeuze", examen: true, vraag: "Hoeveel draden liggen minimum in de leiding naar de lamp E1?", img: "img/huis/schema_leiding.png", opties: ["2", "2+PE", "3", "3+PE"], juist: 1, uitleg: "Naar een lichtpunt gaan de schakeldraad, de nulleider en de beschermgeleider: 2+PE." },
        { type: "meerkeuze", examen: true, vraag: "Hoeveel draden liggen minimum in de leiding naar de enkelpolige schakelaar S1?", img: "img/huis/schema_leiding.png", opties: ["2", "2+PE", "3", "4"], juist: 0, uitleg: "Naar een enkelpolige schakelaar: de lijndraad en de schakeldraad." },
        { type: "meerkeuze", examen: true, vraag: "Een lichtkring wordt beveiligd met een SMELTVEILIGHEID. Welke waarde?", opties: ["6 A", "10 A", "16 A", "20 A"], juist: 1, uitleg: "Smeltveiligheid 10 A, automaat 16 A." },
        { type: "koppel", examen: true, vraag: "Koppel de beveiliging van een lichtkring aan de juiste waarde.", paren: [["Smeltveiligheid", "10 A"], ["Automaat", "16 A"]] }
      ]
    },
    {
      id: "signalisatie",
      titel: "4. Signalisatie: aanwijs- en controlelampjes",
      flashcards: [
        { voor: "Doel van een aanwijslampje?", achter: "De plaats van de schakelaar aanwijzen, zodat je hem in het donker terugvindt.", img: "img/huis/sig_aanwijs.png" },
        { voor: "Doel van een controlelampje?", achter: "Controleren of het grote lichtpunt brandt. Handig als je de lamp niet ziet vanaf de schakelaar (berging, kelder, zolder).", img: "img/huis/sig_controle.png" },
        { voor: "Aanwijslampje op een schema herkennen", achter: "Een kruisje IN het bolletje van het schakelaarsymbool.", img: "img/huis/sig_aanwijs.png" },
        { voor: "Controlelampje op een schema herkennen", achter: "Een kruisje in een afzonderlijk bolletje, met een streepje verbonden aan het schakelaarsymbool.", img: "img/huis/sig_controle.png" },
        { voor: "Aanwijslampje bij enkelpolige schakeling", achter: "Tussen de L-klem en de niet-L-klem. Brandt als het licht UIT is." },
        { voor: "Aanwijslampje bij dubbelpolige schakeling", achter: "Tussen de twee L-klemmen. Brandt ALTIJD." },
        { voor: "Aanwijslampjes bij wisselschakeling", achter: "Tussen de niet-L-klemmen (wisseldraden). Branden als het licht UIT is." },
        { voor: "Controlelampje bij enkelpolige schakeling", achter: "Tussen de schakeldraad (niet-L-klem) en de nulleider." },
        { voor: "Controlelampje bij dubbelpolige schakeling", achter: "Tussen de twee niet-L-klemmen. Brandt als het licht AAN is." }
      ],
      vragen: [
        { type: "meerkeuze", vraag: "Wat stelt dit symbool voor?", img: "img/huis/sig_aanwijs.png", opties: ["Enkelpolige schakelaar met aanwijslampje", "Enkelpolige schakelaar met controlelampje", "Wisselschakelaar", "Lichtpunt"], juist: 0, uitleg: "Het kruisje staat IN het bolletje: aanwijslampje." },
        { type: "meerkeuze", vraag: "Wat stelt dit symbool voor?", img: "img/huis/sig_controle.png", opties: ["Enkelpolige schakelaar met aanwijslampje", "Enkelpolige schakelaar met controlelampje", "Dubbele aansteking", "Twee lichtpunten"], juist: 1, uitleg: "Een afzonderlijk bolletje met kruisje, verbonden met een streepje: controlelampje." },
        { type: "meerkeuze", vraag: "Een enkelpolige schakelaar met aanwijslampje. Het grote licht brandt. Brandt het aanwijslampje?", opties: ["Ja", "Nee"], juist: 1, uitleg: "Het gesloten contact sluit het lampje kort. De stroom neemt de gemakkelijkste weg." },
        { type: "meerkeuze", vraag: "Een dubbelpolige schakelaar met aanwijslampje. Wanneer brandt het lampje?", opties: ["Alleen als het licht aan is", "Alleen als het licht uit is", "Altijd"], juist: 2, uitleg: "Het lampje hangt tussen de twee L-klemmen en dus rechtstreeks op de netspanning." },
        { type: "meerkeuze", vraag: "Waar wordt een controlelampje veel gebruikt?", opties: ["In de woonkamer", "Waar je het lichtpunt niet ziet vanaf de schakelaar, zoals een kelder of zolder", "In de WC", "Buiten aan de voordeur"], juist: 1 },
        { type: "koppel", vraag: "Waar sluit je het AANWIJSLAMPJE aan?", paren: [
          ["Enkelpolige schakeling", "Tussen de L-klem en de niet-L-klem"], ["Dubbelpolige schakeling", "Tussen de twee L-klemmen"], ["Wisselschakeling", "Tussen de twee niet-L-klemmen (wisseldraden)"]
        ] },
        { type: "koppel", vraag: "Waar sluit je het CONTROLELAMPJE aan?", paren: [
          ["Enkelpolige schakeling", "Tussen de niet-L-klem en de nulleider"], ["Dubbelpolige schakeling", "Tussen de twee niet-L-klemmen"]
        ] },
        { type: "invul", zin: "Een controlelampje brandt als het grote lichtpunt [brandt] en is gedoofd als het grote lichtpunt [gedoofd|uit] is." },
        { type: "meerkeuze", vraag: "Waarom past men bij een dubbele aansteking bijna nooit signalisatie toe?", opties: ["Het is verboden", "Er zijn twee bedieningstoetsen en de schakelaar is niet voorzien op twee lampjes", "Het is te duur", "De lampjes zouden altijd branden"], juist: 1 },
        { type: "meerkeuze", vraag: "Welke methode heeft de voorkeur voor een wisselschakeling met controlelampje?", opties: ["1ste methode", "2de methode"], juist: 1 }
      ]
    },
    {
      id: "stopcontacten",
      titel: "5. Stopcontacten",
      flashcards: [
        { voor: "Welke draaddoorsnede gebruik je voor stopcontacten?", achter: "2,5 mm² (VOB)." },
        { voor: "Welke automaat voor een kring met enkel stopcontacten?", achter: "20 A." },
        { voor: "Hoeveel stopcontactplaatsen maximaal per automaat?", achter: "8 verschillende plaatsen." },
        { voor: "Een stopcontact bedienen met een schakelaar?", achter: "Met een dubbelpolige schakelaar. Alles in 2,5 mm² met een automaat van 16 A." },
        { voor: "Verlichting en stopcontact op dezelfde automaat?", achter: "Alles in 2,5 mm² met een automaat van 16 A." },
        { voor: "Welke 3 draden heb je nodig om een stopcontact door te verbinden?", achter: "Blauw, zwart en geel/groen, van 2,5 mm²." }
      ],
      vragen: [
        { type: "meerkeuze", vraag: "Welke draaddoorsnede gebruik je voor stopcontacten?", opties: ["1,5 mm²", "2,5 mm²", "4 mm²", "6 mm²"], juist: 1 },
        { type: "meerkeuze", vraag: "Hoe groot mag de automaat zijn voor een kring met alleen stopcontacten (2,5 mm²)?", opties: ["10 A", "16 A", "20 A", "32 A"], juist: 2 },
        { type: "meerkeuze", vraag: "Hoeveel stopcontactplaatsen mag je maximaal op één automaat zetten?", opties: ["4", "6", "8", "12"], juist: 2 },
        { type: "meerkeuze", vraag: "Je wil een stopcontact met een schakelaar bedienen. Welke schakelaar en welke automaat?", opties: ["Enkelpolig, 20 A", "Dubbelpolig, 16 A", "Wissel, 20 A", "Dubbelpolig, 20 A"], juist: 1 },
        { type: "meerkeuze", vraag: "Wat gebeurt er als je een te dunne draad gebruikt voor stopcontacten?", opties: ["Niets", "De draad kan door te hoge stroom smelten en brand veroorzaken", "De spanning wordt hoger", "Het stopcontact werkt niet"], juist: 1 },
        { type: "volgorde", vraag: "Zet de stappen om een extra stopcontact aan te sluiten in de juiste volgorde.", items: ["Zorg dat er geen spanning meer op het bestaande stopcontact staat", "Knip drie stukjes draad af (blauw, zwart, geel/groen, 2,5 mm²) en ontmantel de uiteinden", "Verbind de twee stopcontacten met elkaar en sluit stevig aan"] },
        { type: "invul", zin: "Verlichting en stopcontact op dezelfde automaat: alles in [2,5|2.5] mm² met een automaat van [16] A." }
      ]
    }
  ]
});
