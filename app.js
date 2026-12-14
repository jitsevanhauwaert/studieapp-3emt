/* Studieapp 3EMT – de inhoud staat in de map content/. Dit bestand hoef je normaal niet aan te passen. */
(function () {
  "use strict";
  var C = window.CURSUSSEN || [];
  var app = document.getElementById("app");
  var TOETS_AANTAL = 15;

  // ---------- hulpfuncties ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").replace(/[.,;:!?]+$/, "").trim(); }
  function img(src) { return src ? '<img src="' + esc(src) + '" alt="">' : ""; }
  function cursus(id) { return C.filter(function (c) { return c.id === id; })[0]; }
  function hoofdstuk(c, id) { return c.hoofdstukken.filter(function (h) { return h.id === id; })[0]; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("s3emt:" + k)); localStorage.setItem("s3emt:" + k, JSON.stringify(v)); } catch (e) { return null; } }
  // toegang tot de leerkrachtmodus: een code (alleen de hash staat in de broncode)
  var LK_HASH = "89da1d9b6ca78a67";
  function lkHash(t) {
    var h = "3emt:" + String(t).trim().toLowerCase();
    for (var r = 0; r < 3000; r++) {
      var h1 = 0xdeadbeef ^ r, h2 = 0x41c6ce57 ^ r;
      for (var i = 0; i < h.length; i++) { var ch = h.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      h = (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16) + h.slice(0, 8);
    }
    return h.slice(0, 16);
  }
  function lkToegang(app, verder) {
    if (store("lk-toegang") === LK_HASH) return verder();
    app.innerHTML = "<a class='back' href='#/'>← Studieapp</a><h1>Leerkrachtmodus</h1><div class='card' style='max-width:420px'><p>Deze pagina is alleen voor de leerkracht. Geef de code in.</p>" +
      "<form id='lk-form'><input id='lk-code' type='password' autocomplete='current-password' style='font:inherit;padding:8px;width:100%;margin-bottom:8px' aria-label='Code'><button class='btn' type='submit'>Open</button></form><div id='lk-fout'></div></div>";
    var inp = document.getElementById("lk-code"); inp.focus();
    document.getElementById("lk-form").onsubmit = function (e) {
      e.preventDefault();
      if (lkHash(inp.value) === LK_HASH) { store("lk-toegang", LK_HASH); verder(); }
      else { document.getElementById("lk-fout").innerHTML = "<div class='feedback bad'>Die code klopt niet.</div>"; inp.select(); }
    };
  }
  window.lkHash = lkHash;
  window.lkAfmelden = function () { try { localStorage.removeItem("s3emt:lk-toegang"); } catch (e) {} location.hash = "#/"; };
  function saveBest(key, pct) { var b = store(key) || 0; if (pct > b) store(key, pct); }

  // ---------- pagina's ----------
  function home() {
    var h = "<h1>Welkom!</h1><p class='muted'>Kies een cursus om te leren met flashcards, te oefenen per hoofdstuk of een proeftoets te maken.</p><div class='grid'>";
    C.forEach(function (c) {
      var n = 0; c.hoofdstukken.forEach(function (x) { n += x.vragen.length; });
      h += "<a class='card' style='--c:" + c.kleur + "' href='#/c/" + c.id + "'><h3>" + esc(c.titel) + "</h3><div class='muted'>" + c.hoofdstukken.length + " hoofdstukken · " + n + " vragen</div></a>";
    });
    app.innerHTML = h + "</div>";
  }

  function cursusPagina(c) {
    var h = "<a class='back' href='#/'>← Alle cursussen</a><h1>" + esc(c.titel) + "</h1>";
    var t = store("toets:" + c.id);
    h += "<div class='card' style='margin:16px 0'><div class='row' style='justify-content:space-between'><div><b>Proeftoets</b><div class='muted'>" + TOETS_AANTAL + " willekeurige vragen uit alle hoofdstukken. Je ziet je score op het einde.</div></div><div class='row'>" + (t != null ? "<span class='badge" + (t >= 80 ? " ok" : "") + "'>Beste: " + t + "%</span>" : "") + "<a class='btn big' href='#/t/" + c.id + "'>Start toets</a></div></div></div>";
    var nEx = 0; c.hoofdstukken.forEach(function (x) { x.vragen.forEach(function (v) { if (v.examen) nEx++; }); });
    if (nEx) {
      var e = store("examen:" + c.id);
      h += "<div class='card' style='margin:0 0 16px;border-left:6px solid var(--warn)'><div class='row' style='justify-content:space-between'><div><b>Examentraining</b><div class='muted'>" + nEx + " vragen in de stijl van het examen, met meteen verbetering.</div></div><div class='row'>" + (e != null ? "<span class='badge" + (e >= 80 ? " ok" : "") + "'>Beste: " + e + "%</span>" : "") + "<a class='btn big' href='#/e/" + c.id + "'>Start training</a></div></div></div>";
    }
    if (window.SCHEMAS && window.SchemaOefening && c.id === "huisinstallatie") {
      h += "<h2>Schema's tekenen</h2><p class='muted' style='margin-top:-4px'>Trek zelf de draden. Je kan de schakelaars uitproberen en je schema laten verbeteren.</p>";
      window.SCHEMAS.forEach(function (sc) {
        var ok = store("schema:" + sc.id);
        h += "<div class='chap'><div><div class='t'>" + esc(sc.titel) + "</div><div class='muted' style='font-size:14px'>" + (sc.soort === "bedrading" ? "Bedradingschema" : "Principeschema") + "</div></div><div class='row'>" + (ok ? "<span class='badge ok'>Gelukt ✓</span>" : "") + "<a class='btn' href='#/s/" + c.id + "/" + sc.id + "'>Tekenen</a></div></div>";
      });
    }
    if (window.SYMBOLEN && window.SymboolOefening && c.id === "huisinstallatie") {
      h += "<h2>Symbolen tekenen</h2>";
      h += "<div class='card' style='margin:0 0 12px;border-left:6px solid var(--accent)'><div class='row' style='justify-content:space-between'><div><b>Symbolenblad</b><div class='muted'>Zoals het oefenblad: teken bij elke schakelaar het meerdraads en het eendraads symbool en laat je hele blad verbeteren.</div></div><div class='row'>" + (store("symboolblad") ? "<span class='badge ok'>Gelukt ✓</span>" : "") + "<a class='btn big' href='#/yb/" + c.id + "'>Start</a></div></div></div>";
      h += "<p class='muted' style='margin:4px 0'>Of oefen één symbool apart:</p>";
      var groepen = [];
      window.SYMBOLEN.forEach(function (sy) { if (groepen.indexOf(sy.groep) < 0) groepen.push(sy.groep); });
      groepen.forEach(function (gr) {
        h += "<div class='chap'><div class='t'>" + esc(gr) + "</div><div class='row'>";
        window.SYMBOLEN.filter(function (sy) { return sy.groep === gr; }).forEach(function (sy) {
          h += "<a class='btn" + (store("symbool:" + sy.id) ? " ok" : " sec") + "' href='#/y/" + c.id + "/" + sy.id + "'>" + (store("symbool:" + sy.id) ? "✓ " : "") + esc(sy.soort) + "</a>";
        });
        h += "</div></div>";
      });
    }
    h += "<h2>Hoofdstukken</h2>";
    c.hoofdstukken.forEach(function (x) {
      var b = store("oef:" + c.id + ":" + x.id);
      h += "<div class='chap'><div><div class='t'>" + esc(x.titel) + "</div><div class='muted' style='font-size:14px'>" + x.flashcards.length + " flashcards · " + x.vragen.length + " vragen</div></div><div class='row'>" +
        (b != null ? "<span class='badge" + (b >= 80 ? " ok" : "") + "'>" + b + "%</span>" : "") +
        "<a class='btn sec' href='#/f/" + c.id + "/" + x.id + "'>Leren</a><a class='btn' href='#/o/" + c.id + "/" + x.id + "'>Oefenen</a></div></div>";
    });
    app.innerHTML = h;
  }

  // ---------- flashcards ----------
  function flashcards(c, x) {
    var kaarten = shuffle(x.flashcards), i = 0, nog = [];
    function toon() {
      if (i >= kaarten.length) {
        var h = "<a class='back' href='#/c/" + c.id + "'>← " + esc(c.titel) + "</a><h1>Klaar!</h1><p>Je hebt alle " + kaarten.length + " kaarten bekeken.</p>";
        if (nog.length) h += "<p>Nog " + nog.length + " kaart(en) om te herhalen.</p><button class='btn' id='herhaal'>Herhaal die kaarten</button> ";
        h += "<a class='btn sec' href='#/o/" + c.id + "/" + x.id + "'>Nu oefenen</a>";
        app.innerHTML = h;
        var r = document.getElementById("herhaal"); if (r) r.onclick = function () { kaarten = shuffle(nog); nog = []; i = 0; toon(); };
        return;
      }
      var k = kaarten[i];
      app.innerHTML = "<a class='back' href='#/c/" + c.id + "'>← " + esc(c.titel) + "</a><h1>" + esc(x.titel) + "</h1><div class='muted'>Kaart " + (i + 1) + " van " + kaarten.length + "</div>" +
        "<div class='progress'><div style='width:" + (100 * i / kaarten.length) + "%'></div></div>" +
        "<div class='fc' id='fc'><div class='inner'><div class='side'>" + img(k.img) + "<div>" + esc(k.voor) + "</div><span class='hint'>Klik om te draaien</span></div>" +
        "<div class='side back-side'>" + img(k.imgAchter || k.img) + "<div>" + esc(k.achter) + "</div></div></div></div>" +
        "<div class='actions'><button class='btn sec' id='nog'>Nog niet gekend</button><button class='btn' id='gekend'>Gekend ✓</button></div>";
      document.getElementById("fc").onclick = function () { this.classList.toggle("flip"); };
      document.getElementById("nog").onclick = function () { nog.push(k); i++; toon(); };
      document.getElementById("gekend").onclick = function () { i++; toon(); };
    }
    toon();
  }

  // ---------- vragen tonen en verbeteren ----------
  // Elke vraag-renderer geeft { html, init(el), check() -> {ok, tekst} }
  function maakVraag(v) {
    if (v.type === "meerkeuze") {
      var volg = shuffle(v.opties.map(function (o, i) { return i; })), gekozen = null;
      return {
        html: "<div class='vraag'>" + esc(v.vraag) + "</div>" + img(v.img) + volg.map(function (i) { return "<button class='opt' data-i='" + i + "'>" + esc(v.opties[i]) + "</button>"; }).join(""),
        init: function (el, klaar) {
          el.querySelectorAll(".opt").forEach(function (b) {
            b.onclick = function () { el.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); gekozen = +b.dataset.i; klaar(true); };
          });
        },
        check: function (el) {
          el.querySelectorAll(".opt").forEach(function (b) { b.disabled = true; var i = +b.dataset.i; if (i === v.juist) b.classList.add("ok"); else if (i === gekozen) b.classList.add("bad"); });
          return { ok: gekozen === v.juist, juist: v.opties[v.juist] };
        }
      };
    }
    if (v.type === "invul") {
      var delen = v.zin.split(/\[([^\]]+)\]/), gaten = [];
      var h = "<div class='vraag'>Vul aan.</div>" + img(v.img) + "<div class='invul'>";
      delen.forEach(function (d, i) { if (i % 2) { gaten.push(d.split("|")); h += "<input data-g='" + (gaten.length - 1) + "' autocomplete='off' spellcheck='false'>"; } else h += esc(d); });
      return {
        html: h + "</div>",
        init: function (el, klaar) { var ins = el.querySelectorAll("input"); ins[0].focus(); ins.forEach(function (x) { x.oninput = function () { klaar(Array.prototype.some.call(ins, function (y) { return y.value.trim(); })); }; }); },
        check: function (el) {
          var alles = true;
          el.querySelectorAll("input").forEach(function (x) {
            var g = gaten[+x.dataset.g], ok = g.some(function (a) { return norm(a) === norm(x.value); });
            x.disabled = true; x.classList.add(ok ? "ok" : "bad");
            if (!ok) { alles = false; x.insertAdjacentHTML("afterend", "<span class='fix'>" + esc(g[0]) + "</span>"); }
          });
          return { ok: alles, juist: v.zin.replace(/\[([^\]|]+)[^\]]*\]/g, "$1") };
        }
      };
    }
    if (v.type === "koppel") {
      var rechts = shuffle(v.paren.map(function (p) { return p[1]; }));
      var opts = "<option value=''>– kies –</option>" + rechts.map(function (r) { return "<option>" + esc(r) + "</option>"; }).join("");
      return {
        html: "<div class='vraag'>" + esc(v.vraag) + "</div>" + img(v.img) + "<div class='koppel'>" + v.paren.map(function (p, i) { return "<div>" + (/\.(png|jpe?g|svg)$/i.test(p[0]) ? img(p[0]) : "<b>" + esc(p[0]) + "</b>") + "</div><select data-i='" + i + "'>" + opts + "</select>"; }).join("") + "</div>",
        init: function (el, klaar) { var s = el.querySelectorAll("select"); s.forEach(function (x) { x.onchange = function () { klaar(Array.prototype.every.call(s, function (y) { return y.value; })); }; }); },
        check: function (el) {
          var alles = true;
          el.querySelectorAll("select").forEach(function (s) {
            var p = v.paren[+s.dataset.i], ok = s.value === p[1]; s.disabled = true; s.classList.add(ok ? "ok" : "bad");
            if (!ok) { alles = false; s.insertAdjacentHTML("afterend", "<span class='fix' style='grid-column:2'>✓ " + esc(p[1]) + "</span>"); }
          });
          return { ok: alles, juist: v.paren.map(function (p) { return p[0] + " → " + p[1]; }).join("; ") };
        }
      };
    }
    if (v.type === "volgorde") {
      var lijst = shuffle(v.items);
      while (v.items.length > 1 && lijst.join() === v.items.join()) lijst = shuffle(v.items);
      function teken(el) {
        el.querySelector("ol").innerHTML = lijst.map(function (t, i) { return "<li><span class='nr'>" + (i + 1) + ".</span><span class='txt'>" + esc(t) + "</span><button data-u='" + i + "' title='Omhoog'>▲</button><button data-d='" + i + "' title='Omlaag'>▼</button></li>"; }).join("");
        el.querySelectorAll("[data-u]").forEach(function (b) { b.onclick = function () { var i = +b.dataset.u; if (i > 0) { var t = lijst[i]; lijst[i] = lijst[i - 1]; lijst[i - 1] = t; teken(el); } }; });
        el.querySelectorAll("[data-d]").forEach(function (b) { b.onclick = function () { var i = +b.dataset.d; if (i < lijst.length - 1) { var t = lijst[i]; lijst[i] = lijst[i + 1]; lijst[i + 1] = t; teken(el); } }; });
      }
      return {
        html: "<div class='vraag'>" + esc(v.vraag) + "</div>" + img(v.img) + "<div class='muted' style='font-size:14px;margin-bottom:6px'>Gebruik ▲ en ▼ om de volgorde te veranderen.</div><div class='volg'><ol></ol></div>",
        init: function (el, klaar) { teken(el); klaar(true); },
        check: function (el) {
          var alles = true;
          el.querySelectorAll(".volg li").forEach(function (li, i) { var ok = lijst[i] === v.items[i]; if (!ok) alles = false; li.classList.add(ok ? "ok" : "bad"); li.querySelectorAll("button").forEach(function (b) { b.remove(); }); if (!ok) li.insertAdjacentHTML("beforeend", "<span class='fix'>moet zijn: " + esc(v.items[i]) + "</span>"); });
          return { ok: alles, juist: v.items.join(" → ") };
        }
      };
    }
    return { html: "<div class='vraag'>Onbekend vraagtype: " + esc(v.type) + "</div>", init: function (el, k) { k(true); }, check: function () { return { ok: true }; } };
  }

  function vraagTekst(v) { return v.vraag || v.zin.replace(/\[[^\]]+\]/g, "……"); }

  // mode "oefen": meteen feedback. mode "toets": pas op het einde.
  function quiz(c, vragen, titel, terug, opslagKey, toets) {
    var i = 0, goed = 0, fout = [];
    function toon() {
      if (i >= vragen.length) return einde();
      var v = vragen[i], q = maakVraag(v);
      app.innerHTML = "<a class='back' href='" + terug + "'>← Stoppen</a><h1>" + esc(titel) + "</h1><div class='muted'>Vraag " + (i + 1) + " van " + vragen.length + (toets ? "" : " · " + goed + " juist") + "</div>" +
        "<div class='progress'><div style='width:" + (100 * i / vragen.length) + "%'></div></div><div class='q' id='q'>" + q.html + "<div id='fb'></div><div class='actions'><span></span><button class='btn' id='ok' disabled>Controleer</button></div></div>";
      var el = document.getElementById("q"), knop = document.getElementById("ok"), gecheckt = false;
      q.init(el, function (k) { if (!gecheckt) knop.disabled = !k; });
      function verder() {
        if (!gecheckt) {
          gecheckt = true;
          var r = q.check(el);
          if (r.ok) goed++; else fout.push({ v: v, juist: r.juist });
          if (toets) { i++; return toon(); }
          var fb = document.getElementById("fb");
          fb.className = "feedback " + (r.ok ? "ok" : "bad");
          fb.innerHTML = (r.ok ? "<b>Juist!</b>" : "<b>Niet juist.</b>") + (v.uitleg ? " " + esc(v.uitleg) : "");
          knop.textContent = i + 1 < vragen.length ? "Volgende →" : "Resultaat"; knop.focus();
        } else { i++; toon(); }
      }
      knop.onclick = verder;
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" && !knop.disabled) { e.preventDefault(); verder(); } });
      if (toets) knop.textContent = i + 1 < vragen.length ? "Volgende →" : "Indienen";
    }
    function einde() {
      var pct = Math.round(100 * goed / vragen.length);
      if (opslagKey) saveBest(opslagKey, pct);
      var h = "<a class='back' href='" + terug + "'>← Terug</a><h1>" + esc(titel) + "</h1><div class='card'><div class='score' style='color:" + (pct >= 80 ? "var(--ok)" : pct >= 50 ? "var(--warn)" : "var(--bad)") + "'>" + pct + "%</div><p style='text-align:center'>" + goed + " van de " + vragen.length + " juist. " +
        (pct >= 80 ? "Super, goed gestudeerd!" : pct >= 50 ? "Goed bezig, maar herhaal nog even." : "Bekijk de leerstof en de flashcards nog eens.") + "</p><div class='row' style='justify-content:center'><button class='btn' id='opnieuw'>Opnieuw</button><a class='btn sec' href='" + terug + "'>Terug</a></div></div>";
      if (fout.length) {
        h += "<div class='review'><h2>Dit had je fout</h2>" + fout.map(function (f) { return "<div class='item'><div>" + esc(vraagTekst(f.v)) + "</div>" + (f.v.img ? "<img src='" + esc(f.v.img) + "' style='max-height:80px;margin:6px 0'>" : "") + "<div class='muted'>Juist antwoord: <b>" + esc(f.juist) + "</b></div>" + (f.v.uitleg ? "<div class='muted'>" + esc(f.v.uitleg) + "</div>" : "") + "</div>"; }).join("") + "</div>";
      }
      app.innerHTML = h;
      document.getElementById("opnieuw").onclick = function () { route(); };
    }
    toon();
  }

  // ---------- router ----------
  function route() {
    var p = location.hash.replace(/^#\/?/, "").split("/");
    window.scrollTo(0, 0);
    var c = p[1] && cursus(p[1]);
    if (p[0] === "c" && c) return cursusPagina(c);
    if (p[0] === "f" && c && hoofdstuk(c, p[2])) return flashcards(c, hoofdstuk(c, p[2]));
    if (p[0] === "o" && c && hoofdstuk(c, p[2])) { var h = hoofdstuk(c, p[2]); return quiz(c, shuffle(h.vragen), h.titel, "#/c/" + c.id, "oef:" + c.id + ":" + h.id, false); }
    if (p[0] === "s" && c && window.SCHEMAS) {
      var sc = window.SCHEMAS.filter(function (x) { return x.id === p[2]; })[0];
      if (sc) return window.SchemaOefening.open(app, sc, "#/c/" + c.id, function () { store("schema:" + sc.id, true); });
    }
    if (p[0] === "lk") return lkToegang(app, function () {
      if (p[1] === "schemas" && window.SchemaLeerkracht) return window.SchemaLeerkracht.open(app, p[2]);
      if (window.Leerkracht) return window.Leerkracht.open(app, p[1]);
    });
    if (p[0] === "yb" && c && window.SymboolOefening) return window.SymboolOefening.blad(app, "#/c/" + c.id, function () { store("symboolblad", true); });
    if (p[0] === "y" && c && window.SYMBOLEN) {
      var sy = window.SYMBOLEN.filter(function (x) { return x.id === p[2]; })[0];
      if (sy) return window.SymboolOefening.open(app, sy, "#/c/" + c.id, function () { store("symbool:" + sy.id, true); });
    }
    if (p[0] === "e" && c) {
      var ex = []; c.hoofdstukken.forEach(function (x) { ex = ex.concat(x.vragen.filter(function (v) { return v.examen; })); });
      return quiz(c, ex, "Examentraining: " + c.titel, "#/c/" + c.id, "examen:" + c.id, false);
    }
    if (p[0] === "t" && c) {
      var alle = []; c.hoofdstukken.forEach(function (x) { alle = alle.concat(x.vragen); });
      return quiz(c, shuffle(alle).slice(0, TOETS_AANTAL), "Proeftoets: " + c.titel, "#/c/" + c.id, "toets:" + c.id, true);
    }
    home();
  }
  window.addEventListener("hashchange", route);
  route();
})();
