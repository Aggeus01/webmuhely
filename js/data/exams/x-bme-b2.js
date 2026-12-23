// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b2",
 "exam": "BME",
 "level": "B2",
 "minutes": 150,
 "title": "BME B2 – rövid próba (kétnyelvű)",
 "intro": "Olvasás két feladattal, fordítás magyarról angolra, hallás jegyzetkiegészítéssel, panaszlevél és szóbeli gyakorlás.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 20,
   "title": "Olvasás 1 – igaz, hamis, nincs benne",
   "instructions": "Olvasd el a szöveget. Igaz (True), hamis (False), vagy nem derül ki a szövegből (Not stated)?",
   "text": "Repair cafés: fixing things together\n\nThe first repair café opened in Amsterdam in 2009. The idea was simple: once a month, people could bring broken household items – toasters, lamps, bicycles, clothes – and volunteers with technical skills would help them repair them for free. Today there are thousands of repair cafés around the world.\n\nVisitors are not expected to just hand over their item and wait. Instead, they sit next to the volunteer and learn how the repair is done, so that next time they might be able to do it themselves. Coffee and cake are usually available while people wait, which is where the name comes from.\n\nOrganisers say that around two thirds of the items brought in can be fixed. The most common problems are loose wires, broken zips and worn-out parts that can be replaced cheaply. Electronic devices such as smartphones are more difficult, because manufacturers often make them hard to open.\n\nRepair cafés are not only about saving money. Many volunteers are retired engineers or tailors who enjoy sharing their knowledge, and many visitors say they come back simply for the friendly atmosphere.",
   "items": [
    {
     "q": "The first repair café opened more than ten years ago.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Visitors have to pay a small fee for each repair.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Visitors are encouraged to watch and learn.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Most repair cafés are open every weekend.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "About a third of the items cannot be repaired.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Smartphones are the items repaired most often.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Volunteers receive training from manufacturers.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "use",
   "kind": "gap",
   "minutes": 15,
   "title": "Olvasás 2 – szövegkiegészítés",
   "instructions": "Írj egy-egy szót a hiányok helyére.",
   "items": [
    {
     "q": "Working from home has become common ___ many office workers since 2020."
    },
    {
     "q": "Some people find it hard to concentrate ___ their family is at home all day."
    },
    {
     "q": "Others say they are more productive ___ they do not have to travel to work."
    },
    {
     "q": "Companies have also realised that they can save money ___ renting smaller offices."
    },
    {
     "q": "However, many managers are worried ___ team spirit."
    },
    {
     "q": "That is ___ some firms now ask employees to come in two or three days a week."
    },
    {
     "q": "Experts believe that this mixed model is likely ___ become the norm."
    },
    {
     "q": "Whatever happens, the way we work has changed ___ ever."
    }
   ]
  },
  {
   "id": "t1",
   "skill": "mediation",
   "kind": "text",
   "minutes": 30,
   "min": 90,
   "max": 200,
   "lang": "hu",
   "title": "Fordítás – angolról magyarra",
   "task": "Fordítsd le magyarra az alábbi szöveget:\n\n“For years, people in the small town of Hartwell threw away furniture that only needed a new screw or a little paint. Two years ago, a retired carpenter called Joan Pike decided that this had to change. She asked the council for an empty shop in the high street and turned it into a repair workshop. Anyone can bring in a broken chair, lamp or toy, and volunteers show them how to mend it. Nobody has to pay, but most visitors leave a small donation. The council says that the town now produces a tenth less rubbish than before. Joan, however, is prouder of something else: people who used to pass each other in the street without a word have become friends at her workbench.”"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 15,
   "title": "Hallás – jegyzet kiegészítése",
   "instructions": "Hallgasd meg a telefonüzenetet, és egészítsd ki a jegyzetet egy-egy szóval vagy számmal.",
   "script": [
    [
     "Message",
     "Hi, this is Anna from Green Lake Sports Centre. I am calling about your booking for the tennis course."
    ],
    [
     "Message",
     "Unfortunately, our coach is ill this week, so the first lesson on Monday has been cancelled. The course will now start on Wednesday instead, at the same time, seven in the evening."
    ],
    [
     "Message",
     "The lessons will take place on court number three, which is next to the swimming pool."
    ],
    [
     "Message",
     "Please remember to bring your own racket. If you do not have one, you can rent one at reception for two pounds."
    ],
    [
     "Message",
     "If you have any questions, call us back on oh one six two, double four, nine eight. Thank you, bye."
    ]
   ],
   "items": [
    {
     "q": "Caller's name: ___"
    },
    {
     "q": "The coach is ___ this week."
    },
    {
     "q": "New start day: ___"
    },
    {
     "q": "Time: ___ p.m."
    },
    {
     "q": "Court number: ___"
    },
    {
     "q": "Racket hire costs ___ pounds."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "min": 150,
   "max": 200,
   "title": "Írás – panaszlevél",
   "task": "You ordered a coffee machine from an online shop. It arrived a week late, a part was missing, and nobody answered your emails. Write a formal letter of complaint to the company. Describe what happened, explain how it affected you, and say what you expect them to do."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "What do you usually do to relax after a busy day?",
    "Do you prefer shopping online or in shops? Why?",
    "Some people think that repairing things is a waste of time because new products are cheap. What do you think?",
    "You and a friend are planning a weekend trip with a limited budget. Discuss the options and agree on a plan."
   ]
  }
 ],
 "short": true
};
