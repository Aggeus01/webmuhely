// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a1-t2",
 "exam": "LanguageCert",
 "level": "A1",
 "set": 2,
 "full": true,
 "minutes": 106,
 "title": "LanguageCert A1 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 515 szó és 26 kérdés, a hallás 420 szó és 26 kérdés.",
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
     "Is this your book?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "Can you swim?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "Where do you live?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "I'm hungry."
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "How much are the apples?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "When is your birthday?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Man",
     "Goodbye! See you tomorrow!"
    ]
   ],
   "items": [
    {
     "q": "One. The woman says:",
     "o": [
      "Yes, it is. Thank you.",
      "Yes, he is.",
      "Yes, I can read."
     ]
    },
    {
     "q": "Two. The man says:",
     "o": [
      "Yes, it is.",
      "Yes, I'm wet.",
      "Yes, I can."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "In Green Street.",
      "At nine o'clock.",
      "With my mother's car."
     ]
    },
    {
     "q": "Four. The man says:",
     "o": [
      "Let's drive home fast.",
      "Let's go to bed.",
      "Let's have lunch."
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "Two pounds a kilo.",
      "They're green.",
      "I like them."
     ]
    },
    {
     "q": "Six. The man says:",
     "o": [
      "It's in May.",
      "It's at my house.",
      "It's a cake."
     ]
    },
    {
     "q": "Seven. The woman says:",
     "o": [
      "Bye! Have a nice evening!",
      "Nice to meet you!",
      "Hello! Come in!"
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
     "One. What does the boy want to drink?"
    ],
    [
     "Woman",
     "Do you want some milk, Ben?"
    ],
    [
     "Man",
     "No, thanks. Can I have some water?"
    ],
    [
     "Woman",
     "Of course."
    ],
    [
     "Narrator",
     "Two. How many children does the woman have?"
    ],
    [
     "Man",
     "Do you have children?"
    ],
    [
     "Woman",
     "Yes, I have two sons and a daughter."
    ],
    [
     "Narrator",
     "Three. Where are the people?"
    ],
    [
     "Man",
     "Two tickets to London, please."
    ],
    [
     "Woman",
     "Here you are. The train is on platform three."
    ],
    [
     "Narrator",
     "Four. What colour is the man's car?"
    ],
    [
     "Woman",
     "Is the black car yours?"
    ],
    [
     "Man",
     "No, my car is white. It's behind the black one."
    ],
    [
     "Narrator",
     "Five. What does the woman do in the evening?"
    ],
    [
     "Man",
     "Do you watch television in the evening?"
    ],
    [
     "Woman",
     "No, I read a book. My husband watches football."
    ],
    [
     "Narrator",
     "Six. What is the problem?"
    ],
    [
     "Man",
     "I can't open the door."
    ],
    [
     "Woman",
     "Where is your key?"
    ],
    [
     "Man",
     "It's in the house!"
    ],
    [
     "Narrator",
     "Seven. When does the shop close?"
    ],
    [
     "Woman",
     "Are you open on Saturday?"
    ],
    [
     "Man",
     "Yes, from eight to one."
    ]
   ],
   "items": [
    {
     "q": "1. What does the boy want to drink?",
     "o": [
      "milk",
      "juice",
      "water"
     ]
    },
    {
     "q": "2. How many children does the woman have?",
     "o": [
      "one",
      "three",
      "two"
     ]
    },
    {
     "q": "3. Where are the people?",
     "o": [
      "at a cinema",
      "at a station",
      "in a museum"
     ]
    },
    {
     "q": "4. What colour is the man's car?",
     "o": [
      "white",
      "red",
      "black"
     ]
    },
    {
     "q": "5. What does the woman do in the evening?",
     "o": [
      "She watches television.",
      "She plays football.",
      "She reads."
     ]
    },
    {
     "q": "6. What is the problem?",
     "o": [
      "The man is not at home.",
      "The man does not have his key.",
      "The door is broken."
     ]
    },
    {
     "q": "7. When does the shop close on Saturday?",
     "o": [
      "at one",
      "at eight",
      "at six"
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
     "Good morning, Mr Hill. What's the problem?"
    ],
    [
     "Man",
     "I have a bad cold, doctor. And my head hurts."
    ],
    [
     "Woman",
     "Drink a lot of tea, and stay in bed for three days."
    ],
    [
     "Man",
     "But I have to work tomorrow!"
    ],
    [
     "Woman",
     "No, Mr Hill. Not tomorrow."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "What are you doing, Lisa?"
    ],
    [
     "Woman",
     "I'm making a cake for Dad. It's his birthday tomorrow."
    ],
    [
     "Man",
     "Can I help you?"
    ],
    [
     "Woman",
     "Yes, please. We need eggs. Can you go to the shop?"
    ],
    [
     "Man",
     "OK. How many?"
    ],
    [
     "Woman",
     "Six, please."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Excuse me, where is the museum?"
    ],
    [
     "Man",
     "Go straight on, and then go left. It's next to the bank."
    ],
    [
     "Woman",
     "Is it far?"
    ],
    [
     "Man",
     "No, it's five minutes on foot. But it's closed today. It's Monday!"
    ],
    [
     "Woman",
     "Oh no! Then I'll go to the park."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Who is the woman?",
     "o": [
      "a teacher",
      "a waiter",
      "a doctor"
     ]
    },
    {
     "q": "Conversation 1: What must Mr Hill do?",
     "o": [
      "stay in bed",
      "go to work",
      "drink coffee"
     ]
    },
    {
     "q": "Conversation 2: Who is the cake for?",
     "o": [
      "Lisa's brother",
      "Lisa's father",
      "Lisa"
     ]
    },
    {
     "q": "Conversation 2: What do they need?",
     "o": [
      "eggs",
      "sugar",
      "milk"
     ]
    },
    {
     "q": "Conversation 3: Where is the museum?",
     "o": [
      "next to a park",
      "next to a bank",
      "next to a school"
     ]
    },
    {
     "q": "Conversation 3: Why can the woman not go to the museum?",
     "o": [
      "It is far.",
      "It is closed.",
      "It is expensive."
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
     "Man",
     "Hello, Anna, this is Mark. Thank you for your message. Yes, please come to my party!"
    ],
    [
     "Man",
     "It is on Friday. It starts at seven o'clock. I live in Bridge Street, at number 24. It is a yellow house, and there is a big tree in front of it."
    ],
    [
     "Man",
     "Take bus number 9 from the station. It takes ten minutes."
    ],
    [
     "Man",
     "Please bring some music. I have pizza and drinks for everybody. Do you eat meat? Please tell me."
    ],
    [
     "Man",
     "My brother Jack is coming, too. He is from London, and he plays the guitar."
    ],
    [
     "Man",
     "We can dance in the garden. Bring a jacket, because it is cold in the evening. My phone number is 6 0 2, 4 4 7. See you on Friday!"
    ]
   ],
   "items": [
    {
     "q": "The party is on ___."
    },
    {
     "q": "Mark's house is number ___."
    },
    {
     "q": "The house is ___."
    },
    {
     "q": "Anna can take bus number ___."
    },
    {
     "q": "Anna should bring some ___."
    },
    {
     "q": "Mark's brother plays the ___."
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
   "text": "1. SIGN IN A BUS\nPlease do not [1] your lunch here.\n\n2. MESSAGE\nHi Mum, I am hungry. [2] is for dinner? Leo\n\n3. NOTE\nDear Mr Bond, my son is [3] today. He cannot come to school.\n\n4. SHOP\nFresh [4] every morning from six o'clock!\n\n5. E-MAIL\nI have [5] sister. She is twelve years old.\n\n6. POSTCARD\nWe are in Paris. The city is beautiful, and the food [6] very good.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "walk",
      "write",
      "eat"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "What",
      "When",
      "Who"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "old",
      "big",
      "ill"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "cars",
      "chairs",
      "bread"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "a",
      "two",
      "an"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "am",
      "is",
      "are"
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
   "text": "My grandmother's house\n\nMy grandmother is 75 years old. [1] She has a garden with many flowers. [2] I love apples!\n\nI visit her every Sunday. I go there by train. [3] Then we walk to her house together. She always makes chicken soup and a big cake. [4] She is very good, and she always wins.\n\nMy grandmother has a parrot. [5] He can say \"Good morning\". But he says it in the evening, too!\n\nAt five o'clock I go home. [6] I eat them on the train.",
   "bank": [
    [
     "A",
     "She lives in a small house near a river."
    ],
    [
     "B",
     "His name is Rio, and he is green."
    ],
    [
     "C",
     "She waits for me at the station."
    ],
    [
     "D",
     "The film starts at eight in the city."
    ],
    [
     "E",
     "My grandmother gives me a bag of apples."
    ],
    [
     "F",
     "After lunch we play cards."
    ],
    [
     "G",
     "There are also two apple trees."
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
   "text": "Where can you eat?\n\nA\nRosa's Café\nGood coffee and cakes. We open at seven in the morning. You can sit in our garden with your dog.\n\nB\nFish House\nFresh fish every day. We are near the sea. We are open only in the evening, from six to eleven. We have a menu for children.\n\nC\nPizza Pino\nDo you want to eat at home? Phone us, and we bring the pizza to you! It takes thirty minutes. All pizzas are seven pounds.\n\nD\nGreen Kitchen\nWe do not cook meat or fish. Try our soups and salads! There is live music on Saturday. Closed on Sunday.",
   "bank": [
    [
     "A",
     "Rosa's Café"
    ],
    [
     "B",
     "Fish House"
    ],
    [
     "C",
     "Pizza Pino"
    ],
    [
     "D",
     "Green Kitchen"
    ]
   ],
   "items": [
    {
     "q": "You can have breakfast here."
    },
    {
     "q": "They bring the food to your house."
    },
    {
     "q": "There is no meat here."
    },
    {
     "q": "You can go here with your dog."
    },
    {
     "q": "You can hear music here on Saturday."
    },
    {
     "q": "You cannot have lunch here."
    },
    {
     "q": "There is special food for children."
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
   "text": "Our holiday\n\nDear Peter,\n\nHow are you? We are on holiday in Greece! We are here with my parents and my aunt. Our hotel is small and white, and it is near the beach. I can see the sea from my window.\n\nWe get up late, at ten o'clock. We have breakfast in the garden: bread, cheese and honey. Then we go to the beach. My brother Nick swims all day. I like swimming, too, but I like reading more. I have four books with me.\n\nYesterday we went to an old town by bus. It was very hot, and there were a lot of people. My mother bought a hat, and my father bought a big fish! My aunt cooked it in the evening. It was very good.\n\nThere is a small black cat at our hotel. She sits under our table every morning. I give her some cheese, and Nick gives her some milk. My mother says, \"No, she cannot come home with us!\"\n\nTomorrow we are going to visit an island. We are going there on a boat. I am a little afraid, because I do not like boats.\n\nWe are coming home on Friday. See you at school on Monday!\n\nLove,\nHelen",
   "items": [
    {
     "q": "Where is the hotel?",
     "o": [
      "in an old town",
      "near the sea",
      "on an island"
     ]
    },
    {
     "q": "What does Helen like more?",
     "o": [
      "sleeping",
      "swimming",
      "reading"
     ]
    },
    {
     "q": "How did they go to the old town?",
     "o": [
      "by car",
      "by bus",
      "by boat"
     ]
    },
    {
     "q": "What did her father buy?",
     "o": [
      "a hat",
      "a fish",
      "a book"
     ]
    },
    {
     "q": "What does Helen give the cat?",
     "o": [
      "cheese",
      "milk",
      "fish"
     ]
    },
    {
     "q": "What are they going to do tomorrow?",
     "o": [
      "go to an island",
      "go home",
      "go to a town"
     ]
    },
    {
     "q": "When are they coming home?",
     "o": [
      "on Monday",
      "on Sunday",
      "on Friday"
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
   "task": "You are on holiday. Write a postcard to your friend Peter. Write:\n– where you are,\n– what the weather is like,\n– what you do every day."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Your friend Mark has a party on Friday. Write an e-mail to Mark. Write:\n– thank you for the invitation,\n– that you can come,\n– what you can bring."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 6,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? Where are you from?",
    "What is your favourite food?",
    "What do you do at the weekend?",
    "Situation: you are in a shop. You want to buy some apples. I work there. Start.",
    "Situation: you are in the street, and you are looking for the museum. Ask me.",
    "Talk about your house or your flat."
   ]
  }
 ]
};
