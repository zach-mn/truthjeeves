/*
 * Hand-written answer library + question matcher.
 *
 * Answers live in js/answers/*.js. Each file calls TJ_ADD([...entries]).
 * An entry looks like:
 *   { id: "text-ex",                       // unique, used in logs
 *     q: "Should I text my ex?",           // the main question (shown in lists)
 *     alt: ["should i call my ex"],         // optional other phrasings
 *     tags: "message ex-girlfriend former", // optional extra words that should match
 *     min: 0.85,                            // optional: only match when very close (0 to 1)
 *     a: `Paragraph one.\n\nParagraph two.` }
 *
 * Matching: words in the asker's question are compared with each entry's
 * question + alt phrasings + tags. Rare words count more than common ones.
 * If no entry is a good enough match, the random engine answers instead.
 */
(function (root) {
  var entries = [];
  root.TJ_ADD = function (list) { entries = entries.concat(list); index = null; };

  // Words that carry no meaning for matching.
  var STOP = {};
  ("a an the and or but if then so of to in on at for from with about into over under by as is are am was were be been being " +
   "do does did doing have has had having he him his she her it its they them their we us our this that these those there here " +
   "what which who whom whose when where why how can could should would will shall may might must not no yes very really just also " +
   "too than more most some any all much many get got gets getting thing things stuff way ways kind sort lot lots actually even ever " +
   "please hey jeeves truthjeeves ok okay well like one ones go going gonna wanna think know tell say said mr sir donald trump president " +
   "now right today currently need needs want wants anyway exactly honestly seriously tip tips advice " +
   "opinion opinions view views feel feelings take himself herself themselves good").split(" ")
    .forEach(function (w) { STOP[w] = 1; });
  // Pronouns become two light-weight markers so "do YOU have a dog" and
  // "should I get a dog" can tell each other apart.
  var YOU = { you: 1, your: 1, yours: 1, yourself: 1, "you're": 1, "you've": 1 };
  var ME = { i: 1, me: 1, my: 1, mine: 1, myself: 1, "i'm": 1, "i've": 1, im: 1 };
  var SYN = {
    gf: "girlfriend", bf: "boyfriend", bday: "birthday", tv: "television", pls: "please", u: "you", ur: "your",
    wealthy: "rich", millionaire: "rich", billionaire: "rich", money: "rich", cash: "rich",
    girlfriend: "partner", boyfriend: "partner", wife: "spouse", husband: "spouse", spouse: "spouse", date: "partner", dating: "partner",
    puppy: "dog", doggy: "dog", kitty: "cat", kitten: "cat",
    usa: "america", us: "america", america: "america", american: "america", united: "america",
    potus: "president", biden: "biden", joe: "biden", kamala: "kamala", harris: "kamala",
    elon: "musk", musk: "musk", jail: "prison", prison: "prison",
    coke: "coke", soda: "coke", pop: "coke",
  };

  function stem(w) {
    if (w.length > 5 && /ies$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 4 && /ied$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 4 && /ed$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function tokenize(s) {
    var out = [];
    norm(s).split(" ").forEach(function (w) {
      if (!w) return;
      if (YOU[w]) { out.push("@you"); return; }
      if (ME[w]) { out.push("@me"); return; }
      w = w.replace(/'s$/, "").replace(/'/g, "");
      if (!w || STOP[w]) return;
      if (/^\d{1,3}$/.test(w)) return; // small numbers ("20 pounds") don't help; years like 2028 do
      w = SYN[w] || w;
      out.push(stem(w));
    });
    return out;
  }
  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }

  var index = null;
  function build() {
    var df = {};
    var docs = entries.map(function (e) {
      var phrases = [e.q].concat(e.alt || []);
      var qTokens = uniq(tokenize(e.q));
      var phraseTokens = phrases.map(function (p) { return uniq(tokenize(p)); });
      var all = uniq(tokenize(phrases.join(" ") + " " + (e.tags || "")));
      all.forEach(function (t) { df[t] = (df[t] || 0) + 1; });
      return { e: e, qTokens: qTokens, phraseTokens: phraseTokens, all: all, exact: phrases.map(norm) };
    });
    var N = docs.length;
    var idf = function (t) {
      if (t === "@you" || t === "@me") return 0.6;
      return Math.log(1 + N / (df[t] || 0.5));
    };
    index = { docs: docs, idf: idf };
  }

  function sum(tokens, idf) { return tokens.reduce(function (s, t) { return s + idf(t); }, 0); }

  // Returns { entry, score } for the best match, or null.
  var W = { user: 0.75, threshold: 0.55 }; // tuned on ~100 test questions
  function match(question, threshold) {
    if (!entries.length) return null;
    if (!index) build();
    var n = norm(question).replace(/\?+$/, "");
    var U = uniq(tokenize(question));
    var best = null;
    index.docs.forEach(function (d) {
      var score;
      if (d.exact.indexOf(n) !== -1) score = 1.01; // exact phrasing beats any partial match
      else if (!U.length) score = 0;
      else {
        var set = {}; d.all.forEach(function (t) { set[t] = 1; });
        var matched = U.filter(function (t) { return set[t]; });
        var content = matched.filter(function (t) { return t[0] !== "@"; });
        if (!content.length) score = 0;
        else {
          var covUser = sum(matched, index.idf) / sum(U, index.idf);
          // How much of the entry's best-matching phrasing did the asker cover?
          var qset = {}; matched.forEach(function (t) { qset[t] = 1; });
          var covQ = 0;
          d.phraseTokens.forEach(function (pt) {
            var total = sum(pt, index.idf);
            if (!total) return;
            var c = sum(pt.filter(function (t) { return qset[t]; }), index.idf) / total;
            if (c > covQ) covQ = c;
          });
          // One shared word is only enough if it's most of that phrasing ("what is covfefe").
          var minCov = content.length === 1 ? 0.6 : 0.4;
          score = covQ < minCov ? 0 : covUser * W.user + covQ * (1 - W.user);
          if (d.e.min && score < d.e.min) score = 0;
        }
      }
      if (!best || score > best.score) best = { entry: d.e, score: score };
    });
    return best && best.score >= (threshold || W.threshold) ? best : null;
  }

  var api = {
    match: match,
    entries: function () { return entries; },
    _tokenize: tokenize,
    _weights: W,
  };
  root.TJ_LIB = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
