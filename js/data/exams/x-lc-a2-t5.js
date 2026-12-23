// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a2-t5",
 "exam": "LanguageCert",
 "level": "A2",
 "set": 5,
 "full": true,
 "minutes": 109,
 "title": "LanguageCert A2 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 805 szó és 26 kérdés, a hallás 639 szó és 26 kérdés.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 5,
   "title": "Listening 1 – befejezetlen beszélgetések",
   "instructions": "Hét rövid beszélgetést hallasz. Melyik mondat folytatja a legjobban?",
   "script": [
    [
     "Narrator",
     "One."
    ],
    [
     "Man",
     "How much is this cap?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "I'm really tired today."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "Do you mind if I smoke here?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "Where shall we meet?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "Thank you for helping me with the garden."
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "What's your brother doing at the moment?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Man",
     "Have you finished your lunch?"
    ]
   ],
   "items": [
    {
     "q": "One. The woman says:",
     "o": [
      "There are nine of them.",
      "It's a medium.",
      "It's nine pounds ninety."
     ]
    },
    {
     "q": "Two. The man says:",
     "o": [
      "I'm fine, thanks.",
      "You should go to bed early.",
      "Yes, it's Tuesday."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "No, I've never smoked.",
      "Yes, it's very hot.",
      "Sorry, but it isn't allowed."
     ]
    },
    {
     "q": "Four. The man says:",
     "o": [
      "At five o'clock.",
      "In front of the theatre.",
      "With my sister."
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "You're welcome.",
      "Yes, please.",
      "It's behind the house."
     ]
    },
    {
     "q": "Six. The man says:",
     "o": [
      "He's repairing his bike.",
      "He plays football on Sundays.",
      "He's an engineer."
     ]
    },
    {
     "q": "Seven. The woman says:",
     "o": [
      "It was at one o'clock.",
      "Not yet. Give me five minutes.",
      "Yes, I'm very hungry."
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 5,
   "title": "Listening 2 – hét rövid helyzet",
   "instructions": "Hét rövid beszélgetést hallasz. Válaszd ki a helyes választ.",
   "script": [
    [
     "Narrator",
     "One. What does the man order?"
    ],
    [
     "Man",
     "A cheese sandwich, please."
    ],
    [
     "Woman",
     "I'm sorry, we've only got ham or egg."
    ],
    [
     "Man",
     "I don't eat meat, so egg, please."
    ],
    [
     "Narrator",
     "Two. Where was the man born?"
    ],
    [
     "Woman",
     "Are you Scottish, Alan?"
    ],
    [
     "Man",
     "Well, I've lived in Scotland for thirty years, but I was born in Ireland. My wife's from England."
    ],
    [
     "Narrator",
     "Three. What is the woman doing?"
    ],
    [
     "Man",
     "Are you cooking dinner?"
    ],
    [
     "Woman",
     "No, I'm writing a letter to the bank. I'll cook when I've finished."
    ],
    [
     "Narrator",
     "Four. What do they need for the salad?"
    ],
    [
     "Woman",
     "We've got tomatoes, an onion and some oil. We only need a cucumber."
    ],
    [
     "Man",
     "I'll get one."
    ],
    [
     "Narrator",
     "Five. How many people are coming to dinner?"
    ],
    [
     "Man",
     "So it's you, me, your parents and Uncle Bill?"
    ],
    [
     "Woman",
     "Uncle Bill can't come. But my sister's coming with her husband."
    ],
    [
     "Man",
     "So we're six."
    ],
    [
     "Narrator",
     "Six. What sport does the woman do now?"
    ],
    [
     "Man",
     "Do you still play tennis?"
    ],
    [
     "Woman",
     "No, my arm hurts. I used to run, too, but now I only swim."
    ],
    [
     "Narrator",
     "Seven. When does the shop open?"
    ],
    [
     "Woman",
     "It's a quarter to nine, and the shop's still closed."
    ],
    [
     "Man",
     "Look at the sign. It opens in fifteen minutes."
    ]
   ],
   "items": [
    {
     "q": "1. What does the man order?",
     "o": [
      "a ham sandwich",
      "a cheese sandwich",
      "an egg sandwich"
     ]
    },
    {
     "q": "2. Where was the man born?",
     "o": [
      "in England",
      "in Scotland",
      "in Ireland"
     ]
    },
    {
     "q": "3. What is the woman doing?",
     "o": [
      "cooking",
      "paying at the bank",
      "writing"
     ]
    },
    {
     "q": "4. What do they need for the salad?",
     "o": [
      "a cucumber",
      "an onion",
      "tomatoes"
     ]
    },
    {
     "q": "5. How many people will there be at dinner?",
     "o": [
      "five",
      "six",
      "seven"
     ]
    },
    {
     "q": "6. What sport does the woman do now?",
     "o": [
      "running",
      "swimming",
      "tennis"
     ]
    },
    {
     "q": "7. When does the shop open?",
     "o": [
      "at 9.00",
      "at 9.15",
      "at 8.45"
     ]
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "choice",
   "minutes": 5,
   "title": "Listening 3 – három beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "Conversation one."
    ],
    [
     "Woman",
     "Good afternoon. My computer doesn't work. The screen's black."
    ],
    [
     "Man",
     "Did you drop it?"
    ],
    [
     "Woman",
     "No. My son was drinking juice, and then there was juice on the computer."
    ],
    [
     "Man",
     "I see. I'll look at it tonight. Can you come back tomorrow at five?"
    ],
    [
     "Woman",
     "Yes, thank you. All my photos are on it!"
    ],
    [
     "Man",
     "Don't worry. We can usually save the photos."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "Hello, Emma! I haven't seen you at the gym for weeks."
    ],
    [
     "Woman",
     "I go in the mornings now. I've got a new job, and I start at two in the afternoon."
    ],
    [
     "Man",
     "What do you do?"
    ],
    [
     "Woman",
     "I look after animals at the zoo. Yesterday a camel ate my hat!"
    ],
    [
     "Man",
     "I hope that they gave you a new one."
    ],
    [
     "Woman",
     "They did. They give everybody a new one. It happens every week!"
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Excuse me, is this your dog?"
    ],
    [
     "Man",
     "No. I thought that he was with you!"
    ],
    [
     "Woman",
     "He's got no name on his collar. And he looks hungry."
    ],
    [
     "Man",
     "I've got half a sandwich here. Come on, boy! And now I'll call the police."
    ],
    [
     "Woman",
     "Wait. There's a boy over there, and he's calling somebody."
    ],
    [
     "Man",
     "You're right. And look, the dog's running to him!"
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What happened to the computer?",
     "o": [
      "Somebody took it.",
      "It got wet.",
      "It fell down."
     ]
    },
    {
     "q": "Conversation 1: What is the woman worried about?",
     "o": [
      "the price",
      "her son",
      "her photos"
     ]
    },
    {
     "q": "Conversation 2: When does Emma start work?",
     "o": [
      "at night",
      "in the afternoon",
      "in the morning"
     ]
    },
    {
     "q": "Conversation 2: What happened to Emma's hat?",
     "o": [
      "She lost it at the gym.",
      "She gave it away.",
      "An animal ate it."
     ]
    },
    {
     "q": "Conversation 3: What does the man give the dog?",
     "o": [
      "a name",
      "food",
      "water"
     ]
    },
    {
     "q": "Conversation 3: Who does the dog probably belong to?",
     "o": [
      "the boy",
      "the man",
      "the police"
     ]
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "gap",
   "minutes": 5,
   "title": "Listening 4 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello, this is a message for Mrs Carter from Lake Camping. Thank you for your booking. Here is some information for your holiday."
    ],
    [
     "Speaker",
     "You've booked a place for one tent and one car, from the third to the tenth of August. Your place is number 48. It's a quiet place, under some old trees, and it's only fifty metres from the water."
    ],
    [
     "Speaker",
     "Please arrive before nine in the evening. After nine, the gate is closed, and you can't drive in. If you're late, leave your car at the gate and walk."
    ],
    [
     "Speaker",
     "There are showers and toilets next to the small shop. A hot shower costs one pound, and it takes five minutes. The shop has fresh bread every morning at seven. Please order it the day before!"
    ],
    [
     "Speaker",
     "You can rent a boat or a bike from us. A bike is eight pounds a day. For children under ten, there's a free swimming lesson every morning."
    ],
    [
     "Speaker",
     "You mustn't make a fire next to your tent. But there's a place for fires on the beach, and every Saturday we all sing there together. If you play an instrument, please bring it!"
    ],
    [
     "Speaker",
     "You haven't paid yet. Please pay when you arrive, with your card or in cash. If you have any questions, ask for David. We're looking forward to seeing you!"
    ]
   ],
   "items": [
    {
     "q": "Mrs Carter is arriving on the third of ___."
    },
    {
     "q": "Her place is number ___."
    },
    {
     "q": "After nine in the evening, the ___ is closed."
    },
    {
     "q": "A hot shower costs one ___."
    },
    {
     "q": "You can buy fresh ___ at seven in the morning."
    },
    {
     "q": "Every Saturday people sing on the ___."
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 12,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Melyik szó vagy kifejezés illik a helyre?",
   "text": "1. SIGN AT A BUS STOP\nFrom Monday, bus 12 will not [1] here. Please use the bus stop in Hill Street.\n\n2. NOTE\nMum, I am at the library. My [2] is on my desk, so you cannot call me. Back at six! Joe\n\n3. NOTICE IN A SHOP\nYou can [3] three things at a time. Please leave your bags outside the changing room.\n\n4. E-MAIL\nHi Rita, I am sorry I did not [4] your e-mail. I was on holiday, and there was no internet.\n\n5. ADVERTISEMENT\nWe are looking for a cook for our school. You need two years of [5]. Please call Mrs Bond.\n\n6. INVITATION\nPlease come to our summer party! If it [6], we will meet in the school hall.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "stay",
      "stop",
      "sit"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "phone",
      "face",
      "foot"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "try on",
      "get on",
      "turn on"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "ask",
      "answer",
      "say"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "exam",
      "experience",
      "exercise"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "rain",
      "rains",
      "rained"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 12,
   "title": "Reading 2 – kivett mondatok",
   "instructions": "A szövegből hat mondatot kivettünk. Válaszd ki, melyik hova illik. Egy mondat felesleges.",
   "text": "My first marathon\n\nI am Steve, and I am a taxi driver. I sit in my car all day. Two years ago my doctor said, \"You are too heavy, Steve. [1]\" So I bought some running shoes.\n\nThe first day was terrible. [2] A small dog looked at me, and I think it was laughing. But I went out again the next day, and the day after that.\n\nAfter three months, I could run five kilometres. My wife was surprised. [3] After a year I ran twenty kilometres, and I had an idea. I wanted to run the London Marathon.\n\nOn the big day, there were forty thousand people. [4] I wanted to stop. Then I heard a car horn. [5] They were shouting my name.\n\nI finished after five hours and ten minutes. I was very slow, but I was very happy. [6] \"No, thank you,\" I said. \"I would like to walk.\"",
   "bank": [
    [
     "A",
     "You have to do some sport."
    ],
    [
     "B",
     "I ran to the end of the street and sat down."
    ],
    [
     "C",
     "All my friends were there in their taxis!"
    ],
    [
     "D",
     "My old trousers were suddenly too big for me."
    ],
    [
     "E",
     "I started too fast, and after thirty kilometres I could not feel my legs."
    ],
    [
     "F",
     "He does not like cold soup."
    ],
    [
     "G",
     "A friend offered to drive me home."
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
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "pick",
   "minutes": 13,
   "title": "Reading 3 – négy szöveg, hét állítás",
   "instructions": "Melyik szövegre igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "Which course is it?\n\nA\nCooking for Beginners\nCan you only make tea? Then this course is for you! We meet on four Wednesdays from six to nine. You cook a meal with three courses, and then we all eat it together. All the food is included in the price. Please bring an apron.\n\nB\nPhoto Walk\nLearn to take better pictures. We walk through the old town with our teacher and stop at interesting places. You do not need a big camera, your phone is enough. The course takes one Saturday, from ten to four.\n\nC\nFirst Aid\nWhat do you do when somebody stops breathing? In this course a nurse teaches you how to help. It takes two evenings. The course is free, but there are only fifteen places. At the end you get a certificate.\n\nD\nDance in the Morning\nStart your day with music! We dance every weekday from half past six to seven, in the park. If it rains, we stay under the bridge. You can come when you like, and you do not have to book. One morning costs two pounds.",
   "bank": [
    [
     "A",
     "Cooking for Beginners"
    ],
    [
     "B",
     "Photo Walk"
    ],
    [
     "C",
     "First Aid"
    ],
    [
     "D",
     "Dance in the Morning"
    ]
   ],
   "items": [
    {
     "q": "You do not have to pay for this course."
    },
    {
     "q": "This course is only on one day."
    },
    {
     "q": "You learn how to help people."
    },
    {
     "q": "You do not have to come every time."
    },
    {
     "q": "You have to bring something to wear."
    },
    {
     "q": "The price includes something to eat."
    },
    {
     "q": "This takes place before most people go to work."
    }
   ]
  },
  {
   "id": "r4",
   "skill": "reading",
   "kind": "choice",
   "minutes": 13,
   "title": "Reading 4 – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "A letter from Greenland\n\nDear Class 6,\n\nMy name is Mila, and I am a teacher in Greenland. Thank you for your letters! You asked me many questions, and I will try to answer them.\n\nMy village is on the coast. Only 180 people live here, and there are eleven children in my school. There are no roads to other villages. In summer we travel by boat, and in winter we use dogs and sledges. Every family has got between eight and fifteen dogs. They sleep outside, even when it is minus thirty.\n\nYes, it is very cold here. But our houses are warm, and they are red, yellow, green and blue. In the past, the colours showed what people did. The hospital was yellow, and the shops were red. My house is blue, but I am not a fish worker. I only like the colour!\n\nIn the middle of winter the sun does not come up for six weeks. The children go to school in the dark, and they come home in the dark. When the sun comes back, there is a big party. We all walk up a hill, sing songs and wait for it. Then we eat cake. I think that it is the most beautiful day of the year.\n\nWhat do we eat? We eat a lot of fish and meat. Fruit comes by ship or by helicopter, and it is very expensive. An apple can cost two pounds! That is why I gave my class an apple at Christmas. They were very happy.\n\nI would like to ask you something, too. One of my pupils has never seen a tree. Can you send us some photos of trees, please?\n\nBest wishes,\nMila",
   "items": [
    {
     "q": "How many children are there in Mila's school?",
     "o": [
      "thirty",
      "180",
      "eleven"
     ]
    },
    {
     "q": "How do people travel in winter?",
     "o": [
      "with dogs",
      "by car",
      "by boat"
     ]
    },
    {
     "q": "What did the colours of the houses show in the past?",
     "o": [
      "people's age",
      "the size of the family",
      "people's work"
     ]
    },
    {
     "q": "Why is Mila's house blue?",
     "o": [
      "It is a school.",
      "She likes the colour.",
      "She works with fish."
     ]
    },
    {
     "q": "What do the people do when the sun comes back?",
     "o": [
      "They go on holiday.",
      "They celebrate.",
      "They paint their houses."
     ]
    },
    {
     "q": "What did Mila give the children at Christmas?",
     "o": [
      "a book",
      "fruit",
      "a cake"
     ]
    },
    {
     "q": "What does Mila want from Class 6?",
     "o": [
      "money",
      "trees",
      "pictures"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 1 – üzenet",
   "min": 30,
   "max": 50,
   "task": "You would like to do a photo course. Write a message to the organiser, Mr Dean. In your message:\n– say when you would like to come,\n– ask two questions about the course."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Mila from Greenland has asked you about your town or village. Write an e-mail to Mila. In your e-mail:\n– say where you live and what it is like,\n– say what the weather is like there,\n– say what people usually eat."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How do you spell your street?",
    "What is your favourite season? Why?",
    "What do you usually have for breakfast?",
    "Situation: I work in a computer shop. Your computer does not work. Start the conversation.",
    "Situation: I want to do some sport with you. What do you say? What can we do?",
    "Talk for one minute about your school or your workplace."
   ]
  }
 ]
};
