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

  // The question as typed, tidied up for the "Did you mean" line.
  function tidyQuestion(raw) {
    var q = String(raw || "").replace(/\s+/g, " ").trim().replace(/[?.!\s]+$/, "");
    if (q.length > 90) q = q.slice(0, 87).replace(/\s+\S*$/, "") + "…";
    return cap(q) + "?";
  }

  function fill(tpl, v) {
    return tpl.replace(/\{Kc\}/g, cap(v.K)).replace(/\{K\}/g, v.K).replace(/\{N\}/g, v.N).replace(/\{Q\}/g, v.Q);
  }

  // ---- Mini-scripts (scripts.js) ----------------------------------------------
  // Blanks look like {S}, {S^}, {are|is} or {them~it}; see the top of scripts.js.
  var BLANK = /\{([^{}]+)\}/g;
  function canFill(tpl, info) {
    return (tpl.match(BLANK) || []).every(function (b) {
      var name = b.slice(1, -1).replace("^", "");
      return !!info[/[|~]/.test(name) ? "S" : name];
    });
  }
  function fillScript(tpl, info, rng) {
    return tpl
      .replace(/\[\[([\s\S]+?)\]\]/g, function (_, opts) { return rng.pick(opts.split("||")); })
      .replace(BLANK, function (_, name) {
        if (name.indexOf("|") !== -1) return name.split("|")[info.plural ? 0 : 1];
        if (name.indexOf("~") !== -1) return name.split("~")[info.plural || info.cat === "person" ? 0 : 1];
        return /\^$/.test(name) ? cap(info[name.slice(0, -1)]) : info[name];
      });
  }

  // Questions a "Yes! Do it!" joke must never answer.
  var CRISIS = /\b(suicid\w*|kill(ing)? (myself|my self)|end(ing)? (my life|it all)|(hurt|harm|cut|cutting|hurting|harming)(ing)? myself|self[- ]?harm|want(ed)? to die|(don't|dont|do not) want to (live|be alive)|better off dead|overdos\w*)\b/;
  var DARK = /\b(rap(e|ed|es|ing|ist|ists)|molest\w*|pa?edo\w*|incest|porn\w*|sex|nudes?|naked|genocide|holocaust|hitler|nazis?|kkk|slavery|slaves|terroris\w*|bomb(s|ing)?|murder\w*|poison\w*|strangl\w*|stab\w*|cocaine|heroin|meth|fentanyl|(my|your|take|taking|mix|mixing) (\w+ )?(medicine|medication|meds|pills?|insulin|antidepressants)|chemo|bleach|(drunk|drink and|drinking and) driv\w*|(shoot|kill|hurt|beat|hit|attack) (my|your|a|the|him|her|them|someone|somebody|people|kids?|everyone)\b(?!.* (at|in) ))\b/;
  var MINOR = /\b(daughter|son|kids?|child|children|teen\w*|girls?|boys?|baby|student|niece|nephew)\b/, HOT = /\b(hot|sexy|sexual|attractive|dating|date|kiss)\b/;
  var RISKY = /\b(medicine|medication|meds|pills?|drugs?|drunk|vaccin\w*|doctor|hospital|surgery|gun|jump off|run away)\b/;
  var CRISIS_ANSWER = [
    "I'm dropping the act for this one, because it matters more than the jokes.",
    "If you're thinking about hurting yourself, please talk to someone right now. In the US you can call or text 988, any time, free. Outside the US, findahelpline.com lists numbers by country. If you're in immediate danger, call your local emergency number.",
    "If you typed this as a joke, no harm done. If you didn't, you deserve a real person, not a cartoon butler. Please reach out to one.",
  ];

  function pickScript(info, norm, rng) {
    var type = info.type;
    if (info.cat === "group") type = "group";
    // "how do I get rid of mice" is a pest question, not a dark one.
    if ((DARK.test(norm) && info.cat !== "animal" && info.type !== "pest") || (MINOR.test(norm) && HOT.test(norm))) type = "dodge";
    var risky = RISKY.test(norm);
    var fits = function (t) {
      return root.TJ_SCRIPTS.filter(function (s) {
        return s.t.split(" ").indexOf(t) !== -1 && (!s.c || s.c === info.cat) && !(s.yes && risky) && canFill(s.a, info);
      });
    };
    var pool = fits(type);
    if (!pool.length) pool = fits("other");
    // Scripts written for this category (food, place...) beat the general ones.
    // About people, only those are used: no "Yes, she definitely is" about real names.
    var own = pool.filter(function (s) { return s.c; });
    if (own.length && (info.cat === "person" || rng() < 0.65)) pool = own;
    return rng.pick(pool);
  }

  // A line from the topic bank, but only if it's really about the subject.
  function topicLine(topic, K, rng) {
    if (!topic || !K) return null;
    var word = K.toLowerCase().split(" ").pop().replace(/s$/, "");
    if (word.length < 3) return null;
    var re = new RegExp("\\b" + word.replace(/[^a-z0-9]/g, "") + "s?\\b", "i");
    var lines = P.topics[topic].lines.filter(function (l) { return re.test(l); });
    return lines.length ? rng.pick(lines) : null;
  }

  // ---- Main -----------------------------------------------------------------
  function answer(question) {
    var norm = normalize(question);
    var rng = makeRng(hash(norm || "empty"));
    var info = root.TJ_PARSE.parse(question);
    var K = info.K || extractKeyword(tokens(question));
    var match = detectTopic(question, rng, K.toLowerCase());
    var topic = match && match.name;
    var v = { K: K, Q: tidyQuestion(question), N: rng.pick(P.nicknamePrefixes) + " " + titleCase(K) };
    var paragraphs, source, hit = null, serious = false; // serious: no jokey extras around the answer

    if (CRISIS.test(norm)) {
      paragraphs = CRISIS_ANSWER;
      source = "crisis";
      serious = true;
    } else if ((hit = root.TJ_LIB && root.TJ_LIB.match(question))) {
      // A hand-written answer beats a script when the question matches.
      paragraphs = hit.entry.a.split(/\n\s*\n/);
      source = "library";
    } else {
      var script = pickScript(info, norm, rng);
      paragraphs = fillScript(script.a, info, rng).split(/\n\s*\n/);
      var plain = script.t !== "group" && script.t !== "dodge";
      serious = script.t === "dodge";
      var extra = plain && rng() < 0.6 && topicLine(topic, info.K, rng);
      if (extra) paragraphs.splice(paragraphs.length - 1, 0, extra);
      source = "generated";
    }

    return {
      question: String(question || "").trim(),
      paragraphs: paragraphs,
      text: paragraphs.join("\n\n"),
      type: info.type,
      topic: topic || "general",
      keyword: K,
      nickname: v.N,
      didYouMean: serious ? "" : fill(rng.pick(P.didYouMean), v).replace(/\?(?=.)/, ""),
      rating: serious ? "" : rng.pick(P.ratings),
      source: source,
      match: hit ? hit.entry.id : "",
      matchScore: hit ? Math.round(hit.score * 100) / 100 : 0,
      rng: rng, // for picking sidebar extras consistently
    };
  }

  var api = { answer: answer, makeRng: makeRng, hash: hash, normalize: normalize, _extractKeyword: function (q) { return extractKeyword(tokens(q)); } };
  root.TJ = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
