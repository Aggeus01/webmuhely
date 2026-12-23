// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a2-t5",
 "exam": "Cambridge",
 "level": "A2",
 "set": 5,
 "full": true,
 "minutes": 99,
 "title": "Cambridge A2 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 607 szó és 18 kérdés, a hallás 824 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. NOTICE IN A SCHOOL\nClass 8: your maths test is on Monday now, not on Friday. Three more days to study!\n\n2. TEXT MESSAGE\nBen, I have got a cold, so I cannot sing tonight. Can you find somebody else? Mel\n\n3. SIGN AT A FARM\nFresh eggs. Take what you need, and put the money in the box.\n\n4. POSTCARD\nDear Gran, the hotel is great, but we are hardly ever in it. We walk all day! Love, Sue\n\n5. NOTICE IN A PARK\nThe café is open only when the sun is shining.\n\n6. E-MAIL\nDear Ms Ray, you have paid for your course twice. We will send you back 80 pounds this week.",
   "items": [
    {
     "q": "1. What does the notice say?",
     "o": [
      "The test will be later.",
      "There will not be a test.",
      "The test will be earlier."
     ]
    },
    {
     "q": "2. What does Mel want Ben to do?",
     "o": [
      "sing with her",
      "buy her some medicine",
      "look for another singer"
     ]
    },
    {
     "q": "3. How does the farm sell eggs?",
     "o": [
      "Somebody brings them to your house.",
      "There is no shop assistant.",
      "You have to order them."
     ]
    },
    {
     "q": "4. What does Sue say about her holiday?",
     "o": [
      "They do not like the hotel.",
      "They sleep a lot.",
      "They are very active."
     ]
    },
    {
     "q": "5. When is the café closed?",
     "o": [
      "in bad weather",
      "in summer",
      "at lunchtime"
     ]
    },
    {
     "q": "6. What is going to happen?",
     "o": [
      "Ms Ray's course is cancelled.",
      "Ms Ray has to pay again.",
      "Ms Ray will get some money."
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
   "text": "Three people who learned a language\n\nLars\nI learned Italian from songs. I listened to them in my car every day and sang along. I did not have a teacher, and I never opened a grammar book. When I went to Italy, people laughed at me a little. I spoke like a love song from 1965! But they understood me. Last year I even gave a speech at a wedding in Milan.\n\nMina\nI started to learn Japanese when I was sixty. My son lives in Tokyo, and my grandchildren do not speak much English. I go to an evening class on Mondays, and I learn ten words a day. I write them on small pieces of paper and put them all over the house. There is one on the fridge and one on the dog.\n\nOwen\nI work in a kitchen with people from Poland. At first I only learned the names of vegetables. Then my colleagues taught me jokes. They correct every mistake that I make, and that is very useful. I still cannot write a letter in Polish, but I can talk about nearly everything. Next month I am going to Krakow with one of my colleagues.",
   "bank": [
    [
     "A",
     "Lars"
    ],
    [
     "B",
     "Mina"
    ],
    [
     "C",
     "Owen"
    ]
   ],
   "items": [
    {
     "q": "Who learned the language for the family?"
    },
    {
     "q": "Who learned the language at work?"
    },
    {
     "q": "Who learned with music?"
    },
    {
     "q": "Who goes to a language course?"
    },
    {
     "q": "Who cannot write well in the language?"
    },
    {
     "q": "Who spoke in front of many people?"
    },
    {
     "q": "Who puts words on things at home?"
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
   "text": "The violin on the bus\n\nTim Shaw is seventeen, and he plays the violin. He is one of the best young players in the country. His violin is over two hundred years old, and it is worth as much as a house. It does not belong to him. A rich lady lent it to him when he was fourteen.\n\nOne evening in March, Tim was coming home from a concert. He was tired, and he fell asleep on the bus. He woke up at the last moment, jumped off and watched the bus drive away. Then he noticed that his hands were empty. The violin was still on the bus!\n\nTim ran after it, but he could not catch it. He phoned the bus company, but nobody answered. He did not sleep that night. \"I thought about the lady,\" he says. \"How could I tell her?\"\n\nThe next morning the phone rang. A woman called Gloria was speaking. She was a cleaner, and she cleaned the buses at night. She had found a black box under a seat and had opened it. There was a card with Tim's name in it. She had taken the violin home, because she did not want to leave it in the office. \"It slept in my bed,\" she told Tim, \"and I slept on the sofa.\"\n\nTim wanted to give Gloria some money, but she did not take it. \"I have never been to a concert,\" she said. So the next week Tim took his violin to the bus station. At eleven o'clock at night, he played for Gloria and twenty other cleaners between the buses. \"I have played in many famous halls,\" says Tim, \"but nobody has ever listened to me like that.\"",
   "items": [
    {
     "q": "Who does the violin belong to?",
     "o": [
      "a rich woman",
      "Tim",
      "a museum"
     ]
    },
    {
     "q": "Why did Tim lose the violin?",
     "o": [
      "He forgot it at the concert.",
      "He was in a hurry when he got off.",
      "Somebody stole it."
     ]
    },
    {
     "q": "How did Gloria know who the violin belonged to?",
     "o": [
      "She had seen Tim.",
      "There was a name in the box.",
      "The bus company told her."
     ]
    },
    {
     "q": "What did Gloria want from Tim?",
     "o": [
      "music",
      "money",
      "a concert ticket for a famous hall"
     ]
    },
    {
     "q": "What did Tim think about his concert at the bus station?",
     "o": [
      "It was too late.",
      "It was too cold.",
      "People listened very well."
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
   "text": "Umbrellas\n\nPeople have used umbrellas for more than three thousand years. [1] first they used them against the sun and not against the rain. In old Egypt, only important people [2] have one.\n\nIn England, umbrellas were only for women for a long time. [3] a man called Jonas Hanway began to carry one in London. People laughed [4] him in the street. The taxi drivers were angry, because people took a taxi when it [5]. Hanway did not stop. After thirty years, [6] men in London had an umbrella, too.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "On",
      "At",
      "In"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "have",
      "need",
      "could"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "Than",
      "That",
      "Then"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "on",
      "for",
      "at"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "rained",
      "sat",
      "worked"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "much",
      "most",
      "every"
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
   "text": "Dear Uncle Bob,\n\nThank you very [1] for the book about the stars. I read it [2] two days! Last night I went outside and looked [3] the sky. I saw the Moon, but there [4] too many clouds. Dad says [5] we can go to the mountains next month. The sky is [6] clearer there. Can you come, too?\n\nOscar",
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
   "task": "Your uncle has given you a present for your birthday. Write an e-mail to him. Say:\n– thank you for the present,\n– why you like it,\n– what you did on your birthday.\nWrite 25 words or more."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – képtörténet",
   "min": 35,
   "max": 60,
   "task": "Look at the story in three pictures. Write the story. Write 35 words or more.\nPicture 1: A boy with a violin box is sleeping on a bus.\nPicture 2: The boy is standing at the bus stop. The bus is driving away with the violin.\nPicture 3: A woman gives him the violin back."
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
     "One. What is the man's job?"
    ],
    [
     "Woman",
     "You're a gardener, aren't you?"
    ],
    [
     "Man",
     "I was. Then I drove a lorry for a year. Now I'm a nurse, and I'm very happy."
    ],
    [
     "Narrator",
     "Two. Where are the woman's keys?"
    ],
    [
     "Woman",
     "I've put my keys somewhere. They were on the table."
    ],
    [
     "Man",
     "They're still in the door! I saw them when I came in."
    ],
    [
     "Narrator",
     "Three. What does the girl want for her birthday?"
    ],
    [
     "Man",
     "Would you like a new phone for your birthday?"
    ],
    [
     "Girl",
     "My phone's fine, Dad. And I've got enough clothes. I'd like to go to a concert with you."
    ],
    [
     "Narrator",
     "Four. What time will the train arrive?"
    ],
    [
     "Man",
     "Is the train from York late?"
    ],
    [
     "Woman",
     "Yes. It should be here at twenty past six, but it'll be a quarter of an hour late."
    ],
    [
     "Man",
     "So at twenty-five to seven. Thank you."
    ],
    [
     "Narrator",
     "Five. What is wrong with the soup?"
    ],
    [
     "Woman",
     "Don't you like the soup? Is it too hot?"
    ],
    [
     "Man",
     "No, the temperature's fine. But I think you've put the salt in twice!"
    ]
   ],
   "items": [
    {
     "q": "1. What is the man's job now?",
     "o": [
      "nurse",
      "gardener",
      "driver"
     ]
    },
    {
     "q": "2. Where are the keys?",
     "o": [
      "in a bag",
      "on the table",
      "in the door"
     ]
    },
    {
     "q": "3. What does the girl want?",
     "o": [
      "to go to a concert",
      "a phone",
      "clothes"
     ]
    },
    {
     "q": "4. What time will the train arrive?",
     "o": [
      "at 7.25",
      "at 6.20",
      "at 6.35"
     ]
    },
    {
     "q": "5. What is wrong with the soup?",
     "o": [
      "It has too much salt in it.",
      "It is too hot.",
      "It is cold."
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
     "Woman",
     "Hello, everybody. I'm Julia from the animal home. We're having an open day, and I hope that many of you will come."
    ],
    [
     "Woman",
     "It's on Saturday, the twenty-first of April. We open at eleven in the morning, and we close at four."
    ],
    [
     "Woman",
     "At the moment, we've got thirty dogs, fifty cats and a very old parrot. His name is Captain, and he can say \"Good night\" in five languages!"
    ],
    [
     "Woman",
     "At twelve o'clock a vet will talk about cats. If you've got a question about your own cat, you can ask her."
    ],
    [
     "Woman",
     "The animals need a lot of things. Please bring old blankets. We don't need any food at the moment, we've got enough."
    ],
    [
     "Woman",
     "You'll find us in Forest Road, behind the hospital. There's no car park, so please come by bus. It's number 17. See you on Saturday!"
    ]
   ],
   "items": [
    {
     "q": "The open day is on 21 ___."
    },
    {
     "q": "The parrot's name: ___"
    },
    {
     "q": "At twelve o'clock a vet will talk about ___."
    },
    {
     "q": "Please bring old ___."
    },
    {
     "q": "Take bus number ___."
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
     "Hello, Karen. Where did you get that beautiful coat?"
    ],
    [
     "Woman",
     "I made it myself! It was a curtain."
    ],
    [
     "Man",
     "A curtain? You're joking!"
    ],
    [
     "Woman",
     "No, really. It was in my grandmother's living room for forty years. When she moved to a smaller flat, she wanted to throw it away."
    ],
    [
     "Man",
     "I didn't know that you could sew."
    ],
    [
     "Woman",
     "I couldn't, before last year. I broke my leg, and I had to stay at home for two months. I was so bored! My neighbour lent me her sewing machine and showed me how it works."
    ],
    [
     "Man",
     "Is it difficult?"
    ],
    [
     "Woman",
     "At first I made a shirt with three arms. But if you make a mistake, you can open it and start again. That's what I like about it."
    ],
    [
     "Man",
     "Do you sell your clothes?"
    ],
    [
     "Woman",
     "No. People ask me, but then I'd have to work faster. I only make things for my friends."
    ],
    [
     "Man",
     "Well, I'm your friend. My trousers are too long."
    ],
    [
     "Woman",
     "Then I'll make them shorter. But I'd like something for it. You've got a cherry tree in your garden, haven't you?"
    ],
    [
     "Man",
     "Yes, and it's full of cherries!"
    ],
    [
     "Woman",
     "One bucket, please. And don't wear your new trousers when you climb the tree!"
    ]
   ],
   "items": [
    {
     "q": "What did Karen make her coat from?",
     "o": [
      "a curtain",
      "a blanket",
      "an old coat"
     ]
    },
    {
     "q": "Why did she learn to sew?",
     "o": [
      "Her grandmother asked her.",
      "She had a lot of time.",
      "She needed money."
     ]
    },
    {
     "q": "What does she like about sewing?",
     "o": [
      "You can correct mistakes.",
      "It is cheap.",
      "It is easy."
     ]
    },
    {
     "q": "Why does she not sell her clothes?",
     "o": [
      "They are not good enough.",
      "She does not want to hurry.",
      "Nobody wants them."
     ]
    },
    {
     "q": "What does she want for her help?",
     "o": [
      "some money",
      "new trousers",
      "some fruit"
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
     "One. You hear a man talking about a restaurant. What did he like?"
    ],
    [
     "Man",
     "We waited an hour for the food, and then it was cold. But there was a woman at the piano, and she played so beautifully that I forgot my dinner."
    ],
    [
     "Narrator",
     "Two. You hear a girl talking to her mother. What is the problem?"
    ],
    [
     "Girl",
     "Mum, I've tried it on again. The colour's nice, and it's the right length. But I can't close it at the back! I shouldn't have bought it so quickly."
    ],
    [
     "Narrator",
     "Three. You hear a man at work. Where does he work?"
    ],
    [
     "Man",
     "Please put your bag on the table and open it. Have you got any bottles with you? Thank you. Your plane leaves from gate 14."
    ],
    [
     "Narrator",
     "Four. You hear two people talking. What do they want to do with the old chair?"
    ],
    [
     "Woman",
     "Let's throw it away. One leg's broken."
    ],
    [
     "Man",
     "I can repair it. And then your brother can have it. He's looking for a chair."
    ],
    [
     "Woman",
     "Good idea!"
    ],
    [
     "Narrator",
     "Five. You hear a woman talking about her journey. What went wrong?"
    ],
    [
     "Woman",
     "I was at the station early, and the train was on time. I sat down and read my book. After an hour I looked out of the window, and I saw the sea. But I wanted to go to the mountains!"
    ]
   ],
   "items": [
    {
     "q": "1. What did the man like about the restaurant?",
     "o": [
      "the music",
      "the food",
      "the waiters"
     ]
    },
    {
     "q": "2. What is wrong with the dress?",
     "o": [
      "The girl does not like the colour.",
      "It is too small.",
      "It is too long."
     ]
    },
    {
     "q": "3. Where does the man work?",
     "o": [
      "at an airport",
      "at a school",
      "in a shop"
     ]
    },
    {
     "q": "4. What are they going to do with the chair?",
     "o": [
      "throw it away",
      "give it to somebody",
      "keep it"
     ]
    },
    {
     "q": "5. What went wrong?",
     "o": [
      "The woman took the wrong train.",
      "The woman missed the train.",
      "The train was late."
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
     "Have you bought everything for the walk tomorrow, Tessa?"
    ],
    [
     "Woman",
     "I haven't bought anything. Everybody's bringing something. Steve's got a good map, so he'll bring that."
    ],
    [
     "Man",
     "Great. And what's Marie bringing? The sandwiches?"
    ],
    [
     "Woman",
     "No, Marie's making a cake. She said that sandwiches are boring."
    ],
    [
     "Man",
     "So who's bringing the sandwiches?"
    ],
    [
     "Woman",
     "Harry is. He's got a lot of cheese at home."
    ],
    [
     "Man",
     "What about drinks?"
    ],
    [
     "Woman",
     "Everybody has to bring their own bottle of water. But Lucy's bringing hot tea for all of us."
    ],
    [
     "Man",
     "And Ken? He always forgets something!"
    ],
    [
     "Woman",
     "I've asked him to bring his camera. He takes wonderful pictures."
    ],
    [
     "Man",
     "Then he'll forget his shoes. And what do you want me to bring?"
    ],
    [
     "Woman",
     "The umbrella. The big one, please. It's going to rain!"
    ]
   ],
   "bank": [
    [
     "A",
     "a cake"
    ],
    [
     "B",
     "a camera"
    ],
    [
     "C",
     "fruit"
    ],
    [
     "D",
     "a map"
    ],
    [
     "E",
     "sandwiches"
    ],
    [
     "F",
     "a tent"
    ],
    [
     "G",
     "tea"
    ],
    [
     "H",
     "an umbrella"
    ]
   ],
   "items": [
    {
     "q": "Steve"
    },
    {
     "q": "Marie"
    },
    {
     "q": "Harry"
    },
    {
     "q": "Lucy"
    },
    {
     "q": "Ken"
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
    "What's your name? Where are you from?",
    "What languages do you speak? How long have you been learning English?",
    "Tell me something about a place near your home that you like.",
    "Here are some hobbies: playing an instrument, sewing, collecting things, walking, dancing. Which ones do you like? Why?",
    "Which of these hobbies is the most expensive? Why?",
    "Would you like to try a new hobby? Which one?"
   ]
  }
 ]
};
