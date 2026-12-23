// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-b2",
 "exam": "LanguageCert",
 "level": "B2",
 "minutes": 140,
 "title": "LanguageCert B2 – rövid próba",
 "intro": "Négy rész: hallás, két olvasás, írás, és a végén szóbeli gyakorlás. A hallott szöveget legfeljebb kétszer hallgathatod meg.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 15,
   "title": "Listening – rádióinterjú",
   "instructions": "Hallgasd meg az interjút egy városi méhészről, és válaszd ki a helyes választ.",
   "script": [
    [
     "Host",
     "Welcome back. My guest today keeps bees on the roof of a hotel in the city centre. Laura, how did that start?"
    ],
    [
     "Laura",
     "Quite by accident, really. I was working in the hotel kitchen, and the manager wanted honey that was produced locally. Nobody else volunteered, so I said I would give it a try."
    ],
    [
     "Host",
     "Had you ever kept bees before?"
    ],
    [
     "Laura",
     "Never. My grandfather had a few hives in the countryside, but I was only a child then, and I mostly remember being afraid of being stung. So I did a weekend course and read everything I could find."
    ],
    [
     "Host",
     "People are often surprised that bees can survive in a city."
    ],
    [
     "Laura",
     "They are, but cities can actually be better than farmland. Parks, gardens and balconies are full of different flowers, and there are fewer chemicals than on large farms. The biggest problem for us is not pollution, it is the wind on the roof. We had to build a wooden wall to protect the hives."
    ],
    [
     "Host",
     "And how much honey do you get?"
    ],
    [
     "Laura",
     "In a good year about sixty kilos. That is enough for the breakfast buffet, but not enough to sell. Guests love it, though. Some of them ask to visit the roof, and on Fridays I take small groups up there."
    ],
    [
     "Host",
     "What would you say to someone who would like to start?"
    ],
    [
     "Laura",
     "Join a local beekeepers club before you buy anything. Bees need regular attention, especially in spring, and it helps to have experienced people you can call when something goes wrong."
    ]
   ],
   "items": [
    {
     "q": "How did Laura become a beekeeper?",
     "o": [
      "She had planned it for years.",
      "She offered to do it when nobody else wanted to.",
      "The hotel hired her as a beekeeper.",
      "Her grandfather asked her to continue his work."
     ]
    },
    {
     "q": "What does Laura remember about her grandfather's bees?",
     "o": [
      "She was frightened of them.",
      "She helped him collect honey.",
      "They lived in the city.",
      "She attended a course with him."
     ]
    },
    {
     "q": "According to Laura, cities can be good for bees because…",
     "o": [
      "there is less wind.",
      "the air is cleaner than in the country.",
      "there is a wide variety of plants.",
      "beekeepers there are more experienced."
     ]
    },
    {
     "q": "What was the main difficulty on the roof?",
     "o": [
      "Pollution from traffic.",
      "Strong wind.",
      "Lack of water.",
      "Noise from the hotel."
     ]
    },
    {
     "q": "What happens to the honey?",
     "o": [
      "It is sold in the hotel shop.",
      "It is given to local schools.",
      "It is served to hotel guests.",
      "It is sent to other hotels."
     ]
    },
    {
     "q": "What is Laura's advice for beginners?",
     "o": [
      "Buy good equipment first.",
      "Start in spring.",
      "Get help from an experienced group.",
      "Keep only one hive."
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 20,
   "title": "Reading – hiányzó mondatok",
   "instructions": "Öt mondat hiányzik a szövegből. Válaszd ki, melyik mondat (A–F) melyik helyre illik. Egy mondat felesleges.",
   "text": "The return of the night train\n\nFor a few decades, night trains in Europe seemed to belong to the past. Cheap flights were faster, and many railway companies closed their sleeper services because they were losing money. [1]\n\nToday, however, the picture is very different. New routes connect cities such as Vienna, Amsterdam, Paris and Prague, and tickets for popular dates sell out weeks in advance. [2] A flight may take only two hours, but when you add the journey to the airport, security checks and waiting time, the difference becomes much smaller.\n\nEnvironmental concerns also play an important part. [3] For people who want to travel responsibly, this makes the train an attractive choice, even if it is not always the cheapest one.\n\nOf course, the experience is not perfect. Old carriages can be noisy, and sharing a compartment with strangers is not everyone's idea of a relaxing evening. [4] Some companies now offer small private cabins with a shower, which are much closer to a hotel room than to a traditional sleeper.\n\nWhether night trains will stay popular depends largely on prices and on investment in new carriages. [5] For now, though, many travellers are rediscovering the pleasure of falling asleep in one country and waking up in another.",
   "bank": [
    [
     "A",
     "A train journey produces far less carbon dioxide per passenger than the same trip by plane."
    ],
    [
     "B",
     "Passengers also point out that a night on the train saves them the cost of a hotel."
    ],
    [
     "C",
     "Operators are aware of these problems and are trying to improve comfort."
    ],
    [
     "D",
     "By the early 2010s, only a handful of international routes were left."
    ],
    [
     "E",
     "If governments support the railways, the network could grow considerably."
    ],
    [
     "F",
     "Most of the trains were built in the last two years."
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
   "title": "Reading – kinek a véleménye?",
   "instructions": "Négy ember ír az önkéntes munkájáról. Melyik személyre (A–D) igaz az állítás? Egy betű többször is szerepelhet.",
   "text": "A – Marta\nI spend every Saturday morning at an animal shelter. At first I only walked the dogs, but now I also help new owners choose the right pet. It can be sad when an animal stays with us for months, but the day it finally goes home makes everything worth it.\n\nB – Daniel\nI teach basic computer skills to older people at our local library. Some of my students had never sent an email before. I have learned a lot from them too, especially patience. I started because my company encourages employees to volunteer, but I would do it anyway now.\n\nC – Sophie\nI volunteer at a music festival every summer. The work is hard, with long shifts and very little sleep, but I get to see the concerts for free and I have made friends from all over the country. It is not exactly charity, but the festival could not happen without us.\n\nD – Tom\nI help at a food bank twice a month. We collect food that supermarkets would throw away and give it to families who need it. What shocked me most was how many working people come to us. It has completely changed the way I think about poverty.",
   "bank": [
    [
     "A",
     "Marta"
    ],
    [
     "B",
     "Daniel"
    ],
    [
     "C",
     "Sophie"
    ],
    [
     "D",
     "Tom"
    ]
   ],
   "items": [
    {
     "q": "This person admits that their work is not really helping people in need."
    },
    {
     "q": "This person's employer supports volunteering."
    },
    {
     "q": "This person's opinion about a social problem has changed."
    },
    {
     "q": "This person's role has grown over time."
    },
    {
     "q": "This person mentions physical tiredness."
    },
    {
     "q": "This person says they have developed a personal quality."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 30,
   "min": 100,
   "max": 150,
   "title": "Writing 1 – hivatalos e-mail",
   "task": "You work for a company that is planning to introduce a four-day working week as a trial. Your manager has asked employees for their opinion. Write an email to your manager: say whether you support the idea, explain how it could affect your work, and suggest one way to make the trial successful."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 40,
   "min": 150,
   "max": 200,
   "title": "Writing 2 – baráti levél",
   "task": "Your English friend Alex has written to say that they want to learn a new skill this year but cannot decide what. Write a letter to Alex: 1) tell them about a skill you learned and how it helped you; 2) say how you learned it; 3) give Alex advice about choosing; 4) suggest something you could learn together."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "Tell me about the place where you live. What do you like about it?",
    "How do you usually spend your free time during the week?",
    "Your friend wants to start a new hobby but does not know what to choose. Give them some advice.",
    "Some people say that we spend too much time on our phones. What is your opinion?",
    "Should cities do more to encourage people to cycle? Why or why not?"
   ]
  }
 ],
 "short": true
};
