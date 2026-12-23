// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-a1",
 "exam": "Gyakorló",
 "level": "A1",
 "minutes": 70,
 "title": "A1 gyakorló feladatsor 3",
 "intro": "Gyakorló feladatsor kezdőknek, saját szövegekkel: olvasás, hallás, írás és beszéd.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Listening – az új szomszéd",
   "instructions": "Hallgasd meg a beszélgetést, és válaszd ki a helyes választ.",
   "script": [
    [
     "Woman",
     "Hello! Are you the new neighbour?"
    ],
    [
     "Man",
     "Yes, I'm Martin. I live at number twelve now."
    ],
    [
     "Woman",
     "I'm Julia, from number fourteen. Welcome! Where are you from?"
    ],
    [
     "Man",
     "I'm from Prague. I work at the hospital here."
    ],
    [
     "Woman",
     "Oh, are you a doctor?"
    ],
    [
     "Man",
     "No, I'm a nurse. And you?"
    ],
    [
     "Woman",
     "I'm a teacher at the primary school."
    ],
    [
     "Man",
     "Is there a good supermarket near here?"
    ],
    [
     "Woman",
     "Yes, on Park Street. It's open until ten."
    ]
   ],
   "items": [
    {
     "q": "Which number does Martin live at?",
     "o": [
      "Twelve",
      "Fourteen",
      "Twenty"
     ]
    },
    {
     "q": "Where is Martin from?",
     "o": [
      "Prague",
      "Paris",
      "Poland"
     ]
    },
    {
     "q": "What is Martin's job?",
     "o": [
      "Doctor",
      "Nurse",
      "Teacher"
     ]
    },
    {
     "q": "Where does Julia work?",
     "o": [
      "At the hospital",
      "At a primary school",
      "At a supermarket"
     ]
    },
    {
     "q": "When does the supermarket close?",
     "o": [
      "At eight",
      "At ten",
      "At twelve"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 12,
   "title": "Reading – egy nap a farmon",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "My name is Pál. I live on a farm with my parents and my two sisters. We have got cows, chickens, two horses and a very old cat.\n\nI get up at five o'clock every day. First I give food to the animals. Then I have breakfast with my family: bread, eggs and milk from our cows. I go to school by bus at half past seven.\n\nAfter school I help my father. In summer we work in the fields. In winter it is quieter, and I read books or play cards with my sisters.\n\nI love the farm, but I want to be a vet one day.",
   "items": [
    {
     "q": "How many sisters has Pál got?",
     "o": [
      "One",
      "Two",
      "Three"
     ]
    },
    {
     "q": "What does Pál do first in the morning?",
     "o": [
      "He has breakfast.",
      "He gives food to the animals.",
      "He goes to school."
     ]
    },
    {
     "q": "How does Pál go to school?",
     "o": [
      "By bus",
      "By bike",
      "On foot"
     ]
    },
    {
     "q": "What does he do in winter?",
     "o": [
      "He works in the fields.",
      "He reads and plays cards.",
      "He swims."
     ]
    },
    {
     "q": "What does Pál want to be?",
     "o": [
      "A farmer",
      "A vet",
      "A teacher"
     ]
    }
   ]
  },
  {
   "id": "w4",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 25,
   "max": 40,
   "task": "Write to your English friend Sam about your weekend. Say: where you were, who you were with and what you did.",
   "instructions": "Write 25–40 words. (Írj 25–40 szót.) Beadás után az AI értékeli.",
   "title": "Writing – My weekend"
  },
  {
   "id": "w5",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 20,
   "max": 35,
   "task": "You are at a hotel. Write a short note to reception. Say: your room number, what the problem is (no towels / the TV is not working) and ask for help.",
   "instructions": "Write 20–35 words. (Írj 20–35 szót.) Beadás után az AI értékeli.",
   "title": "Writing – Hotel form note"
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "prompts": [
    "You want to buy a T-shirt. Ask the shop assistant the price.",
    "Ask if they have it in a different colour.",
    "Say what size you need.",
    "Ask where you can pay.",
    "Say thank you and goodbye."
   ],
   "instructions": "Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.",
   "title": "Speaking – At the shop"
  }
 ],
 "short": true
};
