// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a2-t1",
 "exam": "Cambridge",
 "level": "A2",
 "set": 1,
 "full": true,
 "minutes": 99,
 "title": "Cambridge A2 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 608 szó és 18 kérdés, a hallás 876 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. SCHOOL KITCHEN\nSorry, no hot meals today. We have sandwiches and salads.\n\n2. TEXT MESSAGE\nHi Zoe, I am at the cinema, but the film has already started. I will wait for you in the café until the next one begins at 6. Ivy\n\n3. SIGN IN A SHOP\nYou need your ticket if you want to bring something back.\n\n4. NOTE\nDad, Uncle Pete phoned. He cannot find his keys. Did he leave them in your car? Please ring him. Max\n\n5. SPORTS CLUB\nNew! Table tennis for beginners. First two lessons free. Bring your own bat.\n\n6. E-MAIL\nDear guests, the pool will be cleaned tomorrow morning. You can swim again from 2 p.m.",
   "items": [
    {
     "q": "1. What does the notice say?",
     "o": [
      "You must bring your own lunch today.",
      "The sandwiches are hot today.",
      "You can only get cold food today."
     ]
    },
    {
     "q": "2. What does Ivy want to do?",
     "o": [
      "buy a coffee for Zoe",
      "see a film later",
      "go home"
     ]
    },
    {
     "q": "3. When do you need your ticket?",
     "o": [
      "if you do not want to keep something",
      "if you want to go into the shop",
      "if you want to pay with a card"
     ]
    },
    {
     "q": "4. What does Uncle Pete want to know?",
     "o": [
      "if his keys are in the car",
      "if he can use the car",
      "where the car is"
     ]
    },
    {
     "q": "5. What must you have for the first lesson?",
     "o": [
      "some experience",
      "money",
      "a bat"
     ]
    },
    {
     "q": "6. When can the guests not swim?",
     "o": [
      "tomorrow morning",
      "today",
      "tomorrow afternoon"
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
   "text": "Three young people and their jobs\n\nAmir\nOn Saturdays I work in my uncle's bike shop. I started when I was thirteen. At first I only cleaned the floor, but now I can repair nearly everything. My uncle does not pay me much, but he gave me a wonderful bike for my birthday. I would like to have my own shop one day. The worst thing is the oil. My hands are always black, and my mum does not like it when I touch the walls!\n\nBella\nI take dogs for a walk after school. I have got six dogs at the moment, and I go out with three of them at a time. I put a piece of paper in our street with my phone number on it, and people called me. When it rains, I still have to go, and I do not like that. I am saving the money for a trip to Canada, because my cousin lives there.\n\nCarlos\nI help in the village library in the holidays. I put the books back and make tea for the old people. I do not get any money for it, but I can take home as many books as I like. My teacher told me about this job. On Fridays I read stories to little children. The first time, I was so nervous that I read the same page twice!",
   "bank": [
    [
     "A",
     "Amir"
    ],
    [
     "B",
     "Bella"
    ],
    [
     "C",
     "Carlos"
    ]
   ],
   "items": [
    {
     "q": "Who works for somebody in the family?"
    },
    {
     "q": "Who does not earn any money?"
    },
    {
     "q": "Who found the job by writing a notice?"
    },
    {
     "q": "Who made a mistake on the first day with the children?"
    },
    {
     "q": "Who wants to do the same job in the future?"
    },
    {
     "q": "Who has to work outside in bad weather?"
    },
    {
     "q": "Who wants to travel with the money?"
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
   "text": "The girl who writes to the sea\n\nHannah Moss is fifteen, and she lives on a small island near the coast of Scotland. When she was nine, she wrote a letter, put it into a bottle and threw it into the sea. \"I had read about it in a story,\" she says. \"I wanted to know if it was true.\"\n\nFor two years nothing happened. Then a letter arrived from Norway. A fisherman had found the bottle in his net. His English was not very good, but he drew a picture of his boat for her. Hannah was so happy that she sent ten more bottles the next day.\n\nSince then she has sent more than two hundred bottles, and she has got thirty-one answers. Most of them came from Norway and Denmark, but one bottle travelled to Portugal. The answer came from a boy called Tiago, and he is now her best friend. They write to each other every week, and last summer his family came to the island.\n\nNot everybody likes Hannah's hobby. A man from the next village told her that she was putting rubbish into the sea. Hannah thought about this for a long time. Now she only uses glass bottles that she finds on the beach. And for each bottle that she throws into the water, she takes one bag of plastic out of it.\n\nHannah would like to study the sea at university. \"People think that the sea is between countries,\" she says. \"But for me it is a kind of road.\"",
   "items": [
    {
     "q": "Why did Hannah send her first bottle?",
     "o": [
      "She wanted to see if it worked.",
      "She needed help.",
      "Her teacher asked her to do it."
     ]
    },
    {
     "q": "What do we learn about the man from Norway?",
     "o": [
      "He came to see her.",
      "He spoke very good English.",
      "He sent her a drawing."
     ]
    },
    {
     "q": "How did Hannah meet Tiago?",
     "o": [
      "He was on holiday on the island.",
      "He found one of her bottles.",
      "He sent her a bottle."
     ]
    },
    {
     "q": "What did Hannah do after the man had spoken to her?",
     "o": [
      "She stopped sending bottles.",
      "She started to collect rubbish.",
      "She was angry and did nothing."
     ]
    },
    {
     "q": "What does Hannah think about the sea?",
     "o": [
      "It is dangerous.",
      "It is too dirty.",
      "It brings people together."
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
   "text": "The potato\n\nThe potato [1] from South America. People there have eaten it [2] thousands of years. Ships brought it to Europe about 450 years [3]. At first people in Europe did not want to eat it. They only liked its [4] flowers, and some queens wore them in their hair.\n\nLater, people learned [5] to cook potatoes. They are cheap, and you can grow them almost everywhere. Today there are about five thousand [6] kinds: yellow, red and even blue ones.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "comes",
      "goes",
      "makes"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "since",
      "from",
      "for"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "ago",
      "last",
      "before"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "hungry",
      "careful",
      "beautiful"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "who",
      "what",
      "how"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "difficult",
      "same",
      "different"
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
   "text": "Hi Leo,\n\nHow [1] you? I am writing to you from my new room. We moved here [2] Saturday. The flat is bigger [3] our old one, and there [4] a park behind the house. I have already met a boy [5] plays basketball. Would you like [6] visit me next weekend?\n\nAmy",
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
   "task": "Your English friend Amy has moved to a new flat, and she has invited you for next weekend. Write an e-mail to Amy. Say:\n– if you can come,\n– how you will travel,\n– what you would like to do there.\nWrite 25 words or more."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – képtörténet",
   "min": 35,
   "max": 60,
   "task": "Look at the story in three pictures. Write the story. Write 35 words or more.\nPicture 1: A girl is throwing a bottle with a letter into the sea.\nPicture 2: A man on a boat finds the bottle and reads the letter.\nPicture 3: The girl opens a parcel and smiles."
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
     "One. What is the girl going to wear?"
    ],
    [
     "Woman",
     "Are you going to wear your blue dress to the party, Mia?"
    ],
    [
     "Girl",
     "It's too cold for a dress. And my black trousers are dirty. I'll put on my jeans and a nice shirt."
    ],
    [
     "Narrator",
     "Two. What time does the lesson start today?"
    ],
    [
     "Boy",
     "Does our lesson start at three, as always?"
    ],
    [
     "Woman",
     "No, today it's half an hour later, at half past three. But we'll still finish at four."
    ],
    [
     "Narrator",
     "Three. What did the man forget?"
    ],
    [
     "Man",
     "I've got the tent, the sleeping bags and the food. Oh no! Where's the map?"
    ],
    [
     "Woman",
     "You left it on the kitchen table. Don't worry, we've got a phone."
    ],
    [
     "Narrator",
     "Four. How did the boy hurt himself?"
    ],
    [
     "Woman",
     "What happened to your leg? Was it at football?"
    ],
    [
     "Boy",
     "No, I fell down the stairs at home. I was looking at my phone."
    ],
    [
     "Narrator",
     "Five. What does the woman want to eat?"
    ],
    [
     "Man",
     "They've got chicken, fish and an omelette."
    ],
    [
     "Woman",
     "I had chicken for lunch, and I don't like fish. So there's only one thing left!"
    ]
   ],
   "items": [
    {
     "q": "1. What is the girl going to wear?",
     "o": [
      "jeans",
      "black trousers",
      "a dress"
     ]
    },
    {
     "q": "2. What time does the lesson start today?",
     "o": [
      "3.00",
      "4.00",
      "3.30"
     ]
    },
    {
     "q": "3. What did the man forget?",
     "o": [
      "the map",
      "the tent",
      "the food"
     ]
    },
    {
     "q": "4. How did the boy hurt himself?",
     "o": [
      "He fell off his bike.",
      "He played football.",
      "He fell at home."
     ]
    },
    {
     "q": "5. What is the woman going to eat?",
     "o": [
      "chicken",
      "an omelette",
      "fish"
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
     "Teacher",
     "Good morning, class. I'd like to tell you about our school play. Please write this down."
    ],
    [
     "Teacher",
     "The play is called \"The Green Umbrella\". It's a funny story about a family in the rain. We need twelve actors, and we also need people who can paint and sew."
    ],
    [
     "Teacher",
     "If you'd like to be in the play, come to the music room on Tuesday after school. You don't have to learn anything for that day. Just read a short text to me. It takes five minutes."
    ],
    [
     "Teacher",
     "After that, we'll meet every Thursday, from three to half past four. You can't miss more than two meetings!"
    ],
    [
     "Teacher",
     "We'll show the play to your parents on the sixteenth of June. A ticket costs three pounds. We'll use the money for new lights in the hall."
    ],
    [
     "Teacher",
     "If you have any questions, please write to me. My e-mail address is j dot marsh at school dot com. That's M, A, R, S, H. Thank you."
    ]
   ],
   "items": [
    {
     "q": "The name of the play: The Green ___"
    },
    {
     "q": "The teacher is looking for ___ actors."
    },
    {
     "q": "You should come to the ___ room on Tuesday."
    },
    {
     "q": "The parents can see the play on 16 ___."
    },
    {
     "q": "The teacher's family name: ___"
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
     "Woman",
     "Hi, Ethan. How was your trip to Dublin?"
    ],
    [
     "Man",
     "Great! We were there for four days. It was my brother's idea. He wanted to see a rugby match."
    ],
    [
     "Woman",
     "Did you fly?"
    ],
    [
     "Man",
     "No, we took the train and then the ship. It took much longer, but I love ships. And my brother's afraid of flying."
    ],
    [
     "Woman",
     "Where did you stay?"
    ],
    [
     "Man",
     "We'd booked a hotel, but it was awful. There was no heating! So we went to a small guest house instead. The owner was very kind, and she made pancakes for us every morning."
    ],
    [
     "Woman",
     "And how was the match?"
    ],
    [
     "Man",
     "We didn't see it! I'd left the tickets on my desk at home. My brother didn't speak to me for a whole hour."
    ],
    [
     "Woman",
     "Oh no! What did you do?"
    ],
    [
     "Man",
     "We watched it in a pub, with a hundred other people. It was fantastic. Everybody sang."
    ],
    [
     "Woman",
     "Did you buy anything?"
    ],
    [
     "Man",
     "My brother bought a hat, and I got this scarf for my mum. But I think that I'm going to keep it. It's so warm!"
    ],
    [
     "Woman",
     "Would you go again?"
    ],
    [
     "Man",
     "Yes, in spring. But this time, I'll put the tickets in my pocket first!"
    ]
   ],
   "items": [
    {
     "q": "Why did they go to Dublin?",
     "o": [
      "to see a sports event",
      "to buy clothes",
      "to visit Ethan's brother"
     ]
    },
    {
     "q": "How did they travel?",
     "o": [
      "by plane",
      "by car and ship",
      "by train and ship"
     ]
    },
    {
     "q": "What was the problem with the hotel?",
     "o": [
      "It was cold.",
      "The breakfast was bad.",
      "It was full."
     ]
    },
    {
     "q": "Why did they not go to the match?",
     "o": [
      "Ethan had forgotten the tickets.",
      "Ethan's brother was ill.",
      "It was raining."
     ]
    },
    {
     "q": "What did Ethan buy?",
     "o": [
      "a scarf",
      "a ticket",
      "a hat"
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
     "One. You hear a woman talking to her son. What does she want him to do?"
    ],
    [
     "Woman",
     "Tom, I know you've done the dishes, thank you. But your shoes are still in the hall, and I nearly fell over them. Please put them away before Granny comes."
    ],
    [
     "Narrator",
     "Two. You hear a man on the radio. What is he talking about?"
    ],
    [
     "Man",
     "Tomorrow it will be cloudy in the north, and there will be some rain in the afternoon. In the south you'll need your sunglasses!"
    ],
    [
     "Narrator",
     "Three. You hear two friends. What do they think about the new café?"
    ],
    [
     "Woman",
     "The cakes were delicious, weren't they?"
    ],
    [
     "Man",
     "Yes, but eleven pounds for two pieces! I won't go there again."
    ],
    [
     "Woman",
     "You're right. That's too much money."
    ],
    [
     "Narrator",
     "Four. You hear a girl leaving a message. Why is she calling?"
    ],
    [
     "Girl",
     "Hi, Ben, it's Sue. I'm sorry that I didn't call yesterday. Listen, I can't find my maths book. Did I leave it in your room? Call me, please."
    ],
    [
     "Narrator",
     "Five. You hear a man talking about his weekend. What was the best thing?"
    ],
    [
     "Man",
     "The weather was terrible, and we lost the match. But in the evening my old friend Jim came. I hadn't seen him for ten years! We talked until three in the morning. That was wonderful."
    ]
   ],
   "items": [
    {
     "q": "1. What does the woman want her son to do?",
     "o": [
      "tidy up his shoes",
      "do the dishes",
      "visit his grandmother"
     ]
    },
    {
     "q": "2. What is the man talking about?",
     "o": [
      "a holiday",
      "the weather",
      "traffic"
     ]
    },
    {
     "q": "3. What do they think about the café?",
     "o": [
      "It is too expensive.",
      "The cakes are not good.",
      "It is too small."
     ]
    },
    {
     "q": "4. Why is the girl calling?",
     "o": [
      "She wants to say thank you.",
      "She needs help with maths.",
      "She is looking for something."
     ]
    },
    {
     "q": "5. What was the best thing about the man's weekend?",
     "o": [
      "the good weather",
      "meeting a friend",
      "winning a match"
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
     "Woman",
     "Can you help me, Rob? I have to buy presents for my family, and I've got no ideas. What about my brother, Alex?"
    ],
    [
     "Man",
     "He's started to cook, hasn't he? Buy him a good knife."
    ],
    [
     "Woman",
     "That's perfect. And my mum? She always gets flowers."
    ],
    [
     "Man",
     "Her old bag's broken. I saw it last week."
    ],
    [
     "Woman",
     "You're right! I'll get her a new one. My dad's easy. He wants a book about old trains. I've already seen it in the shop."
    ],
    [
     "Man",
     "And your grandmother?"
    ],
    [
     "Woman",
     "She's always cold. I wanted to get her a blanket, but my aunt has bought one. So I'll get her some warm slippers."
    ],
    [
     "Man",
     "Good idea. And what about your sister Kim? Some music?"
    ],
    [
     "Woman",
     "She listens to everything on her phone. She doesn't need that. She's got a new garden, so I'm going to give her a small apple tree."
    ],
    [
     "Man",
     "How are you going to bring that home?"
    ],
    [
     "Woman",
     "You're going to help me!"
    ]
   ],
   "bank": [
    [
     "A",
     "a bag"
    ],
    [
     "B",
     "a blanket"
    ],
    [
     "C",
     "a book"
    ],
    [
     "D",
     "flowers"
    ],
    [
     "E",
     "a knife"
    ],
    [
     "F",
     "music"
    ],
    [
     "G",
     "slippers"
    ],
    [
     "H",
     "a tree"
    ]
   ],
   "items": [
    {
     "q": "Alex (brother)"
    },
    {
     "q": "mother"
    },
    {
     "q": "father"
    },
    {
     "q": "grandmother"
    },
    {
     "q": "Kim (sister)"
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
    "What's your name? Where do you live, and who do you live with?",
    "What do you do in the evenings?",
    "Tell me something about your favourite present.",
    "Here are some free-time activities: swimming, cooking, reading, playing football, visiting a museum. Which ones do you like? Why?",
    "Which activity is best for a rainy day? Why?",
    "Do you prefer to spend your free time alone or with friends? Why?"
   ]
  }
 ]
};
