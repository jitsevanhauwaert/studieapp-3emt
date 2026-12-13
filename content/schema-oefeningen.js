/*
  Schema-oefeningen: leerlingen trekken zelf de draden tussen de klemmen.
  ------------------------------------------------------------
  Elke oefening:
    id, titel, soort ("principe" of "bedrading"), opdracht,
    onderdelen: lijst van { id, type, x, y }
       type: "bron" (principe: L en N als lijnen; bedrading: L, N en Pe via F1), "lamp", "enkel",
             "dubbel", "dubbeleaansteking", "wissel"
    lampen: welke knop elke lamp bedient.
       "S1"   = lamp brandt als S1 aan staat
       "S1.a" / "S1.b" = linker / rechter knop van een dubbele aansteking
       "wissel" = lamp moet bij elke schakelaar aan en uit kunnen
    afschakelen: welke draden de schakelaar moet onderbreken: ["L"] of ["L", "N"]
  Coördinaten: het tekenvlak is 900 breed en 560 hoog. Gebruik veelvouden van 20 (het raster).
*/
window.SCHEMAS = [
  {
    id: "enkelpolig-principe", titel: "Enkelpolige schakeling – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een droog lokaal (bv. WC). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "enkel", x: 360, y: 200 },
      { id: "E1", type: "lamp", x: 360, y: 400 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L"]
  },
  {
    id: "enkelpolig-bedrading", titel: "Enkelpolige schakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een droog lokaal. Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "E1", type: "lamp", x: 200, y: 100 },
      { id: "S1", type: "enkel", x: 720, y: 440 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L"]
  },
  {
    id: "dubbelpolig-principe", titel: "Dubbelpolige schakeling – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een vochtige ruimte (bv. badkamer). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 360, y: 200 },
      { id: "E1", type: "lamp", x: 360, y: 400 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "dubbelpolig-bedrading", titel: "Dubbelpolige schakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een vochtige ruimte. Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "E1", type: "lamp", x: 200, y: 100 },
      { id: "S1", type: "dubbel", x: 720, y: 440 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "badkamer-2-lampen", titel: "Badkamer met 2 lampen – principeschema", soort: "principe",
    opdracht: "Maak een schakeling voor de badkamer met 2 lampen die samen aan en uit gaan, op volle sterkte. Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 300, y: 200 },
      { id: "E1", type: "lamp", x: 300, y: 400 },
      { id: "E2", type: "lamp", x: 500, y: 400 }
    ],
    lampen: { E1: "S1", E2: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "dubbele-aansteking-principe", titel: "Dubbele aansteking – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 2 lichtpunten afzonderlijk bedienen (knop a = E1, knop b = E2). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbeleaansteking", x: 360, y: 220 },
      { id: "E1", type: "lamp", x: 300, y: 420 },
      { id: "E2", type: "lamp", x: 480, y: 420 }
    ],
    lampen: { E1: "S1.a", E2: "S1.b" }, afschakelen: ["L"]
  },
  {
    id: "dubbele-aansteking-bedrading", titel: "Dubbele aansteking – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 2 lichtpunten afzonderlijk bedienen (knop a = E1, knop b = E2). Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "E1", type: "lamp", x: 160, y: 100 },
      { id: "E2", type: "lamp", x: 380, y: 100 },
      { id: "S1", type: "dubbeleaansteking", x: 720, y: 440 }
    ],
    lampen: { E1: "S1.a", E2: "S1.b" }, afschakelen: ["L"]
  },
  {
    id: "wissel-principe", titel: "Wisselschakeling – principeschema", soort: "principe",
    opdracht: "Vanop 2 plaatsen 1 lichtpunt bedienen (bv. slaapkamer met 2 deuren). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "wissel", x: 300, y: 200 },
      { id: "S2", type: "wissel", x: 540, y: 200 },
      { id: "E1", type: "lamp", x: 760, y: 400 }
    ],
    lampen: { E1: "wissel" }, afschakelen: ["L"]
  },
  {
    id: "wissel-bedrading", titel: "Wisselschakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 2 plaatsen 1 lichtpunt bedienen. Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "E1", type: "lamp", x: 200, y: 100 },
      { id: "S1", type: "wissel", x: 300, y: 440 },
      { id: "S2", type: "wissel", x: 720, y: 440 }
    ],
    lampen: { E1: "wissel" }, afschakelen: ["L"]
  }
];
