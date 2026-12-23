// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-c1-t3",
 "exam": "LanguageCert",
 "level": "C1",
 "set": 3,
 "full": true,
 "minutes": 215,
 "title": "LanguageCert C1 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1732 szó és 26 kérdés, a hallás 1435 szó és 26 kérdés.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 7,
   "title": "Listening 1 – befejezetlen beszélgetések",
   "instructions": "Hat rövid beszélgetést hallasz. Melyik mondat folytatja a legjobban?",
   "script": [
    [
     "Narrator",
     "One."
    ],
    [
     "Man",
     "Not to put too fine a point on it, the presentation was a shambles."
    ],
    [
     "Woman",
     "I know. Half the slides were missing, and the other half were from last year."
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "Would you be prepared to swap shifts with me on Friday? It's my son's school play."
    ],
    [
     "Man",
     "Friday's a bit awkward. My in-laws are arriving."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "I've finally plucked up the courage to ask for a pay rise."
    ],
    [
     "Woman",
     "Good for you! And how did it go down?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "I can't get through to the insurance company. I've been listening to the same piece of music for forty minutes."
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "If it hadn't been for your brother, I'd still be sitting in the lift."
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "They want to put a wind farm on the hill behind the church."
    ],
    [
     "Man",
     "And about time, too. Or are you against it?"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "I'm glad that you enjoyed it.",
      "How on earth could that have happened?",
      "You should show them last year's ones as well."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "I see. Never mind, I'll ask someone else.",
      "Great, I'll see you on Friday, then.",
      "Then give your in-laws my shift."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "They've promised to look into it, for what that's worth.",
      "No, I haven't dared to mention it yet.",
      "It went down by three per cent last year."
     ]
    },
    {
     "q": "Four. The man says:",
     "o": [
      "Why don't you send them an e-mail instead?",
      "You should turn it up a little.",
      "Who's the composer of your insurance?"
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "He should have taken the stairs.",
      "He'll be sorry that you missed him.",
      "He was only too pleased to be of use for once."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "Yes, the church has been there for ages.",
      "It's about ten past three.",
      "Not in principle. I'd just like to have been asked."
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Listening 2 – három beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "Conversation one."
    ],
    [
     "Woman",
     "You're a locksmith, so tell me. How long would it take you to get into my flat?"
    ],
    [
     "Man",
     "With your lock? I'd need about as long as you need with the key."
    ],
    [
     "Woman",
     "That's reassuring."
    ],
    [
     "Man",
     "Don't let it worry you. Burglars aren't locksmiths. They don't pick locks, they try the handle. In four cases out of ten, somebody's simply left a window open."
    ],
    [
     "Woman",
     "So I needn't buy the expensive model that you've got on your website?"
    ],
    [
     "Man",
     "I'd be delighted if you did, I've got two children at university. But if you're asking me as a neighbour, spend the money on a good dinner and shut the bathroom window."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "I hear that you've stopped giving homework altogether."
    ],
    [
     "Woman",
     "For this term, as a trial. I've had more letters from parents in three weeks than in the ten years before."
    ],
    [
     "Man",
     "Angry ones?"
    ],
    [
     "Woman",
     "That's what's so odd. The angry ones come from parents whose children are doing well. They're afraid of falling behind. The others wrote to thank me for their evenings."
    ],
    [
     "Man",
     "And the children? Are they learning any less?"
    ],
    [
     "Woman",
     "It's too early to say, and I shan't pretend otherwise. What I can tell you is that they aren't copying from each other on the bus any more. I used to mark thirty pieces of work, and I knew that five people had done them."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "I'm thinking of having the tattoo removed."
    ],
    [
     "Woman",
     "The anchor? But you've never even been to sea."
    ],
    [
     "Man",
     "Precisely. I was nineteen, and it was half price. I've been making up stories about it for thirty years. At the last one I had a storm off Cape Horn."
    ],
    [
     "Woman",
     "You could just tell people the truth."
    ],
    [
     "Man",
     "I did once. They were bitterly disappointed."
    ],
    [
     "Woman",
     "Then keep it. You've earned it by now, if you ask me. There can't be many sailors who've been through so much on dry land."
    ],
    [
     "Man",
     "I'd never looked at it like that. It'd save me eight hundred pounds as well."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What does the locksmith say about burglars?",
     "o": [
      "They prefer expensive flats.",
      "They usually look for the easiest way in.",
      "They know as much about locks as he does."
     ]
    },
    {
     "q": "Conversation 1: What does he advise the woman to do?",
     "o": [
      "buy a better lock",
      "save her money",
      "move to a higher floor"
     ]
    },
    {
     "q": "Conversation 2: What does the teacher find surprising?",
     "o": [
      "how many pupils are doing better",
      "that nobody has written to her",
      "who is complaining"
     ]
    },
    {
     "q": "Conversation 2: What did she dislike about the old situation?",
     "o": [
      "She had to work in the evenings.",
      "Much of the homework was not the pupils' own work.",
      "The pupils were noisy on the bus."
     ]
    },
    {
     "q": "Conversation 3: Why does the man want to get rid of the tattoo?",
     "o": [
      "It reminds him of a storm.",
      "It has faded over the years.",
      "It does not match his life."
     ]
    },
    {
     "q": "Conversation 3: How does the conversation end?",
     "o": [
      "The woman offers to pay for the treatment.",
      "The man will tell everybody the truth.",
      "The man is likely to change his mind."
     ]
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "gap",
   "minutes": 11,
   "title": "Listening 3 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Ladies and gentlemen, I've been a speech therapist for twenty-six years, and I'd like to talk to you tonight about stammering, or stuttering, as some of you may call it. About one in a hundred adults stammers. Among small children it's as many as one in twenty, and in most cases it disappears by itself, without anyone knowing exactly why."
    ],
    [
     "Speaker",
     "Let me clear up a few misunderstandings first. Stammering's got nothing to do with intelligence, and nervousness isn't the cause, although it can make things worse. For a long time the parents were blamed. Today we know that it's largely inherited. In people who stammer, the timing between two areas of the brain is slightly different. Interestingly, hardly any of them stammer when they sing, and none that I've met stammers when talking to a dog."
    ],
    [
     "Speaker",
     "Now for the part which I'd ask you to remember. What do you do if you're talking to somebody and they get stuck on a word? Most people do one of two things. They look away, out of politeness, or they finish the sentence. Both are meant kindly, and both are dreadful. One of my patients is called Martin. For years he introduced himself as Peter, because he could get it out, and by the end half the town knew him by a name which wasn't his. He said to me, people keep giving me words, and I take them, even if they're the wrong ones. I once ate fish for a whole holiday, because I couldn't say chicken."
    ],
    [
     "Speaker",
     "So simply wait. Keep looking at the person, at the eyes, not at the mouth. It'll take three seconds, or perhaps five. To you it'll feel like an eternity, but there's nothing that you need to do."
    ],
    [
     "Speaker",
     "What do we do in therapy? In the past, the aim was to get rid of the stammer completely, and a great many people left us feeling that they'd failed. I've changed my mind about that over the years. Nowadays our first exercise takes place at the railway station. We ask a stranger the way, and we stammer on purpose, as badly as possible. The patients think that I've gone mad. But after the tenth stranger they've found out something that no book can teach them: hardly anybody minds."
    ],
    [
     "Speaker",
     "Martin, by the way, got married last June. When the registrar asked him the question, he took eleven seconds to say yes. The guests had been told beforehand that nobody was to help him. His wife says that they were the loveliest eleven seconds of her life. Since then he's introduced himself by his own name, and if it takes a while, it takes a while."
    ]
   ],
   "items": [
    {
     "q": "Among young children, about one in ___ stammers."
    },
    {
     "q": "Today we know that stammering is mainly ___."
    },
    {
     "q": "Most people who stammer do not do so when they ___."
    },
    {
     "q": "Martin used to introduce himself as ___."
    },
    {
     "q": "On holiday he ate fish because he could not say the word ___."
    },
    {
     "q": "The first exercise in therapy is done at the ___."
    },
    {
     "q": "At his wedding, Martin needed eleven ___ to give his answer."
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Listening 4 – interjú",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "He's restored churches, a castle and a railway station, and now Henrik Solberg has written a book with the title \"Leave It Alone\". Mr Solberg, that's an unusual piece of advice from somebody in your line of work."
    ],
    [
     "Henrik",
     "My publisher wanted \"The Beauty of Old Buildings\". I said that there were already forty books with that title, and that I'd bought most of them. No, I mean it quite literally. More old houses have been ruined by people who loved them than by people who didn't care."
    ],
    [
     "Presenter",
     "How so?"
    ],
    [
     "Henrik",
     "Somebody inherits a farmhouse. It's stood there for three hundred years, it's a bit damp, it's a bit crooked, and it's perfectly happy. They tear out the windows, because there's a draught, and seal everything with plastic. Three years later they've got mushrooms in the bedroom. A draught's how a house like that breathes. What I tell people is, live in it for a year before you touch anything. Find out where you like to sit. Nobody does it, they've already booked the builders."
    ],
    [
     "Presenter",
     "Were you always so patient?"
    ],
    [
     "Henrik",
     "Heavens, no. My first job was a village church, I was twenty-eight and frightfully well educated. There was a dreadful brown paint on the walls from the nineteenth century, and I had it taken off, since I wanted to get back to the original. We found the original. It was a bit of white. And then an old man came in and burst into tears. He'd been married in front of the brown, and so had his parents. I hadn't uncovered history, I'd wiped it out. It's in the book, it's chapter one."
    ],
    [
     "Presenter",
     "But you can't keep everything. At some point it becomes a museum."
    ],
    [
     "Henrik",
     "You can't, and you shouldn't. I'm no enemy of change. I've put a glass lift into a castle, and the letters I got would fill a bath. My rule is that whatever I add must look new, and whoever comes after me must be able to take it out again with a screwdriver. What I can't stand is imitation. Fake old beams! If a thing's from 2020, it ought to have the courage to say so."
    ],
    [
     "Presenter",
     "Old buildings are said to be bad for the climate."
    ],
    [
     "Henrik",
     "By people who sell new ones. It's true that they need more heating. But the bricks have been baked, the beams have been cut, all that was paid for two hundred years ago. If you pull the house down and build an efficient one, it'll take you fifty or sixty years before you're out of the red. I'm not making that up, there are studies. I'd never say that one should heat a barn. Put on a pullover, and heat the room that you're in."
    ],
    [
     "Presenter",
     "What would you like to be remembered for?"
    ],
    [
     "Henrik",
     "I once spent two years on a small railway station up in the north. When it was opened again, the minister came, looked round and whispered to me, so when are you going to start? It's the finest compliment that I've ever been paid."
    ],
    [
     "Presenter",
     "And your own house?"
    ],
    [
     "Henrik",
     "A flat from 1974. The lift works, and there's no draught. My wife made that a condition."
    ]
   ],
   "items": [
    {
     "q": "What does the title of the book mean?",
     "o": [
      "People should interfere less with old houses.",
      "Nobody should buy an old house.",
      "Old houses should not be lived in."
     ]
    },
    {
     "q": "What do most owners fail to do, according to Henrik?",
     "o": [
      "replace the old windows",
      "get to know the house first",
      "find reliable builders"
     ]
    },
    {
     "q": "What did he learn from his first job?",
     "o": [
      "Local people should do the work.",
      "The original is always the best.",
      "Later layers can be valuable, too."
     ]
    },
    {
     "q": "What does he demand of new additions?",
     "o": [
      "They should imitate the old style.",
      "They should be made of glass.",
      "They should be recognisable and removable."
     ]
    },
    {
     "q": "What does he say about old houses and the climate?",
     "o": [
      "They need less energy than new ones.",
      "Replacing them does not pay off for decades.",
      "They should be heated more."
     ]
    },
    {
     "q": "Why was he pleased with the minister's remark?",
     "o": [
      "It showed that the minister was an expert.",
      "It showed that his work was invisible.",
      "It meant that he would get another job."
     ]
    },
    {
     "q": "What do we learn about his own home?",
     "o": [
      "It is quite different from the buildings he works on.",
      "He is planning to restore it.",
      "He would like to leave it."
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 18,
   "title": "Reading 1 – igaz vagy hamis",
   "instructions": "Olvasd el a szöveget, és döntsd el, igaz-e az állítás.",
   "text": "The smell of rain\n\nEverybody knows it, and most people like it: the smell that rises from the ground when it rains after a long dry spell. Scientists have a word for it, petrichor, which two Australian chemists put together in 1964 out of the Greek words for stone and for the blood of the gods. It has to be said that the thing itself is rather less poetic. Much of the smell goes back to bacteria which live in the soil and which, when it gets dry, produce a substance called geosmin.\n\nHuman beings are astonishingly good at detecting it. A single drop, distributed among several Olympic swimming pools, would be enough for us to notice something. Sharks, whose sense of smell is legendary, are nowhere near as sensitive to blood as we are to geosmin. Why this should be the case is a matter of dispute. Some researchers believe that our ancestors, who lived in dry regions, were able to find water by following their noses. It is an attractive idea, but there is no proof of it.\n\nThe bacteria, for their part, do not go to all this trouble for our benefit. In 2020, a group of researchers in Sweden discovered whom the message is actually meant for: tiny insect-like creatures known as springtails, which are attracted by the smell and eat the bacteria. This sounds like a poor bargain. But the springtails carry the spores away on their bodies and spread them over the ground, much as bees do with pollen.\n\nHow does the smell get from the soil into our noses? The answer was found with the help of a high-speed camera. When a raindrop hits a dry surface, it traps tiny bubbles of air underneath. They shoot upwards through the drop and burst out of the top, as they do in a glass of champagne, and take the scent with them. This works best when the rain is light. A cloudburst hits the earth too hard, and hardly any bubbles are formed.\n\nIn the Indian city of Kannauj, people did not wait for science to explain all this. For generations, they have been baking discs of clay in the sun, putting them into copper pots with water, and catching the smell of the first monsoon rain in sandalwood oil. It is sold in small leather bottles. Anybody who opens one in the middle of January will be standing, for a moment, in a street in June.",
   "items": [
    {
     "q": "The word petrichor was already used by the ancient Greeks.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "We notice geosmin more easily than sharks notice blood.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "It has been proved that our ancestors used the smell to find water.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The bacteria benefit from being eaten by springtails.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The heavier the rain, the stronger the smell.",
     "o": [
      "True",
      "False"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 20,
   "title": "Reading 2 – kivett mondatok",
   "instructions": "A szövegből hat mondatot kivettünk. Válaszd ki, melyik hova illik. Két mondat felesleges.",
   "text": "The queue as a work of art\n\nThere are nations which are proud of their cathedrals, and there are the British, who are proud of their queues. When the Queen died in 2022, a quarter of a million people stood in line along the Thames, some of them for twenty-four hours. [1] Commentators spoke of a national character that had finally found its form.\n\nHistorians are less impressed. The British, they point out, were no better at queuing than anybody else until the Second World War. [2] Food was scarce, and those who waited their turn were told that they were doing their bit for the country. What we take for an ancient virtue is hardly older than the frozen pea.\n\nBe that as it may, the queue is a remarkable invention. It requires no police and no written rules, and yet everybody knows when they have been broken. [3] In more than half of the cases nobody said a word. People coughed, or looked at the ceiling. When there was a protest, it came almost always from the person directly behind the intruder. [4]\n\nWhat makes us angry is evidently not the waiting itself. In a well-known experiment at an airport, passengers had complained for years about how long they had to wait for their luggage. The management hired more staff, but the complaints did not stop. [5] Passengers now had to walk for six minutes instead of one, their suitcases were there when they arrived, and everybody was satisfied.\n\nAn occupied minute is shorter than an empty one. A fair minute is shorter than an unfair one. And a minute whose end we know is the shortest of all. [6] The figures on them, incidentally, are deliberately too high. Those who have been told to expect forty minutes and get in after thirty feel that they have been given a present.",
   "bank": [
    [
     "A",
     "The queue had its own weather forecast and its own channel on the internet."
    ],
    [
     "B",
     "Those further back seemed to regard it as his business and not theirs."
    ],
    [
     "C",
     "Then somebody had the idea of moving the arrival gates further away."
    ],
    [
     "D",
     "It was the government that taught them, with the help of posters."
    ],
    [
     "E",
     "The posters had to be taken down again because of the Queen."
    ],
    [
     "F",
     "A researcher once had his students push into queues at railway stations."
    ],
    [
     "G",
     "That is why the theme parks put up signs with the waiting time."
    ],
    [
     "H",
     "Unfortunately, nobody has ever carried out research on this subject."
    ]
   ],
   "items": [
    {
     "q": "[1]"
    },
    {
     "q": "[2]"
    },
    {
     "q": "[3]"
    },
    {
     "q": "[4]"
    },
    {
     "q": "[5]"
    },
    {
     "q": "[6]"
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "pick",
   "minutes": 20,
   "title": "Reading 3 – négy szöveg, hét állítás",
   "instructions": "Négy vállalkozó ír a legnagyobb hibájáról. Kire igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "A. Celeste, ice cream\nMy ice cream was good, and I still maintain that it was better than anything else in town. I offered forty-two kinds. There was one with rosemary and one with burnt butter. People would come in, stare at the glass, let others go first, and finally order vanilla, looking faintly ashamed. A student who worked for me during the holidays put a sheet of paper over most of the containers one morning, because she had not had time to fill them. There were six left. We had never sold so much in a day. It hurt me to take down the sign with the rosemary on it. My turnover doubled.\n\nB. Magnus, furniture\nFor the first few years I could not say no. Someone wanted a table by Friday, so I built a table by Friday, and I slept in the workshop. I was so proud of my reputation for being reliable that I failed to notice how tired I was. In the fourth winter I cut off the tip of my finger. I looked at it and thought, quite calmly, that I would not be able to finish by Friday now. That thought frightened me more than the blood. Today there is a waiting list of fourteen months. I was sure that it would drive the customers away. They tell their friends about it as if it were a medal.\n\nC. Aisha, translations\nI had employed my best friend. Everyone advised me against it, and I took it for envy. She was charming to the clients and hopeless with deadlines, and for two years I corrected her work at night and said nothing. When I did finally speak up, everything came out at once, including things that had nothing to do with the matter. We have not spoken since. The firm survived. If I could do it again, I would not have refrained from employing her. I would have opened my mouth in the second week, when it was still a small thing.\n\nD. Leopold, bicycles\nI had borrowed two hundred thousand to develop a bicycle that folded up into a rucksack. It was brilliant. I had shown it to engineers, and they were enthusiastic. What I had neglected to do was show it to anybody who was carrying shopping. It weighed eleven kilos. We sold ninety. I have a small repair shop today, I have paid everything back, and I ask every customer the same question: what annoys you? I keep the answers in a card index. There are some good ideas in it. I am not going to build any of them until I have asked a hundred more people.",
   "bank": [
    [
     "A",
     "Celeste"
    ],
    [
     "B",
     "Magnus"
    ],
    [
     "C",
     "Aisha"
    ],
    [
     "D",
     "Leopold"
    ]
   ],
   "items": [
    {
     "q": "learned something by chance from an employee?"
    },
    {
     "q": "asked the wrong people for their opinion?"
    },
    {
     "q": "misunderstood the motives of those who gave a warning?"
    },
    {
     "q": "ignored the signs of being overworked?"
    },
    {
     "q": "regrets having waited too long before saying something?"
    },
    {
     "q": "found that something feared was actually good for business?"
    },
    {
     "q": "still suffers a little from the decision that brought success?"
    }
   ]
  },
  {
   "id": "r4",
   "skill": "reading",
   "kind": "gap",
   "minutes": 22,
   "title": "Reading 4 – rövid válaszok",
   "instructions": "Olvasd el a szöveget, és válaszolj a kérdésekre. Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.",
   "text": "The passenger pigeon problem\n\nIn the early nineteenth century, one bird in every four in North America was a passenger pigeon. The naturalist John James Audubon described a flock that darkened the sky over Kentucky for three days. Farmers put their hands over their ears when the birds flew past, and branches broke under the weight of their nests. Nobody would have believed that a species of which there were several billion could be in any danger.\n\nIt took no more than fifty years. Two inventions proved fatal: the railway, which carried the meat to the cities while it was still fresh, and the telegraph, by which hunters informed each other where the flocks had settled. At a single nesting place in Michigan, fifty thousand birds were killed every day for almost five months. When laws were finally proposed, a committee in Ohio declared that the pigeon needed no protection, since no ordinary destruction could reduce their numbers.\n\nThe last wild ones were shot around 1900. What remained was a handful of birds in captivity, and in the end a single one, a female called Martha, who lived in the zoo in Cincinnati. A reward of a thousand dollars was offered to anyone who could find a partner for her. No one was able to claim it. In her last years, visitors threw sand at her to make her move, until the keepers put up a rope. On the first of September 1914 she was found dead on the floor of her cage. She was frozen into a block of ice weighing a hundred and forty kilos and sent to Washington by train.\n\nWhat puzzles biologists to this day is not that the birds were hunted, but that they disappeared so completely. Why were there not a few thousand survivors in some remote forest? The most convincing explanation is that they had come to rely on their own numbers. A female laid only one egg a year. The birds had no means of defending themselves; their strategy was simply to be so numerous that the hawks and foxes could not eat them all. As soon as the flocks became smaller, the sums no longer worked out. A species can therefore be doomed while there are still plenty of its members around.\n\nToday there are researchers in California who hope to bring the passenger pigeon back by changing the genes of a related species step by step. Their opponents object that the money would be better spent on the birds that are still with us. Even those who are in favour of the project admit that there is a question which no laboratory can answer. A young pigeon learned everything it knew from the flock, where to fly, what to eat, when to leave. If one were to hatch tomorrow, it would have the right feathers and the right voice. It would have nobody to tell it what they were for.",
   "items": [
    {
     "q": "How long did it take the flock described by Audubon to fly past?"
    },
    {
     "q": "How did hunters tell each other where the birds were?"
    },
    {
     "q": "What did the committee in Ohio believe the pigeon did not need?"
    },
    {
     "q": "What was the reward offered for?"
    },
    {
     "q": "What stopped visitors from getting too close to Martha?"
    },
    {
     "q": "How many eggs did a female lay in a year?"
    },
    {
     "q": "What do opponents want to spend the money on?"
    },
    {
     "q": "From whom did young pigeons learn how to live?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 1 – hivatalos levél",
   "min": 150,
   "max": 200,
   "task": "An old railway station near your home is going to be pulled down to make room for a supermarket. Write a letter to the town council. In your letter:\n– say who you are and why you are writing,\n– explain what the building means to the people who live there,\n– deal with the council's argument that the restoration would be too expensive,\n– suggest how the building could be used, and ask for a meeting."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 45,
   "title": "Writing 2 – informális levél",
   "min": 250,
   "max": 300,
   "task": "Your friend Alex wants to open a small business together with a very good friend and has asked for your opinion: \"Everybody says you should never work with friends. But who else can you trust?\" Write a letter to Alex. In your letter:\n– react to the plan,\n– describe what could go wrong and what could be wonderful about it,\n– tell the story of somebody who has tried something similar,\n– suggest what the two of them should settle before they begin."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Which mistake have you learned most from? Would you want to have avoided it?",
    "You are talking to somebody who gets stuck and cannot find the word. What do you do, and what would you want others to do for you?",
    "Read this statement aloud and comment on it: \"If a thing is from 2020, it ought to have the courage to say so.\"",
    "With a partner, decide what should happen to an empty school in the middle of a village. Discuss flats, a museum, a restaurant and a workshop.",
    "Give a two-minute talk: a smell, a sound or a taste that takes you back to another time.",
    "Should we bring extinct animals back to life if we can? Give reasons for your opinion."
   ]
  }
 ]
};
