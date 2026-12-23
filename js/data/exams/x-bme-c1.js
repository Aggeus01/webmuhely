// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-c1",
 "exam": "BME",
 "level": "C1",
 "minutes": 180,
 "title": "BME C1 – rövid próba (kétnyelvű)",
 "intro": "Olvasás, nyelvhelyesség, fordítás magyarról angolra, hallás, hivatalos levél és szóbeli gyakorlás, C1 szinten.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 25,
   "title": "Olvasás – igaz, hamis, nincs benne",
   "instructions": "Igaz (True), hamis (False), vagy nem derül ki (Not stated)?",
   "text": "Sleep: the most underrated performance enhancer\n\nAthletes spend fortunes on equipment, nutrition and coaching, yet many neglect the one thing that is free: sleep. Research conducted with university basketball players found that when they extended their sleep to around ten hours a night for several weeks, their sprint times improved and their shooting accuracy rose by roughly nine percent.\n\nThe benefits are not limited to sport. Sleep plays a central role in consolidating memory, which is why students who stay up all night before an exam often perform worse than those who revise less but sleep well. Chronic sleep deprivation has also been linked to a weakened immune system and an increased risk of heart disease.\n\nDespite this, surveys suggest that a third of adults in many developed countries regularly sleep less than the recommended seven hours. Long working hours are part of the explanation, but so are smartphones: the light from screens delays the release of melatonin, the hormone that signals to the body that it is time to sleep.\n\nSleep specialists recommend a consistent bedtime, a cool and dark bedroom, and at least an hour without screens before going to bed – advice that is simple to give, but surprisingly difficult to follow.",
   "items": [
    {
     "q": "The basketball players slept about ten hours a night during the study.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Their shooting accuracy improved by about nineteen percent.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Students who sleep well before exams may do better than those who study all night.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "The players were also given a special diet.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Around a third of adults in many developed countries sleep less than recommended.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Screen light speeds up the release of melatonin.",
     "o": [
      "True",
      "False",
      "Not stated"
     ]
    },
    {
     "q": "Experts say their advice is easy to put into practice.",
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
   "minutes": 15,
   "title": "Nyelvhelyesség – egy szó a hiányba",
   "instructions": "Írj egy-egy szót a hiányokba.",
   "items": [
    {
     "q": "Not ___ did he arrive late, but he also forgot the documents."
    },
    {
     "q": "Had I known about the strike, I ___ have taken a taxi."
    },
    {
     "q": "She is said ___ have been one of the best pianists of her generation."
    },
    {
     "q": "It is high time we ___ something about the problem."
    },
    {
     "q": "The project was a success, ___ the lack of funding."
    },
    {
     "q": "Hardly ___ we sat down when the fire alarm went off."
    },
    {
     "q": "You can borrow my car ___ long as you return it by Friday."
    },
    {
     "q": "The report, ___ was published yesterday, has caused controversy."
    }
   ]
  },
  {
   "id": "t1",
   "skill": "translation",
   "kind": "text",
   "minutes": 40,
   "min": 90,
   "max": 200,
   "title": "Fordítás – magyarról angolra",
   "task": "Fordítsd le angolra az alábbi szöveget:\n\n„Egy friss felmérés szerint a magyar fiatalok több mint fele el tudná képzelni, hogy néhány évig külföldön dolgozzon. A legtöbben a jobb fizetést és a nyelvtanulás lehetőségét említették okként, de sokakat a szakmai tapasztalatszerzés is vonz. Ugyanakkor a megkérdezettek kétharmada azt mondta, hogy hosszú távon Magyarországon szeretne élni, a család és a barátok közelében. A szakértők szerint a munkáltatóknak érdemes lenne rugalmasabb munkafeltételekkel és szakmai fejlődési lehetőségekkel itthon tartaniuk a tehetséges fiatalokat.”"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 15,
   "title": "Hallás – jegyzet kiegészítése",
   "instructions": "Egy egyetemi tájékoztatót hallasz. Egészítsd ki a jegyzetet egy-két szóval vagy számmal.",
   "script": [
    [
     "Speaker",
     "Welcome to the information session on our international exchange programme. This year we can offer places at twenty-four partner universities in fifteen countries."
    ],
    [
     "Speaker",
     "To be eligible, you must have completed at least two semesters and have an average grade of four or above. You will also need a language certificate at B2 level or higher."
    ],
    [
     "Speaker",
     "The application deadline is the fifteenth of March. Applications must be submitted online, together with a motivation letter of no more than one page."
    ],
    [
     "Speaker",
     "Successful applicants will receive a monthly grant, the amount of which depends on the cost of living in the host country. Interviews will be held in the first week of April."
    ]
   ],
   "items": [
    {
     "q": "Number of partner universities: ___"
    },
    {
     "q": "Minimum completed semesters: ___"
    },
    {
     "q": "Required language level: ___ or higher"
    },
    {
     "q": "Deadline: 15th of ___"
    },
    {
     "q": "Motivation letter: maximum one ___"
    },
    {
     "q": "The grant depends on the cost of ___ in the host country."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 45,
   "min": 200,
   "max": 250,
   "title": "Írás – hivatalos levél",
   "task": "You attended a professional training course that was very different from its description (the trainer was replaced, half of the topics were missing, and the materials were outdated). Write a formal letter to the training company. Describe the discrepancies, explain the consequences for you and your employer, and state clearly what remedy you expect."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "How has your attitude to work or study changed over the years?",
    "Should governments be allowed to tax unhealthy food? Argue your position.",
    "Your team has missed an important deadline. Explain to your manager what happened and how you will prevent it in future.",
    "Compare the advantages of living abroad with those of staying in your home country."
   ]
  }
 ],
 "short": true
};
