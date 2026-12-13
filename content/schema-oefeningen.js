/*
  Schema-oefeningen: leerlingen trekken zelf de draden tussen de klemmen.
  ------------------------------------------------------------
  Elke oefening:
    id, titel, soort ("principe" of "bedrading"), opdracht,
    onderdelen: lijst van { id, type, x, y }
       type: "bron" (L, N en bij bedrading ook PE), "lamp", "enkel", "dubbel",
             "dubbeleaansteking", "wissel", "doos" (aftakdoos, met breedte b en aantal klemmen k)
    lampen: welke knop elke lamp bedient.
       "S1"   = lamp brandt als S1 aan staat
       "S1.a" / "S1.b" = linker / rechter knop van een dubbele aansteking
       "wissel" = lamp moet bij elke schakelaar aan en uit kunnen
    afschakelen: welke draden de schakelaar moet onderbreken: ["L"] of ["L", "N"]
  Coördinaten: het tekenvlak is 900 breed en 560 hoog.
*/
window.SCHEMAS = [
  {
    id: "enkelpolig-principe", titel: "Enkelpolige schakeling – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een droog lokaal (bv. WC). Verbind de klemmen.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "enkel", x: 420, y: 230 },
      { id: "E1", type: "lamp", x: 640, y: 330 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L"]
  },
  {
    id: "enkelpolig-bedrading", titel: "Enkelpolige schakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een droog lokaal. Alle verbindingen gebeuren in de aftakdoos. Kies telkens de juiste kleur.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0, pe: true },
      { id: "D1", type: "doos", x: 300, y: 70, b: 320, k: 4 },
      { id: "E1", type: "lamp", x: 380, y: 380 },
      { id: "S1", type: "enkel", x: 720, y: 380 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L"]
  },
  {
    id: "dubbelpolig-principe", titel: "Dubbelpolige schakeling – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een vochtige ruimte (bv. badkamer). Verbind de klemmen.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 420, y: 230 },
      { id: "E1", type: "lamp", x: 660, y: 330 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "dubbelpolig-bedrading", titel: "Dubbelpolige schakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een vochtige ruimte. Alle verbindingen gebeuren in de aftakdoos. Kies telkens de juiste kleur.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0, pe: true },
      { id: "D1", type: "doos", x: 280, y: 70, b: 380, k: 5 },
      { id: "E1", type: "lamp", x: 380, y: 380 },
      { id: "S1", type: "dubbel", x: 720, y: 380 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "badkamer-2-lampen", titel: "Badkamer met 2 lampen – principeschema", soort: "principe",
    opdracht: "Maak een schakeling voor de badkamer met 2 lampen die samen aan en uit gaan, op volle sterkte.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 360, y: 230 },
      { id: "E1", type: "lamp", x: 580, y: 330 },
      { id: "E2", type: "lamp", x: 740, y: 330 }
    ],
    lampen: { E1: "S1", E2: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "dubbele-aansteking-principe", titel: "Dubbele aansteking – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 2 lichtpunten afzonderlijk bedienen (linker knop = E1, rechter knop = E2).",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbeleaansteking", x: 400, y: 230 },
      { id: "E1", type: "lamp", x: 620, y: 330 },
      { id: "E2", type: "lamp", x: 760, y: 330 }
    ],
    lampen: { E1: "S1.a", E2: "S1.b" }, afschakelen: ["L"]
  },
  {
    id: "dubbele-aansteking-bedrading", titel: "Dubbele aansteking – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 2 lichtpunten afzonderlijk bedienen (linker knop = E1, rechter knop = E2). Alle verbindingen in de aftakdoos, met de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0, pe: true },
      { id: "D1", type: "doos", x: 260, y: 70, b: 420, k: 6 },
      { id: "E1", type: "lamp", x: 310, y: 380 },
      { id: "E2", type: "lamp", x: 500, y: 380 },
      { id: "S1", type: "dubbeleaansteking", x: 740, y: 380 }
    ],
    lampen: { E1: "S1.a", E2: "S1.b" }, afschakelen: ["L"]
  },
  {
    id: "wissel-principe", titel: "Wisselschakeling – principeschema", soort: "principe",
    opdracht: "Vanop 2 plaatsen 1 lichtpunt bedienen (bv. slaapkamer met 2 deuren).",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "wissel", x: 320, y: 230 },
      { id: "S2", type: "wissel", x: 540, y: 230 },
      { id: "E1", type: "lamp", x: 760, y: 330 }
    ],
    lampen: { E1: "wissel" }, afschakelen: ["L"]
  },
  {
    id: "wissel-bedrading", titel: "Wisselschakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 2 plaatsen 1 lichtpunt bedienen. Alle verbindingen in de aftakdoos, met de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0, pe: true },
      { id: "D1", type: "doos", x: 260, y: 70, b: 440, k: 6 },
      { id: "E1", type: "lamp", x: 330, y: 380 },
      { id: "S1", type: "wissel", x: 560, y: 380 },
      { id: "S2", type: "wissel", x: 760, y: 380 }
    ],
    lampen: { E1: "wissel" }, afschakelen: ["L"]
  }
];
