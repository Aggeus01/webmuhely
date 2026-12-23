// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a2-t4",
 "exam": "LanguageCert",
 "level": "A2",
 "set": 4,
 "full": true,
 "minutes": 109,
 "title": "LanguageCert A2 – 4. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 779 szó és 26 kérdés, a hallás 661 szó és 26 kérdés.",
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
     "Do you need any help with your homework?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "Which one is your car?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "I'm afraid the soup is finished."
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "When did you move to this town?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "What's the matter? You look sad."
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "Let's have a barbecue on Sunday."
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "Can I speak to Mr Baker, please?"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "No, thanks. It's easy.",
      "Yes, it's my home.",
      "I did it at school yesterday."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "The blue one over there.",
      "I can't drive.",
      "It was very expensive."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "It was delicious.",
      "Then I'll have a salad.",
      "Yes, I've finished."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "For two years.",
      "In two years.",
      "Two years ago."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "I'm looking at you.",
      "It's my new shirt.",
      "I've lost my cat."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "I go there on Mondays.",
      "I'd love to, but I have to work.",
      "Yes, we had a lot of fun."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "He speaks French.",
      "No, thank you, I've eaten.",
      "Just a moment, please."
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
     "One. What is the woman going to buy for her father?"
    ],
    [
     "Man",
     "Are you going to buy your dad a tie again?"
    ],
    [
     "Woman",
     "No, he's got twenty. And he doesn't read books. I'll get him some nice gloves, because it's cold in his garage."
    ],
    [
     "Narrator",
     "Two. Where is the party?"
    ],
    [
     "Man",
     "Is Sara's party at her flat?"
    ],
    [
     "Woman",
     "No, it's too small. And the restaurant was full. It's at her parents' house, in the garden."
    ],
    [
     "Narrator",
     "Three. Why was the man late?"
    ],
    [
     "Woman",
     "You're late! Did you miss the bus?"
    ],
    [
     "Man",
     "No, I was on the bus. But there was an accident on the bridge, and we stood there for half an hour."
    ],
    [
     "Narrator",
     "Four. What is the woman's phone number?"
    ],
    [
     "Man",
     "So your number is 0 7 double 4, 2 1 5?"
    ],
    [
     "Woman",
     "No, 2 5 1 at the end."
    ],
    [
     "Man",
     "OK, 0 7 4 4, 2 5 1."
    ],
    [
     "Narrator",
     "Five. What does the boy want to be?"
    ],
    [
     "Woman",
     "Do you want to be a baker like your grandfather?"
    ],
    [
     "Man",
     "No, he gets up too early. I want to fly planes. My sister wants to be the baker!"
    ],
    [
     "Narrator",
     "Six. What did the man do last night?"
    ],
    [
     "Woman",
     "Did you watch the match last night?"
    ],
    [
     "Man",
     "No. I wanted to, but the television was broken. So I painted the kitchen."
    ],
    [
     "Narrator",
     "Seven. Which room is the woman in?"
    ],
    [
     "Man",
     "Are you still in the bedroom?"
    ],
    [
     "Woman",
     "No, I'm in the bathroom. I'm coming to the kitchen in a minute!"
    ]
   ],
   "items": [
    {
     "q": "1. What is the woman going to buy?",
     "o": [
      "a tie",
      "gloves",
      "a book"
     ]
    },
    {
     "q": "2. Where is the party?",
     "o": [
      "in a garden",
      "in a restaurant",
      "in a flat"
     ]
    },
    {
     "q": "3. Why was the man late?",
     "o": [
      "There was an accident.",
      "He missed the bus.",
      "He got up late."
     ]
    },
    {
     "q": "4. What is the woman's phone number?",
     "o": [
      "0744 251",
      "0744 215",
      "0774 251"
     ]
    },
    {
     "q": "5. What does the boy want to be?",
     "o": [
      "a pilot",
      "a baker",
      "a cook"
     ]
    },
    {
     "q": "6. What did the man do last night?",
     "o": [
      "He repaired the television.",
      "He watched a match.",
      "He painted a room."
     ]
    },
    {
     "q": "7. Where is the woman now?",
     "o": [
      "in the kitchen",
      "in the bathroom",
      "in the bedroom"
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
     "Good morning. I'd like to send this parcel to Australia."
    ],
    [
     "Man",
     "By plane or by ship? By plane, it takes a week and costs 40 pounds. By ship, it takes two months, but it's only 15."
    ],
    [
     "Woman",
     "It's for my grandson's birthday, and that's in ten days."
    ],
    [
     "Man",
     "Then you'll have to send it by plane."
    ],
    [
     "Woman",
     "All right. It's only a pullover, but I made it myself."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "Hi, Vera. How's your new flat?"
    ],
    [
     "Woman",
     "It's nice, but there's a problem. The man next door plays the drums every evening!"
    ],
    [
     "Man",
     "Oh no! What are you going to do?"
    ],
    [
     "Woman",
     "I went to see him yesterday. He's very friendly. He's looking for a singer for his band. And I love singing!"
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Can I see your ticket, please?"
    ],
    [
     "Man",
     "Here you are."
    ],
    [
     "Woman",
     "This ticket's for tomorrow, sir. Today's the fourth, not the fifth."
    ],
    [
     "Man",
     "Oh dear! I've got a job interview in Leeds, and I thought it was today."
    ],
    [
     "Woman",
     "Then you've got a lot of time! You can get off at the next station and go home."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: How is the woman going to send the parcel?",
     "o": [
      "by plane",
      "by ship",
      "by train"
     ]
    },
    {
     "q": "Conversation 1: What is in the parcel?",
     "o": [
      "a toy",
      "something to eat",
      "something to wear"
     ]
    },
    {
     "q": "Conversation 2: What is the problem with Vera's flat?",
     "o": [
      "It is small.",
      "It is cold.",
      "It is noisy."
     ]
    },
    {
     "q": "Conversation 2: What is Vera probably going to do?",
     "o": [
      "learn the drums",
      "look for another flat",
      "sing in a band"
     ]
    },
    {
     "q": "Conversation 3: What is wrong with the ticket?",
     "o": [
      "It is for a child.",
      "It is for another day.",
      "It is for another train."
     ]
    },
    {
     "q": "Conversation 3: Why is the man going to Leeds?",
     "o": [
      "to get a job",
      "to see his family",
      "to buy a ticket"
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
     "Good morning, and welcome to the Chocolate Factory! My name's Paula, and I'm going to show you how we make our chocolate."
    ],
    [
     "Speaker",
     "Our factory is very old. It opened in 1898. At that time, only six people worked here. Today, there are two hundred and fifty of us."
    ],
    [
     "Speaker",
     "The chocolate begins with beans. Our beans come from Ghana. They arrive here in big bags, and each bag weighs sixty kilos. First we put them into the oven. You'll smell it in a minute!"
    ],
    [
     "Speaker",
     "Before we go in, please put on a white coat and a paper hat. You'll find them behind the door. You must also take off your watches and rings, please."
    ],
    [
     "Speaker",
     "Please don't touch the machines. Some of them are very hot. But you can taste the chocolate as often as you like. My favourite is dark chocolate with orange."
    ],
    [
     "Speaker",
     "At the end of the tour, you can make your own bar of chocolate and write your name on it. It needs half an hour in the fridge. While you're waiting, you can watch a short film about our factory."
    ],
    [
     "Speaker",
     "The shop is on the left, next to the car park. If you show your ticket there, everything's ten per cent cheaper. Right, let's go!"
    ]
   ],
   "items": [
    {
     "q": "The factory opened in ___."
    },
    {
     "q": "The beans come from ___."
    },
    {
     "q": "The visitors have to wear a white ___ and a paper hat."
    },
    {
     "q": "Paula's favourite is dark chocolate with ___."
    },
    {
     "q": "While the chocolate is in the fridge, you can watch a short ___."
    },
    {
     "q": "With a ticket, everything in the shop is ___ per cent cheaper."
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
   "text": "1. SIGN ON A DOOR\nThe baby is asleep. Please [1] quiet!\n\n2. TEXT MESSAGE\nI am in the supermarket, but I forgot my shopping [2]. What do we need?\n\n3. NOTICE AT WORK\nThe coffee machine is broken again. Somebody will come and [3] it on Monday.\n\n4. POSTCARD\nGreetings from Rome! It is so hot [4] we eat ice cream three times a day.\n\n5. ADVERTISEMENT\nLearn to drive with us! Your first [5] is free.\n\n6. E-MAIL\nHi Paul, I have [6] tickets for the concert on Saturday. Would you like to come with me?",
   "items": [
    {
     "q": "[1]",
     "o": [
      "be",
      "say",
      "do"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "lift",
      "life",
      "list"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "prepare",
      "repair",
      "report"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "that",
      "then",
      "than"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "lesson",
      "ladder",
      "letter"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "to",
      "too",
      "two"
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
   "text": "The key under the stone\n\nWhen my grandmother was young, she lived in a small house near a forest. [1] Everybody in the family knew the place.\n\nOne winter evening, a man lost his way in the forest. It was dark, and it was snowing. He saw the house and knocked on the door. [2] She was visiting her sister in the town. The man was very cold. He sat down next to the door and saw the stone. [3]\n\nHe went in and made a fire. He slept on the sofa. [4] Then he put some wood next to the door, locked the house and went away.\n\nWhen my grandmother came home, she saw a letter on the table. \"Thank you,\" it said. \"Your house has saved my life. My name is Jack, and I work at the station.\" [5] She wanted to see who this Jack was.\n\nThey were married for fifty-one years. [6] It is in my garden, and there is a key under it.",
   "bank": [
    [
     "A",
     "The next day she took the train to the town again."
    ],
    [
     "B",
     "Under it he found the key."
    ],
    [
     "C",
     "In the morning he cleaned the kitchen."
    ],
    [
     "D",
     "My grandmother was not at home."
    ],
    [
     "E",
     "She always put her key under a big stone."
    ],
    [
     "F",
     "The restaurant was full of people."
    ],
    [
     "G",
     "I have still got that stone."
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
   "text": "What is it about?\n\nA\nHi Lily,\nThe kitchen is ready at last! The walls are yellow now, and we have got a new table. Six people can sit at it. Come and see it on Sunday! I am going to make lasagne. Could you bring some ice cream?\nMaria\n\nB\nDear Mr Fox,\nThank you for your letter. We would like to meet you. Please come to our office on Tuesday, 9 May, at two o'clock. Bring your papers from school with you. You will also have a short test on the computer.\nKind regards,\nAnn West, Sun Travel\n\nC\nHello Dan,\nI am still in bed. The doctor says that I must stay here until Friday. Can you walk my dog in the evenings? The key is with Mrs Hill on the first floor. He is afraid of big dogs, so please do not go to the park.\nThanks! Rob\n\nD\nDear parents,\nClass 4 is going to the zoo on Thursday. The bus leaves at half past eight. Your children need a packed lunch, a bottle of water and a rain jacket. They do not need any money. We will be back at three.\nMr Young",
   "bank": [
    [
     "A",
     "Maria"
    ],
    [
     "B",
     "Ann West"
    ],
    [
     "C",
     "Rob"
    ],
    [
     "D",
     "Mr Young"
    ]
   ],
   "items": [
    {
     "q": "The writer is ill."
    },
    {
     "q": "The writer invites somebody for a meal."
    },
    {
     "q": "The writer tells people when they will be back."
    },
    {
     "q": "The person who gets this letter wants a job."
    },
    {
     "q": "The writer asks for help with an animal."
    },
    {
     "q": "The writer has changed something at home."
    },
    {
     "q": "The writer says that something is not necessary."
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
   "text": "The boy who sold lemonade\n\nLast summer Oliver, a boy of eleven, wanted a new bike. His old one was much too small. \"You will get one for Christmas,\" said his parents, but Oliver did not want to wait. So he put a table in front of the house, made some lemonade and wrote a sign: \"Lemonade, 50p\".\n\nOn the first day it was cloudy, and only four people came. One of them was his grandmother, and she bought three glasses. On the second day the sun was shining, and Oliver sold everything in an hour. He ran to the shop and bought more lemons.\n\nAfter a week, a woman in a uniform stopped at the table. She was a police officer. Oliver was afraid. \"Have I done something wrong?\" he asked. The woman looked at the sign, and then she looked at Oliver. \"Yes,\" she said. \"Your lemonade is too cheap!\" She drank two glasses and gave him five pounds.\n\nThe next day, six police officers came, and they brought their friends from the fire station. Oliver's sister had to help him. They made forty litres of lemonade that week.\n\nAt the end of August, Oliver had 230 pounds. He went to the bike shop with his father. There was a beautiful red bike for 200 pounds. Next to the shop, there was a man with no shoes. Oliver looked at the man, and he looked at the bike. Then he bought a second-hand bike for 120 pounds and gave the rest of the money to the man.\n\n\"It is a good bike,\" says Oliver, \"and it is even faster than the red one.\"",
   "items": [
    {
     "q": "Why did Oliver want a new bike?",
     "o": [
      "His sister had one.",
      "His old one was not big enough.",
      "Somebody had stolen his old one."
     ]
    },
    {
     "q": "Why did he sell only a little on the first day?",
     "o": [
      "The lemonade was too expensive.",
      "The weather was not good.",
      "He had no lemons."
     ]
    },
    {
     "q": "What did the police officer think?",
     "o": [
      "The lemonade was not good.",
      "He must go home.",
      "He should ask for more money."
     ]
    },
    {
     "q": "What happened the next day?",
     "o": [
      "More police officers came.",
      "Oliver was ill.",
      "There was a fire."
     ]
    },
    {
     "q": "Who helped Oliver?",
     "o": [
      "his sister",
      "his father",
      "his grandmother"
     ]
    },
    {
     "q": "What did Oliver buy in the end?",
     "o": [
      "a red bike",
      "a used bike",
      "two bikes"
     ]
    },
    {
     "q": "What did he do with the rest of the money?",
     "o": [
      "He took it to the bank.",
      "He bought shoes with it.",
      "He gave it to somebody."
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
   "task": "You are ill, and your neighbour Dan can help you. Write a message to Dan. In your message:\n– say what is wrong with you,\n– ask him to do something for you."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "You have changed something in your room or flat. Write an e-mail to your English friend Maria. In your e-mail:\n– say what is new,\n– say what you like best,\n– invite her to come and see it."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name, and how old are you?",
    "Tell me about your room or your flat.",
    "What did you like doing when you were a child?",
    "Situation: I work at the post office. You want to send a parcel to Hungary. Start the conversation.",
    "Situation: I am your friend, and I look sad. What do you say to me?",
    "Talk for one minute about your favourite animal."
   ]
  }
 ]
};
