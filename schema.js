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
  var TYPES = {
    bron: {
      klemmen: function (o) { var k = [["L", 90, 60], ["N", 90, 500]]; if (o.pe) { k = [["L", 90, 120], ["N", 90, 170], ["PE", 90, 220]]; } return k; },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o) {
        if (o.pe) {
          tekst(g, 20, 80, "Bron", 15, "#555");
          [["L", 120, "#222"], ["N", 170, "#1f5fbf"], ["PE", 220, "#2e9e3e"]].forEach(function (r) {
            tekst(g, 22, r[1] + 5, r[0], 16, r[2], 700); lijn(g, 40, r[1], 90, r[1], r[2], 3);
          });
          rect(g, 52, 110, 22, 20, "#fff", "#222"); tekst(g, 46, 104, "F1 16A", 11, "#222");
        } else {
          tekst(g, 22, 65, "L", 18, "#222", 700); lijn(g, 40, 60, 90, 60, "#222", 3); rect(g, 52, 51, 22, 18, "#fff", "#222"); tekst(g, 46, 46, "F1 16A", 11, "#222");
          tekst(g, 22, 505, "N", 18, "#1f5fbf", 700); lijn(g, 40, 500, 90, 500, "#1f5fbf", 3);
        }
      }
    },
    lamp: {
      klemmen: function (o, s) { var k = [["a", 0, -40], ["b", 0, 40]]; if (s.soort === "bedrading") k.push(["pe", 40, 0]); return k; },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o, sim, s) {
        var aan = sim.lit[o.id];
        lijn(g, o.x, o.y - 40, o.x, o.y - 22, "#222", 2); lijn(g, o.x, o.y + 22, o.x, o.y + 40, "#222", 2);
        circle(g, o.x, o.y, 22, aan ? "#ffe66d" : "#fff", "#222", 2);
        if (aan) circle(g, o.x, o.y, 34, "none", "#ffd23f", 3, 0.6);
        lijn(g, o.x - 15, o.y - 15, o.x + 15, o.y + 15, "#222", 2); lijn(g, o.x + 15, o.y - 15, o.x - 15, o.y + 15, "#222", 2);
        tekst(g, o.x - 58, o.y + 6, o.id, 16, "#222", 700);
        if (s.soort === "bedrading") lijn(g, o.x + 22, o.y, o.x + 40, o.y, "#2e9e3e", 2);
      }
    },
    enkel: {
      klemmen: function () { return [["L", 0, 45], ["1", 0, -45]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L", "1"]] : []; },
      teken: function (g, o, sim) { schakelaar(g, o, 0, sim.staat[o.id].a, "L", "1"); tekst(g, o.x + 30, o.y + 6, o.id, 16, "#222", 700); }
    },
    dubbel: {
      klemmen: function () { return [["L1", -25, 45], ["1", -25, -45], ["L2", 25, 45], ["2", 25, -45]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L1", "1"], ["L2", "2"]] : []; },
      teken: function (g, o, sim) {
        var a = sim.staat[o.id].a; schakelaar(g, o, -25, a, "L1", "1"); schakelaar(g, o, 25, a, "L2", "2");
        lijn(g, o.x - 18, o.y, o.x + 30, o.y, "#222", 1.5, "5 4"); tekst(g, o.x + 50, o.y + 6, o.id, 16, "#222", 700);
      }
    },
    dubbeleaansteking: {
      klemmen: function () { return [["L", 0, 60], ["1", -30, -45], ["2", 30, -45]]; },
      knoppen: ["a", "b"],
      contacten: function (st) { var c = []; if (st.a) c.push(["L", "1"]); if (st.b) c.push(["L", "2"]); return c; },
      teken: function (g, o, sim) {
        var st = sim.staat[o.id];
        lijn(g, o.x, o.y + 60, o.x, o.y + 30, "#222", 2); lijn(g, o.x - 30, o.y + 30, o.x + 30, o.y + 30, "#222", 2);
        knopTak(g, o.x - 30, o.y, st.a, o.id, "a"); knopTak(g, o.x + 30, o.y, st.b, o.id, "b");
        tekst(g, o.x + 50, o.y + 6, o.id, 16, "#222", 700);
        tekst(g, o.x - 70, o.y - 20, "a", 13, "#555"); tekst(g, o.x + 64, o.y - 20, "b", 13, "#555");
      }
    },
    wissel: {
      klemmen: function () { return [["L", 0, 45], ["1", -25, -45], ["1'", 25, -45]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L", "1'"]] : [["L", "1"]]; },
      teken: function (g, o, sim) {
        var a = sim.staat[o.id].a;
        lijn(g, o.x, o.y + 45, o.x, o.y + 18, "#222", 2);
        lijn(g, o.x - 25, o.y - 45, o.x - 25, o.y - 20, "#222", 2); lijn(g, o.x + 25, o.y - 45, o.x + 25, o.y - 20, "#222", 2);
        var tip = a ? [o.x + 25, o.y - 20] : [o.x - 25, o.y - 20];
        var l = lijn(g, o.x, o.y + 18, tip[0], tip[1], "#222", 3); klikbaar(l, o.id, "a");
        var hit = rect(g, o.x - 35, o.y - 25, 70, 50, "rgba(0,0,0,0)", "none"); klikbaar(hit, o.id, "a");
        tekst(g, o.x + 38, o.y + 20, o.id, 16, "#222", 700);
      }
    },
    doos: {
      klemmen: function (o) { var k = [], n = o.k || 4; for (var i = 0; i < n; i++) k.push(["k" + (i + 1), Math.round((i + 0.5) * o.b / n), 70]); return k; },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o) {
        rect(g, o.x, o.y, o.b, 140, "#fafafa", "#888", "6 5");
        tekst(g, o.x + 8, o.y + 20, "Aftakdoos " + o.id, 13, "#666");
      }
    }
  };

  function el(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function lijn(g, x1, y1, x2, y2, c, w, dash) { var e = el("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, "stroke-width": w, "stroke-linecap": "round" }); if (dash) e.setAttribute("stroke-dasharray", dash); g.appendChild(e); return e; }
  function rect(g, x, y, w, h, f, s, dash) { var e = el("rect", { x: x, y: y, width: w, height: h, fill: f, stroke: s, rx: 6 }); if (dash) e.setAttribute("stroke-dasharray", dash); g.appendChild(e); return e; }
  function circle(g, x, y, r, f, s, w, op) { var e = el("circle", { cx: x, cy: y, r: r, fill: f, stroke: s, "stroke-width": w || 1 }); if (op) e.setAttribute("opacity", op); g.appendChild(e); return e; }
  function tekst(g, x, y, t, size, c, wgt) { var e = el("text", { x: x, y: y, "font-size": size, fill: c, "font-family": "Segoe UI, sans-serif" }); if (wgt) e.setAttribute("font-weight", wgt); e.textContent = t; g.appendChild(e); return e; }
  function klikbaar(e, comp, knop) { e.setAttribute("data-knop", comp + "|" + knop); e.style.cursor = "pointer"; }
  function schakelaar(g, o, dx, aan, onder, boven) {
    var x = o.x + dx;
    lijn(g, x, o.y + 45, x, o.y + 18, "#222", 2); lijn(g, x, o.y - 45, x, o.y - 18, "#222", 2);
    var l = aan ? lijn(g, x, o.y + 18, x, o.y - 18, "#222", 3) : lijn(g, x, o.y + 18, x - 18, o.y - 14, "#222", 3);
    klikbaar(l, o.id, "a");
    var hit = rect(g, x - 25, o.y - 22, 50, 44, "rgba(0,0,0,0)", "none"); klikbaar(hit, o.id, "a");
    tekst(g, x + 8, o.y + 42, onder, 12, "#555"); tekst(g, x + 8, o.y - 34, boven, 12, "#555");
  }
  function knopTak(g, x, y, aan, id, knop) {
    lijn(g, x, y + 30, x, y + 18, "#222", 2); lijn(g, x, y - 45, x, y - 18, "#222", 2);
    var l = aan ? lijn(g, x, y + 18, x, y - 18, "#222", 3) : lijn(g, x, y + 18, x - 16, y - 14, "#222", 3);
    klikbaar(l, id, knop); var hit = rect(g, x - 22, y - 22, 44, 44, "rgba(0,0,0,0)", "none"); klikbaar(hit, id, knop);
  }

  // ---------- model ----------
  function model(s) {
    var klemmen = [], pos = {}, knoppen = [];
    s.onderdelen.forEach(function (o) {
      var t = TYPES[o.type];
      t.klemmen(o, s).forEach(function (k) { var id = o.id + "." + k[0]; klemmen.push({ id: id, comp: o, naam: k[0] }); pos[id] = [o.x + k[1], o.y + k[2]]; });
      t.knoppen.forEach(function (k) { knoppen.push([o.id, k]); });
    });
    return { klemmen: klemmen, pos: pos, knoppen: knoppen };
  }

  function UF(ids) { var p = {}; ids.forEach(function (i) { p[i] = i; }); function f(x) { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; } return { find: f, union: function (a, b) { p[f(a)] = f(b); } }; }

  // staat: { S1: {a:true}, ... }
  function simuleer(s, m, draden, staat) {
    var u = UF(m.klemmen.map(function (k) { return k.id; }));
    draden.forEach(function (d) { u.union(d.a, d.b); });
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

  function controleer(s, m, draden) {
    var fouten = [];
    if (!draden.length) return ["Je hebt nog geen draden getrokken."];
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
      // beschermgeleider naar elke lamp
      var r0 = simuleer(s, m, draden, staten[0]);
      lampen.forEach(function (l) { if (r0.u.find(l + ".pe") !== r0.PE) fouten.push("De beschermgeleider (geel/groen) is niet aangesloten op " + l + "."); });
      // alle verbindingen in de aftakdoos
      var buiten = draden.filter(function (d) { return !/^D\d+\./.test(d.a) && !/^D\d+\./.test(d.b); });
      if (buiten.length) fouten.push("Bij een bedradingschema gebeuren alle verbindingen in de aftakdoos. " + buiten.length + " draad/draden lopen rechtstreeks van toestel naar toestel.");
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
  function vastNet(m, draden) { var u = UF(m.klemmen.map(function (k) { return k.id; })); draden.forEach(function (d) { u.union(d.a, d.b); }); return u; }
  function rolVan(s, m, draden, d) {
    var u = vastNet(m, draden), n = u.find(d.a);
    if (n === u.find("bron.L")) return "lijn";
    if (n === u.find("bron.N")) return "nul";
    if (m.pos["bron.PE"] && n === u.find("bron.PE")) return "pe";
    var lamp = m.klemmen.some(function (k) { return k.comp.type === "lamp" && u.find(k.id) === n; });
    return lamp ? "schakel" : "wissel";
  }
  function aanNulKant(s, m, draden, d) {
    var aan = {}; m.knoppen.forEach(function (k) { aan[k[0]] = aan[k[0]] || {}; aan[k[0]][k[1]] = true; });
    var r = simuleer(s, m, draden, aan); return r.u.find(d.a) === r.N;
  }

  // ---------- scherm ----------
  function open(app, s, terug, opslaan) {
    var m = model(s), draden = [], gekozen = null, kleur = s.soort === "bedrading" ? "zwart" : "zwart";
    var staat = {}; m.knoppen.forEach(function (k) { staat[k[0]] = staat[k[0]] || {}; staat[k[0]][k[1]] = false; });
    var geschiedenis = [];
    try { var bewaard = JSON.parse(localStorage.getItem("s3emt:schema-draad:" + s.id)); if (bewaard) draden = bewaard; } catch (e) {}

    app.innerHTML = "<a class='back' href='" + terug + "'>← Terug</a><h1>" + esc(s.titel) + "</h1><p>" + esc(s.opdracht) + "</p>" +
      "<div class='schema-uitleg muted'>Klik op een klem (bolletje) en daarna op een tweede klem om een draad te trekken. Klik op een draad om hem te wissen. Klik op een schakelaar om hem aan of uit te zetten.</div>" +
      "<div class='kleuren' id='kleuren'>" + KLEUREN.map(function (k) { return "<button class='kleur' data-k='" + k.id + "' title='" + esc(k.naam) + "'><span style='background:" + (k.id === "geelgroen" ? "repeating-linear-gradient(45deg,#2e9e3e 0 6px,#f2d22e 6px 12px)" : k.c) + "'></span>" + esc(k.naam.split(" (")[0]) + "</button>"; }).join("") + "</div>" +
      "<div class='schema-wrap'><svg id='svg' viewBox='0 0 900 560' role='img' aria-label='Schema'></svg></div>" +
      "<div id='fb'></div><div class='actions'><div class='row'><button class='btn sec' id='undo'>Ongedaan maken</button><button class='btn sec' id='wis'>Alles wissen</button></div><button class='btn' id='check'>Controleer</button></div>";
    var svg = document.getElementById("svg");

    function kiesKleur(k) { kleur = k; document.querySelectorAll(".kleur").forEach(function (b) { b.classList.toggle("sel", b.dataset.k === k); }); }
    document.querySelectorAll(".kleur").forEach(function (b) { b.onclick = function () { kiesKleur(b.dataset.k); }; });
    kiesKleur(kleur);

    function bewaar() { try { localStorage.setItem("s3emt:schema-draad:" + s.id, JSON.stringify(draden)); } catch (e) {} }

    function teken() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var sim = simuleer(s, m, draden, staat);
      var gC = el("g", {}), gD = el("g", {}), gK = el("g", {});
      svg.appendChild(gC); svg.appendChild(gD); svg.appendChild(gK);
      s.onderdelen.forEach(function (o) { TYPES[o.type].teken(gC, o, sim, s); });
      draden.forEach(function (d, i) {
        var a = m.pos[d.a], b = m.pos[d.b];
        var pad = "M" + a[0] + " " + a[1] + " L" + a[0] + " " + b[1] + " L" + b[0] + " " + b[1];
        if (Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1])) pad = "M" + a[0] + " " + a[1] + " L" + b[0] + " " + a[1] + " L" + b[0] + " " + b[1];
        var k = KLEUR[d.kleur] || KLEUR.zwart;
        var p = el("path", { d: pad, fill: "none", stroke: k.c, "stroke-width": 3.5, "stroke-linejoin": "round" }); gD.appendChild(p);
        if (d.kleur === "geelgroen") gD.appendChild(el("path", { d: pad, fill: "none", stroke: "#f2d22e", "stroke-width": 3.5, "stroke-dasharray": "8 8" }));
        var hit = el("path", { d: pad, fill: "none", stroke: "rgba(0,0,0,0)", "stroke-width": 14, "data-draad": i }); hit.style.cursor = "pointer"; gD.appendChild(hit);
      });
      m.klemmen.forEach(function (k) {
        var p = m.pos[k.id], doos = k.comp.type === "doos";
        var c = circle(gK, p[0], p[1], doos ? 7 : 6, gekozen === k.id ? "#ffd23f" : (doos ? "#fff" : "#fff"), gekozen === k.id ? "#c07a00" : "#1d2230", 2);
        c.setAttribute("data-klem", k.id); c.style.cursor = "crosshair";
        var hit = el("circle", { cx: p[0], cy: p[1], r: 14, fill: "rgba(0,0,0,0)", "data-klem": k.id }); hit.style.cursor = "crosshair"; gK.appendChild(hit);
      });
      if (sim.kort) tekst(gK, 300, 545, "⚠ Kortsluiting!", 20, "#c0392b", 700);
    }

    svg.addEventListener("click", function (e) {
      var t = e.target, klem = t.getAttribute("data-klem"), draad = t.getAttribute("data-draad"), knop = t.getAttribute("data-knop");
      if (klem) {
        if (!gekozen) gekozen = klem;
        else if (gekozen === klem) gekozen = null;
        else {
          var a = gekozen, b = klem;
          if (!draden.some(function (d) { return (d.a === a && d.b === b) || (d.a === b && d.b === a); })) { geschiedenis.push(JSON.stringify(draden)); draden.push({ a: a, b: b, kleur: kleur }); bewaar(); }
          gekozen = null;
        }
      } else if (draad !== null) { geschiedenis.push(JSON.stringify(draden)); draden.splice(+draad, 1); bewaar(); }
      else if (knop) { var p = knop.split("|"); staat[p[0]][p[1]] = !staat[p[0]][p[1]]; }
      else gekozen = null;
      document.getElementById("fb").innerHTML = "";
      teken();
    });
    document.getElementById("undo").onclick = function () { if (geschiedenis.length) { draden = JSON.parse(geschiedenis.pop()); bewaar(); teken(); } };
    document.getElementById("wis").onclick = function () { geschiedenis.push(JSON.stringify(draden)); draden = []; gekozen = null; bewaar(); teken(); document.getElementById("fb").innerHTML = ""; };
    document.getElementById("check").onclick = function () {
      var f = controleer(s, m, draden), fb = document.getElementById("fb");
      if (!f.length) { fb.className = "feedback ok"; fb.innerHTML = "<b>Proficiat, je schema is juist!</b> Probeer de schakelaars nog eens uit om te zien hoe het werkt."; if (opslaan) opslaan(true); }
      else { fb.className = "feedback bad"; fb.innerHTML = "<b>Nog niet helemaal juist:</b><ul>" + f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    };
    teken();
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  window.SchemaOefening = { open: open, controleer: controleer, model: model };
})();
