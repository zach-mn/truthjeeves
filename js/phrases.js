/*
 * TruthJeeves phrase bank.
 *
 * Placeholders filled in by engine.js:
 *   {K}  keyword the question is about, e.g. "pizza"      {Kc} same, Capitalized
 *   {N}  insult nickname built from the keyword, e.g. "Crooked Pizza"
 *   {Q}  the user's question, pronouns flipped ("my job" -> "your job")
 *
 * Add lines freely: more lines = fewer repeats. Keep {K} in spots where any
 * word (noun OR verb) still reads okay, e.g. "the whole {K} situation".
 */
(function (root) {
  var P = {};

  P.openers = [
    "Great question. Tremendous question. Many people are asking it — they come up to me all the time.",
    "Look, I get asked this a lot. More than anybody. Nobody gets asked more questions than me, it's not even close.",
    "That's a very interesting question, and frankly it's a question nobody was asking until I started asking it.",
    "Thank you. That's a nice question. Not like the fake news — they ask the nastiest questions. Nasty!",
    "So I'll tell you, and I've said this for a long time, long before it was fashionable to say it.",
    "First of all, nobody has done more on this than me. Nobody. Not even close.",
    "A lot of people don't know this. Most people don't know it. I know it.",
    "Okay. You want the answer? I'll give you the answer. It's very simple, actually.",
    "Here's the thing, and people don't like it when I say it, but I say it anyway, because I'm honest. Too honest, some say.",
    "Wow. What a question. You're a smart person, I can tell. Very smart. Not as smart as me, but smart.",
    "Let me just say — and the people in the back, the fake news, they won't report this —",
    "I was just talking about this. Literally this morning. A lot of very important people were in the room.",
    "That's a question that, honestly, the so-called experts got totally wrong. Totally wrong. Every one of them.",
    "I've been asked this many times, by very important people. Kings. Presidents. The best people.",
    "Nobody's ever asked me that before. Actually, everybody asks me that. All the time.",
    "Let me be very clear, because I'm a very clear person. People say I'm the clearest.",
    "I love this question. I love it. I don't love all questions. Some questions are very bad. This one's beautiful.",
    "Before I answer — and I will answer, I always answer, unlike some people —",
  ];

  P.echoes = [
    "You're asking me about {K}. Okay.",
    "“{Q}” — that's the question. That's what everybody wants to know.",
    "{Kc}. Let me tell you about {K}.",
    "{Kc}! Nobody knew {K} could be so complicated. I knew. But nobody else knew.",
    "“{Q}” Wow. Big question. Very big. Maybe the biggest question ever asked.",
    "{Kc}. I've been talking about {K} for years, and they laughed. They're not laughing now.",
    "So, {K}. Everybody's talking about {K}. I started that, by the way.",
  ];

  P.claims = [
    "I know more about {K} than anybody. Than anybody. Maybe in history.",
    "Nobody does {K} better than me. Nobody. People say it all the time — I don't say it, they say it.",
    "When it comes to {K}, I'm what they call a natural. My uncle, great professor at MIT, very smart, he said, 'You have a natural ability for {K}.'",
    "The whole {K} situation was a total disaster before I got involved. A disaster. Now it's doing better than ever before.",
    "I understand {K} better than the so-called experts. I've met the experts. Very overrated.",
    "The {K} situation — it's a mess. It's a mess they left us. We're fixing it, and we're fixing it fast.",
    "We're doing things with {K} that nobody's ever seen before. Never seen. People are shocked.",
    "I've been the best at {K} since I was a very young man. Very young. Everybody said, 'Look at him go.'",
    "{Kc} is going to be bigger and better and stronger than ever before. Nobody thought it was possible.",
    "I've studied {K}. I've studied it hard. A lot of people don't study. I study. I have a very good brain.",
    "{Kc} is a very big subject. Very big. Some say it's the biggest. I say it's very big.",
    "There's never been anybody — in the history of the world — who knows {K} like me. Many experts have said that.",
  ];

  P.tangents = [
    "By the way, did you see the crowd yesterday? Biggest crowd anyone's ever seen. People outside, thousands, couldn't get in. The fake news said it was small. It wasn't small.",
    "And windmills — I won't get into windmills. But the windmills, they kill the birds, they ruin the view, and when the wind stops? No television tonight, darling.",
    "I'll tell you about sharks sometime. Not a big fan of sharks. The boat's sinking, you've got the battery — do I get electrocuted or eaten by the shark? I'll take electrocution every single time.",
    "Hannibal Lecter. The late, great Hannibal Lecter. He'd love to have you for dinner. That's what we're dealing with, folks.",
    "I aced the test, by the way. The cognitive test. Person, woman, man, camera, TV. Very hard. The doctors said, 'Sir, nobody does that.'",
    "Some people call it rambling. It's called the weave. I talk about nine different things and they all come back together brilliantly. English professors say it's the most brilliant thing they've ever seen.",
    "And the showers — you turn it on, drip, drip, drip. I have to wash my beautiful hair. Fifteen minutes. Then you flush the toilet ten times. Ten times!",
    "I have the best words. The best words. Covfefe. People still talk about it. Nobody knows what it means. I know.",
    "The new light bulbs — they make you look orange. I don't want to look orange. Who wants to look orange? Nobody.",
    "I've got a button on my desk. I press it, a man comes in with a Diet Coke. Beautiful button. They wanted to take the button away. Can you believe it?",
    "Paper straws — have you tried them? You take a sip and it's gone. It dissolves. Disaster. Total disaster.",
    "The dishwashers don't use water anymore. You press the button ten times, the dishes come out dirty. Who did this? Who's responsible?",
    "I love a Sharpie. Beautiful pen. Very strong line. Weather people use it, very powerful.",
    "I could have been a professional baseball player. They told me that. Big scouts. I said, 'No, I'm going into real estate.'",
    "I won in a landslide, by the way. The biggest. They don't like to say it, but it was a landslide.",
    "Did you know my hair is real? Totally real. People are always shocked. Beautiful hair.",
    "I'm very much in favor of tariffs. Tariff is the most beautiful word in the dictionary. More beautiful than love. More beautiful than respect.",
    "You know who called me? I won't say. Very famous. The biggest. He said, 'Sir, you're doing an incredible job.' I said, 'I know.'",
    "Somebody said I'm a very stable genius. I don't say it. Okay, I said it. But it's true.",
    "I walked down a ramp the other day. Very slippery ramp. Like an ice skating rink. I went down beautifully. They said, 'How'd you do it?' Natural athlete.",
  ];

  P.sirStories = [
    "A man came up to me — big, strong guy, tough guy, never cried in his life — tears pouring down his face. He said, 'Sir, thank you for {K}.' I said, 'I know.'",
    "I had a farmer come up to me, beautiful farmer, hands like this. He said, 'Sir, nobody ever explained {K} the way you explain {K}.' True story.",
    "I got a call from a very important person — I won't say who, very important, a king maybe — and he said, 'Sir, how did you understand {K} so fast?' I said, 'It's a gift.'",
    "A great general — central casting, you've never seen a general like this — came up and said, 'Sir, we've never seen anything like it.' He was talking about {K}.",
    "A woman came up to me, she was crying, she said, 'Sir, you saved {K}.' She was crying. Everybody was crying. I almost cried. I didn't. But I almost did.",
    "A doctor — top doctor, best in the world — said to me, 'Sir, how do you know so much about {K}? Did you go to medical school?' I said, 'No, I just know.'",
  ];

  P.attacks = [
    "And {N} — total loser, by the way — is not going to like this answer. Too bad! SAD!",
    "The fake news will say I'm wrong about {K}. They're wrong. They're always wrong. Enemy of the people.",
    "The so-called experts don't know anything about {K}. I've known these experts. Very overrated. Low IQ, some of them.",
    "{N}? Overrated. Very overrated. I've been saying it for years. Low ratings. Nobody watches.",
    "The haters and losers, of which there are many, will say this is a bad answer. It's a perfect answer.",
    "They tried to impeach me over {K}. Twice. Both times — witch hunt. Total witch hunt.",
    "Now {N} goes around saying it's the best. It's not the best. It was never the best. I'm the best.",
    "The radical left wants to take {K} away from you. They want to ban it. Not gonna happen, folks. Not on my watch.",
    "I used to like {N}. Then {N} wasn't nice to me. Now? Not a fan. Very nasty.",
    "Everybody knows {N} is a disaster. Ask anybody. Ask the people. They'll tell you — they call me, they say, 'Sir, {N} is a disaster.'",
    "And whoever was in charge of {K} before me? Incompetent. The worst. Probably the worst in history.",
  ];

  P.pivots = [
    "So the answer is — and I've said it many times — we're going to look at it very strongly. Very strongly.",
    "We'll have a beautiful answer in about two weeks. Two weeks. You'll see.",
    "I have a concept of a plan. A beautiful concept. You're going to be very happy.",
    "People say I'm right about this. They say, 'Sir, you're always right.' I can't help it.",
    "And it's going to be perfect. Totally perfect. Like the phone call.",
    "We'll see what happens. Nobody knows. I know. But we'll see.",
    "It's very simple: you do it big, you do it beautiful, and you never, ever admit anything.",
    "Honestly? The answer is me. It's always me.",
    "But I'll tell you what — it's going to be bigger and better than anyone thought. That I can tell you.",
    "Anyway, where was I? Doesn't matter. It was a great answer. One of the best.",
  ];

  P.closers = [
    "Believe me.",
    "Thank you for your attention to this matter!",
    "SAD!",
    "Many people are saying it.",
    "And that is the truth. The real truth. Not like the fake news.",
    "Nobody's ever answered it better. Maybe ever.",
    "That's the answer. Perfect answer. Write it down.",
    "We're going to win so much, you'll get tired of winning.",
    "It's true. Look it up. Actually, don't look it up.",
    "Everybody agrees. Even the haters agree.",
    "Next question. Quiet, piggy. I'm kidding. Next question.",
    "You're welcome.",
  ];

  // ---- Answers keyed by question type --------------------------------------
  P.byType = {
    yesno: [
      "The answer is YES. Absolutely. A hundred percent. Maybe a thousand percent.",
      "No. Total no. Big no. Very simple.",
      "Yes — and no. Many people say yes, many people say no. I say: we'll see.",
      "Would I? I would do it immediately. I'm a very decisive person. I make decisions very quickly, and they're always right.",
      "Probably. Probably not. I'm not going to tell you. I don't like to say what I'm going to do. I like to be unpredictable.",
      "Absolutely not. And I don't say that often. I'm a very positive person. The most positive.",
      "Yes. Next question. Okay, I'll say more — because I'm generous — but the answer's yes.",
    ],
    when: [
      "When? Two weeks. Maybe less. Some people say sooner. I think two weeks.",
      "Very soon. Sooner than anybody thinks. They'll be shocked at how soon.",
      "It already happened. You didn't see it because the fake news didn't cover it. They never cover the good stuff.",
      "Next week is infrastructure week, so after that. Definitely after that.",
    ],
    who: [
      "Who? Me. Honestly? It's me. A lot of people say it's me. I don't say it. They say it.",
      "The answer is me. And maybe a few other people, but mostly me. Ninety-nine percent me.",
      "I don't know him. Never met him. Maybe I took a picture with him once. Thousands of pictures, I take.",
      "Somebody very, very smart. Very good-looking. I think we both know who I'm talking about.",
    ],
    why: [
      "Why? Because they were very unfair. Very unfair to us. Nobody's been treated more unfairly. Nobody in history.",
      "Because it's rigged, folks. Totally rigged. Everybody knows it.",
      "Why? Because nobody did anything about it for thirty years. Thirty years! And then I came along.",
      "Because the people who were in charge were stupid people. Very stupid. Not smart like us.",
    ],
    how: [
      "How? Very easily. You hire the best people — I only hire the best people — and the ones who aren't the best? 'You're fired!'",
      "You do it with tremendous energy. High energy. Not like the low-energy people. Sad people.",
      "Very simple. You make a deal. I make the best deals. I wrote the book on deals. Literally — bestseller.",
      "You do it bigly. That's how. Big, and then bigger. Then you put your name on it in gold letters.",
    ],
    howmuch: [
      "Billions. Trillions, maybe. Some people say more. Nobody's ever seen numbers like this.",
      "More than anybody's ever had. Record numbers. They had to invent new numbers.",
      "A lot. A tremendous amount. Too much, some would say. Not me — I say it's never enough.",
      "Some people say it's a lot. I say it's a very fair price. Very fair. The fairest.",
    ],
    where: [
      "Where? Everybody knows where. Right here. America. The greatest place in the history of the world.",
      "Somewhere very beautiful. Like Mar-a-Lago. Beautiful place. You'd love it. Maybe you can't get in, but you'd love it.",
      "It's in the Gulf of America. Beautiful name. Very beautiful. I named it.",
      "Where? Not where the fake news says. They don't know geography. I know geography. Great geography.",
    ],
  };

  // ---- Topic-specific lines -------------------------------------------------
  P.topics = {
    food: {
      keys: ["food","eat","eating","pizza","burger","burgers","steak","cook","cooking","recipe","dinner","lunch","breakfast","restaurant","chicken","taco","tacos","ice cream","dessert","cake","diet","hungry","salad","vegetable","vegetables","fries","mcdonalds","coffee","soda","drink","snack","meal","bacon","egg","eggs","cheese","sandwich","sushi","fruit","broccoli","kale"],
      lines: [
        "I like my steak well-done. With ketchup. The way God intended. The elites hate it. Too bad.",
        "Fast food is very clean. You know exactly what you're getting. I served hamburgers at the White House — piled to the ceiling. People loved it.",
        "Two scoops of ice cream. I get two scoops, everybody else gets one. That's the way it works, and that's the way it should work.",
        "I eat a very good diet. Very healthy. Big Macs, some Filet-O-Fish. The fish is very good for you. Some doctors say the best.",
        "Salad? I don't do salad. Have you ever seen a salad win anything? Name one salad that won something.",
      ],
    },
    money: {
      keys: ["money","rich","economy","stock","stocks","market","invest","investing","crypto","bitcoin","tax","taxes","price","prices","inflation","bank","dollar","dollars","job","jobs","salary","raise","pay","budget","debt","loan","tariff","tariffs","trade","billionaire","million","afford","expensive","cheap","save","saving","eggs"],
      lines: [
        "We had the greatest economy in the history of the world. The world! Then I left — boom. Now I'm back, and it's even greater.",
        "Tariffs. The most beautiful word in the dictionary. The other country pays. They pay! Don't ask me how.",
        "I'm really rich. I say that not to brag. Okay, a little to brag. But mostly as a fact.",
        "I've done bankruptcy four times. Very smart. Some of the smartest people in the world do it. It's called business.",
        "The stock market is up. When it's up, that's me. When it's down — that was somebody else. That's just how it works.",
      ],
    },
    health: {
      keys: ["health","healthy","doctor","doctors","sick","covid","virus","vaccine","medicine","hospital","exercise","workout","gym","sleep","tired","weight","fat","lose","cold","flu","pain","mental","therapy","stress","cancer","heart","diet","fitness","run","running"],
      lines: [
        "I'm in perfect health. The doctors say the best health of anybody who's ever held office. Possibly ever. Possibly in history.",
        "Exercise? I think the body is like a battery. You only have so much energy, and you use it up. That's why I don't exercise. Science.",
        "Nobody knew health care could be so complicated. Nobody. I knew. But nobody else.",
        "Someone asked me about the light, the disinfectant. I was being sarcastic. Very sarcastic. Don't do that, by the way. Don't.",
        "I get very little sleep. Four hours. Five, maybe. When you're this smart, the brain doesn't need it. Very special brain.",
      ],
    },
    science: {
      keys: ["science","space","moon","mars","planet","planets","star","stars","rocket","nasa","physics","chemistry","biology","math","atom","universe","sun","eclipse","gravity","dinosaur","dinosaurs","evolution","experiment","scientist","alien","aliens","ufo"],
      lines: [
        "Space Force. My idea. Beautiful uniforms. Beautiful. People said 'Sir, that's genius.' And it was.",
        "I looked at the eclipse. Without the glasses. They said don't look. I looked. I'm fine. Totally fine.",
        "I have a natural instinct for science. My uncle was at MIT. Great genes. Very good genes.",
        "Why don't we just go straight to Mars? Why go to the moon first? I said it. Nobody had ever thought of it.",
      ],
    },
    weather: {
      keys: ["weather","sky","cloud","clouds","climate","rain","snow","hurricane","hurricanes","storm","tornado","hot","temperature","warming","global","sunny","wind","flood","winter","summer","forecast","environment"],
      lines: [
        "Global warming. Very expensive hoax. It's freezing out! Where's the global warming? We could use a little.",
        "Hurricanes — I've been told some of the biggest, wettest ever seen. Biggest water, maybe ever. From the standpoint of water.",
        "I drew a little line on the map with a Sharpie. It was a beautiful line. The weather people got very upset. Very upset.",
        "The ocean's going to rise one eighth of an inch over the next four hundred years. You'll have more beachfront property. That's not so bad.",
      ],
    },
    sports: {
      keys: ["sport","sports","golf","football","basketball","baseball","soccer","hockey","nfl","nba","mlb","team","game","player","athlete","olympics","tennis","boxing","ufc","coach","win","winning","super bowl","championship","score","fight","wrestling"],
      lines: [
        "I'm a great golfer. Club champion. Many times. Many, many times. I don't cheat. Other people cheat. I don't need to.",
        "Football's gotten soft. Very soft. In the old days — boom — beautiful. Now? Flags everywhere.",
        "I could have played professional baseball. They told me. The scouts. I chose real estate. Baseball's loss.",
        "Winning. That's what it's all about. I win at everything. I've never lost. And when I did lose, it was rigged.",
      ],
    },
    love: {
      keys: ["love","date","dating","girlfriend","boyfriend","wife","husband","marriage","married","marry","relationship","crush","breakup","divorce","kiss","romance","wedding","partner","single","valentine","ex","flirt","heart"],
      lines: [
        "Love is very important. I've been married — a few times. Some would say I'm an expert. I'd say that too.",
        "Never apologize. Never. That's my advice on relationships. Also on everything.",
        "You've got to treat it like a deal. Love is a deal. The best relationships are the best deals. Mine are the best.",
        "They love me. Everybody loves me. My poll numbers on love are through the roof. Highest ever.",
      ],
    },
    tech: {
      keys: ["computer","computers","internet","phone","iphone","android","app","apps","ai","robot","robots","tech","technology","website","online","social media","tiktok","twitter","facebook","instagram","google","email","password","hack","hacker","cyber","code","coding","video game","videogame","wifi","laptop"],
      lines: [
        "The cyber. It's very hard. My son, he's ten years old, he's so good with the cyber. Unbelievable.",
        "I invented 'fake news.' Many people say I invented it. I'll take credit. I take credit for a lot of things.",
        "AI. Very dangerous, very powerful. They made a video of me. Honestly? It was beautiful. Best-looking guy.",
        "I have the most followers. More than anybody. Some are bots. The good bots, though. Very good bots.",
        "Airplanes are far too complex to fly. You don't need a computer scientist. I want Albert Einstein to be my pilot.",
      ],
    },
    animals: {
      keys: ["dog","dogs","cat","cats","pet","pets","animal","animals","shark","sharks","bird","birds","horse","fish","bear","lion","tiger","snake","zoo","puppy","kitten","cow","pig","duck"],
      lines: [
        "Sharks. I'm not a fan of sharks. Not a big fan. I hope they're all doing well, but I'm not a fan.",
        "I don't have a dog. How would I look walking a dog on the White House lawn? Feels phony. Very phony.",
        "In Springfield, they're eating the dogs. They're eating the cats. They're eating the pets! That's what I heard on television.",
        "The windmills kill the birds. Thousands of birds. Beautiful bald eagles. Nobody talks about it. I talk about it.",
      ],
    },
    school: {
      keys: ["school","college","university","homework","teacher","teachers","test","exam","study","studying","grade","grades","class","student","students","learn","learning","education","degree","essay","harvard","math","reading","book","books","read"],
      lines: [
        "I went to the Wharton School. Very hard to get into. Super genius stuff. One of the hardest schools.",
        "I don't need to read a lot. I already know everything. I read the headlines. That's plenty. Very efficient.",
        "Teachers should be armed and very highly paid. Very highly. But mostly armed.",
        "My uncle taught at MIT for many years. I have great genes. I don't need to study. Nobody believes it.",
      ],
    },
    cars: {
      keys: ["car","cars","drive","driving","truck","trucks","electric","ev","tesla","gas","gasoline","boat","boats","plane","planes","airplane","train","trains","traffic","road","bike","bicycle","motorcycle","fly","flight","airport"],
      lines: [
        "Electric cars — you drive ninety miles, you need a charge. Where's the charge? Nobody knows where the charge is.",
        "The battery's in the boat, the boat's sinking — do I get electrocuted or do I jump to the shark? Electrocution. Every time.",
        "I have the most beautiful plane. Bigger than Air Force One, frankly. Gold seatbelts. Gold!",
        "Trains — high-speed rail. They spent billions. They built about two miles. Two miles! I could build it in a week.",
      ],
    },
    work: {
      keys: ["work","boss","business","company","career","quit","fired","hire","hiring","interview","resume","office","manager","coworker","startup","entrepreneur","promotion","deal","deals","sell","selling","sales","negotiate","employee","ceo"],
      lines: [
        "'You're fired.' The two greatest words. People love it. They come up to me and say, 'Say it! Say it!'",
        "The Art of the Deal. Best-selling business book of all time. Second only to the Bible. Very close second.",
        "If you're going to be thinking anyway, you might as well think big. That's what I tell people. Think BIG.",
        "Never settle. Never apologize. Always say you won. That's business. That's the whole secret, and I'm giving it to you for free.",
      ],
    },
    history: {
      keys: ["history","president","presidents","lincoln","washington","war","wars","ancient","king","queen","empire","revolution","founding","constitution","america","american","flag","country","world war","civil war"],
      lines: [
        "Abraham Lincoln — great guy. Great president. But I've done more than Lincoln, possibly. Many people say it.",
        "Frederick Douglass is an example of somebody who's done an amazing job and is being recognized more and more. I noticed.",
        "George Washington had a revolution. Very good revolution. They took over the airports. Beautiful.",
        "I'm the most presidential person ever, other than possibly the great Abe Lincoln. When he wore the hat, that's tough to beat.",
      ],
    },
    law: {
      keys: ["law","lawyer","lawyers","court","judge","jail","prison","crime","criminal","police","cop","cops","sue","lawsuit","legal","illegal","trial","jury","arrest","guilty","innocent","ticket","indictment","rights"],
      lines: [
        "Total witch hunt. The greatest witch hunt in the history of our country. Maybe the world.",
        "LAW AND ORDER. That's what we need. Law and order. Except in very special circumstances. Mine.",
        "I've been sued more than anybody. And I win. I always win. And when I don't win, the judge was very unfair.",
        "I have the best lawyers. Well — I've had a lot of lawyers. Some of them were the best. Some, not so much.",
      ],
    },
    music: {
      keys: ["music","song","songs","sing","singer","band","concert","movie","movies","film","tv","television","show","actor","actress","celebrity","famous","star","oscar","oscars","netflix","album","rap","dance","dancing","hollywood"],
      lines: [
        "I play YMCA at the rallies. People love it. They love the dance. I do the dance. Best dancer, some say.",
        "I was in Home Alone 2. Iconic scene. Probably the best part of the movie, if we're being honest.",
        "The Oscars — ratings way down. And what was that movie, from South Korea? What was that all about? Give me Gone With the Wind.",
        "I had the number one show on television. The Apprentice. Number one. Huge ratings. Bigger than anything.",
      ],
    },
    travel: {
      keys: ["travel","vacation","trip","visit","country","countries","city","cities","europe","canada","mexico","china","russia","france","london","paris","greenland","beach","hotel","hotels","island","map","world","florida","new york","foreign","passport"],
      lines: [
        "Greenland. I'd like to buy it. Big, beautiful piece of land. Very strategic. Lots of ice. Very good ice.",
        "Canada — beautiful country. Great country. Would make a beautiful 51st state, by the way. Just saying.",
        "My hotels are the best hotels. Five stars. Seven stars, some say. They had to invent new stars.",
        "We renamed it the Gulf of America. Beautiful name. Everybody loves it. The maps people complained, but now they love it.",
      ],
    },
    meaning: {
      keys: ["meaning","life","god","religion","religious","heaven","bible","church","soul","purpose","happiness","happy","sad","death","die","believe","truth","philosophy","why are we here","exist","existence","universe"],
      lines: [
        "The meaning of life is winning. And ratings. Mostly winning. But ratings are very important.",
        "I love the Bible. Two Corinthians. Great book. Very great book. Better than The Art of the Deal. Close, though.",
        "Happiness is when they say you can't, and then you do, and then you put your name on it in giant letters.",
        "Am I going to heaven? I think so. I've done a lot of good things. A lot. I don't think I'm going to heaven, but I'm hoping.",
      ],
    },
    jeeves: {
      keys: ["jeeves","truthjeeves","butler","this website","this site","yourself","who are you","are you real","truth social"],
      lines: [
        "Jeeves works for me. Great butler. The best butler. Never leaks. Some butlers leak. Not this one.",
        "This is the greatest website in the history of the internet. Bigger than the old one. Much bigger.",
        "TruthJeeves. Beautiful name. I came up with it. I didn't, but I did.",
      ],
    },
  };

  P.nicknamePrefixes = [
    "Crooked","Low-Energy","Lyin'","Sleepy","Little","Crazy","Nasty","Failing",
    "Very Overrated","Pathetic","Sloppy","Dumb-as-a-Rock","Lightweight","Third-Rate",
  ];

  P.didYouMean = [
    "{Q} bigly",
    "{Q}, folks",
    "covfefe",
    "{Q} (greatest question ever asked)",
    "{Q} — asked by many people, very smart people",
    "{Q} but in gold",
    "{Q}, sir",
  ];

  P.ratings = [
    "★★★★★ The best answer. Maybe ever.",
    "★★★★★ Many people are saying it's a perfect answer.",
    "★★★★★ Rated #1 by the people. Not by the fake news.",
    "★★★★★★ Six stars. We had to add a star.",
    "★★★★★ A perfect answer. Like the phone call.",
  ];

  // Old-school "Jeeves knows these answers" templates with dropdowns.
  P.knowTemplates = [
    { before: "Who is the greatest", options: ["president","golfer","genius","dealmaker","dancer","builder"], after: "of all time?" },
    { before: "Where can I find", options: ["the biggest crowds","a gold toilet","the best words","a Diet Coke button","a beautiful wall"], after: "?" },
    { before: "How do I make my", options: ["lawn","steak","hair","business","golf swing","bank account"], after: "great again?" },
    { before: "Why is", options: ["the fake news","the wind","my shower","my dishwasher","the light bulb"], after: "so unfair?" },
    { before: "When will", options: ["infrastructure week","the plan","the wall","healthcare","the answer"], after: "be ready?" },
    { before: "What is the most beautiful word in the", options: ["dictionary","English language","world","universe"], after: "?" },
    { before: "How many", options: ["people were at the rally","Diet Cokes is too many","stars should a hotel have","scoops of ice cream do I get"], after: "?" },
    { before: "Is", options: ["the weather","the moon","golf","my lawyer","pizza"], after: "rigged?" },
  ];

  P.peopleAlsoAsked = [
    "What is covfefe?",
    "Should I buy Greenland?",
    "Why are paper straws so bad?",
    "How big was the crowd?",
    "Is the moon part of Mars?",
    "What's the best way to cook a steak?",
    "Who is the smartest person in the world?",
    "Are sharks good?",
    "How do I win an argument?",
    "Why does my shower have no water pressure?",
    "Is golf a real sport?",
    "What is the meaning of life?",
    "When is infrastructure week?",
    "Can I look directly at the eclipse?",
    "How do I get rich?",
    "Should I text my ex?",
    "What is a tariff?",
    "Are windmills dangerous?",
    "Who would win in a fight, a shark or a battery?",
    "How do I make my hair look amazing?",
    "Is it okay to eat pizza with a fork?",
    "Why is the sky blue?",
    "Should I go to college?",
    "How many scoops of ice cream should I get?",
    "Do aliens exist?",
    "How do I ask for a raise?",
    "What is the best dog breed?",
    "Is AI going to take my job?",
    "Where is the Gulf of America?",
    "Who invented the internet?",
  ];

  P.sponsors = [
    { title: "Gold Toilets Direct", url: "goldtoilets.example", text: "24-karat. Flushes once. Not ten times." },
    { title: "Industrial Hairspray Wholesale", url: "holdsinhurricanes.example", text: "Holds in Category 5. Tested." },
    { title: "BigLy Beautiful Walls Inc.", url: "bigbeautifulwalls.example", text: "Someone else pays. Ask how!" },
    { title: "Windmill Removal Services", url: "nomorewindmills.example", text: "Save the birds. And the TV." },
    { title: "Sharpie Weather Maps", url: "forecastbysharpie.example", text: "Your hurricane, any direction you want." },
    { title: "Diet Coke Button Installers", url: "pressthebutton.example", text: "One button. Infinite Diet Coke." },
    { title: "Concepts of a Plan™", url: "conceptsofaplan.example", text: "Ready in two weeks. Guaranteed." },
    { title: "Covfefe Coffee Co.", url: "covfefe.example", text: "Nobody knows what's in it." },
    { title: "Well-Done Steak Club", url: "ketchupsteaks.example", text: "Extra ketchup. As God intended." },
    { title: "Bankruptcy Masterclass", url: "fourtimes.example", text: "Four times. Very smart." },
  ];

  P.keyhole = [
    "how many diet cokes is too many",
    "is my lawn rigged",
    "what does covfefe mean in french",
    "can you buy greenland on credit",
    "who would win shark or battery",
    "why does my dishwasher hate me",
    "best way to look less orange",
    "is the weave a real thing",
    "how to say you won when you lost",
    "are windmills spying on me",
    "how many scoops is presidential",
    "is two weeks a real amount of time",
    "can a sharpie change the weather",
    "do gold toilets flush better",
  ];

  root.TJ_PHRASES = P;
  if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : globalThis);
