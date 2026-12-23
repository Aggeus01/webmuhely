// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-or-a1",
 "exam": "Gyakorló",
 "level": "A1",
 "minutes": 70,
 "title": "A1 gyakorló feladatsor 2",
 "intro": "Gyakorló feladatsor kezdőknek, saját szövegekkel: olvasás, hallás, írás és beszéd.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Listening – telefonbeszélgetés",
   "instructions": "Hallgasd meg a beszélgetést, és válaszd ki a helyes választ.",
   "script": [
    [
     "Anna",
     "Hi Dad, it's Anna. I'm at the station."
    ],
    [
     "Dad",
     "Hello! Is your train late?"
    ],
    [
     "Anna",
     "Yes, it's forty minutes late. I'm sorry. I can't come for lunch."
    ],
    [
     "Dad",
     "No problem. Come for dinner. Mum is making fish soup."
    ],
    [
     "Anna",
     "Great! Can I bring my friend Lisa?"
    ],
    [
     "Dad",
     "Of course. What time does the train arrive?"
    ],
    [
     "Anna",
     "At half past five."
    ],
    [
     "Dad",
     "OK, I can pick you up with the car."
    ]
   ],
   "items": [
    {
     "q": "Where is Anna?",
     "o": [
      "At home",
      "At the station",
      "At work"
     ]
    },
    {
     "q": "How late is the train?",
     "o": [
      "Fourteen minutes",
      "Forty minutes",
      "Four hours"
     ]
    },
    {
     "q": "What is Mum making?",
     "o": [
      "Fish soup",
      "Chicken",
      "Pizza"
     ]
    },
    {
     "q": "Who is coming with Anna?",
     "o": [
      "Her brother",
      "Her friend Lisa",
      "Her mum"
     ]
    },
    {
     "q": "How will Anna get home from the station?",
     "o": [
      "By bus",
      "Her dad will drive her.",
      "On foot"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 12,
   "title": "Reading – hirdetések párosítása",
   "instructions": "Kinek melyik hirdetés jó? Válaszd ki a betűt (A–E).",
   "text": "A  Piano lessons for children and adults. Saturday mornings. First lesson free!\nB  Bike for sale. Blue, good condition. Only 40 euros.\nC  Room for rent near the university. Quiet, with a desk and Wi-Fi.\nD  Cooking class: learn to make Italian pizza and pasta. Every Tuesday evening.\nE  Dog walker wanted. Two hours every afternoon. Good pay.",
   "bank": [
    [
     "A",
     "piano lessons"
    ],
    [
     "B",
     "bike for sale"
    ],
    [
     "C",
     "room for rent"
    ],
    [
     "D",
     "cooking class"
    ],
    [
     "E",
     "dog walker"
    ]
   ],
   "items": [
    {
     "q": "Mark is a student. He needs a place to live."
    },
    {
     "q": "Lili wants to learn music."
    },
    {
     "q": "Tom loves animals and needs money."
    },
    {
     "q": "Eva wants to go to school by bike."
    },
    {
     "q": "Gábor wants to make dinner for his friends."
    }
   ]
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 25,
   "max": 40,
   "task": "Write about your best friend. Say: his or her name, age, what he or she looks like and what you do together.",
   "instructions": "Write 25–40 words. (Írj 25–40 szót.) Beadás után az AI értékeli.",
   "title": "Writing – My best friend"
  },
  {
   "id": "w3",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 20,
   "max": 35,
   "task": "Write an invitation to your birthday party. Say: the day, the time, the place and what you are going to do.",
   "instructions": "Write 20–35 words. (Írj 20–35 szót.) Beadás után az AI értékeli.",
   "title": "Writing – Birthday invitation"
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "prompts": [
    "What do you eat for breakfast?",
    "What is your favourite fruit?",
    "Do you like cooking?",
    "What do you drink in the morning?",
    "Where do you like to eat with friends?"
   ],
   "instructions": "Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.",
   "title": "Speaking – Food and drink"
  }
 ],
 "short": true
};
