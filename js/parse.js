/*
 * Works out what a question is asking, so the scripts in scripts.js can use it.
 *
 *   "how do i get rid of ants"
 *     -> type "how", V "get rid of ants", S "ants" (plural, category "animal")
 *   "is my boss a jerk"
 *     -> type "yesno", S "your boss", CLAIM "your boss is a jerk"
 *
 * It's word lists and rules, not real grammar. When it isn't sure it leaves a
 * slot empty, and the engine then only picks scripts that don't need that slot.
 */
(function (root) {
  function set(s) { var o = {}; s.split(" ").forEach(function (w) { if (w) o[w] = 1; }); return o; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function low(w) { return w.toLowerCase(); }

  // ---- Word lists: add words here when a question gets misread ---------------
  // Categories decide which jokes fit. Anything not listed is a plain "thing".
  var CATS = {
    animal: "ant ants bee bees wasp wasps spider spiders mouse mice rat rats squirrel squirrels raccoon raccoons roach roaches cockroach cockroaches mosquito mosquitoes fly flies bug bugs termite termites moth moths bird birds pigeon pigeons goose geese duck ducks chicken chickens eagle eagles owl owls penguin penguins dog dogs puppy puppies cat cats kitten kittens hamster hamsters rabbit rabbits bunny horse horses cow cows pig pigs goat goats sheep deer moose bear bears wolf wolves lion lions tiger tigers elephant elephants giraffe giraffes monkey monkeys gorilla gorillas shark sharks whale whales dolphin dolphins fish octopus snake snakes lizard lizards frog frogs turtle turtles alligator alligators crocodile crocodiles dinosaur dinosaurs fox foxes coyote coyotes snail snails worm worms animal animals pet pets",
    food: "pizza burger burgers hamburger hamburgers cheeseburger steak taco tacos burrito burritos pasta spaghetti lasagna bread toast bacon egg eggs cheese sandwich sandwiches sushi salad soup chili fries rice potato potatoes tomato tomatoes onion onions broccoli kale vegetable vegetables fruit apple apples banana bananas pineapple avocado avocados turkey ham sausage hotdog hotdogs cake pie cookie cookies brownies pancakes waffles cereal chocolate candy popcorn ketchup mustard mayo ranch butter coffee tea milk beer wine food breakfast lunch dinner dessert hotdish casserole donut donuts bagel bagels wings ribs meatloaf",
    place: "america usa minnesota wisconsin iowa florida texas california alaska hawaii ohio michigan illinois arizona nevada colorado utah oregon washington montana idaho wyoming nebraska kansas missouri arkansas louisiana mississippi alabama georgia tennessee kentucky virginia maryland delaware pennsylvania massachusetts connecticut vermont maine oklahoma indiana canada mexico greenland france england britain ireland scotland germany italy spain portugal greece switzerland sweden norway denmark finland iceland poland russia ukraine china japan korea india australia brazil argentina peru chile venezuela colombia cuba qatar syria gaza taiwan egypt israel iran iraq turkey africa europe asia antarctica paris london rome tokyo berlin madrid amsterdam moscow beijing sydney toronto minneapolis chicago boston detroit miami orlando dallas houston seattle denver phoenix philadelphia atlanta nashville vegas brooklyn manhattan milwaukee cleveland",
    team: "vikings packers bears lions cowboys patriots chiefs eagles giants jets steelers ravens bengals browns bills dolphins broncos raiders chargers rams seahawks 49ers niners cardinals falcons saints buccaneers panthers texans colts jaguars titans commanders twins yankees mets dodgers cubs astros braves phillies timberwolves wolves lakers celtics warriors knicks bulls heat wild gophers badgers hawkeyes buckeyes",
    person: "boss mom mother dad father wife husband girlfriend boyfriend ex sister brother son daughter uncle aunt cousin grandma grandpa grandmother grandfather neighbor roommate teacher friend coworker manager landlord doctor dentist lawyer therapist kid baby crush fiance fiancee stepmom stepdad nephew niece",
    // People as groups. These only ever get friendly scripts (see scripts.js).
    group: "women men girls boys americans immigrants migrants refugees mexicans canadians chinese russians indians africans asians europeans latinos hispanics blacks whites jews muslims christians catholics mormons hindus buddhists atheists arabs palestinians israelis ukrainians gays lesbians gay lesbian trans transgender lgbt lgbtq jewish muslim christian catholic black white asian hispanic latino somali somalis haitian haitians natives disabled autistic veterans elderly homeless foreigners",
    sky: "moon sun mars earth space star stars planet planets saturn jupiter pluto venus galaxy universe sky cloud clouds rainbow rainbows lightning thunder snow rain wind ocean oceans sea lake lakes mountain mountains volcano volcanoes",
  };
  var CAT_OF = {};
  Object.keys(CATS).forEach(function (c) { CATS[c].split(" ").forEach(function (w) { if (!CAT_OF[w]) CAT_OF[w] = c; }); });

  // People asked about by name. Unlisted Capitalized Names are guessed as people for "who is".
  var FAMOUS = set("obama biden kamala hillary clinton bush reagan nixon lincoln putin zelensky musk elon bezos zuckerberg oprah beyonce taylor swift kanye drake rihanna adele madonna elvis einstein shakespeare mozart beethoven jesus santa messi ronaldo lebron mahomes brady kelce rodgers vance newsom walz pelosi rogan mrbeast");
  // Always capitalized, even when typed in lowercase.
  var PROPER = set("everest mount york jersey carolina dakota hampshire zealand netflix google facebook instagram tiktok youtube twitter amazon walmart costco target ikea disney disneyland tesla pepsi ford toyota apple iphone android xbox playstation nintendo fortnite minecraft monopoly christmas halloween thanksgiving easter monday tuesday wednesday thursday friday saturday sunday english spanish french german italian january february april june july august september october november december american titanic hamlet eiffel statue nfl nba nhl mlb ufc fifa bible super bowl stanley");
  var NOT_PROPER = set("apple turkey target may march mount statue super heat wild bills browns giants lions bears saints twins wolves eagles jets bulls cardinals panthers ravens rams titans warriors chiefs dolphins"); // only in context
  var ACRONYM = set("ai tv ev nfl nba mlb nhl ufc nasa ufo ceo usa us jfk fdr irs fbi cia dc bbq nato dna fifa pc");

  var PLURAL = set("people men women children kids mice geese feet teeth police sheep pants jeans fries bangs taxes wolves clothes scissors glasses");
  var SINGULAR = set("bus gas boss class news physics politics economics mathematics athletics grass glass dress christmas paris texas kansas arkansas illinois massachusetts mars venus jesus vegas tennis chess business fitness happiness illness process success access hummus octopus virus status bonus campus plus yes this lens diabetes netherlands series species canvas atlas asparagus cactus genius census dallas minneapolis");

  var DET = set("a an the my your his her our their this that these those some any every each another");
  var AUX = set("is are am was were do does did can could should would will shall may might must has have had isn't aren't wasn't weren't don't doesn't didn't can't couldn't shouldn't wouldn't won't");
  var PRON = set("i you he she it they we me him them us this that there everyone everybody someone anyone nobody everything something anything one myself yourself");
  var PREP = set("of in on at for from with about into onto over under by to than like during without between through around before after near until since because if when while and or but as");
  var FILL = set("hey jeeves truthjeeves please so ok okay um well sir mr president donald trump yo lol");
  var TAIL = set("today tomorrow tonight now ever please really anyway again right yet soon lol bro dude man jeeves sir already either though actually exactly");
  var ADJ = set("so too very really good bad better best worse worst great real fake mean nice big small tall short long hot cold hard easy smart dumb stupid ugly pretty beautiful crazy evil safe dangerous healthy unhealthy important overrated underrated worth expensive cheap free legal illegal true false dead alive funny weird gross boring cool fun rich poor old new young open closed red blue green yellow black white orange pink purple loud quiet slow fast angry mad sad happy tired sick wet dry dark bright always never not more less going getting coming allowed supposed able made gay racist sexist round flat famous popular rigged broken lazy fat skinny thin bald single rude hot sexy cute handsome attractive adopted broke doomed cursed annoying ok okay fair wrong high low strong weak clean dirty sweet spicy lucky possible impossible necessary vegan gluten called considered still even just actually afraid scared all");
  var VERB = set("have has get go come make take give keep let put run win lose beat eat drink sleep wake think know believe feel want need like love hate miss work play stop start quit begin end finish try help find lose look see watch hear listen say tell talk speak ask answer read write learn teach study buy sell pay cost spend save charge owe own cook bake fry grill boil clean wash fix repair build break cut paint draw drive ride fly walk swim jump sit stand lie fall grow die kill live move leave stay return happen change turn open close hold carry bring send call text email post follow lead meet marry divorce date cheat trust use wear smell taste sound look seem become exist matter count bite bark purr meow scratch sting hibernate migrate breathe float sink burn freeze melt explode rain snow shine glow spin land crash hurt heal cry laugh smile sing dance fight attack invade destroy ruin steal lend borrow raise lower mean belong count deserve support ban allow vote care hang show make join wink yawn snore poop pee fart hide chase scream itch age stink rule suck change form");

  // Mentioned anywhere in the question, these make it a question about a group of people.
  var GROUP_ANYWHERE = /\b(immigrants?|migrants?|refugees?|mexicans?|canadians|russians?|indians?|africans?|asians?|latinos?|latinas?|hispanics?|blacks|whites|jews?|jewish|muslims?|christians?|catholics?|mormons?|hindus?|buddhists?|atheists?|arabs?|palestinians?|israelis?|ukrainians?|gays?|lesbians?|trans|transgenders?|lgbtq?|somalis?|haitians?|autistic|disabled|homeless|(black|white|brown|asian|native|old|poor|fat) (people|persons?|men|man|women|woman|guys?|kids|folks|girls|boys))\b/;

  // ---- Small grammar helpers --------------------------------------------------
  function bare(w) { return low(w).replace(/[^a-z0-9']/g, ""); }
  var FLIP = { my: "your", mine: "yours", me: "you", i: "you", myself: "yourself", our: "your", us: "you", we: "you", your: "my", yours: "mine", yourself: "myself", you: "me", "i'm": "you're", "i've": "you've", "i'll": "you'll", "i'd": "you'd", "you're": "I'm" };
  function flip(words) { return words.map(function (w) { return w === "US" ? w : FLIP[bare(w)] || w; }).join(" "); }

  function ing(v) {
    var irregular = { get: "getting", quit: "quitting", put: "putting", run: "running", win: "winning", cut: "cutting", sit: "sitting", swim: "swimming", stop: "stopping", let: "letting", beat: "beating", die: "dying", lie: "lying", be: "being", see: "seeing", plan: "planning", shop: "shopping", ban: "banning", begin: "beginning", hit: "hitting", bet: "betting", shave: "shaving", drop: "dropping", rob: "robbing", hug: "hugging", dig: "digging", jog: "jogging", chop: "chopping", grab: "grabbing", set: "setting", skip: "skipping", flip: "flipping", rap: "rapping", forget: "forgetting", dye: "dyeing", tip: "tipping", trim: "trimming", step: "stepping" };
    if (irregular[v]) return irregular[v];
    if (/[^aeiouy]e$/.test(v) || /[ui]e$/.test(v)) return v.slice(0, -1) + "ing";
    return v + "ing";
  }
  function thirdPerson(v) {
    if (v === "have") return "has";
    if (/(s|sh|ch|x|z|o)$/.test(v)) return v + "es";
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies";
    return v + "s";
  }

  function isPlural(np) {
    var words = np.map(bare), i;
    for (i = 1; i < words.length; i++) if (PREP[words[i]] && words[i] !== "and") { words = words.slice(0, i); break; }
    if (words.indexOf("and") > 0) return true;
    var h = words[words.length - 1] || "";
    if (/^(a|an|this|that|every|each|another)$/.test(words[0])) return false;
    if (PLURAL[h] || CATS.team.split(" ").indexOf(h) !== -1 && words[0] === "the") return true;
    if (SINGULAR[h] || /(ss|us|is|'s)$/.test(h)) return false;
    return h.length > 3 && /s$/.test(h);
  }

  function category(np) {
    var w = np.map(bare), of = w.indexOf("of");
    var head = of > 0 ? w.slice(0, of) : w;
    var h = head[head.length - 1];
    if (head[0] === "the" && CATS.team.split(" ").indexOf(h) !== -1 && (CAT_OF[h] === "team" || /^[A-Z]/.test(np[head.length - 1]))) return "team";
    // "black people" is a group; "a black car" is not.
    if (CAT_OF[h] === "group") return "group";
    if (/hot dogs?$/.test(head.join(" "))) return "food";
    if (CAT_OF[h]) return CAT_OF[h];
    if (head.some(function (x) { return FAMOUS[x.replace(/'s$/, "")]; }) && !/'s$/.test(head[head.length - 2] || "")) return "person";
    if (/^(new (york|jersey|mexico|zealand|hampshire|orleans)|(north|south|west) (dakota|carolina|virginia|korea)|(san|los|las|st) \w+|rhode island)$/.test(head.join(" "))) return "place";
    return "thing";
  }

  function fixCase(np) {
    var plain = np.map(bare);
    return np.map(function (w, i) {
      var b = plain[i], root_ = b.replace(/'s$/, "");
      if (b === "tiktok") return "TikTok";
      if (b === "youtube") return "YouTube";
      if (ACRONYM[b] && (b !== "us" || w === "US")) return w.toUpperCase();
      var inTeam = plain[0] === "the" && CAT_OF[b] === "team";
      var inName = /^(mount|super|new|north|south|west|san|los|las|statue|stanley)$/.test(b) && plain[i + 1] && (PROPER[plain[i + 1]] || CAT_OF[plain[i + 1]] === "place" || /^(cup|diego|francisco|angeles)$/.test(plain[i + 1]));
      if (b === "bowl" && plain[i - 1] !== "super") return w;
      if (/^[a-z]+$/.test(w) && FAMOUS[plain[i + 1]] && !DET[b] && !PREP[b] && !ADJ[b]) return cap(w); // "tom brady"
      if (/^(mon|tues|wednes|thurs|fri|satur|sun)days$/.test(b)) return cap(w);
      if (inTeam || inName || FAMOUS[root_] && root_ !== "swift" || root_ === "swift" && plain[i - 1] === "taylor" || !NOT_PROPER[root_] && (PROPER[root_] || CAT_OF[root_] === "place")) return cap(w);
      return w;
    });
  }

  // Read a noun phrase starting at words[i]. Returns { words, end }.
  // `stopAt` is an extra test for where the subject ends and the rest begins.
  function readNP(words, i, stopAt) {
    var start = i, n = words.length, gotNoun = false;
    if (i < n && DET[bare(words[i])]) i++;
    while (i < n) {
      var b = bare(words[i]);
      if (b === "of" && gotNoun && i + 1 < n) { i++; if (DET[bare(words[i])]) i++; i++; continue; }
      if (PREP[b] || AUX[b] || DET[b] || (PRON[b] && words[i] !== "US")) break;
      // "Die Hard", "Star Wars": keep a run of Capitalized words together.
      if (gotNoun && i > start && /^[A-Z][a-z]/.test(words[i]) && /^[A-Z][a-z]/.test(words[i - 1])) { i++; continue; }
      if (gotNoun && stopAt && stopAt(b, i)) break;
      gotNoun = true; i++;
      if (i - start > 6) break;
    }
    return { words: gotNoun ? words.slice(start, i) : [], end: i };
  }

  function noun(np) {
    while (np.length > 1 && TAIL[bare(np[np.length - 1])]) np = np.slice(0, -1);
    if (!np.length || np.length === 1 && (PRON[bare(np[0])] || AUX[bare(np[0])] || PREP[bare(np[0])] || TAIL[bare(np[0])])) return null;
    np = fixCase(np);
    var cat = category(np);
    var pl = isPlural(np);
    var k = DET[bare(np[0])] ? np.slice(1) : np;
    if (!k.length) return null;
    var placeWord = null;
    np.forEach(function (w, i) {
      if (CAT_OF[bare(w)] !== "place" || cat !== "place" && bare(np[i - 1] || "") !== "of") return;
      var prev = np[i - 1];
      placeWord = prev && /^(New|North|South|West|Las)$/.test(prev) ? prev + " " + w : w;
    });
    if (cat === "place" && !placeWord) placeWord = k.join(" ");
    return { text: flip(np), k: k.join(" "), plural: pl, cat: cat, place: placeWord };
  }

  // The thing being acted on: "get rid of ants" -> ants, "learn to play guitar" -> guitar.
  function objectOf(vp) {
    var i = 1;
    while (i < vp.length) {
      var b = bare(vp[i]);
      if (b === "to" && VERB[bare(vp[i + 1] || "")]) { i += 2; continue; }
      if (PREP[b] || /^(rid|up|out|off|down|away|back|better|good|more|less|going|being|ready|a?lot|not|me|you|it|him|them)$/.test(b)) { i++; continue; }
      break;
    }
    if (i >= vp.length) return null;
    var np = readNP(vp, i, function (b) { return VERB[b] && b !== "work" && b !== "date" || TAIL[b] || ADJ[b]; }).words;
    if (np.length && ADJ[bare(np[np.length - 1])]) return null;
    return np.length ? noun(np) : null;
  }

  function trimTail(words) {
    while (words.length > 1 && TAIL[bare(words[words.length - 1])]) words = words.slice(0, -1);
    return words;
  }

  // ---- Statement form: "is my boss a jerk" -> "your boss is a jerk" -----------
  var NEG = { is: "isn't", are: "aren't", am: "aren't", was: "wasn't", were: "weren't", "do": "don't", does: "doesn't", did: "didn't", can: "can't", could: "couldn't", should: "shouldn't", would: "wouldn't", will: "won't", might: "won't", must: "mustn't", has: "hasn't", have: "haven't" };
  function claim(aux, subj, pred, out) {
    var s = subj.map(bare).join(" "), S;
    var neg = /n't$/.test(aux), base = neg ? { "can't": "can", "won't": "will" }[aux] || aux.replace(/n't$/, "") : aux;
    if (s === "i" || s === "we") { S = "you"; if (base === "am") base = "are"; if (base === "was") base = "were"; }
    else if (s === "you") { S = "I"; if (base === "are") base = "am"; if (base === "were") base = "was"; }
    else S = flip(fixCase(subj));
    if (pred.length > 1 && bare(pred[0]) === "ever") pred = pred.slice(1);
    var rest = flip(fixCase(trimTail(pred)));
    if (!rest || !NEG[base]) return;
    var negated = S === "I" && base === "am" ? "am not" : NEG[base];
    var yes;
    if (base === "do") yes = S + " " + rest;
    else if (base === "does") { var p = rest.split(" "); p[0] = VERB[low(p[0])] ? thirdPerson(p[0]) : "does " + p[0]; yes = S + " " + p.join(" "); }
    else yes = S + " " + base + " " + rest;
    var no = S + " " + negated + " " + rest;
    out.CLAIM = neg ? no : yes;
    out.NOTCLAIM = neg ? yes : no;
    out.P = rest;
  }

  // Split "<subject> <predicate>" after an auxiliary verb.
  function split(words, i, aux) {
    var b = bare(words[i] || "");
    if (PRON[b] && !(DET[b] && words[i + 1] && !ADJ[bare(words[i + 1])] && !VERB[bare(words[i + 1])] && !DET[bare(words[i + 1])] && !PREP[bare(words[i + 1])])) return { subj: [words[i]], pred: words.slice(i + 1), pron: true };
    var be = /^(is|are|was|were|am|isn't|aren't|wasn't|weren't)$/.test(aux);
    var np = readNP(words, i, function (w) { return ADJ[w] || (be ? /(ing|ed)$/.test(w) : VERB[w]); });
    var end = np.end;
    // "is golf a sport" splits at "a"; "are ghosts real" splits at the adjective;
    // with nothing to go on, the last word is the description.
    if (end >= words.length && np.words.length > 1 && !(DET[bare(np.words[0])] && np.words.length === 2)) end = words.length - 1;
    return { subj: words.slice(i, end), pred: words.slice(end) };
  }

  // ---- Main -------------------------------------------------------------------
  function parse(question) {
    var raw = String(question || "").replace(/[‘’]/g, "'").replace(/[“”"]/g, "").replace(/\s+/g, " ").trim();
    raw = raw.split(/[?!]+\s+(?=\S)|\.\s+(?=[A-Z])/)[0]; // first question only
    raw = raw.replace(/\$(\d)/g, "$1").replace(/[^A-Za-z0-9À-ɏ'\-&, ]+/g, " ").replace(/,/g, " ").replace(/\s+/g, " ").trim();
    raw = raw.replace(/\b(what|who|where|when|how|why)'?s\b/gi, "$1 is").replace(/\b(what|who)'?re\b/gi, "$1 are")
      .replace(/\bim\b/gi, "I'm").replace(/\bshould of\b/gi, "should have").replace(/\bhow come\b/gi, "why")
      .replace(/\b(can|don|won|isn|doesn|didn|shouldn|aren)t\b/gi, "$1't").replace(/\bthe us\b/gi, "the US").replace(/\bu\b/g, "you").replace(/\bur\b/g, "your");
    var w = raw.split(" ").filter(Boolean);
    // TYPED LIKE THIS or Typed Like This: casing tells us nothing, so drop it.
    var longish = w.filter(function (x) { return x.length > 2; });
    var capped = longish.filter(function (x) { return /^[A-Z]/.test(x); });
    if (longish.length > 2 && capped.length / longish.length > 0.75) w = w.map(low);
    while (w.length > 1 && FILL[bare(w[0])] && !AUX[bare(w[1])]) w.shift();
    w = trimTail(w);
    if (w.length) w[0] = CAT_OF[bare(w[0])] === "place" || /^[A-Z]{2,}$/.test(w[0]) ? w[0] : low(w[0]);

    var out = { type: "statement", S: null }, b = w.map(bare), text = b.join(" "), m, i, sp, rest;
    var setNoun = function (n) { if (n) { out.S = n.text; out.K = n.k; out.KS = n.plural ? n.k : { mouse: "mice", goose: "geese", wolf: "wolves", fish: "fish", deer: "deer", sheep: "sheep", moose: "moose" }[n.k] || (/(s|x|ch|sh)$/.test(n.k) ? n.k + "es" : n.k.replace(/([^aeiou])y$/, "$1ie") + "s"); out.plural = n.plural; out.cat = n.cat; out.L = n.place; } };
    var setVP = function (vp) {
      vp = trimTail(vp);
      if (!vp.length) return;
      // "learn to play guitar" -> "play guitar"
      var learn = vp.map(bare).join(" ").match(/^learn (how )?to /);
      if (learn && vp.length > 2) vp = vp.slice(learn[1] ? 3 : 2);
      vp = [low(vp[0])].concat(fixCase(vp.slice(1)));
      out.V = flip(vp);
      var third = { my: "their", our: "their", me: "them", myself: "themselves", "i'm": "they're", i: "they" };
      out.MYV = vp.join(" ");
      out.THEIRV = vp.map(function (x) { return third[bare(x)] || x; }).join(" ");
      out.VING = flip([ing(vp[0])].concat(vp.slice(1)));
      setNoun(objectOf(vp));
    };
    var setClaim = function (at) {
      var aux = b[at];
      sp = split(w, at + 1, aux);
      claim(aux, sp.subj, sp.pred, out);
      if (!sp.pron) setNoun(noun(sp.subj));
      else if (sp.pred.length && (VERB[bare(sp.pred[0])] || DET[bare(sp.pred[0])])) setNoun(objectOf(DET[bare(sp.pred[0])] ? ["x"].concat(sp.pred) : sp.pred));
      return sp;
    };
    var setVersus = function (left, right) {
      var strip = function (a) { a = trimTail(a); while (a.length > 1 && (VERB[bare(a[0])] || PRON[bare(a[0])] || AUX[bare(a[0])])) a = a.slice(1); return a; };
      left = strip(left); right = strip(right);
      if (!left.length || !right.length || left.length > 5 || right.length > 5) return false;
      var a = noun(left), c = noun(right);
      if (!a || !c) return false;
      out.type = "versus"; out.A = a.text; out.B = c.text;
      out.A2 = a.text.replace(/^(a|an) /, "the "); out.B2 = c.text.replace(/^(a|an) /, "the "); setNoun(a);
      if (a.cat === "group" || c.cat === "group") out.cat = "group";
      return true;
    };

    // --- Small talk ---
    if (!w.length) { out.type = "blank"; return out; }
    if (/^(hi|hello|hey|hiya|yo|howdy|sup|greetings|good (morning|evening|afternoon|night)|what is up|whats up|how are you|how is it going)( (there|jeeves|truthjeeves|sir|mr president|trump|everyone|doing|today))*$/.test(text)) { out.type = "greeting"; return out; }
    if (/^(thanks|thank you|thx|ty)\b/.test(text)) { out.type = "thanks"; return out; }
    if (/^(you('re| are)?|this (site|website)( is)?) .*\b(suck|sucks|stupid|dumb|idiot|loser|trash|garbage|terrible|awful|fat|ugly|old|liar|moron|clown|orange|worst|criminal|felon)\b/.test(text)) { out.type = "insult"; return out; }

    // --- X or Y ---
    i = b.indexOf("or"); if (i < 0) i = b.indexOf("vs"); if (i < 0) i = b.indexOf("versus");
    if (i > 0 && i < b.length - 1 && !/^or not/.test(b.slice(i).join(" "))) {
      var left = w.slice(0, i), lb = b.slice(0, i), cut = 0;
      if ((m = lb.join(" ").match(/^(what|which|who) .*\b(better|best|stronger|faster|bigger|smarter|win|worse|cooler|healthier)( in a fight| at \w+)?$/))) left = [];
      if ((m = text.match(/^(?:what|which|who) .*?\b(?:better|best|stronger|faster|bigger|smarter|worse|cooler|healthier|fight|win) (?!in |at )(.+?) (?:or|vs|versus) /))) left = w.slice(i - m[1].split(" ").length, i);
      if (AUX[lb[0]]) { cut = PRON[lb[1]] ? 2 : 1; left = left.slice(cut); }
      if (left.length && setVersus(left, w.slice(i + 1))) return out;
    }
    if ((m = text.match(/^(?:is|are|was) (.+?) (?:better|worse|bigger|smarter|stronger|faster|cooler|healthier|richer|greater) than (.+)$/))) {
      var cutAt = m[1].split(" ").length;
      if (!/^(you|i|it|he|she|they)$/.test(m[1]) && setVersus(w.slice(1, 1 + cutAt), w.slice(w.length - m[2].split(" ").length))) return out;
    }

    // --- Specific shapes ---
    if ((m = text.match(/^(?:what|which city) is the capital of /))) { out.type = "capital"; setNoun(noun(w.slice(m[0].split(" ").length - 1))); if (out.S) { out.L = out.S; out.LETTER = out.S.charAt(0).toUpperCase(); return out; } }
    if (/^(tell me (a|another) (joke|story)|make me laugh|say something funny)/.test(text)) { out.type = "joke"; return out; }
    if ((m = text.match(/^(?:what do you think (?:of|about)|how do you feel about|what are your (?:thoughts|views) on|what is your opinion (?:of|on)|do you (?:like|love|hate)|are you a fan of|thoughts on|tell me about|what about|explain) /))) {
      out.type = "opinion"; setNoun(noun(readNP(w, m[0].trim().split(" ").length).words)); if (out.S) return out;
    }
    if ((m = text.match(/^(who|what) (?:is|are|was|were) (?:the )?(best|greatest|goat|worst|coolest|smartest|biggest|funniest|most \w+) (.+)$/)) || (m = text.match(/^(what|which) .*\b(best|greatest|worst) (.+)$/))) {
      out.type = "best"; rest = m[3].split(" "); if (rest[0] === "way") { rest = null; }
      if (rest) { setNoun(noun(readNP(w, w.length - rest.length).words)); out.SUP = m[2]; if (out.S) return out; }
    }
    if ((m = text.match(/^(?:what is the )?(?:best|easiest|fastest|right|cheapest|quickest) way to /))) { out.type = "how"; setVP(w.slice(m[0].trim().split(" ").length)); if (out.V) return out; }

    if (b[0] === "who" && /^(invented|discovered|created|wrote|built|made|painted|founded|started|designed|directed)$/.test(b[1]) && w.length > 2) {
      out.type = "invented"; out.DID = b[1]; setNoun(noun(readNP(w, 2).words)); if (out.S) return out;
    }
    if ((m = text.match(/^will (.+?) (?:win|make|beat) (.+)$/))) {
      out.type = "willwin"; i = m[1].split(" ").length;
      setNoun(noun(w.slice(1, 1 + i)));
      var ev = noun(readNP(w, 2 + i).words);
      if (ev) out.EVENT = ev.text;
      if (out.S && b[1 + i] === "win") return out;
    }
    if ((m = text.match(/^who (?:will|is going to|is gonna|would) win(?: (.+))?$/))) {
      out.type = "whowin"; if (m[1]) setNoun(noun(readNP(w, w.length - m[1].split(" ").length).words)); return out;
    }
    if (b[0] === "who" && /^(is|are|was|were)$/.test(b[1])) {
      out.type = "whois"; setNoun(noun(readNP(w, 2).words));
      if (out.S) { if (out.cat === "thing" && out.S.split(" ").every(function (x) { return /^[A-Z]/.test(x); })) out.cat = "person"; if (out.cat === "person") return out; }
      out.type = "who"; return out;
    }
    if (/^(who|whose|whom)$/.test(b[0])) { out.type = "who"; rest = readNP(w, 2); setNoun(noun(rest.words)); return out; }

    // --- How ---
    if (b[0] === "how") {
      if (/^(much|many)$/.test(b[1])) {
        if (/^how much (?:does|do|is|are|should|would|did)\b/.test(text)) {
          rest = trimTail(w.slice(3)); if (/^(cost|weigh|worth)$/.test(bare(rest[rest.length - 1] || ""))) rest = rest.slice(0, -1);
          setNoun(noun(readNP(rest, 0, function (x) { return VERB[x] || ADJ[x]; }).words));
          out.type = /weigh$/.test(text) ? "measure" : "cost"; out.ADJ = "heavy"; if (out.S) return out;
        }
        out.type = "howmany"; setNoun(noun(readNP(w, 2, function (x) { return VERB[x] || ADJ[x]; }).words)); return out;
      }
      if (/^(tall|big|high|old|long|far|fast|deep|heavy|wide|large|hot|cold|strong|small|smart|hard|loud|rich|dangerous|good|bad|close|short|expensive)$/.test(b[1]) && AUX[b[2]]) {
        out.type = b[1] === "long" && !/^(is|are|was)$/.test(b[2]) ? "when" : "measure"; out.ADJ = b[1];
        if (out.type === "when") { return out; }
        if (b[1] === "expensive") out.type = "cost";
        setNoun(noun(readNP(w, 3, function (x) { return ADJ[x]; }).words)); return out;
      }
      if (/^(do|can|should|would|could|to)$/.test(b[1]) && (b[1] === "to" || /^(i|you|we|people|someone)$/.test(b[2]))) {
        out.type = "how"; setVP(w.slice(b[1] === "to" ? 2 : 3));
        if (out.cat === "animal" && /^(get rid of|kill|stop|keep|trap|catch|deal with|repel|evict)\b/.test(b.slice(b[1] === "to" ? 2 : 3).join(" "))) out.type = "pest";
        if (/^(make|cook|bake|fry|grill|roast|boil)\b/.test(out.V || "") && out.cat === "food") out.type = "cook";
        return out;
      }
      if (AUX[b[1]]) { setClaim(1); out.type = "howworks"; return out; }
      out.type = "how"; return out;
    }

    // --- Why / when / where ---
    if (b[0] === "why") { out.type = "why"; if (AUX[b[1]]) setClaim(1); return out; }
    if (b[0] === "when" || b[0] === "where") {
      out.type = b[0];
      if (AUX[b[1]]) { if (PRON[b[2]] && w.length > 3) setNoun(objectOf(w.slice(3))); else setNoun(noun(readNP(w, 2, function (x) { return VERB[x] || ADJ[x]; }).words)); }
      return out;
    }

    // --- What ---
    if ((b[0] === "what" || b[0] === "which") && w.length > 1) {
      if ((m = text.match(/^(?:what|which)(?: \w+)?(?: \w+)? (?:should|can|could|do) (?:i|we) /))) { out.type = "whatshould"; setVP(w.slice(m[0].trim().split(" ").length)); return out; }
      if (/^(is|are|was|were)$/.test(b[1])) { out.type = "whatis"; setNoun(noun(readNP(w, 2).words)); return out; }
      out.type = "what";
      if (/^(happens|happened|if|would|kind)$/.test(b[1])) return out;
      if (AUX[b[1]]) setNoun(noun(readNP(w, 2, function (x) { return VERB[x]; }).words)); else setNoun(noun(readNP(w, 1, function (x) { return VERB[x]; }).words));
      return out;
    }

    // --- Yes / no ---
    if (/^(should|can|could|may) (i|we)$/.test(b.slice(0, 2).join(" ")) && w.length > 2) { out.type = b[0] === "should" ? "should" : "cani"; setVP(w.slice(2)); return out; }
    if (/^is it (ok|okay|worth|smart|wrong|bad|safe|normal|weird) (to|if i) /.test(text)) { out.type = "should"; setVP(w.slice(b[4] === "i" ? 5 : 4)); return out; }
    if (/^(can|could|will|would) you$/.test(b.slice(0, 2).join(" ")) && w.length > 2) { out.type = "request"; setVP(w.slice(2)); return out; }
    if (/^(are|do|did|have|were|don't|aren't) you$/.test(b.slice(0, 2).join(" ")) && w.length > 2) { setClaim(0); out.type = "you"; return out; }
    if (/^(am i|do i|will i|did i)$/.test(b.slice(0, 2).join(" ")) && w.length > 2) { setClaim(0); out.type = "ami"; return out; }
    if (AUX[b[0]] && w.length > 2) { setClaim(0); out.type = "yesno"; return out; }

    // --- Not a question ---
    if (/^(i|i'm|my|we|our)$/.test(b[0]) && w.length > 2) {
      out.type = "statement"; out.TOLD = flip(fixCase(w)).replace(/^you am\b/, "you are");
      if (b[0] === "my") setNoun(noun(readNP(w, 0, function (x) { return VERB[x] || ADJ[x] || /(s|ed)$/.test(x) && VERB[x.replace(/(e?s|ed)$/, "")]; }).words));
      return out;
    }
    if (w.length <= 4 && !VERB[b[0]] && w.every(function (x, j) { return !PRON[bare(x)] || j === 0 && DET[bare(x)]; })) { out.type = "opinion"; setNoun(noun(w)); if (out.S) return out; out.type = "statement"; }
    return out;
  }

  function parseAll(question) {
    var out = parse(question);
    if (GROUP_ANYWHERE.test(String(question || "").toLowerCase())) { out.cat = "group"; if (!out.S || !GROUP_ANYWHERE.test(out.S.toLowerCase())) out.S = out.K = null; }
    return out;
  }

  var api = { parse: parseAll, cap: cap };
  root.TJ_PARSE = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
