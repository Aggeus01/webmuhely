// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-b1-t5",
 "exam": "Cambridge",
 "level": "B1",
 "set": 5,
 "full": true,
 "minutes": 132,
 "title": "Cambridge B1 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1034 szó és 20 kérdés, a hallás 1129 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – öt rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. CINEMA\nTickets that were booked online must be picked up at least thirty minutes before the film begins.\n\n2. TEXT MESSAGE\nHi Nick, I've finished your book. It's great! Can I lend it to my brother before I give it back? He's got a long flight on Friday. Sue\n\n3. IN A PARK\nPlease do not feed the ducks with bread. It makes them ill. You can get proper food at the kiosk for 50p.\n\n4. NOTICE IN A FLAT\nDear guests, the hot water needs two minutes. If it is still cold after that, press the red button under the sink.\n\n5. E-MAIL\nDear Mr Hall, your driving lesson on Monday will be with Mrs Green, because I am on holiday. Time and place stay the same. Regards, Phil",
   "items": [
    {
     "q": "1. What do people have to do if they have booked online?",
     "o": [
      "pay thirty minutes before",
      "print the ticket",
      "come early"
     ]
    },
    {
     "q": "2. What is Sue asking for?",
     "o": [
      "if Nick can lend her another book",
      "if she can keep the book a little longer",
      "if her brother can fly with Nick"
     ]
    },
    {
     "q": "3. What does the sign say about the ducks?",
     "o": [
      "You may feed them, but not with everything.",
      "They have already been fed.",
      "You must never feed them."
     ]
    },
    {
     "q": "4. When should the guests press the red button?",
     "o": [
      "when the water is too hot",
      "before they turn on the water",
      "if the water does not get warm"
     ]
    },
    {
     "q": "5. What has changed about Mr Hall's lesson?",
     "o": [
      "the place",
      "the teacher",
      "the time"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 9,
   "title": "Reading 2 – öt ember, nyolc ajánlat",
   "instructions": "Öt ember kávézót keres. Melyik illik hozzájuk a legjobban (A–H)? Három felesleges.",
   "text": "A. Paws. Drink your coffee with eleven cats who live here. They like to sit on your lap, but please do not pick them up. Small menu with cakes and tea. Children from ten years.\n\nB. The Workshop. Fast internet, big tables and a socket at every seat. You do not pay for the coffee, but for the time: three pounds an hour, and you can drink as much as you like. Phone calls only in the corridor.\n\nC. Grandma's Kitchen. Three older ladies cook what they cooked for their own children. There is a different dish every day, and when it is gone, it is gone. Cheap and filling. Open for lunch only.\n\nD. Dice and Tea. More than four hundred board games are waiting for you. Our staff will explain the rules. There are snacks and drinks until midnight. Groups should book a table.\n\nE. Café Sprechen. On every table there is a small flag. Sit down at the one whose language you would like to speak. Native speakers come for free coffee. Every evening from six.\n\nF. The Little Bean. While you are drinking your coffee, your children can play in the next room, where somebody looks after them. We have high chairs and warm milk. Loud? Yes, and that is fine.\n\nG. Bean There. For people who take their coffee seriously. Taste six kinds from six countries, and learn how they are roasted. No milk, no sugar and no cake, sorry!\n\nH. The Greenhouse. Breakfast between palms and orchids, until four in the afternoon. You can buy all the plants, and a gardener will tell you how to look after them.",
   "bank": [
    [
     "A",
     "Paws"
    ],
    [
     "B",
     "The Workshop"
    ],
    [
     "C",
     "Grandma's Kitchen"
    ],
    [
     "D",
     "Dice and Tea"
    ],
    [
     "E",
     "Café Sprechen"
    ],
    [
     "F",
     "The Little Bean"
    ],
    [
     "G",
     "Bean There"
    ],
    [
     "H",
     "The Greenhouse"
    ]
   ],
   "items": [
    {
     "q": "Zainab has to finish an important report for work. At home it is too loud, and she needs to be online for several hours."
    },
    {
     "q": "Tom and four friends want to spend a Friday evening together. They do not like dancing, but they love competitions."
    },
    {
     "q": "Laura has twins of two. She would love to talk to a friend in peace for an hour."
    },
    {
     "q": "Jan is going to work in Madrid next year and would like to practise his Spanish with real people."
    },
    {
     "q": "Mrs Hope lives in a small flat and would like to have something green there. All her plants have died so far, so she needs some advice."
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "choice",
   "minutes": 9,
   "title": "Reading – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "Growing up in a hotel\n\nPeople often say that I had a dream childhood. My parents ran a hotel with thirty rooms by the sea, and we lived on the top floor. I had a swimming pool, a beach and a chef who made me pancakes. What they do not know is that I also had a rule that I heard about twenty times a day: \"Quiet, the guests!\"\n\nI learned to walk without making a noise, and I learned to smile when I was sad. When I was six, I could carry three plates. At Christmas, when other families were sitting around the tree, we were serving a dinner with five courses to eighty people. We celebrated on the 27th, all of us very tired, with what was left over. I thought that all families did it like that.\n\nBut I also learned things that you cannot learn at any school. I could tell from the way a person put down his suitcase if he would be friendly. I knew that the richest guests often gave the smallest tips. And I had friends for two weeks at a time. Every summer, there was a new best friend, and every second Saturday, I stood in the car park and waved. After a few years, I stopped asking for their addresses.\n\nOne guest was different. Mr Abbott came every October, always alone and always to room 14. He was a quiet man, and he walked along the beach for hours. When I was eleven, I asked him why he never brought anybody. My mother would have been horrified. He told me that he had spent his honeymoon in that room. \"I'm not alone there,\" he said. From then on, I put a second chocolate on the pillow in room 14. We never talked about it.\n\nI am an architect now, and I live in a city, in a flat where I can be as loud as I like. My parents have sold the hotel. Last October, I went back as a guest for the first time. I had booked room 14, but the new owner was very sorry. It was already taken, by an old gentleman who came every year. I went to a shop and bought a box of chocolates.",
   "items": [
    {
     "q": "What did the writer not like about living in a hotel?",
     "o": [
      "living on the top floor",
      "always having to be quiet",
      "the food",
      "having no swimming pool"
     ]
    },
    {
     "q": "What was unusual about Christmas in the family?",
     "o": [
      "They invited eighty friends.",
      "They did not have a tree.",
      "They celebrated it later than others.",
      "They went away on holiday."
     ]
    },
    {
     "q": "Why did the writer stop asking for addresses?",
     "o": [
      "The parents had forbidden it.",
      "The friendships did not last.",
      "The writer had no time to write.",
      "The guests were unfriendly."
     ]
    },
    {
     "q": "What did the writer do for Mr Abbott?",
     "o": [
      "The writer secretly showed that he or she had understood him.",
      "The writer changed his room.",
      "The writer invited him to dinner.",
      "The writer walked with him on the beach."
     ]
    },
    {
     "q": "What will probably happen after the end of the story?",
     "o": [
      "The writer will buy the hotel.",
      "The writer will complain to the owner.",
      "Mr Abbott will find something in his room.",
      "Mr Abbott will have to leave room 14."
     ]
    }
   ]
  },
  {
   "id": "r4",
   "skill": "reading",
   "kind": "pick",
   "minutes": 8,
   "title": "Reading 4 – kivett mondatok",
   "instructions": "A szövegből öt mondatot kivettünk. Válaszd ki, melyik hova illik. Három mondat felesleges.",
   "text": "The language of bees\n\nPeople have been keeping bees for thousands of years, but for a long time nobody knew how they told each other where to find food. An Austrian scientist, Karl von Frisch, wanted to find out. [1] In this way he was able to recognise every single one of them.\n\nHe noticed that a bee which had found something good behaved strangely when it returned. It ran in the shape of an eight and moved its body quickly from side to side. [2] Then they flew off in exactly the right direction, even if the flowers were several kilometres away.\n\nAfter years of work, von Frisch understood the dance. The direction of the dance shows the way, compared with the position of the sun. [3] He even found out that bees from different countries have something like different dialects.\n\nAt first, many colleagues did not believe him. An insect that could give directions? [4] But others repeated his experiments and came to the same results, and in 1973 he was given the Nobel Prize.\n\nToday, scientists use this knowledge to help the bees. [5] In this way they can see where there are enough flowers and where there are not. You could say that they are asking the bees themselves what they need.",
   "bank": [
    [
     "A",
     "That sounded like a fairy tale."
    ],
    [
     "B",
     "They film the dances and translate them."
    ],
    [
     "C",
     "It was raining, so he stayed at home."
    ],
    [
     "D",
     "He painted small coloured dots on their backs."
    ],
    [
     "E",
     "The other bees followed it closely."
    ],
    [
     "F",
     "That is why bees cannot see at all."
    ],
    [
     "G",
     "The longer it lasts, the further away the flowers are."
    ],
    [
     "H",
     "He had lost all his money by then."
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
    }
   ]
  },
  {
   "id": "r5",
   "skill": "use",
   "kind": "choice",
   "minutes": 6,
   "title": "Use of English – feleletválasztós szövegkiegészítés",
   "instructions": "Válaszd ki a helyre illő szót.",
   "text": "The longest road in the world\n\nThe Pan-American Highway is about 30,000 kilometres long and [1] from Alaska to the south of Argentina. If you drove eight hours a day, you would [2] around two months for it. But you cannot drive all the way. Between Panama and Colombia there is a [3] of about a hundred kilometres. There is only thick jungle there, and [4] a road through it would be difficult and bad for nature. Most travellers put their car on a ship and fly over this part. [5] the journey is expensive and sometimes dangerous, hundreds of people try it every year, by car, by bike, and even [6] foot. One man from England needed almost seven years. He said that he had not been in a hurry.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "leads",
      "brings",
      "carries",
      "drives"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "need",
      "use up",
      "cost",
      "last"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "loss",
      "gap",
      "break up",
      "lack"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "building",
      "growing",
      "doing",
      "making up"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "But",
      "Although",
      "However",
      "Despite"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "in",
      "with",
      "on",
      "by"
     ]
    }
   ]
  },
  {
   "id": "r6",
   "skill": "use",
   "kind": "gap",
   "minutes": 6,
   "title": "Use of English – nyitott szövegkiegészítés",
   "instructions": "Minden helyre pontosan egy szót írj.",
   "text": "Hi Carlos,\n\nI'm so happy that you're coming to stay with us! You asked me [1] you should bring. It can be cold here in the evening, even in July, so don't forget a warm jumper. You [2] also need good shoes, because we're planning to go walking [3] the mountains.\n\nMy parents will pick you [4] from the airport. You'll recognise my dad easily: he's the [5] with the red beard! I can't come [6], unfortunately, because I've got a piano exam that afternoon. But I'll be home when you arrive.\n\nSee you soon!\nEva",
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
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 22,
   "title": "Writing 1 – e-mail",
   "min": 90,
   "max": 115,
   "task": "You have got this e-mail from your English friend Eva: \"Hi! How are you? I passed my piano exam! (1: react) My family wants to go on holiday to a place by the sea or by a lake. Do you know a nice one in or near your country? (2: recommend a place) We'd like to stay in a small hotel. Or is a flat better? (3: say what you think and why) Would you like to join us for a few days? (4: answer and explain)\" Write your answer to Eva and use all four notes."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 23,
   "title": "Writing 2 – cikk vagy történet",
   "min": 90,
   "max": 115,
   "task": "Choose ONE of the tasks:\nA) ARTICLE. An English magazine is looking for articles: \"A place where I feel good. What does it look like? How often do you go there? What do you do there?\" Write the article.\nB) STORY. Your teacher has asked you to write a story. It begins with this sentence: \"There was already somebody in my hotel room.\""
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening 1 – hét rövid helyzet",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. What time will the shop close today?"
    ],
    [
     "Woman",
     "Dear customers, please note that we're closing earlier today, at six instead of eight, because of a staff party. From tomorrow, we'll be here for you as usual, from nine to eight."
    ],
    [
     "Narrator",
     "Two. What does the girl's brother look like?"
    ],
    [
     "Man",
     "Is that your brother over there, with the beard?"
    ],
    [
     "Woman",
     "No, that's my cousin. My brother's the tall one next to him, with the long hair. He used to have a beard, too, but his girlfriend hated it."
    ],
    [
     "Narrator",
     "Three. What are they going to give their teacher?"
    ],
    [
     "Man",
     "Everybody's giving Mrs Hill flowers."
    ],
    [
     "Woman",
     "Then we need something else. A book?"
    ],
    [
     "Man",
     "She's got thousands. What about two tickets for the theatre? If everyone gives two pounds, that's enough."
    ],
    [
     "Woman",
     "Brilliant."
    ],
    [
     "Narrator",
     "Four. Where is the woman now?"
    ],
    [
     "Woman",
     "I'm sorry, I've got to speak quietly. They're all reading here. I was going to ring you from the car, but my phone was empty, and I've only just found a socket. I'll be at the office in an hour."
    ],
    [
     "Narrator",
     "Five. What does the boy want for breakfast?"
    ],
    [
     "Man",
     "Is there any bread left?"
    ],
    [
     "Woman",
     "Only this old piece. But I could make you some eggs."
    ],
    [
     "Man",
     "No, thanks, I'm not that hungry. I'll just have a banana."
    ],
    [
     "Narrator",
     "Six. How did the woman hear about the job?"
    ],
    [
     "Man",
     "Did you find the job on the internet?"
    ],
    [
     "Woman",
     "I looked there for weeks, and in the newspaper, too. In the end, it was my hairdresser who told me about it. Her sister works there."
    ],
    [
     "Narrator",
     "Seven. What was the problem with the parcel?"
    ],
    [
     "Woman",
     "It arrived on time, and nothing was broken. But I'd ordered a green tent for two people. This one's green, but I could put my whole family in it!"
    ]
   ],
   "items": [
    {
     "q": "1. What time will the shop close today?",
     "o": [
      "at nine",
      "at six",
      "at eight"
     ]
    },
    {
     "q": "2. What does the girl's brother look like?",
     "o": [
      "He is short.",
      "He has long hair.",
      "He has a beard."
     ]
    },
    {
     "q": "3. What are they going to give their teacher?",
     "o": [
      "a book",
      "flowers",
      "theatre tickets"
     ]
    },
    {
     "q": "4. Where is the woman now?",
     "o": [
      "in her office",
      "in a library",
      "in her car"
     ]
    },
    {
     "q": "5. What does the boy want for breakfast?",
     "o": [
      "bread",
      "fruit",
      "eggs"
     ]
    },
    {
     "q": "6. How did the woman hear about the job?",
     "o": [
      "from the newspaper",
      "from the internet",
      "from her hairdresser"
     ]
    },
    {
     "q": "7. What was the problem with the parcel?",
     "o": [
      "It came too late.",
      "The tent was too big.",
      "It was the wrong colour."
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 7,
   "title": "Listening 2 – hat rövid beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. You hear two friends talking about a flat."
    ],
    [
     "Man",
     "Are you going to take the flat?"
    ],
    [
     "Woman",
     "I'm not sure. It's big, and I can afford it. But the bedroom looks onto the main road, and I sleep badly as it is."
    ],
    [
     "Narrator",
     "Two. You hear a girl talking to her teacher."
    ],
    [
     "Woman",
     "Mr Jones, could I give you my essay tomorrow? I've written it, but our printer's broken."
    ],
    [
     "Man",
     "Then just send it to me by e-mail. Tonight, please!"
    ],
    [
     "Narrator",
     "Three. You hear two friends talking about a wedding."
    ],
    [
     "Woman",
     "How was your sister's wedding?"
    ],
    [
     "Man",
     "Very funny. The cake fell over, the band got lost, and it rained. My sister says that it was the best day of her life."
    ],
    [
     "Narrator",
     "Four. You hear a man talking to a doctor."
    ],
    [
     "Man",
     "I've had this cough for three weeks, doctor."
    ],
    [
     "Woman",
     "Do you smoke?"
    ],
    [
     "Man",
     "No, never. But I've been painting my flat, with the windows closed."
    ],
    [
     "Woman",
     "Then open them, and come back on Friday if it isn't better."
    ],
    [
     "Narrator",
     "Five. You hear two colleagues talking about lunch."
    ],
    [
     "Woman",
     "Are you coming to the canteen?"
    ],
    [
     "Man",
     "Not today. I'm going for a run in the park. I've been sitting since eight, and I can't think straight any more."
    ],
    [
     "Narrator",
     "Six. You hear a girl telling a friend about her holiday job."
    ],
    [
     "Man",
     "How's your job in the ice cream shop?"
    ],
    [
     "Woman",
     "It's great, but I can't stand ice cream any more! And my arm hurts. You wouldn't believe how hard it is in the morning, straight from the freezer."
    ]
   ],
   "items": [
    {
     "q": "1. Why is the woman not sure about the flat?",
     "o": [
      "It is too expensive.",
      "It is noisy.",
      "It is too small."
     ]
    },
    {
     "q": "2. What does the teacher want?",
     "o": [
      "a new essay",
      "to get the essay today",
      "a printed essay"
     ]
    },
    {
     "q": "3. What do we learn about the wedding?",
     "o": [
      "It was moved to another day.",
      "A lot went wrong, but it was nice.",
      "The bride was unhappy."
     ]
    },
    {
     "q": "4. What does the doctor think is the reason for the cough?",
     "o": [
      "the paint",
      "smoking",
      "cold air"
     ]
    },
    {
     "q": "5. Why does the man not go to the canteen?",
     "o": [
      "He needs some exercise.",
      "He has too much work.",
      "He is not allowed to."
     ]
    },
    {
     "q": "6. What does the girl say about her job?",
     "o": [
      "It is hard work.",
      "She eats too much ice cream.",
      "She has to start too early."
     ]
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "gap",
   "minutes": 7,
   "title": "Listening 3 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello and welcome, dear new students! My name's Beth, and I'm going to show you round our language school. It's an old building, as you can see. It used to be a hospital, and later it was a hotel."
    ],
    [
     "Speaker",
     "The classrooms are on the first and second floor. Your lessons start at nine, and there's a long break at half past ten. In the café on the ground floor, you can get coffee and sandwiches. Please don't pay with cash there. You need a student card, and I'll give it to you in a moment."
    ],
    [
     "Speaker",
     "In the afternoon, there's something different every day. On Mondays, we go to the cinema, and on Wednesdays we cook together. This week we're making Korean pancakes. On Fridays, there's a conversation club with older people from the town. They tell you about their lives, and you tell them about yours. It's the most popular thing that we do."
    ],
    [
     "Speaker",
     "If you've got a problem with your host family, please come to my office. It's next to the library. Most problems are quite small. Last year, a boy was unhappy because he got soup every evening. He'd told his host mother on the first day that he loved it."
    ],
    [
     "Speaker",
     "On Saturday, there's a trip to the caves. The bus leaves at eight, and it costs twenty-five pounds. Please put on warm clothes, because it's only nine degrees down there, even in August."
    ],
    [
     "Speaker",
     "At the end of your course, there's a test. Don't be afraid of it. And after that, we have a big party on the roof. Each of you should bring a song from your country. All right, does anybody want to ask something? In English, please!"
    ]
   ],
   "items": [
    {
     "q": "In the past, the building was a hospital and a ___."
    },
    {
     "q": "In the café, students have to pay with their student ___."
    },
    {
     "q": "On ___, the students cook together."
    },
    {
     "q": "Beth's office is next to the ___."
    },
    {
     "q": "On Saturday, the students can visit some ___."
    },
    {
     "q": "The party takes place on the ___."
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
     "This is \"Young and Clever\". My guest today's Samir Patel. He's sixteen, and he's invented a stick for blind people. Samir, there've been sticks for a long time. What's special about yours?"
    ],
    [
     "Samir",
     "It can see what's above the ground. A normal stick finds the kerb, but it doesn't find the branch in front of your face. Mine makes a small movement in your hand when there's something at the height of your head."
    ],
    [
     "Presenter",
     "How did you think of that?"
    ],
    [
     "Samir",
     "There's a man who takes the same bus as me every morning. His name's Mr Lee. One day he had a plaster on his forehead. I asked him what had happened, and he said, \"Oh, just a road sign. They keep moving them.\""
    ],
    [
     "Presenter",
     "And you went home and built it?"
    ],
    [
     "Samir",
     "I wish! The first one was so heavy that he could hardly lift it. The second one never stopped shaking. It took me a year and a half and seven sticks. My mum's vacuum cleaner doesn't work any more, because I needed some parts of it."
    ],
    [
     "Presenter",
     "What was the most important thing that you learned?"
    ],
    [
     "Samir",
     "That I should have asked first. I'd given my stick a voice, and I was really proud of it. Mr Lee tried it out and said, please turn that off. I need my ears. I'd never thought about that."
    ],
    [
     "Presenter",
     "You won a national prize with it, ten thousand pounds. What are you going to do with the money?"
    ],
    [
     "Samir",
     "I've bought my mum a new vacuum cleaner. With the rest, we're going to make a hundred sticks and give them away. A company wanted to buy the idea, but they'd have sold it for eight hundred pounds each."
    ],
    [
     "Presenter",
     "And Mr Lee?"
    ],
    [
     "Samir",
     "He uses it every day. He says that he misses the plasters, because people always used to talk to him about them. So now I've put a sticker on it, with \"Ask me!\" on it."
    ]
   ],
   "items": [
    {
     "q": "What can Samir's stick do that others cannot?",
     "o": [
      "speak several languages",
      "find the kerb",
      "warn about things that are higher up"
     ]
    },
    {
     "q": "Why did Mr Lee have a plaster on his head?",
     "o": [
      "He had walked into something.",
      "Somebody had hit him.",
      "He had fallen on the bus."
     ]
    },
    {
     "q": "What does Samir say about his first sticks?",
     "o": [
      "They were stolen.",
      "They were too small.",
      "They did not work well."
     ]
    },
    {
     "q": "Why did Mr Lee not like the voice?",
     "o": [
      "It stopped him from hearing other things.",
      "It was unfriendly.",
      "It was too quiet."
     ]
    },
    {
     "q": "Why did Samir not sell his idea?",
     "o": [
      "His mother was against it.",
      "The company did not offer enough.",
      "The sticks would have been too expensive."
     ]
    },
    {
     "q": "What is the sticker for?",
     "o": [
      "It shows the price.",
      "It covers a hole.",
      "It helps Mr Lee to meet people."
     ]
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Tell me about your family.",
    "How did you spend your last holiday?",
    "Picture: a girl is carrying three plates in the dining room of a hotel. Describe the scene. Would you like to do that job?",
    "A friend of yours is moving to another country. Talk about these presents and choose one: a photo album, a warm blanket, a cookbook, a map, a plant.",
    "Which invention could you not live without? Why?",
    "Do you like quiet places or places with a lot of people?"
   ]
  }
 ]
};
