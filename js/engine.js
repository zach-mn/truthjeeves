/*
 * TruthJeeves answer engine. Pure functions, no DOM.
 *
 * Answers are deterministic: the same question always produces the same
 * answer (the random generator is seeded from the question), so shared
 * links and the Hall of Fame show exactly what the asker saw.
 */
(function (root) {
  var P = root.TJ_PHRASES || (typeof require !== "undefined" ? require("./phrases.js") : null);

  // ---- Seeded randomness ----------------------------------------------------
  function hash(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    return h1 >>> 0;
  }
  function makeRng(seed) {
    var a = seed >>> 0;
    var rng = function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    rng.pick = function (arr) { return arr[Math.floor(rng() * arr.length)]; };
    rng.sample = function (arr, n) {
      var copy = arr.slice(), out = [];
      while (copy.length && out.length < n) out.push(copy.splice(Math.floor(rng() * copy.length), 1)[0]);
      return out;
    };
    return rng;
  }

  // ---- Text helpers ---------------------------------------------------------
  var STOP = toSet("a an the and or but if then so of to in on at for from with about into over under by as is are am was were be been being do does did doing have has had having i me my mine myself you your yours yourself he him his she her hers it its they them their we us our this that these those there here what which who whom whose when where why how can could should would will shall may might must not no yes very really just also too than more most some any all much many get got gets getting thing things stuff way ways kind sort lot lots really actually even ever please hey jeeves truthjeeves ok okay well like i'm it's don't doesn't isn't aren't can't won't im dont doesnt isnt arent cant wont one ones someone something anything everything anyone everyone go going".split(" "));
  var VERBS = toSet("make makes making made find found buy buying bought tell know think want need eat cook fix stop start quit win lose become use learn say says said take give put let help keep look see feel try call ask work live play run read write go come leave turn show move pay believe happen mean means meant cause causes exist text texting cost costs work works happen happens get best greatest better worst good bad big biggest great new old real true right wrong long short first last next blue red green yellow black white orange tall small little smart dumb happy sad nice best".split(" "));
  var PREPS = toSet("of in on at for from with about into over under by to than like during without between".split(" "));
  var LEADING = toSet("hey jeeves truthjeeves please so ok okay um well sir mr president donald trump".split(" "));
  var TYPE_AUX = toSet("is are am was were do does did can could should would will shall may might must have has had isn't aren't wasn't weren't don't doesn't didn't can't couldn't shouldn't wouldn't won't".split(" "));

  function toSet(words) { var s = {}; words.forEach(function (w) { if (w) s[w] = true; }); return s; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function titleCase(s) { return s.split(" ").map(cap).join(" "); }

  function normalize(q) {
    return String(q || "").toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function tokens(q) {
    var t = normalize(q).split(" ").filter(Boolean);
    while (t.length > 1 && LEADING[t[0]]) t.shift();
    return t;
  }

  function detectType(t) {
    var w0 = t[0], w1 = t[1];
    if (w0 === "how" && (w1 === "much" || w1 === "many")) return "howmuch";
    if (w0 === "when") return "when";
    if (w0 === "who" || w0 === "whose" || w0 === "whom") return "who";
    if (w0 === "why") return "why";
    if (w0 === "where") return "where";
    if (w0 === "how") return "how";
    if (TYPE_AUX[w0]) return "yesno";
    return "what";
  }

  // Returns { name, key } where key is the longest topic keyword found in the
  // question (e.g. "nobel peace prize"), or null when nothing matched.
  function detectTopic(q, rng, K) {
    var padded = " " + normalize(q) + " ";
    var best = [], bestScore = 0, longest = {};
    Object.keys(P.topics).forEach(function (name) {
      var score = 0;
      P.topics[name].keys.forEach(function (k) {
        if (padded.indexOf(" " + k + " ") === -1) return;
        score += (k === K ? 3 : 1); // the subject itself counts most
        if (!longest[name] || k.length > longest[name].length) longest[name] = k;
      });
      if (score > bestScore) { bestScore = score; best = [name]; }
      else if (score && score === bestScore) best.push(name);
    });
    if (!best.length) return null;
    var name = rng.pick(best);
    return { name: name, key: longest[name] };
  }

  // Find a keyword in the original question so we keep the asker's casing:
  // "january 6" -> "January 6", "putin" -> "Putin".
  function originalCasing(question, key) {
    var pattern = key.split(" ").map(function (w) { return w.replace(/[^a-z0-9]/g, ""); }).join("[^a-z0-9]+");
    var m = String(question).match(new RegExp("(^|[^a-z0-9])(" + pattern + ")(?![a-z0-9])", "i"));
    var found = m ? m[2] : key;
    return ACRONYMS[found.toLowerCase()] ? found.toUpperCase() : found;
  }

  // Pull out what the question is "about": the last 1-2 content words before
  // the first preposition. "who is the greatest basketball player of all time"
  // -> "basketball player". Not real grammar, but close enough for comedy.
  function extractKeyword(t) {
    var clean = t.map(function (w) { return w.replace(/'s$/, "").replace(/'/g, ""); });
    var isContent = function (w) { return w.length > 1 && !STOP[w] && !VERBS[w] && !/^\d+$/.test(w); };
    var segment = [];
    for (var i = 0; i < clean.length; i++) {
      if (PREPS[clean[i]] && segment.some(isContent)) break;
      segment.push(clean[i]);
    }
    var words = segment.filter(isContent);
    if (!words.length) words = clean.filter(isContent);
    if (!words.length) words = clean.filter(function (w) { return w.length > 2 && !STOP[w]; });
    if (!words.length) return "everything";
    var k = words[words.length - 1];
    return ACRONYMS[k] ? k.toUpperCase() : k;
  }
  var ACRONYMS = toSet("ai tv ev nfl nba mlb nhl ufc nasa ufo ceo usa irs fbi cia dc ny la".split(" "));

  // "Should I text my ex" -> "Should you text your ex?"
  function flipQuestion(raw) {
    var q = String(raw || "").replace(/\s+/g, " ").trim().replace(/[?.!\s]+$/, "");
    q = q.replace(/\bI am\b/gi, "you are").replace(/\bI'm\b/gi, "you're").replace(/\bam I\b/gi, "are you")
      .replace(/\bI've\b/gi, "you've").replace(/\bI'll\b/gi, "you'll").replace(/\bI'd\b/gi, "you'd")
      .replace(/\bmyself\b/gi, "yourself").replace(/\bmine\b/gi, "yours").replace(/\bmy\b/gi, "your")
      .replace(/\bme\b/gi, "you").replace(/\bI\b/g, "you").replace(/\bi\b/g, "you");
    if (q.length > 90) q = q.slice(0, 87).replace(/\s+\S*$/, "") + "…";
    return cap(q) + "?";
  }

  function fill(tpl, v) {
    return tpl.replace(/\{Kc\}/g, cap(v.K)).replace(/\{K\}/g, v.K).replace(/\{N\}/g, v.N).replace(/\{Q\}/g, v.Q);
  }

  var SHOUTABLE = ["tremendous", "beautiful", "perfect", "disaster", "rigged", "huge", "never", "best", "nobody"];
  function maybeShout(text, rng) {
    if (rng() > 0.45) return text;
    var word = rng.pick(SHOUTABLE);
    var re = new RegExp("\\b" + word + "\\b", "i");
    return re.test(text) ? text.replace(re, word.toUpperCase()) : text;
  }

  // ---- Main -----------------------------------------------------------------
  function answer(question) {
    var norm = normalize(question);
    var rng = makeRng(hash(norm || "empty"));
    var t = tokens(question);
    var type = detectType(t);
    var K = extractKeyword(t);
    var match = detectTopic(question, rng, K);
    var topic = match && match.name;
    if (match) K = originalCasing(question, match.key);
    var v = { K: K, Q: flipQuestion(question), N: rng.pick(P.nicknamePrefixes) + " " + titleCase(K) };
    var F = function (tpl) { return fill(tpl, v); };

    var p1 = [rng.pick(P.openers), rng.pick(P.echoes)];
    if (P.byType[type]) p1.push(rng.pick(P.byType[type]));

    var p2 = [rng.pick(P.claims)];
    if (topic) {
      var tl = P.topics[topic].lines;
      rng.sample(tl, tl.length >= 5 && rng() < 0.4 ? 2 : 1).forEach(function (l) { p2.push(l); });
    }
    if (rng() < 0.5) p2.push(rng.pick(P.sirStories));

    var p3 = [];
    if (!topic || rng() < 0.45) p3.push(rng.pick(P.tangents));
    p3.push(rng.pick(P.attacks));
    if (rng() < 0.6) p3.push(rng.pick(P.pivots));
    p3.push(rng.pick(P.closers));

    var paragraphs = [p1, p2, p3].map(function (p) { return maybeShout(p.map(F).join(" "), rng); });

    // A hand-written answer beats the generated one when the question matches.
    var LIB = root.TJ_LIB;
    var hit = LIB && LIB.match(question);
    if (hit) paragraphs = hit.entry.a.split(/\n\s*\n/);

    return {
      question: String(question || "").trim(),
      paragraphs: paragraphs,
      text: paragraphs.join("\n\n"),
      type: type,
      topic: topic || "general",
      keyword: K,
      nickname: v.N,
      didYouMean: F(rng.pick(P.didYouMean)).replace(/\?(?=.)/, ""),
      rating: rng.pick(P.ratings),
      source: hit ? "library" : "generated",
      match: hit ? hit.entry.id : "",
      matchScore: hit ? Math.round(hit.score * 100) / 100 : 0,
      rng: rng, // for picking sidebar extras consistently
    };
  }

  var api = { answer: answer, makeRng: makeRng, hash: hash, normalize: normalize, _extractKeyword: function (q) { return extractKeyword(tokens(q)); } };
  root.TJ = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
