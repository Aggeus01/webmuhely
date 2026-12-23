// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a1",
 "exam": "Gyakorló",
 "level": "A1",
 "minutes": 60,
 "title": "A1 gyakorló feladatsor 4",
 "intro": "Gyakorló feladatsor kezdőknek, saját szövegekkel: olvasás, hallás, írás és beszéd.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Listening – Mia's family photo",
   "instructions": "Listen to Mia and her friend talking about a photo. Choose the right answer.",
   "script": [
    [
     "Boy",
     "Is this a photo of your family, Mia?"
    ],
    [
     "Mia",
     "Yes! That's my grandpa. He's the man with the long white beard."
    ],
    [
     "Boy",
     "And who is the girl on the bike?"
    ],
    [
     "Mia",
     "That's my cousin Sophie. She's nine."
    ],
    [
     "Boy",
     "Who is the woman with the yellow hat?"
    ],
    [
     "Mia",
     "That's my aunt. She's a pilot!"
    ],
    [
     "Boy",
     "Wow! And the baby?"
    ],
    [
     "Mia",
     "That's my little brother, Sam. He's sleeping in the garden."
    ]
   ],
   "items": [
    {
     "q": "What has Mia's grandpa got?",
     "o": [
      "Glasses",
      "A long white beard",
      "A hat"
     ]
    },
    {
     "q": "How old is Sophie?",
     "o": [
      "Seven",
      "Nine",
      "Eleven"
     ]
    },
    {
     "q": "What colour is the aunt's hat?",
     "o": [
      "Yellow",
      "Red",
      "Green"
     ]
    },
    {
     "q": "What is the aunt's job?",
     "o": [
      "Doctor",
      "Pilot",
      "Teacher"
     ]
    },
    {
     "q": "Where is Sam sleeping?",
     "o": [
      "In his bed",
      "In the garden",
      "In the car"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "skill": "use",
   "kind": "choice",
   "minutes": 10,
   "title": "Reading & Writing – story with gaps",
   "instructions": "Choose the right word for each gap.",
   "text": "Last Sunday Jack (1) ___ to the zoo with his class. They saw (2) ___ elephants and a very funny monkey. The monkey took Jack's (3) ___ and ran up a tree! Everybody laughed. The zoo keeper (4) ___ a banana to the monkey, and the monkey gave the hat back. Jack said it was the (5) ___ day of the year.",
   "items": [
    {
     "q": "(1)",
     "o": [
      "go",
      "went",
      "goes"
     ]
    },
    {
     "q": "(2)",
     "o": [
      "three",
      "a",
      "an"
     ]
    },
    {
     "q": "(3)",
     "o": [
      "hat",
      "hats",
      "hatted"
     ]
    },
    {
     "q": "(4)",
     "o": [
      "give",
      "gave",
      "giving"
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
   "id": "w6",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "min": 30,
   "max": 45,
   "task": "Write about a normal day for you. Say what you do in the morning, the afternoon and the evening.",
   "instructions": "Write 30–45 words. (Írj 30–45 szót.) Beadás után az AI értékeli.",
   "title": "Writing – My daily routine"
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 10,
   "prompts": [
    "Imagine a picture of a park on a sunny day. What can you see?",
    "What are the people doing?",
    "What colour are the clothes of the people?",
    "Do you go to the park? When?",
    "What do you do there?"
   ],
   "instructions": "Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.",
   "title": "Speaking – Describe a picture: a park"
  }
 ],
 "short": true
};
