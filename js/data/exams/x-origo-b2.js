// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-origo-b2",
 "exam": "Origó",
 "level": "B2",
 "minutes": 150,
 "title": "Origó B2 – rövid próba (kétnyelvű)",
 "intro": "A kétnyelvű változat mintájára: magyar kérdések angol szöveghez, közvetítés angolból magyarra, hallás, levél és szóbeli gyakorlás.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 25,
   "title": "Olvasáskészség – magyar kérdések",
   "instructions": "Olvasd el a szöveget, és válaszd ki a magyar kérdésekre a helyes választ.",
   "text": "Why do we forget names?\n\nMost of us have experienced it: you are introduced to someone, you shake hands, and ten seconds later you have no idea what their name was. Psychologists say this is perfectly normal and has little to do with intelligence.\n\nOne reason is that names are arbitrary. A word like \"chair\" is connected to many things we already know – what a chair looks like, how we use it, where we have seen one. A name such as \"Mark\" or \"Helen\" tells us nothing about the person, so our brain has nothing to attach it to.\n\nAnother reason is attention. When we meet someone new, we are often busy thinking about the impression we are making, or about what we are going to say next. As a result, the name never really enters our memory in the first place.\n\nThe good news is that there are simple ways to improve. Experts recommend repeating the name as soon as you hear it (\"Nice to meet you, Helen\"), and connecting it to something visual or to another person with the same name. Using the name once more at the end of the conversation also helps.\n\nInterestingly, people rarely forget faces in the same way. We may not remember someone's name, but we usually know immediately that we have met them before. This is because the brain processes faces in a special area, which is much better at storing them than at storing words.",
   "items": [
    {
     "q": "Mit állítanak a pszichológusok a nevek elfelejtéséről?",
     "o": [
      "Az alacsonyabb intelligencia jele.",
      "Teljesen hétköznapi jelenség.",
      "Csak idősebb korban fordul elő.",
      "Gyógyítható betegség."
     ]
    },
    {
     "q": "Miért nehezebb megjegyezni egy nevet, mint egy tárgy nevét?",
     "o": [
      "Mert a nevek hosszabbak.",
      "Mert a név nem kapcsolódik semmihez, amit már tudunk.",
      "Mert a neveket ritkán halljuk.",
      "Mert a nevek idegen nyelvűek."
     ]
    },
    {
     "q": "Mi a figyelemmel kapcsolatos probléma?",
     "o": [
      "Arra figyelünk, milyen benyomást keltünk.",
      "Túl sok embert ismerünk meg egyszerre.",
      "Zajos helyen mutatkozunk be.",
      "Nem nézünk a másik szemébe."
     ]
    },
    {
     "q": "Melyik NEM szerepel a szakértők tanácsai között?",
     "o": [
      "A név azonnali megismétlése.",
      "Egy kép vagy egy azonos nevű ismerős társítása.",
      "A név leírása egy füzetbe.",
      "A név használata a beszélgetés végén."
     ]
    },
    {
     "q": "Miért emlékszünk jobban az arcokra?",
     "o": [
      "Mert gyakrabban látjuk őket.",
      "Mert az agy egy külön területen dolgozza fel őket.",
      "Mert az arcok színesek.",
      "Mert az arcokat fényképek segítik."
     ]
    }
   ]
  },
  {
   "id": "m1",
   "skill": "mediation",
   "kind": "text",
   "minutes": 25,
   "min": 60,
   "max": 120,
   "lang": "hu",
   "title": "Közvetítés – angolból magyarra",
   "task": "Egy magyar barátod szeretne részt venni egy angliai önkéntes programban, de nem ért jól angolul. Foglald össze neki MAGYARUL (kb. 80–100 szóban) a hirdetés lényegét: mit kell csinálni, mikor, mit kapnak az önkéntesek, és hogyan lehet jelentkezni.\n\nSource text:\n\"Volunteers wanted – Coastal Clean-up Week, 12–18 July. Join our team on the beaches of North Wales and help us remove plastic and other waste from the coastline. No experience is needed, but you must be over 18 and able to walk several kilometres a day. We provide free accommodation in a youth hostel, three meals a day and all the equipment. Travel costs are not covered. To apply, fill in the form on our website by 15 June and tell us in a few sentences why you would like to take part. Places are limited to 40 volunteers.\""
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 15,
   "title": "Hallott szöveg értése – magyar kérdések",
   "instructions": "Hallgasd meg a beszámolót egy új városi kerékpáros programról, és válaszolj a magyar kérdésekre.",
   "script": [
    [
     "Reporter",
     "Six months ago the city introduced a bike-sharing scheme with two hundred electric bicycles. So, has it been a success?"
    ],
    [
     "Reporter",
     "According to the city council, the bikes have been used more than ninety thousand times, which is almost twice as many as they expected. Most journeys are short, under fifteen minutes, and the busiest time is between eight and nine in the morning."
    ],
    [
     "Reporter",
     "Not everyone is happy, however. Some residents complain that the bikes are left on pavements, where they block the way for pedestrians and people with prams."
    ],
    [
     "Reporter",
     "The council has responded by creating fifty special parking zones. From next month, users who leave a bike outside these zones will have to pay a fine of five pounds."
    ],
    [
     "Reporter",
     "There are also plans to extend the scheme to the suburbs next year, but only if the government provides additional funding."
    ]
   ],
   "items": [
    {
     "q": "Hányszor használták a kerékpárokat az első hat hónapban?",
     "o": [
      "Kb. kilencezerszer",
      "Több mint kilencvenezerszer",
      "Kétszázezerszer",
      "Pontosan annyiszor, amennyire számítottak"
     ]
    },
    {
     "q": "Mikor a legnagyobb a forgalom?",
     "o": [
      "Reggel 8 és 9 között",
      "Délben",
      "Este 6 után",
      "Hétvégén"
     ]
    },
    {
     "q": "Mi a lakók fő panasza?",
     "o": [
      "Túl drága a kölcsönzés.",
      "A biciklik akadályozzák a gyalogosokat.",
      "Kevés a kerékpár.",
      "Az elektromos biciklik veszélyesek."
     ]
    },
    {
     "q": "Mi történik a jövő hónaptól?",
     "o": [
      "Megszűnik a program.",
      "Bírságot kell fizetni, ha valaki rossz helyen hagyja a biciklit.",
      "Ingyenes lesz a használat.",
      "Száz új parkolózóna nyílik."
     ]
    },
    {
     "q": "Mitől függ a program bővítése?",
     "o": [
      "A lakók szavazásától",
      "A kormány további támogatásától",
      "Az időjárástól",
      "A bírságokból befolyt pénztől"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 40,
   "min": 180,
   "max": 220,
   "title": "Íráskészség – irányított levél",
   "task": "Your English friend, Sam, is coming to Hungary for the first time next summer and has asked you for advice. Write an email to Sam. Cover ALL of these points: 1) which part of Hungary Sam should visit and why; 2) what kind of food Sam should try; 3) a useful tip about transport or money; 4) suggest meeting up and propose a programme you could do together."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Beszédkészség – szóbeli gyakorlás",
   "prompts": [
    "What kind of job would you like to have in ten years? Why?",
    "How has technology changed the way people in your family communicate?",
    "Compare two ways of spending a holiday: a city break and a week in the mountains. Which would you choose?",
    "You are at a hotel reception. Your room is too noisy and you would like to change it. Talk to the receptionist."
   ]
  }
 ],
 "short": true
};
