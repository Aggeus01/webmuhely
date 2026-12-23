// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a1-t3",
 "exam": "LanguageCert",
 "level": "A1",
 "set": 3,
 "full": true,
 "minutes": 106,
 "title": "LanguageCert A1 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 541 szó és 26 kérdés, a hallás 432 szó és 26 kérdés.",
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
     "What do you do?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "Have you got a pen?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "Who is that man?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "I'm sorry, I'm late."
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "What's the weather like in London?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "Let's go to the park!"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "How many brothers have you got?"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "I'm a driver.",
      "I'm fine.",
      "I'm in the kitchen."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "Yes, it's blue.",
      "Yes, here you are.",
      "Yes, I am."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "He's very well.",
      "That's my house.",
      "That's my father."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "You're welcome.",
      "Good night.",
      "That's OK."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "It's raining.",
      "It's expensive.",
      "It's big."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "It's a flower.",
      "Good idea!",
      "Yes, I was."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "They're nice.",
      "Only one.",
      "He's sixteen."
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
     "One. What does the woman eat in the morning?"
    ],
    [
     "Man",
     "Do you eat eggs for breakfast?"
    ],
    [
     "Woman",
     "No, I only eat a banana."
    ],
    [
     "Narrator",
     "Two. Where is the man's phone?"
    ],
    [
     "Man",
     "I can't find my phone! Is it on the table?"
    ],
    [
     "Woman",
     "No, look! It's in your hand!"
    ],
    [
     "Narrator",
     "Three. What is the girl's favourite sport?"
    ],
    [
     "Man",
     "Do you like tennis, Zoe?"
    ],
    [
     "Woman",
     "Tennis is OK, but I love basketball."
    ],
    [
     "Narrator",
     "Four. What time does the film start?"
    ],
    [
     "Woman",
     "Is the film at seven?"
    ],
    [
     "Man",
     "No, at eight. We have one hour."
    ],
    [
     "Narrator",
     "Five. What does the man need?"
    ],
    [
     "Man",
     "It's raining, and I have no umbrella."
    ],
    [
     "Woman",
     "Take my umbrella. It's behind the door."
    ],
    [
     "Narrator",
     "Six. Where does the man work?"
    ],
    [
     "Woman",
     "Are you a teacher?"
    ],
    [
     "Man",
     "No, but I work in a school. I clean the classrooms."
    ],
    [
     "Narrator",
     "Seven. How much is the T-shirt?"
    ],
    [
     "Woman",
     "Is this T-shirt thirteen pounds?"
    ],
    [
     "Man",
     "No, thirty."
    ]
   ],
   "items": [
    {
     "q": "1. What does the woman eat in the morning?",
     "o": [
      "bread",
      "eggs",
      "fruit"
     ]
    },
    {
     "q": "2. Where is the man's phone?",
     "o": [
      "in his bag",
      "in his hand",
      "on the table"
     ]
    },
    {
     "q": "3. What is the girl's favourite sport?",
     "o": [
      "football",
      "basketball",
      "tennis"
     ]
    },
    {
     "q": "4. What time does the film start?",
     "o": [
      "at eight",
      "at one",
      "at seven"
     ]
    },
    {
     "q": "5. What does the man need?",
     "o": [
      "a coat",
      "an umbrella",
      "a door"
     ]
    },
    {
     "q": "6. Where does the man work?",
     "o": [
      "in a shop",
      "in a hotel",
      "in a school"
     ]
    },
    {
     "q": "7. How much is the T-shirt?",
     "o": [
      "3 pounds",
      "13 pounds",
      "30 pounds"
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
     "Man",
     "Hello, Grandma! It's Tim."
    ],
    [
     "Woman",
     "Hello, Tim! Are you at home?"
    ],
    [
     "Man",
     "No, I'm at the airport. I'm coming to visit you!"
    ],
    [
     "Woman",
     "Wonderful! When do you arrive?"
    ],
    [
     "Man",
     "At four o'clock."
    ],
    [
     "Woman",
     "Your grandfather can pick you up. I'll make your bed."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "Good evening. A table for two, please."
    ],
    [
     "Man",
     "Yes, here, next to the window. What would you like to drink?"
    ],
    [
     "Woman",
     "Orange juice for me, and water for my daughter."
    ],
    [
     "Man",
     "And to eat?"
    ],
    [
     "Woman",
     "What is good today?"
    ],
    [
     "Man",
     "The fish is very good."
    ],
    [
     "Woman",
     "Then fish for me. My daughter would like chicken with rice."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "Is this your dog?"
    ],
    [
     "Woman",
     "Yes, his name is Max."
    ],
    [
     "Man",
     "He's very big! How old is he?"
    ],
    [
     "Woman",
     "He's only one. And he eats a lot!"
    ],
    [
     "Man",
     "Does he like children?"
    ],
    [
     "Woman",
     "Yes, he loves them. But he doesn't like cats."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Where is Tim?",
     "o": [
      "at his grandmother's",
      "at home",
      "at the airport"
     ]
    },
    {
     "q": "Conversation 1: Who is going to pick Tim up?",
     "o": [
      "his grandmother",
      "his father",
      "his grandfather"
     ]
    },
    {
     "q": "Conversation 2: Who is the woman with?",
     "o": [
      "her husband",
      "her daughter",
      "her son"
     ]
    },
    {
     "q": "Conversation 2: What does the woman want to eat?",
     "o": [
      "rice",
      "chicken",
      "fish"
     ]
    },
    {
     "q": "Conversation 3: How old is Max?",
     "o": [
      "two",
      "ten",
      "one"
     ]
    },
    {
     "q": "Conversation 3: What does Max not like?",
     "o": [
      "cats",
      "food",
      "children"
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
     "Good morning! Welcome to our zoo. My name is Olivia."
    ],
    [
     "Woman",
     "We are open from nine to five. Today is a special day. We have a new baby elephant! She is two weeks old, and her name is Lulu. You can see her at eleven o'clock."
    ],
    [
     "Woman",
     "The monkeys are next to the lake. Please do not give them any food. They like hats, so be careful!"
    ],
    [
     "Woman",
     "The lions are sleeping now. They eat at three o'clock."
    ],
    [
     "Woman",
     "You can buy ice cream and drinks near the entrance. An ice cream is two pounds. There are toilets behind the shop."
    ],
    [
     "Woman",
     "You can take photos of all the animals. Please do not run, and do not be loud. The birds do not like it. Have a nice day!"
    ]
   ],
   "items": [
    {
     "q": "The zoo closes at ___ o'clock."
    },
    {
     "q": "The baby elephant's name is ___."
    },
    {
     "q": "The monkeys are next to the ___."
    },
    {
     "q": "The ___ eat at three o'clock."
    },
    {
     "q": "An ice cream is ___ pounds."
    },
    {
     "q": "The toilets are behind the ___."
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
   "text": "1. SIGN\nNo [1] in the park, please.\n\n2. MESSAGE\nI am at home. Can you [2] me, please? Dad\n\n3. INVITATION\nCome to my party [3] Saturday!\n\n4. NOTE\nYour blue shirt is on the [4] in your room.\n\n5. E-MAIL\nMy name is Carlos, and I am [5] Brazil.\n\n6. SHOP\nBig sale! [6] shoes are only ten pounds today!",
   "items": [
    {
     "q": "[1]",
     "o": [
      "books",
      "clocks",
      "dogs"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "wear",
      "eat",
      "phone"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "at",
      "on",
      "in"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "milk",
      "rain",
      "chair"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "from",
      "to",
      "of"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "Every",
      "All",
      "One"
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
   "text": "The little shop\n\nMr Khan has a small shop in our street. [1] He opens the shop at six in the morning. [2] He buys a newspaper and a sandwich.\n\nI go there after school. I like chocolate, but I do not have much money. [3] \"An apple is better than chocolate,\" he says.\n\nMrs Khan works in the shop, too. [4] Her English is very good, and she speaks four languages. [5] My mother loves her rice with vegetables.\n\nThere is a big supermarket in our town. It is cheap, but we do not go there often. [6]",
   "bank": [
    [
     "A",
     "My father goes there before work."
    ],
    [
     "B",
     "Mr Khan sometimes gives me an apple."
    ],
    [
     "C",
     "She knows the names of all the children."
    ],
    [
     "D",
     "We like Mr Khan's shop more."
    ],
    [
     "E",
     "He sells fruit, bread and newspapers."
    ],
    [
     "F",
     "On Friday she makes hot food."
    ],
    [
     "G",
     "The plane leaves at ten o'clock."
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
   "text": "Which text is it?\n\nA\nFor sale: a red bike for a child of six to eight. It is two years old. The price is 30 pounds. Please phone Emma after five o'clock.\n\nB\nEnglish lessons: I am a teacher from Canada. I teach children and adults. We can meet at your house or on the computer. One hour is 20 pounds. Write to Greg.\n\nC\nHelp! My cat is not at home. She is small and grey, and she has a white nose. Her name is Mimi. Please look in your garden. Call Ruth, day or night.\n\nD\nWe are looking for a waiter for our café. You work on Saturday and Sunday, from ten to four. Can you speak English and German? Come and talk to Mr Vogel.",
   "bank": [
    [
     "A",
     "Emma's text"
    ],
    [
     "B",
     "Greg's text"
    ],
    [
     "C",
     "Ruth's text"
    ],
    [
     "D",
     "Mr Vogel's text"
    ]
   ],
   "items": [
    {
     "q": "This text is about an animal."
    },
    {
     "q": "Somebody wants to sell something."
    },
    {
     "q": "This is about a job at the weekend."
    },
    {
     "q": "You can phone this person at any time."
    },
    {
     "q": "You can learn something here."
    },
    {
     "q": "You need two languages for this."
    },
    {
     "q": "You can phone this person only in the evening."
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
   "text": "A day without a phone\n\nMy name is Daniel, and I am 28 years old. I work in an office. I love my phone! I look at it in the morning, at lunch and in bed.\n\nLast Sunday my phone was dead. I was sad. What can you do on a Sunday without a phone? I opened the window. The sun was shining, and I heard some birds. I put on my shoes and went out.\n\nFirst I went to the park. There were a lot of people. A little boy was playing football alone. \"Do you want to play with me?\" he asked. We played for an hour, and he was much better than me!\n\nThen I was hungry. I did not have my phone, so I did not know a good restaurant. I asked an old woman. \"Go to Maria's,\" she said. \"It is in the small street behind the church.\" I had soup and fish there, and it was very cheap.\n\nIn the afternoon I visited my friend Ella. She was very surprised, because I always write a message first. We drank tea and talked until eight o'clock.\n\nOn Monday I bought a new phone. But now I have a new rule. On Sunday my phone stays in the kitchen, and I go out!",
   "items": [
    {
     "q": "Where does Daniel work?",
     "o": [
      "in an office",
      "in a restaurant",
      "in a shop"
     ]
    },
    {
     "q": "What was the problem last Sunday?",
     "o": [
      "His phone did not work.",
      "It was raining.",
      "He was ill."
     ]
    },
    {
     "q": "What did he do in the park?",
     "o": [
      "He played football.",
      "He had lunch.",
      "He read a book."
     ]
    },
    {
     "q": "Who told him about the restaurant?",
     "o": [
      "a little boy",
      "Ella",
      "an old woman"
     ]
    },
    {
     "q": "Where is the restaurant?",
     "o": [
      "in the park",
      "behind the church",
      "next to his office"
     ]
    },
    {
     "q": "Why was Ella surprised?",
     "o": [
      "It was very late.",
      "Daniel had a new phone.",
      "Daniel did not write a message first."
     ]
    },
    {
     "q": "What does Daniel do on Sunday now?",
     "o": [
      "He stays in the kitchen.",
      "He buys something new.",
      "He goes out without his phone."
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
   "task": "You want to sell something (a bike, a table, a computer). Write a short text. Write:\n– what it is and what it looks like,\n– how much it costs,\n– when people can phone you."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Your friend Ella wants to visit you on Sunday. Write an e-mail to Ella. Write:\n– how she can get to your house,\n– what you can do together,\n– what you can eat."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 6,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How do you spell your town?",
    "What do you do? Do you like it?",
    "Have you got a pet? What animals do you like?",
    "Situation: I am your friend. Invite me to your party.",
    "Situation: you are at a hotel. You need a room for one night. I work there. Start.",
    "Talk about your best friend."
   ]
  }
 ]
};
