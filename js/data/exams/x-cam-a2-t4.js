// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a2-t4",
 "exam": "Cambridge",
 "level": "A2",
 "set": 4,
 "full": true,
 "minutes": 99,
 "title": "Cambridge A2 – 4. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 565 szó és 18 kérdés, a hallás 861 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. SIGN IN A MUSEUM\nChildren must stay with their parents at all times.\n\n2. TEXT MESSAGE\nHi Mum, the match is finished, and we won! We are having pizza now. No dinner for me, please. Alex\n\n3. NOTICE AT A CAMPSITE\nThe shop closes at noon on Sundays. Buy your milk and bread before then.\n\n4. E-MAIL\nHi team, the meeting on Thursday will be in room 4 and not in room 2. The time is the same.\n\n5. LABEL IN A PULLOVER\nWash by hand in cold water. Do not iron.\n\n6. NOTE ON A BIKE\nFor sale! Nearly new, but too small for me now. Speak to Finn in class 7.",
   "items": [
    {
     "q": "1. What does the sign say?",
     "o": [
      "Children cannot come in.",
      "Children must be quiet.",
      "Children cannot walk around alone."
     ]
    },
    {
     "q": "2. What does Alex tell his mother?",
     "o": [
      "He wants pizza for dinner.",
      "He is not going to eat at home.",
      "He has lost the match."
     ]
    },
    {
     "q": "3. When can you not buy bread?",
     "o": [
      "on Sunday morning",
      "on Sunday afternoon",
      "on Saturday morning"
     ]
    },
    {
     "q": "4. What has changed?",
     "o": [
      "the day",
      "the time",
      "the place"
     ]
    },
    {
     "q": "5. What must you not do with the pullover?",
     "o": [
      "wear it when it is cold",
      "wash it by hand",
      "wash it in hot water"
     ]
    },
    {
     "q": "6. Why is Finn selling his bike?",
     "o": [
      "He has grown.",
      "He needs money.",
      "It is very old."
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 8,
   "title": "Reading 2 – három szöveg, hét kérdés",
   "instructions": "Kiről szól az állítás? Egy betűt többször is használhatsz.",
   "text": "Three first jobs\n\nSandra\nMy first job was in a fish factory. I was eighteen, and I had to put the fish into tins. I wore three pullovers, because it was so cold. After work nobody wanted to sit next to me on the bus! But I met my husband there, so I cannot say anything bad about it. He still likes fish. I do not.\n\nPhilip\nI was a paper boy when I was twelve. I took newspapers to sixty houses before school. I got up at five, and my mother always made me hot chocolate. One dog did not like me at all, and I had to climb a tree twice. With my first money I bought a watch. I am 58 now, and I am still wearing it.\n\nTara\nI sold tickets at a small theatre. I was a student at that time. I only had to work for an hour before the play, and then I could watch it for free. I saw one play forty times! One evening an actress was ill, and I knew every word. So I went on stage. Now I am an actress myself.",
   "bank": [
    [
     "A",
     "Sandra"
    ],
    [
     "B",
     "Philip"
    ],
    [
     "C",
     "Tara"
    ]
   ],
   "items": [
    {
     "q": "Who had problems with an animal?"
    },
    {
     "q": "Who met a future partner at work?"
    },
    {
     "q": "Who found a new job because of the first one?"
    },
    {
     "q": "Who had to work in a cold place?"
    },
    {
     "q": "Who still has something from that time?"
    },
    {
     "q": "Who worked in the evenings?"
    },
    {
     "q": "Who was the youngest at the first job?"
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "choice",
   "minutes": 8,
   "title": "Reading 3 – hosszabb szöveg",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "The park with no rubbish\n\nTwo years ago, Mill Park was a sad place. There were old bottles and plastic bags everywhere, and nobody wanted to sit there. Mrs Dora Lamb, who is 68, lives opposite the park. Every morning she looked out of her window and got angry. She wrote three letters to the town hall, but nothing happened.\n\nSo one morning she took a bag and started to clean the park alone. It took her four hours to clean one small corner. The next day it was dirty again. \"I nearly cried,\" says Mrs Lamb. \"But then I had an idea.\"\n\nShe bought some cheap plates at a market and painted a number on each of them. She hid them in the park, under the rubbish. Then she told the children in her street about it. \"If you find a plate,\" she said, \"I will bake you a cake. But you have to bring me a full bag of rubbish, too.\" On the first Saturday, seven children came. After a month there were fifty, and many of them brought their parents.\n\nMrs Lamb baked so many cakes that her oven broke. The baker in her street heard about it. Now he gives her twenty cakes every Saturday, and he does not want any money for them.\n\nToday Mill Park is so clean that it is hard to fill a bag. \"The children complain about it,\" laughs Mrs Lamb. She has a new plan, though. The park needs flowers, and she still has a lot of plates.",
   "items": [
    {
     "q": "What did Mrs Lamb do first about the rubbish?",
     "o": [
      "She talked to the children.",
      "She wrote to the town hall.",
      "She cleaned the park."
     ]
    },
    {
     "q": "Why was Mrs Lamb sad after the first day?",
     "o": [
      "Nobody had helped her.",
      "People had left new rubbish.",
      "She was very tired."
     ]
    },
    {
     "q": "What did the children have to do to get a cake?",
     "o": [
      "paint a plate",
      "bring their parents",
      "find a plate and collect rubbish"
     ]
    },
    {
     "q": "How does the baker help?",
     "o": [
      "He repaired her oven.",
      "He gives her cakes for free.",
      "He sells her cheap cakes."
     ]
    },
    {
     "q": "What is the children's problem now?",
     "o": [
      "There are not enough cakes.",
      "There is not enough rubbish.",
      "The plates are broken."
     ]
    }
   ]
  },
  {
   "id": "r4",
   "skill": "use",
   "kind": "choice",
   "minutes": 6,
   "title": "Reading 4 – szövegkiegészítés",
   "instructions": "Válaszd ki a helyre illő szót.",
   "text": "The bicycle\n\nThe first bicycle had no pedals. A German man [1] it in 1817, and it was made of wood. People sat on it and pushed it with [2] feet. It was [3] than walking, but it was hard to stop.\n\nLater, there were bicycles with a very big front wheel. They were dangerous, because the rider sat so [4]. [5] he fell off, he often broke an arm. The bicycle that we know today is about 140 years old. There are now more than a billion bicycles [6] the world.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "cooked",
      "grew",
      "built"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "their",
      "them",
      "they"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "fast",
      "fastest",
      "faster"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "deep",
      "short",
      "high"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "So",
      "If",
      "That"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "at",
      "in",
      "on"
     ]
    }
   ]
  },
  {
   "id": "r5",
   "skill": "use",
   "kind": "gap",
   "minutes": 6,
   "title": "Reading 5 – nyitott szövegkiegészítés",
   "instructions": "Minden helyre pontosan egy szót írj.",
   "text": "Hi Sofie,\n\nI have [1] some great news! My sister [2] a baby last night. It is a girl, and [3] name is Clara. She is very small, and she sleeps [4] the time. I am [5] to visit them this afternoon. Do you want to come with me? We can meet in front [6] the hospital at three.\n\nLove,\nJenny",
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
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 10,
   "title": "Writing 1 – rövid üzenet",
   "min": 25,
   "max": 45,
   "task": "Your friend Jenny wants to visit her sister and the new baby with you. Write a message to Jenny. Say:\n– that you are happy about the news,\n– when you can come,\n– what present you will bring.\nWrite 25 words or more."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – képtörténet",
   "min": 35,
   "max": 60,
   "task": "Look at the story in three pictures. Write the story. Write 35 words or more.\nPicture 1: An old woman is standing in a park. There is a lot of rubbish.\nPicture 2: Many children are putting the rubbish into bags.\nPicture 3: They are all sitting on the grass and eating cake."
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 1 – öt rövid helyzet",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. What is the boy's favourite subject?"
    ],
    [
     "Woman",
     "You're good at maths, Kevin. Is it your favourite subject?"
    ],
    [
     "Boy",
     "No, I like biology best. History is interesting, too, but we've got too many tests."
    ],
    [
     "Narrator",
     "Two. What did the woman buy at the market?"
    ],
    [
     "Man",
     "Did you get the cheese and the apples?"
    ],
    [
     "Woman",
     "The apples were too expensive, and I didn't see any cheese. I only got some honey."
    ],
    [
     "Narrator",
     "Three. How is the girl going to get home?"
    ],
    [
     "Girl",
     "Dad, I've missed the bus. Can you come and get me?"
    ],
    [
     "Man",
     "I'm sorry, I'm at work. Ask Mrs Hill. She's got her car today, and she lives near us."
    ],
    [
     "Girl",
     "OK, I'll ask her."
    ],
    [
     "Narrator",
     "Four. Which picture did the man paint?"
    ],
    [
     "Woman",
     "Is this your picture, the one with the boat?"
    ],
    [
     "Man",
     "No, my wife painted that. Mine is next to it, the one with the bridge. Do you see the horses? My daughter did that one."
    ],
    [
     "Narrator",
     "Five. How long is the woman going to stay in Paris?"
    ],
    [
     "Man",
     "Are you going to Paris for a week?"
    ],
    [
     "Woman",
     "I'd like to, but I've only got four days. The journey there takes a whole day, so I've got three days in the city."
    ]
   ],
   "items": [
    {
     "q": "1. What is the boy's favourite subject?",
     "o": [
      "biology",
      "history",
      "maths"
     ]
    },
    {
     "q": "2. What did the woman buy?",
     "o": [
      "cheese",
      "apples",
      "honey"
     ]
    },
    {
     "q": "3. How is the girl probably going to get home?",
     "o": [
      "in her father's car",
      "in a neighbour's car",
      "by bus"
     ]
    },
    {
     "q": "4. Which picture did the man paint?",
     "o": [
      "the one with the bridge",
      "the one with the boat",
      "the one with the horses"
     ]
    },
    {
     "q": "5. How many days will the woman have in Paris?",
     "o": [
      "four",
      "seven",
      "three"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 6,
   "title": "Listening 2 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Man",
     "Welcome to the Riverside Hostel! I'm Victor. Let me give you some information before you go to your rooms."
    ],
    [
     "Man",
     "Breakfast is from half past seven to ten, in the room behind me. There's coffee, tea, bread and fruit. If you want eggs, you can cook them in the kitchen."
    ],
    [
     "Man",
     "The kitchen is on the second floor. Please wash your plates after you've used them. And write your name on your food! Last week somebody ate my yoghurt."
    ],
    [
     "Man",
     "The front door closes at eleven at night. After that, you need a code. It's 4 9 2 7. Please don't give it to anybody."
    ],
    [
     "Man",
     "You can rent a bike here. It's six pounds a day. We've also got free maps of the city."
    ],
    [
     "Man",
     "Tonight we're having a film evening in the garden. It starts at nine. Bring a jacket, because it gets cold. Any questions? No? Then have a good time!"
    ]
   ],
   "items": [
    {
     "q": "Breakfast starts at ___."
    },
    {
     "q": "The kitchen is on the ___ floor."
    },
    {
     "q": "The code for the door: ___"
    },
    {
     "q": "You can rent a ___ for six pounds a day."
    },
    {
     "q": "Tonight there is a film in the ___."
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 3 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Woman",
     "Hi, Marcus. Is it true that you live on an island now?"
    ],
    [
     "Man",
     "Yes, since January. It's a very small island, with only sixty people. I'm the baker there."
    ],
    [
     "Woman",
     "Why did you leave the city?"
    ],
    [
     "Man",
     "I read that the island needed a baker. The old one was eighty, and he wanted to stop. I'd worked in a big bakery with thirty people, and I didn't even know their names."
    ],
    [
     "Woman",
     "And do you know everybody now?"
    ],
    [
     "Man",
     "Of course! I know what everybody eats for breakfast, too."
    ],
    [
     "Woman",
     "What was difficult for you at the beginning?"
    ],
    [
     "Man",
     "Not the work, and not the weather. But everything stops at eight in the evening. There's no cinema, no restaurant. I didn't know what to do. Now I'm learning to play the accordion."
    ],
    [
     "Woman",
     "And how do you get your flour?"
    ],
    [
     "Man",
     "It comes on the ship every Monday. In February there was a storm, and the ship didn't come for ten days. I had only one bag left. So I made very small rolls, and everybody got one."
    ],
    [
     "Woman",
     "Did people complain?"
    ],
    [
     "Man",
     "No, they brought me fish! They said that a baker has to eat, too."
    ],
    [
     "Woman",
     "Will you stay there?"
    ],
    [
     "Man",
     "I think so. The old baker comes every morning and tells me what I'm doing wrong. I'd miss him."
    ]
   ],
   "items": [
    {
     "q": "What is Marcus's job?",
     "o": [
      "He is a cook in a restaurant.",
      "He works on a ship.",
      "He makes bread."
     ]
    },
    {
     "q": "What did he not like about his old job?",
     "o": [
      "He did not know the people.",
      "He had to get up early.",
      "It was too far from home."
     ]
    },
    {
     "q": "What was difficult on the island at first?",
     "o": [
      "the weather",
      "the evenings",
      "the work"
     ]
    },
    {
     "q": "What happened in February?",
     "o": [
      "There was not enough flour.",
      "Marcus was ill.",
      "The bakery was closed."
     ]
    },
    {
     "q": "Who comes to see Marcus every day?",
     "o": [
      "a music teacher",
      "the old baker",
      "a fisherman"
     ]
    }
   ]
  },
  {
   "id": "l4",
   "skill": "listening",
   "kind": "choice",
   "minutes": 6,
   "title": "Listening 4 – öt rövid beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. You hear a woman talking about a hotel. What was the problem?"
    ],
    [
     "Woman",
     "The room was clean, and the food was excellent. But there was building work next door, and it started at six every morning!"
    ],
    [
     "Narrator",
     "Two. You hear a man talking to his daughter. What is he doing?"
    ],
    [
     "Man",
     "Hold it with both hands, that's right. Look at the road and not at your feet. I'm holding the seat. Now go! You're riding it alone!"
    ],
    [
     "Narrator",
     "Three. You hear a message. Who is speaking?"
    ],
    [
     "Man",
     "Hello, Mrs Fisher. I've got a parcel for you, but nobody opened the door. I've left it with your neighbour at number 12."
    ],
    [
     "Narrator",
     "Four. You hear two friends talking. What are they going to do?"
    ],
    [
     "Woman",
     "I'd love to go to the zoo, but look at those clouds."
    ],
    [
     "Man",
     "You're right. We could go bowling instead."
    ],
    [
     "Woman",
     "Good idea. I'll phone them and ask if there's a place."
    ],
    [
     "Narrator",
     "Five. You hear a woman on the radio. What is she giving advice about?"
    ],
    [
     "Woman",
     "Don't look at your phone in bed. Drink some warm milk, and open the window for ten minutes. And go to bed at the same time every day."
    ]
   ],
   "items": [
    {
     "q": "1. What was the problem with the hotel?",
     "o": [
      "The food was bad.",
      "It was loud.",
      "It was dirty."
     ]
    },
    {
     "q": "2. What is the man doing?",
     "o": [
      "teaching his daughter to drive",
      "teaching his daughter to ride a bike",
      "playing football with his daughter"
     ]
    },
    {
     "q": "3. Who is speaking?",
     "o": [
      "a shop assistant",
      "a postman",
      "a neighbour"
     ]
    },
    {
     "q": "4. What are they going to do?",
     "o": [
      "go to the zoo",
      "stay at home",
      "go bowling"
     ]
    },
    {
     "q": "5. What is the advice about?",
     "o": [
      "how to sleep better",
      "how to lose weight",
      "how to use your phone"
     ]
    }
   ]
  },
  {
   "id": "l5",
   "skill": "listening",
   "kind": "pick",
   "minutes": 6,
   "title": "Listening 5 – párosítás",
   "instructions": "Két ismerős beszélget. Válaszd ki mindenkihez, ami hozzá tartozik (A–H). Három felesleges.",
   "script": [
    [
     "Woman",
     "I've got the photos from our holiday, Paul. We all looked so funny! Look at Dad."
    ],
    [
     "Man",
     "Oh yes, he fell into the lake in his suit!"
    ],
    [
     "Woman",
     "And here's Aunt Vera. She's asleep on the beach, and there's a bird on her head."
    ],
    [
     "Man",
     "Great! Where's Grandpa?"
    ],
    [
     "Woman",
     "Here. He won the dancing competition, do you remember? He's holding the cup."
    ],
    [
     "Man",
     "He was so proud. And who's this behind the big ice cream?"
    ],
    [
     "Woman",
     "That's little Nina. You can only see her eyes. She ate the whole thing!"
    ],
    [
     "Man",
     "And what about Mum?"
    ],
    [
     "Woman",
     "Mum was driving the boat. She was so fast that everybody was shouting."
    ],
    [
     "Man",
     "And there's a picture of me, too. I look awful."
    ],
    [
     "Woman",
     "Yes, you were repairing the car, and your face was black!"
    ]
   ],
   "bank": [
    [
     "A",
     "dancing"
    ],
    [
     "B",
     "driving a boat"
    ],
    [
     "C",
     "eating ice cream"
    ],
    [
     "D",
     "falling into the water"
    ],
    [
     "E",
     "playing cards"
    ],
    [
     "F",
     "repairing a car"
    ],
    [
     "G",
     "riding a horse"
    ],
    [
     "H",
     "sleeping"
    ]
   ],
   "items": [
    {
     "q": "Dad"
    },
    {
     "q": "Aunt Vera"
    },
    {
     "q": "Grandpa"
    },
    {
     "q": "Nina"
    },
    {
     "q": "Mum"
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How old are you?",
    "What do you usually have for lunch? Where do you eat it?",
    "Tell me something about your best friend.",
    "Here are some jobs: baker, postman, teacher, nurse, bus driver. Which ones would you like? Why?",
    "Which of these jobs is the most difficult? Why?",
    "Would you like to work alone or in a team? Why?"
   ]
  }
 ]
};
