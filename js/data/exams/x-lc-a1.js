// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a1",
 "exam": "LanguageCert",
 "level": "A1",
 "minutes": 75,
 "title": "LanguageCert A1 – rövid próba",
 "intro": "A1 (Preliminary) szint: rövid hallás, két olvasás, két rövid írás és szóbeli gyakorlás. Lassan, nyugodtan: minden feladat a mindennapi életről szól.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening – rövid párbeszédek",
   "instructions": "Hallgasd meg a rövid párbeszédeket, és válaszd ki a helyes választ.",
   "script": [
    [
     "Woman",
     "Excuse me, what time is it?"
    ],
    [
     "Man",
     "It's half past three."
    ],
    [
     "Boy",
     "Mum, where is my bag?"
    ],
    [
     "Mum",
     "It's on the chair in the kitchen."
    ],
    [
     "Man",
     "How much is this T-shirt?"
    ],
    [
     "Assistant",
     "It's twelve pounds."
    ],
    [
     "Girl",
     "What's your brother's name?"
    ],
    [
     "Boy",
     "His name is Leo. He's eight."
    ],
    [
     "Woman",
     "Can I have a tea, please?"
    ],
    [
     "Waiter",
     "With milk?"
    ],
    [
     "Woman",
     "No, with lemon, please."
    ]
   ],
   "items": [
    {
     "q": "What time is it?",
     "o": [
      "3:00",
      "3:30",
      "4:30"
     ]
    },
    {
     "q": "Where is the bag?",
     "o": [
      "On the table",
      "On the chair",
      "Under the bed"
     ]
    },
    {
     "q": "How much is the T-shirt?",
     "o": [
      "£2",
      "£12",
      "£20"
     ]
    },
    {
     "q": "How old is Leo?",
     "o": [
      "Six",
      "Eight",
      "Ten"
     ]
    },
    {
     "q": "What does the woman want in her tea?",
     "o": [
      "Milk",
      "Sugar",
      "Lemon"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 10,
   "title": "Reading – táblák és feliratok",
   "instructions": "Hol látod ezeket a feliratokat? Válaszd ki a helyet (A–E) minden felirathoz.",
   "text": "1. PLEASE TAKE OFF YOUR SHOES\n2. PLATFORM 4 – TRAIN TO OXFORD\n3. TODAY'S SOUP: TOMATO £3.50\n4. QUIET PLEASE – PEOPLE ARE READING\n5. OPEN 9–5, MONDAY TO FRIDAY. CLOSED AT WEEKENDS.",
   "bank": [
    [
     "A",
     "at a station"
    ],
    [
     "B",
     "in a library"
    ],
    [
     "C",
     "at the door of a house or a gym"
    ],
    [
     "D",
     "in a café"
    ],
    [
     "E",
     "on the door of an office or shop"
    ]
   ],
   "items": [
    {
     "q": "1"
    },
    {
     "q": "2"
    },
    {
     "q": "3"
    },
    {
     "q": "4"
    },
    {
     "q": "5"
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 10,
   "title": "Reading – rövid e-mail",
   "instructions": "Olvasd el az e-mailt, és válaszd ki a helyes választ.",
   "text": "Hi Maria,\n\nI'm in Budapest with my family. Our hotel is near the river. It's big and very nice. Today it is sunny and warm. In the morning we visited the castle, and in the afternoon we went on a boat. Tomorrow we are going to the zoo. My little sister loves animals!\n\nWe go home on Sunday.\n\nLove,\nSara",
   "items": [
    {
     "q": "Where is Sara?",
     "o": [
      "In Vienna",
      "In Budapest",
      "At home"
     ]
    },
    {
     "q": "Where is the hotel?",
     "o": [
      "Near the river",
      "Near the zoo",
      "Near the station"
     ]
    },
    {
     "q": "What is the weather like?",
     "o": [
      "Rainy",
      "Cold",
      "Sunny and warm"
     ]
    },
    {
     "q": "What did they do in the afternoon?",
     "o": [
      "They went on a boat.",
      "They visited the castle.",
      "They went to the zoo."
     ]
    },
    {
     "q": "When do they go home?",
     "o": [
      "On Friday",
      "On Saturday",
      "On Sunday"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 10,
   "min": 20,
   "max": 35,
   "title": "Writing 1 – űrlap helyett rövid bemutatkozás",
   "task": "You are joining an English club. Write about yourself: your name, your age, where you live, your job or school, and one thing you like doing."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 30,
   "max": 45,
   "title": "Writing 2 – képeslap",
   "task": "You are on holiday. Write a postcard to your friend Tom. Write: where you are, what the weather is like, and what you do every day."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 8,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "What is your name? Where are you from?",
    "Tell me about your family.",
    "What do you do in the morning? Tell me about your day.",
    "What is your favourite food? Why?",
    "You are in a café. Order a drink and something to eat."
   ]
  }
 ],
 "short": true
};
