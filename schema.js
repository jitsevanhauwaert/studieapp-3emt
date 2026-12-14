/* Schema-oefeningen: draden trekken tussen klemmen, met simulatie en automatische verbetering.
   De oefeningen zelf staan in content/schema-oefeningen.js. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var KLEUREN = [
    { id: "zwart", naam: "Zwart (lijndraad)", c: "#222" },
    { id: "blauw", naam: "Blauw (nulleider)", c: "#1f5fbf" },
    { id: "geelgroen", naam: "Geel/groen (beschermgeleider)", c: "#2e9e3e" },
    { id: "oranje", naam: "Oranje (schakeldraad)", c: "#f08a00" },
    { id: "paars", naam: "Paars (schakeldraad)", c: "#8e44ad" },
    { id: "rood", naam: "Rood (wisseldraad)", c: "#d62828" },
    { id: "bruin", naam: "Bruin (wisseldraad)", c: "#8b5a2b" }
  ];
  var KLEUR = {}; KLEUREN.forEach(function (k) { KLEUR[k.id] = k; });
  var ROL = {
    lijn: { naam: "lijndraad", ok: ["zwart"] },
    nul: { naam: "nulleider", ok: ["blauw"] },
    pe: { naam: "beschermgeleider", ok: ["geelgroen"] },
    schakel: { naam: "schakeldraad", ok: ["oranje", "paars"] },
    wissel: { naam: "wisseldraad", ok: ["rood", "bruin"] }
  };

  // ---------- onderdelen: klemmen, contacten en tekening ----------
  // klemmen: [naam, dx, dy]; knoppen: lijst knop-namen; contacten(staat) -> lijst [klemA, klemB] die verbonden zijn
  var G = 20; // rasterafstand
  var ZW = "#222";
  // automaat (F1 16A) verticaal getekend: vierkantje boven, schuin contact
  // automaat zoals op het tekenblad: vaste klem bovenaan met een kruisje, mes scharniert onderaan
  // en wijst schuin naar linksboven, met een zwart verdikt uiteinde
  function automaat(g, x, y1, y2, yc) {
    if (yc == null) yc = y1 + 20;
    lijn(g, x, y1, x, yc, ZW, 2);
    lijn(g, x - 3, yc - 3, x + 3, yc + 3, ZW, 1.4); lijn(g, x + 3, yc - 3, x - 3, yc + 3, ZW, 1.4);
    lijn(g, x, yc + 26, x - 11, yc + 5, ZW, 2);
    var e = el("ellipse", { cx: x - 11, cy: yc + 5, rx: 2.6, ry: 5, fill: ZW, transform: "rotate(" + (-28) + " " + (x - 11) + " " + (yc + 5) + ")" }); g.appendChild(e);
    lijn(g, x, yc + 26, x, y2, ZW, 2);
  }
  var TYPES = {
    bron: {
      klemmen: function (o, s) {
        if (s.soort === "bedrading") return [["L", 140, 160], ["N", 180, 160], ["PE", 240, 40]];
        var k = [["L", 60, 120], ["N", 840, 120]];
        for (var y = 140; y <= 520; y += 20) { k.push(["L@" + y, 60, y]); k.push(["N@" + y, 840, y]); }
        return k;
      },
      vast: function (o, s) {
        if (s.soort === "bedrading") return [];
        var v = []; for (var y = 140; y <= 520; y += 20) { v.push(["L", "L@" + y]); v.push(["N", "N@" + y]); } return v;
      },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o, sim, s) {
        if (s.soort === "bedrading") {
          [["Pe", 40, "#2e9e3e", 240], ["N", 60, "#1f5fbf", 180], ["L", 80, ZW, 140]].forEach(function (r) {
            tekst(g, 2, r[1] + 5, r[0], 13, r[2], 700); lijn(g, 22, r[1], r[3], r[1], r[2], 2.2);
          });
          automaat(g, 140, 80, 160, 96); automaat(g, 180, 60, 160, 96);
          lijn(g, 134, 112, 174, 112, ZW, 1.5, "4 3");
          tekst(g, 196, 104, "-F1", 13, ZW, 700); tekst(g, 196, 120, "16 A", 13, ZW, 700);
        } else {
          tekst(g, 54, 16, "L", 16, ZW, 700); automaat(g, 60, 20, 540); tekst(g, 14, 62, "F1", 13, ZW); tekst(g, 8, 78, "16A", 13, ZW);
          tekst(g, 850, 16, "N", 16, "#1f5fbf", 700); automaat(g, 840, 20, 540); tekst(g, 794, 62, "F1", 13, ZW); tekst(g, 788, 78, "16A", 13, ZW);
        }
      }
    },
    lamp: {
      // alle draden komen toe in het midden van het kruisje; bij bedrading Pe op de hoek rechtsboven
      klemmen: function (o, s) { var k = [["c", 0, 0]]; if (s.soort === "bedrading") k.push(["pe", 20, -20]); return k; },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o, sim, s) {
        var aan = sim.lit[o.id], c = aan ? "#e0a800" : ZW;
        if (aan) circle(g, o.x, o.y, 26, "#fff3b0", "none", 0);
        var r = 16;
        if (s.soort === "bedrading") { rect(g, o.x - 20, o.y - 20, 40, 40, "none", ZW, "8 3 2 3"); r = 14; }
        lijn(g, o.x - r, o.y - r, o.x + r, o.y + r, c, 2.2); lijn(g, o.x + r, o.y - r, o.x - r, o.y + r, c, 2.2);
        tekst(g, o.x + 18, o.y + 36, o.id, 18, ZW, 700);
      }
    },
    enkel: {
      klemmen: function (o, s) { return s.soort === "bedrading" ? [["L", 0, -40], ["1", 0, 40]] : [["L", -40, 0], ["1", 40, 0]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L", "1"]] : []; },
      teken: function (g, o, sim, s) {
        var a = sim.staat[o.id].a;
        if (s.soort === "bedrading") { vPool(g, o.x, o.y, a, o.id, "a", "L1"); vBed(g, o.x - 6, o.y - 2, o.x - 6); tekst(g, o.x - 40, o.y + 34, o.id, 18, ZW, 700); }
        else { hPool(g, o.x, o.y, a, o.id, "a", "L1"); hBed(g, o.x, o.y, o.y + 34); tekst(g, o.x + 26, o.y + 34, o.id, 18, ZW, 700); }
      }
    },
    dubbel: {
      klemmen: function (o, s) {
        return s.soort === "bedrading" ? [["L1", -20, -40], ["L2", 20, -40], ["1", -20, 40], ["2", 20, 40]]
          : [["L1", -40, -20], ["1", 40, -20], ["L2", -40, 20], ["2", 40, 20]];
      },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L1", "1"], ["L2", "2"]] : []; },
      teken: function (g, o, sim, s) {
        var a = sim.staat[o.id].a;
        if (s.soort === "bedrading") {
          vPool(g, o.x - 20, o.y, a, o.id, "a", "L1"); vPool(g, o.x + 20, o.y, a, o.id, "a", "L2");
          vBed(g, o.x - 26, o.y - 2, o.x + 14); tekst(g, o.x + 30, o.y + 34, o.id, 18, ZW, 700);
        } else {
          hPool(g, o.x, o.y - 20, a, o.id, "a", "L1"); hPool(g, o.x, o.y + 20, a, o.id, "a", "L2");
          lijn(g, o.x, o.y - 14, o.x, o.y + 26, ZW, 1.5, "5 4"); hBed(g, o.x, o.y + 20, o.y + 54); tekst(g, o.x + 26, o.y + 54, o.id, 18, ZW, 700);
        }
      }
    },
    dubbeleaansteking: {
      klemmen: function (o, s) {
        return s.soort === "bedrading" ? [["L", -20, -60], ["1", -20, 40], ["2", 20, 40]] : [["L", -60, -20], ["1", 40, -20], ["2", 40, 20]];
      },
      knoppen: ["a", "b"],
      contacten: function (st) { var c = []; if (st.a) c.push(["L", "1"]); if (st.b) c.push(["L", "2"]); return c; },
      teken: function (g, o, sim, s) {
        var st = sim.staat[o.id];
        if (s.soort === "bedrading") {
          lijn(g, o.x - 20, o.y - 60, o.x - 20, o.y - 40, ZW, 2); lijn(g, o.x - 20, o.y - 40, o.x + 20, o.y - 40, ZW, 2); circle(g, o.x - 20, o.y - 40, 3, ZW, ZW);
          vPool(g, o.x - 20, o.y, st.a, o.id, "a", ""); vPool(g, o.x + 20, o.y, st.b, o.id, "b", "");
          vBed(g, o.x - 26, o.y - 2, o.x - 26); vBed(g, o.x + 14, o.y - 2, o.x + 14);
          tekst(g, o.x - 14, o.y - 46, "L1", 11, "#555"); tekst(g, o.x + 30, o.y + 34, o.id, 18, ZW, 700);
          tekst(g, o.x - 34, o.y + 54, "a", 12, "#888"); tekst(g, o.x + 24, o.y + 54, "b", 12, "#888");
        } else {
          lijn(g, o.x - 60, o.y - 20, o.x - 40, o.y - 20, ZW, 2); lijn(g, o.x - 40, o.y - 20, o.x - 40, o.y + 20, ZW, 2); circle(g, o.x - 40, o.y - 20, 3, ZW, ZW);
          hPool(g, o.x, o.y - 20, st.a, o.id, "a", ""); hPool(g, o.x, o.y + 20, st.b, o.id, "b", "");
          hBed(g, o.x, o.y - 20, o.y + 2); hBed(g, o.x, o.y + 20, o.y + 44);
          tekst(g, o.x - 66, o.y - 28, "L1", 11, "#555"); tekst(g, o.x + 26, o.y + 44, o.id, 18, ZW, 700);
          tekst(g, o.x + 24, o.y - 30, "a", 12, "#888"); tekst(g, o.x + 24, o.y + 12, "b", 12, "#888");
        }
      }
    },
    wissel: {
      klemmen: function (o, s) {
        if (s.soort === "bedrading") return [["L", 0, 40], ["1", -20, -40], ["1'", 20, -40]];
        var m = o.spiegel ? -1 : 1; return [["L", -40 * m, 0], ["1", 40 * m, 20], ["1'", 40 * m, -20]];
      },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L", "1'"]] : [["L", "1"]]; },
      teken: function (g, o, sim, s) {
        var a = sim.staat[o.id].a, l, hit;
        if (s.soort === "bedrading") {
          lijn(g, o.x, o.y + 40, o.x, o.y + 16, ZW, 2);
          lijn(g, o.x - 20, o.y - 40, o.x - 20, o.y - 18, ZW, 2); lijn(g, o.x + 20, o.y - 40, o.x + 20, o.y - 18, ZW, 2);
          l = lijn(g, o.x, o.y + 16, a ? o.x + 18 : o.x - 18, o.y - 18, ZW, 2.5);
          hit = rect(g, o.x - 26, o.y - 24, 52, 44, "rgba(0,0,0,0)", "none");
          vBed(g, o.x - 12, o.y + 2, o.x - 8);
          tekst(g, o.x + 6, o.y + 38, "L1", 11, "#555"); tekst(g, o.x + 30, o.y + 10, o.id, 18, ZW, 700);
        } else {
          var m = o.spiegel ? -1 : 1;
          lijn(g, o.x - 40 * m, o.y, o.x - 20 * m, o.y, ZW, 2);
          lijn(g, o.x + 20 * m, o.y - 20, o.x + 40 * m, o.y - 20, ZW, 2); lijn(g, o.x + 20 * m, o.y + 20, o.x + 40 * m, o.y + 20, ZW, 2);
          l = lijn(g, o.x - 20 * m, o.y, o.x + 18 * m, a ? o.y - 18 : o.y + 18, ZW, 2.5);
          hit = rect(g, o.x - 24, o.y - 24, 48, 48, "rgba(0,0,0,0)", "none");
          hBed(g, o.x, o.y + 4, o.y + 44);
          tekst(g, o.x - 40 * m - (m < 0 ? 0 : 0), o.y - 8, "L1", 11, "#555"); tekst(g, o.x + 14, o.y + 50, o.id, 18, ZW, 700);
        }
        klikbaar(l, o.id, "a"); klikbaar(hit, o.id, "a");
      }
    }
  };
  // ---------- schakelaars tekenen met de symbolen uit "Symbolen tekenen" (content/symbolen.js) ----------
  // per type en schema: welk symbool, waar het symbool t.o.v. het onderdeel staat (dx, dy),
  // waar de klemmen liggen (in coördinaten van het symbool) en waar elk mes naartoe draait.
  var SYMBOOL = {
    principe: {
      enkel: { id: "enkel-principe", dx: -40, dy: 0, klem: { L: [0, 0], "1": [80, 0] }, mes: [{ knop: "a", naar: [20, 0] }] },
      dubbel: { id: "dubbel-principe", dx: -40, dy: -20, klem: { L1: [0, 0], "1": [80, 0], L2: [0, 40], "2": [80, 40] }, mes: [{ knop: "a", naar: [20, 0] }, { knop: "a", naar: [20, 40] }] },
      dubbeleaansteking: { id: "dubbeleaansteking-principe", dx: -60, dy: -20, klem: { L: [0, 0], "1": [100, 0], "2": [100, 60] }, mes: [{ knop: "a", naar: [40, 0] }, { knop: "b", naar: [40, 60] }] },
      wissel: { id: "wissel-principe", dx: -40, dy: -20, klem: { L: [0, 20], "1": [80, 40], "1'": [80, 0] }, mes: [{ knop: "a", naar: [60, 0], wissel: true }] }
    },
    bedrading: {
      enkel: { id: "enkel-bedrading", dx: -50, dy: -40, klem: { L: [50, 0], "1": [50, 80] }, mes: [{ knop: "a", naar: [50, 20] }] },
      dubbel: { id: "dubbel-bedrading", dx: -70, dy: -40, klem: { L1: [50, 0], L2: [90, 0], "1": [50, 80], "2": [90, 80] }, mes: [{ knop: "a", naar: [50, 20] }, { knop: "a", naar: [90, 20] }] },
      dubbeleaansteking: { id: "dubbeleaansteking-bedrading", dx: -70, dy: -60, klem: { L: [50, 0], "1": [50, 100], "2": [130, 100] }, mes: [{ knop: "a", naar: [50, 40] }, { knop: "b", naar: [130, 40] }] },
      wissel: { id: "wissel-bedrading", dx: -50, dy: -40, klem: { L: [50, 80], "1": [30, 0], "1'": [70, 0] }, mes: [{ knop: "a", naar: [70, 20], wissel: true }] }
    }
  };
  function symboolVoor(type, s) {
    var c = SYMBOOL[s.soort === "bedrading" ? "bedrading" : "principe"][type];
    if (!c || !window.SYMBOLEN) return null;
    var sym = window.SYMBOLEN.filter(function (x) { return x.id === c.id; })[0];
    if (!sym) return null;
    var messen = sym.delen.filter(function (dl) { return /^mes/i.test(dl.naam) && dl.l && dl.l.length; });
    if (messen.length < c.mes.length) return null;
    return { c: c, sym: sym, messen: messen };
  }
  // positie van een punt van het symbool op het schema (met spiegeling voor een omgedraaide wissel)
  function plek(o, c, p) { var x = c.dx + p[0]; if (o.spiegel) x = -x; return [o.x + x, o.y + c.dy + p[1]]; }
  function symboolKlemmen(type) {
    return function (o, s) {
      var info = symboolVoor(type, s);
      if (!info) return OUD[type].klemmen(o, s);
      return Object.keys(info.c.klem).map(function (k) { var p = plek(o, info.c, info.c.klem[k]); return [k, p[0] - o.x, p[1] - o.y]; });
    };
  }
  function symboolTeken(type) {
    return function (g, o, sim, s) {
      var info = symboolVoor(type, s);
      if (!info) return OUD[type].teken(g, o, sim, s);
      var c = info.c, st = sim.staat[o.id];
      function L(q, w, dash) { var a = plek(o, c, [q[0], q[1]]), b = plek(o, c, [q[2], q[3]]); return lijn(g, a[0], a[1], b[0], b[1], ZW, w, dash); }
      info.sym.delen.forEach(function (dl) {
        var mi = info.messen.indexOf(dl);
        (dl.s || []).concat(dl.v || []).forEach(function (q) { L(q, 1.5, "4 3"); });
        (dl.p || []).forEach(function (q) { var a = plek(o, c, q); circle(g, a[0], a[1], 3.5, ZW, ZW); });
        (dl.l || []).forEach(function (q, li) {
          if (mi < 0 || li > 0) return L(q, 2);
          var m = c.mes[mi], aan = st[m.knop];
          // het uiteinde van het mes dat het dichtst bij zijn tegencontact ligt, beweegt; het andere is het scharnier
          var dA = Math.hypot(q[0] - m.naar[0], q[1] - m.naar[1]), dB = Math.hypot(q[2] - m.naar[0], q[3] - m.naar[1]);
          var draai = dA < dB ? [q[2], q[3]] : [q[0], q[1]], vrij = dA < dB ? [q[0], q[1]] : [q[2], q[3]];
          var eind = aan ? m.naar : vrij;
          var l = L([draai[0], draai[1], eind[0], eind[1]], 2.5);
          klikbaar(l, o.id, m.knop);
          var a = plek(o, c, draai), b = plek(o, c, m.naar), v = plek(o, c, vrij);
          var x0 = Math.min(a[0], b[0], v[0]) - 8, y0 = Math.min(a[1], b[1], v[1]) - 8;
          var hit = rect(g, x0, y0, Math.max(a[0], b[0], v[0]) + 8 - x0, Math.max(a[1], b[1], v[1]) + 8 - y0, "rgba(0,0,0,0)", "none");
          klikbaar(hit, o.id, m.knop);
        });
      });
      (info.sym.letters || []).forEach(function (q) {
        var a = plek(o, c, [q[1], q[2]]);
        if (q[0] === "S") tekst(g, a[0] - 6, a[1] + 6, o.id, 18, ZW, 700);
        else tekst(g, a[0] - 6, a[1] + 4, q[0], 11, "#555");
      });
      if (type === "dubbeleaansteking") {
        var pa = plek(o, c, c.klem["1"]), pb = plek(o, c, c.klem["2"]);
        tekst(g, pa[0] - 14, pa[1] - 6, "a", 12, "#888"); tekst(g, pb[0] - 14, pb[1] - 6, "b", 12, "#888");
      }
    };
  }
  var OUD = {};
  ["enkel", "dubbel", "dubbeleaansteking", "wissel"].forEach(function (t) {
    OUD[t] = { klemmen: TYPES[t].klemmen, teken: TYPES[t].teken };
    TYPES[t].klemmen = symboolKlemmen(t); TYPES[t].teken = symboolTeken(t);
  });

  // verticaal contact (bedradingschema): klem boven en onder, mes scharniert onderaan
  function vPool(g, x, y, aan, id, knop, label) {
    lijn(g, x, y - 40, x, y - 20, ZW, 2); lijn(g, x, y + 40, x, y + 14, ZW, 2);
    var l = aan ? lijn(g, x, y + 14, x, y - 20, ZW, 2.5) : lijn(g, x, y + 14, x - 12, y - 20, ZW, 2.5);
    klikbaar(l, id, knop); var hit = rect(g, x - 18, y - 24, 36, 40, "rgba(0,0,0,0)", "none"); klikbaar(hit, id, knop);
    if (label) tekst(g, x + 5, y - 28, label, 11, "#555");
  }
  // bediening links van een verticaal contact: |-v- - -
  function vBed(g, x, y, tot) {
    lijn(g, x - 26, y - 7, x - 26, y + 7, ZW, 1.5); lijn(g, x - 26, y, x - 18, y, ZW, 1.5);
    lijn(g, x - 18, y - 5, x - 15, y + 1, ZW, 1.3); lijn(g, x - 15, y + 1, x - 12, y - 5, ZW, 1.3);
    if (tot > x - 10) lijn(g, x - 10, y, tot, y, ZW, 1.3, "4 3");
  }
  // horizontaal contact (principeschema): klem links (L) en rechts, mes scharniert rechts, vrij uiteinde links onder
  function hPool(g, x, y, aan, id, knop, label, kort) {
    if (!kort) lijn(g, x - 40, y, x - 20, y, ZW, 2);
    lijn(g, x + 20, y, x + 40, y, ZW, 2);
    var l = aan ? lijn(g, x - 20, y, x + 20, y, ZW, 2.5) : lijn(g, x - 22, y + 12, x + 20, y, ZW, 2.5);
    klikbaar(l, id, knop); var hit = rect(g, x - 24, y - 14, 48, 30, "rgba(0,0,0,0)", "none"); klikbaar(hit, id, knop);
    if (label) tekst(g, x - 40, y - 6, label, 11, "#555");
  }
  // bediening onder een horizontaal contact: V en |
  function hBed(g, x, y, onder) {
    lijn(g, x, y + 6, x, onder - 14, ZW, 1.3, "3 3");
    lijn(g, x - 4, onder - 14, x + 2, onder - 10, ZW, 1.3); lijn(g, x + 2, onder - 10, x - 4, onder - 6, ZW, 1.3);
    lijn(g, x, onder - 6, x, onder, ZW, 1.5); lijn(g, x - 8, onder, x + 8, onder, ZW, 2);
  }
  function el(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function lijn(g, x1, y1, x2, y2, c, w, dash) { var e = el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, "stroke-width": w, "stroke-linecap": "round" }); if (dash) e.setAttribute("stroke-dasharray", dash); g.appendChild(e); return e; }
  function rect(g, x, y, w, h, f, s, dash) { var e = el("rect", { x: x, y: y, width: w, height: h, fill: f, stroke: s, rx: 6 }); if (dash) e.setAttribute("stroke-dasharray", dash); g.appendChild(e); return e; }
  function circle(g, x, y, r, f, s, w, op) { var e = el("circle", { cx: x, cy: y, r: r, fill: f, stroke: s, "stroke-width": w || 1 }); if (op) e.setAttribute("opacity", op); g.appendChild(e); return e; }
  function tekst(g, x, y, t, size, c, wgt) { var e = el("text", { x: x, y: y, "font-size": size, fill: c, "font-family": "Segoe UI, sans-serif" }); if (wgt) e.setAttribute("font-weight", wgt); e.textContent = t; g.appendChild(e); return e; }
  function klikbaar(e, comp, knop) { e.setAttribute("data-knop", comp + "|" + knop); e.style.cursor = "pointer"; }
  // ---------- model ----------
  function model(s) {
    var klemmen = [], pos = {}, knoppen = [], vast = [];
    s.onderdelen.forEach(function (o) {
      var t = TYPES[o.type];
      t.klemmen(o, s).forEach(function (k) { var id = o.id + "." + k[0]; klemmen.push({ id: id, comp: o, naam: k[0] }); pos[id] = [o.x + k[1], o.y + k[2]]; });
      if (o.type === "lamp") ["a", "b", "x"].forEach(function (n) { var id = o.id + "." + n; klemmen.push({ id: id, comp: o, naam: n, verborgen: true }); pos[id] = [o.x, o.y]; });
      t.knoppen.forEach(function (k) { knoppen.push([o.id, k]); });
      if (t.vast) t.vast(o, s).forEach(function (v) { vast.push([o.id + "." + v[0], o.id + "." + v[1]]); });
    });
    return { klemmen: klemmen, pos: pos, knoppen: knoppen, vast: vast };
  }

  // draden die in het midden van een lamp toekomen: de eerste is pool a, de tweede pool b, de rest telt niet mee
  function verdeel(draden) {
    var tel = {};
    function map(id) {
      if (!/\.c$/.test(id)) return id;
      var l = id.slice(0, -2); tel[l] = (tel[l] || 0) + 1;
      return l + (tel[l] === 1 ? ".a" : tel[l] === 2 ? ".b" : ".x");
    }
    var uit = draden.map(function (d) { return { a: map(d.a), b: map(d.b), kleur: d.kleur }; });
    uit.teVeel = Object.keys(tel).filter(function (l) { return tel[l] > 2; });
    return uit;
  }
  function UF(ids) { var p = {}; ids.forEach(function (i) { p[i] = i; }); function f(x) { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; } return { find: f, union: function (a, b) { p[f(a)] = f(b); } }; }

  // staat: { S1: {a:true}, ... }
  function simuleer(s, m, draden, staat) {
    draden = verdeel(draden);
    var u = UF(m.klemmen.map(function (k) { return k.id; }));
    draden.forEach(function (d) { u.union(d.a, d.b); });
    m.vast.forEach(function (v) { u.union(v[0], v[1]); });
    s.onderdelen.forEach(function (o) { TYPES[o.type].contacten(staat[o.id] || {}).forEach(function (c) { u.union(o.id + "." + c[0], o.id + "." + c[1]); }); });
    var L = u.find("bron.L"), N = u.find("bron.N"), PE = m.pos["bron.PE"] ? u.find("bron.PE") : null;
    var kort = L === N || (PE && (L === PE || N === PE));
    var lit = {};
    s.onderdelen.forEach(function (o) {
      if (o.type !== "lamp") return;
      var a = u.find(o.id + ".a"), b = u.find(o.id + ".b");
      lit[o.id] = !kort && ((a === L && b === N) || (a === N && b === L));
    });
    return { u: u, L: L, N: N, PE: PE, kort: kort, lit: lit, staat: staat };
  }

  function alleStaten(m) {
    var n = m.knoppen.length, uit = [];
    for (var i = 0; i < (1 << n); i++) {
      var st = {};
      m.knoppen.forEach(function (k, j) { st[k[0]] = st[k[0]] || {}; st[k[0]][k[1]] = !!(i & (1 << j)); });
      uit.push(st);
    }
    return uit;
  }

  function verwacht(s, lamp, st) {
    var r = s.lampen[lamp];
    if (r === "wissel") return null;
    var p = r.split("."); return !!(st[p[0]] && st[p[0]][p[1] || "a"]);
  }

  // klemmen waar een aftakpunt hoort: een draad op de L- of N-lijn, of 2 draden of meer op één klem
  function nodigePunten(m, draden) {
    var tel = {}; draden.forEach(function (d) { tel[d.a] = (tel[d.a] || 0) + 1; tel[d.b] = (tel[d.b] || 0) + 1; });
    return m.klemmen.filter(function (k) { return k.naam !== "c" && !k.verborgen && (tel[k.id] > 1 || (tel[k.id] && k.naam.indexOf("@") > 0)); }).map(function (k) { return k.id; });
  }

  function controleer(s, m, draden, punten, dozen, knopen) {
    m = metKnopen(m, knopen);
    if (punten && knopen) punten = punten.concat(knopen.map(knoopId));
    var fouten = [];
    if (!draden.length) return ["Je hebt nog geen draden getrokken."];
    if (punten) {
      var nodig = nodigePunten(m, draden);
      var mist = nodig.filter(function (id) { return punten.indexOf(id) < 0; }).length;
      var teveel = punten.filter(function (id) { return nodig.indexOf(id) < 0; }).length;
      if (mist) fouten.push(mist === 1 ? "Er ontbreekt een aftakpunt. Waar een draad aftakt (op de L- of N-lijn, of waar 2 draden op dezelfde klem komen) zet je een aftakpunt." : "Er ontbreken " + mist + " aftakpunten. Waar een draad aftakt (op de L- of N-lijn, of waar 2 draden op dezelfde klem komen) zet je een aftakpunt.");
      if (teveel) fouten.push(teveel === 1 ? "Er staat een aftakpunt op een plaats waar geen draad aftakt." : "Er staan " + teveel + " aftakpunten op plaatsen waar geen draad aftakt.");
    }
    verdeel(draden).teVeel.forEach(function (l) { fouten.push("Aan lamp " + l + " komen maar 2 draden toe (plus de beschermgeleider). Maak aftakkingen aan de schakelaar of aan de lijn."); });
    var staten = alleStaten(m), lampen = Object.keys(s.lampen);
    var werkingOk = true, kortsluiting = false, nietAfgeschakeld = {};
    var wisselRef = {};
    staten.forEach(function (st) {
      var r = simuleer(s, m, draden, st);
      if (r.kort) { kortsluiting = true; werkingOk = false; return; }
      lampen.forEach(function (l) {
        var v = verwacht(s, l, st);
        if (v === null) {
          // wissel: lamp moet de pariteit van de knoppen volgen (of omgekeerd)
          var par = 0; m.knoppen.forEach(function (k) { if (st[k[0]][k[1]]) par ^= 1; });
          var w = r.lit[l] ? 1 : 0; var rel = w ^ par;
          if (wisselRef[l] === undefined) wisselRef[l] = rel; else if (wisselRef[l] !== rel) werkingOk = false;
          v = r.lit[l];
        } else if (r.lit[l] !== v) werkingOk = false;
        if (!r.lit[l]) {
          var a = r.u.find(l + ".a"), b = r.u.find(l + ".b");
          (s.afschakelen || ["L"]).forEach(function (pool) {
            var P = pool === "L" ? r.L : r.N;
            if (a === P || b === P) nietAfgeschakeld[pool] = true;
          });
        }
      });
    });
    if (kortsluiting) fouten.push("Kortsluiting! Ergens raken de lijndraad en de nulleider (of de beschermgeleider) elkaar zonder lamp ertussen.");
    else if (!werkingOk) fouten.push("De schakeling werkt nog niet zoals gevraagd. Probeer de schakelaars uit en kijk welke lamp niet goed reageert.");
    if (!kortsluiting && werkingOk) {
      if (nietAfgeschakeld.L) fouten.push("Als de lamp uit is, staat er nog spanning (lijndraad) op de lamp. De schakelaar moet de lijndraad onderbreken, niet de nulleider.");
      if (nietAfgeschakeld.N) fouten.push("Bij een dubbelpolige schakeling moet de schakelaar ook de nulleider onderbreken.");
    }
    if (s.soort === "bedrading") {
      var r0 = simuleer(s, m, draden, staten[0]);
      lampen.forEach(function (l) { if (r0.u.find(l + ".pe") !== r0.PE) fouten.push("De beschermgeleider (geel/groen) is niet aangesloten op " + l + "."); });
    }
    if (s.leiding && dozen) controleerLeiding(s, m, draden, dozen).forEach(function (f) { fouten.push(f); });
    {
      // kleuren
      var kleurFout = {};
      draden.forEach(function (d) {
        var rol = rolVan(s, m, draden, d);
        var ok = ROL[rol].ok.slice();
        if (rol === "schakel" && s.afschakelen && s.afschakelen.indexOf("N") >= 0 && aanNulKant(s, m, draden, d)) ok.push("blauw");
        if (ok.indexOf(d.kleur) < 0) kleurFout[rol] = true;
      });
      Object.keys(kleurFout).forEach(function (rol) { fouten.push("Kijk de kleur na van de " + ROL[rol].naam + ". Die moet " + ROL[rol].ok.join(" of ") + " zijn."); });
    }
    return fouten;
  }

  // rol van een draad bepalen aan de hand van het vaste net (alleen draden, geen schakelcontacten)
  function vastNet(m, draden) { draden = verdeel(draden); var u = UF(m.klemmen.map(function (k) { return k.id; })); draden.forEach(function (d) { u.union(d.a, d.b); }); m.vast.forEach(function (v) { u.union(v[0], v[1]); }); return u; }
  function rolVan(s, m, draden, d) {
    var u = vastNet(m, draden), n = u.find(/\.c$/.test(d.a) ? d.b : d.a);
    if (n === u.find("bron.L")) return "lijn";
    if (n === u.find("bron.N")) return "nul";
    if (m.pos["bron.PE"] && n === u.find("bron.PE")) return "pe";
    var lamp = m.klemmen.some(function (k) { return k.comp.type === "lamp" && u.find(k.id) === n; });
    return lamp ? "schakel" : "wissel";
  }
  function aanNulKant(s, m, draden, d) {
    var aan = {}; m.knoppen.forEach(function (k) { aan[k[0]] = aan[k[0]] || {}; aan[k[0]][k[1]] = true; });
    var r = simuleer(s, m, draden, aan); return r.u.find(/\.c$/.test(d.a) ? d.b : d.a) === r.N;
  }

  // ---------- leidingschema, aftakdozen en buizen (alleen bij een bedradingschema) ----------
  function haaks(pts) {
    var uit = [pts[0]];
    for (var i = 1; i < pts.length; i++) {
      var p = uit[uit.length - 1], q = pts[i];
      if (p[0] !== q[0] && p[1] !== q[1]) uit.push([q[0], p[1]]);
      uit.push(q);
    }
    return uit;
  }
  // verbindingspunten die leerlingen in een aftakdoos zetten, worden extra klemmen
  function metKnopen(m, knopen) {
    if (!knopen || !knopen.length) return m;
    var n = { klemmen: m.klemmen.slice(), pos: Object.assign({}, m.pos), knoppen: m.knoppen, vast: m.vast };
    knopen.forEach(function (q) { var id = knoopId(q); n.klemmen.push({ id: id, comp: { id: "knoop", type: "knoop" }, naam: "k", knoop: true }); n.pos[id] = q; });
    return n;
  }
  function knoopId(q) { return "knoop." + q[0] + "_" + q[1]; }
  function binnen(r, x, y) { return x >= Math.min(r[0], r[2]) && x <= Math.max(r[0], r[2]) && y >= Math.min(r[1], r[3]) && y <= Math.max(r[1], r[3]); }
  // zones op het bedradingschema: eerst de aftakdozen, dan F1 en de toestellen
  function zones(s, m, dozen) {
    var z = dozen.map(function (r, i) { return { id: "doos" + i, r: r }; });
    z.push({ id: "bron", r: [96, 16, 264, 172] });
    s.onderdelen.forEach(function (o) {
      if (o.type === "bron") return;
      if (o.type === "lamp") { z.push({ id: o.id, r: [o.x - 26, o.y - 26, o.x + 26, o.y + 26] }); return; }
      var xs = [], ys = [];
      m.klemmen.forEach(function (k) { if (k.comp === o) { xs.push(m.pos[k.id][0]); ys.push(m.pos[k.id][1]); } });
      z.push({ id: o.id, r: [Math.min.apply(0, xs) - 30, Math.min.apply(0, ys) - 16, Math.max.apply(0, xs) + 30, Math.max.apply(0, ys) + 16] });
    });
    return z;
  }
  // langs welke zones loopt een draad?
  function route(z, pts) {
    var weg = haaks(pts), uit = [];
    function zone(x, y) { for (var i = 0; i < z.length; i++) if (binnen(z[i].r, x, y)) return z[i].id; return null; }
    for (var i = 0; i < weg.length; i++) {
      var a = weg[i], b = weg[i + 1] || a, n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4));
      for (var j = 0; j <= n; j++) { var id = zone(a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n); if (id && uit[uit.length - 1] !== id) uit.push(id); }
    }
    return uit;
  }
  function permutaties(n) { if (n <= 1) return [n ? [0] : []]; var uit = []; permutaties(n - 1).forEach(function (p) { for (var i = 0; i <= p.length; i++) { var q = p.slice(); q.splice(i, 0, n - 1); uit.push(q); } }); return uit; }
  function controleerLeiding(s, m, draden, dozen) {
    var L = s.leiding, nD = L.dozen.length;
    // het kader rond F1 tekenen de leerlingen zelf; het telt niet als aftakdoos
    var f1 = dozen.filter(function (r) { return binnen(r, 140, 100) && binnen(r, 180, 100); });
    dozen = dozen.filter(function (r) { return f1.indexOf(r) < 0; });
    var f1fout = f1.length ? [] : ["Teken ook het kader (streep-punt) rond F1, zoals op het leidingschema. Kies Aftakdoos en klik op 2 hoeken rond de automaat."];
    if (!dozen.length && !nD) return f1fout;
    if (!dozen.length) return f1fout.concat(["Teken de aftakdoos" + (nD > 1 ? "sen" : "") + " zoals op het leidingschema: kies Aftakdoos en klik op 2 hoeken."]);
    if (dozen.length !== nD) return f1fout.concat(["Op het leidingschema staan " + nD + " aftakdoos" + (nD > 1 ? "sen" : "") + ", jij tekende er " + dozen.length + "."]);
    var z = zones(s, m, dozen), routes = draden.map(function (d) { return route(z, [m.pos[d.a]].concat(d.pts || [], [m.pos[d.b]])); });
    function naam(id) { return id === "bron" ? "F1" : /^D/.test(id) ? (nD > 1 ? "aftakdoos " + id : "de aftakdoos") : id; }
    var beste = null;
    permutaties(nD).forEach(function (perm) {
      var map = {}; perm.forEach(function (j, i) { map["doos" + j] = L.dozen[i].id; });
      var buis = {}, tel = {}, fout = [];
      L.buizen.forEach(function (b) { buis[[b[0], b[1]].sort().join("|")] = b; });
      routes.forEach(function (r, i) {
        r = r.map(function (id) { return map[id] || id; });
        for (var k = 1; k < r.length; k++) {
          var key = [r[k - 1], r[k]].sort().join("|");
          if (!buis[key]) { var d = draden[i]; fout.push("Een " + (ROL[rolVan(s, m, draden, d)] || { naam: "draad" }).naam + " loopt van " + naam(r[k - 1]) + " naar " + naam(r[k]) + ", maar daar ligt geen buis. Volg de buizen van het leidingschema" + (nD ? " en laat de draden door de aftakdoos lopen." : ".")); }
          else tel[key] = (tel[key] || 0) + 1;
        }
      });
      if (!fout.length) Object.keys(buis).forEach(function (key) {
        var b = buis[key], n = tel[key] || 0;
        if (n !== b[2]) fout.push("In de buis tussen " + naam(b[0]) + " en " + naam(b[1]) + " horen " + b[2] + " draden, jij tekende er " + n + "." + (n > b[2] ? " Maak de aftakkingen in de aftakdoos." : ""));
      });
      fout = fout.filter(function (f, i) { return fout.indexOf(f) === i; });
      if (!beste || fout.length < beste.length) beste = fout;
    });
    return f1fout.concat(beste);
  }
  // het leidingschema zelf: eendraads symbolen op dezelfde plaats als op het tekenvlak
  function tekenLeiding(svg, s) {
    var L = s.leiding, plek = {}, W = 4;
    s.onderdelen.forEach(function (o) { plek[o.id] = [o.x, o.y]; });
    plek.bron = [180, 90];
    L.dozen.forEach(function (d) { plek[d.id] = [d.x, d.y]; });
    var g = el("g", {}); svg.appendChild(g);
    function streepjes(a, b, n) {
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, hor = a[1] === b[1];
      for (var i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 12; if (hor) lijn(g, mx + o - 8, my + 12, mx + o + 8, my - 12, ZW, 3); else lijn(g, mx - 12, my + o + 8, mx + 12, my + o - 8, ZW, 3); }
    }
    lijn(g, 20, 90, 100, 90, ZW, W); streepjes([20, 90], [100, 90], 3);
    L.buizen.forEach(function (b) {
      var a = b[0] === "bron" ? [260, 90] : plek[b[0]], e = b[1] === "bron" ? [260, 90] : plek[b[1]], pts = [a];
      if (b[3] === "vh") { if (a[0] !== e[0] && a[1] !== e[1]) pts.push([a[0], e[1]]); } else if (a[0] !== e[0] && a[1] !== e[1]) pts.push([e[0], a[1]]);
      pts.push(e);
      var lang = 0, li = 0;
      for (var i = 1; i < pts.length; i++) { var l = Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]); if (l > lang) { lang = l; li = i; } lijn(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ZW, W); }
      streepjes(pts[li - 1], pts[li], b[2]);
    });
    var k = rect(g, 100, 20, 160, 140, "#fff", ZW, "14 6 3 6"); k.setAttribute("stroke-width", 3);
    tekst(g, 130, 82, "-F1", 30, ZW, 700); tekst(g, 130, 118, "16 A", 30, ZW, 700);
    s.onderdelen.forEach(function (o) {
      var p = plek[o.id];
      if (o.type === "bron") return;
      if (o.type === "lamp") { lijn(g, p[0] - 24, p[1] - 24, p[0] + 24, p[1] + 24, ZW, W); lijn(g, p[0] + 24, p[1] - 24, p[0] - 24, p[1] + 24, ZW, W); tekst(g, p[0] + 26, p[1] + 54, o.id, 30, ZW, 700); return; }
      var sym = window.SYMBOLEN && window.SYMBOLEN.filter(function (x) { return x.id === o.type + "-eenlijnig"; })[0];
      if (!sym) { circle(g, p[0], p[1], 16, "#fff", ZW, W); return; }
      var c = null; sym.delen.forEach(function (dl) { (dl.c || []).forEach(function (q) { if (!c) c = q; }); });
      var f = 1.8, ox = p[0] - (c ? c[0] : 0) * f, oy = p[1] - (c ? c[1] : 0) * f, gs = el("g", { transform: "translate(" + ox + " " + oy + ") scale(" + f + ")" }); g.appendChild(gs);
      sym.delen.forEach(function (dl) {
        (dl.l || []).forEach(function (q) { lijn(gs, q[0], q[1], q[2], q[3], ZW, 2.2); });
        (dl.s || []).forEach(function (q) { lijn(gs, q[0], q[1], q[2], q[3], ZW, 2.2, "4 3"); });
        (dl.v || []).forEach(function (q) { lijn(gs, q[0], q[1], q[2], q[3], ZW, 2.2); });
        (dl.c || []).forEach(function (q) { circle(gs, q[0], q[1], q[2], "#fff", ZW, 2.2); });
      });
      tekst(g, p[0] + 30, p[1] + 44, o.id, 30, ZW, 700);
    });
    L.dozen.forEach(function (d) { circle(g, d.x, d.y, 16, "#fff", ZW, W); circle(g, d.x, d.y, 5, ZW, ZW); if (L.dozen.length > 1) tekst(g, d.x + 20, d.y - 20, d.id, 26, "#555"); });
  }

  // ---------- scherm ----------
  function open(app, s, terug, opslaan) {
    var m0 = model(s), m = m0, draden = [], bezig = null, kleur = "zwart", muis = null;
    var dozen = [], knopen = [], doosModus = false, doosStart = null, LD = !!s.leiding;
    var staat = {}; m.knoppen.forEach(function (k) { staat[k[0]] = staat[k[0]] || {}; staat[k[0]][k[1]] = false; });
    var geschiedenis = [], punten = [], puntModus = false;
    try { var bewaard = JSON.parse(localStorage.getItem("s3emt:schema-v2:" + s.id)); if (bewaard) draden = bewaard; } catch (e) {}
    try { var bp = JSON.parse(localStorage.getItem("s3emt:schema-pt:" + s.id)); if (bp) punten = bp; } catch (e) {}
    if (LD) try { var bd = JSON.parse(localStorage.getItem("s3emt:schema-dz:" + s.id)); if (bd) { dozen = bd.dozen || []; knopen = bd.knopen || []; } } catch (e) {}
    function herModel() { m = metKnopen(m0, knopen); }
    herModel();

    app.innerHTML = "<a class='back' href='" + terug + "'>← Terug</a><h1>" + esc(s.titel) + "</h1>" + (LD ? "<div class='schema-kop'><div>" : "") + "<p>" + esc(s.opdracht) + "</p>" +
      "<div class='schema-uitleg muted'>Kies een kleur. Klik op een aansluitklem (het uiteinde van een symbool, dat geel kleurt als je er met de muis over gaat), op de L- of N-lijn of op het midden van een lamp om een draad te beginnen, klik op puntjes van het raster om een hoek te maken, en klik op een tweede klem om de draad af te werken. Esc of rechtsklik stopt de draad. Klik op een draad om hem te wissen en op een schakelaar om hem om te schakelen. Denk zelf aan de aftakpunten: kies <b>● Aftakpunt</b> en klik op de plaats waar een draad aftakt (nog eens klikken haalt het weg)." + (LD ? "</div><div class='schema-uitleg muted'><b>Leidingschema:</b> teken met <b>Aftakdoos</b> het kader rond F1 en de aftakdoos (klik telkens op 2 hoeken) en laat elke draad door de buizen lopen. Aftakken doe je in de aftakdoos: kies <b>Aftakpunt</b>, klik op een puntje in de doos en verbind er je draden aan." : "") + "</div>" +
      (LD ? "</div><div class='leiding-wrap'><div class='leiding-titel'>Leidingschema</div><svg id='leiding' viewBox='0 0 900 560' role='img' aria-label='Leidingschema'></svg></div></div>" : "") +
      "<div class='kleuren' id='kleuren'>" + KLEUREN.map(function (k) { return "<button class='kleur' data-k='" + k.id + "' title='" + esc(k.naam) + "'><span style='background:" + (k.id === "geelgroen" ? "repeating-linear-gradient(45deg,#2e9e3e 0 6px,#f2d22e 6px 12px)" : k.c) + "'></span>" + esc(k.naam.split(" (")[0]) + "</button>"; }).join("") + "<button class='kleur' id='puntknop' title='Aftakpunt zetten of weghalen'><span style='background:#222;border-radius:50%;width:10px;height:10px'></span>Aftakpunt</button>" + (LD ? "<button class='kleur' id='doosknop' title='Aftakdoos tekenen of weghalen'><span style='border:2px dashed #222;border-radius:2px;width:12px;height:10px'></span>Aftakdoos</button>" : "") + "</div>" +
      "<div class='schema-wrap'><svg id='svg' viewBox='0 0 900 560' role='img' aria-label='Schema'></svg></div>" +
      "<div id='fb'></div><div class='actions'><div class='row'><button class='btn sec' id='undo'>Ongedaan maken</button><button class='btn sec' id='wis'>Alles wissen</button></div><button class='btn' id='check'>Controleer</button></div>";
    var svg = document.getElementById("svg");

    function kiesKleur(k) {
      puntModus = k === "punt"; doosModus = k === "doos"; doosStart = null; if (!puntModus && !doosModus) kleur = k; else bezig = null;
      document.querySelectorAll(".kleur").forEach(function (b) { b.classList.toggle("sel", b.dataset.k ? b.dataset.k === k && !puntModus && !doosModus : b.id === (puntModus ? "puntknop" : doosModus ? "doosknop" : "")); });
    }
    document.querySelectorAll(".kleur").forEach(function (b) { b.onclick = function () { kiesKleur(b.dataset.k || (b.id === "doosknop" ? "doos" : "punt")); if (svg.firstChild) teken(); }; });
    if (LD) tekenLeiding(document.getElementById("leiding"), s);
    kiesKleur(kleur);
    function bewaar() { try { localStorage.setItem("s3emt:schema-v2:" + s.id, JSON.stringify(draden)); localStorage.setItem("s3emt:schema-pt:" + s.id, JSON.stringify(punten)); if (LD) localStorage.setItem("s3emt:schema-dz:" + s.id, JSON.stringify({ dozen: dozen, knopen: knopen })); } catch (e) {} }
    function onthoud() { geschiedenis.push(JSON.stringify({ d: draden, p: punten, z: dozen, k: knopen })); }
    function weg(ids) { draden = draden.filter(function (d) { return ids.indexOf(d.a) < 0 && ids.indexOf(d.b) < 0; }); punten = punten.filter(function (p) { return ids.indexOf(p) < 0; }); }

    function pad(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join(" "); }
    function tekenDraad(g, pts, kl, i) {
      var k = KLEUR[kl] || KLEUR.zwart, d = pad(haaks(pts));
      g.appendChild(el("path", { d: d, fill: "none", stroke: k.c, "stroke-width": 3, "stroke-linejoin": "round", "stroke-linecap": "round" }));
      if (kl === "geelgroen") g.appendChild(el("path", { d: d, fill: "none", stroke: "#f2d22e", "stroke-width": 3, "stroke-dasharray": "8 8" }));
      if (i !== undefined) { var hit = el("path", { d: d, fill: "none", stroke: "rgba(0,0,0,0)", "stroke-width": 12, "data-draad": i }); hit.style.cursor = "pointer"; g.appendChild(hit); }
    }

    function teken() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var sim = simuleer(s, m, draden, staat);
      var gR = el("g", {}), gC = el("g", {}), gD = el("g", {}), gK = el("g", {});
      [gR, gC, gD, gK].forEach(function (g) { svg.appendChild(g); });
      for (var x = G; x < 900; x += G) for (var y = G; y < 560; y += G) gR.appendChild(el("circle", { cx: x, cy: y, r: 1.3, fill: "#b8b8b8", "data-raster": x + "," + y }));
      var vang = el("rect", { x: 0, y: 0, width: 900, height: 560, fill: "rgba(0,0,0,0)", "data-vang": "1" }); gR.appendChild(vang);
      s.onderdelen.forEach(function (o) { TYPES[o.type].teken(gC, o, sim, s); });
      dozen.forEach(function (r) { var d = rect(gC, Math.min(r[0], r[2]), Math.min(r[1], r[3]), Math.abs(r[2] - r[0]), Math.abs(r[3] - r[1]), "none", ZW, "10 4 2 4"); d.setAttribute("rx", 0); d.setAttribute("stroke-width", 1.6); });
      if (doosModus && doosStart) { var q = muis || doosStart, dv = rect(gC, Math.min(doosStart[0], q[0]), Math.min(doosStart[1], q[1]), Math.abs(q[0] - doosStart[0]), Math.abs(q[1] - doosStart[1]), "rgba(255,210,63,.15)", "#c07a00", "10 4 2 4"); dv.setAttribute("rx", 0); }
      // een draad naar een lamp loopt door tot in het midden van het kruisje
      draden.forEach(function (d, i) { tekenDraad(gD, [m.pos[d.a]].concat(d.pts || [], [m.pos[d.b]]), d.kleur, i); });
      // knooppunten: klem met meer dan 1 draad krijgt een bolletje
      var tel = {}; draden.forEach(function (d) { tel[d.a] = (tel[d.a] || 0) + 1; tel[d.b] = (tel[d.b] || 0) + 1; });
      if (bezig) {
        var pts = [m.pos[bezig.a]].concat(bezig.pts); if (muis) pts.push(muis);
        tekenDraad(gD, pts, kleur);
      }
      m.klemmen.forEach(function (k) {
        if (k.verborgen) return;
        var p = m.pos[k.id], sel = bezig && bezig.a === k.id;
        if (k.naam === "c") { if (sel) circle(gK, p[0], p[1], 5, "#ffd23f", "#c07a00", 1.8); var hc = el("circle", { cx: p[0], cy: p[1], r: 13, fill: "rgba(0,0,0,0)", "data-klem": k.id, "class": "klemhit" }); hc.style.cursor = "crosshair"; gK.appendChild(hc); return; }
        if (k.knoop || punten.indexOf(k.id) >= 0) circle(gK, p[0], p[1], 4.5, "#222", "#222");
        else if (tel[k.id] && k.naam.indexOf("@") > 0) { /* draad op de lijn zonder aftakpunt */ }
        else if (sel) { circle(gK, p[0], p[1], 5, sel ? "#ffd23f" : "#fff", sel ? "#c07a00" : "#1d2230", 1.8); }
        var hit = el("circle", { cx: p[0], cy: p[1], r: 11, fill: "rgba(0,0,0,0)", "data-klem": k.id, "class": "klemhit" }); hit.style.cursor = "crosshair"; gK.appendChild(hit);
      });
      if (sim.kort) tekst(gK, 360, 552, "⚠ Kortsluiting!", 18, "#c0392b", 700);
    }

    function punt(e) {
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var q = pt.matrixTransform(svg.getScreenCTM().inverse());
      return [Math.round(q.x / G) * G, Math.round(q.y / G) * G];
    }
    function stop() { bezig = null; muis = null; teken(); }

    svg.addEventListener("click", function (e) {
      var t = e.target, klem = t.getAttribute("data-klem"), draad = t.getAttribute("data-draad"), knop = t.getAttribute("data-knop");
      document.getElementById("fb").innerHTML = "";
      if (doosModus) {
        var pd = punt(e), raak = -1;
        dozen.forEach(function (r, i) { if (binnen(r, pd[0], pd[1])) raak = i; });
        if (!doosStart && raak >= 0) {
          onthoud(); var r = dozen[raak], ids = []; knopen = knopen.filter(function (q) { if (binnen(r, q[0], q[1])) { ids.push(knoopId(q)); return false; } return true; });
          dozen.splice(raak, 1); weg(ids); herModel(); bewaar();
        } else if (!doosStart) doosStart = pd;
        else { if (pd[0] !== doosStart[0] && pd[1] !== doosStart[1]) { onthoud(); dozen.push([doosStart[0], doosStart[1], pd[0], pd[1]]); bewaar(); } doosStart = null; muis = null; }
      } else if (puntModus) {
        if (klem && /^knoop\./.test(klem)) { onthoud(); knopen = knopen.filter(function (q) { return knoopId(q) !== klem; }); weg([klem]); herModel(); bewaar(); }
        else if (!klem && !knop && LD) { var pk = punt(e); if (dozen.some(function (r) { return binnen(r, pk[0], pk[1]); })) { onthoud(); knopen.push(pk); herModel(); bewaar(); } else document.getElementById("fb").innerHTML = "<div class='feedback bad'>Een aftakking maak je in een aftakdoos. Teken eerst de aftakdoos of klik op een puntje erin.</div>"; }
        else if (klem && !/\.c$/.test(klem)) { onthoud(); var i = punten.indexOf(klem); if (i >= 0) punten.splice(i, 1); else punten.push(klem); bewaar(); }
        else if (knop) { var kk = knop.split("|"); staat[kk[0]][kk[1]] = !staat[kk[0]][kk[1]]; }
      } else if (klem) {
        if (!bezig) { bezig = { a: klem, pts: [] }; }
        else if (bezig.a === klem && !bezig.pts.length) { bezig = null; }
        else {
          onthoud();
          draden.push({ a: bezig.a, b: klem, kleur: kleur, pts: bezig.pts }); bewaar(); bezig = null; muis = null;
        }
      } else if (bezig) {
        var p = punt(e), last = bezig.pts.length ? bezig.pts[bezig.pts.length - 1] : m.pos[bezig.a];
        if (p[0] !== last[0] || p[1] !== last[1]) bezig.pts.push(p);
      } else if (draad !== null) { onthoud(); draden.splice(+draad, 1); bewaar(); }
      else if (knop) { var k = knop.split("|"); staat[k[0]][k[1]] = !staat[k[0]][k[1]]; }
      teken();
    });
    svg.addEventListener("mousemove", function (e) { if (bezig || doosStart) { muis = punt(e); teken(); } });
    svg.addEventListener("contextmenu", function (e) { if (bezig) { e.preventDefault(); stop(); } });
    document.addEventListener("keydown", function esck(e) { if (!document.body.contains(svg)) return document.removeEventListener("keydown", esck); if (e.key === "Escape" && bezig) stop(); });
    document.getElementById("undo").onclick = function () { if (bezig) return stop(); if (geschiedenis.length) { var g = JSON.parse(geschiedenis.pop()); draden = g.d; punten = g.p; dozen = g.z || []; knopen = g.k || []; herModel(); bewaar(); teken(); } };
    document.getElementById("wis").onclick = function () { onthoud(); draden = []; punten = []; dozen = []; knopen = []; herModel(); doosStart = null; bezig = null; bewaar(); teken(); document.getElementById("fb").innerHTML = ""; };
    document.getElementById("check").onclick = function () {
      var f = controleer(s, m0, draden, punten, LD ? dozen : undefined, knopen), fb = document.getElementById("fb");
      if (!f.length) { fb.className = "feedback ok"; fb.innerHTML = "<b>Proficiat, je schema is juist!</b> Klik op de schakelaar om te zien hoe het werkt."; if (opslaan) opslaan(true); }
      else { fb.className = "feedback bad"; fb.innerHTML = "<b>Nog niet helemaal juist:</b><ul>" + f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    };
    teken();
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  window.SchemaOefening = { open: open, controleer: controleer, model: model, nodigePunten: nodigePunten, route: route, zones: zones, metKnopen: metKnopen, knoopId: knoopId };
})();
