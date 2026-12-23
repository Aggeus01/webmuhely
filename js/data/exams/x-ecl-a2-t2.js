// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2-t2",
 "exam": "ECL",
 "level": "A2",
 "set": 2,
 "full": true,
 "minutes": 105,
 "title": "ECL A2 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 405 szó és 20 kérdés, a hallás 457 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Olvasás 1 – hiányzó részek",
   "instructions": "A szövegből tíz részt kivettünk. Válaszd ki, melyik illik az egyes helyekre. Két válasz felesleges.",
   "text": "My grandfather's garden\n\nMy grandfather lives in a village [1]. He is 81, but he is very active. Every day he works [2]. He has got apple trees, carrots, beans and [3].\n\nI visit him [4]. When I arrive, he always gives me [5]. \"The sun is strong today,\" he says. Then we pick the beans and give the chickens [6]. He has got six chickens, and each of them [7].\n\nAt twelve o'clock my grandmother calls us. Lunch is ready! She cooks [8] from the garden. After lunch my grandfather sleeps on the sofa, and I read a book [9].\n\nIn the evening we sit outside and look at the stars. There is no television in the house, but [10]. My grandfather knows a hundred stories.",
   "bank": [
    [
     "A",
     "an old hat"
    ],
    [
     "B",
     "I am never bored"
    ],
    [
     "C",
     "near the sea"
    ],
    [
     "D",
     "a lot of flowers"
    ],
    [
     "E",
     "in the supermarket car park"
    ],
    [
     "F",
     "with fresh vegetables"
    ],
    [
     "G",
     "in his garden"
    ],
    [
     "H",
     "because they can drive"
    ],
    [
     "I",
     "some water"
    ],
    [
     "J",
     "has a name"
    ],
    [
     "K",
     "every summer"
    ],
    [
     "L",
     "under the apple tree"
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
   "text": "The birthday cake\n\nLast Friday was my mum's birthday. She was fifty years old. My brother Joe and I wanted to make a cake for her, because she loves chocolate cake. Mum works in a hospital, and she came home at six, so we had three hours.\n\nFirst we went to the supermarket. We bought eggs, milk, butter and chocolate. At home we looked for a recipe on the internet. It looked easy. Joe mixed everything, and I put the cake in the oven. Then we went to the living room and played a computer game.\n\nAfter an hour, there was a strange smell. It came from the oven. We did not hear the clock, because the game was very loud. We ran to the kitchen. The cake was black! We opened all the windows, and our neighbour, Mrs King, knocked on the door. \"Is there a fire?\" she asked. We told her everything, and she laughed. \"Come with me,\" she said.\n\nMrs King is seventy, and she was a cook in a big hotel. In her kitchen, she showed us how to make a cake in only twenty minutes, in a pan! We put strawberries and cream on it. It was beautiful.\n\nAt six o'clock Mum came home. She was very surprised, and she cried a little. We invited Mrs King, and we all ate the cake together. Mum said that it was the best cake of her life. She only asked one question: \"Why is it so cold in here?\" The windows were still open.",
   "items": [
    {
     "q": "How old was the mother on Friday?",
     "o": [
      "sixty",
      "fifty",
      "forty"
     ]
    },
    {
     "q": "Where does she work?",
     "o": [
      "in a supermarket",
      "in a hotel",
      "in a hospital"
     ]
    },
    {
     "q": "How much time did the children have?",
     "o": [
      "six hours",
      "three hours",
      "one hour"
     ]
    },
    {
     "q": "Where did they find the recipe?",
     "o": [
      "at Mrs King's",
      "in a book",
      "on the internet"
     ]
    },
    {
     "q": "What did they do when the cake was in the oven?",
     "o": [
      "They played a game.",
      "They watched a film.",
      "They went shopping."
     ]
    },
    {
     "q": "What was the problem with the cake?",
     "o": [
      "It was in the oven too long.",
      "There was no chocolate in it.",
      "It was too small."
     ]
    },
    {
     "q": "Why did Mrs King come?",
     "o": [
      "She was angry.",
      "She wanted some cake.",
      "She thought that there was a fire."
     ]
    },
    {
     "q": "What was Mrs King's job?",
     "o": [
      "a cook",
      "a teacher",
      "a nurse"
     ]
    },
    {
     "q": "What did they put on the new cake?",
     "o": [
      "chocolate",
      "fruit and cream",
      "butter"
     ]
    },
    {
     "q": "Why was it cold in the flat?",
     "o": [
      "The oven was broken.",
      "It was winter.",
      "The windows were open."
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
   "task": "It was your birthday last week. Write an e-mail to your English friend Joe. Write about:\n- where you celebrated and with whom\n- what you ate and drank\n- what presents you got"
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 18,
   "title": "Írás 2 – üzenet",
   "min": 45,
   "max": 60,
   "task": "You are going on holiday, and your neighbour is going to look after your flat. Write a short note to your neighbour. Write about:\n- when you are leaving and when you are coming back\n- what he or she should do in the flat\n- say thank you"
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
     "Woman",
     "Good afternoon. Can I help you?"
    ],
    [
     "Paul",
     "Yes, please. I'm looking for a jacket."
    ],
    [
     "Woman",
     "What size are you?"
    ],
    [
     "Paul",
     "Large, I think."
    ],
    [
     "Woman",
     "What about this one? It's very warm. It's from Norway."
    ],
    [
     "Paul",
     "It's nice, but I don't like the colour. Have you got it in black?"
    ],
    [
     "Woman",
     "No, I'm sorry. Only in brown and in dark blue."
    ],
    [
     "Paul",
     "Dark blue is fine. Can I try it on?"
    ],
    [
     "Woman",
     "Of course. The changing room is over there, next to the shoes."
    ],
    [
     "Paul",
     "Hm. It's a little too big for me."
    ],
    [
     "Woman",
     "Here's a medium. Try this one."
    ],
    [
     "Paul",
     "Yes, that's perfect! How much is it?"
    ],
    [
     "Woman",
     "It was 120 pounds, but this week it's only 80."
    ],
    [
     "Paul",
     "That's a good price. I'll take it. I'm going to Iceland on Monday, and it's cold there."
    ],
    [
     "Woman",
     "Oh, how exciting! Are you going on holiday?"
    ],
    [
     "Paul",
     "No, I'm going to work there for six months, in a hotel. I'm a cook."
    ],
    [
     "Woman",
     "Then you also need a hat and gloves."
    ],
    [
     "Paul",
     "I've got gloves, but my hat is very old. Can you show me some hats?"
    ],
    [
     "Woman",
     "These ones are made of wool. The red one's very popular."
    ],
    [
     "Paul",
     "Yes, I like that one. My girlfriend will see me in the snow!"
    ],
    [
     "Woman",
     "Is she going with you?"
    ],
    [
     "Paul",
     "No, but she's going to visit me in March."
    ],
    [
     "Woman",
     "So that's 95 pounds, please. Would you like to pay by card?"
    ],
    [
     "Paul",
     "No, in cash. Here you are."
    ],
    [
     "Woman",
     "Thank you. And have a good trip!"
    ]
   ],
   "items": [
    {
     "q": "What does Paul want to buy?",
     "o": [
      "trousers",
      "a jacket",
      "shoes"
     ]
    },
    {
     "q": "Why does he not take the first jacket?",
     "o": [
      "It is too expensive.",
      "It is not warm.",
      "He does not like the colour."
     ]
    },
    {
     "q": "What colour does he choose?",
     "o": [
      "brown",
      "dark blue",
      "black"
     ]
    },
    {
     "q": "Where is the changing room?",
     "o": [
      "near the shoes",
      "on the first floor",
      "near the hats"
     ]
    },
    {
     "q": "What size does he buy?",
     "o": [
      "medium",
      "small",
      "large"
     ]
    },
    {
     "q": "How much is the jacket now?",
     "o": [
      "95 pounds",
      "80 pounds",
      "120 pounds"
     ]
    },
    {
     "q": "Why is Paul going to Iceland?",
     "o": [
      "to have a holiday",
      "to work",
      "to visit his girlfriend"
     ]
    },
    {
     "q": "What is Paul's job?",
     "o": [
      "a driver",
      "a shop assistant",
      "a cook"
     ]
    },
    {
     "q": "What else does he buy?",
     "o": [
      "gloves",
      "a bag",
      "a hat"
     ]
    },
    {
     "q": "How does he pay?",
     "o": [
      "with cash",
      "by card",
      "with his phone"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – telefonüzenet, jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello, this is the language school in King Street. Thank you for calling. Our office is closed at the moment. We are open from Monday to Friday, from ten to five."
    ],
    [
     "Speaker",
     "Our new English courses start on the second of September. The course for beginners is on Tuesday and Thursday evenings. It begins at half past six, and each lesson is ninety minutes long. There are only twelve people in a group."
    ],
    [
     "Speaker",
     "The course costs 150 pounds. You also need a book, and it costs 20 pounds. Students pay less. Please bring your student card."
    ],
    [
     "Speaker",
     "Our teacher is called Peter Long. He is from Canada, and he has been a teacher for fifteen years. He sings a lot in his lessons, and he plays the guitar. So you can learn English with music."
    ],
    [
     "Speaker",
     "There is no lift in our school. The classrooms are on the second floor. If you cannot walk up the stairs, please tell us, and we will find a room on the ground floor."
    ],
    [
     "Speaker",
     "You can come to a free lesson on the last Friday in August. There will be tea and biscuits. If you want to come, please send us an e-mail. Our address is info at king school dot com."
    ],
    [
     "Speaker",
     "Please leave your name and your phone number after the tone. We will call you tomorrow. Thank you, and goodbye!"
    ]
   ],
   "items": [
    {
     "q": "What time does the office close?"
    },
    {
     "q": "In which month do the courses start?"
    },
    {
     "q": "On which two days is the beginners' course?"
    },
    {
     "q": "How many people are there in a group?"
    },
    {
     "q": "How much is the book?"
    },
    {
     "q": "Which country does the teacher come from?"
    },
    {
     "q": "What instrument does the teacher play?"
    },
    {
     "q": "Which floor are the classrooms on?"
    },
    {
     "q": "What can you drink at the free lesson?"
    },
    {
     "q": "How can you tell the school that you want to come?"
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
    "Where do you work or study? Do you like it?",
    "What do you do in your free time?",
    "What did you eat yesterday?",
    "Look at a picture of a clothes shop. What can you see? What are the people doing?",
    "You are in a café. You want to eat and drink something. I am the waiter. Talk to me."
   ]
  }
 ]
};
