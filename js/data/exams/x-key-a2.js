// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-key-a2",
 "exam": "Cambridge",
 "level": "A2",
 "minutes": 110,
 "title": "Cambridge A2 Key – rövid próba",
 "intro": "A2 Key: olvasás és írás egy részben, hallás, és szóbeli gyakorlás. A Key-ben sok a rövid szöveg, üzenet és hirdetés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 10,
   "title": "Reading – rövid üzenetek",
   "instructions": "Mit jelent az üzenet? Válaszd ki a helyes választ.",
   "items": [
    {
     "q": "\"Tom – Football practice is at 5 tomorrow, not 4. Bring your boots! – Coach\" What should Tom do?",
     "o": [
      "Go to practice later than usual",
      "Go to practice earlier than usual",
      "Buy new boots"
     ]
    },
    {
     "q": "\"SALE – All books half price. Today only!\" ",
     "o": [
      "Books are free today.",
      "Books are cheaper today.",
      "The shop is closed tomorrow."
     ]
    },
    {
     "q": "\"Lisa, I've taken your blue jacket to the dry cleaner's. You can get it on Friday. – Mum\" ",
     "o": [
      "Lisa's jacket is lost.",
      "Lisa can get her jacket on Friday.",
      "Mum wants a new jacket."
     ]
    },
    {
     "q": "\"Students must not use phones in the exam room.\" ",
     "o": [
      "You can call during the exam.",
      "Phones are not allowed in the exam room.",
      "Bring your phone to the exam."
     ]
    },
    {
     "q": "\"Hi Ben, the cinema was full, so I've booked tickets for Saturday instead. Is that OK? – Sam\" ",
     "o": [
      "Sam wants to change the day.",
      "Sam doesn't want to go.",
      "The film is on Saturday only."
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
   "instructions": "Válaszd ki a hiányzó szót.",
   "text": "Mountain Bike Holidays\n\nEvery summer, hundreds of young people (1) ___ to the Alps for a cycling holiday. They ride (2) ___ forests and up high mountains. It's hard work, (3) ___ the views are amazing. In the evening they stay in small hotels, (4) ___ they eat big dinners. Most people say it is the (5) ___ holiday of their life.",
   "items": [
    {
     "q": "(1)",
     "o": [
      "go",
      "goes",
      "going"
     ]
    },
    {
     "q": "(2)",
     "o": [
      "at",
      "through",
      "on"
     ]
    },
    {
     "q": "(3)",
     "o": [
      "so",
      "because",
      "but"
     ]
    },
    {
     "q": "(4)",
     "o": [
      "where",
      "when",
      "who"
     ]
    },
    {
     "q": "(5)",
     "o": [
      "good",
      "better",
      "best"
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
   "instructions": "Írj egy szót minden hiányba.",
   "items": [
    {
     "q": "Hi Jo! I'm writing ___ tell you about my new job."
    },
    {
     "q": "I work ___ a big hotel in the city centre."
    },
    {
     "q": "I started ___ Monday."
    },
    {
     "q": "My boss is very nice and ___ colleagues are friendly too."
    },
    {
     "q": "Would you like ___ meet for coffee next week?"
    },
    {
     "q": "Let me know ___ you are free!"
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Listening – jegyzet kiegészítése",
   "instructions": "Hallgasd meg a tájékoztatót egy iskolai kirándulásról, és írj egy szót vagy számot a hiányokba.",
   "script": [
    [
     "Teacher",
     "OK everyone, listen please. Our trip to the science museum is next Wednesday. We are going by coach, and it leaves from the school car park at half past eight."
    ],
    [
     "Teacher",
     "The ticket costs fourteen pounds, and please give the money to Mr Davies by Friday."
    ],
    [
     "Teacher",
     "Bring a packed lunch and a notebook, because you have to answer some questions in the museum. We will be back at school at about four o'clock."
    ]
   ],
   "items": [
    {
     "q": "Place: the ___ museum"
    },
    {
     "q": "Day: next ___"
    },
    {
     "q": "The coach leaves at ___ past eight"
    },
    {
     "q": "Ticket price: £___"
    },
    {
     "q": "Give money to Mr ___"
    },
    {
     "q": "Bring a packed lunch and a ___"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 25,
   "max": 40,
   "title": "Writing 1 – rövid e-mail",
   "task": "You want to go to the cinema with your English friend Alex this weekend. Write an email to Alex. Say: which film you want to see, when you can go, and where you can meet."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 20,
   "min": 35,
   "max": 50,
   "title": "Writing 2 – történet képek helyett",
   "task": "Write a short story (35 words or more) that begins: \"Yesterday Anna found a small dog in the park.\" Write what happened next."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "What's your name? How do you spell it? Where do you live?",
    "Tell me about your best friend.",
    "What do you like doing at the weekend? Why?",
    "Do you prefer holidays by the sea or in the mountains? Why?",
    "Talk about a present you got that you really liked."
   ]
  }
 ],
 "short": true
};
