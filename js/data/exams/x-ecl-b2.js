// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-b2",
 "exam": "ECL",
 "level": "B2",
 "minutes": 135,
 "title": "ECL B2 – rövid próba",
 "intro": "Két olvasás, egy hallás (két résszel), két írásfeladat és szóbeli gyakorlás.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 20,
   "title": "Olvasás 1 – címek a bekezdésekhez",
   "instructions": "Melyik cím (A–G) melyik bekezdéshez (1–5) illik? Két cím felesleges.",
   "text": "Switching off: what happened when I gave up my smartphone for a month\n\n[1] It began as a bet with my sister. She claimed I could not last a week without my phone; I said I could manage a month. The next morning I put it in a drawer and bought the cheapest mobile I could find, one that could only make calls and send text messages.\n\n[2] The first few days were harder than I had expected. I kept reaching into my pocket for no reason, and I felt anxious whenever I was waiting for a bus with nothing to look at. I had not realised how often I picked up my phone simply out of habit.\n\n[3] Then, slowly, things changed. I started noticing my surroundings: the shops on my street, the faces of people on the tram, the trees changing colour in the park. I finished two novels, which I had not done in years.\n\n[4] Not everything was easy, though. I got lost twice without a map, I missed a party because the invitation was only sent on a messaging app, and paying for parking became a small adventure. Modern life, I discovered, assumes that everyone has a smartphone.\n\n[5] When the month was over, I took my phone out of the drawer, but I did not go back to my old ways. I deleted most of my social media apps, and I now leave my phone in another room in the evenings. I won the bet, but the real prize was getting some of my time back.",
   "bank": [
    [
     "A",
     "A lasting change in behaviour"
    ],
    [
     "B",
     "Why I decided to try it"
    ],
    [
     "C",
     "Discovering the world around me"
    ],
    [
     "D",
     "My sister joins the experiment"
    ],
    [
     "E",
     "The practical problems"
    ],
    [
     "F",
     "A difficult start"
    ],
    [
     "G",
     "Choosing a new smartphone"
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
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 20,
   "title": "Olvasás 2 – szavak a szövegbe",
   "instructions": "Melyik szó (A–J) illik a szöveg hiányaiba (1–8)? Két szó felesleges.",
   "text": "Community gardens are becoming increasingly [1] in European cities. On small pieces of land that would otherwise be [2], neighbours grow vegetables, herbs and flowers together. Most gardens are run by volunteers, and anyone can [3] for a small plot, usually for a yearly fee.\n\nSupporters say that the benefits go far [4] fresh tomatoes. Gardening is good for both physical and mental health, and it gives people from different backgrounds a reason to meet and [5] to each other. In some areas, schools use the gardens to [6] children where their food comes from.\n\nThere are challenges, too. Land in cities is expensive, and some gardens have had to close when the [7] decided to build on the site. For this reason, many organisations are now asking local councils to [8] these green spaces permanently.",
   "bank": [
    [
     "A",
     "popular"
    ],
    [
     "B",
     "empty"
    ],
    [
     "C",
     "apply"
    ],
    [
     "D",
     "beyond"
    ],
    [
     "E",
     "talk"
    ],
    [
     "F",
     "teach"
    ],
    [
     "G",
     "owner"
    ],
    [
     "H",
     "protect"
    ],
    [
     "I",
     "expensive"
    ],
    [
     "J",
     "learn"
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
    },
    {
     "q": "[7]"
    },
    {
     "q": "[8]"
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 1 – igaz vagy hamis?",
   "instructions": "Egy telefonbeszélgetést hallasz egy nyelviskolával. Igaz (True) vagy hamis (False) az állítás?",
   "script": [
    [
     "Receptionist",
     "Good morning, City Language Centre, how can I help you?"
    ],
    [
     "Caller",
     "Hello, I am calling about the Spanish course for beginners. I saw on your website that it starts next week."
    ],
    [
     "Receptionist",
     "That is right, it starts on Tuesday. There are two groups: one in the morning from nine to eleven, and one in the evening from six to eight."
    ],
    [
     "Caller",
     "The evening group would be better for me, because I work during the day."
    ],
    [
     "Receptionist",
     "I am afraid the evening group is already full. But we are opening a second evening group on Thursdays if we get at least eight students. At the moment we have six."
    ],
    [
     "Caller",
     "Thursday would be fine. How much does the course cost?"
    ],
    [
     "Receptionist",
     "It is one hundred and twenty pounds for ten weeks, and the book is included. If you pay before Friday, you get a ten percent discount."
    ],
    [
     "Caller",
     "Great. Can I pay online?"
    ],
    [
     "Receptionist",
     "Yes, I will send you a link by email. Could you spell your surname for me?"
    ]
   ],
   "items": [
    {
     "q": "The beginners course starts next Tuesday.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The morning group lasts three hours.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The caller cannot attend during the day because of work.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The Thursday group already has enough students.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The course book costs extra.",
     "o": [
      "True",
      "False"
     ]
    },
    {
     "q": "The caller will receive a payment link by email.",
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
   "minutes": 10,
   "title": "Hallás 2 – jegyzet kiegészítése",
   "instructions": "Hallgasd meg a múzeumi bejelentést, és egészítsd ki a jegyzetet egy-egy szóval vagy számmal.",
   "script": [
    [
     "Announcer",
     "Good afternoon, visitors. We would like to remind you that the museum will close at half past five today, half an hour earlier than usual, because of a private event."
    ],
    [
     "Announcer",
     "The new exhibition about ancient Egypt is on the second floor. Please note that photography is not allowed in this exhibition."
    ],
    [
     "Announcer",
     "Guided tours in English start every hour from the main entrance, and the last tour today begins at four o'clock."
    ],
    [
     "Announcer",
     "The museum cafe on the ground floor is offering a free coffee to anyone who shows a ticket for the Egypt exhibition. Thank you, and enjoy your visit."
    ]
   ],
   "items": [
    {
     "q": "Closing time today: half past ___"
    },
    {
     "q": "Reason for early closing: a private ___"
    },
    {
     "q": "Egypt exhibition: on the ___ floor"
    },
    {
     "q": "Not allowed in the exhibition: ___"
    },
    {
     "q": "Last guided tour starts at ___ o'clock"
    },
    {
     "q": "With an Egypt ticket you get a free ___"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "min": 180,
   "max": 220,
   "title": "Írás 1 – hivatalos levél",
   "task": "The local council is planning to turn a small park in your neighbourhood into a car park. Write a letter to the council. Explain what the park means to local people, describe the possible problems of the plan, and suggest an alternative solution."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "min": 130,
   "max": 160,
   "title": "Írás 2 – blogbejegyzés",
   "task": "Write a blog post about a trip that did not go as planned. Describe what went wrong, how you solved the problem, and what you learned from it."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "Introduce yourself briefly. What do you do, and what are your plans for the future?",
    "Describe a typical weekend in your family.",
    "Imagine a photo of people working in an open-plan office. What are the advantages and disadvantages of working like this?",
    "You want to return a jacket to a shop, but you have lost the receipt. Explain the situation to the shop assistant."
   ]
  }
 ],
 "short": true
};
