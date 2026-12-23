// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2",
 "exam": "ECL",
 "level": "A2",
 "minutes": 105,
 "title": "ECL A2 – rövid próba",
 "intro": "Az ECL négy készséget mér külön: olvasás, hallás, írás, beszéd. A2 szinten két-két feladat van, a szövegek rövidek és a mindennapi életről szólnak.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 15,
   "title": "Olvasás 1 – szövegrészek párosítása",
   "instructions": "Öt ember keres programot a hétvégére. Melyik program (A–F) a legjobb nekik? Egy program felesleges.",
   "text": "1. Gábor loves animals and wants to spend the day outside with his two small children.\n2. Nóra wants to learn something new and practical for her home.\n3. Péter is a student with very little money. He wants to listen to live music.\n4. Kati and her husband want a quiet, romantic evening with good food.\n5. Zoli wants to do some sport, but he doesn't like running.",
   "bank": [
    [
     "A",
     "Jazz in the Square – free concert every Saturday at 8 pm."
    ],
    [
     "B",
     "Candlelight dinner at Riverside Restaurant – three courses, piano music."
    ],
    [
     "C",
     "Happy Farm – feed the goats and ride a pony. Family tickets available."
    ],
    [
     "D",
     "Saturday workshop: repair your own bike or fix a dripping tap!"
    ],
    [
     "E",
     "City Swimming Pool – new water polo club for adults. First lesson free."
    ],
    [
     "F",
     "Shopping centre – 50% off all shoes this weekend."
    ]
   ],
   "items": [
    {
     "q": "1 Gábor"
    },
    {
     "q": "2 Nóra"
    },
    {
     "q": "3 Péter"
    },
    {
     "q": "4 Kati"
    },
    {
     "q": "5 Zoli"
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 15,
   "title": "Olvasás 2 – kérdések egy szövegről",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "A Café with a Difference\n\nIn a small street in Szeged there is a café where all the waiters are students with hearing problems. When you go in, you can see a big menu on the wall with pictures and simple signs. You point to what you want, or you write it on a small piece of paper.\n\nThe café opened two years ago. The idea came from Eszter, a young teacher. \"Many deaf young people can't find a job,\" she says. \"Here they work, earn money and meet a lot of people.\"\n\nAt first, some guests were nervous. Now the café is so popular that you often have to wait for a table. Many guests learn a few signs, like \"thank you\" and \"delicious\". Every Friday there is a free sign language lesson for anybody who is interested.",
   "items": [
    {
     "q": "Who are the waiters?",
     "o": [
      "Teachers",
      "Students with hearing problems",
      "Eszter's family"
     ]
    },
    {
     "q": "How do guests order?",
     "o": [
      "By phone",
      "They point or write",
      "They shout"
     ]
    },
    {
     "q": "Why did Eszter start the café?",
     "o": [
      "To help young deaf people find work",
      "To become rich",
      "Because she loves coffee"
     ]
    },
    {
     "q": "What is true about the café now?",
     "o": [
      "It is often full.",
      "It is closed.",
      "Guests are nervous."
     ]
    },
    {
     "q": "What happens on Fridays?",
     "o": [
      "Free coffee",
      "A sign language lesson",
      "A concert"
     ]
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 1 – üzenet a rögzítőn",
   "instructions": "Hallgasd meg az üzenetet, és írj egy szót vagy számot a hiányokba.",
   "script": [
    [
     "Message",
     "Hello, this is Anna from Bright Smile Dental Clinic. I'm calling about your appointment. Unfortunately, Doctor Fisher is ill on Tuesday."
    ],
    [
     "Message",
     "We can offer you a new appointment on Thursday at a quarter past four. Please bring your health card with you."
    ],
    [
     "Message",
     "If Thursday is not good for you, please call us on three two one, five eight nine. Thank you, goodbye!"
    ]
   ],
   "items": [
    {
     "q": "Name of the clinic: Bright ___ Dental Clinic"
    },
    {
     "q": "Doctor Fisher is ill on ___"
    },
    {
     "q": "New day: ___"
    },
    {
     "q": "Time: a quarter past ___"
    },
    {
     "q": "Bring your health ___"
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 2 – beszélgetés",
   "instructions": "Két kolléga beszélget. Hallgasd meg, és válaszd ki a helyes választ.",
   "script": [
    [
     "Mark",
     "Hi Julia! You look tired. Are you OK?"
    ],
    [
     "Julia",
     "I'm fine, but I didn't sleep well. We moved to a new flat last week, and the street is very noisy."
    ],
    [
     "Mark",
     "Oh no. Is the flat nice?"
    ],
    [
     "Julia",
     "Yes, it's bigger than the old one, and it has a balcony. And it's only ten minutes from the office, so I can walk."
    ],
    [
     "Mark",
     "That's great. Have you got all your furniture?"
    ],
    [
     "Julia",
     "Not yet. We need a new sofa. We're going to look for one at the weekend."
    ],
    [
     "Mark",
     "You should try the second-hand shop near the station. I bought my table there."
    ]
   ],
   "items": [
    {
     "q": "Why is Julia tired?",
     "o": [
      "She worked late.",
      "Her new street is noisy.",
      "She was ill."
     ]
    },
    {
     "q": "What is good about the new flat?",
     "o": [
      "It is cheaper.",
      "It is quieter.",
      "It is bigger and has a balcony."
     ]
    },
    {
     "q": "How does Julia get to work now?",
     "o": [
      "She walks.",
      "She drives.",
      "She takes the bus."
     ]
    },
    {
     "q": "What do they need?",
     "o": [
      "A table",
      "A sofa",
      "A bed"
     ]
    },
    {
     "q": "Where did Mark buy his table?",
     "o": [
      "Online",
      "In a second-hand shop",
      "In a big furniture store"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 20,
   "min": 50,
   "max": 70,
   "title": "Írás 1 – baráti e-mail",
   "task": "Your English friend, Chris, is coming to visit you next month. Write an email to him. Write about: where you will meet, what you will do together, what the weather is usually like, and what he should bring."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 20,
   "min": 50,
   "max": 70,
   "title": "Írás 2 – hivatalos e-mail",
   "task": "You saw an advertisement for a summer job at a hotel by Lake Balaton. Write an email to the hotel manager. Say: who you are, why you want the job, what languages you speak, and ask about the working hours."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "Please introduce yourself: your name, age, family and job or school.",
    "What do you usually do in your free time?",
    "Tell me about a nice day you had recently.",
    "Szituáció: You are at a hotel reception. Your room is too noisy. Ask for another room.",
    "Képleírás helyett: Describe your street or your neighbourhood. What can you see there?"
   ]
  }
 ],
 "short": true
};
