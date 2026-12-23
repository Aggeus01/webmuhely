// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2-t1",
 "exam": "ECL",
 "level": "A2",
 "set": 1,
 "full": true,
 "minutes": 105,
 "title": "ECL A2 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 407 szó és 20 kérdés, a hallás 459 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Olvasás 1 – hiányzó részek",
   "instructions": "A szövegből tíz részt kivettünk. Válaszd ki, melyik illik az egyes helyekre. Két válasz felesleges.",
   "text": "Anna's new job\n\nMy name is Anna, and I am 24 [1]. I live in a small flat in Glasgow [2]. Last month I got a new job. I work in a bakery now.\n\nI start work very early. My alarm clock rings [3] in the morning. There are no buses at that time, so I go to work [4]. In the shop I meet my boss, Mr Brown. He is 60, and he [5] in the city.\n\nFirst we put the bread in the oven. Then I clean the tables [6]. The first customers come at six. Many of them are nurses [7] next door. They are tired after the night, and they want [8].\n\nI finish work at one o'clock. In the afternoon I sleep [9]. In the evening I like cooking, but I never bake a cake. I see enough cakes [10]!",
   "bank": [
    [
     "A",
     "and open the door"
    ],
    [
     "B",
     "makes the best bread"
    ],
    [
     "C",
     "at work"
    ],
    [
     "D",
     "a hot coffee"
    ],
    [
     "E",
     "because it is broken"
    ],
    [
     "F",
     "on the moon"
    ],
    [
     "G",
     "for two hours"
    ],
    [
     "H",
     "with my sister"
    ],
    [
     "I",
     "at four o'clock"
    ],
    [
     "J",
     "years old"
    ],
    [
     "K",
     "by bike"
    ],
    [
     "L",
     "from the hospital"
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
    },
    {
     "q": "[7]"
    },
    {
     "q": "[8]"
    },
    {
     "q": "[9]"
    },
    {
     "q": "[10]"
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 18,
   "title": "Olvasás 2 – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "A day at the lake\n\nHi Ben,\n\nHow are you? I had a great day yesterday, and I want to tell you about it.\n\nIt was Sunday, and the weather was beautiful. My dad wanted to go to the mountains, but my mum and I wanted to swim. So we went to Green Lake. We took the train, because our car is at the garage. The journey was only forty minutes.\n\nAt the lake there were a lot of families. We sat under a big tree. Mum read her book, and Dad slept. I went into the water, but it was very cold! After five minutes I came out again. Then I met a girl. Her name is Sofia, and she is from Spain. She is staying here for the summer with her aunt. We played volleyball with some other boys and girls, and my team won.\n\nFor lunch we had sandwiches and apples. Suddenly a duck came and took Dad's sandwich! He woke up and shouted, but the duck was faster. We all laughed.\n\nIn the afternoon Dad bought ice cream for everybody. I had chocolate, and Sofia had lemon. At five o'clock it started to rain, so we ran to the station.\n\nSofia wants to see the old castle next Saturday, and I am going to show it to her. Would you like to come with us? We are meeting at ten o'clock in front of the school.\n\nWrite soon!\nLucy",
   "items": [
    {
     "q": "When was Lucy at the lake?",
     "o": [
      "on Sunday",
      "on Monday",
      "on Saturday"
     ]
    },
    {
     "q": "What did her father want to do?",
     "o": [
      "stay at home",
      "go swimming",
      "go to the mountains"
     ]
    },
    {
     "q": "How did they go to the lake?",
     "o": [
      "by train",
      "by car",
      "by bus"
     ]
    },
    {
     "q": "What did Lucy's mother do at the lake?",
     "o": [
      "She swam.",
      "She read.",
      "She slept."
     ]
    },
    {
     "q": "Why did Lucy come out of the water?",
     "o": [
      "It was cold.",
      "It was dirty.",
      "It was time for lunch."
     ]
    },
    {
     "q": "Where is Sofia staying?",
     "o": [
      "at Lucy's house",
      "at her aunt's house",
      "in a hotel"
     ]
    },
    {
     "q": "What happened at lunchtime?",
     "o": [
      "A bird took some food.",
      "Lucy lost her apple.",
      "Her father bought sandwiches."
     ]
    },
    {
     "q": "What ice cream did Sofia have?",
     "o": [
      "lemon",
      "chocolate",
      "strawberry"
     ]
    },
    {
     "q": "Why did they run to the station?",
     "o": [
      "The weather was bad.",
      "They were late.",
      "They were hungry."
     ]
    },
    {
     "q": "What does Lucy want to do next Saturday?",
     "o": [
      "go to the lake again",
      "visit a castle",
      "go to school"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 17,
   "title": "Írás 1 – e-mail",
   "min": 45,
   "max": 60,
   "task": "Your English friend Lucy has written to you about her day at the lake. Write an e-mail to Lucy. Write about:\n- what you did last weekend\n- who you were with\n- what the weather was like"
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 18,
   "title": "Írás 2 – üzenet",
   "min": 45,
   "max": 60,
   "task": "You are looking for a flatmate. Write a short text for the internet. Write about:\n- where the flat is\n- what the room is like\n- who you are"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 1 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Tom",
     "Hello, Maria! I haven't seen you for a long time. How are you?"
    ],
    [
     "Maria",
     "Hi, Tom! I'm fine, thanks. I've got a new flat!"
    ],
    [
     "Tom",
     "Really? Where is it?"
    ],
    [
     "Maria",
     "It's in Park Street, near the post office. It's on the third floor."
    ],
    [
     "Tom",
     "Is it big?"
    ],
    [
     "Maria",
     "No, it's quite small. There are two rooms, a kitchen and a bathroom. But I've got a balcony! I have breakfast there every morning."
    ],
    [
     "Tom",
     "That sounds nice. Is it expensive?"
    ],
    [
     "Maria",
     "It's 500 pounds a month. That's OK for me, because I can walk to work now. I don't need a bus ticket any more."
    ],
    [
     "Tom",
     "Do you live alone?"
    ],
    [
     "Maria",
     "No, I live with my cat, Coco. She doesn't like the flat. She sits under the bed all day."
    ],
    [
     "Tom",
     "Poor Coco! Have you got everything that you need?"
    ],
    [
     "Maria",
     "Nearly. I've got a bed, a table and four chairs. But I still need a sofa. My friends sit on the floor when they visit me."
    ],
    [
     "Tom",
     "I've got an old sofa in my garage. It's green, and it's very comfortable. Do you want it?"
    ],
    [
     "Maria",
     "Oh, yes, please! How much is it?"
    ],
    [
     "Tom",
     "Nothing! You can cook dinner for me."
    ],
    [
     "Maria",
     "OK! What do you like?"
    ],
    [
     "Tom",
     "I like everything, but I can't eat fish."
    ],
    [
     "Maria",
     "No problem. I'll make pizza. When can you come?"
    ],
    [
     "Tom",
     "On Friday evening? I can bring the sofa in my brother's van."
    ],
    [
     "Maria",
     "Great! Come at seven, please. The lift is broken, so bring your brother, too!"
    ]
   ],
   "items": [
    {
     "q": "Where is Maria's new flat?",
     "o": [
      "next to a school",
      "in the city centre",
      "in Park Street"
     ]
    },
    {
     "q": "Which floor is it on?",
     "o": [
      "the third floor",
      "the first floor",
      "the fifth floor"
     ]
    },
    {
     "q": "What does Maria do on the balcony?",
     "o": [
      "She works.",
      "She sleeps.",
      "She has breakfast."
     ]
    },
    {
     "q": "How does Maria go to work now?",
     "o": [
      "by bus",
      "on foot",
      "by car"
     ]
    },
    {
     "q": "Who does Maria live with?",
     "o": [
      "an animal",
      "her brother",
      "a friend"
     ]
    },
    {
     "q": "What does Maria need?",
     "o": [
      "a sofa",
      "a bed",
      "a table"
     ]
    },
    {
     "q": "What colour is Tom's sofa?",
     "o": [
      "red",
      "green",
      "blue"
     ]
    },
    {
     "q": "What does Tom want for the sofa?",
     "o": [
      "a cat",
      "some money",
      "a meal"
     ]
    },
    {
     "q": "What can Tom not eat?",
     "o": [
      "pizza",
      "fish",
      "meat"
     ]
    },
    {
     "q": "When is Tom going to visit Maria?",
     "o": [
      "on Friday",
      "on Saturday",
      "on Sunday"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – tájékoztató, jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Guide",
     "Good morning, everybody, and welcome to the Animal Park. My name is Helen, and here is some information for you."
    ],
    [
     "Guide",
     "The park is open from nine o'clock in the morning until six in the evening. We have got two hundred animals. The biggest one is an elephant. His name is Jumbo, and he is forty years old. The youngest animal is a baby monkey. She was born last week."
    ],
    [
     "Guide",
     "You can see the lions at eleven o'clock. That is when they get their food. They eat a lot of meat! Please do not go too near."
    ],
    [
     "Guide",
     "At two o'clock, there is a show with birds. It is next to the lake, and it takes half an hour. The children can hold a parrot."
    ],
    [
     "Guide",
     "If you are hungry, there is a restaurant behind the elephant house. You can get soup, sandwiches and hot meals there. The soup of the day is tomato. Please do not give your food to the animals. It is bad for them."
    ],
    [
     "Guide",
     "There is a small shop at the exit. You can buy postcards and toys there. A postcard costs fifty pence. You can take photos in the park, but not in the snake house."
    ],
    [
     "Guide",
     "One more thing. We have found a red jacket near the monkeys. If it is yours, please come to the ticket office. Have a great day!"
    ]
   ],
   "items": [
    {
     "q": "When does the park close?"
    },
    {
     "q": "How many animals are there?"
    },
    {
     "q": "What is the biggest animal?"
    },
    {
     "q": "What is the youngest animal?"
    },
    {
     "q": "What do the lions eat?"
    },
    {
     "q": "When is the show with the birds?"
    },
    {
     "q": "What kind of soup is there today?"
    },
    {
     "q": "How much is a postcard?"
    },
    {
     "q": "Where must you not take photos?"
    },
    {
     "q": "What colour is the jacket?"
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What is your name? How old are you, and where do you live?",
    "Tell me about your family.",
    "What do you do in the morning?",
    "Look at a picture of a family at a lake. What can you see?",
    "You want to buy a train ticket to London. I work at the station. Ask me two questions."
   ]
  }
 ]
};
