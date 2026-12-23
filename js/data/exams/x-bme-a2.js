// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-a2",
 "exam": "Gyakorló",
 "level": "A2",
 "minutes": 90,
 "title": "A2 gyakorló feladatsor 2",
 "intro": "Gyakorló feladatsor kezdőknek, saját szövegekkel: olvasás, hallás, írás és beszéd.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Listening – radio: weekend plans",
   "instructions": "Hallgasd meg a rádióműsort, és válaszd ki a helyes választ.",
   "script": [
    [
     "Presenter",
     "Good morning! Here are some ideas for the weekend."
    ],
    [
     "Presenter",
     "On Saturday there is a food festival in the old town. More than forty restaurants are cooking in the street, and entry is free."
    ],
    [
     "Presenter",
     "For families, the science museum has a special show about space. Children under twelve go in free on Saturday."
    ],
    [
     "Presenter",
     "On Sunday morning there is a charity run in the park. You can run five or ten kilometres. The money goes to the children's hospital."
    ],
    [
     "Presenter",
     "And the weather? Sunny on Saturday, but bring an umbrella on Sunday afternoon."
    ]
   ],
   "items": [
    {
     "q": "How many restaurants are at the food festival?",
     "o": [
      "More than fourteen",
      "More than forty",
      "Four"
     ]
    },
    {
     "q": "How much is entry to the food festival?",
     "o": [
      "Free",
      "Five pounds",
      "Ten pounds"
     ]
    },
    {
     "q": "Who goes free to the museum on Saturday?",
     "o": [
      "Students",
      "Children under twelve",
      "Everybody"
     ]
    },
    {
     "q": "Where does the charity money go?",
     "o": [
      "To the museum",
      "To the children's hospital",
      "To the park"
     ]
    },
    {
     "q": "What will the weather be like on Sunday afternoon?",
     "o": [
      "Sunny",
      "Rainy",
      "Snowy"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "skill": "use",
   "kind": "choice",
   "minutes": 12,
   "title": "Nyelvhelyesség – levél",
   "instructions": "Válaszd ki a hiányzó szót.",
   "text": "Dear Ms Wood,\n\nI (1) ___ writing to ask about the English course in July. I am nineteen and I (2) ___ English for three years. I would like to improve my speaking, (3) ___ I am going to work in a hotel next year. Could you tell me how (4) ___ the course costs? Also, (5) ___ there a cheap place to stay near the school?\n\nThank you,\nRéka Molnár",
   "items": [
    {
     "q": "(1)",
     "o": [
      "am",
      "is",
      "have"
     ]
    },
    {
     "q": "(2)",
     "o": [
      "have studied",
      "study",
      "studying"
     ]
    },
    {
     "q": "(3)",
     "o": [
      "because",
      "but",
      "so"
     ]
    },
    {
     "q": "(4)",
     "o": [
      "much",
      "many",
      "long"
     ]
    },
    {
     "q": "(5)",
     "o": [
      "is",
      "are",
      "has"
     ]
    }
   ]
  },
  {
   "id": "w5",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 50,
   "max": 70,
   "task": "You saw an advert for an English summer course. Write an email to the school. Ask about: the dates, the price, where students stay and what activities there are.",
   "instructions": "Write 50–70 words. (Írj 50–70 szót.) Beadás után az AI értékeli.",
   "title": "Writing – Asking about a course"
  },
  {
   "id": "w6",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 60,
   "max": 80,
   "task": "Your school organised a \"day without phones\". Write a short article for the school magazine. Say what you did, how you felt and if it was a good idea.",
   "instructions": "Write 60–80 words. (Írj 60–80 szót.) Beadás után az AI értékeli.",
   "title": "Writing – A day without phones"
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "prompts": [
    "Imagine a photo of a family having dinner together. Describe the people and the room.",
    "What do you think they are talking about?",
    "How often does your family eat together?",
    "What is a typical dinner in your home?",
    "Who cooks in your family?"
   ],
   "instructions": "Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.",
   "title": "Speaking – Describe a photo: a family dinner"
  }
 ],
 "short": true
};
