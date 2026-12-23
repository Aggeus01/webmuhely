// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a2-t2",
 "exam": "Cambridge",
 "level": "A2",
 "set": 2,
 "full": true,
 "minutes": 99,
 "title": "Cambridge A2 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 558 szó és 18 kérdés, a hallás 811 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. SIGN AT A STATION\nLift out of order. Passengers with heavy bags, please ask our staff for help.\n\n2. TEXT MESSAGE\nTom, I have bought the tickets for Friday. You can give me the money when we meet. Ali\n\n3. LIBRARY NOTICE\nPlease turn off your phone before you come in.\n\n4. FLOWER SHOP\nAll roses half price after 5 p.m. today!\n\n5. NOTE\nRosie, your lunch is in the fridge. Do not forget to feed the fish. I will be back at 4. Mum\n\n6. SCHOOL NOTICE\nFound: one brown glove, size small, in the gym. Ask at the office.",
   "items": [
    {
     "q": "1. What should you do if you have a big suitcase?",
     "o": [
      "leave it at the station",
      "speak to somebody who works there",
      "use the lift"
     ]
    },
    {
     "q": "2. What does Ali say?",
     "o": [
      "The tickets are free.",
      "Tom must buy the tickets.",
      "Tom does not have to pay now."
     ]
    },
    {
     "q": "3. What does the notice say?",
     "o": [
      "You must leave your phone at the door.",
      "You can phone the library.",
      "You must not use your phone inside."
     ]
    },
    {
     "q": "4. When are the roses cheap?",
     "o": [
      "in the evening",
      "in the morning",
      "all day"
     ]
    },
    {
     "q": "5. What must Rosie do?",
     "o": [
      "give an animal some food",
      "go out at four",
      "cook some fish"
     ]
    },
    {
     "q": "6. What should you do if this is your glove?",
     "o": [
      "look in the gym",
      "go to the office",
      "buy a new one"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 8,
   "title": "Reading 2 – három szöveg, hét kérdés",
   "instructions": "Kiről szól az állítás? Egy betűt többször is használhatsz.",
   "text": "Three families without television\n\nThe Browns\nOur television broke two years ago, and we have never bought a new one. In the evenings we play board games at the kitchen table. Our youngest son always wins! We sometimes watch a film on the computer, but only on Sundays. The children were angry at first. Now they say that they would not have time for television.\n\nThe Kumars\nWe live on a farm, and there is always something to do. We get up at five, so we go to bed early. We have never had a television. In the past our neighbours thought that we were strange. Our daughter Priya watches her favourite programme at her friend's house once a week. That is all right for us.\n\nThe Lees\nWe gave our television to my grandmother last Christmas. We wanted to try it for a month. The first week was terrible, because nobody knew what to do. Then my dad found his old guitar, and I started to sing. Now we have a family band! My mum plays the drums, and the neighbours are not very happy about it.",
   "bank": [
    [
     "A",
     "The Browns"
    ],
    [
     "B",
     "The Kumars"
    ],
    [
     "C",
     "The Lees"
    ]
   ],
   "items": [
    {
     "q": "Which family gave their television to somebody?"
    },
    {
     "q": "Which family gets up very early?"
    },
    {
     "q": "Which family sometimes watches films at home?"
    },
    {
     "q": "Which family makes music together?"
    },
    {
     "q": "Which family has never owned a television?"
    },
    {
     "q": "Which family plays games in the evening?"
    },
    {
     "q": "Which family has a child who watches television in another house?"
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "choice",
   "minutes": 8,
   "title": "Reading 3 – hosszabb szöveg",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "The bus that is a home\n\nWhen Nick and Sarah Potter got married, they had very little money. They could not buy a house, and flats were expensive. One day Nick saw an old red bus in a field. A farmer had used it for his chickens. \"How much do you want for it?\" asked Nick. The farmer thought that he was joking. He gave them the bus for 200 pounds and a bottle of wine.\n\nIt took them a year to make a home out of it. First they had to clean it, and that was the hardest part. \"I found eggs under the seats for weeks,\" says Sarah. Nick is an electrician, so he did the lights. Sarah's father built the cupboards and the stairs. On the lower floor there is now a kitchen and a living room, and upstairs there are two small bedrooms.\n\nThe bus stands next to a river. In the summer Nick and Sarah eat outside every evening. In the winter it is very cold in the morning, before the stove is hot. \"Then we stay in bed a bit longer,\" says Nick.\n\nThey have a daughter now, Molly. She is five, and she loves to sit in the driver's seat. \"Where are we going today?\" she asks her parents every morning, and then she drives them to the moon or to Africa.\n\nLast month a woman offered them 60,000 pounds for the bus. Nick and Sarah talked about it for a whole evening. Then they asked Molly. \"You can't sell it,\" she said. \"I haven't been to China yet.\"",
   "items": [
    {
     "q": "Why did Nick and Sarah not buy a house?",
     "o": [
      "It cost too much.",
      "They liked travelling.",
      "They did not find one."
     ]
    },
    {
     "q": "What was the most difficult part?",
     "o": [
      "the stairs",
      "the lights",
      "the cleaning"
     ]
    },
    {
     "q": "What did Sarah's father do?",
     "o": [
      "He gave them the money.",
      "He made the furniture.",
      "He repaired the lights."
     ]
    },
    {
     "q": "What is the problem with the bus in winter?",
     "o": [
      "The river is too high.",
      "It is cold in the mornings.",
      "They cannot cook."
     ]
    },
    {
     "q": "What does Molly say about the woman's offer?",
     "o": [
      "She wants to keep the bus.",
      "She wants to move to China.",
      "She wants more money."
     ]
    }
   ]
  },
  {
   "id": "r4",
   "skill": "use",
   "kind": "choice",
   "minutes": 6,
   "title": "Reading 4 – szövegkiegészítés",
   "instructions": "Válaszd ki a helyre illő szót.",
   "text": "Why do cats sleep so much?\n\nCats sleep [1] thirteen and sixteen hours a day. That is twice as [2] as people. But why? Cats are hunters. They need a lot of energy [3] they run and jump, so they have to [4] for a long time afterwards.\n\nA cat does not always sleep deeply. [5] its ears are still moving, and it can hear a mouse in the next room. Cats are most active early in the morning and in the evening. That is why your cat [6] you up at five o'clock!",
   "items": [
    {
     "q": "[1]",
     "o": [
      "under",
      "behind",
      "between"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "much",
      "many",
      "more"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "where",
      "who",
      "when"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "stop",
      "rest",
      "leave"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "Often",
      "Never",
      "Yet"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "gets",
      "wakes",
      "stands"
     ]
    }
   ]
  },
  {
   "id": "r5",
   "skill": "use",
   "kind": "gap",
   "minutes": 6,
   "title": "Reading 5 – nyitott szövegkiegészítés",
   "instructions": "Minden helyre pontosan egy szót írj.",
   "text": "Dear Mrs Webb,\n\nThank you [1] the lovely weekend at your house. We had [2] great time, and the children still talk [3] the horses. I think that I [4] left my red jacket in your garden. Could [5] please look for it? It is on the bench or under [6] big tree.\n\nBest wishes,\nPaula",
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
   "minutes": 10,
   "title": "Writing 1 – rövid üzenet",
   "min": 25,
   "max": 45,
   "task": "You have left something at your friend Tom's house. Write a message to Tom. Say:\n– what you have left there,\n– where it may be,\n– when you can come and get it.\nWrite 25 words or more."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – képtörténet",
   "min": 35,
   "max": 60,
   "task": "Look at the story in three pictures. Write the story. Write 35 words or more.\nPicture 1: A boy and his mother are waiting for a bus. It is raining.\nPicture 2: A car drives through the water, and they get very wet.\nPicture 3: An old woman opens the door of her house and gives them towels and tea."
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 1 – öt rövid helyzet",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. Where are they going to go on holiday?"
    ],
    [
     "Woman",
     "Shall we go to the mountains again this year?"
    ],
    [
     "Man",
     "We were there last year. And the sea is too hot in August. What about a city? We've never been to Prague."
    ],
    [
     "Woman",
     "Good idea! Let's do that."
    ],
    [
     "Narrator",
     "Two. What did the woman have for breakfast?"
    ],
    [
     "Man",
     "Would you like some toast?"
    ],
    [
     "Woman",
     "No, thanks. I've had some yoghurt. I usually have eggs, but there weren't any."
    ],
    [
     "Narrator",
     "Three. How much does the boy pay?"
    ],
    [
     "Boy",
     "How much is this comic, please?"
    ],
    [
     "Woman",
     "The new ones are four pounds. But this one's old, so it's only one pound fifty."
    ],
    [
     "Boy",
     "I'll take it."
    ],
    [
     "Narrator",
     "Four. What is the man doing now?"
    ],
    [
     "Woman",
     "Are you still in the garden, Bill?"
    ],
    [
     "Man",
     "No, I've finished. I'm having a shower, and then I'll make some tea."
    ],
    [
     "Narrator",
     "Five. Which is Laura's sister?"
    ],
    [
     "Boy",
     "Is your sister the girl with the long hair?"
    ],
    [
     "Girl",
     "No, that's my cousin. My sister's hair is short, and she wears glasses."
    ],
    [
     "Boy",
     "Oh, yes, I see her now."
    ]
   ],
   "items": [
    {
     "q": "1. Where are they going to go on holiday?",
     "o": [
      "to the sea",
      "to the mountains",
      "to a city"
     ]
    },
    {
     "q": "2. What did the woman have for breakfast?",
     "o": [
      "yoghurt",
      "toast",
      "eggs"
     ]
    },
    {
     "q": "3. How much does the boy pay?",
     "o": [
      "£2.50",
      "£1.50",
      "£4.00"
     ]
    },
    {
     "q": "4. What is the man doing now?",
     "o": [
      "working in the garden",
      "making tea",
      "washing himself"
     ]
    },
    {
     "q": "5. What does Laura's sister look like?",
     "o": [
      "long hair and no glasses",
      "short hair and glasses",
      "long hair and glasses"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 6,
   "title": "Listening 2 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Man",
     "Hello, this is a message for Mrs Adams from Sunny Kitchens. It's about your new cooker."
    ],
    [
     "Man",
     "Your cooker has arrived. We can bring it to you on Wednesday, between one and three o'clock. Is that all right? Somebody has to be at home."
    ],
    [
     "Man",
     "You chose the white one with four rings. It costs 420 pounds, but we have some good news. You'll pay only 380, because it's our birthday week."
    ],
    [
     "Man",
     "Our driver's name is Mr Patel. He'll put the cooker in your kitchen, and he can take the old one away with him. That costs 15 pounds."
    ],
    [
     "Man",
     "I've got one question. I can't read your address. Is it 9 or 19 Lake Road? Please ring me before Monday evening. My number is 6 double 3 0 4 8. Thank you. Goodbye."
    ]
   ],
   "items": [
    {
     "q": "They will bring the cooker on ___."
    },
    {
     "q": "The colour of the cooker: ___"
    },
    {
     "q": "Mrs Adams has to pay ___ pounds for the cooker."
    },
    {
     "q": "The name of the driver: Mr ___"
    },
    {
     "q": "The street: ___ Road"
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 3 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Man",
     "Hello, Nadia. You look happy!"
    ],
    [
     "Woman",
     "I am! I've found a new job. I'm going to work in a bookshop."
    ],
    [
     "Man",
     "Congratulations! Didn't you like the hotel any more?"
    ],
    [
     "Woman",
     "I liked my colleagues, but I had to work every weekend. I never saw my friends."
    ],
    [
     "Man",
     "How did you find the new job?"
    ],
    [
     "Woman",
     "I was buying a cookbook, and the owner was looking for another book for an old man. I knew where it was, because I'm there all the time! She laughed and asked me if I wanted to work for her."
    ],
    [
     "Man",
     "When do you start?"
    ],
    [
     "Woman",
     "On the first of October. I'll have a week off before that. I'm going to paint my bedroom."
    ],
    [
     "Man",
     "Not a holiday?"
    ],
    [
     "Woman",
     "I don't have enough money for that. The bookshop pays a little less than the hotel."
    ],
    [
     "Man",
     "And what will you do there?"
    ],
    [
     "Woman",
     "I'll sell books, of course. And once a month there's an evening with a writer. I'm going to organise that. I'm a bit nervous about it, because I've never done it before."
    ],
    [
     "Man",
     "You'll be great. I'll come to the first one!"
    ],
    [
     "Woman",
     "Please do. We've got twenty chairs, and I want to see people on them!"
    ]
   ],
   "items": [
    {
     "q": "Why did Nadia not like her old job?",
     "o": [
      "She did not earn enough.",
      "The other workers were not nice.",
      "She had to work at weekends."
     ]
    },
    {
     "q": "How did she get the new job?",
     "o": [
      "She helped to find a book.",
      "She read about it.",
      "A friend told her."
     ]
    },
    {
     "q": "What is she going to do before she starts?",
     "o": [
      "paint a room",
      "go on holiday",
      "learn to cook"
     ]
    },
    {
     "q": "What is true about the new job?",
     "o": [
      "She will earn less.",
      "It starts in November.",
      "It is only once a month."
     ]
    },
    {
     "q": "What is Nadia nervous about?",
     "o": [
      "selling books",
      "organising the evenings",
      "meeting the owner"
     ]
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 4 – öt rövid beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. You hear a man in a shop. What does he want?"
    ],
    [
     "Man",
     "Hello. I bought this radio here in May, and I'm very happy with it. But it needs new batteries, and I don't know which ones are right."
    ],
    [
     "Narrator",
     "Two. You hear a woman on the phone. Who is she talking to?"
    ],
    [
     "Woman",
     "She's got a red face, and she's very hot. She didn't sleep at all. No, she hasn't eaten anything. Can I bring her to you this morning?"
    ],
    [
     "Narrator",
     "Three. You hear a boy talking about his new school. What does he like best?"
    ],
    [
     "Boy",
     "It's quite far from our house, and the lunch isn't very good. But there's a room where we can build robots! I'm there every afternoon."
    ],
    [
     "Narrator",
     "Four. You hear two people. Where are they?"
    ],
    [
     "Woman",
     "Can you see anything? There's a tall man in front of me."
    ],
    [
     "Man",
     "Come here, you can stand next to me. Look, the band's coming on now!"
    ],
    [
     "Narrator",
     "Five. You hear a woman talking to a friend. How does she feel?"
    ],
    [
     "Woman",
     "I practised that song for weeks. And then I stood there, and I couldn't remember the first line! My face was as red as a tomato. I never want to sing in front of people again."
    ]
   ],
   "items": [
    {
     "q": "1. What does the man want to do?",
     "o": [
      "give the radio back",
      "buy a new radio",
      "buy something for his radio"
     ]
    },
    {
     "q": "2. Who is the woman talking to?",
     "o": [
      "a teacher",
      "a doctor",
      "a cook"
     ]
    },
    {
     "q": "3. What does the boy like best?",
     "o": [
      "building things",
      "the food",
      "the way to school"
     ]
    },
    {
     "q": "4. Where are they?",
     "o": [
      "at a concert",
      "on a bus",
      "in a cinema"
     ]
    },
    {
     "q": "5. How does the woman feel?",
     "o": [
      "bored",
      "proud of her song",
      "unhappy about a mistake"
     ]
    }
   ]
  },
  {
   "id": "l5",
   "skill": "listening",
   "kind": "pick",
   "minutes": 6,
   "title": "Listening 5 – párosítás",
   "instructions": "Két ismerős beszélget. Válaszd ki mindenkihez, ami hozzá tartozik (A–H). Három felesleges.",
   "script": [
    [
     "Man",
     "Everybody's helping with the street party on Saturday, aren't they? What's Mrs Ford doing?"
    ],
    [
     "Woman",
     "She wanted to make the soup, but her hand hurts. So she's going to look after the little children."
    ],
    [
     "Man",
     "Good. And George?"
    ],
    [
     "Woman",
     "George has got a van. He's bringing the tables from the school."
    ],
    [
     "Man",
     "What about Lena? She plays the violin, doesn't she?"
    ],
    [
     "Woman",
     "She does, but her violin's broken. She's going to make the posters. She draws very well."
    ],
    [
     "Man",
     "I've seen one. It's great! Who's cooking?"
    ],
    [
     "Woman",
     "Mr Rossi. He's making pizza for everybody. He's got an oven in his garden."
    ],
    [
     "Man",
     "Wonderful! And your son, Tim?"
    ],
    [
     "Woman",
     "Tim's got the job that nobody wants. He'll clean the street on Sunday morning."
    ],
    [
     "Man",
     "Poor Tim! And I'll take the photos, as always."
    ]
   ],
   "bank": [
    [
     "A",
     "cleans up"
    ],
    [
     "B",
     "cooks"
    ],
    [
     "C",
     "looks after the children"
    ],
    [
     "D",
     "makes posters"
    ],
    [
     "E",
     "plays music"
    ],
    [
     "F",
     "sells drinks"
    ],
    [
     "G",
     "takes photos"
    ],
    [
     "H",
     "brings tables"
    ]
   ],
   "items": [
    {
     "q": "Mrs Ford"
    },
    {
     "q": "George"
    },
    {
     "q": "Lena"
    },
    {
     "q": "Mr Rossi"
    },
    {
     "q": "Tim"
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How do you spell it?",
    "Where do you go to school or work? How do you get there?",
    "What did you do last weekend?",
    "Here are some places to live: a house in the country, a flat in a city, a boat, a farm, a bus. Which ones would you like? Why?",
    "Which of these places is best for a family with small children? Why?",
    "Do you like the place where you live now? Why?"
   ]
  }
 ]
};
