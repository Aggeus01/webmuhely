// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a1-t1",
 "exam": "LanguageCert",
 "level": "A1",
 "set": 1,
 "full": true,
 "minutes": 106,
 "title": "LanguageCert A1 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 534 szó és 26 kérdés, a hallás 408 szó és 26 kérdés.",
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
     "Hello. How are you?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "What's your name?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "Where is the toilet, please?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "Do you like coffee?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "How old is your son?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "What time is it?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "Thank you for the flowers!"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "I'm Peter.",
      "I'm fine, thanks.",
      "I'm thirty."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "I'm from Italy.",
      "I'm a teacher.",
      "I'm Kate."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "It's very big.",
      "It's next to the door.",
      "It's ten o'clock."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "Yes, she does.",
      "No, it's my cup.",
      "No, I drink tea."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "He's at school.",
      "He's tall.",
      "He's six."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "It's half past two.",
      "It's Monday.",
      "It's cold."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "They are red.",
      "Yes, please.",
      "You're welcome."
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
     "One. What does the woman want?"
    ],
    [
     "Woman",
     "Good morning. A cup of tea and a piece of apple cake, please."
    ],
    [
     "Man",
     "With milk?"
    ],
    [
     "Woman",
     "No milk, thank you."
    ],
    [
     "Narrator",
     "Two. Where is the cat?"
    ],
    [
     "Man",
     "Is the cat in the garden?"
    ],
    [
     "Woman",
     "No, she's on your bed."
    ],
    [
     "Narrator",
     "Three. What day is it today?"
    ],
    [
     "Woman",
     "Is it Tuesday today?"
    ],
    [
     "Man",
     "No, Tuesday was yesterday. It's Wednesday."
    ],
    [
     "Narrator",
     "Four. What does the man buy?"
    ],
    [
     "Man",
     "How much is the blue bag?"
    ],
    [
     "Woman",
     "It's twenty pounds."
    ],
    [
     "Man",
     "And the hat?"
    ],
    [
     "Woman",
     "Eight pounds."
    ],
    [
     "Man",
     "The hat, please."
    ],
    [
     "Narrator",
     "Five. How does the girl go to school?"
    ],
    [
     "Man",
     "Do you go to school by bus, Emma?"
    ],
    [
     "Woman",
     "No, I walk with my brother."
    ],
    [
     "Narrator",
     "Six. Who is in the photo?"
    ],
    [
     "Man",
     "Is this your mother?"
    ],
    [
     "Woman",
     "No, it's my sister. My mother has got short hair."
    ],
    [
     "Narrator",
     "Seven. What is the weather like?"
    ],
    [
     "Woman",
     "Is it raining?"
    ],
    [
     "Man",
     "No, but it's very cold. Take your coat."
    ]
   ],
   "items": [
    {
     "q": "1. What does the woman want?",
     "o": [
      "tea with milk",
      "coffee and cake",
      "tea and cake"
     ]
    },
    {
     "q": "2. Where is the cat?",
     "o": [
      "on a bed",
      "in the garden",
      "on a chair"
     ]
    },
    {
     "q": "3. What day is it today?",
     "o": [
      "Wednesday",
      "Thursday",
      "Tuesday"
     ]
    },
    {
     "q": "4. What does the man buy?",
     "o": [
      "a bag",
      "a coat",
      "a hat"
     ]
    },
    {
     "q": "5. How does the girl go to school?",
     "o": [
      "by car",
      "on foot",
      "by bus"
     ]
    },
    {
     "q": "6. Who is in the photo?",
     "o": [
      "the woman's friend",
      "the woman's mother",
      "the woman's sister"
     ]
    },
    {
     "q": "7. What is the weather like?",
     "o": [
      "hot",
      "rainy",
      "cold"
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
     "Hello. I'm your new neighbour. My name is Ali."
    ],
    [
     "Woman",
     "Hello, Ali. I'm Rose. Where are you from?"
    ],
    [
     "Man",
     "I'm from Turkey. I work at the hospital."
    ],
    [
     "Woman",
     "Are you a doctor?"
    ],
    [
     "Man",
     "No, I'm a cook. I make lunch for the doctors!"
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "Let's go to the cinema on Saturday."
    ],
    [
     "Man",
     "Sorry, I can't. I'm going to my grandmother's. It's her birthday."
    ],
    [
     "Woman",
     "And Sunday?"
    ],
    [
     "Man",
     "Sunday is good. What time?"
    ],
    [
     "Woman",
     "At six. I can buy the tickets."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "Can I help you?"
    ],
    [
     "Woman",
     "Yes, please. I'm looking for shoes for my daughter."
    ],
    [
     "Man",
     "What size?"
    ],
    [
     "Woman",
     "Size 30. She likes red."
    ],
    [
     "Man",
     "I've got red shoes, but they are size 32. These yellow ones are size 30."
    ],
    [
     "Woman",
     "They are nice. How much are they?"
    ],
    [
     "Man",
     "Twenty-five pounds."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What is Ali's job?",
     "o": [
      "He is a cook.",
      "He is a doctor.",
      "He is a teacher."
     ]
    },
    {
     "q": "Conversation 1: Who is Rose?",
     "o": [
      "Ali's sister",
      "Ali's neighbour",
      "a doctor"
     ]
    },
    {
     "q": "Conversation 2: Where is the man going on Saturday?",
     "o": [
      "to his grandmother",
      "to the cinema",
      "to work"
     ]
    },
    {
     "q": "Conversation 2: When do they want to meet?",
     "o": [
      "on Saturday at six",
      "on Sunday at eight",
      "on Sunday at six"
     ]
    },
    {
     "q": "Conversation 3: Who are the shoes for?",
     "o": [
      "the woman's daughter",
      "the woman",
      "the man's son"
     ]
    },
    {
     "q": "Conversation 3: What colour are the shoes in size 30?",
     "o": [
      "yellow",
      "red",
      "black"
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
     "Hello! My name is Diana Bell, and I am your English teacher. B, E, double L."
    ],
    [
     "Speaker",
     "Our lesson is on Monday and Thursday. It starts at nine o'clock. Please don't be late."
    ],
    [
     "Speaker",
     "We are in room 12. It is on the first floor, next to the library."
    ],
    [
     "Speaker",
     "You need a book, a pen and a notebook. The book is green. It costs fifteen pounds. You can buy it at the bookshop in Park Street."
    ],
    [
     "Speaker",
     "We have a break at half past ten. You can drink coffee in the garden."
    ],
    [
     "Speaker",
     "Do you have a question? Write to me, or phone me. My number is 5 5 0, 3 1 8. Thank you!"
    ]
   ],
   "items": [
    {
     "q": "The teacher's name is Diana ___."
    },
    {
     "q": "The lesson is on Monday and ___."
    },
    {
     "q": "The lesson starts at ___ o'clock."
    },
    {
     "q": "The class is in room ___."
    },
    {
     "q": "The book is ___."
    },
    {
     "q": "In the break, you can drink ___ in the garden."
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
   "text": "1. SIGN\nPlease [1] the door. It is cold!\n\n2. MESSAGE\nHi Tom, I am [2] the station. Where are you? Ann\n\n3. NOTE\nThere is some milk in the [3]. Mum\n\n4. SHOP\nWe are open [4] nine to six.\n\n5. POSTCARD\nIt is very hot here. We [5] in the sea every day. Love, Jane\n\n6. E-MAIL\nMy brother is a doctor. [6] works in a big hospital.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "drink",
      "read",
      "close"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "at",
      "on",
      "of"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "fridge",
      "bed",
      "shower"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "with",
      "from",
      "under"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "cook",
      "ski",
      "swim"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "He",
      "She",
      "It"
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
   "text": "My day\n\nMy name is Sam, and I am a bus driver. [1] I get up at four o'clock every morning. That is very early! [2] Then I go to work by bike.\n\nMy bus is red, and it is number 7. [3] They are loud, but they are nice. An old man sits behind me every day. [4]\n\nI finish work at one o'clock, and I go home. [5] She is a nurse, and she works at night. In the afternoon we go to the park with our dog.\n\nIn the evening we watch television. [6] Good night!",
   "bank": [
    [
     "A",
     "First I have a cup of coffee."
    ],
    [
     "B",
     "The apples are on the table."
    ],
    [
     "C",
     "I live in a small flat in Leeds."
    ],
    [
     "D",
     "Many children take my bus to school."
    ],
    [
     "E",
     "I have lunch with my wife."
    ],
    [
     "F",
     "At nine o'clock I go to bed."
    ],
    [
     "G",
     "He tells me funny stories."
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
   "text": "Who is it?\n\nA\nMaria\nI am from Spain, and I am 20 years old. I am a student. I have two brothers. I like music, and I play the piano. I do not like sport.\n\nB\nJohn\nI am 45, and I am a farmer. I have ten cows and a lot of chickens. I get up at five. My wife is a teacher. We have no children.\n\nC\nSue\nI am 70. I live alone, but I have three cats. I cook every day, and my soup is very good. On Sunday my family comes to lunch.\n\nD\nKim\nI am nine. I go to school by bus. I play football with my friends every afternoon. My father is a police officer. I want a dog!",
   "bank": [
    [
     "A",
     "Maria"
    ],
    [
     "B",
     "John"
    ],
    [
     "C",
     "Sue"
    ],
    [
     "D",
     "Kim"
    ]
   ],
   "items": [
    {
     "q": "This person likes football."
    },
    {
     "q": "This person has cats."
    },
    {
     "q": "This person can play an instrument."
    },
    {
     "q": "This person works with animals."
    },
    {
     "q": "This person is a child."
    },
    {
     "q": "This person cooks a lot."
    },
    {
     "q": "This person is married."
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
   "text": "A new friend\n\nHello! My name is Lucy, and I am ten years old. I live in a big house in a village. My father has a shop, and my mother works at home. I have one sister. Her name is Eva, and she is four.\n\nLast week a new girl came to our class. Her name is Yuki, and she is from Japan. She has long black hair and a beautiful blue school bag. She does not speak much English, but she can draw very well. On Monday she was sad. She sat alone in the garden. I gave her an apple, and she smiled.\n\nOn Tuesday Yuki gave me a picture. It was a picture of two girls under an apple tree. The girls are Yuki and me! It is on the wall in my room now.\n\nOn Saturday Yuki came to our house. We made pizza with my mother. Yuki likes cheese, but she does not like tomatoes. Then we played with Eva. Yuki taught us a song in Japanese. It is about a cat.\n\nNow I can say \"hello\", \"thank you\" and \"cat\" in Japanese. Yuki can say many new words in English, too. She is my best friend!",
   "items": [
    {
     "q": "How old is Lucy?",
     "o": [
      "ten",
      "four",
      "eleven"
     ]
    },
    {
     "q": "Where does Lucy's mother work?",
     "o": [
      "at home",
      "in a school",
      "in a shop"
     ]
    },
    {
     "q": "What can Yuki do very well?",
     "o": [
      "cook",
      "speak English",
      "draw"
     ]
    },
    {
     "q": "What did Lucy give Yuki on Monday?",
     "o": [
      "a bag",
      "a picture",
      "some fruit"
     ]
    },
    {
     "q": "Where is the picture now?",
     "o": [
      "at school",
      "in Lucy's room",
      "at Yuki's house"
     ]
    },
    {
     "q": "What does Yuki not like?",
     "o": [
      "cheese",
      "tomatoes",
      "pizza"
     ]
    },
    {
     "q": "What is the song about?",
     "o": [
      "an animal",
      "a girl",
      "a tree"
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
   "task": "You are new in a language class. Write some sentences about you. Write about:\n– your name and your country,\n– your job or your school,\n– what you like."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "You want to go to the cinema with your friend Tom. Write an e-mail to Tom. Write:\n– what day you want to go,\n– what time,\n– where you can meet."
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
    "How old are you? Where do you live?",
    "Tell me about your family.",
    "Situation: you are in a café. I am the waiter. What would you like?",
    "Situation: we meet for the first time. Say hello and ask me a question.",
    "Talk about your day. What do you do in the morning?"
   ]
  }
 ]
};
