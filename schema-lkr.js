/* Leerkrachtmodus voor de schema-oefeningen (principe- en bedradingschema's).
   Aanpassingen worden eerst op deze computer bewaard (localStorage). Met "Download schema-oefeningen.js"
   krijg je het bestand dat je op GitHub in de map content/ zet, zodat de leerlingen de nieuwe versie krijgen. */
(function () {
  "use strict";
  if (!window.SCHEMAS || !window.SchemaOefening) return;
  var SLEUTEL = "s3emt:schemas-lkr";
  var TYPES = { bron: "Voeding met F1", lamp: "Lamp", enkel: "Enkelpolige schakelaar", dubbel: "Dubbelpolige schakelaar", dubbeleaansteking: "Dubbele aansteking", wissel: "Wisselschakelaar" };
  window.SCHEMAS_ORIGINEEL = JSON.parse(JSON.stringify(window.SCHEMAS));
  function pasToe() {
    var e = null; try { e = JSON.parse(localStorage.getItem(SLEUTEL)); } catch (x) {}
    var lijst = Array.isArray(e) && e.length ? e : JSON.parse(JSON.stringify(window.SCHEMAS_ORIGINEEL));
    window.SCHEMAS.length = 0; lijst.forEach(function (s) { window.SCHEMAS.push(s); });
  }
  function aangepast() { try { return !!localStorage.getItem(SLEUTEL); } catch (x) { return false; } }
  function bewaarAlles() { localStorage.setItem(SLEUTEL, JSON.stringify(window.SCHEMAS)); }
  pasToe();

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function kloon(o) { return JSON.parse(JSON.stringify(o)); }
  function zelfde(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function origineel(id) { return window.SCHEMAS_ORIGINEEL.filter(function (x) { return x.id === id; })[0]; }

  function bestand() {
    var t = "/*\n  Schema-oefeningen: leerlingen trekken zelf de draden tussen de klemmen.\n" +
      "  Dit bestand is gemaakt in de leerkrachtmodus van de studieapp.\n" +
      "  ------------------------------------------------------------\n" +
      "  Elke oefening:\n    id, titel, soort (\"principe\" of \"bedrading\"), opdracht,\n" +
      "    onderdelen: lijst van { id, type, x, y }\n" +
      "       type: \"bron\", \"lamp\", \"enkel\", \"dubbel\", \"dubbeleaansteking\", \"wissel\" (wissel in principeschema: spiegel: true draait hem om)\n" +
      "    lampen: welke knop elke lamp bedient: \"S1\", \"S1.a\" / \"S1.b\" (dubbele aansteking) of \"wissel\"\n" +
      "    afschakelen: [\"L\"] of [\"L\", \"N\"]\n" +
      "    leiding (alleen bij bedrading): dozen [{ id, x, y }] en buizen [van, naar, aantal draden, \"vh\" = eerst verticaal]; \"bron\" = F1\n" +
      "  Coördinaten: het tekenvlak is 900 breed en 560 hoog. Gebruik veelvouden van 20 (het raster).\n*/\n";
    return t + "window.SCHEMAS = " + JSON.stringify(window.SCHEMAS, null, 2) + ";\n";
  }
  function download() {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([bestand()], { type: "text/javascript" }));
    a.download = "schema-oefeningen.js"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function overzicht(app) {
    var n = window.SCHEMAS.filter(function (s) { return !zelfde(s, origineel(s.id)); }).length + window.SCHEMAS_ORIGINEEL.filter(function (o) { return !window.SCHEMAS.some(function (s) { return s.id === o.id; }); }).length;
    var h = "<a class='back' href='#/lk'>← Leerkrachtmodus</a><h1>Leerkrachtmodus: schema's</h1>" +
      "<p class='muted'>Hier kan je elke schema-oefening nakijken en aanpassen: de tekst, de plaats van de schakelaars en lampen, welke schakelaar welke lamp bedient en het leidingschema. " +
      "Onder het formulier staat de oefening zoals de leerlingen ze zien: je kan er meteen een oplossing in tekenen en op <b>Controleer</b> klikken. Wat je aanpast, wordt eerst alleen op deze computer bewaard.</p>" +
      "<div class='card' style='margin:12px 0;border-left:6px solid var(--warn)'><b>Naar de leerlingen sturen</b>" +
      "<div class='muted' style='margin:4px 0 8px'>" + (n ? n + " oefening(en) aangepast op deze computer. " : "Nog niets aangepast. ") +
      "Leerlingen zien je aanpassingen pas als je het bestand op GitHub zet: klik <b>Download schema-oefeningen.js</b>, open op GitHub de map <b>content</b>, kies <b>Add file → Upload files</b>, sleep het bestand erin en klik <b>Commit changes</b>. " +
      "Lukt downloaden niet? Klik <b>Toon als tekst</b>, kopieer alles, open op GitHub <b>content/schema-oefeningen.js</b>, klik op het potloodje, vervang alle tekst en klik <b>Commit changes</b>.</div>" +
      "<div class='row'><button class='btn' id='lk-dl'>Download schema-oefeningen.js</button><button class='btn sec' id='lk-tekst'>Toon als tekst</button>" +
      (aangepast() ? "<button class='btn sec' id='lk-reset'>Alle aanpassingen op deze computer wissen</button>" : "") + "</div><div id='lk-tekstvak'></div></div><div class='grid'>";
    window.SCHEMAS.forEach(function (s) {
      var o = origineel(s.id);
      h += "<div class='card'><div class='row' style='justify-content:space-between'><b>" + esc(s.titel) + "</b>" + (!o ? "<span class='badge'>nieuw</span>" : !zelfde(s, o) ? "<span class='badge'>aangepast</span>" : "") + "</div>" +
        "<div class='muted' style='margin:4px 0 8px'>" + (s.soort === "bedrading" ? "Bedradingschema" : "Principeschema") + " · " + s.onderdelen.filter(function (x) { return x.type !== "bron"; }).map(function (x) { return x.id; }).join(", ") + "</div>" +
        "<div class='row'><a class='btn' href='#/lk/schemas/" + encodeURIComponent(s.id) + "'>Bewerken</a><a class='btn sec' href='#/s/huisinstallatie/" + encodeURIComponent(s.id) + "'>Test als leerling</a></div></div>";
    });
    app.innerHTML = h + "</div>";
    app.querySelector("#lk-dl").onclick = download;
    app.querySelector("#lk-tekst").onclick = function () {
      var vak = app.querySelector("#lk-tekstvak");
      vak.innerHTML = "<textarea readonly style='width:100%;height:260px;margin-top:8px;font-family:monospace;font-size:12px'></textarea><button class='btn sec' id='lk-kopie'>Kopieer</button>";
      var ta = vak.querySelector("textarea"); ta.value = bestand();
      vak.querySelector("#lk-kopie").onclick = function () {
        ta.select(); var klaar = function () { vak.querySelector("#lk-kopie").textContent = "Gekopieerd ✓"; };
        if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(klaar, function () { document.execCommand("copy"); klaar(); }); else { document.execCommand("copy"); klaar(); }
      };
    };
    var rs = app.querySelector("#lk-reset");
    if (rs) rs.onclick = function () {
      if (!rs.dataset.zeker) { rs.dataset.zeker = 1; rs.textContent = "Klik nog eens om te bevestigen"; return; }
      localStorage.removeItem(SLEUTEL); pasToe(); overzicht(app);
    };
  }

  function bewerk(app, id) {
    var idx = -1; window.SCHEMAS.forEach(function (x, i) { if (x.id === id) idx = i; });
    if (idx < 0) { location.hash = "#/lk/schemas"; return; }
    var s = kloon(window.SCHEMAS[idx]);
    var inp = "style='font:inherit;padding:5px 6px'";
    app.innerHTML = "<a class='back' href='#/lk/schemas'>← Alle schema's</a><h1>Schema bewerken</h1>" +
      "<div class='card lk-schema'><label>Titel<br><input id='f-titel' " + inp + " size='60'></label>" +
      "<label>Opdracht<br><textarea id='f-opdracht' rows='3' style='font:inherit;padding:6px;width:100%'></textarea></label>" +
      "<div class='muted'>Soort: <b>" + (s.soort === "bedrading" ? "bedradingschema" : "principeschema") + "</b>. Het tekenvlak is 900 breed en 560 hoog; 20 = 1 puntje van het raster.</div>" +
      "<h3>Onderdelen</h3><table class='lk-tabel' id='f-onderdelen'></table><div class='row'><select id='f-nieuwtype' " + inp + ">" +
      Object.keys(TYPES).filter(function (t) { return t !== "bron"; }).map(function (t) { return "<option value='" + t + "'>" + TYPES[t] + "</option>"; }).join("") + "</select><button class='btn sec klein' id='f-plus'>+ Onderdeel</button></div>" +
      "<h3>Werking</h3><div class='muted'>Per lamp: welke schakelaar ze bedient. Schrijf <b>S1</b>, <b>S1.a</b> of <b>S1.b</b> (linker/rechter knop van een dubbele aansteking) of <b>wissel</b> (de lamp moet bij elke wisselschakelaar aan en uit kunnen).</div><table class='lk-tabel' id='f-lampen'></table>" +
      "<div>De schakelaar moet onderbreken: <label><input type='checkbox' id='f-afL'> lijndraad (L)</label> <label><input type='checkbox' id='f-afN'> nulleider (N, dubbelpolig)</label></div>" +
      (s.soort === "bedrading" ? "<h3>Leidingschema</h3><div class='muted'>Aftakdozen met hun plaats op het leidingschema, en de buizen met het aantal draden. Bij <b>eerst verticaal</b> loopt de buis eerst omhoog of omlaag. De verbetering kijkt na of elke draad door deze buizen loopt en of het aantal draden per buis klopt.</div>" +
        "<table class='lk-tabel' id='f-dozen'></table><button class='btn sec klein' id='f-doosplus'>+ Aftakdoos</button><table class='lk-tabel' id='f-buizen'></table><button class='btn sec klein' id='f-buisplus'>+ Buis</button>" : "") +
      "<div class='row' style='margin-top:12px'><button class='btn' id='f-bewaar'>Opslaan op deze computer</button><button class='btn sec' id='f-kopie'>Kopie maken als nieuwe oefening</button>" +
      (origineel(s.id) ? "<button class='btn sec' id='f-herstel'>Origineel terugzetten</button>" : "") + "<button class='btn sec' id='f-weg'>Oefening verwijderen</button></div><div id='f-fb'></div></div>" +
      "<h2>Voorbeeld (zoals de leerlingen het zien)</h2><div class='row'><button class='btn' id='m-sleep'>✥ Onderdelen verslepen</button><button class='btn sec' id='m-test'>✎ Oplossing tekenen en testen</button></div>" +
      "<div class='muted' id='m-uitleg'></div><div id='lk-voorbeeld' class='lk-voorbeeld'></div>";
    var $ = function (q) { return app.querySelector(q); };
    $("#f-titel").value = s.titel; $("#f-opdracht").value = s.opdracht || "";
    $("#f-afL").checked = (s.afschakelen || ["L"]).indexOf("L") >= 0; $("#f-afN").checked = (s.afschakelen || []).indexOf("N") >= 0;
    function getal(v) { var n = Math.round((+v || 0) / 20) * 20; return n; }
    function ids() { return s.onderdelen.map(function (o) { return o.id; }); }
    function tabellen() {
      $("#f-onderdelen").innerHTML = "<tr><th>Code</th><th>Soort</th><th>x</th><th>y</th><th>" + (s.soort === "principe" ? "Omgedraaid" : "") + "</th><th></th></tr>" + s.onderdelen.map(function (o, i) {
        if (o.type === "bron") return "<tr><td>F1</td><td>" + TYPES.bron + "</td><td colspan='4' class='muted'>vaste plaats</td></tr>";
        return "<tr><td><input data-o='" + i + "' data-k='id' value='" + esc(o.id) + "' size='4' " + inp + "></td><td>" + TYPES[o.type] + "</td>" +
          "<td><input type='number' step='20' data-o='" + i + "' data-k='x' value='" + o.x + "' style='width:70px;font:inherit;padding:4px'></td>" +
          "<td><input type='number' step='20' data-o='" + i + "' data-k='y' value='" + o.y + "' style='width:70px;font:inherit;padding:4px'></td>" +
          "<td>" + (s.soort === "principe" && o.type === "wissel" ? "<input type='checkbox' data-o='" + i + "' data-k='spiegel'" + (o.spiegel ? " checked" : "") + ">" : "") + "</td>" +
          "<td><button class='btn sec klein' data-oweg='" + i + "'>Verwijder</button></td></tr>";
      }).join("");
      var lampen = s.onderdelen.filter(function (o) { return o.type === "lamp"; });
      s.lampen = s.lampen || {};
      $("#f-lampen").innerHTML = lampen.map(function (o) { return "<tr><td><b>" + esc(o.id) + "</b> wordt bediend door</td><td><input data-lamp='" + esc(o.id) + "' value='" + esc(s.lampen[o.id] || "") + "' size='8' " + inp + "></td></tr>"; }).join("");
      if (s.soort === "bedrading") {
        s.leiding = s.leiding || { dozen: [], buizen: [] };
        var knopen = ["bron"].concat(ids().filter(function (x) { return x !== "bron"; }), s.leiding.dozen.map(function (d) { return d.id; }));
        var kies = function (j, k, v) { return "<select data-b='" + j + "' data-k='" + k + "' " + inp + ">" + knopen.map(function (n) { return "<option value='" + esc(n) + "'" + (n === v ? " selected" : "") + ">" + (n === "bron" ? "F1" : esc(n)) + "</option>"; }).join("") + "</select>"; };
        $("#f-dozen").innerHTML = "<tr><th>Aftakdoos</th><th>x</th><th>y</th><th></th></tr>" + s.leiding.dozen.map(function (d, j) {
          return "<tr><td><input data-d='" + j + "' data-k='id' value='" + esc(d.id) + "' size='4' " + inp + "></td><td><input type='number' step='20' data-d='" + j + "' data-k='x' value='" + d.x + "' style='width:70px;font:inherit;padding:4px'></td><td><input type='number' step='20' data-d='" + j + "' data-k='y' value='" + d.y + "' style='width:70px;font:inherit;padding:4px'></td><td><button class='btn sec klein' data-dweg='" + j + "'>Verwijder</button></td></tr>";
        }).join("");
        $("#f-buizen").innerHTML = "<tr><th>Buis van</th><th>naar</th><th>Aantal draden</th><th>Eerst verticaal</th><th></th></tr>" + s.leiding.buizen.map(function (b, j) {
          return "<tr><td>" + kies(j, 0, b[0]) + "</td><td>" + kies(j, 1, b[1]) + "</td><td><input type='number' min='1' max='9' data-b='" + j + "' data-k='2' value='" + b[2] + "' style='width:60px;font:inherit;padding:4px'></td><td><input type='checkbox' data-b='" + j + "' data-k='3'" + (b[3] === "vh" ? " checked" : "") + "></td><td><button class='btn sec klein' data-bweg='" + j + "'>Verwijder</button></td></tr>";
        }).join("");
      }
      koppel();
    }
    var wacht = null;
    var sleepModus = true;
    function toon() { window.SchemaOefening.open($("#lk-voorbeeld"), kloon(s), "#/lk/schemas"); sleepbaar(); }
    function voorbeeld() { clearTimeout(wacht); wacht = setTimeout(toon, 250); }
    function modus(sl) {
      sleepModus = sl; $("#m-sleep").className = "btn" + (sl ? "" : " sec"); $("#m-test").className = "btn" + (sl ? " sec" : "");
      $("#m-uitleg").innerHTML = sl ? "Sleep een schakelaar, lamp of aftakdoos met de muis naar een andere plaats, op het schema of op het leidingschema. Op het leidingschema verplaats je zo de aftakdoos. De tabel hierboven past zich vanzelf aan." : "Teken nu een oplossing zoals een leerling en klik op Controleer om de verbetering te testen.";
      $("#lk-voorbeeld").classList.toggle("sleep", sl); toon();
    }
    $("#m-sleep").onclick = function () { modus(true); }; $("#m-test").onclick = function () { modus(false); };
    // onderdelen en aftakdozen verslepen op het tekenvlak en op het leidingschema
    function sleepbaar() {
      if (!sleepModus) return;
      var SO = window.SchemaOefening;
      [["svg", false], ["leiding", true]].forEach(function (paar) {
        var svg = document.getElementById(paar[0]); if (!svg) return;
        var opLeiding = paar[1], greep = null, spook = null;
        function pt(e) { var q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; }
        function kies(p) {
          if (opLeiding && s.leiding) { var dz = s.leiding.dozen.filter(function (d) { return Math.hypot(d.x - p[0], d.y - p[1]) < 30; })[0]; if (dz) return { obj: dz, r: [dz.x - 22, dz.y - 22, dz.x + 22, dz.y + 22] }; }
          var m = SO.model(s), z = SO.zones(s, m, []), hit = null;
          z.forEach(function (q) { if (!hit && q.id !== "bron" && p[0] >= q.r[0] && p[0] <= q.r[2] && p[1] >= q.r[1] && p[1] <= q.r[3]) hit = q; });
          if (!hit) return null;
          return { obj: s.onderdelen.filter(function (o) { return o.id === hit.id; })[0], r: hit.r };
        }
        svg.addEventListener("pointerdown", function (e) {
          var p = pt(e), g = kies(p); if (!g || !g.obj) return;
          e.preventDefault(); e.stopPropagation(); svg.setPointerCapture(e.pointerId);
          greep = { g: g, start: p, x: g.obj.x, y: g.obj.y };
          spook = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          spook.setAttribute("fill", "rgba(255,190,40,.25)"); spook.setAttribute("stroke", "#c07a00"); spook.setAttribute("stroke-width", opLeiding ? 4 : 2); spook.setAttribute("stroke-dasharray", "6 4");
          svg.appendChild(spook); beweeg(e);
        }, true);
        function beweeg(e) {
          if (!greep) return; var p = pt(e), dx = Math.round((p[0] - greep.start[0]) / 20) * 20, dy = Math.round((p[1] - greep.start[1]) / 20) * 20, r = greep.g.r;
          greep.dx = dx; greep.dy = dy;
          spook.setAttribute("x", Math.min(r[0], r[2]) + dx); spook.setAttribute("y", Math.min(r[1], r[3]) + dy); spook.setAttribute("width", Math.abs(r[2] - r[0])); spook.setAttribute("height", Math.abs(r[3] - r[1]));
        }
        svg.addEventListener("pointermove", beweeg, true);
        svg.addEventListener("pointerup", function (e) {
          if (!greep) return; e.stopPropagation();
          var o = greep.g.obj; o.x = Math.max(20, Math.min(880, greep.x + (greep.dx || 0))); o.y = Math.max(20, Math.min(540, greep.y + (greep.dy || 0)));
          greep = null; tabellen(); toon();
        }, true);
        svg.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); }, true);
      });
    }
    function hernoem(oud, nieuw) {
      if (s.lampen && s.lampen[oud] !== undefined) { s.lampen[nieuw] = s.lampen[oud]; delete s.lampen[oud]; }
      Object.keys(s.lampen || {}).forEach(function (l) { var v = s.lampen[l]; if (v === oud || v.indexOf(oud + ".") === 0) s.lampen[l] = nieuw + v.slice(oud.length); });
      if (s.leiding) s.leiding.buizen.forEach(function (b) { if (b[0] === oud) b[0] = nieuw; if (b[1] === oud) b[1] = nieuw; });
    }
    function koppel() {
      app.querySelectorAll("[data-o]").forEach(function (el) {
        el.onchange = function () {
          var o = s.onderdelen[+el.getAttribute("data-o")], k = el.getAttribute("data-k");
          if (k === "id") { var nw = el.value.trim(); if (!nw || ids().indexOf(nw) >= 0) { el.value = o.id; return; } hernoem(o.id, nw); o.id = nw; tabellen(); }
          else if (k === "spiegel") { if (el.checked) o.spiegel = true; else delete o.spiegel; }
          else { o[k] = getal(el.value); el.value = o[k]; }
          voorbeeld();
        };
        if (el.type === "number") el.oninput = function () { var v = +el.value; if (v >= 20 && v % 20 === 0) { s.onderdelen[+el.getAttribute("data-o")][el.getAttribute("data-k")] = v; voorbeeld(); } };
      });
      app.querySelectorAll("[data-oweg]").forEach(function (b) { b.onclick = function () {
        var o = s.onderdelen[+b.getAttribute("data-oweg")]; s.onderdelen.splice(+b.getAttribute("data-oweg"), 1);
        if (s.lampen) delete s.lampen[o.id];
        if (s.leiding) s.leiding.buizen = s.leiding.buizen.filter(function (x) { return x[0] !== o.id && x[1] !== o.id; });
        tabellen(); voorbeeld();
      }; });
      app.querySelectorAll("[data-lamp]").forEach(function (el) { el.oninput = function () { s.lampen[el.getAttribute("data-lamp")] = el.value.trim(); voorbeeld(); }; });
      app.querySelectorAll("[data-d]").forEach(function (el) {
        el.onchange = function () {
          var d = s.leiding.dozen[+el.getAttribute("data-d")], k = el.getAttribute("data-k");
          if (k === "id") { var nw = el.value.trim(); if (!nw || ids().indexOf(nw) >= 0 || s.leiding.dozen.some(function (x) { return x.id === nw; })) { el.value = d.id; return; } hernoem(d.id, nw); d.id = nw; tabellen(); }
          else { d[k] = getal(el.value); el.value = d[k]; }
          voorbeeld();
        };
      });
      app.querySelectorAll("[data-dweg]").forEach(function (b) { b.onclick = function () { var d = s.leiding.dozen.splice(+b.getAttribute("data-dweg"), 1)[0]; s.leiding.buizen = s.leiding.buizen.filter(function (x) { return x[0] !== d.id && x[1] !== d.id; }); tabellen(); voorbeeld(); }; });
      app.querySelectorAll("[data-b]").forEach(function (el) {
        el.onchange = function () {
          var b = s.leiding.buizen[+el.getAttribute("data-b")], k = +el.getAttribute("data-k");
          if (k === 3) { if (el.checked) b[3] = "vh"; else b.length = 3; }
          else if (k === 2) b[2] = Math.max(1, Math.round(+el.value || 1));
          else b[k] = el.value;
          voorbeeld();
        };
      });
      app.querySelectorAll("[data-bweg]").forEach(function (b) { b.onclick = function () { s.leiding.buizen.splice(+b.getAttribute("data-bweg"), 1); tabellen(); voorbeeld(); }; });
    }
    $("#f-titel").oninput = function () { s.titel = this.value; voorbeeld(); };
    $("#f-opdracht").oninput = function () { s.opdracht = this.value; voorbeeld(); };
    $("#f-afL").onchange = $("#f-afN").onchange = function () { s.afschakelen = []; if ($("#f-afL").checked) s.afschakelen.push("L"); if ($("#f-afN").checked) s.afschakelen.push("N"); voorbeeld(); };
    $("#f-plus").onclick = function () {
      var t = $("#f-nieuwtype").value, pre = t === "lamp" ? "E" : "S", n = 1;
      while (ids().indexOf(pre + n) >= 0) n++;
      s.onderdelen.push({ id: pre + n, type: t, x: 440, y: 280 });
      if (t === "lamp") s.lampen[pre + n] = "";
      tabellen(); voorbeeld();
    };
    if ($("#f-doosplus")) $("#f-doosplus").onclick = function () { var n = 1; while (s.leiding.dozen.some(function (d) { return d.id === "D" + n; })) n++; s.leiding.dozen.push({ id: "D" + n, x: 440, y: 260 }); tabellen(); voorbeeld(); };
    if ($("#f-buisplus")) $("#f-buisplus").onclick = function () { s.leiding.buizen.push(["bron", s.leiding.dozen[0] ? s.leiding.dozen[0].id : (ids()[1] || "bron"), 3]); tabellen(); voorbeeld(); };
    function melding(ok, t) { $("#f-fb").innerHTML = "<div class='feedback " + (ok ? "ok" : "bad") + "'>" + t + "</div>"; }
    function nakijken() {
      var f = [], lampIds = s.onderdelen.filter(function (o) { return o.type === "lamp"; }).map(function (o) { return o.id; });
      lampIds.forEach(function (l) {
        var v = s.lampen[l] || "";
        if (v === "wissel") return;
        var sch = v.split(".")[0], o = s.onderdelen.filter(function (x) { return x.id === sch; })[0];
        if (!o || o.type === "lamp" || o.type === "bron") f.push("Bij " + l + " staat geen bestaande schakelaar (" + esc(v || "leeg") + ").");
      });
      if (!s.afschakelen || !s.afschakelen.length) f.push("Kies minstens de lijndraad bij 'De schakelaar moet onderbreken'.");
      return f;
    }
    $("#f-bewaar").onclick = function () {
      var f = nakijken(); if (f.length) return melding(false, "<b>Nog niet opgeslagen:</b><ul>" + f.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>");
      window.SCHEMAS[idx] = kloon(s); bewaarAlles();
      melding(true, "<b>Opgeslagen op deze computer.</b> <a href='#/s/huisinstallatie/" + encodeURIComponent(s.id) + "'>Test als leerling</a> of ga <a href='#/lk/schemas'>terug naar het overzicht</a> om het bestand te downloaden voor GitHub.");
    };
    $("#f-kopie").onclick = function () {
      var n = 2, nid; do { nid = s.id + "-" + n++; } while (window.SCHEMAS.some(function (x) { return x.id === nid; }));
      var k = kloon(s); k.id = nid; k.titel = s.titel + " (kopie)";
      window.SCHEMAS.splice(idx + 1, 0, k); bewaarAlles(); location.hash = "#/lk/schemas/" + encodeURIComponent(nid);
    };
    var hs = $("#f-herstel");
    if (hs) hs.onclick = function () {
      if (!hs.dataset.zeker) { hs.dataset.zeker = 1; hs.textContent = "Klik nog eens om te bevestigen"; return; }
      window.SCHEMAS[idx] = kloon(origineel(s.id)); bewaarAlles(); bewerk(app, s.id);
    };
    $("#f-weg").onclick = function () {
      var b = $("#f-weg"); if (!b.dataset.zeker) { b.dataset.zeker = 1; b.textContent = "Klik nog eens om te verwijderen"; return; }
      window.SCHEMAS.splice(idx, 1); bewaarAlles(); location.hash = "#/lk/schemas";
    };
    tabellen(); modus(true);
  }

  window.SchemaLeerkracht = { open: function (app, id) { if (id) bewerk(app, decodeURIComponent(id)); else overzicht(app); }, bestand: bestand, pasToe: pasToe };
})();
