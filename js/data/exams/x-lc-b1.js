// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-b1",
 "exam": "LanguageCert",
 "level": "B1",
 "minutes": 120,
 "title": "LanguageCert B1 – rövid próba",
 "intro": "Hallás, két olvasás, két írásfeladat (hivatalos és baráti) és szóbeli gyakorlás, B1 (Achiever) szinten.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Listening – beszélgetés egy új munkáról",
   "instructions": "Két barát beszélget. Hallgasd meg, és válaszd ki a helyes választ.",
   "script": [
    [
     "Kate",
     "Hi Ben! I heard you started a new job. How is it going?"
    ],
    [
     "Ben",
     "Hi Kate! It is going well, thanks. I work at a bike shop now, in the centre of town."
    ],
    [
     "Kate",
     "A bike shop? But you worked in an office before."
    ],
    [
     "Ben",
     "I know. I was bored there. I sat in front of a computer all day. Now I repair bikes and talk to customers, and I am never bored."
    ],
    [
     "Kate",
     "Is the money good?"
    ],
    [
     "Ben",
     "Not really. I earn a bit less than before. But I cycle to work, so I do not pay for the bus any more."
    ],
    [
     "Kate",
     "That is true. And what are the hours like?"
    ],
    [
     "Ben",
     "I start at nine and finish at five, but I work on Saturdays too. I have Mondays off instead."
    ],
    [
     "Kate",
     "Mondays off sounds nice! We should go for a coffee one Monday."
    ],
    [
     "Ben",
     "Good idea. How about next Monday at eleven, at the cafe near the station?"
    ]
   ],
   "items": [
    {
     "q": "Where does Ben work now?",
     "o": [
      "In an office",
      "In a bike shop",
      "At a station"
     ]
    },
    {
     "q": "Why did Ben leave his old job?",
     "o": [
      "It was boring.",
      "The money was bad.",
      "It was far from home."
     ]
    },
    {
     "q": "What does Ben say about money?",
     "o": [
      "He earns more now.",
      "He earns a little less now.",
      "He earns the same."
     ]
    },
    {
     "q": "How does Ben save money?",
     "o": [
      "He takes the bus.",
      "He cycles to work.",
      "He eats at home."
     ]
    },
    {
     "q": "Which day does Ben not work?",
     "o": [
      "Saturday",
      "Sunday only",
      "Monday"
     ]
    },
    {
     "q": "Where will they meet?",
     "o": [
      "At the bike shop",
      "At a cafe near the station",
      "At Kate's house"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 15,
   "title": "Reading – hiányzó mondatok",
   "instructions": "Öt mondat hiányzik. Melyik mondat (A–F) illik a helyekre? Egy mondat felesleges.",
   "text": "My first week in Dublin\n\nI moved to Dublin last month to study English for six months. I was a little nervous on the plane, because I did not know anyone in the city. [1]\n\nThe family I live with is very friendly. Mrs Murphy cooks dinner every evening, and her two children help me with my homework. [2] I usually understand about half of what they say!\n\nMy school is in the city centre, about twenty minutes by bus. There are twelve students in my class, from eight different countries. [3] We speak English all the time, even in the breaks, because it is the only language we all know.\n\nAt the weekend I visited a castle by the sea with two classmates. The weather was terrible, and we got completely wet. [4]\n\nI miss my family and my friends, of course, but I am very happy here. [5] I am sure my English will be much better when I go home.",
   "bank": [
    [
     "A",
     "But we laughed a lot and took some great photos."
    ],
    [
     "B",
     "My teacher says I am making good progress."
    ],
    [
     "C",
     "But on my first day everything was easier than I expected."
    ],
    [
     "D",
     "They speak very fast, though, and they use a lot of local words."
    ],
    [
     "E",
     "My best friend in the class is a girl from Brazil."
    ],
    [
     "F",
     "The castle was closed because of the rain."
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
   "minutes": 15,
   "title": "Reading – hirdetések",
   "instructions": "Olvasd el a négy hirdetést (A–D). Melyik hirdetésre igaz az állítás?",
   "text": "A – Summer Swimming Lessons\nLessons for children aged 5–12 at the city pool. Every morning in July, 9–10 a.m. Small groups of six. Price: £60 for the month. Book at the pool reception.\n\nB – Bike for Sale\nRed mountain bike, three years old, in very good condition. New tyres. £120 or best offer. Call Sam after 6 p.m.\n\nC – Language Exchange\nWant to practise your English? Meet friendly local people every Thursday evening at the Green Cafe. Free – just buy a drink! No need to book.\n\nD – Room to Rent\nQuiet room in a shared flat, ten minutes from the university. Bills included. Available from 1 September. Students only. Email Anna.",
   "bank": [
    [
     "A",
     "A – Swimming"
    ],
    [
     "B",
     "B – Bike"
    ],
    [
     "C",
     "C – Language exchange"
    ],
    [
     "D",
     "D – Room"
    ]
   ],
   "items": [
    {
     "q": "You do not have to pay for this, but you should buy something."
    },
    {
     "q": "This is only for people who study."
    },
    {
     "q": "You should phone in the evening."
    },
    {
     "q": "This is for young people only."
    },
    {
     "q": "You can go without booking."
    },
    {
     "q": "The price may be lower."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 20,
   "min": 70,
   "max": 100,
   "title": "Writing 1 – hivatalos e-mail",
   "task": "You saw an advertisement for an evening cooking course at a local school. Write an email to the school. Say why you are interested, ask about the price and the days of the course, and ask if you need to bring anything."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 30,
   "min": 100,
   "max": 150,
   "title": "Writing 2 – baráti levél",
   "task": "Your English friend Jo wants to visit your town next month. Write a letter to Jo. Tell Jo: 1) the best time to come and why; 2) two places you will visit together; 3) what food Jo should try; 4) what clothes to bring."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "What is your name, and where are you from? Can you spell your surname?",
    "What do you usually do at the weekend?",
    "Tell me about your best friend. How did you meet?",
    "You want to buy a present for a friend. Ask the shop assistant for help.",
    "Talk about your favourite holiday for one minute: where you went, who with, and what you did."
   ]
  }
 ],
 "short": true
};
