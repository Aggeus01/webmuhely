// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a2",
 "exam": "LanguageCert",
 "level": "A2",
 "minutes": 95,
 "title": "LanguageCert A2 – rövid próba",
 "intro": "A2 (Access) szint: hallás, két olvasás, két írásfeladat és szóbeli gyakorlás. A hallott szöveget legfeljebb kétszer hallgathatod meg.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Listening – telefonbeszélgetés",
   "instructions": "Két barát telefonon beszél a hétvégéről. Hallgasd meg, és válaszd ki a helyes választ.",
   "script": [
    [
     "Amy",
     "Hi Josh, it's Amy. Are you free on Saturday?"
    ],
    [
     "Josh",
     "Saturday morning I have to help my dad in the garden. But I'm free after lunch. Why?"
    ],
    [
     "Amy",
     "There's a food festival in the park. I want to go with Lucy. Do you want to come?"
    ],
    [
     "Josh",
     "Sounds great! What time?"
    ],
    [
     "Amy",
     "Let's meet at two o'clock at the park gate, next to the museum."
    ],
    [
     "Josh",
     "OK. Is it expensive?"
    ],
    [
     "Amy",
     "The ticket is five pounds, and the food is about three or four pounds for each plate."
    ],
    [
     "Josh",
     "Fine. Should I bring anything?"
    ],
    [
     "Amy",
     "Bring an umbrella. They say it might rain in the afternoon."
    ]
   ],
   "items": [
    {
     "q": "What does Josh do on Saturday morning?",
     "o": [
      "He works in a shop.",
      "He helps his dad in the garden.",
      "He plays football."
     ]
    },
    {
     "q": "Where is the festival?",
     "o": [
      "In the park",
      "At the museum",
      "At school"
     ]
    },
    {
     "q": "Who is going with Amy?",
     "o": [
      "Her dad",
      "Lucy",
      "Nobody"
     ]
    },
    {
     "q": "Where will they meet?",
     "o": [
      "At Amy's house",
      "At the park gate",
      "In the museum"
     ]
    },
    {
     "q": "How much is the ticket?",
     "o": [
      "£3",
      "£4",
      "£5"
     ]
    },
    {
     "q": "Why should Josh bring an umbrella?",
     "o": [
      "It might rain.",
      "It will be very sunny.",
      "Amy hasn't got one."
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 12,
   "title": "Reading – hiányzó mondatok",
   "instructions": "Négy mondat hiányzik a szövegből. Melyik mondat (A–E) illik a helyekre? Egy mondat felesleges.",
   "text": "My new hobby\n\nLast year I started rock climbing. My friend Dávid took me to a climbing centre in our town. [1]\n\nAt first I was very nervous, because I don't like high places. But the teacher was very patient. [2]\n\nNow I go climbing twice a week, on Tuesday and Friday evenings. [3] It's a great way to meet people, and everybody helps each other.\n\nClimbing is good for your body and your mind. [4] I think everybody should try it at least once!",
   "bank": [
    [
     "A",
     "He showed me how to use the ropes and how to fall safely."
    ],
    [
     "B",
     "You have to think carefully about every step."
    ],
    [
     "C",
     "There are walls for beginners and for experts."
    ],
    [
     "D",
     "I usually go with a group of friends from work."
    ],
    [
     "E",
     "It was very expensive, so I stopped after a month."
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
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 12,
   "title": "Reading – hirdetés",
   "instructions": "Olvasd el a hirdetést, és válaszd ki a helyes választ.",
   "text": "GREENWOOD SPORTS CENTRE – SUMMER OFFER\n\nSwimming pool: open every day, 7 am – 9 pm\nTennis courts: book online, £8 per hour\nYoga classes: Monday and Wednesday, 6 pm (beginners welcome)\nChildren's football camp: 15–19 July, ages 7–12, £50 for the week\n\nSpecial offer: buy a summer card for £40 and swim for free all summer!\nFree parking for members. Café on the first floor.",
   "items": [
    {
     "q": "When can you swim?",
     "o": [
      "Only at weekends",
      "Every day",
      "Only in the evening"
     ]
    },
    {
     "q": "How can you book a tennis court?",
     "o": [
      "By phone",
      "Online",
      "At the café"
     ]
    },
    {
     "q": "Who can go to the yoga classes?",
     "o": [
      "Only experts",
      "Beginners too",
      "Only children"
     ]
    },
    {
     "q": "How long is the football camp?",
     "o": [
      "One day",
      "Five days",
      "Two weeks"
     ]
    },
    {
     "q": "What do you get with a summer card?",
     "o": [
      "Free tennis",
      "Free swimming",
      "Free coffee"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 40,
   "max": 60,
   "title": "Writing 1 – rövid üzenet",
   "task": "You can't go to your English class tomorrow. Write an email to your teacher, Ms Clark. Say: that you can't come, why, and ask what the homework is."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 20,
   "min": 60,
   "max": 80,
   "title": "Writing 2 – e-mail barátnak",
   "task": "Your friend Ella wants to know about your last weekend. Write an email to her. Tell her: where you went, who you were with, what you did, and what was the best part."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "Where do you live? What do you like about your town?",
    "What did you do last weekend?",
    "Tell me about your job or your school.",
    "You want to buy a train ticket. Ask about the time, the platform and the price.",
    "Describe your favourite place in your home for one minute."
   ]
  }
 ],
 "short": true
};
