/*
 * TruthJeeves phrase bank.
 *
 * Used by the site: topics, nicknamePrefixes, didYouMean, ratings, knowTemplates,
 * peopleAlsoAsked, sponsors, keyhole. Full generated answers now come from
 * scripts.js, so openers, echoes, claims, tangents, sirStories, attacks, pivots,
 * closers and byType are no longer read (kept as a stash of lines to reuse).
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
    "Okay, quiet. Quiet, everybody. This is a very important question.",
    "You know, I was asked this by a beautiful family in Iowa. Great family. Nine kids. All of them love me.",
    "Some people would take a long time to answer this. Not me. I answer very fast. Fastest answerer in history.",
    "I'm not supposed to tell you this. My lawyers said, 'Sir, please, don't tell them.' I'm going to tell you.",
    "This question — I've had it in my mind for a long time. Long before you asked it. Years.",
    "Good question. Not a great question, but good. I'm going to make it a great question.",
    "I'll answer it, but first: the ratings for this website are through the roof. Through the roof!",
    "Let me tell you something that the radical left doesn't want you to hear.",
    "Who sent you? Doesn't matter. Great question. Fantastic.",
    "I could answer this in my sleep. And sometimes I do. Very productive sleeper.",
  ];

  P.echoes = [
    "You're asking me about {K}. Okay.",
    "“{Q}” — that's the question. That's what everybody wants to know.",
    "{Kc}. Let me tell you about {K}.",
    "{Kc}! Nobody knew {K} could be so complicated. I knew. But nobody else knew.",
    "“{Q}” Wow. Big question. Very big. Maybe the biggest question ever asked.",
    "{Kc}. I've been talking about {K} for years, and they laughed. They're not laughing now.",
    "So, {K}. Everybody's talking about {K}. I started that, by the way.",
    "{Kc}. They told me not to talk about {K}. I'm going to talk about {K}.",
    "“{Q}” I've heard this question a thousand times. Maybe a million.",
    "Ah, {K}. One of my favorite subjects. I have many favorite subjects. All of them, actually.",
    "{Kc}. Very hot topic. Very hot. People are going crazy over {K}.",
    "“{Q}” — the fake news would never ask that. Too smart for them.",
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
    "I wrote a book on {K}. Well, a chapter. Well, I mentioned it. But it was a beautiful mention.",
    "{Kc}? I own the best {K} in the world. Ask anybody. It's at one of my golf clubs.",
    "They used to call me the King of {Kc}. I'm not a king. But the {K} part is right.",
    "My father taught me everything about {K}. Great man. Fred. Very tough. He said, 'Donald, {K} is everything.'",
    "Before me, {K} was dying. Dead, almost. I brought {K} back. Biggest comeback since Lazarus. Maybe bigger.",
    "I'm a very big believer in {K}. Very big. Bigger than anybody. I believed in it before it was cool.",
    "I was the first person to say {K}. The first. Then everybody started saying it. Copycats.",
    "If {K} were a person, it would want to be me. That's how good I am at {K}.",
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
    "I drink a glass of water with one hand now. One hand. They made a big deal of it last time. Look at that. Steady as a rock.",
    "Toilets — you flush ten times, fifteen times. People are flushing all day. Then they tell me the water's being conserved. Where? In the toilet?",
    "Did you see the ballroom? Most beautiful ballroom. You could fit the old East Wing in it twice. People say, 'Where's the East Wing?' Don't worry about it.",
    "I golfed on Sunday, by the way. Shot a sixty-eight. Some people say that's not possible at my age. It's possible. I counted myself.",
    "The magnets on the ships — I said, 'Get rid of the magnets. Use steam.' Steam is very strong. Magnets, you drop a hammer, it's over.",
    "I've been to the Taj Mahal. My Taj Mahal, in Atlantic City. Beautiful. Then it closed. But it was beautiful.",
    "Somebody asked me about my weight. I said, 'Look at me. Do I look like a guy who's not in perfect shape?' Don't answer that.",
    "Hannibal Lecter. The late, great Hannibal Lecter. Wonderful man. Did you see the movie? I'm not going to tell you how it ends.",
    "Have you seen the Golden Dome? It's not built yet. But it's beautiful. Gold. Very shiny. The missiles see it and turn around.",
    "They put my name on the Kennedy Center. Well, not yet. But they should. Beautiful building. Better acoustics with my name on it.",
  ];

  P.sirStories = [
    "A man came up to me — big, strong guy, tough guy, never cried in his life — tears pouring down his face. He said, 'Sir, thank you for {K}.' I said, 'I know.'",
    "I had a farmer come up to me, beautiful farmer, hands like this. He said, 'Sir, nobody ever explained {K} the way you explain {K}.' True story.",
    "I got a call from a very important person — I won't say who, very important, a king maybe — and he said, 'Sir, how did you understand {K} so fast?' I said, 'It's a gift.'",
    "A great general — central casting, you've never seen a general like this — came up and said, 'Sir, we've never seen anything like it.' He was talking about {K}.",
    "A woman came up to me, she was crying, she said, 'Sir, you saved {K}.' She was crying. Everybody was crying. I almost cried. I didn't. But I almost did.",
    "A doctor — top doctor, best in the world — said to me, 'Sir, how do you know so much about {K}? Did you go to medical school?' I said, 'No, I just know.'",
    "A little boy came up to me — beautiful kid, eight years old — and he said, 'Sir, when I grow up, I want to know as much about {K} as you.' I said, 'Not possible, but try.'",
    "A trucker, big rig, tough guy, pulled over on the highway, got out, and said, 'Sir, I've been driving thirty years and nobody ever fixed {K} like you.' Then he saluted.",
    "The head of a very big country — I won't say which, very big — took me aside and said, 'Sir, how does America do {K} so well now?' I said, 'It's simple. Me.'",
    "A nurse came up to me, tears in her eyes, and said, 'Sir, my whole family talks about {K} at dinner because of you.' Beautiful family. Very loyal.",
    "A professor — Harvard, but a good one — said, 'Sir, you understand {K} better than our entire department.' I said, 'That's not hard. But thank you.'",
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
    "{N} called me last week. Begging. 'Sir, please, help me with {K}.' I said, 'You should have thought of that before.'",
    "The Democrats want to put a tax on {K}. A big tax. They tax everything. They'd tax the air if they could.",
    "Some people — {N}, for example — have been wrong about {K} every single time. Every time! It's almost impressive.",
    "I gave {N} a chance. One chance. Total failure. Couldn't do {K} if their life depended on it.",
    "The so-called fact checkers will say I'm wrong about {K}. Who checks the fact checkers? Me. I check them.",
    "If {N} had been in charge of {K}, we wouldn't even have {K}. It'd be gone. Ask the people of Ohio.",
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
    "Is that the answer? It's the answer. It's the only answer. Next.",
    "I'll have more to say at a later date. A beautiful date. Maybe a press conference. Big one.",
    "It's going to be fantastic. Better than fantastic. They'll need a new word for it. I'll make one up.",
    "We're going to take care of it. Very quickly. Very efficiently. Very beautifully. Probably in two weeks.",
    "I'm going to sign an executive order on it. Big signature. Sharpie. You'll see it on TV.",
    "And frankly, if you don't like the answer, ask the fake news. Then come back. I'll be here. Winning.",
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
    "Don't forget to tell your friends.",
    "Write that down. Frame it.",
    "Make it great again.",
    "Total exoneration.",
    "Very simple. Very beautiful.",
    "Nobody does it better.",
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
      "Is that even a question? Yes. Obviously yes. Everybody knows it's yes.",
      "No. And I'll tell you why: because I said so. That's a very good reason. The best reason.",
      "I would say yes. My lawyers would say don't say anything. So: yes, allegedly.",
    ],
    when: [
      "When? Two weeks. Maybe less. Some people say sooner. I think two weeks.",
      "Very soon. Sooner than anybody thinks. They'll be shocked at how soon.",
      "It already happened. You didn't see it because the fake news didn't cover it. They never cover the good stuff.",
      "Next week is infrastructure week, so after that. Definitely after that.",
      "Before the end of the year. Which year? A very good year. You'll know it when you see it.",
      "Right after the midterms. Or before. Very close to the midterms, either way.",
      "As soon as the fake news stops asking. So, never. But soon.",
    ],
    who: [
      "Who? Me. Honestly? It's me. A lot of people say it's me. I don't say it. They say it.",
      "The answer is me. And maybe a few other people, but mostly me. Ninety-nine percent me.",
      "I don't know him. Never met him. Maybe I took a picture with him once. Thousands of pictures, I take.",
      "Somebody very, very smart. Very good-looking. I think we both know who I'm talking about.",
      "Nobody knows who. I know. But I'm not allowed to say. Big secret. Huge.",
      "Whoever it is, they're a big fan of mine. They have to be. Everybody is.",
      "Some say it was Sleepy Joe. Some say the autopen. Very hard to tell them apart.",
    ],
    why: [
      "Why? Because they were very unfair. Very unfair to us. Nobody's been treated more unfairly. Nobody in history.",
      "Because it's rigged, folks. Totally rigged. Everybody knows it.",
      "Why? Because nobody did anything about it for thirty years. Thirty years! And then I came along.",
      "Because the people who were in charge were stupid people. Very stupid. Not smart like us.",
      "Why? Ask Obama. Ask Biden. Ask the autopen. They know why. They did it.",
      "Because the system was broken. Totally broken. Then I came along and broke it more — in a good way.",
      "Why? Nobody knows why. Scientists don't know. I know. But it's classified.",
    ],
    how: [
      "How? Very easily. You hire the best people — I only hire the best people — and the ones who aren't the best? 'You're fired!'",
      "You do it with tremendous energy. High energy. Not like the low-energy people. Sad people.",
      "Very simple. You make a deal. I make the best deals. I wrote the book on deals. Literally — bestseller.",
      "You do it bigly. That's how. Big, and then bigger. Then you put your name on it in gold letters.",
      "You put it on a big chart. A very big chart. Then you hold up the chart. That's how everything gets done.",
      "Executive order. You sign it, you hold it up, the cameras click. Done. Very simple.",
      "Step one, you say it's going to be beautiful. Step two, you say it was beautiful. There's no step three.",
    ],
    howmuch: [
      "Billions. Trillions, maybe. Some people say more. Nobody's ever seen numbers like this.",
      "More than anybody's ever had. Record numbers. They had to invent new numbers.",
      "A lot. A tremendous amount. Too much, some would say. Not me — I say it's never enough.",
      "Some people say it's a lot. I say it's a very fair price. Very fair. The fairest.",
      "Forty-seven. It's always forty-seven. Beautiful number.",
      "A trillion. Maybe two. They had to bring in extra accountants to count it.",
      "Less than the last guy. Much less. And it's better. Much better.",
    ],
    where: [
      "Where? Everybody knows where. Right here. America. The greatest place in the history of the world.",
      "Somewhere very beautiful. Like Mar-a-Lago. Beautiful place. You'd love it. Maybe you can't get in, but you'd love it.",
      "It's in the Gulf of America. Beautiful name. Very beautiful. I named it.",
      "Where? Not where the fake news says. They don't know geography. I know geography. Great geography.",
      "Palm Beach. Very exclusive. Right next to my club. You'll need a membership.",
      "In Greenland, probably. Big, beautiful place. We're looking at it very strongly.",
      "Behind the wall. The big, beautiful wall. That's where all the good stuff is.",
    ],
    what: [
      "What is it? It's the greatest thing you've never heard of. Until now. Because of me.",
      "It's very simple. It's a beautiful thing, and they tried to take it away from you. Not anymore.",
      "What it is — nobody really knows. I know. And I'll tell you, it's very big.",
      "It's like a tariff, but different. Very different. But also, a little bit like a tariff.",
      "It's a concept. A beautiful concept. Some say a concept of a plan.",
    ],
  };

  // ---- Topic-specific lines -------------------------------------------------
  P.topics = {
    food: {
      keys: ["food","eat","eating","pizza","burger","burgers","steak","cook","cooking","recipe","dinner","lunch","breakfast","restaurant","chicken","tacos","ice cream","dessert","cake","diet","hungry","salad","vegetable","vegetables","fries","mcdonalds","coffee","soda","drink","snack","meal","bacon","egg","eggs","cheese","sandwich","sushi","fruit","broccoli","kale"],
      lines: [
        "I like my steak well-done. With ketchup. The way God intended. The elites hate it. Too bad.",
        "Fast food is very clean. You know exactly what you're getting. I served hamburgers at the White House — piled to the ceiling. People loved it.",
        "Two scoops of ice cream. I get two scoops, everybody else gets one. That's the way it works, and that's the way it should work.",
        "I eat a very good diet. Very healthy. Big Macs, some Filet-O-Fish. The fish is very good for you. Some doctors say the best.",
        "Salad? I don't do salad. Have you ever seen a salad win anything? Name one salad that won something.",
        "Pizza — I eat it with a fork. People said, 'Sir, that's not how you eat pizza.' I said, 'It's how winners eat pizza.'",
        "Taco bowls. I love Hispanics, and I love the taco bowl at Trump Tower Grill. Best taco bowls. Made by Trump.",
      ],
    },
    money: {
      keys: ["money","rich","economy","stock","stocks","market","invest","investing","tax","taxes","price","prices","inflation","bank","dollar","dollars","job","jobs","salary","raise","pay","budget","debt","loan","billionaire","million","afford","expensive","cheap","save","saving","eggs"],
      lines: [
        "We had the greatest economy in the history of the world. The world! Then I left — boom. Now I'm back, and it's even greater.",
        "Tariffs. The most beautiful word in the dictionary. The other country pays. They pay! Don't ask me how.",
        "I'm really rich. I say that not to brag. Okay, a little to brag. But mostly as a fact.",
        "I've done bankruptcy four times. Very smart. Some of the smartest people in the world do it. It's called business.",
        "The stock market is up. When it's up, that's me. When it's down — that was somebody else. That's just how it works.",
        "Never pay full price. Never. I tell the contractor the work was bad. Even when it was beautiful. Especially then.",
        "Inflation is way down. Way down. If prices look high to you, look again. Look harder. They're down.",
      ],
    },
    health: {
      keys: ["health","healthy","doctor","doctors","sick","covid","virus","vaccine","medicine","hospital","exercise","workout","gym","sleep","tired","weight","fat","lose","cold","flu","pain","mental","therapy","stress","cancer","heart","diet","fitness"],
      lines: [
        "I'm in perfect health. The doctors say the best health of anybody who's ever held office. Possibly ever. Possibly in history.",
        "Exercise? I think the body is like a battery. You only have so much energy, and you use it up. That's why I don't exercise. Science.",
        "Nobody knew health care could be so complicated. Nobody. I knew. But nobody else.",
        "Someone asked me about the light, the disinfectant. I was being sarcastic. Very sarcastic. Don't do that, by the way. Don't.",
        "I get very little sleep. Four hours. Five, maybe. When you're this smart, the brain doesn't need it. Very special brain.",
        "My doctor wrote a letter. Beautiful letter. 'Astonishingly excellent' health. Those were his words. I helped a little with the words.",
        "I took a cognitive test. Aced it. Person, woman, man, camera, TV. You've never seen anyone do it like that.",
      ],
    },
    science: {
      keys: ["science","space","moon","mars","planet","planets","star","stars","rocket","nasa","physics","chemistry","biology","math","atom","universe","sun","eclipse","gravity","dinosaur","dinosaurs","evolution","experiment","scientist","alien","aliens","ufo"],
      lines: [
        "Space Force. My idea. Beautiful uniforms. Beautiful. People said 'Sir, that's genius.' And it was.",
        "I looked at the eclipse. Without the glasses. They said don't look. I looked. I'm fine. Totally fine.",
        "I have a natural instinct for science. My uncle was at MIT. Great genes. Very good genes.",
        "Why don't we just go straight to Mars? Why go to the moon first? I said it. Nobody had ever thought of it.",
        "Some people say the moon is part of Mars. I won't say who said it. Beautiful moon. Very red, Mars.",
        "Aliens. I've heard interesting things. Very interesting. I can't tell you. But you'd be very surprised. Very surprised.",
      ],
    },
    weather: {
      keys: ["weather","sky","cloud","clouds","climate","rain","snow","hurricane","hurricanes","storm","tornado","hot","temperature","warming","global","sunny","wind","flood","winter","summer","forecast","environment"],
      lines: [
        "Global warming. Very expensive hoax. It's freezing out! Where's the global warming? We could use a little.",
        "Hurricanes — I've been told some of the biggest, wettest ever seen. Biggest water, maybe ever. From the standpoint of water.",
        "I drew a little line on the map with a Sharpie. It was a beautiful line. The weather people got very upset. Very upset.",
        "The ocean's going to rise one eighth of an inch over the next four hundred years. You'll have more beachfront property. That's not so bad.",
        "Forests need raking. Finland rakes. Beautiful forests, no fires. I talked to the president of Finland. He didn't say that. But I think he'd agree.",
        "They say this was the hottest year ever. It was freezing at my rally. Freezing! Where was the hot year?",
      ],
    },
    sports: {
      keys: ["sport","sports","golf","football","basketball","baseball","soccer","hockey","nfl","nba","mlb","team","game","player","athlete","olympics","tennis","boxing","ufc","coach","win","winning","super bowl","championship","score","fight","wrestling"],
      lines: [
        "I'm a great golfer. Club champion. Many times. Many, many times. I don't cheat. Other people cheat. I don't need to.",
        "Football's gotten soft. Very soft. In the old days — boom — beautiful. Now? Flags everywhere.",
        "I could have played professional baseball. They told me. The scouts. I chose real estate. Baseball's loss.",
        "Winning. That's what it's all about. I win at everything. I've never lost. And when I did lose, it was rigged.",
        "I won the club championship again. Twenty-nine times. Maybe thirty. Some of them I won while I wasn't there. That's how good.",
        "The Super Bowl — I went. Big crowd. They cheered louder for me than the touchdown. Much louder. Ask anyone.",
      ],
    },
    love: {
      keys: ["love","date","dating","girlfriend","boyfriend","wife","husband","marriage","married","marry","relationship","crush","breakup","divorce","kiss","romance","wedding","partner","single","valentine","ex","flirt","heart"],
      lines: [
        "Love is very important. I've been married — a few times. Some would say I'm an expert. I'd say that too.",
        "Never apologize. Never. That's my advice on relationships. Also on everything.",
        "You've got to treat it like a deal. Love is a deal. The best relationships are the best deals. Mine are the best.",
        "They love me. Everybody loves me. My poll numbers on love are through the roof. Highest ever.",
        "I'm a very romantic guy. Very romantic. I bought a very big building once. Put her name on it. Well — my name. But she knew.",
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
        "The cyber is very important. I have people for the cyber. I don't touch the computer. Never. That's how you don't get hacked.",
        "I post on Truth Social. Best platform. Very successful. In a certain way. Most truthful social. It says so in the name.",
      ],
    },
    animals: {
      keys: ["dog","dogs","cat","cats","pet","pets","animal","animals","shark","sharks","bird","birds","horse","fish","bear","lion","tiger","snake","zoo","puppy","kitten","cow","pig","duck"],
      lines: [
        "Sharks. I'm not a fan of sharks. Not a big fan. I hope they're all doing well, but I'm not a fan.",
        "I don't have a dog. How would I look walking a dog on the White House lawn? Feels phony. Very phony.",
        "In Springfield, they're eating the dogs. They're eating the cats. They're eating the pets! That's what I heard on television.",
        "The windmills kill the birds. Thousands of birds. Beautiful bald eagles. Nobody talks about it. I talk about it.",
        "The bald eagle. Beautiful bird. Very American. I've been told it looks like me. A little. The hair is different.",
        "I don't like dogs very much. But I like dog people. Very loyal. Like a dog, actually.",
      ],
    },
    school: {
      keys: ["school","college","university","homework","teacher","teachers","test","exam","study","studying","grade","grades","class","student","students","learn","learning","education","degree","essay","harvard","math","reading","book","books","read"],
      lines: [
        "I went to the Wharton School. Very hard to get into. Super genius stuff. One of the hardest schools.",
        "I don't need to read a lot. I already know everything. I read the headlines. That's plenty. Very efficient.",
        "Teachers should be armed and very highly paid. Very highly. But mostly armed.",
        "My uncle taught at MIT for many years. I have great genes. I don't need to study. Nobody believes it.",
        "I would've been the best student in any school. Any school. They wanted me at Harvard. I said no. Too easy.",
        "I don't read much. I read the important things. Polls. Ratings. Things about me. Very educational.",
      ],
    },
    cars: {
      keys: ["car","cars","drive","driving","truck","trucks","electric","ev","tesla","gas","gasoline","boat","boats","plane","planes","airplane","train","trains","traffic","road","bike","bicycle","motorcycle","fly","flight","airport"],
      lines: [
        "Electric cars — you drive ninety miles, you need a charge. Where's the charge? Nobody knows where the charge is.",
        "The battery's in the boat, the boat's sinking — do I get electrocuted or do I jump to the shark? Electrocution. Every time.",
        "I have the most beautiful plane. Bigger than Air Force One, frankly. Gold seatbelts. Gold!",
        "Trains — high-speed rail. They spent billions. They built about two miles. Two miles! I could build it in a week.",
        "Air Force One — the new one — gold. A little gold. Some gold. Qatar sent it. Free. Beautiful plane.",
        "I'd love to drive again. They won't let me. I'm a very good driver. The Secret Service says, 'Sir, please, sit in the back.'",
      ],
    },
    work: {
      keys: ["work","boss","business","company","career","quit","fired","hire","hiring","interview","resume","office","manager","coworker","startup","entrepreneur","promotion","deal","deals","sell","selling","sales","negotiate","employee","ceo"],
      lines: [
        "'You're fired.' The two greatest words. People love it. They come up to me and say, 'Say it! Say it!'",
        "The Art of the Deal. Best-selling business book of all time. Second only to the Bible. Very close second.",
        "If you're going to be thinking anyway, you might as well think big. That's what I tell people. Think BIG.",
        "Never settle. Never apologize. Always say you won. That's business. That's the whole secret, and I'm giving it to you for free.",
        "I hired the best people. Then I fired them. Then they wrote books. Terrible books. I didn't read them. I heard they're terrible.",
        "Think big. Talk big. If someone says no, they didn't hear you. Say it bigger.",
      ],
    },
    history: {
      keys: ["history","president","presidents","lincoln","washington","ancient","king","queen","empire","revolution","founding","constitution","america","american","flag","country","world war","civil war"],
      lines: [
        "Abraham Lincoln — great guy. Great president. But I've done more than Lincoln, possibly. Many people say it.",
        "Frederick Douglass is an example of somebody who's done an amazing job and is being recognized more and more. I noticed.",
        "George Washington had a revolution. Very good revolution. They took over the airports. Beautiful.",
        "I'm the most presidential person ever, other than possibly the great Abe Lincoln. When he wore the hat, that's tough to beat.",
        "Andrew Jackson — great guy. Very tough. If he'd been around a little later, there wouldn't have been a Civil War. He was very angry. Nobody understood why.",
        "They want to take down the statues. Not on my watch. I like the statues. I'd like one. Big one. Bronze. Very handsome.",
      ],
    },
    law: {
      keys: ["law","lawyer","lawyers","court","judge","jail","prison","crime","criminal","police","cop","cops","sue","lawsuit","legal","illegal","trial","jury","arrest","guilty","innocent","ticket","indictment","rights"],
      lines: [
        "Total witch hunt. The greatest witch hunt in the history of our country. Maybe the world.",
        "LAW AND ORDER. That's what we need. Law and order. Except in very special circumstances. Mine.",
        "I've been sued more than anybody. And I win. I always win. And when I don't win, the judge was very unfair.",
        "I have the best lawyers. Well — I've had a lot of lawyers. Some of them were the best. Some, not so much.",
        "The judge — very biased judge. Very. I've never seen a judge so biased. Then I won the appeal. Then he was a great judge.",
        "Everybody's getting indicted except the people who should be indicted. That's what I say. Many people agree.",
      ],
    },
    music: {
      keys: ["music","song","songs","sing","singer","band","concert","movie","movies","film","tv","television","show","actor","actress","celebrity","famous","star","oscar","oscars","netflix","album","rap","dance","dancing","hollywood"],
      lines: [
        "I play YMCA at the rallies. People love it. They love the dance. I do the dance. Best dancer, some say.",
        "I was in Home Alone 2. Iconic scene. Probably the best part of the movie, if we're being honest.",
        "The Oscars — ratings way down. And what was that movie, from South Korea? What was that all about? Give me Gone With the Wind.",
        "I had the number one show on television. The Apprentice. Number one. Huge ratings. Bigger than anything.",
        "The Grammys — terrible ratings. Terrible. They didn't have me. If they had me, huge ratings.",
        "Hollywood used to love me. Star on the Walk of Fame. They keep trying to take it. It's still there. Very beautiful star.",
      ],
    },
    travel: {
      keys: ["travel","vacation","trip","visit","country","countries","city","cities","europe","canada","mexico","france","london","paris","greenland","beach","hotel","hotels","island","map","world","florida","new york","foreign","passport"],
      lines: [
        "Greenland. I'd like to buy it. Big, beautiful piece of land. Very strategic. Lots of ice. Very good ice.",
        "Canada — beautiful country. Great country. Would make a beautiful 51st state, by the way. Just saying.",
        "My hotels are the best hotels. Five stars. Seven stars, some say. They had to invent new stars.",
        "We renamed it the Gulf of America. Beautiful name. Everybody loves it. The maps people complained, but now they love it.",
        "Paris — I don't go to Paris anymore. Paris is not Paris. Florida is Paris now. Without the croissants.",
        "Scotland — my mother was born there. Beautiful country. I have golf courses there. And windmills, right off the course. Terrible.",
      ],
    },
    meaning: {
      keys: ["meaning","life","god","religion","religious","heaven","bible","church","soul","purpose","happiness","happy","sad","death","die","believe","truth","philosophy","why are we here","exist","existence","universe"],
      lines: [
        "The meaning of life is winning. And ratings. Mostly winning. But ratings are very important.",
        "I love the Bible. Two Corinthians. Great book. Very great book. Better than The Art of the Deal. Close, though.",
        "Happiness is when they say you can't, and then you do, and then you put your name on it in giant letters.",
        "Am I going to heaven? I think so. I've done a lot of good things. A lot. I don't think I'm going to heaven, but I'm hoping.",
        "I sell Bibles. God Bless the USA Bible. Very reasonably priced. Some say a very good deal for a Bible. Others say too much. I say it's a Bible.",
        "Happiness is a big crowd chanting your name. Try it. You'll love it. Very good for the soul.",
      ],
    },
    // ---- Controversial topics ------------------------------------------------
    // Rule of thumb: the joke lands on HIM (his boasts, contradictions,
    // reversals), not on the groups he talks about. Elections answers mock the
    // "rigged" routine but never give fake dates/rules for voting; the results
    // page also links real voting info for that topic.
    elections: {
      keys: ["election","elections","vote","voting","voter","voters","ballot","ballots","rigged","2020","2024","midterm","midterms","poll","polls","mail in","landslide","democracy","electoral","recount","voting machines"],
      lines: [
        "I won 2020. Bigly. Then I won 2024, which proves I won 2020. That's math. Very simple math.",
        "The midterms — I wasn't on the ballot. If I'm on the ballot? Landslide. Total landslide. Many people said, 'Sir, put your name on the ballot.'",
        "I'm absolutely willing to accept the results. Totally willing. Unless they're bad. Then it was the machines. Very bad machines.",
        "Mail-in ballots — you know where they go? Nobody knows. Some of them are probably in the river. Beautiful river, but still.",
        "When I win, it's the most secure election in history. When I don't win — rigged. That's not me saying it. That's the facts.",
        "Fox — I used to love Fox. Then the midterms. Fox bears responsibility. Fox has to look in the mirror.",
        "The polls say I'm up. The fake polls say I'm down. I only believe the polls that say I'm up. That's called being smart.",
      ],
    },
    immigration: {
      keys: ["immigration","immigrant","immigrants","border","wall","deport","deportation","deportations","migrant","migrants","citizenship","green card","gold card","visa","asylum","alligator alcatraz","illegal immigration","daca"],
      lines: [
        "The wall — big, beautiful wall. And Mexico paid for it. Well, they paid for it in a way. A very complicated way. Very hard to explain.",
        "We have the gold card now. Five million dollars, you get in. Very fair. If you're rich, you're welcome. That's the American dream.",
        "Alligator Alcatraz. Beautiful name. They sell the hats. Have you seen the hats? Very popular hats. Better than the building, maybe.",
        "I've been saying it since the escalator. The golden escalator. 2015. Very famous escalator. They should put it in a museum.",
        "Paint the wall black. In the sun, it gets very hot. You can fry an egg on it. I said that. People said, 'Sir, that's genius.'",
      ],
    },
    guns: {
      keys: ["gun","guns","second amendment","2nd amendment","nra","rifle","firearm","firearms","ar15","ar 15","bullet","bullets"],
      lines: [
        "I'm the best friend the Second Amendment has ever had. The NRA loves me. They give me plaques. Very big plaques.",
        "Take the guns first, go through due process second. I said that once. Then I unsaid it. Very powerful un-saying.",
        "If somebody had a gun — boom. Boom! Different story. Everybody should have one. Except at my rallies. At my rallies, no.",
        "I've been shot at. Shot! I put my fist up. Fight, fight, fight. Best photo ever taken, some say. Of anyone.",
      ],
    },
    abortion: {
      keys: ["abortion","roe","pro life","pro-life","pro choice","pro-choice","ivf","fertility","fertilization","reproductive"],
      lines: [
        "I'm the father of IVF. The fertilization president. I said it, and people said, 'Sir, that's a strange thing to say.' It's a beautiful thing to say.",
        "Everybody wanted it back to the states. Everybody. Democrats, Republicans, liberals, conservatives. All of them. I did that. Many people say only me.",
        "I've been on both sides of this. Both sides. That's called flexibility. Very important in a leader. Very flexible.",
        "I'm not going to tell you what I think. It's a very personal thing. Very personal. But you're going to love what I think.",
      ],
    },
    jan6: {
      keys: ["january 6","jan 6","january 6th","jan 6th","capitol","insurrection","riot","pardon","pardons","pardoned","j6","coup"],
      lines: [
        "It was a day of love. Beautiful day. People were peaceful. Very patriotic. They took some selfies. Some selfies with the furniture.",
        "I pardoned them. Very fast. First day. They were hostages. That's what I call them. Very unfairly treated, like me.",
        "I said peacefully and patriotically. Nobody talks about that. They only talk about the other two hundred things I said.",
        "Pardons are beautiful. You can pardon anybody. I can pardon me, probably. Many great lawyers say so. Not all of them, but many.",
      ],
    },
    russia: {
      keys: ["russia","russian","putin","ukraine","ukrainian","zelensky","zelenskyy","moscow","kremlin","nato"],
      lines: [
        "I said I'd end it in twenty-four hours. And I was being a little bit sarcastic. Twenty-four hours is a figure of speech. Like 'two weeks.'",
        "Putin is very smart. Very savvy. We get along. He called me, beautiful call. Then he bombed everybody. I was very disappointed. I've been disappointed many times.",
        "Zelensky — the greatest salesman. He comes in, walks out with billions. Wears the sweatshirt. I said, 'Get a suit.' Now he wears a suit.",
        "NATO — they weren't paying. Now they pay. Five percent! I did that. I told them, 'Pay up, or we'll see what happens.' They paid.",
      ],
    },
    china: {
      keys: ["china","chinese","xi","beijing","taiwan","tiktok ban","rare earth","rare earths"],
      lines: [
        "President Xi — great guy, tough guy. Very tough. We have a great relationship. Except when we don't. Then it's 145 percent.",
        "China's been ripping us off for years. Decades! Then I came along and they said, 'Uh oh, it's him.'",
        "I love China. I sell a lot to China. Buildings. Big buildings. They love my buildings. Very good tenants, actually.",
      ],
    },
    worldleaders: {
      keys: ["north korea","kim","kim jong un","rocket man","iran","israel","gaza","netanyahu","middle east","saudi","qatar","venezuela","maduro","cuba","syria","war","wars","peace deal","ceasefire"],
      lines: [
        "Kim Jong Un and I — we fell in love. Beautiful letters. Beautiful. I keep them in a box. Nobody's ever gotten letters like this.",
        "I ended eight wars in eight months. Eight! Some of them I didn't even know were wars. Nobody did. I ended them anyway.",
        "Iran — we obliterated it. Totally obliterated. The fake news said maybe not totally. It was totally. Obliterated is a beautiful word.",
        "Gaza could be the Riviera of the Middle East. I looked at it as a real estate person. Waterfront. Very good weather.",
        "Qatar gave us a plane. Beautiful plane. Free! Only a stupid person turns down a free plane. I'm not a stupid person.",
      ],
    },
    nobel: {
      keys: ["nobel","nobel prize","peace prize","nobel peace prize","peace","award","awards","trophy","prize","medal"],
      lines: [
        "I should've gotten the Nobel Peace Prize. Many times. Obama got it for nothing. Nothing! I ended eight wars. Maybe nine.",
        "They gave the Institute of Peace my name. Donald J. Trump Institute of Peace. Beautiful sign. Very big letters. Gold, almost.",
        "The Nobel committee — very political. I don't care about the Nobel. I don't care. But I should have it. I'm just saying.",
        "FIFA gave me a peace prize. A beautiful one. Very big. Bigger than the Nobel, frankly. Heavier. I lifted it. Very heavy.",
      ],
    },
    whitehouse: {
      keys: ["white house","ballroom","east wing","oval office","rose garden","renovation","gold","drapes","lincoln bedroom","air force one","mar a lago","mar-a-lago","golden dome"],
      lines: [
        "The ballroom. Most beautiful ballroom in the world. Bigger than they said. The East Wing? It was small. Very small, honestly. Nobody's going to miss it.",
        "I put gold in the Oval Office. Real gold. Twenty-four karat. Some people say it looks like a casino. Casinos are very beautiful.",
        "The Rose Garden — the grass was always wet. Women in high heels, they'd sink. So we paved it. Now it's beautiful. You can have a party.",
        "The Lincoln bathroom — it was terrible. Art deco green tile. Totally inappropriate for the Lincoln era. Now it's marble. Lincoln would love it.",
        "Golden Dome. Like Israel has, but gold. Gold is better. Everybody knows that.",
      ],
    },
    thirdterm: {
      keys: ["third term","2028","run again","term limit","term limits","4 more years","four more years","next president","successor","king"],
      lines: [
        "I'm not allowed to run. It's too bad. It's too bad. But we have the hats. Trump 2028. Beautiful hats. People love them. I'm just selling hats.",
        "I'm not a king. A king wouldn't have to deal with the fake news. I deal with them every day. A king would have it easier.",
        "Some people say third term. I don't say it. They say it. Big crowds, they chant it. What am I supposed to do, tell them to stop?",
        "Four more years. Maybe eight. Maybe we'll see. Many great lawyers are looking at it. Very strongly.",
      ],
    },
    rivals: {
      keys: ["biden","joe biden","kamala","harris","obama","hillary","clinton","newsom","pelosi","schiff","aoc","bernie","democrat","democrats","liberal","liberals","the left","marjorie","mtg","desantis","musk","elon","doge","autopen"],
      lines: [
        "Sleepy Joe. Couldn't find his way off a stage. And the autopen! The autopen signed everything. The autopen was the president. I don't use an autopen. I use a Sharpie. Very strong.",
        "Kamala — Comrade Kamala. She laughs like a crazy person. Ha-ha-ha! You can tell a lot about a person by the laugh. My laugh? Very beautiful. I don't laugh much.",
        "Elon — great guy. Then not so great. Then great again. It changes. Very hard to keep track. He had DOGE. Very good dog. I mean, a very good department.",
        "Obama got the Nobel Prize for nothing. Nothing! Eight seconds into office, they handed it to him. I ended eight wars. You do the math.",
        "Newscum — I mean Newsom. Gavin. Very slick hair. Too much gel. I don't use gel. I use the hairspray. Very strong.",
        "The Democrats are the party of hate. They hate everything. They hate me most of all. I'm very easy to love. You'd think so.",
      ],
    },
    epstein: {
      keys: ["epstein","epstein files","client list"],
      lines: [
        "Are people still talking about that guy? It's boring. Very boring. Talk about something else. Talk about the ballroom.",
        "It's a hoax. A Democrat hoax. The Epstein hoax. Every time I do something great, they say 'files.' Files, files, files.",
        "I barely knew him. I knew him a long time ago. Everybody in Palm Beach knew him. I kicked him out of the club. I'm a very good kicker-outer.",
      ],
    },
    crypto: {
      keys: ["crypto","bitcoin","memecoin","meme coin","trump coin","$trump","coin","coins","nft","nfts","blockchain","stablecoin"],
      lines: [
        "I had a coin. The Trump coin. Beautiful coin. Some people bought it at the top. That's their problem. I had a beautiful dinner with them.",
        "America is the crypto capital of the planet now. I didn't know what crypto was. Now I'm the king of it. Not the king. The president. Of crypto.",
        "NFTs — trading cards. Me as a superhero. Me as an astronaut. Very good likeness. Better than real life, some say. Not possible, but some say.",
      ],
    },
    media: {
      keys: ["news","media","journalist","journalists","reporter","reporters","cnn","msnbc","fox","fox news","new york times","nyt","60 minutes","fake news","late night","kimmel","colbert","snl"],
      lines: [
        "Fake news. Enemy of the people. I sue them. They pay. Big money. Then I say, 'Thank you,' and I sue them again.",
        "The failing New York Times. They've been failing for years. Very strange. They keep failing and they're still there. Failing very slowly.",
        "Late night hosts — no talent. No ratings. They get canceled. Then I say, 'I told you.' I always tell you.",
        "CNN — Clinton News Network. Terrible ratings. I watch it all day. Terrible. I can't stop watching.",
      ],
    },
    tariffs: {
      keys: ["tariff","tariffs","trade war","trade deal","trade deals","liberation day","taco","import","imports","export","exports","made in america"],
      lines: [
        "Liberation Day! Beautiful day. I held up the big chart. Very big chart. The countries called me, they said, 'Sir, please, sir.' They were kissing my — well, I won't say.",
        "TACO? I don't know what that means. I've never heard of it. Is it a food? I love tacos. Next question.",
        "The other country pays the tariff. They pay. Some economists say we pay. Those economists are not very smart. Very low-IQ economists.",
        "Tariffs are the most beautiful word in the dictionary. Then 'love.' Then 'Trump.' Maybe 'Trump' is second.",
      ],
    },
    family: {
      keys: ["kid","kids","child","children","son","daughter","mom","mother","dad","father","parent","parents","family","brother","sister","baby","grandma","grandpa","teenager","toddler","in-laws","cousin","aunt","uncle"],
      lines: [
        "My kids — great kids. Executive vice presidents, all of them. Very young titles. Very good titles. Nepotism? No. Talent. Runs in the family.",
        "My father, Fred, gave me a small loan. A million dollars. Very small. That's family. That's what family does.",
        "I never changed a diaper. Not once. I love my kids very much. But I'm not a diaper guy. Never claimed to be.",
        "Thanksgiving at Mar-a-Lago — very big dinner. Nobody talks politics. Except me. And everybody agrees with me.",
        "My uncle — great professor at MIT. Very smart. That's where I get it. Genes. Some people have bad genes. I have great genes.",
      ],
    },
    holidays: {
      keys: ["christmas","thanksgiving","halloween","easter","birthday","holiday","holidays","new year","new years","valentines","fourth of july","july 4th","gift","gifts","present","presents","santa","turkey","costume"],
      lines: [
        "Merry Christmas. You can say it again. Before me, nobody could say it. Now everybody says it. I did that.",
        "I pardon the turkey every year. Two turkeys. Very good at pardoning. Turkeys love me. The ones I pardon.",
        "My birthday — they had a parade. Tanks, everything. Beautiful parade. Some people said it was for the Army. It was also for the Army.",
        "Halloween — people dress up as me. Millions of people. Most popular costume. The hair is very hard to get right. Nobody gets it right.",
        "The best gift? Anything gold. With your name on it. Very personal. Very thoughtful.",
      ],
    },
    home: {
      keys: ["house","home","apartment","lawn","yard","grass","garden","clean","cleaning","chores","dishes","dishwasher","laundry","toilet","shower","kitchen","bathroom","bedroom","furniture","decorate","rent","landlord","roommate","neighbor","neighbors","moving"],
      lines: [
        "Dishwashers — you press the button ten times. Twelve times. The dishes come out dirty. I fixed it. Executive order. Beautiful dishes now.",
        "My homes — gold, marble, chandeliers. People walk in and say, 'Sir, it looks like Versailles.' I say, 'Better. Versailles doesn't have my name on it.'",
        "I've never cleaned anything. Never. That's not me bragging. It's a fact. Some people clean. I build.",
        "Toilets — ten flushes. Fifteen. Then they say we're saving water. We're not saving water. We're flushing it. Over and over.",
        "Gold. Put gold on everything. Faucets, doorknobs, ceilings. It's not tacky. It's beautiful. Ask any king.",
      ],
    },
    fashion: {
      keys: ["clothes","clothing","fashion","outfit","wear","wearing","suit","suits","tie","ties","shoes","sneakers","hat","hats","dress","style","jeans","jacket","makeup","tan","shirt"],
      lines: [
        "My ties are long. Very long. Some people say too long. It's a very slimming look. The best tailors in the world agree.",
        "I sell sneakers. Gold sneakers. Never Surrender. Sold out in minutes. People said, 'Sir, do you even wear sneakers?' I don't. But they're beautiful.",
        "The red hat. Most famous hat in history. More famous than the Pope's hat. I'm not saying that to be disrespectful. It's just more famous.",
        "Zelensky came in a sweatshirt. I said, 'Get a suit.' Now he wears a suit. That's leadership. Fashion leadership.",
        "The light bulbs make me look orange. It's the bulbs. It's not the tan. I don't tan. I glow, a little. Very natural glow.",
      ],
    },
    games: {
      keys: ["video game","video games","videogame","gaming","gamer","fortnite","minecraft","xbox","playstation","nintendo","roblox","chess","poker","cards","board game","monopoly","puzzle","twitch","streamer"],
      lines: [
        "I had a board game once. Trump: The Game. Beautiful box. Very exciting. You make deals, you get rich. It's basically my life. In a box.",
        "The streamers love me. I went on with some of them. Biggest numbers they ever had. They said, 'Sir, chat is going crazy.' I don't know what chat is.",
        "I'm very good at games. I've never lost a game. The ones I lost were rigged. Monopoly is rigged, by the way. Look into it.",
        "Chess — I'd be very good at chess. Grandmaster, probably. I play four-dimensional chess. Everybody else plays checkers.",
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
    "{Q} (perfect question, like the phone call)",
    "{Q} in two weeks",
    "{Q}, but bigger",
    "{Q} — total exoneration",
  ];

  P.ratings = [
    "★★★★★ The best answer. Maybe ever.",
    "★★★★★ Many people are saying it's a perfect answer.",
    "★★★★★ Rated #1 by the people. Not by the fake news.",
    "★★★★★★ Six stars. We had to add a star.",
    "★★★★★ A perfect answer. Like the phone call.",
    "★★★★★ Approved by many top experts. Kings. Very top.",
    "★★★★★ Ten out of ten. Eleven, some say.",
    "★★★★★ Total exoneration. Five stars.",
    "★★★★★ Biggest answer ever answered.",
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
    { before: "Should I put my name on", options: ["my house","a steak","a water bottle","the moon","my dog"], after: "in gold letters?" },
    { before: "Can a Sharpie change", options: ["the weather","a hurricane","the map","my grades","the election"], after: "?" },
    { before: "Who gave the most beautiful", options: ["speech","letter","phone call","handshake","ballroom"], after: "of all time?" },
    { before: "How many scoops of", options: ["ice cream","ketchup","Diet Coke","tariffs"], after: "is presidential?" },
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
    "Did you win the 2020 election?",
    "Are you running in 2028?",
    "Should you get the Nobel Peace Prize?",
    "What happened to the East Wing?",
    "What are the Epstein files?",
    "Can you end a war in 24 hours?",
    "What is TACO?",
    "Is Elon your friend?",
    "Why did Republicans lose the midterms?",
    "Are you a king?",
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
    { title: "Two Weeks™ Project Management", url: "twoweeks.example", text: "Every deadline: two weeks. Forever." },
    { title: "Golden Escalator Rentals", url: "comedowntheescalator.example", text: "Make an entrance. Announce anything." },
    { title: "Long Tie Outlet", url: "longerties.example", text: "Below the belt. Way below. Very slimming." },
    { title: "Sharpie Hurricane Insurance", url: "redrawthemap.example", text: "Storm coming? Just draw a new line." },
    { title: "Nickname Generator Pro", url: "lowenergy.example", text: "Destroy rivals in one word. Sad!" },
    { title: "Mugshot Mugs", url: "mugshotmugs.example", text: "The most famous face in coffee. Ironic!" },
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
    "how many wars is eight wars",
    "where did the east wing go",
    "can i buy a trump 2028 hat legally",
    "is the autopen still president",
    "who gets the gold card",
    "what did kim write in the letters",
    "how many flushes is normal",
    "can i get a gold card for my dog",
    "is the ballroom bigger than my house",
    "how to hold a water glass with one hand",
    "why do dishwashers need ten presses",
    "is two scoops legally binding",
    "what is four dimensional chess",
    "can you trademark a hand gesture",
    "how long should a tie be",
    "is the golden dome visible from space",
    "do streamers know what chat is",
    "how to rake a forest",
  ];

  root.TJ_PHRASES = P;
  if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : globalThis);
