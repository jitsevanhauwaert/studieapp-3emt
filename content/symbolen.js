/* Symbolen tekenen: de oplossingen.
   Coördinaten: 20 = één puntje van het raster (zoals op het tekenblad), 10 = een half puntje.
   Elk deel heeft een naam (die de leerling in de verbetering ziet) en:
     l: volle lijnen [x1, y1, x2, y2]
     s: streepjeslijnen [x1, y1, x2, y2]
     v: lijnen die vol of als streepjeslijn mogen (getoond als streepjeslijn)
     p: aftakpunten [x, y]
     c: cirkels [middelpunt x, middelpunt y, straal]
     optioneel: true  -> telt niet als fout als het ontbreekt
   letters: [[tekst, x, y, klem], ...] = L1, L2, S of E1. x, y = waar de letter in de oplossing getoond wordt.
     Met klem [x1, y1, x2, y2] moet de letter dicht bij dat lijnstuk staan (L1, L2 bij hun klem);
     zonder klem mag de letter overal rond het symbool staan (S, E1).
   Waar het symbool staat op het blad maakt niet uit: de app schuift de tekening zelf op de oplossing. */
window.SYMBOLEN = [
  // ---------- enkelpolige schakelaar (1) ----------
  { id: "enkel-principe", letters: [["L1", 10, -10, [0, 0, 20, 0]], ["S", 85, 30]], groep: "Enkelpolige schakelaar (1)", soort: "Meerdraads (horizontaal)", delen: [
    { naam: "aansluitklem L1", l: [[0, 0, 20, 0]] },
    { naam: "mes (schuin, vrij uiteinde links onder)", l: [[20, 20, 60, 0]] },
    { naam: "uitgangsklem", l: [[60, 0, 80, 0]] },
    { naam: "mechanische verbinding (streepjeslijn)", s: [[40, 10, 40, 20]] },
    { naam: "blokkeersysteem (>)", l: [[40, 20, 50, 30], [50, 30, 40, 40]] },
    { naam: "bediening (⊥)", v: [[40, 40, 40, 50]], l: [[30, 50, 50, 50]] }
  ] },
  { id: "enkel-bedrading", letters: [["L1", 75, 5, [60, 0, 60, 20]], ["S", 40, 75]], groep: "Enkelpolige schakelaar (1)", soort: "Meerdraads (verticaal)", delen: [
    { naam: "aansluitklem L1 (boven)", l: [[60, 0, 60, 20]] },
    { naam: "mes (schuin, scharniert onderaan)", l: [[40, 20, 60, 60]] },
    { naam: "uitgangsklem (onder)", l: [[60, 60, 60, 80]] },
    { naam: "bediening (⊢)", l: [[10, 30, 10, 50]] },
    { naam: "mechanische verbinding van ⊢ tot aan het mes (streepjeslijn)", s: [[10, 40, 50, 40]] },
    { naam: "blokkeersysteem (v onder de streepjeslijn)", l: [[20, 40, 30, 50], [30, 50, 40, 40]] }
  ] },
  { id: "enkel-eenlijnig", letters: [["S", 45, 75]], groep: "Enkelpolige schakelaar (1)", soort: "Eendraads", delen: [
    { naam: "cirkel", c: [[20, 60, 10]] },
    { naam: "schuine lijn naar rechtsboven", l: [[30, 50, 50, 10]] },
    { naam: "één streepje (enkelpolig)", l: [[50, 10, 60, 20]] }
  ] },

  // ---------- dubbelpolige schakelaar (2) ----------
  { id: "dubbel-principe", letters: [["L1", 10, -10, [0, 0, 20, 0]], ["L2", 10, 30, [0, 40, 20, 40]], ["S", 90, 55]], groep: "Dubbelpolige schakelaar (2)", soort: "Meerdraads (horizontaal)", delen: [
    { naam: "aansluitklem L1", l: [[0, 0, 20, 0]] },
    { naam: "mes 1", l: [[20, 20, 60, 0]] },
    { naam: "uitgangsklem 1", l: [[60, 0, 80, 0]] },
    { naam: "aansluitklem L2", l: [[0, 40, 20, 40]] },
    { naam: "mes 2", l: [[20, 60, 60, 40]] },
    { naam: "uitgangsklem 2", l: [[60, 40, 80, 40]] },
    { naam: "mechanische verbinding door beide messen (streepjeslijn)", s: [[40, 10, 40, 60]] },
    { naam: "blokkeersysteem (>)", l: [[40, 60, 50, 70], [50, 70, 40, 80]] },
    { naam: "bediening (⊥)", v: [[40, 80, 40, 90]], l: [[30, 90, 50, 90]] }
  ] },
  { id: "dubbel-bedrading", letters: [["L1", 75, 5, [60, 0, 60, 20]], ["L2", 115, 5, [100, 0, 100, 20]], ["S", 115, 75]], groep: "Dubbelpolige schakelaar (2)", soort: "Meerdraads (verticaal)", delen: [
    { naam: "aansluitklem L1", l: [[60, 0, 60, 20]] },
    { naam: "mes 1", l: [[40, 20, 60, 60]] },
    { naam: "uitgangsklem 1", l: [[60, 60, 60, 80]] },
    { naam: "aansluitklem L2", l: [[100, 0, 100, 20]] },
    { naam: "mes 2", l: [[80, 20, 100, 60]] },
    { naam: "uitgangsklem 2", l: [[100, 60, 100, 80]] },
    { naam: "bediening (⊢)", l: [[10, 30, 10, 50]] },
    { naam: "mechanische verbinding van ⊢ door mes 1 tot aan mes 2 (streepjeslijn)", s: [[10, 40, 90, 40]] },
    { naam: "blokkeersysteem (v onder de streepjeslijn)", l: [[20, 40, 30, 50], [30, 50, 40, 40]] }
  ] },
  { id: "dubbel-eenlijnig", letters: [["S", 45, 75]], groep: "Dubbelpolige schakelaar (2)", soort: "Eendraads", delen: [
    { naam: "cirkel", c: [[20, 60, 10]] },
    { naam: "schuine lijn naar rechtsboven", l: [[30, 50, 50, 10]] },
    { naam: "twee streepjes (dubbelpolig)", l: [[50, 10, 60, 20], [40, 30, 50, 40]] }
  ] },

  // ---------- dubbele aansteking (5) ----------
  { id: "dubbeleaansteking-principe", letters: [["L1", -10, -10, [0, 0, 20, 0]], ["S", 90, 75]], groep: "Dubbele aansteking (5)", soort: "Meerdraads (horizontaal)", delen: [
    { naam: "aansluitklem L1 naar contact a", l: [[0, 0, 20, 0]] },
    { naam: "verticale verbinding L1 naar contact b", l: [[0, 0, 0, 60]] },
    { naam: "aftakpunt waar L1 aftakt naar beide contacten", p: [[0, 0]] },
    { naam: "aansluitklem contact b", l: [[0, 60, 20, 60]] },
    { naam: "mes a", l: [[20, 20, 60, 0]] },
    { naam: "uitgangsklem a", l: [[60, 0, 80, 0]] },
    { naam: "mes b", l: [[20, 80, 60, 60]] },
    { naam: "uitgangsklem b", l: [[60, 60, 80, 60]] },
    { naam: "bediening a: streepjes, > en ⊥", s: [[40, 10, 40, 20]], l: [[40, 20, 50, 30], [50, 30, 40, 40], [30, 50, 50, 50]], v: [[40, 40, 40, 50]] },
    { naam: "bediening b: streepjes, > en ⊥", s: [[40, 70, 40, 80]], l: [[40, 80, 50, 90], [50, 90, 40, 100], [30, 110, 50, 110]], v: [[40, 100, 40, 110]] }
  ] },
  { id: "dubbeleaansteking-bedrading", letters: [["L1", 75, 5, [60, 0, 60, 20]], ["S", 155, 90]], groep: "Dubbele aansteking (5)", soort: "Meerdraads (verticaal)", delen: [
    { naam: "aansluitklem L1 en contact a (verticaal)", l: [[60, 0, 60, 40]] },
    { naam: "verbinding bovenaan naar contact b", l: [[60, 20, 140, 20], [140, 20, 140, 40]] },
    { naam: "aftakpunt waar L1 aftakt naar contact b", p: [[60, 20]] },
    { naam: "mes a", l: [[40, 40, 60, 80]] },
    { naam: "uitgangsklem a", l: [[60, 80, 60, 100]] },
    { naam: "mes b", l: [[120, 40, 140, 80]] },
    { naam: "uitgangsklem b", l: [[140, 80, 140, 100]] },
    { naam: "bediening a: ⊢, streepjeslijn tot aan mes a en v eronder", l: [[10, 50, 10, 70], [20, 60, 30, 70], [30, 70, 40, 60]], s: [[10, 60, 50, 60]] },
    { naam: "bediening b: ⊢, streepjeslijn tot aan mes b en v eronder", l: [[90, 50, 90, 70], [100, 60, 110, 70], [110, 70, 120, 60]], s: [[90, 60, 130, 60]] }
  ] },
  { id: "dubbeleaansteking-eenlijnig", letters: [["S", 65, 75]], groep: "Dubbele aansteking (5)", soort: "Eendraads", delen: [
    { naam: "cirkel", c: [[40, 60, 10]] },
    { naam: "schuine lijn naar linksboven met streepje", l: [[30, 50, 10, 10], [10, 10, 0, 20]] },
    { naam: "schuine lijn naar rechtsboven met streepje", l: [[50, 50, 70, 10], [70, 10, 80, 20]] }
  ] },

  // ---------- wisselschakelaar (6) ----------
  { id: "wissel-principe", letters: [["L1", 10, 10, [0, 20, 20, 20]], ["S", 85, 60]], groep: "Wisselschakelaar (6)", soort: "Meerdraads (horizontaal)", delen: [
    { naam: "aansluitklem L1", l: [[0, 20, 20, 20]] },
    { naam: "mes (scharniert bij L1)", l: [[20, 20, 60, 40]] },
    { naam: "uitgangsklem onder", l: [[60, 40, 80, 40]] },
    { naam: "uitgangsklem boven", l: [[60, 0, 80, 0]] },
    { naam: "mechanische verbinding (streepjeslijn)", s: [[40, 30, 40, 40]] },
    { naam: "blokkeersysteem (>)", l: [[40, 40, 50, 50], [50, 50, 40, 60]] },
    { naam: "bediening (⊥)", v: [[40, 60, 40, 70]], l: [[30, 70, 50, 70]] }
  ] },
  { id: "wissel-bedrading", letters: [["S", 95, 35], ["L1", 75, 75, [60, 60, 60, 80]]], groep: "Wisselschakelaar (6)", soort: "Meerdraads (verticaal)", delen: [
    { naam: "klem 1 (boven links)", l: [[40, 0, 40, 20]] },
    { naam: "klem 1' (boven rechts)", l: [[80, 0, 80, 20]] },
    { naam: "mes (scharniert onderaan bij L1)", l: [[40, 20, 60, 60]] },
    { naam: "aansluitklem L1 (onder)", l: [[60, 60, 60, 80]] },
    { naam: "bediening (⊢)", l: [[10, 30, 10, 50]] },
    { naam: "mechanische verbinding van ⊢ tot aan het mes (streepjeslijn)", s: [[10, 40, 50, 40]] },
    { naam: "blokkeersysteem (v onder de streepjeslijn)", l: [[20, 40, 30, 50], [30, 50, 40, 40]] }
  ] },
  { id: "wissel-eenlijnig", letters: [["S", 60, 85]], groep: "Wisselschakelaar (6)", soort: "Eendraads", delen: [
    { naam: "cirkel", c: [[40, 60, 10]] },
    { naam: "schuine lijn naar rechtsboven met streepje", l: [[50, 50, 70, 10], [70, 10, 80, 20]] },
    { naam: "schuine lijn naar linksonder met streepje", l: [[30, 70, 10, 110], [10, 110, 0, 100]] }
  ] },

  // ---------- lamp ----------
  { id: "lamp-principe", letters: [["E1", 50, 50]], groep: "Lamp", soort: "Meerdraads principeschema", delen: [
    { naam: "kruisje", l: [[0, 0, 40, 40], [40, 0, 0, 40]] }
  ] },
  { id: "lamp-bedrading", letters: [["E1", 70, 70]], groep: "Lamp", soort: "Meerdraads bedradingschema", delen: [
    { naam: "kader (streepjeslijn)", s: [[0, 0, 60, 0], [60, 0, 60, 60], [60, 60, 0, 60], [0, 60, 0, 0]] },
    { naam: "kruisje in het kader", l: [[10, 10, 50, 50], [50, 10, 10, 50]] }
  ] }
];
