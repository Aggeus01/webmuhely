// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a1-t6",
 "exam": "LanguageCert",
 "level": "A1",
 "set": 6,
 "full": true,
 "minutes": 106,
 "title": "LanguageCert A1 – 6. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 586 szó és 26 kérdés, a hallás 482 szó és 26 kérdés.",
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
     "Woman",
     "Where are you from?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "Is this seat free?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "What do you want to eat?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "Good night, Mum!"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "Does your sister play tennis?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "When does the train leave?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "I have a new job!"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "To Poland.",
      "At home.",
      "From Poland."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "Yes, it's ten pounds.",
      "Yes, I'm free on Monday.",
      "Yes, please sit down."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "At one o'clock.",
      "In the kitchen.",
      "A sandwich, please."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "Sleep well!",
      "Welcome!",
      "Good morning!"
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "Yes, she does.",
      "Yes, he can.",
      "Yes, I am."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "To Oxford.",
      "From platform two.",
      "In five minutes."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "See you!",
      "I'm sorry!",
      "That's great!"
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
     "One. What does the woman wear today?"
    ],
    [
     "Man",
     "You look nice! Is that a new skirt?"
    ],
    [
     "Woman",
     "It's a dress! And no, it's old."
    ],
    [
     "Narrator",
     "Two. What does the man do on Sunday?"
    ],
    [
     "Woman",
     "Do you work on Sunday, too?"
    ],
    [
     "Man",
     "No, on Sunday I play football with my son."
    ],
    [
     "Narrator",
     "Three. What do they need from the shop?"
    ],
    [
     "Woman",
     "We have bread, but we don't have any butter."
    ],
    [
     "Man",
     "OK, I'll get some."
    ],
    [
     "Narrator",
     "Four. Where is the bank?"
    ],
    [
     "Man",
     "Is the bank in this street?"
    ],
    [
     "Woman",
     "No, it's in the next street, opposite the school."
    ],
    [
     "Narrator",
     "Five. How long is the journey?"
    ],
    [
     "Woman",
     "Is it an hour to your village?"
    ],
    [
     "Man",
     "No, only twenty minutes by car."
    ],
    [
     "Narrator",
     "Six. Who is the man phoning?"
    ],
    [
     "Man",
     "Hello, is that the restaurant? I want to book a table for tonight."
    ],
    [
     "Woman",
     "Of course. For how many people?"
    ],
    [
     "Narrator",
     "Seven. What is the woman's sister like?"
    ],
    [
     "Man",
     "Is your sister tall, like you?"
    ],
    [
     "Woman",
     "No, she's very small. And she has black hair."
    ]
   ],
   "items": [
    {
     "q": "1. What does the woman wear today?",
     "o": [
      "an old dress",
      "a skirt",
      "a new dress"
     ]
    },
    {
     "q": "2. What does the man do on Sunday?",
     "o": [
      "He plays football.",
      "He works.",
      "He sleeps."
     ]
    },
    {
     "q": "3. What do they need?",
     "o": [
      "butter",
      "bread",
      "milk"
     ]
    },
    {
     "q": "4. Where is the bank?",
     "o": [
      "in this street",
      "next to a school",
      "opposite a school"
     ]
    },
    {
     "q": "5. How long is the journey by car?",
     "o": [
      "12 minutes",
      "an hour",
      "20 minutes"
     ]
    },
    {
     "q": "6. Who is the man phoning?",
     "o": [
      "a hotel",
      "a restaurant",
      "a friend"
     ]
    },
    {
     "q": "7. What is the woman's sister like?",
     "o": [
      "She is old.",
      "She is tall.",
      "She is small."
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
     "What are you reading, Jack?"
    ],
    [
     "Man",
     "It's a book about the sea. I want to see a whale!"
    ],
    [
     "Woman",
     "Me too. My uncle has a boat. We can go with him in summer."
    ],
    [
     "Man",
     "Really? That's great!"
    ],
    [
     "Woman",
     "But the sea is cold. You need warm clothes."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "Hello, how can I help you?"
    ],
    [
     "Woman",
     "Hello. My computer is broken."
    ],
    [
     "Man",
     "What's the problem?"
    ],
    [
     "Woman",
     "I can't hear anything. There is no sound."
    ],
    [
     "Man",
     "I see. Leave it here, please. You can come back on Thursday."
    ],
    [
     "Woman",
     "Thursday? I need it for work tomorrow!"
    ],
    [
     "Man",
     "Then take this one. It's old, but it's OK."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Is this your garden, Mr Park? It's lovely!"
    ],
    [
     "Man",
     "Thank you. I have tomatoes, beans and flowers."
    ],
    [
     "Woman",
     "Do you work here every day?"
    ],
    [
     "Man",
     "Yes, two hours every morning. My wife doesn't like gardens, but she loves tomatoes."
    ],
    [
     "Woman",
     "The tomatoes look very good."
    ],
    [
     "Man",
     "Here, take five. They are for you."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What does Jack want to see?",
     "o": [
      "a whale",
      "a film",
      "a boat"
     ]
    },
    {
     "q": "Conversation 1: Who has a boat?",
     "o": [
      "the woman's uncle",
      "the woman",
      "Jack's uncle"
     ]
    },
    {
     "q": "Conversation 2: What is wrong with the computer?",
     "o": [
      "There is no picture.",
      "There is no sound.",
      "It is very slow."
     ]
    },
    {
     "q": "Conversation 2: When can the woman take her computer home?",
     "o": [
      "on Thursday",
      "tomorrow",
      "today"
     ]
    },
    {
     "q": "Conversation 3: When does Mr Park work in the garden?",
     "o": [
      "in the morning",
      "in the afternoon",
      "in the evening"
     ]
    },
    {
     "q": "Conversation 3: What does he give the woman?",
     "o": [
      "beans",
      "flowers",
      "tomatoes"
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
     "Woman",
     "Hello, this is Sara. I'm on holiday, and you are in my flat. Thank you! Here is what you need to know."
    ],
    [
     "Woman",
     "My cat's name is Prince. He eats two times a day, at seven in the morning and at six in the evening. His food is under the table. He drinks only water. Please, no milk!"
    ],
    [
     "Woman",
     "The flowers in the living room need water on Monday and Friday. The flowers in the kitchen are not real, so they don't need any water!"
    ],
    [
     "Woman",
     "You can sleep in the small bedroom. There is a blue blanket on the bed. You can use my computer, too. The password is \"sunshine\"."
    ],
    [
     "Woman",
     "Do you like music? My neighbour, Mr Lee, is a piano teacher. He plays every evening, and it is very nice."
    ],
    [
     "Woman",
     "I'm coming home on the ninth of July. Thank you, and have fun with Prince!"
    ]
   ],
   "items": [
    {
     "q": "The cat's name is ___."
    },
    {
     "q": "The cat's food is under the ___."
    },
    {
     "q": "The cat must not drink ___."
    },
    {
     "q": "The flowers need water on Monday and ___."
    },
    {
     "q": "The blanket is ___."
    },
    {
     "q": "Sara is coming home on 9 ___."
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
   "text": "1. SIGN\nPlease be [1]! People are sleeping.\n\n2. MESSAGE\nI am in front of the cinema. [2] are you? Pat\n\n3. SHOP\nBuy three bananas and [3] for two!\n\n4. E-MAIL\nDear Eva, thank you for the photo. [4] baby is beautiful!\n\n5. NOTE\nMy train is [5] ten o'clock. Can you drive me to the station?\n\n6. SCHOOL\nThe children [6] in the garden now.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "quiet",
      "rich",
      "loud"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "Where",
      "What",
      "Who"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "play",
      "pay",
      "put"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "You",
      "Your",
      "Yours"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "on",
      "in",
      "at"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "is",
      "are",
      "am"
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
   "text": "My father's taxi\n\nMy father is a taxi driver in Manchester. [1] He works five days a week, from two in the afternoon until ten at night.\n\nMy father likes his job, because he meets many people. [2] People tell him about their countries. [3] There are 112 names in it now!\n\nLast week a woman was in his taxi. She was from Iceland. [4] Iceland was not in his book!\n\nSometimes people forget things in the taxi. [5] Once he found a birthday cake. It had the name \"Bill\" on it. My father drove back to the house and knocked on the door. [6] \"My cake!\" he shouted. My father got the first piece.",
   "bank": [
    [
     "A",
     "A little boy opened the door."
    ],
    [
     "B",
     "He has a black car, and it is very clean."
    ],
    [
     "C",
     "The fish live in cold water."
    ],
    [
     "D",
     "He finds phones, hats and umbrellas."
    ],
    [
     "E",
     "My father was very happy."
    ],
    [
     "F",
     "He asks everybody the same question: \"Where are you from?\""
    ],
    [
     "G",
     "He writes the names of the countries in a small book."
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
   "text": "Which day is it?\n\nA\nMonday\nMarket day in Church Street! Buy fruit, vegetables and cheese from the farms. The market is open from seven in the morning until noon.\n\nB\nWednesday\nFilm evening in the library. We are showing an old American film. It starts at half past seven, and it is free. There is tea and cake in the break.\n\nC\nFriday\nDance with us! You do not need a partner. Our teacher is Gina, and the music is from Cuba. It is five pounds, at eight o'clock in the school.\n\nD\nSunday\nFamily walk in the forest. We meet at the station at ten. Bring good shoes and your lunch. We walk for three hours, and we stop at a lake.",
   "bank": [
    [
     "A",
     "Monday"
    ],
    [
     "B",
     "Wednesday"
    ],
    [
     "C",
     "Friday"
    ],
    [
     "D",
     "Sunday"
    ]
   ],
   "items": [
    {
     "q": "You can buy food on this day."
    },
    {
     "q": "You can dance on this day."
    },
    {
     "q": "You do not have to pay in the evening."
    },
    {
     "q": "You must bring something to eat."
    },
    {
     "q": "You can meet a teacher."
    },
    {
     "q": "You go to a library."
    },
    {
     "q": "This is good for people who like nature."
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
   "text": "The blue bicycle\n\nMr Costa is 68 years old, and he lives in a small town in Portugal. He has a blue bicycle. It is older than his children! He rides it every day: to the shop, to the church and to the beach.\n\nOne day his daughter Rita gave him a car. \"You are not young any more, Dad,\" she said. \"A car is better for you.\" It was a new white car. Mr Costa said thank you, and he put it in the garage. The next morning he went to the shop on his bicycle.\n\n\"Dad, why don't you use the car?\" asked Rita. \"I use it,\" said Mr Costa. She did not understand. She opened the garage. There were six chickens in the car! They were sitting on the seats, and there were three eggs next to the radio.\n\n\"The chickens like it,\" said Mr Costa. \"It is warm at night.\" Rita was angry for five minutes. Then she laughed.\n\n\"But I am worried about you, Dad,\" she said. \"What can you do when it is dark, or when it rains?\" Mr Costa thought about it. \"You can buy me a lamp for my bicycle,\" he said. \"And a yellow raincoat.\"\n\nNow Mr Costa has a lamp and a raincoat. Everybody in the town knows him and says hello to him. And Rita gets fresh eggs every Sunday. \"They come by car,\" says Mr Costa.",
   "items": [
    {
     "q": "What do we learn about the bicycle?",
     "o": [
      "It is new.",
      "It is white.",
      "It is old."
     ]
    },
    {
     "q": "Who gave Mr Costa a car?",
     "o": [
      "his son",
      "his wife",
      "his daughter"
     ]
    },
    {
     "q": "Where did he put the car?",
     "o": [
      "at the beach",
      "in front of the church",
      "in the garage"
     ]
    },
    {
     "q": "What was in the car?",
     "o": [
      "a radio for the garden",
      "animals",
      "a bicycle"
     ]
    },
    {
     "q": "How did Rita feel at the end?",
     "o": [
      "She was sad.",
      "She thought it was funny.",
      "She was angry for a week."
     ]
    },
    {
     "q": "What does Mr Costa want from Rita?",
     "o": [
      "a lamp and a raincoat",
      "more chickens",
      "a new bicycle"
     ]
    },
    {
     "q": "What does Rita get every Sunday?",
     "o": [
      "a chicken",
      "eggs",
      "a car"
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
   "task": "You are going on holiday, and your friend is in your flat. Write a note to your friend. Write:\n– where the food is,\n– what he or she can use,\n– when you are coming home."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Write an e-mail to your English friend Rita about somebody in your family. Write:\n– who the person is and how old he or she is,\n– what he or she looks like,\n– what he or she likes doing."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 6,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How do you spell it?",
    "How do you go to work or school?",
    "What do you usually do on Sunday?",
    "Situation: I am a new person in your class. Say hello and ask me two questions.",
    "Situation: your computer is broken. I work in the shop. Start.",
    "Talk about a person in your family."
   ]
  }
 ]
};
