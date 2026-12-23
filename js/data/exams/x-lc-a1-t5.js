// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a1-t5",
 "exam": "LanguageCert",
 "level": "A1",
 "set": 5,
 "full": true,
 "minutes": 106,
 "title": "LanguageCert A1 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 582 szó és 26 kérdés, a hallás 454 szó és 26 kérdés.",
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
     "What's your favourite colour?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "Can I open the window?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "Are you from London?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "Happy birthday, Paul!"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "Which bus goes to the hospital?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "My little cat is ill."
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Man",
     "Do you want some more cake?"
    ]
   ],
   "items": [
    {
     "q": "One. The woman says:",
     "o": [
      "Cheese.",
      "Tennis.",
      "Blue."
     ]
    },
    {
     "q": "Two. The man says:",
     "o": [
      "Yes, please do.",
      "No, it's hot.",
      "Yes, it's a window."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "Yes, it's nice.",
      "No, I'm twenty.",
      "No, I'm from Dublin."
     ]
    },
    {
     "q": "Four. The man says:",
     "o": [
      "I'm fine, thanks.",
      "Happy birthday!",
      "Thank you very much!"
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "Number eleven.",
      "Eleven pounds.",
      "At eleven o'clock."
     ]
    },
    {
     "q": "Six. The man says:",
     "o": [
      "Oh, I'm sorry.",
      "Oh, thank you.",
      "Oh, that's great."
     ]
    },
    {
     "q": "Seven. The woman says:",
     "o": [
      "No, I can't cook.",
      "No, thanks. It's very good, but I'm full.",
      "Yes, it was my cake."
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
     "One. What is the woman looking for?"
    ],
    [
     "Woman",
     "Where are my glasses? I can't read this without them."
    ],
    [
     "Man",
     "They're on your head, Mum!"
    ],
    [
     "Narrator",
     "Two. When is the lesson?"
    ],
    [
     "Man",
     "Is our lesson in the morning?"
    ],
    [
     "Woman",
     "No, it's at three in the afternoon."
    ],
    [
     "Narrator",
     "Three. What does the man want to buy?"
    ],
    [
     "Man",
     "Have you got any stamps?"
    ],
    [
     "Woman",
     "No, but the post office is across the street."
    ],
    [
     "Man",
     "Thank you."
    ],
    [
     "Narrator",
     "Four. What does the girl want to be?"
    ],
    [
     "Man",
     "Do you want to be a teacher, like your mother?"
    ],
    [
     "Woman",
     "No, I want to be a singer!"
    ],
    [
     "Narrator",
     "Five. What is in the box?"
    ],
    [
     "Woman",
     "What's in this box? Is it a toy?"
    ],
    [
     "Man",
     "No, it's a pair of shoes. Try them on!"
    ],
    [
     "Narrator",
     "Six. How many people live in the house?"
    ],
    [
     "Man",
     "Is this a big house?"
    ],
    [
     "Woman",
     "Yes. My parents live here, my sister, my grandmother and I."
    ],
    [
     "Narrator",
     "Seven. Where was the man yesterday?"
    ],
    [
     "Woman",
     "You weren't at work yesterday. Were you ill?"
    ],
    [
     "Man",
     "No, my son was ill. I was at the hospital with him."
    ]
   ],
   "items": [
    {
     "q": "1. What is the woman looking for?",
     "o": [
      "her book",
      "her hat",
      "her glasses"
     ]
    },
    {
     "q": "2. When is the lesson?",
     "o": [
      "in the afternoon",
      "in the morning",
      "in the evening"
     ]
    },
    {
     "q": "3. What does the man want to buy?",
     "o": [
      "a pen",
      "stamps",
      "postcards"
     ]
    },
    {
     "q": "4. What does the girl want to be?",
     "o": [
      "a singer",
      "a mother",
      "a teacher"
     ]
    },
    {
     "q": "5. What is in the box?",
     "o": [
      "a toy",
      "a dress",
      "shoes"
     ]
    },
    {
     "q": "6. How many people live in the house?",
     "o": [
      "three",
      "four",
      "five"
     ]
    },
    {
     "q": "7. Where was the man yesterday?",
     "o": [
      "at school",
      "at the hospital",
      "at work"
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
     "Good afternoon. Do you have a room for tonight?"
    ],
    [
     "Man",
     "Yes. For one person or for two?"
    ],
    [
     "Woman",
     "For one, please. With a shower."
    ],
    [
     "Man",
     "It's fifty pounds, with breakfast."
    ],
    [
     "Woman",
     "Fine. When is breakfast?"
    ],
    [
     "Man",
     "From seven to nine. Here's your key. It's room 8."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "Hi, Jill! Is that a new dress?"
    ],
    [
     "Woman",
     "No, it's my sister's. I'm going to a party tonight."
    ],
    [
     "Man",
     "It's beautiful. Where's the party?"
    ],
    [
     "Woman",
     "At my friend's house. She has a new baby, and we want to see it."
    ],
    [
     "Man",
     "Is it a boy or a girl?"
    ],
    [
     "Woman",
     "A boy. His name is Louis."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Dad, I can't find my school bag."
    ],
    [
     "Man",
     "Is it under your bed?"
    ],
    [
     "Woman",
     "No. And it isn't in the kitchen."
    ],
    [
     "Man",
     "What colour is it?"
    ],
    [
     "Woman",
     "It's pink."
    ],
    [
     "Man",
     "Wait, Emily. It's in the car! You forgot it there yesterday."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What does the woman want?",
     "o": [
      "a table in a restaurant",
      "a hotel room",
      "a flat"
     ]
    },
    {
     "q": "Conversation 1: What is the number of her room?",
     "o": [
      "7",
      "9",
      "8"
     ]
    },
    {
     "q": "Conversation 2: Who does the dress belong to?",
     "o": [
      "Jill's sister",
      "Jill's friend",
      "Jill"
     ]
    },
    {
     "q": "Conversation 2: Who is Louis?",
     "o": [
      "Jill's brother",
      "a baby",
      "Jill's friend"
     ]
    },
    {
     "q": "Conversation 3: What does Emily need?",
     "o": [
      "her bag",
      "her book",
      "her bed"
     ]
    },
    {
     "q": "Conversation 3: Where is it?",
     "o": [
      "in the car",
      "under the bed",
      "in the kitchen"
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
     "Good morning, children! Tomorrow we are going to the beach. Listen, please, and write."
    ],
    [
     "Woman",
     "Come to school at eight o'clock. We go by train, and it takes one hour."
    ],
    [
     "Woman",
     "Bring a towel and a hat. It is going to be very sunny. Bring some water, too, and two sandwiches. Please do not bring your phones."
    ],
    [
     "Woman",
     "There are twenty-four children and three teachers. Always stay with your teacher! My group is the red group. You all get a red T-shirt from me."
    ],
    [
     "Woman",
     "In the afternoon there is a game. We make animals out of sand. The best animal wins!"
    ],
    [
     "Woman",
     "We are back at school at five o'clock. Tell your parents, please."
    ],
    [
     "Woman",
     "Do you have a question? No? See you tomorrow!"
    ]
   ],
   "items": [
    {
     "q": "The children are going to the ___."
    },
    {
     "q": "They go by ___."
    },
    {
     "q": "They need a towel and a ___."
    },
    {
     "q": "There are ___ teachers."
    },
    {
     "q": "The T-shirts are ___."
    },
    {
     "q": "They are back at ___ o'clock."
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
   "text": "1. SIGN\nYou [1] buy your tickets here.\n\n2. NOTE\nI am at the doctor's. [2] is some soup for you. Mum\n\n3. MESSAGE\nHappy birthday, Lea! How [3] are you today? Uncle Jim\n\n4. SCHOOL\nThe library is [4] in August.\n\n5. E-MAIL\nMy flat is small, [5] I like it very much.\n\n6. ADVERTISEMENT\nDo you [6] to learn the piano? Call Vera!",
   "items": [
    {
     "q": "[1]",
     "o": [
      "are",
      "can",
      "have"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "Then",
      "They",
      "There"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "long",
      "old",
      "many"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "hungry",
      "closed",
      "short"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "because",
      "or",
      "but"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "wanting",
      "want",
      "wants"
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
   "text": "A letter from the farm\n\nDear Aunt Mary,\n\nI am on a farm for two weeks. [1] They have cows, horses and many chickens.\n\nWe get up at six o'clock. [2] The horses like apples and carrots. [3] I eat three eggs every morning!\n\nElla has a white horse. [4] She is old and very quiet. I can sit on her, but I cannot ride well.\n\nYesterday there was a problem. [5] She ate all the bread. Ella's mother was very angry, but we laughed a lot.\n\nIt is late now, and I am tired. [6] I have some fresh eggs for you!\n\nLove,\nMia",
   "bank": [
    [
     "A",
     "First we give the animals their food."
    ],
    [
     "B",
     "I am coming home on Sunday."
    ],
    [
     "C",
     "The museum opens at ten."
    ],
    [
     "D",
     "Then we have a big breakfast."
    ],
    [
     "E",
     "Her name is Star."
    ],
    [
     "F",
     "A cow was in the kitchen!"
    ],
    [
     "G",
     "My friend Ella lives here with her parents."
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
   "text": "What do they do in their free time?\n\nA\nAlan\nI like cooking. On Sunday I make lunch for my friends. My favourite dish is curry. I buy the vegetables at the market. My flat is small, so we all sit on the floor!\n\nB\nBetty\nI run in the park every morning, and I go swimming on Tuesday and Friday. I do not like television. My friends say, \"Betty, please sit down!\"\n\nC\nCarl\nI take photos. I have three cameras. I like taking photos of birds, so I get up very early at the weekend. My best photo is in our local newspaper this week!\n\nD\nDora\nI play games on my computer with people from other countries. My best friend in the game lives in Japan. I also collect old toys. I have forty toy cars.",
   "bank": [
    [
     "A",
     "Alan"
    ],
    [
     "B",
     "Betty"
    ],
    [
     "C",
     "Carl"
    ],
    [
     "D",
     "Dora"
    ]
   ],
   "items": [
    {
     "q": "This person does a lot of sport."
    },
    {
     "q": "This person has friends in other countries."
    },
    {
     "q": "This person makes food for other people."
    },
    {
     "q": "This person has a photo in the newspaper."
    },
    {
     "q": "This person goes to the market."
    },
    {
     "q": "This person likes old things."
    },
    {
     "q": "This person gets up early on Saturday and Sunday."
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
   "text": "The snowman\n\nIt was January, and it was very cold. Lena, who is seven, looked out of the window. \"Snow!\" she shouted. She put on her boots, her hat and her gloves and ran into the garden.\n\nLena wanted to make a snowman. Her father helped her. They made a big ball and a small ball. For the eyes they took two brown nuts, and for the nose they took a long carrot. Her mother gave them an old blue hat. The snowman was beautiful!\n\nThe next morning Lena went into the garden. The snowman had no nose! \"Dad, where is the carrot?\" she asked. Her father did not know. They gave the snowman a new carrot.\n\nOn the third day the nose was not there again. \"Who is taking the carrots?\" asked Lena. That night she did not sleep. She sat at the window with her father and a cup of hot milk. At eleven o'clock she saw something. It was a small brown rabbit! It jumped up, took the carrot and ran away under the trees.\n\nLena was not angry. \"The rabbit is hungry,\" she said. \"It is winter, and there is no grass.\" So she put three carrots next to the snowman every evening.\n\nIn March the snow was gone, and the snowman was gone, too. Only the blue hat was in the grass. But something was sitting next to it: the brown rabbit and four very small rabbits.",
   "items": [
    {
     "q": "Who helped Lena with the snowman?",
     "o": [
      "her mother",
      "her father",
      "her friend"
     ]
    },
    {
     "q": "What were the snowman's eyes?",
     "o": [
      "stones",
      "carrots",
      "nuts"
     ]
    },
    {
     "q": "What did Lena's mother give them?",
     "o": [
      "a carrot",
      "gloves",
      "a hat"
     ]
    },
    {
     "q": "What was the problem in the morning?",
     "o": [
      "The snow was not there.",
      "The hat was not there.",
      "The nose was not there."
     ]
    },
    {
     "q": "When did Lena see the rabbit?",
     "o": [
      "at night",
      "in the afternoon",
      "in the morning"
     ]
    },
    {
     "q": "What did Lena do then?",
     "o": [
      "She was angry.",
      "She made a new snowman.",
      "She gave the rabbit food."
     ]
    },
    {
     "q": "What did they find in March?",
     "o": [
      "a small snowman",
      "a family of rabbits",
      "three carrots"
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
   "task": "You want to go to the park with your friend Betty. Write a message to Betty. Write:\n– when you want to go,\n– what you want to do there,\n– what she needs."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Write an e-mail to your new English friend Alan about your free time. Write:\n– what you do in your free time,\n– when and where you do it,\n– who you do it with."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 6,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How old are you?",
    "What do you do in your free time?",
    "What do you eat for lunch?",
    "Situation: I am your teacher. You are late. What do you say?",
    "Situation: you are in a hotel, and you want to know when breakfast is. I work there. Start.",
    "Talk about winter and summer. Which do you like?"
   ]
  }
 ]
};
