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
  var TYPES = {
    bron: {
      // principe: L bovenaan en N onderaan als horizontale lijnen met zekering F1 10A
      // bedrading: L, N en Pe komen rechtsboven binnen via automaat F1 (dubbelpolig)
      klemmen: function (o, s) {
        if (s.soort === "bedrading") return [["L", 720, 220], ["N", 760, 220], ["PE", 820, 220]];
        var k = [["L", 140, 40], ["N", 140, 520]];
        for (var x = 160; x <= 860; x += 20) { k.push(["L@" + x, x, 40]); k.push(["N@" + x, x, 520]); }
        return k;
      },
      vast: function (o, s) {
        if (s.soort === "bedrading") return [];
        var v = []; for (var x = 160; x <= 860; x += 20) { v.push(["L", "L@" + x]); v.push(["N", "N@" + x]); } return v;
      },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o, sim, s) {
        if (s.soort === "bedrading") {
          [["L", 40, "#222", 720], ["N", 60, "#1f5fbf", 760], ["Pe", 80, "#2e9e3e", 820]].forEach(function (r) {
            tekst(g, 868, r[1] + 5, r[0], 14, r[2], 700); lijn(g, 860, r[1], r[3], r[1], r[2], 2.5);
            lijn(g, r[3], r[1], r[3], r[0] === "Pe" ? 220 : 130, r[2], 2.5);
          });
          rect(g, 600, 100, 260, 160, "none", "#aaa", "8 6");
          // dubbelpolige automaat F1
          [720, 760].forEach(function (x) { lijn(g, x, 130, x, 150, "#222", 2); lijn(g, x, 150, x - 12, 180, "#222", 2.5); lijn(g, x, 190, x, 220, "#222", 2); rect(g, x - 6, 124, 12, 8, "#222", "#222"); });
          lijn(g, 712, 166, 760, 166, "#222", 1.5, "4 3"); tekst(g, 772, 172, "F1", 15, "#222", 700);
          tekst(g, 704, 238, "L", 11, "#555"); tekst(g, 764, 238, "N", 11, "#555"); tekst(g, 826, 238, "Pe", 11, "#555");
        } else {
          tekst(g, 18, 45, "L", 18, "#222", 700); lijn(g, 40, 40, 880, 40, "#222", 2.5);
          rect(g, 70, 30, 50, 20, "#fff", "#222"); tekst(g, 72, 70, "F1 10A", 12, "#222");
          tekst(g, 18, 525, "N", 18, "#1f5fbf", 700); lijn(g, 40, 520, 880, 520, "#222", 2.5);
          rect(g, 70, 510, 50, 20, "#fff", "#222"); tekst(g, 72, 504, "F1 10A", 12, "#222");
        }
      }
    },
    lamp: {
      // de draden komen toe in het midden van het kruisje (links en rechts); bij bedrading ook Pe rechtsboven
      klemmen: function (o, s) { var k = [["a", -20, 0], ["b", 20, 0]]; if (s.soort === "bedrading") k.push(["pe", 20, -20]); return k; },
      knoppen: [], contacten: function () { return []; },
      teken: function (g, o, sim, s) {
        var aan = sim.lit[o.id], c = aan ? "#e0a800" : "#222";
        if (aan) circle(g, o.x, o.y, 26, "#fff3b0", "none", 0);
        if (s.soort === "bedrading") rect(g, o.x - 20, o.y - 20, 40, 40, "none", "#222", "8 3 2 3");
        var r = s.soort === "bedrading" ? 14 : 18;
        lijn(g, o.x - r, o.y - r, o.x + r, o.y + r, c, 2.2); lijn(g, o.x + r, o.y - r, o.x - r, o.y + r, c, 2.2);
        tekst(g, o.x - 12, o.y + (s.soort === "bedrading" ? -28 : 44), o.id, 18, "#222", 700);
      }
    },
    enkel: {
      klemmen: function () { return [["L", 0, -40], ["1", 0, 40]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L", "1"]] : []; },
      teken: function (g, o, sim) { pool(g, o.x, o.y, sim.staat[o.id].a, o.id, "a", "L", "1"); bediening(g, o.x - 10, o.y + 2, o.x - 6); tekst(g, o.x + 18, o.y + 8, o.id, 18, "#222", 700); }
    },
    dubbel: {
      klemmen: function () { return [["L1", -20, -40], ["L2", 20, -40], ["1", -20, 40], ["2", 20, 40]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L1", "1"], ["L2", "2"]] : []; },
      teken: function (g, o, sim) {
        var a = sim.staat[o.id].a; pool(g, o.x - 20, o.y, a, o.id, "a", "L1", "1"); pool(g, o.x + 20, o.y, a, o.id, "a", "L2", "2");
        bediening(g, o.x - 30, o.y + 2, o.x + 14); tekst(g, o.x + 34, o.y + 8, o.id, 18, "#222", 700);
      }
    },
    dubbeleaansteking: {
      klemmen: function () { return [["L", 0, -60], ["1", -20, 40], ["2", 20, 40]]; },
      knoppen: ["a", "b"],
      contacten: function (st) { var c = []; if (st.a) c.push(["L", "1"]); if (st.b) c.push(["L", "2"]); return c; },
      teken: function (g, o, sim) {
        var st = sim.staat[o.id];
        lijn(g, o.x, o.y - 60, o.x, o.y - 40, "#222", 2); lijn(g, o.x - 20, o.y - 40, o.x + 20, o.y - 40, "#222", 2); circle(g, o.x, o.y - 40, 3, "#222", "#222");
        pool(g, o.x - 20, o.y, st.a, o.id, "a", "", "1"); pool(g, o.x + 20, o.y, st.b, o.id, "b", "", "2");
        bediening(g, o.x - 30, o.y + 2, o.x + 14); tekst(g, o.x + 34, o.y + 8, o.id, 18, "#222", 700);
        tekst(g, o.x - 30, o.y - 24, "a", 12, "#888"); tekst(g, o.x + 24, o.y - 24, "b", 12, "#888");
      }
    },
    wissel: {
      klemmen: function () { return [["L", 0, -40], ["1", -20, 40], ["1'", 20, 40]]; },
      knoppen: ["a"],
      contacten: function (st) { return st.a ? [["L", "1'"]] : [["L", "1"]]; },
      teken: function (g, o, sim) {
        var a = sim.staat[o.id].a;
        lijn(g, o.x, o.y - 40, o.x, o.y - 16, "#222", 2);
        lijn(g, o.x - 20, o.y + 40, o.x - 20, o.y + 16, "#222", 2); lijn(g, o.x + 20, o.y + 40, o.x + 20, o.y + 16, "#222", 2);
        var l = lijn(g, o.x, o.y - 16, a ? o.x + 20 : o.x - 20, o.y + 16, "#222", 3); klikbaar(l, o.id, "a");
        var hit = rect(g, o.x - 30, o.y - 22, 60, 44, "rgba(0,0,0,0)", "none"); klikbaar(hit, o.id, "a");
        bediening(g, o.x - 10, o.y, o.x - 4);
        tekst(g, o.x + 4, o.y - 30, "L", 11, "#555"); tekst(g, o.x - 34, o.y + 38, "1", 11, "#555"); tekst(g, o.x + 24, o.y + 38, "1'", 11, "#555");
        tekst(g, o.x + 30, o.y + 8, o.id, 18, "#222", 700);
      }
    }
  };
  function pool(g, x, y, aan, id, knop, boven, onder) {
    lijn(g, x, y - 40, x, y - 16, "#222", 2); lijn(g, x, y + 40, x, y + 16, "#222", 2);
    var l = aan ? lijn(g, x, y + 16, x, y - 16, "#222", 3) : lijn(g, x, y + 16, x - 14, y - 12, "#222", 3);
    klikbaar(l, id, knop); var hit = rect(g, x - 18, y - 20, 36, 40, "rgba(0,0,0,0)", "none"); klikbaar(hit, id, knop);
    if (boven) tekst(g, x + 4, y - 28, boven, 11, "#555"); if (onder) tekst(g, x + 4, y + 36, onder, 11, "#555");
  }
  function bediening(g, x, y, tot) {
    // bedieningssysteem (⊢), blokkeersysteem (V) en mechanische verbinding (streepjeslijn) naar het schakeldeel
    lijn(g, x - 30, y - 6, x - 30, y + 6, "#222", 1.5); lijn(g, x - 30, y, x - 22, y, "#222", 1.5);
    lijn(g, x - 22, y, x - 16, y, "#222", 1.5, "3 3");
    lijn(g, x - 16, y - 7, x - 12, y, "#222", 1.5); lijn(g, x - 12, y, x - 8, y - 7, "#222", 1.5);
    lijn(g, x - 8, y, (tot === undefined ? x + 4 : tot), y, "#222", 1.5, "4 3");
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
      t.knoppen.forEach(function (k) { knoppen.push([o.id, k]); });
      if (t.vast) t.vast(o, s).forEach(function (v) { vast.push([o.id + "." + v[0], o.id + "." + v[1]]); });
    });
    return { klemmen: klemmen, pos: pos, knoppen: knoppen, vast: vast };
  }

  function UF(ids) { var p = {}; ids.forEach(function (i) { p[i] = i; }); function f(x) { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; } return { find: f, union: function (a, b) { p[f(a)] = f(b); } }; }

  // staat: { S1: {a:true}, ... }
  function simuleer(s, m, draden, staat) {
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
      var r0 = simuleer(s, m, draden, staten[0]);
      lampen.forEach(function (l) { if (r0.u.find(l + ".pe") !== r0.PE) fouten.push("De beschermgeleider (geel/groen) is niet aangesloten op " + l + "."); });
    }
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
  function vastNet(m, draden) { var u = UF(m.klemmen.map(function (k) { return k.id; })); draden.forEach(function (d) { u.union(d.a, d.b); }); m.vast.forEach(function (v) { u.union(v[0], v[1]); }); return u; }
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
    var m = model(s), draden = [], bezig = null, kleur = "zwart", muis = null;
    var staat = {}; m.knoppen.forEach(function (k) { staat[k[0]] = staat[k[0]] || {}; staat[k[0]][k[1]] = false; });
    var geschiedenis = [];
    try { var bewaard = JSON.parse(localStorage.getItem("s3emt:schema-v2:" + s.id)); if (bewaard) draden = bewaard; } catch (e) {}

    app.innerHTML = "<a class='back' href='" + terug + "'>← Terug</a><h1>" + esc(s.titel) + "</h1><p>" + esc(s.opdracht) + "</p>" +
      "<div class='schema-uitleg muted'>Kies een kleur. Klik op een klem (bolletje) of op de L- of N-lijn om een draad te beginnen, klik op puntjes van het raster om een hoek te maken, en klik op een tweede klem om de draad af te werken. Esc of rechtsklik stopt de draad. Klik op een draad om hem te wissen en op een schakelaar om hem om te schakelen.</div>" +
      "<div class='kleuren' id='kleuren'>" + KLEUREN.map(function (k) { return "<button class='kleur' data-k='" + k.id + "' title='" + esc(k.naam) + "'><span style='background:" + (k.id === "geelgroen" ? "repeating-linear-gradient(45deg,#2e9e3e 0 6px,#f2d22e 6px 12px)" : k.c) + "'></span>" + esc(k.naam.split(" (")[0]) + "</button>"; }).join("") + "</div>" +
      "<div class='schema-wrap'><svg id='svg' viewBox='0 0 900 560' role='img' aria-label='Schema'></svg></div>" +
      "<div id='fb'></div><div class='actions'><div class='row'><button class='btn sec' id='undo'>Ongedaan maken</button><button class='btn sec' id='wis'>Alles wissen</button></div><button class='btn' id='check'>Controleer</button></div>";
    var svg = document.getElementById("svg");

    function kiesKleur(k) { kleur = k; document.querySelectorAll(".kleur").forEach(function (b) { b.classList.toggle("sel", b.dataset.k === k); }); }
    document.querySelectorAll(".kleur").forEach(function (b) { b.onclick = function () { kiesKleur(b.dataset.k); }; });
    kiesKleur(kleur);
    function bewaar() { try { localStorage.setItem("s3emt:schema-v2:" + s.id, JSON.stringify(draden)); } catch (e) {} }

    // haakse lijn door alle punten
    function haaks(pts) {
      var uit = [pts[0]];
      for (var i = 1; i < pts.length; i++) {
        var p = uit[uit.length - 1], q = pts[i];
        if (p[0] !== q[0] && p[1] !== q[1]) uit.push([q[0], p[1]]);
        uit.push(q);
      }
      return uit;
    }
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
      // een draad naar een lamp loopt door tot in het midden van het kruisje
      function midden(id) { var k = m.klemmen.filter(function (x) { return x.id === id; })[0]; return k && k.comp.type === "lamp" && k.naam !== "pe" ? [[k.comp.x, k.comp.y]] : []; }
      draden.forEach(function (d, i) { tekenDraad(gD, midden(d.a).concat([m.pos[d.a]], d.pts || [], [m.pos[d.b]], midden(d.b)), d.kleur, i); });
      // knooppunten: klem met meer dan 1 draad krijgt een bolletje
      var tel = {}; draden.forEach(function (d) { tel[d.a] = (tel[d.a] || 0) + 1; tel[d.b] = (tel[d.b] || 0) + 1; });
      if (bezig) {
        var pts = [m.pos[bezig.a]].concat(bezig.pts); if (muis) pts.push(muis);
        tekenDraad(gD, pts, kleur);
      }
      m.klemmen.forEach(function (k) {
        var p = m.pos[k.id], sel = bezig && bezig.a === k.id;
        if (tel[k.id] > 1 || (tel[k.id] && k.naam.indexOf("@") > 0)) circle(gK, p[0], p[1], 4.5, "#222", "#222");
        else if (k.naam.indexOf("@") < 0 || sel) { circle(gK, p[0], p[1], 5, sel ? "#ffd23f" : "#fff", sel ? "#c07a00" : "#1d2230", 1.8); }
        var hit = el("circle", { cx: p[0], cy: p[1], r: 11, fill: "rgba(0,0,0,0)", "data-klem": k.id }); hit.style.cursor = "crosshair"; gK.appendChild(hit);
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
      if (klem) {
        if (!bezig) { bezig = { a: klem, pts: [] }; }
        else if (bezig.a === klem && !bezig.pts.length) { bezig = null; }
        else {
          geschiedenis.push(JSON.stringify(draden));
          draden.push({ a: bezig.a, b: klem, kleur: kleur, pts: bezig.pts }); bewaar(); bezig = null; muis = null;
        }
      } else if (bezig) {
        var p = punt(e), last = bezig.pts.length ? bezig.pts[bezig.pts.length - 1] : m.pos[bezig.a];
        if (p[0] !== last[0] || p[1] !== last[1]) bezig.pts.push(p);
      } else if (draad !== null) { geschiedenis.push(JSON.stringify(draden)); draden.splice(+draad, 1); bewaar(); }
      else if (knop) { var k = knop.split("|"); staat[k[0]][k[1]] = !staat[k[0]][k[1]]; }
      teken();
    });
    svg.addEventListener("mousemove", function (e) { if (bezig) { muis = punt(e); teken(); } });
    svg.addEventListener("contextmenu", function (e) { if (bezig) { e.preventDefault(); stop(); } });
    document.addEventListener("keydown", function esck(e) { if (!document.body.contains(svg)) return document.removeEventListener("keydown", esck); if (e.key === "Escape" && bezig) stop(); });
    document.getElementById("undo").onclick = function () { if (bezig) return stop(); if (geschiedenis.length) { draden = JSON.parse(geschiedenis.pop()); bewaar(); teken(); } };
    document.getElementById("wis").onclick = function () { geschiedenis.push(JSON.stringify(draden)); draden = []; bezig = null; bewaar(); teken(); document.getElementById("fb").innerHTML = ""; };
    document.getElementById("check").onclick = function () {
      var f = controleer(s, m, draden), fb = document.getElementById("fb");
      if (!f.length) { fb.className = "feedback ok"; fb.innerHTML = "<b>Proficiat, je schema is juist!</b> Klik op de schakelaar om te zien hoe het werkt."; if (opslaan) opslaan(true); }
      else { fb.className = "feedback bad"; fb.innerHTML = "<b>Nog niet helemaal juist:</b><ul>" + f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    };
    teken();
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  window.SchemaOefening = { open: open, controleer: controleer, model: model };
})();
