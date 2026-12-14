/*
  Schema-oefeningen: leerlingen trekken zelf de draden tussen de klemmen.
  ------------------------------------------------------------
  Elke oefening:
    id, titel, soort ("principe" of "bedrading"), opdracht,
    onderdelen: lijst van { id, type, x, y }
       type: "bron" (principe: L links en N rechts als verticale lijnen met F1 16A; bedrading: Pe, N en L komen linksboven binnen via F1 16A), "lamp", "enkel",
             "dubbel", "dubbeleaansteking", "wissel"
    Een wisselschakelaar in een principeschema kan je omdraaien met spiegel: true.
    lampen: welke knop elke lamp bedient.
       "S1"   = lamp brandt als S1 aan staat
       "S1.a" / "S1.b" = linker / rechter knop van een dubbele aansteking
       "wissel" = lamp moet bij elke schakelaar aan en uit kunnen
    afschakelen: welke draden de schakelaar moet onderbreken: ["L"] of ["L", "N"]
    leiding (alleen bij bedrading): het leidingschema dat naast de oefening staat.
       dozen: de aftakdozen met hun plaats op het leidingschema, bv. { id: "D1", x: 440, y: 260 }
       buizen: [van, naar, aantal draden] ("bron" = F1). Een 4de waarde "vh" tekent de buis eerst verticaal.
       De leerling tekent zelf de aftakdoos; de verbetering kijkt na of elke draad door de juiste buizen loopt
       en of het aantal draden per buis klopt.
  Coördinaten: het tekenvlak is 900 breed en 560 hoog. Gebruik veelvouden van 20 (het raster).
*/
window.SCHEMAS = [
  {
    id: "enkelpolig-principe", titel: "Enkelpolige schakeling – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een droog lokaal (bv. WC). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "enkel", x: 300, y: 200 },
      { id: "E1", type: "lamp", x: 620, y: 200 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L"]
  },
  {
    id: "enkelpolig-bedrading", titel: "Enkelpolige schakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een droog lokaal. Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren. Teken het kader rond F1 en de aftakdoos, en volg de buizen van het leidingschema.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "enkel", x: 160, y: 440 },
      { id: "E1", type: "lamp", x: 700, y: 260 }
    ],
    leiding: { dozen: [{ id: "D1", x: 440, y: 260 }], buizen: [["bron", "D1", 3], ["D1", "E1", 3], ["D1", "S1", 2]] },
    lampen: { E1: "S1" }, afschakelen: ["L"]
  },
  {
    id: "dubbelpolig-principe", titel: "Dubbelpolige schakeling – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een vochtige ruimte (bv. badkamer). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 300, y: 200 },
      { id: "E1", type: "lamp", x: 640, y: 220 }
    ],
    lampen: { E1: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "dubbelpolig-bedrading", titel: "Dubbelpolige schakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 1 lichtpunt bedienen in een vochtige ruimte. Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren. Teken het kader rond F1 en de aftakdoos, en volg de buizen van het leidingschema.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 180, y: 440 },
      { id: "E1", type: "lamp", x: 700, y: 260 }
    ],
    leiding: { dozen: [{ id: "D1", x: 440, y: 260 }], buizen: [["bron", "D1", 3], ["D1", "E1", 3], ["D1", "S1", 4]] },
    lampen: { E1: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "badkamer-2-lampen", titel: "Badkamer met 2 lampen – principeschema", soort: "principe",
    opdracht: "Maak een schakeling voor de badkamer met 2 lampen die samen aan en uit gaan, op volle sterkte. Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbel", x: 260, y: 200 },
      { id: "E1", type: "lamp", x: 540, y: 220 },
      { id: "E2", type: "lamp", x: 700, y: 220 }
    ],
    lampen: { E1: "S1", E2: "S1" }, afschakelen: ["L", "N"]
  },
  {
    id: "dubbele-aansteking-principe", titel: "Dubbele aansteking – principeschema", soort: "principe",
    opdracht: "Vanop 1 plaats 2 lichtpunten afzonderlijk bedienen (knop a = E1, knop b = E2). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbeleaansteking", x: 320, y: 220 },
      { id: "E1", type: "lamp", x: 600, y: 160 },
      { id: "E2", type: "lamp", x: 600, y: 320 }
    ],
    lampen: { E1: "S1.a", E2: "S1.b" }, afschakelen: ["L"]
  },
  {
    id: "dubbele-aansteking-bedrading", titel: "Dubbele aansteking – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 1 plaats 2 lichtpunten afzonderlijk bedienen (knop a = E1, knop b = E2). Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren. Teken het kader rond F1 en de aftakdoos, en volg de buizen van het leidingschema.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "dubbeleaansteking", x: 200, y: 440 },
      { id: "E1", type: "lamp", x: 540, y: 260 },
      { id: "E2", type: "lamp", x: 740, y: 260 }
    ],
    leiding: { dozen: [{ id: "D1", x: 640, y: 160 }], buizen: [["bron", "D1", 3], ["D1", "E1", 3], ["D1", "E2", 3], ["D1", "S1", 3, "vh"]] },
    lampen: { E1: "S1.a", E2: "S1.b" }, afschakelen: ["L"]
  },
  {
    id: "wissel-principe", titel: "Wisselschakeling – principeschema", soort: "principe",
    opdracht: "Vanop 2 plaatsen 1 lichtpunt bedienen (bv. slaapkamer met 2 deuren). Gebruik de juiste kleuren.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "wissel", x: 220, y: 260 },
      { id: "S2", type: "wissel", x: 480, y: 260, spiegel: true },
      { id: "E1", type: "lamp", x: 680, y: 260 }
    ],
    lampen: { E1: "wissel" }, afschakelen: ["L"]
  },
  {
    id: "wissel-bedrading", titel: "Wisselschakeling – bedradingschema", soort: "bedrading",
    opdracht: "Vanop 2 plaatsen 1 lichtpunt bedienen. Vertrek aan F1 en vergeet de beschermgeleider niet. Gebruik de juiste kleuren. Teken het kader rond F1 en de aftakdoos, en volg de buizen van het leidingschema.",
    onderdelen: [
      { id: "bron", type: "bron", x: 0, y: 0 },
      { id: "S1", type: "wissel", x: 160, y: 440 },
      { id: "S2", type: "wissel", x: 440, y: 440 },
      { id: "E1", type: "lamp", x: 700, y: 260 }
    ],
    leiding: { dozen: [{ id: "D1", x: 440, y: 260 }], buizen: [["bron", "D1", 3], ["D1", "E1", 3], ["D1", "S1", 3], ["D1", "S2", 3]] },
    lampen: { E1: "wissel" }, afschakelen: ["L"]
  }
];
