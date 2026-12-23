// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-fce-b2",
 "exam": "Cambridge",
 "level": "B2",
 "minutes": 160,
 "title": "Cambridge B2 First – rövid próba",
 "intro": "A Use of English négy klasszikus feladata, egy olvasás, egy hallás, esszé és szóbeli gyakorlás.",
 "parts": [
  {
   "id": "u1",
   "skill": "use",
   "kind": "choice",
   "minutes": 10,
   "title": "Use of English 1 – feleletválasztós szövegkiegészítés",
   "instructions": "Válaszd ki a mondatba illő szót (A–D).",
   "items": [
    {
     "q": "When I first moved to the city, it ___ me several months to make new friends.",
     "o": [
      "took",
      "spent",
      "made",
      "had"
     ]
    },
    {
     "q": "She finally ___ up her mind and accepted the job offer.",
     "o": [
      "took",
      "made",
      "got",
      "set"
     ]
    },
    {
     "q": "The concert was cancelled ___ to the bad weather.",
     "o": [
      "because",
      "due",
      "thanks",
      "owing for"
     ]
    },
    {
     "q": "I am not used to ___ up so early.",
     "o": [
      "get",
      "got",
      "getting",
      "have got"
     ]
    },
    {
     "q": "Could you ___ an eye on my bag while I buy a ticket?",
     "o": [
      "keep",
      "hold",
      "put",
      "look"
     ]
    },
    {
     "q": "He has a good ___ of humour.",
     "o": [
      "feeling",
      "sense",
      "taste",
      "mind"
     ]
    },
    {
     "q": "The museum is well worth ___ if you have time.",
     "o": [
      "to visit",
      "visit",
      "visiting",
      "visited"
     ]
    },
    {
     "q": "Prices have risen ___ in the last two years.",
     "o": [
      "sharply",
      "hardly",
      "highly",
      "deeply"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "skill": "use",
   "kind": "gap",
   "minutes": 10,
   "title": "Use of English 2 – nyitott szövegkiegészítés",
   "instructions": "Írj EGY szót minden hiányba.",
   "items": [
    {
     "q": "I have lived in this town ___ I was five years old."
    },
    {
     "q": "She is the woman ___ car was stolen last week."
    },
    {
     "q": "___ it was raining, we decided to go for a walk."
    },
    {
     "q": "This is the best film I have ___ seen."
    },
    {
     "q": "He did not come to the party, and ___ did his sister."
    },
    {
     "q": "You should take an umbrella in ___ it rains."
    },
    {
     "q": "The more you practise, the ___ you will become."
    },
    {
     "q": "It was ___ a beautiful day that we had lunch in the garden."
    }
   ]
  },
  {
   "id": "u3",
   "skill": "use",
   "kind": "gap",
   "minutes": 10,
   "title": "Use of English 3 – szóképzés",
   "instructions": "A zárójelben lévő szóból képezd a mondatba illő alakot.",
   "items": [
    {
     "q": "The ___ of the new bridge took three years. (CONSTRUCT)"
    },
    {
     "q": "It is ___ to drive so fast in the rain. (RESPONSIBLE)"
    },
    {
     "q": "She gave a very ___ presentation. (IMPRESS)"
    },
    {
     "q": "Many people suffer from ___ before exams. (ANXIOUS)"
    },
    {
     "q": "The hotel staff were extremely ___. (HELP)"
    },
    {
     "q": "We were surprised by the ___ of the mountains. (HIGH)"
    },
    {
     "q": "The film was ___ boring, so we left early. (INCREDIBLE)"
    },
    {
     "q": "There has been a sharp ___ in the number of tourists. (GROW)"
    }
   ]
  },
  {
   "id": "u4",
   "skill": "use",
   "kind": "gap",
   "minutes": 15,
   "title": "Use of English 4 – átalakítás kulcsszóval",
   "instructions": "Fejezd be a második mondatot úgy, hogy ugyanazt jelentse, mint az első. Használd a NAGYBETŰS szót, ne változtasd meg, és 2–5 szót írj.",
   "items": [
    {
     "q": "\"I'm sorry I was late,\" said Tom. (APOLOGISED)\nTom ___ late."
    },
    {
     "q": "It's possible that she missed the train. (MIGHT)\nShe ___ the train."
    },
    {
     "q": "I haven't been to the cinema for months. (LAST)\nThe ___ to the cinema was months ago."
    },
    {
     "q": "They are building a new school in our street. (BUILT)\nA new school ___ in our street."
    },
    {
     "q": "I regret not studying harder at school. (WISH)\nI ___ harder at school."
    },
    {
     "q": "He is too young to drive a car. (ENOUGH)\nHe is ___ to drive a car."
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 20,
   "title": "Reading – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "The year I learned to cook\n\nWhen I left home to go to university, I could make exactly two things: toast and instant noodles. For the first few weeks I lived on sandwiches and takeaway pizza, and I told myself that cooking was simply not one of my talents.\n\nEverything changed when I moved into a shared flat with three other students. One of them, Priya, cooked every evening, and the kitchen always smelled wonderful. One night, seeing me eat cold pizza again, she handed me a knife and an onion and said, \"Right. Lesson one.\"\n\nWhat surprised me most was not how difficult cooking was, but how easy it was once someone showed you the basics. Priya never used recipes. Instead, she taught me to taste the food as I went along and to trust my own judgement. \"Recipes are like maps,\" she said. \"Useful, but you still have to look at the road.\"\n\nBy the end of the year I was cooking for the whole flat twice a week. My dishes were not always successful – there was a famous incident involving too much chilli – but my flatmates ate everything politely. More importantly, I had discovered that cooking was not a chore but a way of looking after people, including myself.",
   "items": [
    {
     "q": "At the start of university, the writer believed that…",
     "o": [
      "he would learn to cook quickly.",
      "he did not have a natural ability to cook.",
      "cooking was too expensive.",
      "takeaway food was unhealthy."
     ]
    },
    {
     "q": "Why did Priya start teaching the writer?",
     "o": [
      "He asked her for help.",
      "She saw him eating cold pizza again.",
      "She needed help in the kitchen.",
      "The other flatmates complained."
     ]
    },
    {
     "q": "What surprised the writer most?",
     "o": [
      "How hard cooking was.",
      "How simple it became after learning the basics.",
      "How many recipes Priya knew.",
      "How much time cooking took."
     ]
    },
    {
     "q": "What does Priya mean when she compares recipes to maps?",
     "o": [
      "Recipes are always wrong.",
      "You should follow recipes exactly.",
      "Recipes help, but you must also use your own judgement.",
      "Cooking is like travelling."
     ]
    },
    {
     "q": "How did the writer's attitude to cooking change?",
     "o": [
      "He saw it as a way of caring for people.",
      "He decided to become a chef.",
      "He started to find it boring.",
      "He only cooked for special occasions."
     ]
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 15,
   "title": "Listening – rövid párbeszédek",
   "instructions": "Hallgasd meg a rövid részleteket, és válaszd ki a helyes választ.",
   "script": [
    [
     "Woman",
     "Number one. Did you enjoy the play last night?"
    ],
    [
     "Man",
     "The actors were brilliant, but honestly, it was far too long. I nearly fell asleep in the second half."
    ],
    [
     "Woman",
     "Number two. Excuse me, is this the train to Oxford?"
    ],
    [
     "Man",
     "It does go to Oxford, but it stops everywhere. If you wait ten minutes, the fast train will get you there earlier."
    ],
    [
     "Man",
     "Number three. So, why did you decide to leave your job at the bank?"
    ],
    [
     "Woman",
     "The money was good, and my colleagues were great, but I wanted to do something more creative. Now I design websites from home."
    ],
    [
     "Woman",
     "Number four. Shall we eat out tonight?"
    ],
    [
     "Man",
     "I would love to, but I have spent too much this month. Why don't we cook something together instead?"
    ]
   ],
   "items": [
    {
     "q": "1. What did the man think of the play?",
     "o": [
      "The acting was poor.",
      "It was too long.",
      "The second half was the best part.",
      "It was too short."
     ]
    },
    {
     "q": "2. What does the man suggest?",
     "o": [
      "Taking the next train.",
      "Taking a bus.",
      "Getting on this train now.",
      "Buying a ticket to Oxford."
     ]
    },
    {
     "q": "3. Why did the woman leave the bank?",
     "o": [
      "The salary was low.",
      "She did not like her colleagues.",
      "She wanted more creative work.",
      "She had to move house."
     ]
    },
    {
     "q": "4. Why doesn't the man want to eat out?",
     "o": [
      "He is not hungry.",
      "He wants to save money.",
      "He does not like restaurants.",
      "He has already eaten."
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 40,
   "min": 140,
   "max": 190,
   "title": "Writing – esszé",
   "task": "In your English class you have been talking about tourism. Your teacher has asked you to write an essay: \"Does tourism do more harm than good to the places people visit?\" Notes – write about: 1) the local economy; 2) the environment; 3) your own idea."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "Where did you go on your last holiday? Did you enjoy it?",
    "Is it important to learn a foreign language at school? Why?",
    "Compare learning something online with learning it in a classroom. Which is more effective?",
    "Some people say that young people today have more pressure on them than in the past. Do you agree?"
   ]
  }
 ],
 "short": true
};
