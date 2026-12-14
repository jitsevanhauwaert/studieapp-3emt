/* Leerkrachtmodus: alle oplossingen van "Symbolen tekenen" bekijken en aanpassen.
   Aanpassingen worden eerst op deze computer bewaard. Met "Download symbolen.js" krijg je het bestand
   dat je op GitHub in de map content/ zet, zodat de leerlingen de nieuwe oplossingen krijgen. */
(function () {
  "use strict";
  var S = window.SymboolOefening; if (!S) return;
  var H = S.hulp, B = H.B, HH = H.H, SNAP = H.SNAP, esc = H.esc, d = H.d;
  var KLEUREN = ["#1f5fbf", "#d62828", "#1e8c4a", "#e07b00", "#8e44ad", "#00838f", "#8b5a2b", "#c2185b", "#455a64", "#6d8b00"];
  var SOORTEN = ["Meerdraads (horizontaal)", "Meerdraads (verticaal)", "Eendraads", "Meerdraads principeschema", "Meerdraads bedradingschema"];
  var LETTERS = ["L1", "L2", "S", "E1"];

  function bewaarEigen(id, sym) {
    var e = S.eigenVersie() || {}; e[id] = sym;
    localStorage.setItem(S.LKR, JSON.stringify(e)); S.pasToe();
  }
  function vergeetEigen(id) {
    var e = S.eigenVersie() || {}; delete e[id];
    if (Object.keys(e).length) localStorage.setItem(S.LKR, JSON.stringify(e)); else localStorage.removeItem(S.LKR);
    S.pasToe();
  }
  function isOrigineel(id) { return window.SYMBOLEN_ORIGINEEL.some(function (x) { return x.id === id; }); }

  // ---------- kleine tekening van een oplossing ----------
  function mini(sym) {
    var els = H.oplossingElementen(sym), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    function pt(x, y) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    els.forEach(function (e) { if (e.t === "c" || e.t === "p") { pt(e.cx - e.r, e.cy - e.r); pt(e.cx + e.r, e.cy + e.r); } else { pt(e.x1, e.y1); pt(e.x2, e.y2); } });
    (sym.letters || []).forEach(function (q) { pt(q[1] - 8, q[2] - 8); pt(q[1] + 8, q[2] + 8); });
    if (x0 > x1) { x0 = 0; y0 = 0; x1 = 40; y1 = 40; }
    var h = "<svg viewBox='" + (x0 - 12) + " " + (y0 - 12) + " " + (x1 - x0 + 24) + " " + (y1 - y0 + 24) + "' style='width:100%;height:120px'>";
    els.forEach(function (e) {
      var dash = e.t === "s" ? (e.vrij ? " stroke-dasharray='6 2 1 2'" : " stroke-dasharray='4 3'") : "";
      if (e.t === "p") h += "<circle cx='" + e.cx + "' cy='" + e.cy + "' r='3.5' fill='#222'/>";
      else if (e.t === "c") h += "<circle cx='" + e.cx + "' cy='" + e.cy + "' r='" + e.r + "' fill='none' stroke='#222' stroke-width='2'/>";
      else h += "<line x1='" + e.x1 + "' y1='" + e.y1 + "' x2='" + e.x2 + "' y2='" + e.y2 + "' stroke='#222' stroke-width='2.2' stroke-linecap='round'" + dash + "/>";
    });
    (sym.letters || []).forEach(function (q) { h += "<text x='" + q[1] + "' y='" + q[2] + "' font-size='13' font-weight='700' fill='#1f5fbf' text-anchor='middle' dominant-baseline='central'>" + esc(q[0]) + "</text>"; });
    return h + "</svg>";
  }

  // ---------- het bestand content/symbolen.js maken ----------
  function bestand() {
    var r = function (a) { return JSON.stringify(a).replace(/,/g, ", "); };
    var t = "/* Symbolen tekenen: de oplossingen. Gemaakt met de leerkrachtmodus van de studieapp.\n" +
      "   Coördinaten: 20 = één puntje van het raster, 10 = een half puntje.\n" +
      "   Elk deel heeft een naam en: l = volle lijnen, s = streepjeslijnen, v = vol of streepjes mag, c = cirkels [x, y, straal].\n" +
      "   letters: [tekst, x, y, klem]; met klem [x1, y1, x2, y2] moet de letter bij die klem staan, zonder klem rond het symbool. */\n" +
      "window.SYMBOLEN = [\n";
    t += window.SYMBOLEN.map(function (sy) {
      var u = "  { id: " + JSON.stringify(sy.id) + ", groep: " + JSON.stringify(sy.groep) + ", soort: " + JSON.stringify(sy.soort) + ",";
      if (sy.letters && sy.letters.length) u += " letters: " + r(sy.letters) + ",";
      u += " delen: [\n" + sy.delen.map(function (dl) {
        var v = "    { naam: " + JSON.stringify(dl.naam);
        ["l", "s", "v", "p", "c"].forEach(function (k) { if (dl[k] && dl[k].length) v += ", " + k + ": " + r(dl[k]); });
        if (dl.optioneel) v += ", optioneel: true";
        return v + " }";
      }).join(",\n") + "\n  ] }";
      return u;
    }).join(",\n") + "\n];\n";
    return t;
  }
  function download() {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([bestand()], { type: "text/javascript" }));
    a.download = "symbolen.js"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // ---------- overzicht ----------
  function overzicht(app) {
    var eigen = S.eigenVersie() || {};
    var h = "<a class='back' href='#/'>← Studieapp</a><h1>Leerkrachtmodus: symbolen</h1>" +
      "<p><button class='btn sec klein' onclick='window.lkAfmelden()'>Afmelden op deze computer</button></p>" +
      (window.SchemaLeerkracht ? "<div class='card' style='margin:12px 0;border-left:6px solid var(--accent)'><div class='row' style='justify-content:space-between'><div><b>Schema-oefeningen</b><div class='muted'>Principe- en bedradingschema's nakijken en aanpassen: tekst, plaats van de onderdelen, werking en leidingschema.</div></div><a class='btn' href='#/lk/schemas'>Schema's bewerken</a></div></div>" : "") +
      "<p class='muted'>Hier zie je alle oplossingen van <b>Symbolen tekenen</b>. Klik op <b>Bewerken</b> om een oplossing aan te passen. " +
      "Wat je aanpast, wordt eerst alleen op deze computer bewaard. Zo kan je het meteen uittesten.</p>";
    var n = Object.keys(eigen).length;
    h += "<div class='card' style='margin:12px 0;border-left:6px solid var(--warn)'><b>Naar de leerlingen sturen</b>" +
      "<div class='muted' style='margin:4px 0 8px'>" + (n ? n + " symbool/symbolen aangepast op deze computer. " : "Nog niets aangepast. ") +
      "Leerlingen zien je aanpassingen pas als je het bestand op GitHub zet: klik <b>Download symbolen.js</b>, open op GitHub de map <b>content</b>, kies <b>Add file → Upload files</b>, sleep het bestand erin en klik <b>Commit changes</b>. " +
      "Lukt downloaden niet? Klik <b>Toon als tekst</b>, kopieer alles, open op GitHub <b>content/symbolen.js</b>, klik op het potloodje, vervang alle tekst en klik <b>Commit changes</b>.</div>" +
      "<div class='row'><button class='btn' id='lk-dl'>Download symbolen.js</button><button class='btn sec' id='lk-tekst'>Toon als tekst</button><a class='btn sec' href='#/lk/nieuw'>+ Nieuw symbool</a>" +
      (n ? "<button class='btn sec' id='lk-reset'>Alle aanpassingen op deze computer wissen</button>" : "") + "</div><div id='lk-tekstvak'></div></div>";
    var groepen = [];
    window.SYMBOLEN.forEach(function (sy) { if (groepen.indexOf(sy.groep) < 0) groepen.push(sy.groep); });
    groepen.forEach(function (gr) {
      h += "<h2>" + esc(gr) + "</h2><div class='grid'>";
      window.SYMBOLEN.filter(function (sy) { return sy.groep === gr; }).forEach(function (sy) {
        h += "<div class='card'><div class='row' style='justify-content:space-between'><b>" + esc(sy.soort) + "</b>" + (eigen[sy.id] ? "<span class='badge'>aangepast</span>" : "") + "</div>" + mini(sy) +
          "<div class='row'><a class='btn' href='#/lk/" + encodeURIComponent(sy.id) + "'>Bewerken</a><a class='btn sec' href='#/y/huisinstallatie/" + encodeURIComponent(sy.id) + "'>Test als leerling</a></div></div>";
      });
      h += "</div>";
    });
    app.innerHTML = h;
    app.querySelector("#lk-dl").onclick = download;
    app.querySelector("#lk-tekst").onclick = function () {
      var vak = app.querySelector("#lk-tekstvak");
      vak.innerHTML = "<textarea readonly style='width:100%;height:220px;margin-top:8px;font:12px monospace'></textarea><button class='btn sec' id='lk-kopie'>Kopieer alles</button>";
      var ta = vak.querySelector("textarea"); ta.value = bestand();
      vak.querySelector("#lk-kopie").onclick = function () {
        ta.select();
        var klaar = function () { vak.querySelector("#lk-kopie").textContent = "Gekopieerd ✓"; };
        if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(klaar, function () { document.execCommand("copy"); klaar(); });
        else { document.execCommand("copy"); klaar(); }
      };
    };
    var rs = app.querySelector("#lk-reset");
    if (rs) rs.onclick = function () {
      if (rs.dataset.zeker) { localStorage.removeItem(S.LKR); S.pasToe(); overzicht(app); }
      else { rs.dataset.zeker = 1; rs.textContent = "Klik nog eens om alles te wissen"; }
    };
  }

  // ---------- bewerken ----------
  function bewerk(app, id) {
    var nieuw = id === "nieuw", sym;
    if (nieuw) sym = { id: "symbool-" + Date.now().toString(36), groep: "Nieuw symbool", soort: "Meerdraads (horizontaal)", letters: [], delen: [{ naam: "onderdeel 1" }] };
    else sym = JSON.parse(JSON.stringify(window.SYMBOLEN.filter(function (x) { return x.id === id; })[0] || null));
    if (!sym) { location.hash = "#/lk"; return; }
    // tekening op het blad: elementen met hun onderdeel, iets verschoven zodat alles op het blad staat
    var namen = sym.delen.map(function (dl) { return dl.naam; }), opt = sym.delen.map(function (dl) { return !!dl.optioneel; });
    var els = H.oplossingElementen(sym).map(function (e) { if (e.vrij) { e.t = "v"; delete e.vrij; } return e; });
    (sym.letters || []).forEach(function (q) { els.push({ t: "x", v: q[0], x: q[1], y: q[2] }); });
    var x0 = 1e9, y0 = 1e9;
    els.forEach(function (e) { (e.t === "c" || e.t === "p" ? [[e.cx - e.r, e.cy - e.r]] : e.t === "x" ? [[e.x - 10, e.y - 10]] : [[e.x1, e.y1], [e.x2, e.y2]]).forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); }); });
    var ox = els.length ? 40 - Math.round(x0 / 20) * 20 : 0, oy = els.length ? 40 - Math.round(y0 / 20) * 20 : 0;
    els.forEach(function (e) { if (e.t === "c" || e.t === "p") { e.cx += ox; e.cy += oy; } else if (e.t === "x") { e.x += ox; e.y += oy; } else { e.x1 += ox; e.x2 += ox; e.y1 += oy; e.y2 += oy; } });
    var sel = 0, tool = "l", start = null, sleep = false, hist = [];

    var soortOpties = SOORTEN.concat(SOORTEN.indexOf(sym.soort) < 0 ? [sym.soort] : []);
    app.innerHTML = "<a class='back' href='#/lk'>← Alle oplossingen</a><h1>Oplossing bewerken</h1>" +
      "<div class='row' style='gap:10px;flex-wrap:wrap'><label>Symbool <input id='lk-groep' value='" + esc(sym.groep) + "' style='font:inherit;padding:6px;width:260px'></label>" +
      "<label>Soort <input id='lk-soort' list='lk-soorten' value='" + esc(sym.soort) + "' style='font:inherit;padding:6px;width:260px'></label><datalist id='lk-soorten'>" + soortOpties.map(function (x) { return "<option value='" + esc(x) + "'>"; }).join("") + "</datalist>" +
      "<span class='muted' style='font-size:13px'>Beide namen kan je vrij aanpassen. Leerlingen zien ze op de knoppen en boven de oefening. Begint de soort met \"Meerdraads (\", dan keurt de app de horizontale en de verticale stand van dezelfde schakelaar allebei goed.</span></div>" +
      "<div class='row symtools'>" +
      "<button class='btn sec tool' data-t='l'>／ Lijn</button><button class='btn sec tool' data-t='s'>┄ Streepjeslijn</button><button class='btn sec tool' data-t='v'>╌ Vol of streepjes</button><button class='btn sec tool' data-t='c'>◯ Cirkel</button><button class='btn sec tool' data-t='p'>● Aftakpunt</button>" +
      LETTERS.map(function (t) { return "<button class='btn sec tool' data-t='x:" + t + "'>" + t + "</button>"; }).join("") +
      "<button class='btn sec tool' data-t='k'>☚ Onderdeel kiezen</button><button class='btn sec tool' data-t='g'>⌫ Gom</button>" +
      "<span style='flex:1'></span><button class='btn sec' id='lk-undo'>Ongedaan maken</button></div>" +
      "<div class='lk-wrap'><div class='schema-wrap' style='flex:2;min-width:320px'><svg id='lk-svg' viewBox='0 0 " + B + " " + HH + "' style='touch-action:none;cursor:crosshair'></svg></div>" +
      "<div style='flex:1;min-width:320px'><b>Onderdelen</b><div class='muted' style='font-size:13px'>Wat je tekent, komt bij het gekozen onderdeel. Leerlingen zien deze namen in de verbetering. Vink optie aan als een onderdeel mag ontbreken.</div><div id='lk-delen'></div>" +
      "<button class='btn sec' id='lk-nieuwdeel' style='margin-top:6px'>+ Onderdeel</button></div></div>" +
      "<p class='muted' id='lk-tip' style='font-size:14px'></p>" +
      "<div class='row'><button class='btn big' id='lk-bewaar'>Opslaan op deze computer</button>" +
      (!nieuw && (S.eigenVersie() || {})[sym.id] !== undefined ? "<button class='btn sec' id='lk-herstel'>" + (isOrigineel(sym.id) ? "Terug naar de oorspronkelijke oplossing" : "Symbool verwijderen") + "</button>" : "") +
      "</div><div id='lk-fb'></div>";
    var svg = app.querySelector("#lk-svg"), mk = H.el;
    var raster = mk("g", {}), tekG = mk("g", {}), voorG = mk("g", {});
    for (var x = 0; x <= B; x += 5) for (var y = 0; y <= HH; y += 5) {
      var groot = x % 20 === 0 && y % 20 === 0;
      raster.appendChild(mk("circle", { cx: x, cy: y, r: groot ? 0.9 : (x % 10 === 0 && y % 10 === 0) ? 0.45 : 0.3, fill: groot ? "#9a9a9a" : (x % 10 === 0 && y % 10 === 0) ? "#c8c8c8" : "#e2e2e2" }));
    }
    [raster, tekG, voorG].forEach(function (g) { svg.appendChild(g); });
    var tips = { l: "Volle lijn: klik begin- en eindpunt (of sleep).", s: "Streepjeslijn: klik begin- en eindpunt (of sleep).",
      v: "Vol of streepjes: de leerling mag dit stuk als volle lijn of als streepjeslijn tekenen.", c: "Cirkel: klik het middelpunt en daarna een punt op de rand.", p: "Aftakpunt: klik op het punt waar een lijn aftakt.",
      k: "Klik op een lijn om ze bij het gekozen onderdeel te zetten.", g: "Klik op een lijn, cirkel of letter om ze weg te halen." };

    function kleur(i) { return KLEUREN[i % KLEUREN.length]; }
    function tekenLijnen() {
      tekG.innerHTML = "";
      els.forEach(function (e) {
        if (e.t === "x") { H.tekenEl(tekG, e, "#222", 1); return; }
        var t = e.t === "v" ? Object.assign({}, e, { t: "s" }) : e;
        var n = H.tekenEl(tekG, t, kleur(e.deel), e.deel === sel ? 3.4 : 2);
        if (e.t === "v") n.setAttribute("stroke-dasharray", "6 2 1 2");
        if (e.deel !== sel) n.setAttribute("opacity", 0.55);
      });
    }
    function kies(i) {
      sel = i; tekenLijnen();
      app.querySelectorAll("#lk-delen .lk-deel").forEach(function (r) { r.classList.toggle("sel", +r.getAttribute("data-i") === sel); });
    }
    function teken() {
      tekenLijnen();
      var h = "";
      namen.forEach(function (nm, i) {
        var aantal = els.filter(function (e) { return e.deel === i; }).length;
        h += "<div class='lk-deel" + (i === sel ? " sel" : "") + "' data-i='" + i + "'><span class='bol' style='background:" + kleur(i) + "'></span>" +
          "<input value='" + esc(nm) + "' data-i='" + i + "'><span class='muted' style='font-size:12px'>" + aantal + "</span>" +
          "<label title='Mag ontbreken' style='font-size:12px'><input type='checkbox' data-opt='" + i + "'" + (opt[i] ? " checked" : "") + "> optie</label>" +
          "<button class='btn sec' data-weg='" + i + "' title='Onderdeel en zijn lijnen verwijderen'>✕</button></div>";
      });
      var lijst = app.querySelector("#lk-delen"); lijst.innerHTML = h;
      lijst.querySelectorAll(".lk-deel").forEach(function (r) { r.onclick = function (ev) { if (ev.target.tagName === "BUTTON") return; kies(+r.getAttribute("data-i")); }; });
      lijst.querySelectorAll("input[data-i]").forEach(function (inp) {
        inp.onfocus = function () { kies(+inp.getAttribute("data-i")); };
        inp.oninput = function () { namen[+inp.getAttribute("data-i")] = inp.value; };
      });
      lijst.querySelectorAll("input[data-opt]").forEach(function (c) { c.onchange = function () { opt[+c.getAttribute("data-opt")] = c.checked; }; });
      lijst.querySelectorAll("button[data-weg]").forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute("data-weg"); bewaarHist();
          els = els.filter(function (e) { return e.t === "x" || e.deel !== i; }).map(function (e) { if (e.t !== "x" && e.deel > i) e.deel--; return e; });
          namen.splice(i, 1); opt.splice(i, 1);
          if (!namen.length) { namen.push("onderdeel 1"); opt.push(false); }
          sel = Math.min(sel, namen.length - 1); teken();
        };
      });
    }
    function bewaarHist() { hist.push(JSON.stringify([els, namen, opt])); }
    function punt(ev) {
      var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      var p = pt.matrixTransform(svg.getScreenCTM().inverse());
      return [Math.max(0, Math.min(B, Math.round(p.x / SNAP) * SNAP)), Math.max(0, Math.min(HH, Math.round(p.y / SNAP) * SNAP)), p.x, p.y];
    }
    function maak(a, b) {
      if (tool === "c") { var r = Math.round(d(a[0], a[1], b[0], b[1]) / SNAP) * SNAP; return r ? { t: "c", cx: a[0], cy: a[1], r: r, deel: sel } : null; }
      if (a[0] === b[0] && a[1] === b[1]) return null;
      return { t: tool, x1: a[0], y1: a[1], x2: b[0], y2: b[1], deel: sel };
    }
    function voeg(e) { bewaarHist(); els.push(e); teken(); }
    function dichtste(p) {
      var best = -1, bd = 6;
      els.forEach(function (e, i) { var a = H.afstandTot(e.t === "v" ? Object.assign({}, e, { t: "s" }) : e, p[2], p[3]); if (a < bd) { bd = a; best = i; } });
      return best;
    }
    function voorbeeld(p) {
      voorG.innerHTML = "";
      if (tool === "g" || tool === "k") return;
      if (tool === "p") { H.tekenEl(voorG, { t: "p", cx: p[0], cy: p[1] }, H.KL.hulp, 1, { opacity: 0.7 }); return; }
      if (tool.indexOf("x:") === 0) { H.tekenEl(voorG, { t: "x", v: tool.slice(2), x: p[0], y: p[1] }, H.KL.hulp, 1, { opacity: 0.7 }); return; }
      voorG.appendChild(mk("circle", { cx: p[0], cy: p[1], r: 2.2, fill: H.KL.hulp }));
      if (start) { var e = maak(start, p); if (e) H.tekenEl(voorG, e.t === "v" ? Object.assign({}, e, { t: "s" }) : e, H.KL.hulp, 2, { opacity: 0.8 }); }
    }
    svg.addEventListener("pointerdown", function (ev) {
      ev.preventDefault(); var p = punt(ev);
      if (tool.indexOf("x:") === 0) { voeg({ t: "x", v: tool.slice(2), x: p[0], y: p[1] }); return; }
      if (tool === "p") { voeg({ t: "p", cx: p[0], cy: p[1], r: 0, deel: sel }); return; }
      if (tool === "g") { var i = dichtste(p); if (i >= 0) { bewaarHist(); els.splice(i, 1); teken(); } return; }
      if (tool === "k") { var j = dichtste(p); if (j >= 0 && els[j].t !== "x") { bewaarHist(); els[j].deel = sel; teken(); } return; }
      if (!start) { start = p; sleep = false; voorbeeld(p); return; }
      var e = maak(start, p); start = null; voorG.innerHTML = ""; if (e) voeg(e);
    });
    svg.addEventListener("pointermove", function (ev) { var p = punt(ev); if (start && (p[0] !== start[0] || p[1] !== start[1]) && ev.buttons) sleep = true; voorbeeld(p); });
    svg.addEventListener("pointerup", function (ev) {
      if (!start || !sleep) return;
      var p = punt(ev), e = maak(start, p);
      if (e) { start = null; sleep = false; voorG.innerHTML = ""; voeg(e); }
    });
    svg.addEventListener("contextmenu", function (ev) { ev.preventDefault(); start = null; voorG.innerHTML = ""; });

    function kiesTool(t) {
      tool = t; start = null; voorG.innerHTML = "";
      app.querySelectorAll(".tool").forEach(function (b) { b.classList.toggle("sel", b.getAttribute("data-t") === t); });
      app.querySelector("#lk-tip").textContent = t.indexOf("x:") === 0 ? "Klik waar de letter " + t.slice(2) + " moet staan. L1 en L2 moeten bij de leerling dicht bij de dichtstbijzijnde volle lijn (de klem) staan; S en E1 mogen overal rond het symbool." : tips[t];
    }
    app.querySelectorAll(".tool").forEach(function (b) { b.onclick = function () { kiesTool(b.getAttribute("data-t")); }; });
    app.querySelector("#lk-undo").onclick = function () { if (hist.length) { var h = JSON.parse(hist.pop()); els = h[0]; namen = h[1]; opt = h[2]; sel = Math.min(sel, namen.length - 1); teken(); } };
    app.querySelector("#lk-nieuwdeel").onclick = function () { bewaarHist(); namen.push("onderdeel " + (namen.length + 1)); opt.push(false); sel = namen.length - 1; teken(); var n = app.querySelector("#lk-delen input[data-i='" + sel + "']"); n.focus(); n.select(); };

    app.querySelector("#lk-bewaar").onclick = function () {
      var fb = app.querySelector("#lk-fb"), lijnen = els.filter(function (e) { return e.t !== "x"; });
      if (!lijnen.length) { fb.innerHTML = "<div class='feedback bad'>Teken eerst het symbool.</div>"; return; }
      // alles terugschuiven zodat het symbool linksboven begint
      var mx = 1e9, my = 1e9;
      lijnen.forEach(function (e) { (e.t === "c" || e.t === "p" ? [[e.cx - e.r, e.cy - e.r]] : [[e.x1, e.y1], [e.x2, e.y2]]).forEach(function (p) { mx = Math.min(mx, p[0]); my = Math.min(my, p[1]); }); });
      var nieuwSym = { id: sym.id, groep: app.querySelector("#lk-groep").value.trim() || "Symbool", soort: app.querySelector("#lk-soort").value.trim() || "Meerdraads (horizontaal)", letters: [], delen: [] };
      var leeg = [];
      namen.forEach(function (nm, i) {
        var dl = { naam: nm.trim() || ("onderdeel " + (i + 1)) };
        lijnen.filter(function (e) { return e.deel === i; }).forEach(function (e) {
          var k = e.t; dl[k] = dl[k] || [];
          dl[k].push(k === "c" ? [e.cx - mx, e.cy - my, e.r] : k === "p" ? [e.cx - mx, e.cy - my] : [e.x1 - mx, e.y1 - my, e.x2 - mx, e.y2 - my]);
        });
        if (opt[i]) dl.optioneel = true;
        if (dl.l || dl.s || dl.v || dl.c || dl.p) nieuwSym.delen.push(dl); else leeg.push(dl.naam);
      });
      // letters: L1 en L2 horen bij de dichtstbijzijnde volle lijn (hun klem)
      els.filter(function (e) { return e.t === "x"; }).forEach(function (e) {
        var q = [e.v, e.x - mx, e.y - my];
        if (/^L\d/.test(e.v)) {
          var best = null, bd = 1e9;
          lijnen.forEach(function (s) { if (s.t !== "l") return; var a = H.afstandTot(s, e.x, e.y); if (a < bd) { bd = a; best = s; } });
          if (best) q.push([best.x1 - mx, best.y1 - my, best.x2 - mx, best.y2 - my]);
        }
        nieuwSym.letters.push(q);
      });
      bewaarEigen(sym.id, nieuwSym);
      fb.innerHTML = "<div class='feedback ok'><b>Opgeslagen op deze computer.</b> " + (leeg.length ? "Lege onderdelen weggelaten: " + leeg.map(esc).join(", ") + ". " : "") +
        "<a href='#/y/huisinstallatie/" + encodeURIComponent(sym.id) + "'>Test als leerling</a> of ga <a href='#/lk'>terug naar het overzicht</a> om het bestand te downloaden voor GitHub.</div>";
      if (nieuw) history.replaceState(null, "", "#/lk/" + encodeURIComponent(sym.id));
    };
    var hs = app.querySelector("#lk-herstel");
    if (hs) hs.onclick = function () {
      if (!hs.dataset.zeker) { hs.dataset.zeker = 1; hs.textContent = "Klik nog eens om te bevestigen"; return; }
      vergeetEigen(sym.id); location.hash = "#/lk";
    };
    kiesTool("l"); teken();
  }

  window.Leerkracht = { open: function (app, id) { if (id) bewerk(app, decodeURIComponent(id)); else overzicht(app); }, bestand: bestand };
})();
