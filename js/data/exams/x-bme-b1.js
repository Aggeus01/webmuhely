// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1",
 "exam": "BME",
 "level": "B1",
 "minutes": 120,
 "title": "BME B1 – rövid próba (kétnyelvű)",
 "intro": "Olvasás, rövid fordítás magyarról angolra, hallás, levél és szóbeli gyakorlás, B1 szinten.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 15,
   "title": "Olvasás – igaz, hamis, nincs benne",
   "instructions": "Igaz (True), hamis (False), vagy nem derül ki (Not stated)?",
   "text": "A new life on the farm\n\nTwo years ago, Lisa and Mark Taylor left their jobs in London and bought a small farm in Wales. Lisa was a teacher and Mark worked in a bank. \"We wanted a quieter life,\" says Lisa, \"and we wanted our children to grow up close to nature.\"\n\nLife on the farm is not easy. They get up at five every morning to feed the animals: twenty sheep, a few goats and lots of chickens. They also grow vegetables, which they sell at the local market every Saturday.\n\nThe children love their new home. They walk to a small village school, where there are only thirty pupils. \"In London we spent hours in traffic,\" says Mark. \"Now we spend that time together.\"",
   "items": [
    {
     "q": "Lisa and Mark moved to the farm two years ago.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Mark was a teacher in London.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "They have more than a hundred sheep.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "They sell vegetables every Saturday.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "The children go to school by bus.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "The family wants to return to London one day.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "skill": "use",
   "kind": "gap",
   "minutes": 12,
   "title": "Nyelvhelyesség – egy szó a hiányba",
   "instructions": "Írj egy-egy szót a hiányokba.",
   "items": [
    {
     "q": "I have been learning English ___ three years."
    },
    {
     "q": "My sister is two years older ___ me."
    },
    {
     "q": "We stayed at home ___ it was raining."
    },
    {
     "q": "Have you ___ been to Scotland?"
    },
    {
     "q": "This is the man ___ helped me yesterday."
    },
    {
     "q": "If it is sunny tomorrow, we ___ go to the beach."
    }
   ]
  },
  {
   "id": "t1",
   "skill": "mediation",
   "kind": "text",
   "minutes": 20,
   "min": 50,
   "max": 120,
   "lang": "hu",
   "title": "Közvetítés – angolról magyarra",
   "task": "Magyar barátod nem tud angolul. Írd le neki magyarul az alábbi üzenet minden fontos információját:\n\n“Dear guests, the swimming pool will be closed on Thursday morning because we are cleaning it. It will open again at 2 p.m. If you want to swim in the morning, you can use the pool of the Park Hotel, which is only five minutes away on foot. Just show your room key there, and you will not have to pay. Children under twelve can only go with an adult. We are sorry for the problem. This evening there is free cake and coffee in the garden for everybody from six o'clock.”"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás – jegyzet kiegészítése",
   "instructions": "Hallgasd meg a bejelentést, és egészítsd ki a jegyzetet.",
   "script": [
    [
     "Announcer",
     "Attention please. The train to Manchester, which was due to leave at ten fifteen, is now delayed by twenty minutes."
    ],
    [
     "Announcer",
     "It will leave from platform four, not platform two. Passengers for Manchester, please go to platform four."
    ],
    [
     "Announcer",
     "There is a cafe on platform one, and hot drinks are half price for passengers on this train. We are sorry for the delay."
    ]
   ],
   "items": [
    {
     "q": "Destination: ___"
    },
    {
     "q": "Delay: ___ minutes"
    },
    {
     "q": "New platform: ___"
    },
    {
     "q": "The cafe is on platform ___"
    },
    {
     "q": "Hot drinks are ___ price."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 30,
   "min": 100,
   "max": 120,
   "title": "Írás – levél",
   "task": "You stayed at a small hotel last weekend and you left your mobile phone charger in the room. Write an email to the hotel. Say when you stayed and in which room, describe the charger, and ask them to send it to you. Offer to pay for the post."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "How do you usually travel to work or school?",
    "What did you do last weekend?",
    "You want to join a gym. Ask about the opening hours and the price.",
    "Do you like living in a city or in the country? Why?"
   ]
  }
 ],
 "short": true
};
