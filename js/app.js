/* TruthJeeves page logic: home <-> results, sharing, dial-up theatrics. */
(function () {
  var P = window.TJ_PHRASES;
  var $ = function (id) { return document.getElementById(id); };
  var current = null; // the answer being shown

  function qFromUrl() { return (new URLSearchParams(location.search).get("q") || "").trim(); }
  function linkFor(q) { var u = new URL(location.href); u.search = "?q=" + encodeURIComponent(q); u.hash = ""; return u.toString(); }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  // Suggested questions: the hand-written ones get the best answers.
  function libraryQuestions() { return window.TJ_LIB ? TJ_LIB.entries().map(function (e) { return e.q; }) : P.peopleAlsoAsked; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // A link that asks a question (with the full dial-up experience) when clicked.
  function askLink(q, source) {
    var a = el("a", { href: "?q=" + encodeURIComponent(q) }, q);
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open in a new tab
      e.preventDefault();
      ask(q, source);
    });
    return a;
  }

  // ---------------------------------------------------------------- asking
  var busy = false;
  function ask(q, source) {
    q = String(q || "").replace(/\s+/g, " ").trim().slice(0, 200);
    if (!q || busy) return;
    busy = true;
    var a = TJ.answer(q);
    window.tjLog("ask", { q: q, source: source, type: a.type, topic: a.topic, keyword: a.keyword, match: a.match || "generated" });

    var dur = Math.max(window.tjSound.dialup(), 1400);
    var overlay = $("connecting"), fill = $("progress-fill"), msg = $("connecting-msg");
    var msgs = ["Dialing 1-800-TREMENDOUS…", "Handshaking (very strong handshake)…", "Negotiating the best deal…", "Consulting a very stable genius…", "Connected! Beautiful connection."];
    overlay.hidden = false;
    fill.style.transition = "none"; fill.style.width = "0";
    void fill.offsetWidth;
    fill.style.transition = "width " + dur + "ms steps(14)";
    fill.style.width = "100%";
    var i = 0; msg.textContent = msgs[0];
    var timer = setInterval(function () { i = Math.min(i + 1, msgs.length - 1); msg.textContent = msgs[i]; }, dur / msgs.length);

    setTimeout(function () {
      clearInterval(timer);
      overlay.hidden = true;
      busy = false;
      history.pushState({ q: q }, "", "?q=" + encodeURIComponent(q));
      showResults(q);
      window.scrollTo(0, 0);
    }, dur);
  }

  // ---------------------------------------------------------------- home
  function showHome() {
    $("results").hidden = true;
    $("home").hidden = false;
    document.title = "TruthJeeves — Have a Question? The Answers Are Tremendous.";
    $("q-home").value = "";

    var ex = $("examples");
    ex.innerHTML = "";
    shuffle(libraryQuestions()).slice(0, 4).forEach(function (q) {
      var li = el("li"); li.appendChild(askLink(q, "example")); ex.appendChild(li);
    });
    startKeyhole();
  }

  var keyholeTimer = null;
  function startKeyhole() {
    var list = $("keyhole-list");
    var pool = shuffle(P.keyhole.concat(libraryQuestions().map(function (s) { return s.toLowerCase().replace(/\?$/, ""); })));
    var idx = 0;
    var add = function (animate) {
      var q = pool[idx++ % pool.length];
      var li = el("li", animate ? { "class": "new" } : null);
      li.appendChild(askLink(q, "keyhole"));
      list.insertBefore(li, list.firstChild);
      while (list.children.length > 5) list.removeChild(list.lastChild);
    };
    list.innerHTML = "";
    for (var i = 0; i < 5; i++) add();
    clearInterval(keyholeTimer);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) keyholeTimer = setInterval(function () { add(true); }, 3500);
  }

  // ---------------------------------------------------------------- results
  function showResults(q) {
    clearInterval(keyholeTimer);
    var a = current = TJ.answer(q);
    var rng = a.rng;
    $("home").hidden = true;
    $("results").hidden = false;
    document.title = a.question + " — TruthJeeves";

    $("q-results").value = "";
    $("q-results").placeholder = "Ask another question…";
    $("asked").textContent = a.question;
    $("rating").textContent = a.rating;
    $("real-info").hidden = a.topic !== "elections";

    var dym = $("dym");
    dym.parentNode.hidden = !a.didYouMean; // empty on serious answers
    $("btn-card").parentNode.hidden = !a.didYouMean; // no share buttons on those either
    dym.textContent = a.didYouMean;
    dym.href = "?q=" + encodeURIComponent(a.didYouMean);
    dym.onclick = function (e) { e.preventDefault(); ask(a.didYouMean, "didyoumean"); };

    var box = $("answer-text");
    box.innerHTML = "";
    a.paragraphs.forEach(function (p) { box.appendChild(el("p", null, p)); });

    var url = linkFor(a.question);
    var shareText = "I asked TruthJeeves “" + a.question + "” and the answer was tremendous.";
    $("btn-x").href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) + "&url=" + encodeURIComponent(url);
    $("btn-fb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);

    // "Jeeves knows these answers" templates
    var knows = $("knows-list");
    knows.innerHTML = "";
    rng.sample(P.knowTemplates, 4).forEach(function (t) {
      var row = el("form", { "class": "know-row" });
      row.appendChild(el("span", null, t.before));
      var sel = el("select", { "aria-label": t.before + " …" });
      t.options.forEach(function (o) { sel.appendChild(el("option", { value: o }, o)); });
      sel.selectedIndex = Math.floor(rng() * t.options.length);
      row.appendChild(sel);
      if (t.after !== "?") row.appendChild(el("span", null, t.after));
      else row.lastChild.after(document.createTextNode("?"));
      row.appendChild(el("button", { type: "submit", "class": "btn-ask" }, "Ask!"));
      row.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = t.before + " " + sel.value + (t.after === "?" ? "?" : " " + t.after);
        ask(q, "template");
      });
      knows.appendChild(row);
    });

    var also = $("also-list");
    also.innerHTML = "";
    rng.sample(libraryQuestions().filter(function (x) { return TJ.normalize(x) !== TJ.normalize(a.question); }), 5).forEach(function (q) {
      var li = el("li"); li.appendChild(askLink(q, "alsoasked")); also.appendChild(li);
    });

    var sp = $("sponsor-list");
    sp.innerHTML = "";
    rng.sample(P.sponsors, 4).forEach(function (s) {
      var d = el("div", { "class": "sponsor" });
      var link = el("a", { href: "#", title: "This sponsor is fake" }, s.title);
      link.addEventListener("click", function (e) { e.preventDefault(); alert("This sponsor is fake. Like the news. But the gold toilet is real, in our hearts."); });
      d.appendChild(link);
      d.appendChild(el("span", { "class": "url" }, s.url));
      d.appendChild(document.createTextNode(s.text));
      sp.appendChild(d);
    });
  }

  // ---------------------------------------------------------------- sharing
  $("btn-copy").addEventListener("click", function () {
    var btn = this, url = linkFor(current.question);
    var done = function () { btn.textContent = "Copied! Beautiful."; setTimeout(function () { btn.innerHTML = "&#128279; Copy Link"; }, 1800); };
    window.tjLog("copy_link", { q: current.question });
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt("Copy this link:", url); });
    else prompt("Copy this link:", url);
  });
  $("btn-x").addEventListener("click", function () { window.tjLog("share_x", { q: current.question }); });
  $("btn-fb").addEventListener("click", function () { window.tjLog("share_fb", { q: current.question }); });

  var lastFocus = null;
  function closeCard() { $("card-modal").hidden = true; if (lastFocus) lastFocus.focus(); }
  $("btn-card").addEventListener("click", function () {
    lastFocus = this;
    window.tjLog("card", { q: current.question });
    $("card-modal").hidden = false;
    $("card-close").focus();
    window.tjCard.ready.then(function () { window.tjCard.draw($("card-canvas"), current); });
    var canShareFiles = navigator.canShare && navigator.canShare({ files: [new File([""], "x.png", { type: "image/png" })] });
    $("card-share").hidden = !canShareFiles;
  });
  $("card-close").addEventListener("click", closeCard);
  $("card-modal").addEventListener("click", function (e) { if (e.target === this) closeCard(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("card-modal").hidden) closeCard(); });

  function fileName() { return "truthjeeves-" + TJ.normalize(current.question).replace(/ /g, "-").slice(0, 40) + ".png"; }
  $("card-download").addEventListener("click", function () {
    window.tjLog("card_download", { q: current.question });
    window.tjCard.toBlob($("card-canvas")).then(function (blob) {
      var a = el("a", { href: URL.createObjectURL(blob), download: fileName() });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    });
  });
  $("card-share").addEventListener("click", function () {
    window.tjLog("card_share", { q: current.question });
    window.tjCard.toBlob($("card-canvas")).then(function (blob) {
      var file = new File([blob], fileName(), { type: "image/png" });
      navigator.share({ files: [file], title: "TruthJeeves", text: "Ask your own at " + linkFor(current.question) }).catch(function () {});
    });
  });

  // ---------------------------------------------------------------- wiring
  ["ask-home", "ask-results"].forEach(function (id) {
    $(id).addEventListener("submit", function (e) {
      e.preventDefault();
      ask(this.q.value, id === "ask-home" ? "home" : "results");
    });
  });

  function route() {
    var q = qFromUrl();
    if (q) showResults(q); else showHome();
  }
  window.addEventListener("popstate", route);
  route();
  if (qFromUrl()) window.tjLog("view_link", { q: qFromUrl() }); // someone opened a shared answer
})();
