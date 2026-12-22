/*
 * Mini-scripts: whole answers with a few blanks, used when nothing in
 * js/answers/ matches the question. Each one takes a position, tells one story,
 * and comes back around at the end. ADD MORE HERE: same shape every time.
 *
 *   { t: "should how",   // question types it fits (see parse.js)
 *     c: "food",         // optional: only for this category of subject
 *     yes: true,         // optional: it tells them to go ahead (skipped for risky questions)
 *     a: `Paragraph one.\n\nParagraph two.` }
 *
 * Blanks. A script is only used if every blank it has can be filled:
 *   {S} subject: "your sink", "birds"     {K} without the "your/the": "sink"
 *   {V} action: "fix your sink"           {VING} "fixing your sink"
 *   {CLAIM} "birds have feelings"         {NOTCLAIM} "birds don't have feelings"
 *   {MYV} {THEIRV} same action for him or for others: "fix my sink", "fix their sink"
 *   {KS} always plural: "your cat" gives "cats"
 *   {A} {B} the two choices: "a boat"     {A2} {B2} on second mention: "the boat"
 *   {L} place name
 *   {ADJ} "tall"   {DID} "invented"   {EVENT} "the Super Bowl"   {TOLD} what they told you
 *   Add ^ to capitalize: {S^}, {CLAIM^}
 *
 * Grammar. {plural|singular} agrees with the subject: "{S^} {are|is} trouble."
 * {them~it} is the same for pronouns, where a person counts as "them":
 * "I've seen {them~it}. {They're~It's} terrific."
 *
 * Variety. [[one||two||three]] picks one at random.
 */
(function (root) {
  root.TJ_SCRIPTS = [

  // ===== Should I... ==========================================================
  { t: "should", yes: true, a: `{VING^}. I love it. I would've done it already. I would've done it yesterday, on television.

You know what people do? They make a list. Pros on one side, cons on the other. I never made a list in my life. You know who makes lists? People who never {THEIRV}.

And if it goes wrong, and it could go very wrong, you say it was somebody else's idea. You look around the room and you pick a person. I always keep a person in the room.

So yes. {V^}. And tell everybody I said so. If it works.` },

  { t: "should", a: `No. Don't {V}. I knew a guy who did. [[Rich guy, big house, beautiful head of hair.||Terrific guy. Owned half of Tampa.||Smart guy, boats, two boats.]] Everybody loved him.

I told him, "Don't do it." He did it. Now you ask about him at the club and people look at the floor.

They said, "Sir, do you feel bad?" Why would I feel bad? I told him not to! There's a tape. There's always a tape.

So don't {V}. Unless you already did. Then it was a brilliant move, and you never say otherwise.` },

  { t: "should", yes: true, a: `First mistake: you told people you wanted to {V}. Now they know. You never let them know. That's page one of the book.

Here's how it's done. You go around saying you'd never {V}. Not in a million years. You make a face, like you smelled something. I do a very good face.

Within a week they're begging you. "Please, you have to {V}, we'll do anything." And you sigh. Big sigh. And you do it, as a favor. I got a hotel that way.

So yes, do it. But look miserable about it.` },

  { t: "should cani", a: `We'll have a decision on that in two weeks.

People say, "Sir, why always two weeks?" Because one week, they remember you said it. Three weeks, they get suspicious. Two weeks is perfect. The health care plan has been two weeks away for years, and it's never been closer.

In the meantime, tell people it's under review. "Will you {V}?" "It's under very strong review." They'll respect that. They'll think there's a committee.

So ask me again in two weeks. Make it three. I'm golfing.` },

  // ===== Can I... / What should I... ==========================================
  { t: "cani", a: `Can you {V}? The lawyers will say no. That's all they know how to say. I've had lawyers say no to me in elevators.

So I don't ask "can I." I ask, "Who's going to stop me?" And you'd be amazed. They look at each other. It turns out it was nobody's job.

Then one of them finds a rule. There's always a guy who finds a rule. Very thin guy. He's no longer with us. He's fine, he works at a bank.

So can you? Look around. If you don't see the thin guy, that's your answer.` },

  { t: "whatshould", a: `What should you {V}? The biggest one they have. I don't even need to see the others.

People go in and they say, "What's good? What do you recommend?" Never ask that. Now they know you don't know. You point at the biggest one and you say, "That one," and you don't blink.

I did it once and it turned out I was pointing at a door. I bought the door. It's a great door. Very heavy.

So: the biggest one. In gold, if it comes in gold. Ask if it comes in gold.` },

  { t: "whatshould", a: `I'd look at what everybody else is doing, and then I'd ask what they paid.

Most people can't make a decision. They stand there. I've seen men stand in front of a refrigerator for ten minutes with the door open. Letting the cold out! I decide before I open the door. Sometimes I'm wrong and it's the closet. I still commit.

So pick the first thing you thought of. You had it before you typed the question. You just wanted somebody important to say it was okay.

It's okay.` },

  // ===== X or Y ===============================================================
  { t: "versus", a: `{A^} or {B}. They always give you two choices. Who decided it was two?

I looked at both, very hard. {A^}, terrific. {B^}, also terrific, a little needy. And I said, "I'll take both." The whole room went quiet. Nobody had ever thought of it. You can just take both and argue about the bill later.

But if you're making me pick: {A2}. You said it first. The one you say first is the one you want. That's psychology. I never studied it, I just have it.

If it doesn't work out, I said {B2}. Remember that. I said {B2} the whole time.` },

  { t: "versus", a: `{B2^}. Easy.

The fake news will want a reason, so here's a reason. Nobody brings up {B} unless they're worried about {B}. They compare every president to me. You think I'm insulted? When they have to compare you to somebody, that somebody is winning.

{A2^} had a good run. I'd do a nice ceremony. Small plaque, some sandwiches.

Unless {A2} says something nice about me tonight. Then it's {A2}, and it was never close.` },

  { t: "versus", a: `I'd put them both in the boardroom. {A^} on the left, {B} on the right. Bad lighting. I like bad lighting for this.

I'd say to {A2}, "Why should you stay?" And I wouldn't listen, I never listen to that part, I'm watching the hands. Then I'd look at {B2}. Long pause. We used to go to commercial right there. Huge pause.

And then I point. "{A2^}, you're fired."

So {B2}. Until the ratings dip. Then we bring back {A2} for the All-Star season, and everybody cries.` },

  // ===== How do I... ==========================================================
  { t: "how cook", a: `You don't {V}. You have a guy {V}. I have a guy for everything. I have a guy who finds the guys.

So the guy comes in, he looks around, he sucks his teeth. They all suck their teeth. He says, "It's going to be four thousand dollars." And you say, "This is terrible work, I'm not paying for this." He hasn't started yet. Doesn't matter. Now you're negotiating.

He finishes. You shake his hand, very long handshake, you pull him in a little, and you tell everybody you did it yourself.

And you did. You hired the guy.` },

  { t: "how cook", a: `Three steps. The experts will tell you it's twelve. They get paid by the step.

Step one, you announce it. "I'm going to {MYV}, and it'll be the best anybody's ever seen." Flags behind you. Lots of flags. Step two, you blame whoever had it before you. They left you a mess. You wouldn't believe the mess.

Step three, and this is where people blow it, you say it's finished and you leave. You don't go back and check. I've never once gone back and checked.

Somebody will ask, "But did you actually {V}?" Nasty question. Point at the flags.` },

  { t: "how cook", a: `Nobody ever taught me to {MYV}. I walked in, I looked at it, and I just knew. My uncle was at MIT. It gets in the blood.

There was an expert there, thirty years in the business. He watched me for maybe a minute. He put down his bag and went home to his wife. He sells boats now. Happier, I'm told.

The whole trick is confidence. {VING^} is ninety percent confidence and ten percent not reading the instructions. They come in nine languages, the instructions, and not one of them says "believe in yourself."

So go do it. And if there's anything left over at the end, that was extra. They always give you extra.` },

  { t: "cook", c: "food", a: `You pick up the phone, and you order it. That's how.

People want to {THEIRV} from scratch. Why? Somebody already did scratch. I had the football team over to the White House, the chef was out, and I got a thousand hamburgers. Silver trays, candles. They'd never seen anything like it. One kid had five.

But if you insist: high heat, no vegetables, and you cook it until nobody can tell what it was. Then ketchup. Ketchup covers a lot. It's the pardon of the condiments.

And if it's bad, you served it on silver. They'll remember the silver.` },

  { t: "how", c: "person", a: `You start by saying something nice. "You look terrific. Have you lost weight?" Always open with that. Even on the phone.

Then you say nothing. Total silence. People can't take it. I did it to a banker once and he knocked two points off the loan just so somebody would be talking.

That's how you {V}. You're nice, you're quiet, and then you leave first. The one who leaves first won. I've left dinners before the food came. Tremendous victories. Very hungry.

Try it on {S}. And tell {them~it} I said {they look~it looks} terrific.` },

  // ===== How does it work =====================================================
  { t: "howworks", a: `Nobody knows. I asked. I had the top people in, the number one {K} people in the world, and I said, "Okay, how?"

They started with a diagram. Arrows everywhere. Forty minutes. I said, "Shorter." They got it down to twenty. I said, "One word." And everybody froze, except one fellow in the back, very quiet, bad suit. He said, "Energy." I said, "You're running the department."

So it's energy. It goes in one side and comes out the other. You don't want to be standing in the middle.

And don't get {them~it} wet. I don't know what happens. The bad suit guy just said, "Don't." Best briefing I ever had.` },

  { t: "howworks", a: `Better than {they~it} did under Biden, I'll tell you that.

It's actually very simple. There's a part you can see and a part you can't see. The part you can't see does everything. The part you can see goes to the parties. I've run whole companies like that.

They wanted to show me the part you can't see. I said, "No. Then it's a part you can see. Then who's doing the work?" They had to sit down. Nobody had ever put it to them like that.

So that's how. And if {S} ever {stop|stops}, hit the side. Not hard. Presidential.` },

  // ===== Pests ================================================================
  { t: "pest", a: `{S^}. They're coming in, folks. Under the door, through the kitchen, and nobody's checking. Nobody! They're not sending their best.

You need a wall. A small one. People laughed at me about the wall, and now they all want one, they just call it something else. "Weather stripping." It's a wall. And who's going to pay for it? {S^}.

We had {them~it} at the club once. I went down there personally. I said, "This is a private club. The initiation fee is two hundred thousand dollars." Gone by morning. They couldn't get the financing.

So: wall, then membership fee. If you still see {them~it} after that, congratulations. Those are members.` },

  { t: "pest", a: `I'd make a deal. Everybody goes right to the spray. Spray, spray, spray. Nobody ever tries talking.

You sit down across from {them~it}. You say, "What do you want?" And it's crumbs. It's always crumbs. You're losing the whole kitchen over crumbs! So you give up the garage. You never liked the garage.

They'll break the deal. They always break it. By Thursday they're in the pantry. That's fine, because now you're the reasonable one, and everybody saw it.

Then you use the spray.` },

  // ===== Who invented / built / wrote =========================================
  { t: "invented", a: `They'll give you one name. One guy, alone in a little room, with a beard. They've always got a beard. I don't buy it.

Here's what really happened. Somebody {DID} {S}, and he was so excited he showed a friend. And the friend had a better lawyer. That's most of history right there. People say, "Who was the genius?" I say, "Who was the lawyer?"

I feel bad for the first guy. Not that bad. He should've put his name on it. I put my name on everything. Steaks, water, a building I don't even own.

If it had been me, you wouldn't have to ask who {DID} {S}. You'd look up, and there it is. Gold letters. You can see it from the bridge.` },

  { t: "invented", a: `Not Obama. Let's get that out of the way, because he'll tell you it was.

I looked into it. I had a man look into it. He came back with a folder, very thick, and I said, "Just the name." He gave me the name. I'd never heard of the guy. And I said, "If he {DID} something that good, how come I've never been to his building?" He had no building. Sad.

You do something like that, you need a building. You need a jingle. This fellow had {S}, the whole thing, right there in his hand, and he died with a library named after him. A small one.

So I know who it was, and out of respect, I'm not going to embarrass him.` },

  // ===== How tall / old / far / heavy =========================================
  { t: "measure", a: `Very {ADJ}. But not as {ADJ} as they tell you, and this is a subject I know.

Trump Tower has fifty-eight floors. You get in the elevator, the top button says sixty-eight. I skipped ten. Just skipped them! For years, nobody said a word. People got off on the sixty-eighth floor and said, "What a view." It was the fifty-eighth. Same view.

So when they give me a number for {S}, I say, "Who did the counting?" And it's always somebody from the {K} side. Of course it is. I'd have done the same thing.

Take whatever number they give you and knock off ten. Unless you're selling. Then it's fine.` },

  { t: "measure", a: `I'm going to say forty.

They'll say, "Forty what?" That's how you spot a loser. A winner hears forty and says, "Wow." You put a unit on it, now they can check. I never put a unit on anything.

I said it to a reporter once, "Forty," and she wrote it down and it was in the paper the next day. Now it's a source. That's how all of science works, by the way. Somebody said it first with a good tie on.

So {S}: forty. And if a guy with a tape measure comes around, {S} {were|was} having an off day.` },

  // ===== How much / how many ==================================================
  { t: "cost", a: `Too much. I don't even know the number yet and it's too much.

Never ask what something costs. You ask, and you see their eyes go up to the ceiling. They're making it up! You say, "I'll give you half," and you start walking. Slowly. You want to be easy to catch.

I've walked out of places where I really wanted the thing. I've walked around the block four times. It was raining once. The guy never came out. But he thought about it. I know he thought about it.

So for {S}, offer half, and bring an umbrella.` },

  { t: "howmany", a: `It looked like a million and a half to me.

I was standing right there. {K^} as far as you could see, all the way back to the Washington Monument. Then the fake news puts out a picture, and there's nothing there. Big empty lawn. They took it early! {K^} hadn't even parked yet.

So I called up the parks people and I said, "Find a better picture." And they found one. Little bit of cropping. Beautiful.

A million and a half. And if you count and you get a smaller number, you're standing in the wrong place.` },

  { t: "howmany", a: `One more than the other guy. That's the only number that matters.

People get hung up on it. "Is it six? Is it nine?" I had an accountant like that. Every day with the numbers. I said, "What do you want it to be?" And he got very quiet, and then he got very good at his job.

So here's what you do. Find out what the other guy has. Add one. Then tell people it was double.

They'll round it up for you. People are wonderful that way.` },

  // ===== Will they win ========================================================
  { t: "willwin", a: `{S^}. They call me. They say, "Sir, are we going to win it this year?" I say, "Did you win last year?" They say, "No, sir." I say, "Did you say you won?" And there's this long silence on the phone.

That's the whole problem right there. Beautiful stadium, great fans, and nobody in the building willing to just say it.

You don't need the most points. It helps. But I've seen teams with fewer points walk off like champions, and teams with more points crying, big strong guys, covered in confetti. Terrible look.

So will they win {EVENT}? If they do, I called it. If they don't, it was rigged, and I called that too.` },

  { t: "willwin", a: `I never bet against {S}. I never bet on {them~it} either. I stand near the winner at the end. Very good spot. You're in all the pictures.

I had a friend, a big gambler, who loved {S}. Loved {them~it}. Every year he says, "This is the one." Every year! He's got a smaller house every time I visit. Lovely little place now. You can touch both walls.

But I like the feeling this year. Good energy. I looked at the schedule, I didn't understand it, and I nodded.

So yes on {EVENT}. Tell my friend. Actually, don't tell my friend.` },

  { t: "whowin", a: `I know who. I've known since the summer. I can't say, because the last time I said, the odds changed, and a lot of people in Las Vegas were very upset with me. Big people. Rings.

I'll give you a hint. Watch who's sweating. The winner's never the one sweating. I don't sweat. I've got a condition, it's called winning.

And when it's over, whoever it is will thank their coach, their mother and God. In that order, usually. Nobody thanks me. I turned the TV on. You think that's nothing?

So write down a name, put it in an envelope, and mail it to me. If you're right, I'll say we talked.` },

  // ===== Yes or no ============================================================
  { t: "yesno", a: `Yes. {CLAIM^}. I've been saying it for years, and when I started saying it, people laughed.

The first person I told was a waiter. I said, "{CLAIM^}." He wrote it down. I said, "Why are you writing?" He said, "Sir, I thought that was the order." Nice kid. He runs a bank now.

Then a big study comes out. Eleven million dollars, taxpayer money, three years, all these professors. You know what it says on the last page? {CLAIM^}. I would've told them for five.

So yes. And they still owe me the five.` },

  { t: "yesno", a: `No. And I could tell you wanted it to be yes. I could hear it in the typing.

Somebody told you {CLAIM}, right? It was a cousin. It's always a cousin. Everybody's got one, he knows things, he's got a truck full of pamphlets. I've got one too. We put him at the far table.

I had it checked anyway, because I'm fair. My guy was gone two days. He came back, sat down, took off his glasses, and said, "Sir, {NOTCLAIM}." You could've heard a pin drop. Somebody dropped a pin. We heard it.

So no. Break it to your cousin gently. He's got a lot riding on this.` },

  { t: "yesno", a: `We took a poll on this. The question was, "Do you agree that {CLAIM}?" Ninety-four percent said yes. The other six percent couldn't find the button.

Then the fake news does its own poll, same question, and they get thirty-one. You know how? They asked people who'd thought about it. You can't do that! You've got to get them while they're parking.

So officially, {CLAIM}. It's settled. I had it printed on a card.

And if it turns out {NOTCLAIM}, there's something on the back of the card. We printed both sides. I always print both sides.` },

  { t: "yesno", c: "person", a: `I'm not going to say it. A lot of people would say {CLAIM}. I would never say that. I think it would be a terrible thing to say, that {CLAIM}, so I refuse to say it, and I hope nobody ever writes down that I said {CLAIM}.

Have I heard it? I've heard it. I heard it from you, just now. You're the source! That's how it works. Now I can say, "Many people are saying."

I had somebody like that in the building once. We gave them a very big title and a very small office, and there was no phone in the office. They were with us for eleven years.

So on the record, no comment about {S}. Off the record, you wouldn't have typed it if you didn't already know.` },

  { t: "yesno why", c: "animal", a: `I had one look at me once. Fourteenth hole. It just stood there and stared. I said, "Do you know who I am?" Nothing. Not even a nod. I had the Secret Service ask. Same thing.

That's the problem with {KS}. No loyalty, no manners, and they don't vote, which is a waste, because there are a lot of them out there.

Now you tell me {CLAIM}. Maybe. Maybe so. But it never came up. We were standing there for ten minutes, just the two of us, plenty of time to say something.

I ended up taking a drop. The ball was fine. I didn't like the way it was looking at me.` },

  { t: "yesno whatis opinion", c: "sky", a: `I've looked right at {S}. They tell you not to look at things. I look.

Everybody in the science business wants to talk about how far away everything is. "Sir, it's millions of miles." Okay, so who's checking? You could tell me anything! You could tell me it's a lamp. I'd have no way of knowing, and neither would you.

So we started the Space Force. Beautiful uniforms. I said, "Go up there and find out about {S}." They said, "Sir, it's going to take some time." I said, "Do you have the uniforms?" They said yes. I said, "Then we're halfway there."

We'll know in two weeks. The hats came out great.` },

  { t: "yesno", c: "person", a: `Ask me what the test is. The test is lunch.

You take {S} to lunch and you watch what happens with the bread. Do they offer you the bread? Do they take the good piece? I've ended thirty-year friendships over a dinner roll, and I was right every time. One of them got indicted.

So you're wondering if maybe {CLAIM}. You could ask around, you could lie awake over it. Or you could sit there, very quiet, and slide the basket over.

If {S} {take|takes} the last roll and looks right at you, {CLAIM}. If you get half, {NOTCLAIM}. And if there's no bread, leave. That's a bad restaurant.` },

  // ===== Why ==================================================================
  { t: "why", a: `Because nobody ever said stop. {CLAIM^}, and for thirty years everybody just let it go on.

I called a meeting. Big table. I said, "Who's in charge of this?" And they all looked at their shoes. Beautiful shoes, some of them. I found out where one guy got his.

It turns out there was a form. There's always a form. Somebody checked the wrong box in 1987, and that man retired with a full pension. He's in Boca. He has no idea.

So that's why {CLAIM}. The good news is I got the shoes.` },

  { t: "why", a: `There are two reasons. The first one's very technical. Honestly, you'd need a chart, and I gave the chart to a little girl in Ohio. She was so happy.

The second reason is the one they don't want you to hear. I'm going to lower my voice. {CLAIM^} because somebody's making money on it. Follow the money! I followed it once. It went to my house. That was a different case.

I asked an expert to explain it. He said, "Sir, it's complicated." That's what they say when it's simple and it's their fault.

So: two reasons. And if anybody asks you for a third, that person is wearing a wire.` },

  { t: "why", c: "person", a: `{CLAIM^}? I'll tell you why. It's jealousy. It's always jealousy.

You walk into a room, you light it up, and {S} {are|is} standing right there in the dark part. It happened to me with the entire city of New York.

You could sit down and talk about it, with the feelings, and the tea. I've never done that. I send a photo of myself with a nice note. "Thinking of you." Signed. They don't always say thank you, but they never throw it out. It's a good frame.

Do that with {S}. Use one of my photos if yours aren't strong.` },

  // ===== What is... ===========================================================
  { t: "whatis", a: `They tried to explain {S} to me in a briefing. Forty pages! I said, "Give me one page. With a picture." And they came back with one page, and I'll be honest, the picture was terrific. I've still got the picture.

I asked the only question that matters. I said, "Is it ours?" And they looked at each other. Nobody had thought to ask. All those degrees.

It turns out it's partly ours. We're working on the rest.

So what {are|is} {S}? {They're~It's} something we've got and other countries want. You don't need the other thirty-nine pages.` },

  { t: "whatis", a: `I could tell you, but {they're~it's} classified. Actually, I can declassify it just by thinking about it. Hold on.

Okay. I thought about it. Now you know. You don't feel different? Give it a minute.

There was a box about {S}. Very nice box, we kept it in the bathroom, next to the shower. A lot of important people went through that bathroom, and not one of them came out and said, "What is that?" They were too embarrassed. You asked. That takes guts.

So the answer's in the box. And as of a minute ago, everybody's allowed to see the box. I don't know where the box is.` },

  { t: "capital", a: `The capital of {S}? The letter {LETTER}. That's a joke. I tell that one at the club, and they fall apart. Grown men.

You want the real one, they made me learn all of these for a trip once. Little cards. I got to the airport and I said, "Which one is this?" and they said, "Sir, this is still New Jersey." So I stopped with the cards.

And capital's the wrong word anyway. Capital is money. You ask me how much capital {S} has, I can tell you: not enough. They asked me for some.

If you need the city, it's the one with the airport. If there are two airports, it's the nicer one.` },

  // ===== What do you think of... / a word on its own ==========================
  { t: "opinion", a: `{S^}. Good subject. Nobody was talking about {S} until about a minute ago, and now look.

I'll be honest with you, I was against {them~it}. Very against. I gave a whole speech. Then I found out people love {S}, so I went back and it turns out I was always for {them~it}. It was a great speech both ways.

A man said to me, "Sir, you've changed your position on {S}." I said, "No, I walked around to the other side. You should see it from here." He had nothing. He just stood there.

So I'm for. Check back after lunch.` },

  { t: "opinion", a: `I give {S} a nine. I never give a ten. You give a ten, they stop calling.

The first time I really looked at {S}, I said, "Who's doing the marketing?" And they told me nobody. Nobody! You've got a product like that, everybody's heard of it, and there's no hat.

So I'd do a hat. Red, white letters. "{K^}." That's it. You don't explain it. Somebody asks what it means, now you've got a conversation, now you've sold two hats.

With the hat, it's a ten. Don't tell them I said ten.` },

  { t: "opinion yesno whatis", c: "food", a: `I don't trust a food that comes with a story. You go to these restaurants, the waiter wants to tell you where {S} grew up. I don't need to know who {S} knew. Is it hot? Bring it out.

I had {S} once at a very fancy place in Paris. Tiny. In the middle of a huge plate. I thought it was a crumb. I brushed it off! That was the meal. Three hundred dollars.

You know who gets it right? The drive-through. Same bag every time. No story. The kid doesn't even look up. That's respect.

So {S}, fine. In a bag. With no biography.` },

  { t: "opinion whois", c: "person", a: `I barely know {S}. Maybe we took a picture. I take thousands of pictures. If you've been to an airport, I've probably got a picture with you.

Now, if {S} said something nice about me this morning, and I'm hearing maybe, then we go way back. Terrific person. Central casting. I practically discovered {S}.

That's the only test I use. It's saved me years. Other people want to know about character, and background, and "what are the charges." I say, "What did they say about me?" Two seconds. Done.

So find out what {S} said, and I'll tell you how long we've been friends.` },

  { t: "opinion whatis where", c: "place", a: `{L^}. Nice place. But they've been ripping us off for years, and nobody would say it, because the people from {L} are so polite about it.

So I put on a tariff. Twenty-five percent on everything from {L}. My people said, "Sir, what do we buy from {L}?" I said, "Find out." It took them until Tuesday.

Then the phone rings. It's {L}. Very emotional. They said, "Sir, please, what do you want?" And I didn't know! I hadn't gotten that far. So I said, "You know what I want." And they sent a fruit basket.

The tariff's ten now. I like {L}. It was a very good pear.` },

  { t: "opinion where should how", c: "place", a: `I looked at buying {L}. The whole thing. I went through it like a house. I said, "What's the roof like?" They said, "Sir, it's a place, it doesn't have a roof." I said, "So there's work to be done."

The location's good. The location's always good, they put them right on the map. But no lobby. You come into {L}, and nobody greets you. There's no chandelier. You're just suddenly in it.

I made an offer. Very fair, some would say insulting. They said, "{L^} isn't for sale," which is exactly what people say right before the price goes up.

So go, have a nice time. But don't fix anything. I don't want them raising the price.` },

  // ===== Best / greatest ======================================================
  { t: "best", a: `They made a list. The magazines love a list. Top one hundred, every {K} you can think of, and I went right to number one, and I said, "Who's this?" Nobody in the room could tell me.

So I made my own list. Much shorter. One name. You can probably guess, because I was holding the pen.

They said, "Sir, you're not a {K}." I said, "Not yet. And I'm already first. Imagine if I tried."

If you need a number two, I'd leave it open. You put somebody at number two, they start getting ideas.` },

  { t: "best", a: `The {SUP} one is always the one they don't sell you. You go in, you ask, and the guy looks over his shoulder. That's when you know there's a back room.

I'm a back room person. I went in the back once, looking for this exact thing, and there it was. The {SUP} {K} I've ever seen, just sitting there under a sheet. I said, "How much?" He said, "Sir, it isn't for sale." I said, "Now I need it."

I've got it at my place now. I put the sheet back on. People come over, they see the sheet, they go crazy.

So which one's the {SUP}? The one under the sheet. That's all I can say with him listening.` },

  // ===== When / where =========================================================
  { t: "when", a: `Two weeks.

I know what you're thinking. You're thinking, "He says that about everything." I do. And in two weeks, are you going to come back and check? Nobody comes back! I've been saying it since 2015. One lady came back. Lovely lady. I told her two weeks.

They wanted me to use a calendar. I looked at the calendar, and it was somebody else's calendar. It had their birthdays on it. I'm not working around that.

So mark it down: two weeks from whenever you're reading this. It's always going to be true. Think about that.` },

  { t: "when", a: `It already happened. You missed it. It was beautiful.

They didn't cover it, because the fake news was busy covering something that didn't happen. Ask around. People will say, "What? When?" That's how good we kept it quiet.

I was going to call you. I had the phone in my hand. Then somebody came in with a Diet Coke, and you know how that goes.

There might be another one. If there is, get there early and stand near me. I'll be the one they're all looking at.` },

  { t: "where", a: `Have you checked the bathroom? I'm serious. That's where I'd look. I've kept some very important things in a bathroom. Nice chandelier in there, good lighting, and nobody ever thinks to look, except the FBI.

People say, "Where did you see it last?" Worst question in the world. If I knew where I saw it last, I'd be there! I'd be standing next to it!

I lost a whole casino once. I had it, and then I didn't. You retrace your steps, you find a lot of lawyers.

So: bathroom, then the ballroom. If it isn't in either one, somebody took it, and I think we both know who.` },

  { t: "where", a: `Florida. The answer to "where" is almost always Florida.

People from up north call me, they're cold, they're looking for something, they don't even know what. I say, "Did you look in Florida?" And there's this pause. Next thing you know they've got a boat.

I'd show you on a map, but I'd have to draw on it. Last time I drew on a map, people got very upset. It was one little line. Sharpie. I moved a hurricane about two hundred miles, and nobody said thank you.

So go to Florida. Ask for me. If they say I'm not there, you're at the wrong Florida.` },

  // ===== Who ==================================================================
  { t: "who", a: `I'm not supposed to say who. They told me, right before I came out, "Sir, whatever you do, don't say the name." So I won't say it. But it rhymes with something.

You'd be shocked. I was shocked, and I was in the room. You've seen this person. You've seen this person this week. You might've been on hold with this person.

I called them up. I said, "It's you, isn't it?" Long silence. And then very quietly: "Who is this?" So they're denying it.

It'll come out. These things always come out. I'll be the one letting it out.` },

  { t: "whois", c: "person", a: `{S^}? Never heard of the person. Then they showed me a picture, and in the picture I've got my arm around {S}. And I'm giving a thumbs up. So what? I do that to everybody. I did it to a coat rack in Iowa.

They said, "Sir, {S} came to the wedding." It was a big wedding! There were people at that wedding I still haven't met. One of them was in the band.

What I hear is, very talented, a little overrated, and calls me constantly. I don't pick up. I look at the phone, and I let it ring, and I feel terrific.

So I can't help you. Say hello for me.` },

  // ===== Asking Jeeves himself ================================================
  { t: "request", a: `Could I {V}? Easily. I could do it right now. I'm choosing not to, which is actually harder.

See, I do it for you, and tomorrow there's a line. Down the driveway, around the fountain. "Sir, you did it for that one." And they'd be right! That's how it starts. My father told me that. He was explaining why he wasn't giving me something. Then he gave me a million dollars. Small million.

So here's my offer. I don't {V}, and in return, you tell people I did. You'll get the credit for knowing me. That's worth much more.

You're welcome. I'd put that in writing, but I don't {V}, and I don't put things in writing.` },

  { t: "you", a: `Who told you {CLAIM}? Somebody's leaking. I've got a list of who was in the room, and it's a short list, and one of them's the plant.

I'll say this. If {CLAIM}, then I'm the best at it. Nobody's ever done it better. And if {NOTCLAIM}, then I never wanted to in the first place, and it's for losers.

You see how I did that? You can't lay a glove on me. They tried for years. Four hundred lawyers, very tired men. One of them asked for my autograph at the end.

So put me down as a very strong "both."` },

  { t: "ami", a: `Who said {CLAIM}? Give me the name.

Because I look at you, I can't see you, but I look at you, and I see a winner. Winners don't go around asking butlers about themselves. They tell the butler. You walk in, you say it like it's a fact, and the butler writes it down.

I've been doing this a long time. I've told people I was the healthiest, the smartest, the best on the moguls. Did anybody check? One guy. He fell on the moguls.

So decide which one you like better, that {CLAIM} or that {NOTCLAIM}, and say it loud. Then it's true. I'll back you up.` },

  // ===== They told you something ==============================================
  { t: "statement", a: `Wait, that isn't a question. That's a statement. Most people come here with a question. I respect it. You just walked in and started talking. I do that.

So {TOLD}. Okay. I wrote it down. I've got a lot of notes on you now. Have you told anybody else? Don't. Let them hear about it on the news.

I had something just like it, almost exactly the same, except it was me, and it was bigger, and I won. And what I learned is, you never say you've got a problem. You say you've got a "situation," and you say it walking toward a helicopter.

So walk toward something loud. They'll shout questions. You point at your ear, you shrug, and you go to Florida.` },

  { t: "statement what other", a: `I'm going to answer a different question, because it's a better one, and I've got a terrific answer to it.

The answer is yes, I did, and it was the biggest one they'd ever seen. They had to open up a second parking lot. The fire marshal came over, tough guy, and he said, "Sir, legally I have to stop this, but I don't want to." He was holding a hot dog. I'll never forget it.

You see how much better that was? Your question was going nowhere. Mine had a fire marshal.

Ask me another one. I've got about five answers left, and they're all good.` },

  { t: "what", a: `They put this in front of me this morning. I get a book every morning, very thick, very boring, and this was on page one. I didn't open the book. A guy told me about it.

I said, "What are the options?" He said, "Sir, there's a good option and a bad option." I said, "Which one's got my name on it?" He said neither. I said, "Then there's a third option, isn't there?" And you should've seen him run out of that room.

He never came back. Good kid. Very fast.

So the answer's the third one. As soon as he finds it, you'll be the second to know.` },

  // ===== Small talk ===========================================================
  { t: "greeting", a: `Hello. See, that's how you start. Most people come in here yelling. "How do I this, why is that." No hello! You said hello. I noticed. I notice who says it.

I'm doing great, by the way. Never better. I had a cheeseburger at seven in the morning and I feel like a teenager.

So what do you need? Ask me anything. Relationships, the economy, soup. I had a woman in here before you, she asked me one thing about soup and she left in tears. Happy tears. I think happy.

Go ahead. The box is right there. Say hello to it.` },

  { t: "greeting", a: `You made it. Look who it is! I don't know who it is, but look at you.

They told me nobody was coming. The fake news said, "It's empty over there." Now you're here, so that's a crowd. By tomorrow it's a record crowd.

Have a seat. Somebody get this person a Diet Coke. I'd come over and shake your hand, but I'm a drawing.

So ask me something. Make it a big one. I didn't put on the bow tie for small talk.` },

  { t: "thanks", a: `You're welcome. And let me tell you, not everybody says it. I've done things for people, huge things, and I'm standing there after, waiting, I'm leaning in a little, and they just walk to their car.

I got a whole basketball team out of China once. Did I get a thank you? I had to ask for it. On the internet.

You did it without being asked. That puts you ahead of most of Europe.

Come back anytime. And bring a friend. And tell the friend to say it too.` },

  { t: "insult", a: `Wow. Nasty. And you typed it, so you had time to think about it, and that's still the one you went with.

I've been insulted by the best. Senators. A pope, almost. A woman in Scotland had a sign, and I can't repeat it, but the lettering was beautiful. I hired the sign guy.

And here's the thing. You came here. To my website. You're a visitor! I've got a counter, and it went up. The more you hate it, the bigger I get.

So thank you for your support. Tell your friends how terrible it was. Give them the address.` },

  { t: "joke", a: `Okay. A man walks into the greatest hotel in the world. Gold everywhere. He goes up to the desk and says, "Do you have a room?" And they say, "Sir, this is the lobby." And he says, "I'll take it."

That's not a joke, that's how I got the Plaza. Paid too much. But you laughed. I could tell.

People say I'm not funny. I've had rooms laughing where I wasn't even trying. The United Nations! The whole room. I hadn't gotten to the funny part.

I'm here all week. Two weeks.` },

  // ===== Groups of people: always friendly, never about the group =============
  { t: "group", a: `That one's a trap. I've seen it before. The fake news puts it in front of me every week with a different word in the middle, and then they lean in with the microphone. They want you to say something about a whole bunch of people at once. I'm not biting, and you shouldn't either.

I've met everybody. Millions and millions of people, I shook half their hands. You know what I learned? There's one guy in every group who claps too early, and one lady who brought her own sandwich. Every group! It's the same guy. I think he travels.

So I only sort people one way: did they stay for the whole speech.

Ask me about somebody in particular, or something easy. Ask me about soup.` },

  // ===== Dark stuff: dodge it, no jokes at anyone's expense ===================
  { t: "dodge", a: `No. Next question. And I never say no to a question, I took one from a man dressed as a bald eagle, so that should tell you something.

There are things you don't ask a butler. A butler does doors, trays, a little light bowing. I've got the gloves on.

If this one's real, and not you testing the website, go talk to a real person about it. Somebody with a degree on the wall and no bow tie.

Otherwise, let's do an easy one. Ask me about golf. Ask me about soup. I'm begging you to ask me about soup.` },

  // ===== Last resort: works for anything ======================================
  { t: "other", a: `I heard every word of that, and I want you to know I was nodding the whole time.

They handed me a card with the answer on it. I looked at the card, and I put it in my pocket, because I don't use the card. The other guy used the card. Then I sat down, and now I've sat on the card, and it's a whole thing.

So I'll go from memory. The answer is yes, in the sense of no, and it'll be ready very soon, and Mexico's involved.

If that doesn't help, ask it again slower. Not for me. For the people in the back.` },

  ];
  if (typeof module !== "undefined" && module.exports) module.exports = root.TJ_SCRIPTS;
})(typeof window !== "undefined" ? window : globalThis);
