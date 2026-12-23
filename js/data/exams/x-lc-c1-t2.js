// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-c1-t2",
 "exam": "LanguageCert",
 "level": "C1",
 "set": 2,
 "full": true,
 "minutes": 215,
 "title": "LanguageCert C1 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1760 szó és 26 kérdés, a hallás 1497 szó és 26 kérdés.",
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
     "Woman",
     "I don't mean to be difficult, but I specifically asked for a room at the back."
    ],
    [
     "Man",
     "I do apologise. I'm afraid that we're fully booked tonight, though I could move you first thing in the morning."
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "You'll never guess who I bumped into at the tax office. Our old maths teacher."
    ],
    [
     "Woman",
     "Mr Pruitt? He must be getting on for ninety!"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "It's high time we did something about that roof."
    ],
    [
     "Man",
     "I couldn't agree more, but have you any idea what they charge nowadays?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "I take back everything that I said about your cousin. He was a tower of strength when the cellar flooded."
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "You were rather hard on the new trainee this morning, if you don't mind my saying so."
    ],
    [
     "Man",
     "Was I? I only wanted him to realise how much was at stake."
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "The doctor says that there's nothing to worry about, but he'd like to run a few more tests, just to be on the safe side."
    ]
   ],
   "items": [
    {
     "q": "One. The woman says:",
     "o": [
      "No, thank you, I've already booked.",
      "In that case I'd like two rooms at the back.",
      "Very well, provided that I get some earplugs for tonight."
     ]
    },
    {
     "q": "Two. The man says:",
     "o": [
      "Yes, he's always hated mathematics.",
      "You wouldn't think so. He corrected my form for me.",
      "No, he's just turned ninety pounds over to me."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "I agree, the roof's in perfect condition.",
      "They charge up in about two hours.",
      "Whatever it is, it'll be cheaper than a new ceiling."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "I told you that he only needed a chance to show it.",
      "Yes, he can be terribly unreliable.",
      "So you're still not on speaking terms?"
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "Then you should be a little stricter.",
      "Yes, he's been with us for years.",
      "You could have done that without the audience."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "I'm sorry to hear that it's so serious.",
      "So you failed the test?",
      "That sounds sensible. When will you know more?"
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
     "Man",
     "I've been asked to give the speech at Hanna's leaving party, and I'm at a complete loss."
    ],
    [
     "Woman",
     "Why? You've worked with her for fifteen years."
    ],
    [
     "Man",
     "That's just it. Everything that's worth telling is something she wouldn't want told. The business with the fire alarm, for a start."
    ],
    [
     "Woman",
     "Oh, but everybody knows about the fire alarm."
    ],
    [
     "Man",
     "Everybody except the managing director. He's going to be sitting in the front row."
    ],
    [
     "Woman",
     "Then talk about what she's like when nobody's watching. When my mother was in hospital, she did half my work for a month and never mentioned it. I only found out from the files."
    ],
    [
     "Man",
     "I didn't know that."
    ],
    [
     "Woman",
     "You see? Neither does anybody else. Ask around. You'll have more than you can use by tomorrow."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "I'm calling about the painting which I sent in for valuation. A harbour, signed in the bottom left-hand corner."
    ],
    [
     "Man",
     "Yes, I've got it in front of me. I'm afraid I've got to disappoint you with regard to the signature. It was added later, and not very skilfully."
    ],
    [
     "Woman",
     "So it's worthless."
    ],
    [
     "Man",
     "Not so fast. We cleaned a corner of it, and there's a second picture underneath, which is considerably older. We'd need your permission to have it X-rayed."
    ],
    [
     "Woman",
     "And what would that cost me?"
    ],
    [
     "Man",
     "Nothing, if you agree to sell through us in the event that it turns out to be what I think it is."
    ],
    [
     "Woman",
     "And if I'd simply rather have my harbour back? My grandfather used to tell us stories about the little man in the boat."
    ],
    [
     "Man",
     "Then I'll wrap it up for you, with a heavy heart. Do sleep on it."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "How was the silent retreat? Seven days without a word, I'd have gone mad."
    ],
    [
     "Woman",
     "On the second day I nearly did. Not because of the silence. It was the man opposite me at breakfast. The way he ate his apple! By the third day I hated him with all my heart. I'd made up a whole life for him, divorced twice, mean to waiters."
    ],
    [
     "Man",
     "And then?"
    ],
    [
     "Woman",
     "On the last evening we were allowed to speak. He came up to me and thanked me. He said that he'd lost his wife in the spring, and that sitting opposite somebody so peaceful had done him a lot of good."
    ],
    [
     "Man",
     "Ouch."
    ],
    [
     "Woman",
     "I've never been so ashamed. I learned more from that than from all the meditation."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What is the man's difficulty?",
     "o": [
      "The managing director wants to see the speech first.",
      "The best stories might embarrass his colleague.",
      "He hardly knows Hanna."
     ]
    },
    {
     "q": "Conversation 1: What does the woman suggest that he should speak about?",
     "o": [
      "the fire alarm",
      "Hanna's illness",
      "Hanna's unnoticed kindness"
     ]
    },
    {
     "q": "Conversation 2: What has the man found out?",
     "o": [
      "There is another painting under the harbour.",
      "The painting was stolen.",
      "The signature is genuine."
     ]
    },
    {
     "q": "Conversation 2: Why does the woman hesitate?",
     "o": [
      "The picture has a personal value for her.",
      "The examination is too expensive.",
      "She does not trust the man."
     ]
    },
    {
     "q": "Conversation 3: What made the retreat hard for the woman?",
     "o": [
      "the poor food",
      "the habits of another guest",
      "the lack of conversation"
     ]
    },
    {
     "q": "Conversation 3: Why was she ashamed at the end?",
     "o": [
      "She had not recognised the man.",
      "She had judged somebody wrongly.",
      "She had broken the rules."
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
     "Thank you for the kind introduction. I'm a soil scientist, which at parties is usually the end of the conversation. So let me begin with a number. In a teaspoon of healthy garden soil there are more living creatures than there are people on this planet. Most of them have never been given a name. We know more about the surface of the moon than about what's under our boots."
    ],
    [
     "Speaker",
     "It takes nature somewhere between two hundred and a thousand years to produce a single centimetre of fertile soil. We can lose it in one afternoon, if a field's left bare and there's a thunderstorm. In England alone, about three million tonnes of it end up in the rivers every year. You can see it with the naked eye. When the water's brown after rain, that's not dirt, it's next year's bread."
    ],
    [
     "Speaker",
     "What do we do in our project? We've asked farmers to bury underpants. I'm perfectly serious. They have to be white, made of cotton, and they stay in the ground for eight weeks. Then you dig them up. If they look as good as new, you've got a problem. If there's nothing left except the elastic, you may congratulate yourself, since your soil's alive and hungry. More than four hundred farmers have taken part so far, and I've received some remarkable photographs."
    ],
    [
     "Speaker",
     "Behind the joke there's a serious purpose. Farmers have been lectured by people like me for decades, and quite rightly they're tired of it. A graph doesn't convince anybody. A pair of underpants does, especially if the neighbour's look worse. We've observed that those who've taken part are three times as likely to change their methods in the following year as those who've merely attended a talk."
    ],
    [
     "Speaker",
     "And what is it that they change? Mainly one thing: they plough less. The plough is a wonderful symbol, it's on coins and coats of arms. For the creatures in the soil it's an earthquake that comes round every autumn. Farmers who give it up often have lower harvests for the first three years, and that's the point at which many of them lose heart. After about five, most of them are earning more than before, chiefly because they need less diesel."
    ],
    [
     "Speaker",
     "If you've only got a balcony, there's one thing that you can do. Buy compost without peat. It'll say so on the bag. Peat comes from bogs, and a bog stores more carbon than a forest of the same size. It'd be a pity to dig it up for the sake of a few geraniums."
    ]
   ],
   "items": [
    {
     "q": "The number of living things in a ___ of soil is larger than the world's population."
    },
    {
     "q": "Producing one centimetre of fertile soil takes at least ___ years."
    },
    {
     "q": "For the experiment, farmers bury ___ made of cotton."
    },
    {
     "q": "In good soil, only the ___ is left after eight weeks."
    },
    {
     "q": "After the experiment, many farmers ___ less."
    },
    {
     "q": "In the first three years the ___ are often smaller."
    },
    {
     "q": "People with a balcony should buy compost that contains no ___."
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
     "My guest this evening reads other people's diaries for a living. Dr Agnes Farrow runs an archive of private diaries which now contains some twenty-three thousand volumes. Dr Farrow, isn't it a little indecent?"
    ],
    [
     "Agnes",
     "I used to ask myself that every morning on the bus. Then I noticed something odd. Hardly any diary's really addressed to nobody. People explain who Uncle Fred is. Why should they explain that to themselves? Somewhere at the back of their mind there's a reader, and I like to think that it might be me."
    ],
    [
     "Presenter",
     "How did the archive come about?"
    ],
    [
     "Agnes",
     "Through a skip. In 1994 I was walking past a house that was being cleared, and there was a box with forty-one notebooks in it, all from the same woman, a telephone operator from Croydon. I took them home on the underground, in two journeys. I read them for a whole winter. She never did anything that would get you into a history book. When I'd come to the last page, I felt that I'd lost a friend, and I wrote a small article about her. The next thing I knew, parcels were arriving from all over the country."
    ],
    [
     "Presenter",
     "What do historians find in them that they can't find elsewhere?"
    ],
    [
     "Agnes",
     "What people didn't think was important. In the week in which the war broke out, my telephone operator wrote four lines about it and a page and a half about a pair of shoes that didn't fit. It's not that she was superficial. That's how a life feels from the inside. The headlines come later."
    ],
    [
     "Presenter",
     "Do people lie in their diaries?"
    ],
    [
     "Agnes",
     "Constantly, and it's the best thing about them! A man from Leeds wrote every evening for eleven years that he'd given up smoking. You learn a good deal more from that than from the truth. What I'm cautious about is something else. People write when they're unhappy. If things are going well, there's a gap of three months, and then it says, sorry, dear diary, I've been so busy. So if you only read what's there, you'll believe that everybody was miserable."
    ],
    [
     "Presenter",
     "Do you ever turn a diary down?"
    ],
    [
     "Agnes",
     "We've got one rule: if a person who's mentioned in it could be hurt, it's locked away for as long as necessary. There's a safe in the cellar. A daughter brought us something last year and asked us to keep it closed until 2090. I haven't looked inside. I'd be lying if I said that I hadn't thought about it."
    ],
    [
     "Presenter",
     "Most people type their thoughts into a telephone today. Will there be anything left for your successors?"
    ],
    [
     "Agnes",
     "Everybody assumes that I'll be gloomy about this. There's never been so much written down as today. The question's whether anyone will still know the password. Paper's patient. You can leave it in an attic for a hundred years, and it doesn't ask you for an update."
    ],
    [
     "Presenter",
     "And your own diary? Will it go to the archive as well?"
    ],
    [
     "Agnes",
     "I've never kept one. I tried it once, for a week. I kept correcting it for the reader."
    ]
   ],
   "items": [
    {
     "q": "How does Agnes justify reading private diaries?",
     "o": [
      "The writers are all dead.",
      "The writers seem to expect a reader.",
      "The families have given their permission."
     ]
    },
    {
     "q": "What led to the founding of the archive?",
     "o": [
      "a request from historians",
      "a family's inheritance",
      "a chance discovery"
     ]
    },
    {
     "q": "What does the example of the shoes show?",
     "o": [
      "how people experience their own time",
      "how poor people were at the time",
      "how badly informed people were"
     ]
    },
    {
     "q": "What is Agnes careful about?",
     "o": [
      "Diaries often have missing pages.",
      "Diaries contain too many lies.",
      "Diaries give a one-sided picture of people's mood."
     ]
    },
    {
     "q": "What does she admit about the diary in the safe?",
     "o": [
      "She would like to know what it says.",
      "She regrets having accepted it.",
      "She has read a part of it."
     ]
    },
    {
     "q": "What is her view of digital diaries?",
     "o": [
      "They contain nothing of interest.",
      "It may be impossible to open them later.",
      "There are too few of them."
     ]
    },
    {
     "q": "Why does she not keep a diary?",
     "o": [
      "She has got no time for it.",
      "She is afraid that somebody might find it.",
      "She could not stop thinking of the reader."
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
   "text": "The village that sold its darkness\n\nWhen the last mine closed, there was not much left in Kielder that anyone would have wanted to buy. The northern English village had rain, sheep and the largest artificial forest in the country. What it also had, although nobody had thought of it as a possession, was darkness. On a clear night in this corner of Northumberland, some four thousand stars can be seen with the naked eye. In the middle of London, one can be glad to count twenty.\n\nThe idea of making something of this came from Gary Fildes, a former bricklayer who had been looking at the sky in secret since his teens. He had kept quiet about his hobby on the building sites, he once explained, because he did not want to be laughed at. In 2008 an observatory made of wood was opened on a hill above the village. It was planned for a few hundred enthusiasts a year. More than twenty thousand people came, and the evenings were booked out months in advance.\n\nDarkness, however, has to be looked after like any other raw material. In order to be recognised as a Dark Sky Park, the area had to replace its street lamps and persuade the owners of farms and guest houses to point their lights downwards. There was some grumbling at the parish meetings, mostly from people who feared for their safety. It died down when the first electricity bills arrived. The new lamps use less than half as much power, and the number of burglaries, never very high, has not changed.\n\nNot only stargazers have benefited. Moths, bats and migrating birds, all of which are confused by artificial light, have become more numerous, and doctors who came to a conference in the village reported, somewhat to their own surprise, that they had not slept so well for years.\n\nThere is, of course, an irony in all this, and the locals are well aware of it. The more people come to see the dark, the more headlights there are on the road. The observatory now asks its guests to arrive before sunset, and to use red torches if they have to walk to their cars. \"We sell nothing,\" says one of the guides, \"and we have to be terribly careful not to run out of it.\"",
   "items": [
    {
     "q": "Before the observatory was built, the villagers were proud of their dark sky.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "Fildes did not tell his workmates about his interest in the stars.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The observatory attracted far more visitors than expected.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The new street lamps have led to more crime.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The success of the project could endanger the very thing it depends on.",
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
   "text": "In praise of the amateur\n\nThe word amateur has come down in the world. Today it is what we call a plumber whose pipes leak. [1] In the eighteenth century, it was the professional who was looked down on, since he did for money what a gentleman did out of passion.\n\nA good deal of what we know about the world we owe to such people. Charles Darwin never held a post at a university. The planet Uranus was discovered by a musician who made his telescopes at home and, so it is said, had his sister feed him while he was polishing the mirrors. [2] Even in our own day, a third of all newly discovered insects in Europe are described by people who sit behind a counter or drive a bus during the week.\n\nWhat do they have that the experts lack? Time, to begin with. A professor must publish something every year if he wants to keep his job. [3] It is precisely such long series of observations that are worth their weight in gold today, now that we wish to know how the climate has changed our plants and animals.\n\nThen there is the freedom to be wrong. [4] He may follow an absurd idea for years, and once in a while it turns out not to have been absurd after all.\n\nWe should not become sentimental about it, though. For every Uranus there are a thousand home-made theories that Einstein was mistaken, and most universities have a drawer for them. [5] They write to the experts, they ask to be corrected, and they do not take offence.\n\nThe internet has brought the two worlds closer together. Tens of thousands of volunteers count penguins on satellite pictures or decipher old ships' logs from their kitchen tables. [6] They have since had to admit that ten laymen who check each other make fewer mistakes than a single tired specialist.",
   "bank": [
    [
     "A",
     "An amateur can watch the same pond for four decades."
    ],
    [
     "B",
     "Researchers were sceptical at first about the quality of the results."
    ],
    [
     "C",
     "He had to be careful not to take his hands off the glass."
    ],
    [
     "D",
     "Nobody will cut off his funds, because he has none."
    ],
    [
     "E",
     "From then on he was only allowed to work with plumbers."
    ],
    [
     "F",
     "The best amateurs are those who know what the drawer is for."
    ],
    [
     "G",
     "Originally it meant nothing more than a person who loves something."
    ],
    [
     "H",
     "This law was abolished again a few years later."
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
   "instructions": "Négy ember ír arról, miért hagyott fel valamivel. Kire igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "A. Dorothea, flying\nI used to be on a plane twice a month, and I had the gold card to prove it. I did not stop because I am a better person than you. I stopped because my daughter, who was nine at the time, had drawn our family for school, and I was the aeroplane. Since then I have gone by train, and I have been to fewer places. I have also found out that most of the meetings for which I crossed the continent could have been a telephone call. My company was not pleased at first. When they added up what they were saving on tickets and hotels, they made it a rule for everybody. I am now cursed by colleagues whom I have never met.\n\nB. Rafe, sugar\nEverybody had warned me about the first week, and I must say that they had not exaggerated. I dreamed about doughnuts. I snapped at a traffic warden. After a month something odd happened: a carrot tasted sweet. I felt as if I had been let into a secret. It is only fair to mention the other side as well. I became a dreadful bore. I read out the labels on other people's yoghurts. At a christening in May, my own brother asked me whether I would mind standing somewhere else. I now eat a piece of cake whenever somebody has baked one for me, and I am told that I am bearable again.\n\nC. Yusuf, the news\nFor most of my life I had checked the headlines before my feet touched the floor. Then I spent nineteen days on a cargo ship without a connection. When we came into port, I bought three newspapers and settled down to find out what I had missed. It took me twenty minutes, and it could have been the same paper that I had read before we sailed. I do not claim that ignorance is a virtue. I subscribe to one weekly now, and I read it from cover to cover, including the letters. What has changed is that I finish things. I had forgotten that a newspaper has a last page.\n\nD. Greta, being on time\nYou will think that this is a joke. All my life I had been five minutes early, and all my life I had been furious with everybody else. My doctor, who had been treating me for high blood pressure, asked me to be late on purpose, once a day, as an experiment. I felt physically sick the first time. I was four minutes late for the hairdresser, and she had not even noticed. It dawned on me how many hours I had spent standing on pavements looking at my watch. I am still punctual when it matters. My blood pressure has come down, and so has the number of people I am angry with.",
   "bank": [
    [
     "A",
     "Dorothea"
    ],
    [
     "B",
     "Rafe"
    ],
    [
     "C",
     "Yusuf"
    ],
    [
     "D",
     "Greta"
    ]
   ],
   "items": [
    {
     "q": "got on other people's nerves for a while?"
    },
    {
     "q": "was persuaded by a child's view of things?"
    },
    {
     "q": "followed a piece of medical advice?"
    },
    {
     "q": "started because of circumstances and not because of a decision?"
    },
    {
     "q": "has changed the lives of other people without wanting to?"
    },
    {
     "q": "has given up the strict version of the new rule?"
    },
    {
     "q": "realised how much time had been wasted by waiting?"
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
   "text": "The great stink\n\nIn the summer of 1858 the curtains of the Houses of Parliament in London were soaked in chalk and lime. The members were trying to keep out a smell which had become so overpowering that some of them could speak only with a handkerchief pressed to their faces. A plan to move the government to Oxford was discussed in earnest. The cause of the misery was flowing past the windows. For centuries, the waste of the city had been collected in pits and sold to farmers, but the invention of the flushing toilet had changed all that. Two and a half million people were now emptying their lavatories into the Thames.\n\nThe poor had been living with the consequences for a long time. In three great epidemics, cholera had killed more than thirty thousand Londoners. Hardly anyone at the time suspected the drinking water. The leading experts were convinced that diseases were caused by bad air, and a doctor called John Snow, who had proved the contrary with the help of a map and a water pump in Soho, was politely ignored. He died in the very summer of the stink, without having been believed.\n\nIt was therefore for the wrong reason that Parliament did the right thing. If the smell was deadly, it had to disappear. Within eighteen days a law was passed, and three million pounds were made available to an engineer called Joseph Bazalgette, whose plans had been gathering dust in a drawer for years. He proposed building over a hundred kilometres of large sewers which would collect the waste before it reached the river and carry it to the east, beyond the edge of the city.\n\nWhat makes Bazalgette remarkable is less his plan than a calculation. He worked out how wide the tunnels had to be for the densest population that he could imagine, allowing generously for every person. Then he looked at the result and said that this was only going to be done once, and that there was always the unforeseen. He doubled the diameter. Had he not done so, the system would have overflowed in the 1960s, when the first tower blocks went up.\n\nThree hundred and eighteen million bricks were used, and brick prices rose so sharply that builders throughout the south of England complained. The workers dug largely by hand. When the last section was completed, the river became cleaner and the epidemics stopped, with a single exception. In 1866 cholera broke out once more, in the only part of the city which had not yet been connected. It was this that finally convinced the doubters of what Snow had been saying all along.\n\nThere is a small monument to Bazalgette on the bank of the Thames, and most people walk past it. Hardly anybody realises that the elegant riverside road on which they are walking is itself the lid of one of his sewers. It is probably the fate of all good engineers. As long as everything works, no one asks who built it.",
   "items": [
    {
     "q": "What were the curtains of Parliament treated with?"
    },
    {
     "q": "Which invention had made the situation worse?"
    },
    {
     "q": "What did most experts believe to be the cause of diseases?"
    },
    {
     "q": "How long did it take to pass the law?"
    },
    {
     "q": "What did Bazalgette do with the size of the tunnels he had calculated?"
    },
    {
     "q": "What became more expensive because of the project?"
    },
    {
     "q": "What did the outbreak of 1866 prove?"
    },
    {
     "q": "What is on top of one of the sewers today?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 1 – hivatalos panaszlevél",
   "min": 150,
   "max": 200,
   "task": "You took part in a five-day language course which had been advertised as \"small groups, experienced teachers, quiet location\". There were nineteen people in your group, the teacher changed twice, and there was a building site next door. Write a formal letter to the organisers. In your letter:\n– describe the course which you had booked,\n– compare it with what you were actually given,\n– mention something that was good,\n– say what you expect and by when."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 45,
   "title": "Writing 2 – cikk",
   "min": 250,
   "max": 300,
   "task": "A magazine is collecting personal essays for its series \"Things I have given up\". Write a lively article of your own. In your article:\n– say what you gave up and what the reason was,\n– describe the first days,\n– say how the people around you reacted,\n– reflect on whether it was worth it, and whether you would recommend it."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Which small thing in your daily life would you find hardest to give up, and why?",
    "Your neighbour's garden lights shine into your bedroom all night. Talk to the neighbour and find a solution.",
    "Read this statement aloud and comment on it: \"As long as everything works, no one asks who built it.\"",
    "With a partner, plan an evening that shows people how much light there is in your town at night. Discuss the place, the time, the guests and the costs.",
    "Give a two-minute talk: an invention that solved one problem and created another.",
    "Would you allow other people to read your diary or your messages a hundred years from now? Why, or why not?"
   ]
  }
 ]
};
