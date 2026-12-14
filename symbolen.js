/* Symbolen tekenen: de leerling tekent een symbool op een puntjesraster en krijgt verbetering per onderdeel.
   De oplossingen staan in content/symbolen.js. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var B = 260, H = 170;            // tekenblad in rastereenheden (20 = één puntje)
  var SNAP = 5;                    // tekenen op kwartpuntjes
  var KL = { ok: "#1e8c4a", fout: "#d62828", stijl: "#e07b00", gewoon: "#222", hulp: "#4a90e2" };

  // ---------- meetkunde ----------
  function d(a, b, c, e) { return Math.hypot(a - c, b - e); }
  function lengte(s) { return d(s.x1, s.y1, s.x2, s.y2); }
  function tol(s) { return lengte(s) >= 30 ? 10 : 0.5; }   // korte lijntjes moeten exact juist liggen
  function kruis(ax, ay, bx, by, cx, cy) { return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); }
  // lijnen die in elkaars verlengde liggen en elkaar raken, worden één lijn (zelfde stijl)
  function samenvoegen(els) {
    var alle = els.map(function (e, i) { return Object.assign({}, e, { idx: [i] }); });
    var segs = alle.filter(function (e) { return !rond(e) && e.t !== "x" && lengte(e) > 0; });
    var rest = alle.filter(function (e) { return rond(e) || e.t === "x"; });
    var veranderd = true;
    while (veranderd) {
      veranderd = false;
      for (var i = 0; i < segs.length && !veranderd; i++) for (var j = i + 1; j < segs.length && !veranderd; j++) {
        var a = segs[i], b = segs[j];
        if (a.t !== b.t) continue;
        if (Math.abs(kruis(a.x1, a.y1, a.x2, a.y2, b.x1, b.y1)) > 0.01 || Math.abs(kruis(a.x1, a.y1, a.x2, a.y2, b.x2, b.y2)) > 0.01) continue;
        var dx = a.x2 - a.x1, dy = a.y2 - a.y1, L2 = dx * dx + dy * dy;
        function p(x, y) { return ((x - a.x1) * dx + (y - a.y1) * dy) / L2; }
        var tb1 = p(b.x1, b.y1), tb2 = p(b.x2, b.y2), lo = Math.min(tb1, tb2), hi = Math.max(tb1, tb2);
        if (hi < -1e-6 || lo > 1 + 1e-6) continue;           // raken elkaar niet
        var t0 = Math.min(0, lo), t1 = Math.max(1, hi);
        var n = { t: a.t, x1: a.x1 + dx * t0, y1: a.y1 + dy * t0, x2: a.x1 + dx * t1, y2: a.y1 + dy * t1, idx: a.idx.concat(b.idx), deel: a.deel };
        segs.splice(j, 1); segs[i] = n; veranderd = true;
      }
    }
    return segs.concat(rest);
  }
  function kost(t, s, ox, oy) {          // t = oplossing, s = leerling; null als ze niet overeenkomen
    if (rond(t) || rond(s)) {
      if (t.t !== s.t) return null;
      var dc = d(t.cx + ox, t.cy + oy, s.cx, s.cy);
      if (t.t === "p") return dc <= 0.5 ? dc : null;   // aftakpunt: exact op de juiste plaats
      return dc <= 10 && Math.abs(t.r - s.r) <= 10 ? dc + Math.abs(t.r - s.r) : null;
    }
    var x1 = t.x1 + ox, y1 = t.y1 + oy, x2 = t.x2 + ox, y2 = t.y2 + oy, tl = tol(t);
    var k1 = Math.max(d(x1, y1, s.x1, s.y1), d(x2, y2, s.x2, s.y2));
    var k2 = Math.max(d(x1, y1, s.x2, s.y2), d(x2, y2, s.x1, s.y1));
    var k = Math.min(k1, k2);
    return k <= tl ? k : null;
  }
  // koppel oplossing en tekening bij een gegeven verschuiving
  function koppel(opl, tek, ox, oy, stijlTelt) {
    var paren = [];
    opl.forEach(function (t, i) {
      tek.forEach(function (s, j) {
        if (stijlTelt && t.t !== s.t && !(t.vrij && s.t !== "c")) return;
        if (!stijlTelt && (rond(t) || rond(s)) && t.t !== s.t) return;
        var k = kost(t, s, ox, oy); if (k != null) paren.push([k, i, j]);
      });
    });
    paren.sort(function (a, b) { return a[0] - b[0]; });
    var mt = {}, ms = {}, som = 0, n = 0;
    paren.forEach(function (p) { if (mt[p[1]] != null || ms[p[2]] != null) return; mt[p[1]] = p[2]; ms[p[2]] = p[1]; som += p[0]; n++; });
    return { mt: mt, ms: ms, n: n, som: som };
  }
  function rond(e) { return e.t === "c" || e.t === "p"; }
  function punten(e) { return rond(e) ? [[e.cx, e.cy]] : [[e.x1, e.y1], [e.x2, e.y2]]; }
  function besteVerschuiving(opl, tek) {
    var kand = {}, best = { n: -1, som: 0, ox: 0, oy: 0 };
    opl.forEach(function (t) { punten(t).forEach(function (q) {
      tek.forEach(function (s) { punten(s).forEach(function (p) { kand[(p[0] - q[0]) + "," + (p[1] - q[1])] = 1; }); });
    }); });
    Object.keys(kand).forEach(function (k) {
      var o = k.split(",").map(Number), r = koppel(opl, tek, o[0], o[1], false);
      if (r.n > best.n || (r.n === best.n && r.som < best.som)) best = { n: r.n, som: r.som, ox: o[0], oy: o[1] };
    });
    return best;
  }
  function oplossingElementen(sym) {
    var uit = [];
    sym.delen.forEach(function (dl, di) {
      (dl.l || []).forEach(function (q) { uit.push({ t: "l", x1: q[0], y1: q[1], x2: q[2], y2: q[3], deel: di }); });
      (dl.s || []).forEach(function (q) { uit.push({ t: "s", x1: q[0], y1: q[1], x2: q[2], y2: q[3], deel: di }); });
      (dl.v || []).forEach(function (q) { uit.push({ t: "s", vrij: true, x1: q[0], y1: q[1], x2: q[2], y2: q[3], deel: di }); });
      (dl.c || []).forEach(function (q) { uit.push({ t: "c", cx: q[0], cy: q[1], r: q[2], deel: di }); });
      (dl.p || []).forEach(function (q) { uit.push({ t: "p", cx: q[0], cy: q[1], r: 0, deel: di }); });
    });
    return uit;
  }
  // voor de verbetering: stukken van hetzelfde onderdeel die in elkaars verlengde liggen worden één lijn
  // (bij een streepjeslijn mag er een gaatje tussen zitten, bv. waar de v staat)
  function verbeterElementen(sym) {
    var uit = oplossingElementen(sym), veranderd = true;
    while (veranderd) {
      veranderd = false;
      for (var i = 0; i < uit.length && !veranderd; i++) for (var j = i + 1; j < uit.length && !veranderd; j++) {
        var a = uit[i], b = uit[j];
        if (a.t !== b.t || a.deel !== b.deel || rond(a) || !!a.vrij !== !!b.vrij) continue;
        if (Math.abs(kruis(a.x1, a.y1, a.x2, a.y2, b.x1, b.y1)) > 0.01 || Math.abs(kruis(a.x1, a.y1, a.x2, a.y2, b.x2, b.y2)) > 0.01) continue;
        var dx = a.x2 - a.x1, dy = a.y2 - a.y1, L2 = dx * dx + dy * dy;
        var t1 = ((b.x1 - a.x1) * dx + (b.y1 - a.y1) * dy) / L2, t2 = ((b.x2 - a.x1) * dx + (b.y2 - a.y1) * dy) / L2;
        var lo = Math.min(t1, t2), hi = Math.max(t1, t2), gat = (a.t === "s" ? 20.01 : 0.01) / Math.sqrt(L2);
        if (hi < -gat || lo > 1 + gat) continue;
        var t0 = Math.min(0, lo), te = Math.max(1, hi);
        uit[i] = { t: a.t, vrij: a.vrij, deel: a.deel, x1: a.x1 + dx * t0, y1: a.y1 + dy * t0, x2: a.x1 + dx * te, y2: a.y1 + dy * te };
        uit.splice(j, 1); veranderd = true;
      }
    }
    return uit;
  }

  // de 8 standen van een symbool: 4 keer een kwartdraai, telkens ook gespiegeld
  var STANDEN = [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0], [-1, 0, 0, 1], [1, 0, 0, -1], [0, 1, 1, 0], [0, -1, -1, 0]];
  function draai(e, k) {
    var m = STANDEN[k || 0];
    function tx(x, y) { return [m[0] * x + m[1] * y, m[2] * x + m[3] * y]; }
    var o = Object.assign({}, e), a;
    if (rond(e)) { a = tx(e.cx, e.cy); o.cx = a[0]; o.cy = a[1]; }
    else if (e.t === "x") { a = tx(e.x, e.y); o.x = a[0]; o.y = a[1]; }
    else { a = tx(e.x1, e.y1); var b = tx(e.x2, e.y2); o.x1 = a[0]; o.y1 = a[1]; o.x2 = b[0]; o.y2 = b[1]; }
    return o;
  }

  // afstand van een letter tot de plaats waar ze hoort: bij een klem (lijnstuk) of rond het symbool
  function letterAfstand(q, k, ox, oy, opl, e) {
    if (q[3]) {
      var z = draai({ t: "l", x1: q[3][0], y1: q[3][1], x2: q[3][2], y2: q[3][3] }, k);
      var a = afstandTot({ t: "l", x1: z.x1 + ox, y1: z.y1 + oy, x2: z.x2 + ox, y2: z.y2 + oy }, e.x, e.y);
      return a <= 22 ? a : null;
    }
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    opl.forEach(function (t) { punten(t).forEach(function (p) { var r = t.t === "c" ? t.r : 0; x0 = Math.min(x0, p[0] - r); y0 = Math.min(y0, p[1] - r); x1 = Math.max(x1, p[0] + r); y1 = Math.max(y1, p[1] + r); }); });
    var dx = Math.max(x0 + ox - e.x, 0, e.x - x1 - ox), dy = Math.max(y0 + oy - e.y, 0, e.y - y1 - oy), a2 = Math.hypot(dx, dy);
    return a2 <= 40 ? a2 : null;
  }

  // controleer een tekening; geeft per deel ok/fout, stijlfouten en overbodige lijnen
  function controleer(sym, getekend) {
    var opl = verbeterElementen(sym), alle = samenvoegen(getekend);
    var tek = alle.filter(function (e) { return e.t !== "x"; }), lt = alle.filter(function (e) { return e.t === "x"; });
    var res = { delen: sym.delen.map(function (dl) { return { naam: dl.naam, ok: true, stijl: false, optioneel: !!dl.optioneel }; }), teVeel: [], stijlFout: [], juist: [], ox: 0, oy: 0, tek: tek };
    if (!tek.length) { res.delen.forEach(function (x) { x.ok = false; }); res.leeg = true; res.letters = []; res.letterTeVeel = []; res.letterJuist = []; return res; }
    var v = null, origineel = opl;
    STANDEN.forEach(function (_, k) {
      var o = origineel.map(function (e) { return draai(e, k); }), w = besteVerschuiving(o, tek);
      // letters tellen mee om de juiste stand te kiezen (belangrijk bij symmetrische symbolen)
      var gebr = {};
      (sym.letters || []).forEach(function (q) {
        lt.some(function (e, j) { if (!gebr[j] && e.v === q[0] && letterAfstand(q, k, w.ox, w.oy, o, e) != null) { gebr[j] = 1; w.n++; return true; } });
      });
      if (!v || w.n > v.n || (w.n === v.n && w.som < v.som)) { v = w; v.k = k; opl = o; }
    });
    res.ox = v.ox; res.oy = v.oy; res.stand = v.k;
    var r = koppel(opl, tek, v.ox, v.oy, true);
    // een streepjeslijn mag in stukken getekend zijn met kleine gaatjes (bv. onderbroken waar de v staat)
    opl.forEach(function (t, i) {
      if (r.mt[i] != null || t.t !== "s") return;
      var x1 = t.x1 + v.ox, y1 = t.y1 + v.oy, dx = t.x2 - t.x1, dy = t.y2 - t.y1, L = Math.hypot(dx, dy), stukken = [];
      tek.forEach(function (s, j) {
        if (r.ms[j] != null || s.t !== "s") return;
        if (Math.abs(kruis(x1, y1, x1 + dx, y1 + dy, s.x1, s.y1)) / L > 0.5 || Math.abs(kruis(x1, y1, x1 + dx, y1 + dy, s.x2, s.y2)) / L > 0.5) return;
        var a = ((s.x1 - x1) * dx + (s.y1 - y1) * dy) / L, b = ((s.x2 - x1) * dx + (s.y2 - y1) * dy) / L;
        if (Math.min(a, b) < -0.5 || Math.max(a, b) > L + 0.5) return;
        stukken.push([Math.min(a, b), Math.max(a, b), j]);
      });
      if (stukken.length < 2) return;
      stukken.sort(function (p, q) { return p[0] - q[0]; });
      var ok = stukken[0][0] <= 0.5 && stukken[stukken.length - 1][1] >= L - 0.5, eind = stukken[0][1];
      for (var k = 1; k < stukken.length; k++) { if (stukken[k][0] - eind > 20.01) ok = false; eind = Math.max(eind, stukken[k][1]); }
      if (!ok) return;
      r.mt[i] = stukken[0][2]; stukken.forEach(function (p) { r.ms[p[2]] = i; });
    });
    // lijnen op de juiste plaats maar in de verkeerde stijl (vol ↔ streepjes)
    var restO = [], restT = [];
    opl.forEach(function (t, i) { if (r.mt[i] == null) restO.push(i); });
    tek.forEach(function (s, j) { if (r.ms[j] == null) restT.push(j); });
    var r2 = koppel(restO.map(function (i) { return opl[i]; }), restT.map(function (j) { return tek[j]; }), v.ox, v.oy, false);
    var stijlT = {};
    Object.keys(r2.mt).forEach(function (a) { var t = opl[restO[a]], s = tek[restT[r2.mt[a]]]; res.delen[t.deel].stijl = t.t; stijlT[restT[r2.mt[a]]] = 1; res.stijlFout.push(s); });
    opl.forEach(function (t, i) { if (r.mt[i] == null) res.delen[t.deel].ok = false; });
    tek.forEach(function (s, j) { if (r.ms[j] != null) res.juist.push(s); else if (!stijlT[j]) res.teVeel.push(s); });
    // letters (L1, L2, S): juiste letter binnen anderhalf puntje van de juiste plaats
    res.letters = (sym.letters || []).map(function (q) { return { v: q[0], ok: false, q: q, klem: !!q[3] }; });
    res.letterTeVeel = []; res.letterJuist = [];
    var gebruikt = {};
    res.letters.forEach(function (q) {
      var best = -1, bd = 31;
      lt.forEach(function (e, j) { if (gebruikt[j] || e.v !== q.v) return; var a = letterAfstand(q.q, v.k, v.ox, v.oy, opl, e); if (a != null && a < bd) { bd = a; best = j; } });
      if (best >= 0) { gebruikt[best] = 1; q.ok = true; res.letterJuist.push(lt[best]); }
    });
    lt.forEach(function (e, j) { if (!gebruikt[j]) res.letterTeVeel.push(e); });
    res.allesOk = res.delen.every(function (x) { return x.ok || x.optioneel; }) && !res.teVeel.length && res.letters.every(function (q) { return q.ok; }) && !res.letterTeVeel.length;
    return res;
  }

  // ---------- tekenen ----------
  function el(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function tekenEl(g, e, kleur, breed, extra) {
    var n;
    if (e.t === "x") { n = el("text", { x: e.x, y: e.y, fill: kleur, "font-size": 15, "font-weight": 700, "text-anchor": "middle", "dominant-baseline": "central", "font-family": "Segoe UI, sans-serif" }); n.textContent = e.v; }
    else if (e.t === "p") n = el("circle", { cx: e.cx, cy: e.cy, r: 2 + breed * 0.6, fill: kleur });
    else if (e.t === "c") n = el("circle", { cx: e.cx, cy: e.cy, r: e.r, fill: "none", stroke: kleur, "stroke-width": breed });
    else n = el("line", { x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2, stroke: kleur, "stroke-width": breed, "stroke-linecap": "round" });
    if (e.t === "s") n.setAttribute("stroke-dasharray", "4 3");
    if (extra) for (var k in extra) n.setAttribute(k, extra[k]);
    g.appendChild(n); return n;
  }
  function afstandTot(e, x, y) {
    if (e.t === "x") return Math.max(0, d(e.x, e.y, x, y) - 6);
    if (e.t === "p") return Math.max(0, d(e.cx, e.cy, x, y) - 3);
    if (e.t === "c") return Math.abs(d(e.cx, e.cy, x, y) - e.r);
    var dx = e.x2 - e.x1, dy = e.y2 - e.y1, L2 = dx * dx + dy * dy, t = L2 ? ((x - e.x1) * dx + (y - e.y1) * dy) / L2 : 0;
    t = Math.max(0, Math.min(1, t)); return d(e.x1 + dx * t, e.y1 + dy * t, x, y);
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sleutel(sym) { return "s3emt:symbool-tek:" + sym.id; }

  function fouten(res) {
    var h = "";
        res.delen.forEach(function (x) {
          if (x.ok) h += "<li>✓ " + esc(x.naam) + "</li>";
          else if (x.stijl) h += "<li>✗ " + esc(x.naam) + ": staat goed, maar moet een " + (x.stijl === "s" ? "<b>streepjeslijn</b>" : "<b>volle lijn</b>") + " zijn.</li>";
          else if (!x.optioneel) h += "<li>✗ " + esc(x.naam) + ": ontbreekt of staat niet op de juiste plaats.</li>";
        });
        res.letters.forEach(function (q) { h += q.ok ? "<li>✓ letter " + q.v + "</li>" : "<li>✗ letter " + q.v + ": ontbreekt of staat niet goed. " + (q.klem ? "Zet ze dicht bij de klem " + q.v + "." : "Zet ze dicht bij het symbool.") + "</li>"; });
        if (res.letterTeVeel.length) h += "<li>✗ " + res.letterTeVeel.map(function (e) { return e.v; }).join(", ") + ": hoort hier niet (rood).</li>";
        if (res.teVeel.length) h += "<li>✗ " + res.teVeel.length + " lijn" + (res.teVeel.length > 1 ? "en horen" : " hoort") + " niet bij dit symbool (rood).</li>";
    return h;
  }

  function open(app, sym, terug, gelukt) {
    var els = [], hist = [], tool = "l", start = null, sleep = false, res = null, hulp = false;
    try { els = JSON.parse(localStorage.getItem(sleutel(sym))) || []; } catch (e) { els = []; }
    app.innerHTML = "<a class='back' href='" + terug + "'>← Terug</a><h1>" + esc(sym.groep) + "</h1>" +
      "<p class='muted' style='margin-top:-6px'>Teken het <b>" + esc(sym.soort.toLowerCase()) + "</b> symbool. Waar je tekent op het blad maakt niet uit, en je mag het symbool ook gedraaid of gespiegeld tekenen. Eén puntje van het raster is één puntje op je tekenblad.</p>" +
      "<div class='row symtools'>" +
      "<button class='btn sec tool' data-t='l'>／ Lijn</button><button class='btn sec tool' data-t='s'>┄ Streepjeslijn</button><button class='btn sec tool' data-t='c'>◯ Cirkel</button><button class='btn sec tool' data-t='p'>● Aftakpunt</button>" + ["L1", "L2", "S", "E1"].map(function (t) { return "<button class='btn sec tool' data-t='x:" + t + "'>" + t + "</button>"; }).join("") + "<button class='btn sec tool' data-t='g'>⌫ Gom</button>" +
      "<span style='flex:1'></span><button class='btn sec' id='sym-undo'>Ongedaan maken</button><button class='btn sec' id='sym-wis'>Alles wissen</button></div>" +
      "<div class='schema-wrap'><svg id='sym-svg' viewBox='0 0 " + B + " " + H + "'></svg></div>" +
      "<p class='muted' id='sym-tip' style='font-size:14px'></p>" +
      "<div class='row'><button class='btn big' id='sym-check'>Controleer</button><button class='btn sec' id='sym-hulp'>Toon voorbeeld</button></div><div id='sym-fb'></div>";
    var svg = app.querySelector("#sym-svg");
    var raster = el("g", {}), hulpG = el("g", {}), tekG = el("g", {}), voorG = el("g", {});
    for (var x = 0; x <= B; x += 5) for (var y = 0; y <= H; y += 5) {
      var groot = x % 20 === 0 && y % 20 === 0;
      raster.appendChild(el("circle", { cx: x, cy: y, r: groot ? 0.9 : (x % 10 === 0 && y % 10 === 0) ? 0.45 : 0.3, fill: groot ? "#9a9a9a" : (x % 10 === 0 && y % 10 === 0) ? "#c8c8c8" : "#e2e2e2" }));
    }
    [raster, hulpG, tekG, voorG].forEach(function (g) { svg.appendChild(g); });
    var tips = { l: "Klik op een puntje om te beginnen en op een ander puntje om de lijn te eindigen (of sleep). Esc = stoppen.",
      s: "Streepjeslijn: klik begin- en eindpunt (of sleep). Gebruik dit voor de mechanische verbinding.",
      c: "Cirkel: klik eerst het middelpunt en daarna een punt op de rand.", p: "Aftakpunt: klik op het punt waar lijnen samenkomen en aftakken.", g: "Gom: klik op een lijn, cirkel, punt of letter om ze weg te halen." };

    function bewaar() { localStorage.setItem(sleutel(sym), JSON.stringify(els)); }
    function wijzig(nieuw) { hist.push(JSON.stringify(els)); els = nieuw; res = null; bewaar(); teken(); app.querySelector("#sym-fb").innerHTML = ""; }
    function teken() {
      tekG.innerHTML = ""; hulpG.innerHTML = "";
      var kleur = {};
      if (res) {
        res.juist.forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.ok; }); });
        res.teVeel.forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.fout; }); });
        res.stijlFout.forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.stijl; }); });
        res.letterJuist.forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.ok; }); });
        res.letterTeVeel.forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.fout; }); });
      }
      els.forEach(function (e, i) { tekenEl(tekG, e, kleur[i] || KL.gewoon, 2.2); });
      if (hulp) {
        var ox = 20, oy = 20, k = 0;
        var toon = (res && res.sym) || sym;
        if (res && !res.leeg) { ox = res.ox; oy = res.oy; k = res.stand; }
        oplossingElementen(toon).map(function (t) { return draai(t, k); }).forEach(function (t) {
          var e = rond(t) ? { t: t.t, cx: t.cx + ox, cy: t.cy + oy, r: t.r } : { t: t.t, x1: t.x1 + ox, y1: t.y1 + oy, x2: t.x2 + ox, y2: t.y2 + oy };
          tekenEl(hulpG, e, KL.hulp, 5, { opacity: 0.35 });
        });
        (toon.letters || []).forEach(function (q) { var p = draai({ t: "x", x: q[1], y: q[2] }, k); tekenEl(hulpG, { t: "x", v: q[0], x: p.x + ox, y: p.y + oy }, KL.hulp, 1, { opacity: 0.6 }); });
      }
    }
    function punt(ev) {
      var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      var p = pt.matrixTransform(svg.getScreenCTM().inverse());
      return [Math.max(0, Math.min(B, Math.round(p.x / SNAP) * SNAP)), Math.max(0, Math.min(H, Math.round(p.y / SNAP) * SNAP)), p.x, p.y];
    }
    function maak(a, b) {
      if (tool === "c") { var r = Math.round(d(a[0], a[1], b[0], b[1]) / SNAP) * SNAP; return r ? { t: "c", cx: a[0], cy: a[1], r: r } : null; }
      if (a[0] === b[0] && a[1] === b[1]) return null;
      return { t: tool, x1: a[0], y1: a[1], x2: b[0], y2: b[1] };
    }
    function voorbeeld(p) {
      voorG.innerHTML = "";
      if (tool === "g") return;
      if (tool === "p") { tekenEl(voorG, { t: "p", cx: p[0], cy: p[1] }, KL.hulp, 1, { opacity: 0.7 }); return; }
      if (tool.indexOf("x:") === 0) { tekenEl(voorG, { t: "x", v: tool.slice(2), x: p[0], y: p[1] }, KL.hulp, 1, { opacity: 0.7 }); return; }
      voorG.appendChild(el("circle", { cx: p[0], cy: p[1], r: 2.2, fill: KL.hulp }));
      if (start) { var e = maak(start, p); if (e) tekenEl(voorG, e, KL.hulp, 2, { opacity: 0.8 }); voorG.appendChild(el("circle", { cx: start[0], cy: start[1], r: 2.2, fill: KL.hulp })); }
    }
    svg.addEventListener("pointerdown", function (ev) {
      ev.preventDefault();
      var p = punt(ev);
      if (tool.indexOf("x:") === 0) { wijzig(els.concat([{ t: "x", v: tool.slice(2), x: p[0], y: p[1] }])); return; }
      if (tool === "p") { wijzig(els.concat([{ t: "p", cx: p[0], cy: p[1], r: 0 }])); return; }
      if (tool === "g") {
        var best = -1, bd = 6;
        els.forEach(function (e, i) { var a = afstandTot(e, p[2], p[3]); if (a < bd) { bd = a; best = i; } });
        if (best >= 0) { var n = els.slice(); n.splice(best, 1); wijzig(n); }
        return;
      }
      if (!start) { start = p; sleep = false; voorbeeld(p); return; }
      var e = maak(start, p); start = null; voorG.innerHTML = "";
      if (e) wijzig(els.concat([e]));
    });
    svg.addEventListener("pointermove", function (ev) { var p = punt(ev); if (start && (p[0] !== start[0] || p[1] !== start[1]) && ev.buttons) sleep = true; voorbeeld(p); });
    svg.addEventListener("pointerup", function (ev) {
      if (!start || !sleep) return;
      var p = punt(ev), e = maak(start, p);
      if (e) { start = null; sleep = false; voorG.innerHTML = ""; wijzig(els.concat([e])); }
    });
    svg.addEventListener("pointerleave", function () { if (!start) voorG.innerHTML = ""; });
    svg.addEventListener("contextmenu", function (ev) { ev.preventDefault(); start = null; voorG.innerHTML = ""; });
    function toets(ev) { if (!document.body.contains(svg)) return document.removeEventListener("keydown", toets); if (ev.key === "Escape") { start = null; voorG.innerHTML = ""; } }
    document.addEventListener("keydown", toets);

    function kiesTool(t) {
      tool = t; start = null; voorG.innerHTML = "";
      app.querySelectorAll(".tool").forEach(function (b) { b.classList.toggle("sel", b.getAttribute("data-t") === t); });
      app.querySelector("#sym-tip").textContent = t.indexOf("x:") === 0 ? "Klik waar de letter " + t.slice(2) + " moet staan." : tips[t];
    }
    app.querySelectorAll(".tool").forEach(function (b) { b.onclick = function () { kiesTool(b.getAttribute("data-t")); }; });
    app.querySelector("#sym-undo").onclick = function () { if (hist.length) { els = JSON.parse(hist.pop()); res = null; bewaar(); teken(); app.querySelector("#sym-fb").innerHTML = ""; } };
    app.querySelector("#sym-wis").onclick = function () { if (els.length) wijzig([]); };
    var hulpKnop = app.querySelector("#sym-hulp");
    hulpKnop.onclick = function () { hulp = !hulp; hulpKnop.textContent = hulp ? "Verberg voorbeeld" : (res ? "Toon oplossing" : "Toon voorbeeld"); teken(); };
    app.querySelector("#sym-check").onclick = function () {
      res = besteUitslag(kandidaten(sym), els); teken();
      var fb = app.querySelector("#sym-fb"), h;
      if (res.leeg) { fb.innerHTML = "<div class='feedback bad'>Je hebt nog niets getekend.</div>"; return; }
      if (res.allesOk) { h = "<div class='feedback ok'><b>Proficiat, je symbool is juist!</b> Probeer het nog eens zonder te kijken, of kies een ander symbool.</div>"; if (gelukt) gelukt(); }
      else {
        h = "<div class='feedback bad'><b>Nog niet helemaal juist.</b> Groen is juist, rood hoort er niet bij, oranje staat goed maar in de verkeerde lijnsoort.<ul>" + fouten(res);
        h += "</ul></div>";
      }
      fb.innerHTML = h;
      if (!hulp) hulpKnop.textContent = "Toon oplossing";
    };
    kiesTool("l"); teken();
  }

  // ---------- symbolenblad: zoals het oefenblad van school (meerlijnig + eenlijnig per schakelaar) ----------
  function rijenBlad() {
    var groepen = [];
    (window.SYMBOLEN || []).forEach(function (sy) { if (groepen.indexOf(sy.groep) < 0) groepen.push(sy.groep); });
    return groepen.map(function (g) {
      var lijst = window.SYMBOLEN.filter(function (sy) { return sy.groep === g; });
      return { groep: g, meer: lijst.filter(function (sy) { return sy.soort !== "Eendraads"; }), een: lijst.filter(function (sy) { return sy.soort === "Eendraads"; }) };
    }).filter(function (r) { return r.meer.length && r.een.length; });
  }
  // beste uitslag als er meerdere juiste oplossingen zijn (bv. principe- of bedradingsymbool)
  // meerdraads horizontaal en verticaal is hetzelfde symbool: beide tekeningen zijn juist
  function kandidaten(sym) {
    if (!/^Meerdraads \(/.test(sym.soort)) return [sym];
    return [sym].concat(window.SYMBOLEN.filter(function (x) { return x !== sym && x.groep === sym.groep && /^Meerdraads \(/.test(x.soort); }));
  }
  function besteUitslag(kandidaten, els) {
    var best = null;
    kandidaten.forEach(function (sy) {
      var r = controleer(sy, els); r.sym = sy;
      r.score = r.delen.filter(function (x) { return x.ok; }).length + r.letters.filter(function (q) { return q.ok; }).length - r.teVeel.length - r.letterTeVeel.length;
      if (!best || (r.allesOk && !best.allesOk) || (r.allesOk === best.allesOk && r.score > best.score)) best = r;
    });
    return best;
  }

  function blad(app, terug, gelukt) {
    var rijen = rijenBlad(), tool = "l", hist = [], vakken = [], hulp = false, gecontroleerd = false;
    var h = "<a class='back' href='" + terug + "'>← Terug</a><h1>Symbolenblad</h1>" +
      "<p class='muted' style='margin-top:-6px'>Teken bij elke schakelaar het <b>meerdraads</b> symbool (horizontaal of verticaal) en het <b>eendraads</b> symbool. Zet er ook de letters bij (L1, L2, S). Je mag gedraaid of gespiegeld tekenen.</p>" +
      "<div class='row symtools blad-tools'>" +
      "<button class='btn sec tool' data-t='l'>／ Lijn</button><button class='btn sec tool' data-t='s'>┄ Streepjeslijn</button><button class='btn sec tool' data-t='c'>◯ Cirkel</button><button class='btn sec tool' data-t='p'>● Aftakpunt</button>" + ["L1", "L2", "S", "E1"].map(function (t) { return "<button class='btn sec tool' data-t='x:" + t + "'>" + t + "</button>"; }).join("") + "<button class='btn sec tool' data-t='g'>⌫ Gom</button>" +
      "<span style='flex:1'></span><button class='btn sec' id='blad-undo'>Ongedaan maken</button></div>" +
      "<table class='blad'><tr><th>Benaming</th><th>Meerdraads</th><th>Eendraads</th></tr>";
    rijen.forEach(function (r, ri) {
      h += "<tr><td class='naam'>" + esc(r.groep) + "</td>";
      ["meer", "een"].forEach(function (k) {
        h += "<td><div class='vak' id='vak-" + ri + "-" + k + "'><svg viewBox='0 0 " + (k === "meer" ? 200 : 120) + " 150'></svg></div><div class='row vakvoet'><span class='status'></span><span style='flex:1'></span><button class='btn sec klein wis'>wis</button></div></td>";
      });
      h += "</tr>";
    });
    h += "</table><p class='muted' id='sym-tip' style='font-size:14px'></p><div class='row'><button class='btn big' id='blad-check'>Verbeter mijn blad</button><button class='btn sec' id='blad-hulp' style='display:none'>Toon oplossing</button><button class='btn sec' id='blad-wis'>Leeg blad</button></div><div id='blad-fb'></div>";
    app.innerHTML = h;

    function maakVak(r, ri, k) {
      var box = app.querySelector("#vak-" + ri + "-" + k), svg = box.querySelector("svg"), W = k === "meer" ? 200 : 120, HV = 150;
      var key = "s3emt:symboolblad:" + r.groep + ":" + k, v = { r: r, k: k, box: box, res: null, els: [] };
      try { v.els = JSON.parse(localStorage.getItem(key)) || []; } catch (e) { v.els = []; }
      var raster = el("g", {}), hulpG = el("g", {}), tekG = el("g", {}), voorG = el("g", {}), start = null, sleep = false;
      for (var x = 0; x <= W; x += 5) for (var y = 0; y <= HV; y += 5) {
        var groot = x % 20 === 0 && y % 20 === 0;
        raster.appendChild(el("circle", { cx: x, cy: y, r: groot ? 0.9 : (x % 10 === 0 && y % 10 === 0) ? 0.45 : 0.3, fill: groot ? "#9a9a9a" : (x % 10 === 0 && y % 10 === 0) ? "#c8c8c8" : "#e2e2e2" }));
      }
      [raster, hulpG, tekG, voorG].forEach(function (g) { svg.appendChild(g); });
      v.bewaar = function () { localStorage.setItem(key, JSON.stringify(v.els)); };
      v.zet = function (nieuw, geenHist) { if (!geenHist) hist.push([v, JSON.stringify(v.els)]); v.els = nieuw; v.res = null; v.bewaar(); v.teken(); };
      v.teken = function () {
        tekG.innerHTML = ""; hulpG.innerHTML = "";
        var kleur = {}, res = v.res;
        if (res && !res.leeg) {
          res.juist.concat(res.letterJuist).forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.ok; }); });
          res.teVeel.concat(res.letterTeVeel).forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.fout; }); });
          res.stijlFout.forEach(function (s) { s.idx.forEach(function (i) { kleur[i] = KL.stijl; }); });
        }
        v.els.forEach(function (e, i) { tekenEl(tekG, e, kleur[i] || KL.gewoon, 2.2); });
        box.classList.toggle("ok", !!(res && res.allesOk)); box.classList.toggle("fout", !!(res && !res.allesOk));
        var st = box.parentNode.querySelector(".status");
        st.textContent = res ? (res.allesOk ? "✓ juist" : res.leeg ? "✗ leeg" : "✗ nog niet juist") : "";
        st.style.color = res ? (res.allesOk ? KL.ok : KL.fout) : "";
        if (hulp && res) {
          var sy = res.sym, ox = res.leeg ? 20 : res.ox, oy = res.leeg ? 30 : res.oy, kk = res.leeg ? 0 : res.stand;
          oplossingElementen(sy).map(function (t) { return draai(t, kk); }).forEach(function (t) {
            var e = rond(t) ? { t: t.t, cx: t.cx + ox, cy: t.cy + oy, r: t.r } : { t: t.t, x1: t.x1 + ox, y1: t.y1 + oy, x2: t.x2 + ox, y2: t.y2 + oy };
            tekenEl(hulpG, e, KL.hulp, 5, { opacity: 0.35 });
          });
          (sy.letters || []).forEach(function (q) { var p = draai({ t: "x", x: q[1], y: q[2] }, kk); tekenEl(hulpG, { t: "x", v: q[0], x: p.x + ox, y: p.y + oy }, KL.hulp, 1, { opacity: 0.6 }); });
        }
      };
      function punt(ev) {
        var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
        var p = pt.matrixTransform(svg.getScreenCTM().inverse());
        return [Math.max(0, Math.min(W, Math.round(p.x / SNAP) * SNAP)), Math.max(0, Math.min(HV, Math.round(p.y / SNAP) * SNAP)), p.x, p.y];
      }
      function maak(a, b) {
        if (tool === "c") { var rr = Math.round(d(a[0], a[1], b[0], b[1]) / SNAP) * SNAP; return rr ? { t: "c", cx: a[0], cy: a[1], r: rr } : null; }
        if (a[0] === b[0] && a[1] === b[1]) return null;
        return { t: tool, x1: a[0], y1: a[1], x2: b[0], y2: b[1] };
      }
      function voorbeeld(p) {
        voorG.innerHTML = "";
        if (tool === "g") return;
        if (tool === "p") { tekenEl(voorG, { t: "p", cx: p[0], cy: p[1] }, KL.hulp, 1, { opacity: 0.7 }); return; }
        if (tool.indexOf("x:") === 0) { tekenEl(voorG, { t: "x", v: tool.slice(2), x: p[0], y: p[1] }, KL.hulp, 1, { opacity: 0.7 }); return; }
        voorG.appendChild(el("circle", { cx: p[0], cy: p[1], r: 2.2, fill: KL.hulp }));
        if (start) { var e = maak(start, p); if (e) tekenEl(voorG, e, KL.hulp, 2, { opacity: 0.8 }); }
      }
      v.stop = function () { start = null; voorG.innerHTML = ""; };
      svg.addEventListener("pointerdown", function (ev) {
        ev.preventDefault(); var p = punt(ev);
        vakken.forEach(function (o) { if (o !== v) o.stop(); });
        if (tool.indexOf("x:") === 0) { v.zet(v.els.concat([{ t: "x", v: tool.slice(2), x: p[0], y: p[1] }])); return; }
        if (tool === "p") { v.zet(v.els.concat([{ t: "p", cx: p[0], cy: p[1], r: 0 }])); return; }
        if (tool === "g") {
          var best = -1, bd = 6;
          v.els.forEach(function (e, i) { var a = afstandTot(e, p[2], p[3]); if (a < bd) { bd = a; best = i; } });
          if (best >= 0) { var n = v.els.slice(); n.splice(best, 1); v.zet(n); }
          return;
        }
        if (!start) { start = p; sleep = false; voorbeeld(p); return; }
        var e = maak(start, p); start = null; voorG.innerHTML = ""; if (e) v.zet(v.els.concat([e]));
      });
      svg.addEventListener("pointermove", function (ev) { var p = punt(ev); if (start && (p[0] !== start[0] || p[1] !== start[1]) && ev.buttons) sleep = true; voorbeeld(p); });
      svg.addEventListener("pointerup", function (ev) {
        if (!start || !sleep) return;
        var p = punt(ev), e = maak(start, p);
        if (e) { start = null; sleep = false; voorG.innerHTML = ""; v.zet(v.els.concat([e])); }
      });
      svg.addEventListener("pointerleave", function () { if (!start) voorG.innerHTML = ""; });
      svg.addEventListener("contextmenu", function (ev) { ev.preventDefault(); v.stop(); });
      box.parentNode.querySelector(".wis").onclick = function () { if (v.els.length) v.zet([]); };
      return v;
    }
    rijen.forEach(function (r, ri) { vakken.push(maakVak(r, ri, "meer")); vakken.push(maakVak(r, ri, "een")); });
    function toets(ev) { if (!document.body.contains(app.querySelector(".blad"))) return document.removeEventListener("keydown", toets); if (ev.key === "Escape") vakken.forEach(function (v) { v.stop(); }); }
    document.addEventListener("keydown", toets);
    var tips = { l: "Klik op een puntje om te beginnen en op een ander puntje om de lijn te eindigen (of sleep). Esc = stoppen.",
      s: "Streepjeslijn: klik begin- en eindpunt (of sleep).", c: "Cirkel: klik eerst het middelpunt en daarna een punt op de rand.", p: "Aftakpunt: klik op het punt waar lijnen samenkomen en aftakken.", g: "Gom: klik op een lijn, cirkel of letter om ze weg te halen." };
    function kiesTool(t) {
      tool = t; vakken.forEach(function (v) { v.stop(); });
      app.querySelectorAll(".tool").forEach(function (b) { b.classList.toggle("sel", b.getAttribute("data-t") === t); });
      app.querySelector("#sym-tip").textContent = t.indexOf("x:") === 0 ? "Klik waar de letter " + t.slice(2) + " moet staan." : tips[t];
    }
    app.querySelectorAll(".tool").forEach(function (b) { b.onclick = function () { kiesTool(b.getAttribute("data-t")); }; });
    app.querySelector("#blad-undo").onclick = function () { var x = hist.pop(); if (x) x[0].zet(JSON.parse(x[1]), true); };
    var wisAlles = app.querySelector("#blad-wis");
    wisAlles.onclick = function () {
      if (!wisAlles.dataset.zeker) { wisAlles.dataset.zeker = 1; wisAlles.textContent = "Klik nog eens om alles te wissen"; return; }
      delete wisAlles.dataset.zeker; wisAlles.textContent = "Leeg blad";
      vakken.forEach(function (v) { if (v.els.length) v.zet([]); }); app.querySelector("#blad-fb").innerHTML = "";
    };
    var hulpKnop = app.querySelector("#blad-hulp");
    hulpKnop.onclick = function () { hulp = !hulp; hulpKnop.textContent = hulp ? "Verberg oplossing" : "Toon oplossing"; vakken.forEach(function (v) { if (!v.res) v.res = besteUitslag(v.k === "meer" ? v.r.meer : v.r.een, v.els); v.teken(); }); };
    app.querySelector("#blad-check").onclick = function () {
      var juist = 0, h = "";
      vakken.forEach(function (v) {
        v.res = besteUitslag(v.k === "meer" ? v.r.meer : v.r.een, v.els); v.teken();
        if (v.res.allesOk) { juist++; return; }
        h += "<li><b>" + esc(v.r.groep) + ", " + (v.k === "meer" ? "meerdraads" : "eendraads") + "</b>: " +
          (v.res.leeg ? "nog niets getekend." : "<ul>" + fouten(v.res) + "</ul>") + "</li>";
      });
      var fb = app.querySelector("#blad-fb");
      if (juist === vakken.length) { fb.innerHTML = "<div class='feedback ok'><b>Proficiat, je hele blad is juist! (" + juist + "/" + vakken.length + ")</b> Wis het blad en probeer het nog eens uit het hoofd.</div>"; if (gelukt) gelukt(); }
      else fb.innerHTML = "<div class='feedback bad'><b>" + juist + " van de " + vakken.length + " vakjes zijn juist.</b> Groen is juist, rood hoort er niet bij, oranje staat goed maar in de verkeerde lijnsoort.<ul>" + h + "</ul></div>";
      hulpKnop.style.display = "";
    };
    kiesTool("l"); vakken.forEach(function (v) { v.teken(); });
  }

  // aanpassingen van de leerkracht (leerkrachtmodus) die op deze computer bewaard zijn
  var LKR = "s3emt:symbolen-lkr";
  function eigenVersie() { try { return JSON.parse(localStorage.getItem(LKR)) || null; } catch (e) { return null; } }
  window.SYMBOLEN_ORIGINEEL = JSON.parse(JSON.stringify(window.SYMBOLEN || []));
  function pasToe() {
    var eigen = eigenVersie(), lijst = JSON.parse(JSON.stringify(window.SYMBOLEN_ORIGINEEL));
    if (eigen) {
      lijst = lijst.map(function (sy) { return eigen[sy.id] !== undefined ? eigen[sy.id] : sy; }).filter(Boolean);
      Object.keys(eigen).forEach(function (id) { if (eigen[id] && !lijst.some(function (sy) { return sy.id === id; })) lijst.push(eigen[id]); });
    }
    // oude benamingen (van eerder opgeslagen aanpassingen) omzetten naar eendraads/meerdraads
    var lamp = { "Principeschema": "Meerdraads principeschema", "Bedradingschema": "Meerdraads bedradingschema", "Meerdraads": "Meerdraads principeschema", "Meerdraads met kader": "Meerdraads bedradingschema" };
    var ander = { "Principeschema": "Meerdraads (horizontaal)", "Bedradingschema": "Meerdraads (verticaal)", "Eendraadschema": "Eendraads" };
    lijst.forEach(function (sy) { var m = sy.groep === "Lamp" ? lamp : ander; if (m[sy.soort]) sy.soort = m[sy.soort]; });
    window.SYMBOLEN = lijst;
  }
  pasToe();

  window.SymboolOefening = { open: open, blad: blad, controleer: controleer, besteUitslag: besteUitslag, samenvoegen: samenvoegen,
    hulp: { el: el, tekenEl: tekenEl, afstandTot: afstandTot, oplossingElementen: oplossingElementen, d: d, B: B, H: H, SNAP: SNAP, KL: KL, esc: esc },
    eigenVersie: eigenVersie, pasToe: pasToe, LKR: LKR };
})();
