// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-or-a2",
 "exam": "Gyakorló",
 "level": "A2",
 "minutes": 90,
 "title": "A2 gyakorló feladatsor 1",
 "intro": "Gyakorló feladatsor kezdőknek, saját szövegekkel: olvasás, hallás, írás és beszéd.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Listening – a new gym",
   "instructions": "Hallgasd meg a beszélgetést, és válaszd ki a helyes választ.",
   "script": [
    [
     "Receptionist",
     "Good afternoon, City Gym. How can I help?"
    ],
    [
     "Man",
     "Hi. I'd like some information about membership."
    ],
    [
     "Receptionist",
     "Of course. A monthly ticket is thirty pounds, or twenty for students."
    ],
    [
     "Man",
     "I'm not a student, unfortunately. Is the swimming pool included?"
    ],
    [
     "Receptionist",
     "Yes, the pool and all the classes. But the sauna costs five pounds extra."
    ],
    [
     "Man",
     "What time do you open?"
    ],
    [
     "Receptionist",
     "At six in the morning on weekdays, and eight at the weekend. We close at ten every night."
    ],
    [
     "Man",
     "Can I try it first?"
    ],
    [
     "Receptionist",
     "Yes, your first visit is free. Just bring a towel and a photo ID."
    ]
   ],
   "items": [
    {
     "q": "How much will the man pay per month?",
     "o": [
      "£20",
      "£30",
      "£35"
     ]
    },
    {
     "q": "What costs extra?",
     "o": [
      "The pool",
      "The classes",
      "The sauna"
     ]
    },
    {
     "q": "When does the gym open on Saturdays?",
     "o": [
      "At six",
      "At eight",
      "At ten"
     ]
    },
    {
     "q": "What is free?",
     "o": [
      "A towel",
      "The first visit",
      "The sauna"
     ]
    },
    {
     "q": "What must he bring?",
     "o": [
      "A towel and a photo ID",
      "A photo and money",
      "Shoes and a towel"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 18,
   "title": "Reading – a village without cars",
   "instructions": "Olvasd el a cikket, és válaszd ki a helyes választ.",
   "text": "In the Swiss village of Zermatt there are almost no cars. Visitors leave their cars in a town five kilometres away and take a train to the village. In the streets there are only small electric taxis, bicycles and people walking.\n\nThe village decided this many years ago. \"We want clean air and quiet streets,\" says the mayor. \"Our visitors come for the mountains, not for traffic.\"\n\nSome people thought tourists would stop coming. But the opposite happened. Today more than two million people visit Zermatt every year. They love the quiet streets and the beautiful view of the Matterhorn mountain.\n\nLife is not always easy for the people who live there. Shopping can be difficult, and big things like furniture have to come by train. But most people say they would never change it. \"My children can play in the street,\" says one mother. \"In a city, that is impossible.\"",
   "items": [
    {
     "q": "How do visitors get to the village?",
     "o": [
      "By car",
      "By train",
      "By plane"
     ]
    },
    {
     "q": "Why did the village choose to have no cars?",
     "o": [
      "Cars were too expensive.",
      "For clean air and quiet streets.",
      "The roads were bad."
     ]
    },
    {
     "q": "What happened to tourism?",
     "o": [
      "Tourists stopped coming.",
      "More tourists came.",
      "Nothing changed."
     ]
    },
    {
     "q": "What is difficult for local people?",
     "o": [
      "Finding a job",
      "Shopping and transporting big things",
      "Walking"
     ]
    },
    {
     "q": "Why is the mother happy?",
     "o": [
      "Her children can play in the street.",
      "Taxis are cheap.",
      "The school is near."
     ]
    }
   ]
  },
  {
   "id": "w0",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 60,
   "max": 80,
   "task": "You joined a new sports club. Write an email to your friend. Tell them: what sport it is, where and when you train, what the other members are like, and invite your friend to try it.",
   "instructions": "Write 60–80 words. (Írj 60–80 szót.) Beadás után az AI értékeli.",
   "title": "Writing – A new sports club"
  },
  {
   "id": "w3",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 60,
   "max": 80,
   "task": "Write a blog post about your last holiday. Say: where you went, how you travelled, what you did, and one thing that went wrong.",
   "instructions": "Write 60–80 words. (Írj 60–80 szót.) Beadás után az AI értékeli.",
   "title": "Writing – My last holiday"
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "prompts": [
    "What do you do to stay healthy?",
    "How often do you do sport?",
    "What did you eat yesterday?",
    "Is it easy to eat healthy food in your country?",
    "What would you like to change in your lifestyle?"
   ],
   "instructions": "Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.",
   "title": "Speaking – Health and sport"
  }
 ],
 "short": true
};
