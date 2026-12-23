// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-c1-t1",
 "exam": "LanguageCert",
 "level": "C1",
 "set": 1,
 "full": true,
 "minutes": 215,
 "title": "LanguageCert C1 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1669 szó és 26 kérdés, a hallás 1485 szó és 26 kérdés.",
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
     "I've been over the figures twice, and I still can't make them add up."
    ],
    [
     "Woman",
     "You've been staring at that screen since seven. Why don't you let somebody with a fresh pair of eyes have a go?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "I gather you've turned down the promotion. I must say, that raised a few eyebrows upstairs."
    ],
    [
     "Man",
     "So I've heard. But it would've meant managing people instead of doing the work that I'm good at."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "Had I known that you were allergic to nuts, I'd never have ordered the cake."
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "The landlord's putting the rent up again, by nine per cent this time."
    ],
    [
     "Man",
     "Can he actually do that? I thought that there was a limit."
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "I was wondering whether you might be able to put in a word for me with your old firm."
    ],
    [
     "Woman",
     "I'd be happy to, only I didn't exactly leave on the best of terms."
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "They've postponed the hearing until the spring, which is the third time now."
    ],
    [
     "Man",
     "You must be at the end of your tether."
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "No, my eyes are perfectly all right, thanks.",
      "You're right, I can't see the wood for the trees any more.",
      "Seven would suit me better than eight."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "I'm sure you'll make an excellent manager.",
      "Well, I admire you for knowing your own mind.",
      "Then you'd better apply before they find someone."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "Don't worry, there's plenty of fruit left.",
      "I knew that you'd forgotten the cake.",
      "Yes, I'd love another slice."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "He's lowered it by nine per cent.",
      "I'm thinking of buying a flat for him.",
      "That's precisely what I intend to find out."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "I didn't know that you were still working there.",
      "Ah. Then it might do me more harm than good.",
      "Great, I'll tell them that you're coming back."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "No, it only starts at three.",
      "I am. I just want it to be over, whichever way it goes.",
      "Yes, it went much better than expected."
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
     "So you've read my manuscript. Be honest."
    ],
    [
     "Man",
     "The first hundred pages, I couldn't put them down. The brother's a wonderful character, you can practically smell his pipe."
    ],
    [
     "Woman",
     "I can hear a \"but\" coming."
    ],
    [
     "Man",
     "Well, he dies on page a hundred and four, and I went into mourning. I kept waiting for somebody to take his place. The sister's a decent woman, but I wouldn't share a railway compartment with her."
    ],
    [
     "Woman",
     "He has to die, though. The whole second half depends on it."
    ],
    [
     "Man",
     "I don't dispute that. I'm only asking whether it has to be so early. What if he were seriously ill for a while? He'd be marvellous as a patient."
    ],
    [
     "Woman",
     "That's not a bad idea at all. It'd mean rewriting six chapters."
    ],
    [
     "Man",
     "You've got until March."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "Did you see that the bakery on the corner's closing?"
    ],
    [
     "Woman",
     "I did, and I've got a bad conscience about it. When did you last buy anything there?"
    ],
    [
     "Man",
     "At Easter, I suppose. It's just that the supermarket's on my way home."
    ],
    [
     "Woman",
     "Exactly, and so it is for everybody. And now we're all going to stand in front of the empty window and say what a shame it is. There's even a petition. I refused to sign it."
    ],
    [
     "Man",
     "You refused? You of all people?"
    ],
    [
     "Woman",
     "I'd have felt like a hypocrite. A signature doesn't cost anything. A loaf a week would've cost four pounds, and they'd still be in business."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "How's your father settling in at the home?"
    ],
    [
     "Man",
     "Surprisingly well, considering that he'd threatened to chain himself to the radiator. Within a week he'd found three people to play cards with, and now he's complaining that we visit at inconvenient times."
    ],
    [
     "Woman",
     "So you needn't have worried."
    ],
    [
     "Man",
     "I needn't have worried about him. It's my mother who puzzles me. We all assumed that she'd be relieved, after nursing him for four years. She's redecorated the flat, she's booked a cruise, and then in the middle of a sentence she stops, because she's listening for him."
    ],
    [
     "Woman",
     "Give her time."
    ],
    [
     "Man",
     "That's what she says to me. She's coping. I'm the one who isn't, apparently."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What is the man's main criticism of the manuscript?",
     "o": [
      "The most interesting character disappears too soon.",
      "The sister is not believable.",
      "The first part is too long."
     ]
    },
    {
     "q": "Conversation 1: How does the woman react to his suggestion?",
     "o": [
      "She sees its value in spite of the work involved.",
      "She feels insulted by it.",
      "She rejects it because of the deadline."
     ]
    },
    {
     "q": "Conversation 2: Why did the woman not sign the petition?",
     "o": [
      "She prefers the supermarket.",
      "She did not think that it would be successful.",
      "She thought it would be dishonest of her."
     ]
    },
    {
     "q": "Conversation 2: What does she imply about the closure?",
     "o": [
      "The bakery was too expensive.",
      "The customers are responsible for it.",
      "The supermarket used unfair methods."
     ]
    },
    {
     "q": "Conversation 3: What does the man say about his father?",
     "o": [
      "He has adapted more easily than expected.",
      "He feels lonely without his wife.",
      "He is trying to get back home."
     ]
    },
    {
     "q": "Conversation 3: What has surprised the man about his mother?",
     "o": [
      "She has gone on a cruise without telling him.",
      "She has not visited his father.",
      "She has not simply been relieved."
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
     "Good evening. My name's Imogen Hale, and I've been asked to talk to you about a profession that hardly anybody knows exists. I'm a book conservator. I don't restore books, and I'd like to be pedantic about that straight away. A restorer makes an old thing look new. A conservator makes sure that it doesn't get any older, and keeps their fingers off everything else."
    ],
    [
     "Speaker",
     "People expect me to say that the greatest enemy of books is fire, or perhaps mice. In terms of numbers, it's neither. It's the paper itself. From about 1850 onwards, paper was made from wood instead of rags, and wood pulp contains acid. A Bible from the sixteenth century will quite happily survive us all. A newspaper from 1920 falls to pieces as soon as you look at it. We've got something like seventy kilometres of shelves in this library, and a third of what's on them is slowly burning, without any flames."
    ],
    [
     "Speaker",
     "What can be done about it? You can treat whole books in a bath of a mild alkaline solution. It works, and it costs roughly fifteen pounds per volume. Now multiply that by two million, and you'll understand why I spend half my time writing applications for money instead of mending paper."
    ],
    [
     "Speaker",
     "The question that keeps me awake is therefore not how, but which. Who decides what will still exist in three hundred years? We used to leave it to the professors, and they chose the great names, of which there are ten copies elsewhere. Four years ago we changed the system. We now give priority to anything of which we hold the only known copy. And so it's come about that last month I spent nine days on a price list from a button factory. My colleagues teased me. Then a historian rang from Leipzig. She'd been searching for that very list for six years."
    ],
    [
     "Speaker",
     "Let me say a word about gloves, since I'm always asked. In films, people put on white cotton gloves before they touch a manuscript. Please don't. You can't feel anything with them, and that's how pages get torn. Clean, dry hands are far better. The gloves are for the photographers, who like the look of them."
    ],
    [
     "Speaker",
     "The loveliest finds are those that nobody intended to leave us. In the course of my career I've come across a pressed violet, a dentist's bill and a rasher of bacon, which had evidently been used as a bookmark around 1780. It's still in there. We discussed for a whole afternoon whether to remove it, and we came to the conclusion that by now it was part of the book."
    ]
   ],
   "items": [
    {
     "q": "The speaker insists that she is not a ___ of books."
    },
    {
     "q": "The greatest threat to books from after 1850 is the ___ in the paper."
    },
    {
     "q": "Treating a single volume costs about ___ pounds."
    },
    {
     "q": "The library now gives priority to books of which it has the only known ___."
    },
    {
     "q": "She recently spent nine days on a price list from a ___ factory."
    },
    {
     "q": "She advises against wearing ___ when handling manuscripts."
    },
    {
     "q": "Around 1780 somebody used a piece of ___ as a bookmark."
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Listening 4 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "Should children be paid for good marks? With me are Dr Priya Nair, who's an economist, and Tom Ashcroft, who's been head of a school in Hull for twenty years. Dr Nair, you've run an experiment on this."
    ],
    [
     "Priya",
     "With eighteen thousand pupils, yes, and I'll admit that I went into it expecting a disaster. I was brought up to believe that learning's its own reward. In some of the schools we paid children for their exam results, and there I'd have been proved right. Nothing happened. The marks stayed exactly where they were."
    ],
    [
     "Presenter",
     "So that's the end of the story?"
    ],
    [
     "Priya",
     "It would've been if we hadn't tried something else as well. In another group we didn't pay for results, we paid for reading books. Two dollars for each one, with a short test. Those children improved considerably, and here's what I hadn't expected: the effect was still there a year after we'd stopped paying."
    ],
    [
     "Tom",
     "May I ask what the difference was, in your opinion?"
    ],
    [
     "Priya",
     "Children know how to read a book. They haven't got the faintest idea how to get a better mark. If you promise me a fortune for growing ten centimetres, I'll be extremely motivated, and I still won't grow."
    ],
    [
     "Tom",
     "That's precisely what I see every day, and it's why I've come round to a part of what you're saying. My quarrel's with something else. In my school there are children whose parents would take that money off them on the way home. And there are others whose grandparents have been handing over twenty pounds for every top mark since they were six. We're not introducing payment, it's already there. It just isn't there for the poor."
    ],
    [
     "Presenter",
     "That almost sounds like an argument in favour."
    ],
    [
     "Tom",
     "I'm as surprised as you are. No, what I object to is the moment when it becomes normal. A few years ago we gave out vouchers for picking up litter. It worked splendidly. Then the money ran out, and I saw a girl walk past a bottle and say, it's not worth it any more. Before the vouchers, that girl used to pick things up for nothing."
    ],
    [
     "Priya",
     "That's a well-known effect, and I take it seriously. If somebody already enjoys a thing, you mustn't pay them for it, you'll spoil it. I'd never pay a child who loves reading. But the ones we were dealing with had never finished a book in their lives. There was nothing there to spoil."
    ],
    [
     "Presenter",
     "So how do you tell one from the other?"
    ],
    [
     "Priya",
     "You can't do it from an office. You'd have to ask the teachers."
    ],
    [
     "Tom",
     "Finally! Do you know, in twenty years nobody from a ministry has ever said that sentence to me?"
    ],
    [
     "Presenter",
     "If you had a hundred thousand pounds for your school tomorrow, Mr Ashcroft, what would you do with it?"
    ],
    [
     "Tom",
     "I'd hire a librarian. We used to have one, Mrs Peel. She didn't pay anybody anything. She'd say to the worst troublemaker in the building, I've put something aside for you, but I'm not sure you're old enough for it. He'd have read the telephone directory after that."
    ],
    [
     "Priya",
     "I'd like to run a study on Mrs Peel."
    ]
   ],
   "items": [
    {
     "q": "What did Dr Nair believe before the experiment?",
     "o": [
      "Children would ask for more money.",
      "Paying children would not work.",
      "Poor pupils would benefit most."
     ]
    },
    {
     "q": "What surprised her about the children who read books?",
     "o": [
      "The improvement lasted.",
      "They read more than two books a week.",
      "They did not want the money."
     ]
    },
    {
     "q": "Why does she mention growing ten centimetres?",
     "o": [
      "to show that the rewards were too small",
      "to show that motivation alone is not enough",
      "to show that children are impatient"
     ]
    },
    {
     "q": "What does Tom point out about payment for marks?",
     "o": [
      "It already exists in better-off families.",
      "It would cost the school too much.",
      "It should be left to grandparents."
     ]
    },
    {
     "q": "What did the vouchers for litter show?",
     "o": [
      "A reward can destroy good habits.",
      "Children do not care about their school.",
      "Children prefer vouchers to money."
     ]
    },
    {
     "q": "What do the two speakers agree on?",
     "o": [
      "Ministries should run more experiments.",
      "Every child should be paid for reading.",
      "Teachers know best which pupils need a reward."
     ]
    },
    {
     "q": "What was Mrs Peel's method?",
     "o": [
      "She was strict with troublemakers.",
      "She made pupils curious.",
      "She gave out small presents."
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
   "text": "Places that do not exist\n\nIn the 1930s, two American mapmakers, Otto Lindberg and Ernest Alpers, were worried that their work would be stolen. Drawing an accurate map took years; copying one took an afternoon. So they mixed up their initials, made the word Agloe out of them, and put a town of that name at a lonely crossroads in the state of New York. If Agloe ever turned up on a competitor's map, they would have him.\n\nA few years later it did. It appeared on a map published by Rand McNally, one of the biggest names in the business, and the two men called their lawyers. The company's defence, however, was watertight. Its mapmakers had looked the place up in the county records, and there it was: the Agloe General Store. Somebody had built a shop at the crossroads, had seen the name on a map distributed by a petrol company, and had supposed that this was what the area was called. The invented town had become real because people had believed in it.\n\nIt would be wrong to think of Agloe as a mere curiosity. So-called trap streets, little lanes that lead nowhere and were never built, have been found on maps in many countries, and dictionaries and encyclopaedias have used the same trick with invented words and invented people. Publishers do not like to talk about it. When they are asked, most of them deny the practice, and it is easy to see why: a customer who learns that one street is false will begin to wonder about the others.\n\nWhether the traps are of any use in court is another matter. In a famous American case, the judges decided that facts cannot be owned by anybody, and that a false fact which is presented as a true one must be treated in the same way. Whoever publishes a lie as the truth, they argued, cannot complain if he is believed.\n\nAs for Agloe, its shop closed long ago, and the name has been removed from the maps, only to return on some of the digital ones, where it was entered by admirers. Every now and then a car stops at the crossroads. The visitors get out, look at the empty field, and take a photograph of nothing in particular. It must be one of the few places in the world that people travel to because it is not there.",
   "items": [
    {
     "q": "The mapmakers invented Agloe in order to protect their work.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "Rand McNally had copied the name from the two men's map without checking it.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "Most publishers openly admit that they use such traps.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "According to the judges, an invented fact on a map is protected by law.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "Agloe can again be found on certain maps today.",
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
   "text": "The wisdom of the muddy path\n\nLook at almost any park from above, and you will discover two sets of paths. One of them was drawn by an architect. [1] Planners call these unofficial routes desire paths, a surprisingly poetic term for something that is often regarded as a nuisance.\n\nThe usual reaction is to defend the lawn. Signs go up, then a low fence, and finally a hedge. [2] Those who work in the field have a saying for it: the pedestrian always wins, but it can take him years to prove it.\n\nSome institutions have drawn a different conclusion. When a university in Michigan put up a number of new buildings, it did not lay any paths between them at first. [3] In the spring, the tracks were photographed from a helicopter and paved. Seen from the air, the result looks like the work of a madman. [4] It is a design that no committee would have approved, had anybody submitted it on paper.\n\nIt would be tempting to conclude that people always know best, and that planners should simply get out of the way. The truth is less comfortable. A path tells us where the many have walked. [5] An old lady with a walking frame leaves no trace in the mud, nor does a woman who avoids the short cut after dark. Anyone who reads only the tracks will build a city for the young, the fit and the fearless.\n\nPerhaps the real lesson lies in the order of things. We are used to planning first and observing afterwards, usually when it is too late and too expensive to change anything. [6] This demands a virtue which is rarer in town halls than money: the patience to leave something unfinished, and to look at it for a while.",
   "bank": [
    [
     "A",
     "Within weeks there is a gap in it, just wide enough for one person."
    ],
    [
     "B",
     "That is why there are no longer any lawns in the city."
    ],
    [
     "C",
     "For this reason helicopters have been banned from the area."
    ],
    [
     "D",
     "The desire path suggests doing it the other way round."
    ],
    [
     "E",
     "On the ground, nobody has ever been known to leave it."
    ],
    [
     "F",
     "It sowed grass and waited for a whole winter."
    ],
    [
     "G",
     "It says nothing about those who did not dare to."
    ],
    [
     "H",
     "The other has been trodden into the grass by people in a hurry."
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
   "instructions": "Négy könyvkritikát olvasol. Melyikre igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "A. The Salt Road\nHarriet Voss has walked the four hundred kilometres along which salt was once carried from the coast to the monasteries inland, and she has read everything that was ever written about them. That is the trouble. No sooner has she met a shepherd who might have something to say than she remembers a document of 1347. One longs for her to put down the notebook and get rained on. When she finally does, in the splendid ninth chapter, lost in the fog with a blister and a borrowed dog, she turns out to be a very funny writer indeed. Start there, and then decide whether you want the rest.\n\nB. An Honest Thief\nWe are told on the cover that this is a novel. Anyone who has followed the newspapers over the last few years will recognise the banker, his third wife and the yacht, and the author's lawyers have evidently earned their fee, for there is a note on the first page stating that every resemblance is accidental. As gossip, it is delicious. As literature, it suffers from the fact that nobody in it changes, learns or regrets anything. I read it in one sitting and could not have told you the next morning how it ended.\n\nC. Small Hours\nTwelve stories, all of which take place between two and five in the morning: a baker, a nurse, a man who cannot find his way out of a car park. Miriam Oduya's publisher tells us that she works nights herself, on the switchboard of a taxi firm, and one believes it at once. She never explains. There were moments when I turned back, convinced that I had missed a page, and discovered that the missing piece had been in front of me all the time. This is her first book. I sincerely hope that nobody gives her a prize and a quiet study.\n\nD. How to Lose an Argument\nProfessor Lindgren's thesis can be summed up in a sentence: those who want to convince others should begin by admitting where they are wrong. He has turned this sentence into three hundred pages. The examples from marriage counselling are illuminating; the ones from politics seem to come from a happier century. What I did not expect was that the book would work on me. I had prepared some rather unkind remarks about its length. Having read chapter five, I feel obliged to say first that my own reviews are frequently too long as well.",
   "bank": [
    [
     "A",
     "The Salt Road"
    ],
    [
     "B",
     "An Honest Thief"
    ],
    [
     "C",
     "Small Hours"
    ],
    [
     "D",
     "How to Lose an Argument"
    ]
   ],
   "items": [
    {
     "q": "The reviewer suggests not beginning on page one."
    },
    {
     "q": "The book has had an influence on the reviewer's own behaviour."
    },
    {
     "q": "The book seems to be based on real people."
    },
    {
     "q": "The author leaves a lot for the reader to work out."
    },
    {
     "q": "The author's knowledge gets in the way of the book."
    },
    {
     "q": "The reviewer found it entertaining but easy to forget."
    },
    {
     "q": "The reviewer fears that success might harm the author."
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
   "text": "The orchestra without a conductor\n\nIn the winter of 1922, an unusual concert took place in Moscow. The musicians sat in a circle, some of them with their backs to the audience, and there was nobody standing in front of them. Persimfans, as the orchestra called itself, had abolished the conductor. In a society without masters, its founder argued, there was no need for a man with a stick.\n\nWhat sounded like a political gesture turned out to be extremely hard work. Every decision, from the speed of a movement to the length of a single note, had to be discussed. A committee was elected to prepare each piece, and one member always sat in the hall during rehearsals and reported on what could be heard there. Critics had come in order to laugh. They were astonished to find that the playing was more precise than that of most traditional orchestras, since every musician had to know not only his own part but everybody else's as well.\n\nFame followed quickly. The French composer Darius Milhaud heard the group in 1926 and remarked drily that a conductor would have achieved the same result, only a little faster. He had put his finger on the weak spot. The number of rehearsals which the orchestra needed was enormous, and the players, who also had other jobs, were exhausted. Quarrels broke out, not about politics but about money and about solos. In 1932, after ten seasons, Persimfans gave its last concert.\n\nThe idea, however, refused to die. In New York, the Orpheus Chamber Orchestra has been playing without a conductor since 1972. Here, the leadership changes from piece to piece: a cellist who has shaped the Haydn in the first half of the evening will take a seat in the last row for the Mozart after the interval. The group has won several prizes, and business schools send their students to its rehearsals. What they expect to see is harmony. What they witness is a room full of people interrupting each other.\n\nThe researcher Richard Hackman, who studied more than seventy orchestras, was interested in a simple question: how satisfied are the musicians with their work? Orchestral players came out just behind prison guards. In string quartets, on the other hand, satisfaction was higher than in any other profession he had examined. The members of Orpheus were much closer to the quartets. Hackman did not conclude that conductors ought to be abolished, and he warned managers against copying the model too eagerly. Not having a boss, he wrote, does not mean that there is less leadership. It means that there is a great deal more of it, and that it hurts.\n\nAsked what she had learned in twenty years with the orchestra, a viola player said that it was the art of losing a vote and then playing the passage as if it had been her own idea.",
   "items": [
    {
     "q": "What did the founder consider unnecessary in a society without masters?"
    },
    {
     "q": "Where did one of the members sit during rehearsals?"
    },
    {
     "q": "What did the players have to know besides their own part?"
    },
    {
     "q": "According to Milhaud, what would have been different with a conductor?"
    },
    {
     "q": "Name one of the two things that the players quarrelled about."
    },
    {
     "q": "Who comes to watch the rehearsals of Orpheus?"
    },
    {
     "q": "Which musicians were the most satisfied with their work?"
    },
    {
     "q": "What did Hackman tell managers not to do?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 1 – jelentés",
   "min": 150,
   "max": 200,
   "task": "The library where you work as a volunteer would like to know why so few young people use it. You have asked fifty people between fifteen and twenty-five. Write a formal report for the head of the library. In your report:\n– say how you collected the information,\n– describe the most important results,\n– explain possible reasons,\n– recommend two measures and say what you expect from them."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 45,
   "title": "Writing 2 – informális levél",
   "min": 250,
   "max": 300,
   "task": "Your English-speaking friend Robin has written to you: \"They've offered me the job of head of department. More money, my own office, and I'd be the boss of the people I've been having lunch with for eight years. I can't sleep. You've known me for a long time. What would you do?\" Write a letter to Robin. In your letter:\n– say how you see Robin and what Robin is good at,\n– describe what could change between Robin and the colleagues,\n– tell a story from your own experience or that of somebody you know,\n– give advice and explain it."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What does your job or your studies demand of you that nobody had told you about before?",
    "A colleague has made a mistake which has cost the company a lot of money, and nobody has noticed yet except you. What do you do, and why?",
    "Read this statement aloud and comment on it: \"A good boss makes himself or herself unnecessary.\"",
    "Discuss with a partner how a school could spend ten thousand pounds: a librarian for some months, new computers, a trip for everybody, a music room. Agree on one.",
    "Give a two-minute talk: something that is widely believed but not true. How did people come to believe it?",
    "Is it right to reward children with money? Where would you draw the line?"
   ]
  }
 ]
};
