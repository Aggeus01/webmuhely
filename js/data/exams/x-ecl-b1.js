// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-b1",
 "exam": "ECL",
 "level": "B1",
 "minutes": 120,
 "title": "ECL B1 – rövid próba",
 "intro": "Két olvasás, két hallás, két rövid írásfeladat és szóbeli gyakorlás, B1 szinten.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 15,
   "title": "Olvasás 1 – címek a bekezdésekhez",
   "instructions": "Melyik cím (A–F) melyik bekezdéshez (1–4) illik? Két cím felesleges.",
   "text": "A day in the life of a zookeeper\n\n[1] My day starts very early, at six o'clock. Before the visitors arrive, I check all the animals and make sure they are healthy. If an animal looks ill, I call the vet immediately.\n\n[2] Then it is time for breakfast – not mine, the animals'! Every animal eats something different. The penguins get fish, the monkeys get fruit and vegetables, and the lions eat meat only three times a week.\n\n[3] In the afternoon I clean the cages and give talks to visitors. Children always ask the same question: \"Does the lion bite?\" I tell them that wild animals are not pets, and we must respect them.\n\n[4] People think my job is fun, and it is, but it is also hard work. I work outside in all weather, even when it snows. I would not change it for anything, though.",
   "bank": [
    [
     "A",
     "Feeding time"
    ],
    [
     "B",
     "A difficult but happy job"
    ],
    [
     "C",
     "Health check first"
    ],
    [
     "D",
     "My favourite animal"
    ],
    [
     "E",
     "Meeting the public"
    ],
    [
     "F",
     "How I got the job"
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
   "kind": "pick",
   "minutes": 15,
   "title": "Olvasás 2 – szavak a szövegbe",
   "instructions": "Melyik szó (A–H) illik a hiányokba (1–6)? Két szó felesleges.",
   "text": "Last summer my family decided to [1] a holiday without cars. We took the train to the mountains and then walked from village to village. Every night we [2] in a different small hotel. Our bags were heavy at [3], but after a few days we got used to them. The best part was the [4]: green hills, quiet lakes and friendly people everywhere. We did not watch TV or use our phones very [5]. When we got home, we all agreed it was our [6] holiday ever.",
   "bank": [
    [
     "A",
     "try"
    ],
    [
     "B",
     "slept"
    ],
    [
     "C",
     "first"
    ],
    [
     "D",
     "views"
    ],
    [
     "E",
     "much"
    ],
    [
     "F",
     "best"
    ],
    [
     "G",
     "many"
    ],
    [
     "H",
     "worst"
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
    },
    {
     "q": "[5]"
    },
    {
     "q": "[6]"
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 1 – igaz vagy hamis?",
   "instructions": "Egy rövid beszélgetést hallasz egy étteremben. Igaz vagy hamis?",
   "script": [
    [
     "Waiter",
     "Good evening. Do you have a reservation?"
    ],
    [
     "Woman",
     "Yes, a table for three, for half past seven. The name is Novak."
    ],
    [
     "Waiter",
     "Ah yes, Mrs Novak. Your table is by the window. Would you like something to drink first?"
    ],
    [
     "Woman",
     "Just water for now, please. Our friend is a bit late. He is stuck in traffic."
    ],
    [
     "Waiter",
     "No problem. Today's special is fresh fish with potatoes and salad."
    ],
    [
     "Woman",
     "That sounds lovely, but I am vegetarian. Do you have anything without meat or fish?"
    ],
    [
     "Waiter",
     "Of course. We have a mushroom risotto, and it is very popular."
    ]
   ],
   "items": [
    {
     "q": "The woman booked a table for two people.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "Their table is next to the window.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "Their friend is late because of the traffic.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The woman orders wine first.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The woman does not eat fish.",
     "o": [
      "True",
      "False"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 8,
   "title": "Hallás 2 – jegyzet kiegészítése",
   "instructions": "Hallgasd meg az üzenetet, és írj egy szót vagy számot a hiányokba.",
   "script": [
    [
     "Message",
     "Hello, this is Peter from Sunny Travel. Your trip to the lake is on Saturday. The bus leaves at eight o'clock from the town hall."
    ],
    [
     "Message",
     "Please bring a jacket, because it can be cold near the water. Lunch is included in the price."
    ],
    [
     "Message",
     "We will be back at about six in the evening. If you have questions, call me on oh seven seven, four five two. Bye!"
    ]
   ],
   "items": [
    {
     "q": "Day of the trip: ___"
    },
    {
     "q": "Bus leaves at ___ o'clock"
    },
    {
     "q": "Meeting point: the town ___"
    },
    {
     "q": "Bring a ___"
    },
    {
     "q": "Back at about ___ p.m."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 90,
   "max": 120,
   "title": "Írás 1 – e-mail",
   "task": "You borrowed a book from an English friend, but you lost it. Write an email to your friend. Apologise, explain what happened, and say what you will do to solve the problem."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 90,
   "max": 120,
   "title": "Írás 2 – blogbejegyzés",
   "task": "Write a short blog post about your favourite place in your town. Describe the place, say why you like it, and say when is the best time to go there."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "Tell me something about yourself and your family.",
    "Do you prefer summer or winter? Why?",
    "Imagine a photo of a family having a picnic in a park. Describe it and say how you like to spend time outdoors.",
    "You are at the train station. You missed your train. Ask about the next train and the price of a new ticket."
   ]
  }
 ],
 "short": true
};
