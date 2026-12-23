// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-pet-b1",
 "exam": "Cambridge",
 "level": "B1",
 "minutes": 130,
 "title": "Cambridge B1 Preliminary – rövid próba",
 "intro": "Olvasás (feleletválasztós és kitöltős szövegrészek), hallás, e-mail és történet írása, szóbeli gyakorlás.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 15,
   "title": "Reading – rövid szövegek",
   "instructions": "Mit jelent a felirat vagy az üzenet? Válaszd ki a helyes választ.",
   "items": [
    {
     "q": "NOTICE ON A DOOR: \"Library closed for painting until Monday. Books can be returned at the main reception.\"",
     "o": [
      "You cannot return books until Monday.",
      "You can return books at another place.",
      "The library is open on Monday morning only."
     ]
    },
    {
     "q": "TEXT MESSAGE: \"Mum, the film finishes at 9.30. Can you pick me up 15 minutes later? – Lily\"",
     "o": [
      "Lily wants her mum to collect her at 9.45.",
      "Lily will be late for the film.",
      "The film starts at 9.15."
     ]
    },
    {
     "q": "SIGN IN A SHOP: \"Buy two T-shirts, get the third one free.\"",
     "o": [
      "All T-shirts are free today.",
      "If you buy three T-shirts, you pay for two.",
      "You can only buy two T-shirts."
     ]
    },
    {
     "q": "EMAIL: \"Hi Tom, football practice is moved from Tuesday to Thursday this week, same time. – Coach\"",
     "o": [
      "Practice is cancelled this week.",
      "Practice is on a different day this week.",
      "Practice starts later on Tuesday."
     ]
    },
    {
     "q": "NOTE: \"Please do not feed the ducks bread. It makes them ill. Bird food is sold at the cafe.\"",
     "o": [
      "You can buy food for the ducks.",
      "The cafe sells bread for ducks.",
      "Ducks like bread very much."
     ]
    }
   ]
  },
  {
   "id": "u1",
   "skill": "use",
   "kind": "choice",
   "minutes": 10,
   "title": "Reading – feleletválasztós szövegkiegészítés",
   "instructions": "Válaszd ki a mondatba illő szót.",
   "items": [
    {
     "q": "My brother ___ a lot of money on computer games.",
     "o": [
      "spends",
      "pays",
      "costs",
      "buys"
     ]
    },
    {
     "q": "Could you ___ me your pen for a minute?",
     "o": [
      "borrow",
      "lend",
      "take",
      "bring"
     ]
    },
    {
     "q": "I am really looking ___ to the holidays.",
     "o": [
      "up",
      "after",
      "forward",
      "out"
     ]
    },
    {
     "q": "She ___ her keys, so she could not get into the house.",
     "o": [
      "missed",
      "lost",
      "forgot",
      "left"
     ]
    },
    {
     "q": "We had a great ___ at the party.",
     "o": [
      "time",
      "fun",
      "day",
      "hour"
     ]
    },
    {
     "q": "He is very good ___ playing the guitar.",
     "o": [
      "in",
      "on",
      "at",
      "with"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "skill": "use",
   "kind": "gap",
   "minutes": 10,
   "title": "Reading – nyitott szövegkiegészítés",
   "instructions": "Írj EGY szót minden hiányba.",
   "items": [
    {
     "q": "There ___ a lot of people at the concert last night."
    },
    {
     "q": "I have never seen ___ a beautiful sunset."
    },
    {
     "q": "He did not go to work ___ he was ill."
    },
    {
     "q": "We arrived ___ the airport at six o'clock."
    },
    {
     "q": "Is this bag yours or ___?"
    },
    {
     "q": "She asked me ___ I wanted tea or coffee."
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Listening – rövid részletek",
   "instructions": "Hallgasd meg a részleteket, és válaszolj a kérdésekre.",
   "script": [
    [
     "Girl",
     "Number one. Dad, have you seen my blue scarf? It is not in my bag."
    ],
    [
     "Dad",
     "I think you left it in the car yesterday, on the back seat."
    ],
    [
     "Man",
     "Number two. Hello, I would like two tickets for the concert on Friday, please."
    ],
    [
     "Woman",
     "I am sorry, Friday is sold out. We still have tickets for Saturday."
    ],
    [
     "Boy",
     "Number three. How was your holiday in Spain?"
    ],
    [
     "Girl",
     "The hotel was lovely and the food was great, but it was too hot to go sightseeing in the afternoon."
    ]
   ],
   "items": [
    {
     "q": "1. Where is the scarf?",
     "o": [
      "In her bag",
      "In the car",
      "In her bedroom"
     ]
    },
    {
     "q": "2. What is the problem with the tickets?",
     "o": [
      "They are too expensive.",
      "There are none left for Friday.",
      "The concert is cancelled."
     ]
    },
    {
     "q": "3. What did the girl NOT enjoy in Spain?",
     "o": [
      "The hotel",
      "The food",
      "The heat in the afternoon"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 90,
   "max": 110,
   "title": "Writing 1 – e-mail",
   "task": "Read this email from your English friend Max and write your answer (about 100 words). \"Hi! I am going to start a new hobby, but I can't decide between photography and playing the guitar. Which one do you think is better for me? How did you start your hobby? Write soon! Max\""
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 90,
   "max": 110,
   "title": "Writing 2 – történet",
   "task": "Write a story (about 100 words) that begins with this sentence: \"When I opened the door, I could not believe my eyes.\""
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "Where do you live? Who do you live with?",
    "What did you do on your last birthday?",
    "Imagine a photo of people shopping at a market. Describe what you can see.",
    "Your class wants to go on a trip. Compare a trip to a museum and a trip to the mountains. Which is better and why?"
   ]
  }
 ],
 "short": true
};
