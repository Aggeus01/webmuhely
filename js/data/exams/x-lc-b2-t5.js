// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-b2-t5",
 "exam": "LanguageCert",
 "level": "B2",
 "set": 5,
 "full": true,
 "minutes": 173,
 "title": "LanguageCert B2 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1405 szó és 26 kérdés, a hallás 1121 szó és 26 kérdés.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 1 – befejezetlen beszélgetések",
   "instructions": "Hét rövid beszélgetést hallasz. Melyik mondat folytatja a legjobban?",
   "script": [
    [
     "Narrator",
     "One."
    ],
    [
     "Man",
     "I've bought two tickets for the concert on Friday, but my sister's ill."
    ],
    [
     "Woman",
     "Oh, poor thing. So you've got one left over?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "This coffee's cold, and it isn't what I ordered either."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "My flight's at six, so I'll have to get up at three."
    ],
    [
     "Woman",
     "Why don't you stay at a hotel near the airport?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "I hear you're writing a novel, Tim. How far have you got?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "The neighbours are asking whether we could feed their fish for three weeks."
    ],
    [
     "Woman",
     "Again? What did you say?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "I wish I hadn't told Mark about the surprise party."
    ],
    [
     "Man",
     "Why? What's he done?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Man",
     "You can pay in cash or by card, madam."
    ],
    [
     "Woman",
     "I seem to have left my purse in the car."
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "No, she's on the right.",
      "Yes, I bought it on Friday.",
      "Yes. Would you like to come instead?"
     ]
    },
    {
     "q": "Two. The waiter says:",
     "o": [
      "I'm very sorry. I'll bring you the right one immediately.",
      "Would you like it with ice?",
      "It'll be ready in a moment, sir."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "It was a very comfortable room.",
      "I looked, but they were all far too expensive.",
      "Because I live near the airport."
     ]
    },
    {
     "q": "Four. Tim says:",
     "o": [
      "It's about ten kilometres from here.",
      "I've already read it twice.",
      "I've been stuck on chapter two since March."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "They asked me three weeks ago.",
      "I couldn't really refuse. They looked after our cat.",
      "I said that we don't eat fish."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "He was too late for the party.",
      "He'll be surprised.",
      "He's gone and invited half the office."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "No problem. I'll keep your things here at the counter.",
      "The car park closes at ten.",
      "Cash would be even better."
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening 2 – három beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "Conversation one."
    ],
    [
     "Woman",
     "Good evening. We've booked a table for five, under the name of Carter."
    ],
    [
     "Man",
     "Carter, yes. For seven o'clock. It's nearly eight, madam. I'm afraid we gave your table away twenty minutes ago."
    ],
    [
     "Woman",
     "But I rang to say that we'd be late! I spoke to a young woman."
    ],
    [
     "Man",
     "Did you? One moment. Yes, you're quite right, here's the note. It's under the telephone. That's our fault entirely."
    ],
    [
     "Woman",
     "My mother's eighty today. She's sitting in the car in her best dress."
    ],
    [
     "Man",
     "Then I'll tell you what we'll do. There's a small room upstairs which we normally use for meetings. Give me ten minutes, and I'll have it ready with flowers and candles. And the first bottle's on us."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "So, Emma, how did your first week as a teacher go?"
    ],
    [
     "Woman",
     "I've never been so tired in my life. I'd prepared every lesson down to the last minute, and nothing went the way I'd planned."
    ],
    [
     "Man",
     "Let me guess. You talked too much, and they talked at the same time."
    ],
    [
     "Woman",
     "How did you know?"
    ],
    [
     "Man",
     "Because I've been doing this for thirty years. Let me tell you something. Learn their names, all of them, by Monday. It makes more difference than any lesson plan."
    ],
    [
     "Woman",
     "There are a hundred and forty of them!"
    ],
    [
     "Man",
     "Take the photos home. Do it like vocabulary, ten at a time. You can't shout at a class, but you can say \"Thank you, Oliver\" very quietly."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Have you finished with the newspaper, Dad?"
    ],
    [
     "Man",
     "Nearly. Look at this. They're looking for people to test a new kind of train. You sleep in it for a week, and they pay you a thousand pounds."
    ],
    [
     "Woman",
     "You can't sleep anywhere except in your own bed."
    ],
    [
     "Man",
     "That's just it. It says, people with sleeping problems preferred."
    ],
    [
     "Woman",
     "And what does Mum think?"
    ],
    [
     "Man",
     "She's offered to pack my suitcase. She says she'd pay them a thousand pounds herself for one week without my snoring."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Why has the family got no table?",
     "o": [
      "They forgot to book one.",
      "The staff overlooked a message.",
      "They have come on the wrong day."
     ]
    },
    {
     "q": "Conversation 1: What does the man offer?",
     "o": [
      "a free meal",
      "a room of their own",
      "a table for the next day"
     ]
    },
    {
     "q": "Conversation 2: What was Emma's problem?",
     "o": [
      "She had not prepared enough.",
      "Her colleagues did not help her.",
      "Her lessons did not go as she had expected."
     ]
    },
    {
     "q": "Conversation 2: What does the man advise her to do?",
     "o": [
      "learn who her pupils are",
      "speak louder",
      "take photographs of the pupils"
     ]
    },
    {
     "q": "Conversation 3: Why could the father be suitable for the test?",
     "o": [
      "He works for the railway.",
      "He likes travelling.",
      "He finds it hard to sleep."
     ]
    },
    {
     "q": "Conversation 3: What does his wife think of the plan?",
     "o": [
      "She wants to go with him.",
      "She is worried about him.",
      "She would be glad of some quiet nights."
     ]
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "gap",
   "minutes": 8,
   "title": "Listening 3 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello and welcome to the Old Mill Youth Hostel. My name's Finn. I'll keep this short, because I can see that some of you have walked a long way today."
    ],
    [
     "Speaker",
     "You're standing in a building from 1784. They ground corn here until the nineteen-fifties, and if you go down to the cellar, you can still see the wheel. It doesn't make flour any more, but it makes electricity, enough for all our lights and for the showers."
    ],
    [
     "Speaker",
     "And that brings me to the showers. The water's heated by the river, so to speak, so there's a limit. You'll find a small sandglass on the wall. It runs for four minutes. When it's empty, please come out. Otherwise the next person will be shouting your name."
    ],
    [
     "Speaker",
     "Breakfast is from half past seven until nine. The bread's baked here, and the honey comes from the lady who lives in the yellow house. If you'd like a packed lunch, write your name on the list by the kitchen door before nine in the evening. It costs four pounds fifty."
    ],
    [
     "Speaker",
     "The front door's locked at eleven, but nobody has to sleep outside. The code's the year in which the mill was built. I've just told you, so I hope you were listening."
    ],
    [
     "Speaker",
     "For tomorrow there are three walks that I'd recommend. The waterfall's the easiest one, an hour there and back. If you want to see the eagles, take the path behind the church, but keep your dogs on a lead. The third walk goes up to the ridge. It's the best one by far, but please don't try it if it's windy. Last summer the wind blew a man's tent away while he was cooking inside it."
    ],
    [
     "Speaker",
     "One last thing. There's a piano in the common room, and it's there to be played. The only rule is that nobody plays the same song twice in one evening. That's because of a school group from Leeds, and I'd rather not talk about it. Enjoy your stay."
    ]
   ],
   "items": [
    {
     "q": "The mill wheel is used today to produce ___."
    },
    {
     "q": "You should not spend more than ___ in the shower."
    },
    {
     "q": "Guests who want a packed lunch must sign up before ___."
    },
    {
     "q": "The code for the front door is ___."
    },
    {
     "q": "The easiest walk leads to the ___."
    },
    {
     "q": "You should not walk up to the ridge when it is ___."
    },
    {
     "q": "Guests may not play the same ___ twice in one evening."
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening 4 – interjú",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "Today I'm talking to Henry Bloom, who's eighty-two and has just finished university. Congratulations, Henry! What did you study?"
    ],
    [
     "Henry",
     "Philosophy. My grandchildren asked me what I was going to do with it. I told them that at my age you don't do anything with it, you simply have it."
    ],
    [
     "Presenter",
     "Why didn't you go when you were young?"
    ],
    [
     "Henry",
     "I left school at fourteen because my father was ill, and somebody had to run the shop. We sold nails, paint, light bulbs. I ran it for forty-six years. I'm not complaining, I liked it. But there was a customer, a professor, who came in for one screw at a time so that he could talk to me. He used to say, Henry, you ask the right questions. I kept that in my head for half a century."
    ],
    [
     "Presenter",
     "What was it like, sitting in a lecture hall with nineteen-year-olds?"
    ],
    [
     "Henry",
     "On the first day they all stopped talking and took out their pens. They thought that I was the lecturer! After that it was easy. I brought cake, and they showed me how to use the library computer."
    ],
    [
     "Presenter",
     "What did you find hardest?"
    ],
    [
     "Henry",
     "Not the reading. It was having my essays marked. For forty-six years nobody had given me a mark. The first one came back with a C and the comment, \"You tell stories instead of arguing.\" I was offended for a week. Then I read it again, and she was right."
    ],
    [
     "Presenter",
     "Did you ever want to stop?"
    ],
    [
     "Henry",
     "In the second year my wife died. I didn't go for two months. I thought, what's the point? Then one evening the bell rang, and there were five students standing outside with their notes from all the lectures. They'd taken turns. One of them had even drawn little pictures of the professors for me."
    ],
    [
     "Presenter",
     "That's wonderful. And what's next?"
    ],
    [
     "Henry",
     "I've been asked to talk to first-year students in the autumn. I'm supposed to tell them how to manage their time. I shall tell them that I haven't got much of it left and that I'm still never in a hurry."
    ]
   ],
   "items": [
    {
     "q": "Why did Henry leave school early?",
     "o": [
      "He had to work for the family.",
      "The school was too expensive.",
      "He was not interested in learning."
     ]
    },
    {
     "q": "What effect did the professor have on him?",
     "o": [
      "He made Henry believe in his abilities.",
      "He lent him books.",
      "He paid for Henry's studies."
     ]
    },
    {
     "q": "What happened on his first day at university?",
     "o": [
      "Nobody wanted to sit next to him.",
      "The students took him for a teacher.",
      "He could not find the lecture hall."
     ]
    },
    {
     "q": "What was most difficult for him?",
     "o": [
      "using the computer",
      "accepting criticism",
      "understanding the books"
     ]
    },
    {
     "q": "What did the students do when he stayed at home?",
     "o": [
      "They made sure that he did not fall behind.",
      "They took him to a concert.",
      "They wrote his essays for him."
     ]
    },
    {
     "q": "What will Henry do in the autumn?",
     "o": [
      "write a book",
      "speak to new students",
      "start another course"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 16,
   "title": "Reading 1 – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "The restaurant of mistaken orders\n\nIf you order dumplings in this small restaurant in Tokyo, you may well be served a hamburger. Nobody will apologise for it, and nobody will complain. The guests have come precisely because of this. All the waiters and waitresses suffer from dementia, an illness that slowly destroys the memory.\n\nThe restaurant was opened for a few days in 2017 by Shiro Oguni, a television director. While he was making a film about a home for elderly people, he was invited to lunch there. He had been promised a hamburger, but dumplings were put in front of him. He was about to say something when he noticed that everybody else at the table was eating happily. \"It was only a mistake if I called it one,\" he said later. \"If I just ate it, there was no mistake at all.\"\n\nHe told friends about his idea of a restaurant, and he expected them to object that it was wrong to laugh at sick people. Some did. But the families of the patients saw it differently. Their mothers and fathers had been sitting at home for years because everyone was afraid that something might go wrong. Here something was allowed to go wrong. Doctors were asked for advice, and care workers in the same uniform are always nearby in case somebody gets tired or confused.\n\nThe rules are simple. The menu has only three dishes, and all of them are safe for people with allergies. At each table there is a flower of a different colour, which helps the staff to find their way. About a third of the orders are mixed up. One waitress sat down with the guests and started to chat, having forgotten why she had come. Another, who had been a piano teacher, played for the customers. She stopped in the same place several times and began again, and in the end everybody was humming the missing notes.\n\nWhen the guests were asked afterwards, ninety-nine per cent said that they had been satisfied with the service, a figure that few ordinary restaurants can match. The idea has since been copied in Korea, China and Britain. Oguni is pleased, but he warns against expecting too much of it. The restaurant cures nobody. By the evening most of the staff can no longer remember that they have been at work. \"But they go home in a good mood,\" the daughter of one of them says. \"She doesn't know why. I do.\"",
   "items": [
    {
     "q": "What is special about the restaurant?",
     "o": [
      "Its guests are ill.",
      "It serves only hamburgers.",
      "Its waiters often forget what was ordered."
     ]
    },
    {
     "q": "What did Shiro Oguni understand at the home?",
     "o": [
      "Old people should eat better food.",
      "A mistake matters only if we make it matter.",
      "He should make another film."
     ]
    },
    {
     "q": "How did the patients' families react?",
     "o": [
      "They thought that it was cruel.",
      "They were afraid of accidents.",
      "They welcomed the plan."
     ]
    },
    {
     "q": "What are the coloured flowers for?",
     "o": [
      "They make the room more cheerful.",
      "They help the waiters to recognise the tables.",
      "They show who has an allergy."
     ]
    },
    {
     "q": "What did the guests do when the piano teacher stopped?",
     "o": [
      "They helped her with the melody.",
      "They applauded.",
      "They asked her to play something else."
     ]
    },
    {
     "q": "What does Oguni want people to understand?",
     "o": [
      "The project does not make anyone healthy.",
      "The staff remember their work for a long time.",
      "The idea should not be copied abroad."
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Reading 2 – kivett mondatok",
   "instructions": "A szövegből hat mondatot kivettünk. Válaszd ki, melyik hova illik. Egy mondat felesleges.",
   "text": "How to win an argument with a bee\n\nThere is no other sound that empties a breakfast table as quickly as that of an approaching wasp. People jump up, wave their arms and knock over the milk. [1] To an insect, a fast movement means danger, and danger means attack.\n\nIt is worth knowing who your visitor is. Bees are brown and hairy, and they are interested in flowers. [2] A bee dies after it has stung a person, so it thinks twice about it. A wasp can sting as often as it likes.\n\nIn spring wasps are actually useful, because they feed their young with mosquitoes and flies. [3] By then the young have grown up, there is no work left, and the whole nest goes out in search of sugar.\n\nWhat can you do, then? Blowing at a wasp is a bad idea. [4] It is better to spray a little water on it. The wasp believes that it has started to rain and flies home.\n\nYou can also offer it a table of its own. Put a piece of ripe fruit five or ten metres away from where you are sitting. [5] It takes a day or two before this works, but it costs nothing.\n\nCoffee powder, lemon with cloves and copper coins are often recommended as well. [6] On the other hand, they do no harm, and the table looks very pretty. And if you do get stung, half an onion will relieve the pain. At least it will give you something else to cry about.",
   "bank": [
    [
     "A",
     "There is a gas in our breath that makes it angry."
    ],
    [
     "B",
     "Unfortunately, there is no proof that any of them has an effect."
    ],
    [
     "C",
     "Wasps are smooth and yellow, and they prefer your ham."
    ],
    [
     "D",
     "That is why wasps make such delicious honey."
    ],
    [
     "E",
     "Once the wasps have discovered it, they will hardly be interested in you."
    ],
    [
     "F",
     "This is exactly what they should not do."
    ],
    [
     "G",
     "Only in late summer do they turn into a problem."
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
   "minutes": 17,
   "title": "Reading 3 – négy szöveg, hét állítás",
   "instructions": "Melyik szövegre igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "A. Night train to the sea. Leave the city on Friday at ten and wake up by the water. You have a day and a half for swimming and eating, and by Monday morning you are back at your desk. Bring a pillow of your own if you are fussy. Bicycles travel free of charge. We cannot promise good weather, but we can promise that the sea will be there.\n\nB. The slow boat. Ten passengers, one captain, no programme. We travel at seven kilometres an hour, and everyone takes turns at cooking. If you need the internet, this is not for you, since there is hardly any reception along the river. Most of our guests have been with us before, some of them for the ninth time.\n\nC. The village swap. For two weeks you live in a house in a village abroad, and its owners live in yours. No money changes hands. We visit every home in person before we accept it. Our members say that the best thing about it is the neighbours, who tend to turn up on the first evening with something to eat.\n\nD. The mystery trip. You tell us how much you would like to spend and what you are afraid of. We send you an envelope which you may only open at the station. The people who enjoy it most are those who normally plan everything. Should you really hate it, we pay for your ticket home.",
   "bank": [
    [
     "A",
     "Night train to the sea"
    ],
    [
     "B",
     "The slow boat"
    ],
    [
     "C",
     "The village swap"
    ],
    [
     "D",
     "The mystery trip"
    ]
   ],
   "items": [
    {
     "q": "The organisers check the places where people will stay."
    },
    {
     "q": "You will not know in advance where you are going."
    },
    {
     "q": "Guests have to help with the meals."
    },
    {
     "q": "The trip is short enough for people who work during the week."
    },
    {
     "q": "Many people come back again."
    },
    {
     "q": "If you are unhappy, you can go back at no extra cost."
    },
    {
     "q": "You get to know the local people quickly."
    }
   ]
  },
  {
   "id": "r4",
   "skill": "reading",
   "kind": "gap",
   "minutes": 20,
   "title": "Reading 4 – rövid válaszok",
   "instructions": "Olvasd el a szöveget, és válaszolj a kérdésekre. Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.",
   "text": "The smallest museum in town\n\nThe Museum of Broken Things is open on Saturdays between two and five, unless Mr Okafor has a cold. It is in his garage. There is room for six visitors at a time, and admission costs one story.\n\nSamuel Okafor worked as a caretaker in a school for thirty-one years. Whenever something was thrown away there, he looked at it first. He was not interested in repairing it. What he wanted to know was how it had been broken. \"A new cup tells you nothing,\" he explains. \"But a cup with a crack in it has had a life.\"\n\nThe first object in the collection was a violin without a neck. A pupil had sat on it by accident an hour before her examination. The music teacher lent her his own, she passed with the best mark of the year, and today she plays in an orchestra in Vienna. She sent the museum a photograph, which now hangs above the violin. Next to it there is a football boot whose owner missed the most important penalty of his life. He became a dentist, and he says that he has never regretted it.\n\nThere are now more than four hundred exhibits. Each of them has a small card on which its story is written by hand. Mr Okafor does not accept anything without one, no matter how valuable it is. He once sent back a broken clock from the eighteenth century because its owner could not say what had happened to it. On the other hand, he accepted an ordinary plate, one of six that a couple had thrown at the wall in a quarrel. They had been married for forty years when they brought it in, and they still could not agree on who had started.\n\nThe most popular exhibit is a door. It comes from a flat which a woman could not get out of for two days because the lock was stuck. A neighbour, whom she had never spoken to, finally kicked it in. They have opened a bakery together since then. It is just round the corner, and visitors to the museum get a free roll there.\n\nThe city has offered Mr Okafor two rooms in the town hall. He was flattered, but he turned the offer down. People would come in clean shoes, he said, and speak in low voices. In a garage they feel at home. The only thing that he would like to have is a heater, and it should preferably be one that works.",
   "items": [
    {
     "q": "What do visitors have to give in order to get in?"
    },
    {
     "q": "Where did Mr Okafor find the things when he was working?"
    },
    {
     "q": "Who helped the girl when her violin was broken?"
    },
    {
     "q": "What job does the football player have now?"
    },
    {
     "q": "What must every object have?"
    },
    {
     "q": "What do the woman and her neighbour do now?"
    },
    {
     "q": "What does Mr Okafor need for his museum?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "title": "Writing 1 – hivatalos levél",
   "min": 100,
   "max": 150,
   "task": "You and your family had dinner in a restaurant to celebrate a birthday, and several things went wrong. Write a letter to the manager. In your letter:\n– say when you were there and why,\n– describe at least two problems,\n– mention something that was good,\n– say what you expect."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 2 – baráti levél",
   "min": 150,
   "max": 200,
   "task": "You have been to an unusual museum. Write a letter to your English friend Lee. In your letter:\n– describe the museum and what you saw there,\n– tell the story of one object,\n– say which object of your own you would give to such a museum and why,\n– invite Lee to visit it with you."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 13,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Is there an old or broken object that you would never throw away?",
    "What do you think about people studying at an advanced age?",
    "Situation: you have booked a hotel room, but the receptionist cannot find your booking. I am the receptionist.",
    "Situation: I am your neighbour, and I have to go away for three weeks. I would like you to look after my pets.",
    "We have a free weekend and want to travel somewhere. Compare the train, the boat and a surprise trip, and decide on one.",
    "Talk for two minutes about a mistake that turned out to be a good thing."
   ]
  }
 ]
};
