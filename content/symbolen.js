/* Symbolen tekenen: de oplossingen. Gemaakt met de leerkrachtmodus van de studieapp.
   Coördinaten: 20 = één puntje van het raster, 10 = een half puntje.
   Elk deel heeft een naam en: l = volle lijnen, s = streepjeslijnen, v = vol of streepjes mag, p = aftakpunten [x, y], c = cirkels [x, y, straal].
   letters: [tekst, x, y, klem]; met klem [x1, y1, x2, y2] moet de letter bij die klem staan, zonder klem rond het symbool. */
window.SYMBOLEN = [
  { id: "enkel-principe", groep: "Enkelpolige schakelaar (1)", soort: "Meerdraads (horizontaal)", letters: [["L1", 10, -10, [0, 0, 20, 0]], ["S", 85, 30]], delen: [
    { naam: "aansluitklem L1", l: [[0, 0, 20, 0]] },
    { naam: "mes (schuin, vrij uiteinde links onder)", l: [[20, 20, 60, 0]] },
    { naam: "uitgangsklem", l: [[60, 0, 80, 0]] },
    { naam: "mechanische verbinding (streepjeslijn)", s: [[40, 10, 40, 20]] },
    { naam: "blokkeersysteem (>)", l: [[40, 20, 50, 30], [50, 30, 40, 40]] },
    { naam: "bediening (⊥)", l: [[30, 50, 50, 50]], v: [[40, 40, 40, 50]] }
  ] },
  { id: "enkel-bedrading", groep: "Enkelpolige schakelaar (1)", soort: "Meerdraads (verticaal)", letters: [["L1", 65, 5, [50, 0, 50, 20]], ["S", 30, 75]], delen: [
    { naam: "aansluitklem L1 (boven)", l: [[50, 0, 50, 20]] },
    { naam: "mes (schuin, scharniert onderaan)", l: [[30, 20, 50, 60]] },
    { naam: "uitgangsklem (onder)", l: [[50, 60, 50, 80]] },
    { naam: "bediening (⊢)", l: [[0, 30, 0, 50]] },
    { naam: "mechanische verbinding van ⊢ tot aan het mes (streepjeslijn)", s: [[0, 40, 10, 40], [30, 40, 40, 40]] },
    { naam: "blokkeersysteem (v onder de streepjeslijn)", l: [[10, 40, 20, 50], [20, 50, 30, 40]] }
  ] },
  { id: "enkel-eenlijnig", groep: "Enkelpolige schakelaar (1)", soort: "Eendraads", letters: [["S", 35, 45]], delen: [
    { naam: "cirkel", c: [[10, 40, 10]] },
    { naam: "schuine lijn naar rechtsboven", l: [[15, 30, 30, 0]] },
    { naam: "één streepje (enkelpolig)", l: [[30, 0, 45, 10]] }
  ] },
  { id: "dubbel-principe", groep: "Dubbelpolige schakelaar (2)", soort: "Meerdraads (horizontaal)", letters: [["L1", 10, -10, [0, 0, 20, 0]], ["L2", 10, 30, [0, 40, 20, 40]], ["S", 90, 55]], delen: [
    { naam: "aansluitklem L1", l: [[0, 0, 20, 0]] },
    { naam: "mes 1", l: [[20, 20, 60, 0]] },
    { naam: "uitgangsklem 1", l: [[60, 0, 80, 0]] },
    { naam: "aansluitklem L2", l: [[0, 40, 20, 40]] },
    { naam: "mes 2", l: [[20, 60, 60, 40]] },
    { naam: "uitgangsklem 2", l: [[60, 40, 80, 40]] },
    { naam: "mechanische verbinding door beide messen (streepjeslijn)", s: [[40, 10, 40, 60]] },
    { naam: "blokkeersysteem (>)", l: [[40, 60, 50, 70], [50, 70, 40, 80]] },
    { naam: "bediening (⊥)", l: [[30, 90, 50, 90]], v: [[40, 80, 40, 90]] }
  ] },
  { id: "dubbel-bedrading", groep: "Dubbelpolige schakelaar (2)", soort: "Meerdraads (verticaal)", letters: [["L1", 65, 5, [50, 0, 50, 20]], ["L2", 105, 5, [90, 0, 90, 20]], ["S", 105, 75]], delen: [
    { naam: "aansluitklem L1", l: [[50, 0, 50, 20]] },
    { naam: "mes 1", l: [[30, 20, 50, 60]] },
    { naam: "uitgangsklem 1", l: [[50, 60, 50, 80]] },
    { naam: "aansluitklem L2", l: [[90, 0, 90, 20]] },
    { naam: "mes 2", l: [[70, 20, 90, 60]] },
    { naam: "uitgangsklem 2", l: [[90, 60, 90, 80]] },
    { naam: "bediening (⊢)", l: [[0, 30, 0, 50]] },
    { naam: "mechanische verbinding van ⊢ door mes 1 tot aan mes 2 (streepjeslijn)", s: [[0, 40, 10, 40], [30, 40, 80, 40]] },
    { naam: "blokkeersysteem (v onder de streepjeslijn)", l: [[10, 40, 20, 50], [20, 50, 30, 40]] }
  ] },
  { id: "dubbel-eenlijnig", groep: "Dubbelpolige schakelaar (2)", soort: "Eendraads", letters: [["S", 30, 50]], delen: [
    { naam: "cirkel", c: [[10, 40, 10]] },
    { naam: "schuine lijn naar rechtsboven", l: [[15, 30, 30, 0]] },
    { naam: "twee streepjes (dubbelpolig)", l: [[30, 0, 45, 10], [25, 10, 40, 20]] }
  ] },
  { id: "dubbeleaansteking-principe", groep: "Dubbele aansteking (5)", soort: "Meerdraads (horizontaal)", letters: [["L1", 10, -10, [20, 0, 0, 0]], ["S", 110, 75]], delen: [
    { naam: "aansluitklem L1 naar contact a", l: [[20, 0, 40, 0], [20, 0, 0, 0]] },
    { naam: "verticale verbinding L1 naar contact b", l: [[20, 0, 20, 60]] },
    { naam: "aansluitklem contact b", l: [[20, 60, 40, 60]] },
    { naam: "mes a", l: [[40, 20, 80, 0]] },
    { naam: "uitgangsklem a", l: [[80, 0, 100, 0]] },
    { naam: "mes b", l: [[40, 80, 80, 60]] },
    { naam: "uitgangsklem b", l: [[80, 60, 100, 60]] },
    { naam: "bediening a: streepjes, > en ⊥", l: [[60, 20, 70, 30], [70, 30, 60, 40], [50, 50, 70, 50]], s: [[60, 10, 60, 20]], v: [[60, 40, 60, 50]] },
    { naam: "bediening b: streepjes, > en ⊥", l: [[60, 80, 70, 90], [70, 90, 60, 100], [50, 110, 70, 110]], s: [[60, 70, 60, 80]], v: [[60, 100, 60, 110]] },
    { naam: "Aftakpunt", p: [[20, 0]] }
  ] },
  { id: "dubbeleaansteking-bedrading", groep: "Dubbele aansteking (5)", soort: "Meerdraads (verticaal)", letters: [["L1", 65, 5, [50, 0, 50, 40]], ["S", 145, 90]], delen: [
    { naam: "aansluitklem L1 en contact a (verticaal)", l: [[50, 0, 50, 40]] },
    { naam: "verbinding bovenaan naar contact b", l: [[50, 20, 130, 20], [130, 20, 130, 40]] },
    { naam: "aftakpunt waar L1 aftakt naar contact b", p: [[50, 20]] },
    { naam: "mes a", l: [[30, 40, 50, 80]] },
    { naam: "uitgangsklem a", l: [[50, 80, 50, 100]] },
    { naam: "mes b", l: [[110, 40, 130, 80]] },
    { naam: "uitgangsklem b", l: [[130, 80, 130, 100]] },
    { naam: "bediening a: ⊢, streepjeslijn tot aan mes a en v eronder", l: [[0, 50, 0, 70], [10, 60, 20, 70], [20, 70, 30, 60]], s: [[0, 60, 10, 60], [30, 60, 40, 60]] },
    { naam: "bediening b: ⊢, streepjeslijn tot aan mes b en v eronder", l: [[80, 50, 80, 70], [90, 60, 100, 70], [100, 70, 110, 60]], s: [[80, 60, 90, 60], [110, 60, 120, 60]] }
  ] },
  { id: "dubbeleaansteking-eenlijnig", groep: "Dubbele aansteking (5)", soort: "Eendraads", letters: [["S", 55, 50]], delen: [
    { naam: "cirkel", c: [[35, 40, 10]] },
    { naam: "schuine lijn naar linksboven met streepje", l: [[40, 30, 55, 0], [55, 0, 70, 10]] },
    { naam: "schuine lijn naar rechtsboven met streepje", l: [[30, 30, 15, 0], [15, 0, 0, 10]] }
  ] },
  { id: "wissel-principe", groep: "Wisselschakelaar (6)", soort: "Meerdraads (horizontaal)", letters: [["L1", 10, 10, [0, 20, 20, 20]], ["S", 85, 60]], delen: [
    { naam: "aansluitklem L1", l: [[0, 20, 20, 20]] },
    { naam: "mes (scharniert bij L1)", l: [[20, 20, 65, 35]] },
    { naam: "uitgangsklem onder", l: [[60, 40, 80, 40], [60, 40, 60, 20]] },
    { naam: "uitgangsklem boven", l: [[60, 0, 80, 0]] },
    { naam: "mechanische verbinding (streepjeslijn)", s: [[40, 30, 40, 40]] },
    { naam: "blokkeersysteem (>)", l: [[30, 50, 40, 40], [30, 50, 40, 60]] },
    { naam: "bediening (⊥)", l: [[30, 70, 50, 70]], v: [[40, 60, 40, 70]] }
  ] },
  { id: "wissel-bedrading", groep: "Wisselschakelaar (6)", soort: "Meerdraads (verticaal)", letters: [["S", 85, 35], ["L1", 65, 75, [50, 60, 50, 80]]], delen: [
    { naam: "klem 1 (boven links)", l: [[30, 0, 30, 20], [30, 20, 50, 20]] },
    { naam: "klem 1' (boven rechts)", l: [[70, 0, 70, 20]] },
    { naam: "mes (scharniert onderaan bij L1)", l: [[50, 60, 35, 10]] },
    { naam: "aansluitklem L1 (onder)", l: [[50, 60, 50, 80]] },
    { naam: "bediening (⊢)", l: [[0, 30, 0, 50]] },
    { naam: "mechanische verbinding van ⊢ tot aan het mes (streepjeslijn)", s: [[0, 40, 10, 40], [30, 40, 45, 40]] },
    { naam: "blokkeersysteem (v onder de streepjeslijn)", l: [[10, 40, 20, 50], [20, 50, 30, 40]] }
  ] },
  { id: "wissel-eenlijnig", groep: "Wisselschakelaar (6)", soort: "Eendraads", letters: [["S", 50, 55]], delen: [
    { naam: "cirkel", c: [[35, 40, 10]] },
    { naam: "schuine lijn naar rechtsboven met streepje", l: [[40, 30, 55, 0], [55, 0, 70, 10]] },
    { naam: "schuine lijn naar linksonder met streepje", l: [[30, 50, 15, 80], [15, 80, 0, 70]] }
  ] },
  { id: "lamp-principe", groep: "Lamp", soort: "Meerdraads principeschema", letters: [["E1", 50, 50]], delen: [
    { naam: "kruisje", l: [[0, 0, 40, 40], [40, 0, 0, 40]] }
  ] },
  { id: "lamp-bedrading", groep: "Lamp", soort: "Meerdraads bedradingschema", letters: [["E1", 70, 70]], delen: [
    { naam: "kader (streepjeslijn)", s: [[0, 0, 60, 0], [60, 0, 60, 60], [60, 60, 0, 60], [0, 60, 0, 0]] },
    { naam: "kruisje in het kader", l: [[10, 10, 50, 50], [50, 10, 10, 50]] }
  ] }
];
