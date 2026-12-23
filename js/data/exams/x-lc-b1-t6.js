// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-b1-t6",
 "exam": "LanguageCert",
 "level": "B1",
 "set": 6,
 "full": true,
 "minutes": 172,
 "title": "LanguageCert B1 – 6. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1016 szó és 26 kérdés, a hallás 946 szó és 26 kérdés.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 1 – befejezetlen beszélgetések",
   "instructions": "Hét rövid beszélgetést hallasz. Melyik mondat folytatja a legjobban?",
   "script": [
    [
     "Narrator",
     "One."
    ],
    [
     "Man",
     "Do you want to come to the beach with us on Sunday?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "Excuse me, how much is this scarf? There's no price on it."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "I haven't seen you for ages! What have you been doing?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "Can I speak to Mr Watson, please?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "It's snowing! And I've only got my thin shoes on."
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "Why are you laughing?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Man",
     "I think I ate too much at lunch. My stomach hurts."
    ],
    [
     "Woman",
     "Would you like some tea?"
    ]
   ],
   "items": [
    {
     "q": "One. The woman says:",
     "o": [
      "It was a very nice beach.",
      "I'd love to, but I have to work.",
      "Yes, I did, last Sunday."
     ]
    },
    {
     "q": "Two. The man says:",
     "o": [
      "One moment, I'll ask my colleague.",
      "It really suits you.",
      "It's made of wool."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "I've been working abroad.",
      "I'm looking for my bag.",
      "I'm eighteen."
     ]
    },
    {
     "q": "Four. The man says:",
     "o": [
      "Yes, I'd love to speak it.",
      "He's in a meeting. Can I take a message?",
      "He was here before."
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "You can borrow my boots.",
      "They're too thick for me.",
      "Take some sun cream."
     ]
    },
    {
     "q": "Six. The man says:",
     "o": [
      "It's very sad, isn't it?",
      "I'll laugh tomorrow.",
      "Because you've got chocolate on your nose."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "No, I haven't had lunch yet.",
      "It hurts at the doctor's.",
      "Yes, please, that might help."
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening 2 – három beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "Conversation one."
    ],
    [
     "Woman",
     "Hi, Rob! Is that your new car?"
    ],
    [
     "Man",
     "No, it's from the car club. You pay a small amount every month, and when you need a car, you just take one."
    ],
    [
     "Woman",
     "Isn't that complicated?"
    ],
    [
     "Man",
     "Not at all. You book it on your phone, and you open the door with a card. I need a car about twice a month. My own one was standing in the street all the time and costing me money."
    ],
    [
     "Woman",
     "And if they're all booked?"
    ],
    [
     "Man",
     "That's happened once, on a sunny Sunday. So I took the train to the lake instead, and it was faster."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "Mrs Allen, may I ask you something? I'd like to take Friday off."
    ],
    [
     "Woman",
     "This Friday? That's the day of the big order, Mike."
    ],
    [
     "Man",
     "I know. But it's my son's first day at school, and I promised to go with him."
    ],
    [
     "Woman",
     "Ah. What time does it start?"
    ],
    [
     "Man",
     "At nine. It'll be over at eleven."
    ],
    [
     "Woman",
     "Then go with him, and come in at twelve. I'll do your work until then. I missed that day with my own son, and he still talks about it. He's forty."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Did you hear that noise? It's coming from the roof."
    ],
    [
     "Man",
     "It's probably just the wind."
    ],
    [
     "Woman",
     "The wind doesn't walk, John! There's somebody up there."
    ],
    [
     "Man",
     "All right, I'll go and have a look. Give me the torch. Oh. Come up here, quickly, and be quiet."
    ],
    [
     "Woman",
     "What is it?"
    ],
    [
     "Man",
     "An owl, with three little ones. Look at their eyes!"
    ],
    [
     "Woman",
     "Oh, how sweet! Well, I suppose we can't repair the roof this month, then."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Why does Rob not have his own car any more?",
     "o": [
      "He did not use it often enough.",
      "It was stolen.",
      "He could not park it."
     ]
    },
    {
     "q": "Conversation 1: What did he do when there was no car free?",
     "o": [
      "He borrowed a friend's car.",
      "He travelled by train.",
      "He stayed at home."
     ]
    },
    {
     "q": "Conversation 2: Why does Mike want to be free on Friday?",
     "o": [
      "He would like to be with his son.",
      "He is ill.",
      "He has another job."
     ]
    },
    {
     "q": "Conversation 2: What does Mrs Allen decide?",
     "o": [
      "He can come to work later.",
      "He has to work as usual.",
      "He can have the whole day off."
     ]
    },
    {
     "q": "Conversation 3: What does the woman think at first?",
     "o": [
      "that there is a person on the roof",
      "that the wind is dangerous",
      "that the roof is broken"
     ]
    },
    {
     "q": "Conversation 3: What will they do about the roof?",
     "o": [
      "They will call the police.",
      "They will wait.",
      "They will repair it tomorrow."
     ]
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "gap",
   "minutes": 8,
   "title": "Listening 3 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Good evening, ladies and gentlemen. My name's Martin, and I'm the head of the evening school. Tonight I'd like to tell you about our cooking course for men who live alone."
    ],
    [
     "Speaker",
     "It started four years ago. A neighbour of mine had lost his wife, and he was living on toast. I said to him, come to our school kitchen on Tuesday. He brought two friends with him. Today, we've got three groups and a waiting list."
    ],
    [
     "Speaker",
     "Each group has got ten men, and they meet once a week, from six to nine. The course is twelve weeks long. In the first lesson, you'll learn how to hold a knife, and you'll make an omelette. In the last one, you'll cook a three-course dinner, and you can bring one guest."
    ],
    [
     "Speaker",
     "Our teacher is Mrs Olive Banks. She used to cook for the army, and you'll notice that. She's got one rule, and that's no telephones in the kitchen. Last year one fell into the soup, and she served it to the owner."
    ],
    [
     "Speaker",
     "The course costs ninety pounds, and that includes all the food. You'll need an apron and a box with a lid, because there's always something left. We'll give you a folder with thirty recipes."
    ],
    [
     "Speaker",
     "And there's something else that I've noticed. Most of them come for the food, but they stay because of the washing-up. That's when they talk to each other. Two of them now go fishing together, and one got married last spring. He met her in the supermarket. She'd asked him how you know when a melon's ripe, and he knew the answer. The next course starts on the fourteenth of January. You can put your name on the list by the door."
    ]
   ],
   "items": [
    {
     "q": "Martin's neighbour ate nothing but ___ after his wife's death."
    },
    {
     "q": "There are ___ men in each group."
    },
    {
     "q": "In the first lesson, the men make an ___."
    },
    {
     "q": "Mrs Banks used to cook for the ___."
    },
    {
     "q": "The use of ___ is not allowed in the kitchen."
    },
    {
     "q": "The men get a folder with ___ recipes."
    },
    {
     "q": "They talk to each other most while they are doing the ___."
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening 4 – interjú",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "My guest is Vera Lang. She's a train driver, and she's been one since 1984. Vera, there weren't many women in that job in those days, were there?"
    ],
    [
     "Vera",
     "There were two of us in the whole country. In my first week, a passenger looked into my cab, saw me and got out again. He took the bus. He was three hours late."
    ],
    [
     "Presenter",
     "Why did you want to do this job?"
    ],
    [
     "Vera",
     "We lived next to the railway line. When I was little, there was a driver who always waved to me from the train to Vienna. I thought that he was the king. I still wave to every child that I see."
    ],
    [
     "Presenter",
     "What do you like about it?"
    ],
    [
     "Vera",
     "The early morning. The passengers are asleep behind me, there are four hundred of them, and I'm the only one who can see the sun coming up. I'd pay for that if I had to."
    ],
    [
     "Presenter",
     "And what's difficult?"
    ],
    [
     "Vera",
     "Animals. You can't stop a train like a car, you need almost a kilometre. I once had a whole family of ducks on the line. I'd just left the station, so I was very slow, luckily. We waited until they'd crossed. The passengers thought that it was a red light."
    ],
    [
     "Presenter",
     "Trains can drive without a driver nowadays. Does that worry you?"
    ],
    [
     "Vera",
     "Not really. I'll be retired by then. But I do think about it. A computer would've stopped for the ducks, too, I suppose. But would it have got out to see if the last one was all right?"
    ],
    [
     "Presenter",
     "Did you get out?"
    ],
    [
     "Vera",
     "Of course I did. It had fallen between two stones. I put it into my cap and took it to its mother. We were four minutes late, and I wrote \"technical problem\" in my report."
    ],
    [
     "Presenter",
     "What will you do when you stop working?"
    ],
    [
     "Vera",
     "I've got a garden next to the line. I'm going to sit there with a cup of coffee and wave."
    ]
   ],
   "items": [
    {
     "q": "What did the passenger do when he saw Vera?",
     "o": [
      "He left the train.",
      "He complained to her boss.",
      "He said hello."
     ]
    },
    {
     "q": "What made her want to become a train driver?",
     "o": [
      "a journey to Vienna",
      "her father's job",
      "a friendly man in a train"
     ]
    },
    {
     "q": "What does she like most about her work?",
     "o": [
      "the sunrise",
      "the high speed",
      "talking to passengers"
     ]
    },
    {
     "q": "Why was it possible to stop for the ducks?",
     "o": [
      "The train was not going fast.",
      "She had seen them a kilometre away.",
      "There was a red light."
     ]
    },
    {
     "q": "What did she write in her report?",
     "o": [
      "something that was not quite true",
      "the whole story",
      "nothing"
     ]
    },
    {
     "q": "What are her plans for the time after work?",
     "o": [
      "to greet the trains from her garden",
      "to write a book",
      "to travel by train"
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 15,
   "title": "Reading 1 – öt rövid szöveg",
   "instructions": "Melyik szó vagy kifejezés illik a helyre?",
   "text": "1. NOTICE AT A SCHOOL\nOn Thursday, a photographer is coming to take the class photos. Please wear something nice, and do not be [1]: we are starting at eight o'clock sharp.\n\n2. MESSAGE FROM A SON\nMum, I've passed my maths exam! I'm going to celebrate with Alex and the others, so I won't [2]. Love you!\n\n3. SIGN AT A FARM SHOP\nThe eggs are in the box, and the box is always open. Please put the money in the tin, and [3], because the dog likes eggs, too.\n\n4. E-MAIL FROM A TRAVEL COMPANY\nDear Mrs Ward, your bus to Prague will leave at 6 a.m., [4]. We are sorry about the change. Please be at the bus station fifteen minutes earlier.\n\n5. ADVERTISEMENT\nWould you like to have a garden, but you haven't got the time? My wife and I are retired, and we love gardening, but we live on the fourth floor. We will do all the work [5]. We just want to sit in it sometimes. Mr and Mrs Bell",
   "items": [
    {
     "q": "[1]",
     "o": [
      "afraid",
      "late",
      "early"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "pass it again",
      "be home for dinner",
      "do my homework"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "eat the hens",
      "open the farm",
      "close the lid"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "and you have already arrived",
      "not at 7 a.m. as we told you",
      "so there is no bus"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "for free",
      "in vain",
      "by mistake"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Reading 2 – kivett mondatok",
   "instructions": "A szövegből hat mondatot kivettünk. Válaszd ki, melyik hova illik. Egy mondat felesleges.",
   "text": "The girl who swims with her grandfather\n\nAlice Moon is seventeen, and she is one of the fastest swimmers in Wales. Every morning before school, she swims in the sea. [1] And she is never alone, because her grandfather Owen goes with her. He is seventy-six.\n\nIt was Owen who taught her to swim. When Alice was four, she was afraid of the water. [2] Owen did not say anything. He just sat down in the shallow water in his trousers and read his newspaper. After three days, Alice sat down next to him.\n\nWhen she was ten, a trainer saw her at the beach. [3] After that, she trained in a big pool with twelve lanes, and she won one prize after another. But at the age of fifteen, she suddenly lost all her races. Nobody knew why.\n\n\"I was only counting seconds,\" she says today. \"[4]\" She wanted to stop. Then she visited her grandfather for a weekend. He gave her a towel and said, \"Come on. No watches.\"\n\nThey swam out as far as the red boat, very slowly, and talked about lunch. [5] Alice laughed so much that she swallowed a lot of water. On Monday she rang her trainer and told him that she would come back, but only three times a week.\n\nLast summer, she swam the 1,500 metres faster than ever before. [6] When the journalists asked her about her secret, she pointed at him. \"He's much slower than me,\" she said. \"That's the secret.\"",
   "bank": [
    [
     "A",
     "On the way back, a seal swam next to them."
    ],
    [
     "B",
     "I didn't even like water any more."
    ],
    [
     "C",
     "He offered her a place in his club."
    ],
    [
     "D",
     "She does this even in January."
    ],
    [
     "E",
     "Because of that, the sea has been closed since then."
    ],
    [
     "F",
     "She screamed as soon as her feet got wet."
    ],
    [
     "G",
     "Owen was sitting in the front row with his newspaper."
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
   "minutes": 18,
   "title": "Reading 3 – négy szöveg, hét állítás",
   "instructions": "Melyik szövegre igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "A. The Salt Museum. Put on a white coat and a helmet, and go down two hundred metres by lift. It is always twelve degrees down there, so bring a jacket. The guided tour takes an hour and a half. You can lick the walls, everybody does! It is not suitable for people who are afraid of small rooms.\n\nB. The Museum of Broken Things. A cup without a handle, a letter torn into pieces, a guitar with one string. Next to each thing you can read its story. You can also bring something of your own, and we will show it for a month. Entrance is free, but please leave something in the box.\n\nC. The Tram Museum. All of our forty trams still work, and on Sundays you can ride on them. Children may sit in the driver's seat and ring the bell. There is a café in an old tram from Lisbon. We are looking for people who would like to help us with the cleaning and painting.\n\nD. The Night Museum. This museum only opens when it gets dark. There is no light in the rooms, and blind guides lead you through a street, a market and a bar. You will hear, smell and touch everything. Please book online, as we only take groups of eight. Leave your phone at the entrance.",
   "bank": [
    [
     "A",
     "The Salt Museum"
    ],
    [
     "B",
     "The Museum of Broken Things"
    ],
    [
     "C",
     "The Tram Museum"
    ],
    [
     "D",
     "The Night Museum"
    ]
   ],
   "items": [
    {
     "q": "It is cold in this museum."
    },
    {
     "q": "You cannot see anything in this museum."
    },
    {
     "q": "Visitors can show something there themselves."
    },
    {
     "q": "This museum needs helpers."
    },
    {
     "q": "You do not have to buy a ticket."
    },
    {
     "q": "You must book before you go."
    },
    {
     "q": "You can have a drink in an unusual place there."
    }
   ]
  },
  {
   "id": "r4",
   "skill": "reading",
   "kind": "gap",
   "minutes": 20,
   "title": "Reading 4 – rövid válaszok",
   "instructions": "Olvasd el a szöveget, és válaszolj a kérdésekre. Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.",
   "text": "A letter for number 9\n\nSam Doyle was a postman in a small town in Ireland for thirty-one years. He knew every dog and every doorbell. At number 9, Church Road, there lived an old man called Mr Walsh, and in all those years, Sam had never had a letter for him. There were only bills.\n\nEvery morning at half past nine, Mr Walsh stood at the window. When Sam went past, he shook his head, and Mr Walsh nodded and closed the curtain. That went on for eleven years.\n\nOne evening in November, Sam sat down at his kitchen table and wrote a letter. \"Dear Mr Walsh,\" he wrote, \"you do not know me, but I once met you on a ship, and you told me a good joke. I have never forgotten it. How are you?\" He signed it \"Peter\", put a stamp on it and posted it at the other end of the town.\n\nThe next morning, he rang the bell at number 9. Mr Walsh's hands were shaking when he took the envelope. A week later, there was an answer in the letterbox: four pages, addressed to Peter. Mr Walsh did not remember the joke, but he had been a sailor for thirty years, and he had a lot to tell.\n\nThey wrote to each other for two years. Sam learned about storms, about whales, and about a woman in Lisbon. He never told anybody, not even his wife.\n\nThen Mr Walsh became ill, and Sam visited him in hospital in his uniform. The old man smiled. \"You've brought me a lot of letters, Sam,\" he said. \"Your handwriting is terrible. I recognised it from the parcel cards on the first day.\"\n\n\"Why didn't you say anything?\" asked Sam. \"Because then you would have stopped,\" said Mr Walsh.",
   "items": [
    {
     "q": "How long did Sam work as a postman?"
    },
    {
     "q": "What kind of post did Mr Walsh get?"
    },
    {
     "q": "What did Mr Walsh do every morning at half past nine?"
    },
    {
     "q": "What name did Sam use in his letter?"
    },
    {
     "q": "What had Mr Walsh's job been?"
    },
    {
     "q": "How long did they write to each other?"
    },
    {
     "q": "Where did they meet for the last time?"
    },
    {
     "q": "How did Mr Walsh know who Peter was?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 25,
   "title": "Writing 1 – félhivatalos e-mail",
   "min": 70,
   "max": 100,
   "task": "You visited the Tram Museum and would like to help there. Write an e-mail to the museum. In your e-mail:\n– say when you were there and what you liked,\n– say how you could help and how often,\n– ask two questions about the work."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 2 – baráti levél",
   "min": 100,
   "max": 120,
   "task": "Your English friend Alice has written: \"I spend a lot of time with my grandfather. He's taught me to swim! Who's the most important person in your family?\" Write a letter to Alice. In your letter:\n– react to what she has written,\n– describe the person who is important to you,\n– tell her about something that you did together,\n– suggest an activity for Alice's next visit."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What did you do yesterday evening?",
    "Do you prefer the sea or the mountains? Why?",
    "Situation: you are in a restaurant and have lost your wallet. I am the waiter. Start the conversation.",
    "Situation: I am your friend. I would like to have a dog, but my flat is very small. What do you say to me?",
    "We have a free day in your town, and it is raining. What can we do? Let's choose two things.",
    "Talk for a minute and a half about an older person who you like."
   ]
  }
 ]
};
