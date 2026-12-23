// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2-t3",
 "exam": "ECL",
 "level": "A2",
 "set": 3,
 "full": true,
 "minutes": 105,
 "title": "ECL A2 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 418 szó és 20 kérdés, a hallás 443 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Olvasás 1 – hiányzó részek",
   "instructions": "A szövegből tíz részt kivettünk. Válaszd ki, melyik illik az egyes helyekre. Két válasz felesleges.",
   "text": "A dog on the bus\n\nEvery morning a black dog called Rex gets on the number 8 bus [1]. He is alone. He sits down [2] and looks out. After four stops he gets off [3].\n\nThe first time, the driver was [4]. He asked the passengers, \"Whose dog is this?\" [5]. Now he knows Rex well, and he always says \"Good morning\" [6].\n\nRex lives with Mr Hall, [7]. In the past they went to the park together. Now Mr Hall has a bad leg, and he [8]. One day Rex did not want to wait. He left the house and took the bus [9].\n\nRex plays in the park for two hours and then comes home. He has a bus card [10]. It is a present from the bus company, and there is a photo of him on it.",
   "bank": [
    [
     "A",
     "an old man"
    ],
    [
     "B",
     "without him"
    ],
    [
     "C",
     "Nobody answered"
    ],
    [
     "D",
     "at the big park"
    ],
    [
     "E",
     "next to the window"
    ],
    [
     "F",
     "cannot walk far"
    ],
    [
     "G",
     "around his neck"
    ],
    [
     "H",
     "with a cup of tea"
    ],
    [
     "I",
     "in Seattle Street"
    ],
    [
     "J",
     "to him"
    ],
    [
     "K",
     "when he drives home"
    ],
    [
     "L",
     "very surprised"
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
    },
    {
     "q": "[9]"
    },
    {
     "q": "[10]"
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 18,
   "title": "Olvasás 2 – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "Two weeks in Ireland\n\nDear Grandma and Grandpa,\n\nWe are in Ireland, and it is beautiful here! Everything is green. We are staying on a farm with sheep, horses and three cats. The farmer's name is Sean, and his wife is called Mary. They are very friendly, but Sean speaks so fast that I do not always understand him.\n\nWe arrived last Saturday. Our plane was two hours late, and Mum's suitcase was not there! She had to wear Dad's clothes for two days. On Monday a man brought the suitcase to the farm.\n\nEvery morning we have a big breakfast with eggs, sausages and brown bread. Then I help Sean. I give the horses their food, and I have learned to ride! My horse is white, and she is called Snow. I fell off once, but I was not hurt.\n\nYesterday we went to the sea. It was windy, and nobody was in the water. We walked on the beach and found a lot of shells. Dad lost his hat. The wind took it, and now a fish is wearing it, he says.\n\nIn the evenings we go to the village. There is a small pub with music. An old man plays the violin, and everybody sings and dances. Last night Mum danced with Sean for an hour!\n\nIt rains nearly every day, but only for a short time. We are coming home next Sunday. I have got a present for you. It is something to eat, but I will not tell you what it is.\n\nLove,\nEmma",
   "items": [
    {
     "q": "Where is Emma's family staying?",
     "o": [
      "on a farm",
      "in a hotel",
      "in a pub"
     ]
    },
    {
     "q": "Why does Emma sometimes not understand Sean?",
     "o": [
      "He speaks quickly.",
      "He speaks Irish.",
      "He speaks quietly."
     ]
    },
    {
     "q": "What was the problem on Saturday?",
     "o": [
      "It was raining.",
      "A suitcase was missing.",
      "The plane did not come."
     ]
    },
    {
     "q": "What did Emma's mother wear for two days?",
     "o": [
      "her husband's clothes",
      "new clothes",
      "Mary's clothes"
     ]
    },
    {
     "q": "What do they have for breakfast?",
     "o": [
      "fruit",
      "fish",
      "eggs"
     ]
    },
    {
     "q": "What has Emma learned?",
     "o": [
      "to play the violin",
      "to swim",
      "to ride"
     ]
    },
    {
     "q": "What was the weather like at the sea?",
     "o": [
      "foggy",
      "windy",
      "hot"
     ]
    },
    {
     "q": "What did her father lose?",
     "o": [
      "his shoes",
      "his glasses",
      "his hat"
     ]
    },
    {
     "q": "What can you do in the pub in the evening?",
     "o": [
      "play cards",
      "watch films",
      "dance"
     ]
    },
    {
     "q": "What does Emma have for her grandparents?",
     "o": [
      "some food",
      "a photo",
      "some shells"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 17,
   "title": "Írás 1 – képeslap",
   "min": 45,
   "max": 60,
   "task": "You are on holiday. Write a postcard to your English friend Emma. Write about:\n- where you are and who you are with\n- what you do every day\n- the food or the weather"
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 18,
   "title": "Írás 2 – üzenet",
   "min": 45,
   "max": 60,
   "task": "Your dog or your cat is lost. Write a short text for your neighbours. Write about:\n- what the animal looks like\n- when and where you last saw it\n- how people can contact you"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 1 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Doctor",
     "Good morning, Mr Reed. What's the problem?"
    ],
    [
     "Mr Reed",
     "Good morning, doctor. I've got a terrible headache, and I can't sleep."
    ],
    [
     "Doctor",
     "How long have you had it?"
    ],
    [
     "Mr Reed",
     "Since Wednesday. So it's five days now."
    ],
    [
     "Doctor",
     "Have you got a temperature?"
    ],
    [
     "Mr Reed",
     "No, I haven't. I checked it this morning."
    ],
    [
     "Doctor",
     "Do you drink enough?"
    ],
    [
     "Mr Reed",
     "Well, I drink six or seven cups of coffee a day."
    ],
    [
     "Doctor",
     "That's a lot! And water?"
    ],
    [
     "Mr Reed",
     "Not much. I often forget it."
    ],
    [
     "Doctor",
     "What do you do, Mr Reed?"
    ],
    [
     "Mr Reed",
     "I work with computers. I sit in front of the screen for ten hours a day. We've got a big project at the moment."
    ],
    [
     "Doctor",
     "Do you do any sport?"
    ],
    [
     "Mr Reed",
     "I used to play football, but I haven't got time now."
    ],
    [
     "Doctor",
     "I see. Do you wear glasses?"
    ],
    [
     "Mr Reed",
     "No, never."
    ],
    [
     "Doctor",
     "Can you read the last line on the wall there?"
    ],
    [
     "Mr Reed",
     "Er, no. I can't."
    ],
    [
     "Doctor",
     "I think that you need glasses. Please go to an optician this week."
    ],
    [
     "Mr Reed",
     "Oh! Do I need any medicine?"
    ],
    [
     "Doctor",
     "No. Drink two litres of water a day, and only one cup of coffee, in the morning. And go for a walk every evening, for half an hour."
    ],
    [
     "Mr Reed",
     "Can I take my dog with me?"
    ],
    [
     "Doctor",
     "Of course! What's his name?"
    ],
    [
     "Mr Reed",
     "Coffee."
    ],
    [
     "Doctor",
     "Then you can have two coffees a day. Come back in two weeks, please."
    ]
   ],
   "items": [
    {
     "q": "What is Mr Reed's problem?",
     "o": [
      "His head hurts.",
      "His stomach hurts.",
      "His leg hurts."
     ]
    },
    {
     "q": "When did the problem start?",
     "o": [
      "on Sunday",
      "yesterday",
      "on Wednesday"
     ]
    },
    {
     "q": "What does Mr Reed drink too much of?",
     "o": [
      "tea",
      "water",
      "coffee"
     ]
    },
    {
     "q": "What is his job?",
     "o": [
      "He is a football player.",
      "He works with computers.",
      "He is an optician."
     ]
    },
    {
     "q": "How long does he work every day?",
     "o": [
      "two hours",
      "ten hours",
      "seven hours"
     ]
    },
    {
     "q": "Why does he not do any sport?",
     "o": [
      "He does not like it.",
      "He is ill.",
      "He has no time."
     ]
    },
    {
     "q": "What does he need, in the doctor's opinion?",
     "o": [
      "a holiday",
      "glasses",
      "medicine"
     ]
    },
    {
     "q": "How much coffee can he drink?",
     "o": [
      "no coffee",
      "two litres a day",
      "one cup a day"
     ]
    },
    {
     "q": "What should he do in the evening?",
     "o": [
      "play football",
      "go for a walk",
      "go to bed early"
     ]
    },
    {
     "q": "Who is Coffee?",
     "o": [
      "his dog",
      "his cat",
      "his friend"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – tájékoztató, jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Teacher",
     "Hello, everybody! On Thursday we are going to visit London, and I want to tell you about our plan. Please write down the most important things."
    ],
    [
     "Teacher",
     "We are meeting at seven o'clock in front of the school. Please don't be late, because the bus can't wait. The journey takes two and a half hours."
    ],
    [
     "Teacher",
     "First we are going to the Science Museum. You can see old cars and planes there. You don't have to pay, it's free. We'll stay there until twelve."
    ],
    [
     "Teacher",
     "After that, we'll have lunch in the park. Please bring your own food. You can buy drinks there, but they are expensive."
    ],
    [
     "Teacher",
     "In the afternoon we are going to take a boat on the river. From the boat, you can see many famous buildings. The boat trip costs eight pounds. Please give me the money before Wednesday."
    ],
    [
     "Teacher",
     "At four o'clock you'll have one hour for shopping. You must stay in groups of three. Nobody walks around alone!"
    ],
    [
     "Teacher",
     "What do you need? Good shoes, an umbrella and a pen. We've got some questions for you to answer in the museum. The group with the best answers gets a big box of chocolates."
    ],
    [
     "Teacher",
     "The bus back leaves at half past five from the bridge. We'll be home at about eight. If you have a problem in London, call me. My number is on this blue paper. Everybody, take one, please."
    ]
   ],
   "items": [
    {
     "q": "On which day is the trip?"
    },
    {
     "q": "Where do the students meet?"
    },
    {
     "q": "What can you see in the museum?"
    },
    {
     "q": "How long will they stay in the museum?"
    },
    {
     "q": "Where are they going to have lunch?"
    },
    {
     "q": "How much is the boat trip?"
    },
    {
     "q": "How many students must there be in a group?"
    },
    {
     "q": "What can the best group win?"
    },
    {
     "q": "What time does the bus leave London?"
    },
    {
     "q": "What colour is the paper with the phone number?"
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
    "Can you spell your name, please? Where are you from?",
    "Have you got a pet? Do you like animals?",
    "Where did you go on your last holiday?",
    "Look at a picture of a man and a doctor. What are they talking about?",
    "You want to meet a friend at the weekend. I am your friend. Phone me and make a plan."
   ]
  }
 ]
};
