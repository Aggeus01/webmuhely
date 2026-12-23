// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a1",
 "exam": "Gyakorló",
 "level": "A1",
 "minutes": 70,
 "title": "A1 gyakorló feladatsor 1",
 "intro": "Gyakorló feladatsor kezdőknek, saját szövegekkel: olvasás, hallás, írás és beszéd.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Listening – rövid hirdetések",
   "instructions": "Hallgasd meg a rövid szövegeket, és válaszd ki a helyes választ.",
   "script": [
    [
     "Voice",
     "Good morning, shoppers. Today all fruit and vegetables are half price. Come to the back of the shop."
    ],
    [
     "Voice",
     "The train to Szeged leaves from platform two at ten past nine."
    ],
    [
     "Voice",
     "Hello, this is the dentist. Your appointment is on Thursday at four o'clock."
    ],
    [
     "Voice",
     "The museum is closed on Mondays. From Tuesday to Sunday it is open from ten to six."
    ],
    [
     "Voice",
     "Lost: a small brown dog with a red collar. His name is Bobby. Please call Kati."
    ]
   ],
   "items": [
    {
     "q": "What is half price today?",
     "o": [
      "Bread",
      "Fruit and vegetables",
      "Milk"
     ]
    },
    {
     "q": "Which platform does the train leave from?",
     "o": [
      "One",
      "Two",
      "Ten"
     ]
    },
    {
     "q": "When is the dentist appointment?",
     "o": [
      "Tuesday at four",
      "Thursday at four",
      "Thursday at two"
     ]
    },
    {
     "q": "When is the museum closed?",
     "o": [
      "On Mondays",
      "On Sundays",
      "On Tuesdays"
     ]
    },
    {
     "q": "What colour is Bobby's collar?",
     "o": [
      "Brown",
      "Red",
      "Blue"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 15,
   "title": "Reading – e-mail egy baráttól",
   "instructions": "Olvasd el az e-mailt, és válaszolj a kérdésekre.",
   "text": "Hi Petra,\n\nI am in London with my sister for a week. We are staying in a small hotel near Hyde Park. Our room is on the fifth floor, and there is no lift! But the breakfast is very good.\n\nYesterday we visited the British Museum. It is free, and it is very big. Today it is raining, so we are going to a musical in the evening. Tomorrow we want to go shopping in Oxford Street.\n\nLondon is expensive. A coffee is four pounds! But I love it here.\n\nSee you next Saturday,\nZsuzsa",
   "items": [
    {
     "q": "Who is Zsuzsa with?",
     "o": [
      "Her mother",
      "Her sister",
      "Her friend Petra"
     ]
    },
    {
     "q": "What is the problem with the hotel?",
     "o": [
      "There is no lift.",
      "The breakfast is bad.",
      "It is far from the park."
     ]
    },
    {
     "q": "How much does the British Museum cost?",
     "o": [
      "Four pounds",
      "Nothing",
      "Ten pounds"
     ]
    },
    {
     "q": "What are they doing this evening?",
     "o": [
      "Shopping",
      "Going to a musical",
      "Visiting a museum"
     ]
    },
    {
     "q": "When is Zsuzsa coming home?",
     "o": [
      "Tomorrow",
      "Next Saturday",
      "In two weeks"
     ]
    }
   ]
  },
  {
   "id": "w0",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 25,
   "max": 40,
   "task": "Write about your home. Say: where it is, how many rooms it has, what your favourite room is and why.",
   "instructions": "Write 25–40 words. (Írj 25–40 szót.) Beadás után az AI értékeli.",
   "title": "Writing – About my home"
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 20,
   "max": 35,
   "task": "You are going on holiday. Write a message to your neighbour, Mrs Green. Ask her to water your plants. Say when you are leaving and when you are coming back.",
   "instructions": "Write 20–35 words. (Írj 20–35 szót.) Beadás után az AI értékeli.",
   "title": "Writing – A message to a neighbour"
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "prompts": [
    "What is your name and how old are you?",
    "Where do you live?",
    "Have you got any brothers or sisters?",
    "What does your mother or father do?",
    "What do you like doing with your family?"
   ],
   "instructions": "Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.",
   "title": "Speaking – Me and my family"
  }
 ],
 "short": true
};
