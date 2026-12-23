// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-origo-b1",
 "exam": "Origó",
 "level": "B1",
 "minutes": 120,
 "title": "Origó B1 – rövid próba (kétnyelvű)",
 "intro": "Olvasás magyar kérdésekkel, közvetítés angolból magyarra, hallás, levél és szóbeli gyakorlás, B1 szinten.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 20,
   "title": "Olvasáskészség – magyar kérdések",
   "instructions": "Olvasd el a szöveget, és válaszolj a magyar kérdésekre.",
   "text": "The town that said no to plastic bags\n\nFive years ago, the small town of Hollybrook decided to stop using plastic bags. The idea came from a group of schoolchildren, who saw plastic bags in the river near their school and wanted to do something about it.\n\nAt first, some shop owners were worried. They thought customers would be angry and go to shops in other towns. But the opposite happened. Many people liked the idea, and the town became famous. Tourists started to visit Hollybrook just to see the \"plastic-free town\".\n\nToday, shops give customers paper bags or sell cotton bags with the town's name on them. These bags have become a popular souvenir. The river is much cleaner, and the children who started the project are now teenagers. They still meet every month to clean the river bank.",
   "items": [
    {
     "q": "Kiktől származott az ötlet?",
     "o": [
      "A polgármestertől",
      "Iskolás gyerekektől",
      "A boltosoktól",
      "Turistáktól"
     ]
    },
    {
     "q": "Miért aggódtak először a boltosok?",
     "o": [
      "Mert drága a papírzacskó.",
      "Mert attól féltek, hogy a vásárlók máshová mennek.",
      "Mert nem volt elég zacskó.",
      "Mert a turisták panaszkodtak."
     ]
    },
    {
     "q": "Mi történt valójában?",
     "o": [
      "A város híres lett.",
      "Bezártak a boltok.",
      "Visszatértek a műanyag zacskókhoz.",
      "Csökkent a turisták száma."
     ]
    },
    {
     "q": "Mi lett népszerű ajándéktárgy?",
     "o": [
      "A papírzacskó",
      "A város nevét viselő vászontáska",
      "Egy képeslap a folyóról",
      "Egy póló"
     ]
    },
    {
     "q": "Mit csinálnak ma is a projekt elindítói?",
     "o": [
      "Havonta megtisztítják a folyópartot.",
      "Boltot nyitottak.",
      "Táskákat varrnak.",
      "Turistákat vezetnek."
     ]
    }
   ]
  },
  {
   "id": "m1",
   "skill": "mediation",
   "kind": "text",
   "minutes": 20,
   "min": 40,
   "max": 80,
   "lang": "hu",
   "title": "Közvetítés – angolból magyarra",
   "task": "A nagymamád Londonba utazik, és ezt az információt kapta a szállodától. Írd le neki MAGYARUL (kb. 50–70 szóban) a lényeget: mikor lehet bejelentkezni és kijelentkezni, mi a reggeli rendje, és mit kell tudni a wifiről és a parkolásról.\n\nSource text:\n\"Welcome to the Riverside Hotel! Check-in is from 2 p.m., and check-out is by 11 a.m. Breakfast is served in the restaurant on the ground floor from 7 to 10 a.m. and is included in your room price. Free wifi is available in all rooms – the password is on the card in your room. We do not have our own car park, but there is a public car park opposite the hotel, which costs £15 per day.\""
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 12,
   "title": "Hallott szöveg értése – magyar kérdések",
   "instructions": "Egy rádiós időjárás-jelentést és hírt hallasz. Válaszolj a magyar kérdésekre.",
   "script": [
    [
     "Radio",
     "And now the weather. Tomorrow morning will be cloudy, with some rain in the north. In the afternoon the sun will come out, and it will be warmer, about twenty degrees."
    ],
    [
     "Radio",
     "On Sunday it will be sunny all day, so it is a great day for the city marathon. The race starts at nine o'clock in Central Park, and about five thousand runners are taking part."
    ],
    [
     "Radio",
     "Please note that some streets in the city centre will be closed from seven in the morning until three in the afternoon. Bus number twelve will not run on Sunday morning."
    ]
   ],
   "items": [
    {
     "q": "Milyen lesz az idő holnap délelőtt?",
     "o": [
      "Napos",
      "Felhős, északon esővel",
      "Havas",
      "Szeles és hideg"
     ]
    },
    {
     "q": "Hány fok lesz délután?",
     "o": [
      "Kb. 12",
      "Kb. 20",
      "Kb. 25",
      "Kb. 30"
     ]
    },
    {
     "q": "Hol kezdődik a maraton?",
     "o": [
      "A Central Parkban",
      "A pályaudvarnál",
      "A városházánál",
      "A folyóparton"
     ]
    },
    {
     "q": "Körülbelül hányan futnak?",
     "o": [
      "Ötszázan",
      "Ezren",
      "Ötezren",
      "Tízezren"
     ]
    },
    {
     "q": "Mi nem jár vasárnap reggel?",
     "o": [
      "A villamos",
      "A 12-es busz",
      "A metró",
      "A 2-es busz"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "min": 120,
   "max": 150,
   "title": "Íráskészség – irányított levél",
   "task": "You have just moved to a new flat. Write an email to your English friend Chris. Write about ALL of these points: 1) where the new flat is; 2) what it is like; 3) what you like about the neighbourhood; 4) invite Chris to visit and suggest a date."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Beszédkészség – szóbeli gyakorlás",
   "prompts": [
    "What do you do in your free time?",
    "What is your favourite meal? Can you cook it?",
    "You are at a pharmacy. You have a headache and a cold. Ask for help.",
    "Talk about your town: what can visitors do there?"
   ]
  }
 ],
 "short": true
};
