// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1-t1",
 "exam": "BME",
 "level": "B1",
 "set": 1,
 "full": true,
 "minutes": 145,
 "title": "BME B1 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 617 szó és 15 kérdés, a hallás 523 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 18,
   "title": "Reading 1 – ki melyiket választja?",
   "instructions": "Öt ember programot keres. Válaszd ki mindenkinek a megfelelő ajánlatot (A–E). Ha egyik sem jó, válaszd az X-et.",
   "text": "A. Castle by candlelight. Walk through the old castle at night with a guide in historical clothes. She will tell you about ghosts, secret doors and unhappy queens. The tour lasts ninety minutes and there are a lot of stairs. For adults and children over ten. Every Friday at 9 p.m., 12 euros.\n\nB. City by boat. Sit back and see the most beautiful buildings from the river. Our boat has a roof and big windows, so the weather does not matter. There is a lift for wheelchairs. Coffee and cake are included in the price. Daily at 2 p.m. and 4 p.m., 18 euros.\n\nC. Taste the market. We visit eight stalls in the old market hall and try cheese, sausages, pickles and home-made sweets. You will meet the sellers and learn a simple recipe. Please come hungry! Saturday mornings only, 25 euros. We are sorry, but we cannot offer vegetarian food.\n\nD. Bike and swim. We cycle twenty kilometres through the forest to a small lake, where we have a picnic and a swim. The path is flat and easy. Bikes and helmets are free. Children must be at least twelve. Sundays from 9 a.m. to 4 p.m., 15 euros.\n\nE. Free walking tour. Our guides are students who love their city. They will show you the street art, the cheapest cafés and the best place to watch the sunset. The tour is free, but you can give the guide something at the end. Every day at 5 p.m., in English and Spanish.",
   "bank": [
    [
     "A",
     "Castle by candlelight"
    ],
    [
     "B",
     "City by boat"
    ],
    [
     "C",
     "Taste the market"
    ],
    [
     "D",
     "Bike and swim"
    ],
    [
     "E",
     "Free walking tour"
    ],
    [
     "X",
     "egyik sem jó"
    ]
   ],
   "items": [
    {
     "q": "Anna is a student, and she has almost no money left. She wants to see parts of the city that are not in every guidebook."
    },
    {
     "q": "Mr and Mrs Klein are over eighty. He uses a wheelchair. They would like to see the famous sights, but it may rain."
    },
    {
     "q": "Leo loves food, but he has not eaten any meat for five years. On Saturday, he would like to go on a tour with something to eat."
    },
    {
     "q": "The Rossi family has a son of fourteen who hates museums. They want to do some sport together at the weekend."
    },
    {
     "q": "Julia works during the day and is only free on Friday evening. She likes history and scary stories."
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "gap",
   "minutes": 27,
   "title": "Reading – rövid válaszok",
   "instructions": "Olvasd el a szöveget, és válaszolj a kérdésekre. Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.",
   "text": "The bread that travels\n\nIn 1995, Ruth Weber, a baker's daughter from a village near Freiburg, went to New Zealand for a year. She was twenty, and she wanted to work on a sheep farm. In her suitcase there was a small glass with something grey in it. It was her grandmother's sourdough. \"Do not forget to feed it,\" her grandmother had said.\n\nAt the airport in Auckland, an officer opened the suitcase and asked what it was. Ruth's English was not good. \"It is alive,\" she said. \"It is from my family.\" It took her two hours to explain, and in the end she had to bake a loaf for the officer. She was only allowed to take the glass with her because he liked the bread so much.\n\nOn the farm there was only white toast. Ruth began to bake on Sundays. First the farmer's family ate her bread, then the neighbours, and after three months she was baking sixty loaves a week. She did not go home after a year. She married the farmer's son, Tim, and they opened a bakery in an old post office.\n\nRuth gave some of her sourdough to everybody who asked for it. She only had one condition. They had to send her a postcard and tell her where it was living now. The cards are hanging on the wall of the shop. There are more than nine hundred of them, from forty countries. One of them came from a research station in Antarctica.\n\nIn 2015, there was a fire in the bakery. Nobody was hurt, but everything was lost, also the glass with the sourdough. It had been in the family for over a hundred years. Ruth cried for two days. Then the doorbell rang. The officer from the airport was standing there. He was retired now, and he had a glass in his hand. He had been feeding it for twenty years.\n\nToday, Ruth's daughter Lena works in the new bakery. Next year she wants to go to Freiburg to see her great-grandmother's village. She already knows what she is going to put into her suitcase.",
   "items": [
    {
     "q": "What was the job of Ruth's father or mother?"
    },
    {
     "q": "Where did Ruth want to work in New Zealand?"
    },
    {
     "q": "What did she have in her suitcase?"
    },
    {
     "q": "What did she have to bake for the officer?"
    },
    {
     "q": "On which day did she bake on the farm?"
    },
    {
     "q": "Where was her first bakery?"
    },
    {
     "q": "What did people have to send her?"
    },
    {
     "q": "What happened in the bakery in 2015?"
    },
    {
     "q": "Who brought back the sourdough?"
    },
    {
     "q": "Where does Lena want to go next year?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 33,
   "title": "Writing 1 – baráti levél",
   "min": 90,
   "max": 110,
   "task": "Your English friend Anna is coming to your town for a weekend. She does not have much money. Write a letter to her. Write about:\n– how she can get from the station to your home,\n– what you can do together for little money,\n– what kind of food she should try,\n– what clothes she should bring."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 27,
   "title": "Writing 2 – vélemény az interneten",
   "min": 80,
   "max": 90,
   "task": "Last weekend you went on the tour \"City by boat\". Write a review for the website. Say when and with whom you went, what you liked, what was not so good, and for whom you would recommend it."
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 12,
   "title": "Listening 1 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello, and thank you for calling the Lakeside Campsite. We're open from the first of April to the end of October. At the moment, our office is closed. You can reach us every day between nine and six."
    ],
    [
     "Speaker",
     "We've got a hundred and twenty places for tents and caravans. A place for one night costs twenty-two euros, and that includes the showers and the electricity. Children under six are free. You can bring your dog, but please keep it on a lead."
    ],
    [
     "Speaker",
     "If you don't have a tent, you can also rent one of our wooden houses. There are eight of them, and they've got a small kitchen, but no bathroom. In July and August, you have to stay for at least three nights."
    ],
    [
     "Speaker",
     "Our beach is only for guests. You can rent a boat or a surfboard there. A boat's ten euros an hour. The restaurant opens at noon, and on Wednesday evenings there's a fish barbecue. You should book a table for that."
    ],
    [
     "Speaker",
     "Please remember that you mustn't make a fire at your tent. There's a place for that behind the tennis court. After ten in the evening, we'd like it to be quiet."
    ],
    [
     "Speaker",
     "How do you get here? If you come by train, get off at Lindau and take bus number seven. It stops right at the entrance. If you come by car, please follow the green signs, because the navigation will send you into the lake. That really happened last summer. Everybody was fine, only the car wasn't. If you'd like to leave a message, please speak after the tone."
    ]
   ],
   "items": [
    {
     "q": "The campsite is open until the end of ___."
    },
    {
     "q": "A place for one night costs ___ euros."
    },
    {
     "q": "Children under ___ do not have to pay."
    },
    {
     "q": "The wooden houses do not have a ___."
    },
    {
     "q": "In summer, people have to stay in the houses for at least ___ nights."
    },
    {
     "q": "You can rent a surfboard or a ___ at the beach."
    },
    {
     "q": "There is a fish barbecue on ___ evenings."
    },
    {
     "q": "You can make a fire behind the ___."
    },
    {
     "q": "People who come by train have to take bus number ___."
    },
    {
     "q": "Drivers should follow the ___ signs."
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 13,
   "title": "Listening 2 – interjú",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "Hello, Maya! You're twenty-three, and you live with two old ladies. How did that happen?"
    ],
    [
     "Maya",
     "I came to Vienna to study music. All the rooms were too expensive, or they didn't want a trumpet in the house. Then I saw a note at the university. \"Room for a student, no rent, noise welcome.\""
    ],
    [
     "Presenter",
     "No rent? What's the catch?"
    ],
    [
     "Maya",
     "I have to help them, twelve hours a week. I do the shopping, I carry things, and I explain the computer to them. Greta's eighty-six, and her sister Hilde is eighty-three."
    ],
    [
     "Presenter",
     "And they don't mind the trumpet?"
    ],
    [
     "Maya",
     "Greta was a dancer, and she loves it. Hilde can't hear very well. She takes out her hearing aid when I practise."
    ],
    [
     "Presenter",
     "What have you learned from them?"
    ],
    [
     "Maya",
     "To play cards for money! And to cook. When I moved in, I only ate noodles. Hilde said that a dog lived better than me."
    ],
    [
     "Presenter",
     "Do you ever argue?"
    ],
    [
     "Maya",
     "About the television. They like crime films, and they watch them very loudly. And I once came home at four in the morning, and Greta was sitting in the kitchen. I thought that she'd be angry. She wanted to know if he was nice."
    ],
    [
     "Presenter",
     "What do your friends think?"
    ],
    [
     "Maya",
     "At first they felt sorry for me. Now they all want to come for dinner on Sundays. We need more chairs."
    ],
    [
     "Presenter",
     "What'll happen when you finish your studies?"
    ],
    [
     "Maya",
     "I'll be done next summer. We don't talk about it. But last week there was a new note on the kitchen table. \"Room for a trumpet player, no time limit.\""
    ]
   ],
   "items": [
    {
     "q": "Why did Maya move to Vienna?",
     "o": [
      "to study",
      "to work",
      "to look after her family"
     ]
    },
    {
     "q": "Where did she find the room?",
     "o": [
      "on a note at the university",
      "in a newspaper",
      "through a friend"
     ]
    },
    {
     "q": "What does she do instead of paying rent?",
     "o": [
      "She gives music lessons.",
      "She cleans the university.",
      "She helps the sisters."
     ]
    },
    {
     "q": "What was Greta's job?",
     "o": [
      "a cook",
      "a musician",
      "a dancer"
     ]
    },
    {
     "q": "What does Hilde do when Maya plays?",
     "o": [
      "She leaves the house.",
      "She sings.",
      "She takes out her hearing aid."
     ]
    },
    {
     "q": "What did Maya eat before?",
     "o": [
      "nothing warm",
      "only noodles",
      "only dog food"
     ]
    },
    {
     "q": "What do they argue about?",
     "o": [
      "the shopping",
      "the television",
      "the trumpet"
     ]
    },
    {
     "q": "What was Greta interested in when Maya came home late?",
     "o": [
      "the concert",
      "the time",
      "the man whom Maya had met"
     ]
    },
    {
     "q": "What do Maya's friends do now?",
     "o": [
      "They look for rooms like this.",
      "They come to eat on Sundays.",
      "They feel sorry for her."
     ]
    },
    {
     "q": "What does the last note mean?",
     "o": [
      "Maya can stay as long as she likes.",
      "Maya has to leave soon.",
      "The sisters are looking for somebody else."
     ]
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Introduce yourself. Talk about your family, your work or your studies.",
    "What do you do at weekends? Talk about a typical Sunday.",
    "Picture: imagine a photo of a young woman and two old ladies who are playing cards. Describe it.",
    "Situation: you would like to rent a wooden house at a campsite. I work in the office. Ask me what you want to know.",
    "What is good and what is difficult about living together with older people?"
   ]
  }
 ]
};
