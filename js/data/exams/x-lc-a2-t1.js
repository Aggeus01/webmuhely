// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a2-t1",
 "exam": "LanguageCert",
 "level": "A2",
 "set": 1,
 "full": true,
 "minutes": 109,
 "title": "LanguageCert A2 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 774 szó és 26 kérdés, a hallás 603 szó és 26 kérdés.",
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
     "Excuse me, how do I get to the post office?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "What time does the film start?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "I've got a present for you. It's your birthday, isn't it?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "Can I borrow your pen for a moment?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "How was your weekend?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "Have you ever been to Italy?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "Would you like tea or coffee?"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "It opens at nine o'clock.",
      "Go straight on and turn left.",
      "I sent it yesterday."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "It's in the city centre.",
      "For two hours.",
      "At half past seven."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "Oh, thank you very much!",
      "Happy birthday!",
      "I'm twenty years older."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "No, it isn't mine.",
      "Yes, I can write.",
      "Of course. Here you are."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "I'm going to stay at home.",
      "Great! We went to the lake.",
      "It's on Saturday and Sunday."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "I'm from Spain.",
      "Yes, I was there last summer.",
      "Yes, it's a beautiful city."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "Yes, I would.",
      "Tea, please, with milk.",
      "I drank it this morning."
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
     "One. What did the woman lose?"
    ],
    [
     "Woman",
     "Hello. I was on the number 9 bus this morning. I've got my bag, but I left my umbrella under the seat."
    ],
    [
     "Man",
     "What colour is it?"
    ],
    [
     "Woman",
     "Red, with white flowers."
    ],
    [
     "Narrator",
     "Two. Where are the two people?"
    ],
    [
     "Man",
     "Have you got anything for a cough?"
    ],
    [
     "Woman",
     "Yes. Take this three times a day, after meals. If you aren't better on Monday, see your doctor."
    ],
    [
     "Narrator",
     "Three. What is the weather like now?"
    ],
    [
     "Woman",
     "Put on your coat, Tim. It's very windy."
    ],
    [
     "Man",
     "But it was so sunny this morning!"
    ],
    [
     "Woman",
     "I know. And it's going to rain this evening."
    ],
    [
     "Narrator",
     "Four. How much does the man pay?"
    ],
    [
     "Man",
     "How much are the tickets, please?"
    ],
    [
     "Woman",
     "Ten pounds for adults and five for children."
    ],
    [
     "Man",
     "One adult and two children, please."
    ],
    [
     "Narrator",
     "Five. What does the woman do?"
    ],
    [
     "Man",
     "Do you like your job?"
    ],
    [
     "Woman",
     "Yes, I love it. I meet people from all over the world. I show them the old town and tell them stories about our king."
    ],
    [
     "Narrator",
     "Six. What are they going to eat?"
    ],
    [
     "Man",
     "Shall I cook some fish?"
    ],
    [
     "Woman",
     "We had fish yesterday. What about pasta?"
    ],
    [
     "Man",
     "We've only got rice. Rice with vegetables?"
    ],
    [
     "Woman",
     "All right."
    ],
    [
     "Narrator",
     "Seven. When is the meeting?"
    ],
    [
     "Woman",
     "Is our meeting on Tuesday or Wednesday?"
    ],
    [
     "Man",
     "It was on Tuesday, but Mr Hill is ill. Now it's on Thursday, at the same time."
    ]
   ],
   "items": [
    {
     "q": "1. What did the woman lose?",
     "o": [
      "her bag",
      "her flowers",
      "her umbrella"
     ]
    },
    {
     "q": "2. Where are the two people?",
     "o": [
      "at a chemist's",
      "at a school",
      "in a restaurant"
     ]
    },
    {
     "q": "3. What is the weather like now?",
     "o": [
      "rainy",
      "sunny",
      "windy"
     ]
    },
    {
     "q": "4. How much does the man pay?",
     "o": [
      "15 pounds",
      "20 pounds",
      "25 pounds"
     ]
    },
    {
     "q": "5. What is the woman's job?",
     "o": [
      "She is a writer.",
      "She is a pilot.",
      "She is a tour guide."
     ]
    },
    {
     "q": "6. What are they going to eat?",
     "o": [
      "fish",
      "pasta",
      "rice"
     ]
    },
    {
     "q": "7. When is the meeting?",
     "o": [
      "on Wednesday",
      "on Tuesday",
      "on Thursday"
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
     "Hi, Julia! You look tired."
    ],
    [
     "Woman",
     "I am. My neighbours had a party, and the music was very loud. I slept only four hours."
    ],
    [
     "Man",
     "Did you talk to them?"
    ],
    [
     "Woman",
     "Yes, this morning. They were very sorry. They're going to invite me next time!"
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "Good evening. We've booked a table for four, for Mrs Lane."
    ],
    [
     "Man",
     "Welcome, Mrs Lane. Would you like to sit inside or in the garden?"
    ],
    [
     "Woman",
     "Inside, please. It's a bit cold tonight."
    ],
    [
     "Man",
     "Of course. Here's the menu. We haven't got any chicken today, I'm sorry."
    ],
    [
     "Woman",
     "That's all right. We've come for your famous tomato soup!"
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "Mum, I've got a new guitar!"
    ],
    [
     "Woman",
     "How nice! Did you buy it?"
    ],
    [
     "Man",
     "No, my music teacher gave it to me. He's got a better one now."
    ],
    [
     "Woman",
     "That's very kind of him. But please don't play after nine. Your little sister has to sleep."
    ],
    [
     "Man",
     "I'll play in the garage!"
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Why is Julia tired?",
     "o": [
      "She was at a party.",
      "It was noisy at night.",
      "She works a lot."
     ]
    },
    {
     "q": "Conversation 1: What do we learn about the neighbours?",
     "o": [
      "They have moved.",
      "They were angry.",
      "They were sorry."
     ]
    },
    {
     "q": "Conversation 2: Where does Mrs Lane want to sit?",
     "o": [
      "in the garden",
      "inside",
      "near the door"
     ]
    },
    {
     "q": "Conversation 2: What does she want to eat?",
     "o": [
      "chicken",
      "tomato salad",
      "soup"
     ]
    },
    {
     "q": "Conversation 3: Where did the boy get the guitar?",
     "o": [
      "from his teacher",
      "from a shop",
      "from his mother"
     ]
    },
    {
     "q": "Conversation 3: What does the mother ask him to do?",
     "o": [
      "to teach his sister",
      "not to play late in the evening",
      "to clean the garage"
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
     "Hello, everybody, and welcome to our swimming course. I'm your teacher, and my name is Kate Hunt. That's H, U, N, T."
    ],
    [
     "Speaker",
     "The course is every Monday and Friday. We start at a quarter to seven in the evening and swim for an hour. Please come ten minutes earlier, because you need time to change your clothes."
    ],
    [
     "Speaker",
     "Please bring a towel, some soap and a pair of plastic shoes. The floor is wet, and we don't want anybody to fall. You must also wear a swimming cap. If you haven't got one, you can buy it here for three pounds."
    ],
    [
     "Speaker",
     "There are lockers for your things. You need a one-pound coin for the locker, but you get it back."
    ],
    [
     "Speaker",
     "Please don't eat a big meal before the lesson. A banana is fine. After the lesson, you can use the sauna for free, but only on Fridays."
    ],
    [
     "Speaker",
     "The course is eight weeks long. In the last week, there's a small test. If you can swim two hundred metres, you'll get a certificate. Now, let's go to the water!"
    ]
   ],
   "items": [
    {
     "q": "The teacher's family name is ___."
    },
    {
     "q": "The course is every Monday and ___."
    },
    {
     "q": "You can buy a swimming ___ for three pounds."
    },
    {
     "q": "For the locker, you need a one-pound ___."
    },
    {
     "q": "Before the lesson, you can eat a ___."
    },
    {
     "q": "The course takes ___ weeks."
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
   "text": "1. NOTICE\nPlease do not [1] the ducks. Bread makes them ill.\n\n2. MESSAGE\nHi Sam, the train is late. I will be [2] at six, not at five. Please wait for me there. Lucy\n\n3. SIGN IN A SHOP\nBuy two T-shirts and [3] one free!\n\n4. NOTE\nDear Mrs Cole, Ben cannot do sport today because he has [4] his foot. Kind regards, Helen White\n\n5. ADVERTISEMENT\nFlat to rent: two rooms, kitchen, bathroom. It is on the top floor, and there is no [5], so you have to walk up.\n\n6. E-MAIL\nThank you for the invitation. I would love to come, [6] I am working that evening.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "eat",
      "cook",
      "feed"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "at the moment",
      "at the table",
      "at the station"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "sell",
      "give",
      "get"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "closed",
      "won",
      "hurt"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "light",
      "lift",
      "leg"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "but",
      "so",
      "because"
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
   "text": "Mr Jones and his bike\n\nMr Jones is a postman in a small town. He has ridden the same bike for forty years. [1] Every morning he takes the letters to three hundred houses.\n\nLast Tuesday he went into a house with a big parcel. When he came out, his bike was not there. [2] Mr Jones was very sad. He had to walk all day.\n\nHe told the people in the town about it. A girl called Anna had an idea. [3] After two hours, five hundred people had seen it.\n\nThe next morning, Mr Jones heard a noise outside his house. He opened the door. [4] But his bike stood in the garden. It was clean, and it had a new bell. [5] \"I am sorry,\" it said. \"I did not know that it was yours. You always bring me letters from my grandmother.\"\n\nMr Jones was happy again. [6] And when he brings a letter from a grandmother, he always looks at the person at the door a little longer.",
   "bank": [
    [
     "A",
     "He does not like the taste of it."
    ],
    [
     "B",
     "It is green, and it is very heavy."
    ],
    [
     "C",
     "She put a photo of the bike on the internet."
    ],
    [
     "D",
     "Somebody had stolen it!"
    ],
    [
     "E",
     "Now he always locks his bike."
    ],
    [
     "F",
     "There was also a small letter."
    ],
    [
     "G",
     "Nobody was there."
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
   "text": "Which place is it?\n\nA\nGreen Tree Café\nFresh sandwiches, soups and cakes. We open at six in the morning, so you can have breakfast with us before work. Dogs are welcome, and there is always a bowl of water for them. We are closed on Sundays.\n\nB\nBella Italia\nThe best pizza in town! You can eat here or take your pizza home. On Fridays there is live music from eight o'clock. Please book a table on Fridays, because we are always full. Closed on Mondays.\n\nC\nThe Old Mill\nOur restaurant is in a mill next to the river, two kilometres from the town. The children can play in the big garden. We cook only with vegetables, there is no meat or fish on our menu. Open every day from twelve to nine.\n\nD\nStation Snacks\nAre you hungry, and does your train leave in five minutes? Come to us! We have hot drinks, sandwiches and fruit. You pay with your card only. We never close: we are here for you 24 hours a day.",
   "bank": [
    [
     "A",
     "Green Tree Café"
    ],
    [
     "B",
     "Bella Italia"
    ],
    [
     "C",
     "The Old Mill"
    ],
    [
     "D",
     "Station Snacks"
    ]
   ],
   "items": [
    {
     "q": "You can hear music here."
    },
    {
     "q": "You can come here in the middle of the night."
    },
    {
     "q": "This is a good place for people who do not eat meat."
    },
    {
     "q": "You can bring your pet."
    },
    {
     "q": "You cannot pay with cash."
    },
    {
     "q": "It is not in the town."
    },
    {
     "q": "On some days it is better to phone first."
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
   "text": "A year on a ship\n\nRosa Diaz is 26 years old, and she comes from Mexico. Last year she worked on a big ship. There were three thousand passengers and one thousand workers on it. Rosa was a hairdresser. She cut hair from nine in the morning until six in the evening, and on some evenings she had to work until ten, because the passengers wanted to look nice for dinner.\n\nShe shared a small room with a woman from Poland. Her name was Ola, and she was a cook. There was no window in the room. \"At first, I never knew if it was day or night,\" says Rosa. \"But Ola always woke me up with a cup of coffee.\"\n\nThe best thing was that Rosa saw many countries. When the ship was in a harbour, the workers had a few hours free. She rode a camel in Egypt, and she ate the best fish of her life in Greece. She sent a postcard to her parents from every country. They have got twenty-eight cards on their kitchen wall now.\n\nThere was also a problem. When the sea was rough, it was difficult to cut hair. \"Once there was a big wave, and I cut off too much,\" she says. \"The woman looked in the mirror, and I thought she was going to cry. But she said that she looked ten years younger!\"\n\nNow Rosa is at home again. She has opened a small shop in her town. On the wall there is a big picture of the ship. Next month Ola is coming to visit her, and they are going to open a café next to the shop.",
   "items": [
    {
     "q": "What did Rosa do on the ship?",
     "o": [
      "She cleaned rooms.",
      "She cooked.",
      "She cut hair."
     ]
    },
    {
     "q": "Why did she sometimes work until ten o'clock?",
     "o": [
      "The passengers wanted to look good in the evening.",
      "She needed more money.",
      "She started late."
     ]
    },
    {
     "q": "What was the problem with her room?",
     "o": [
      "It was cold.",
      "It had no window.",
      "It was very loud."
     ]
    },
    {
     "q": "What did Rosa do in Egypt?",
     "o": [
      "She visited Ola.",
      "She rode an animal.",
      "She ate fish."
     ]
    },
    {
     "q": "What do her parents have in the kitchen?",
     "o": [
      "photos of Rosa",
      "a picture of the ship",
      "postcards"
     ]
    },
    {
     "q": "What did the woman think about her short hair?",
     "o": [
      "She cried.",
      "She liked it.",
      "She was angry."
     ]
    },
    {
     "q": "What are Rosa and Ola planning?",
     "o": [
      "to work on a ship again",
      "to start a café",
      "to travel to Poland"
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
   "task": "You cannot go to your English lesson tomorrow. Write a message to your teacher, Mrs Cole. In your message:\n– say why you cannot come,\n– ask what the homework is."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Your English friend Rosa has opened a hairdresser's. Write an e-mail to Rosa. In your e-mail:\n– say something nice about her shop,\n– say what you are doing at the moment,\n– ask when you can visit her."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? How do you spell your family name?",
    "Where do you live? What do you like about your town?",
    "What did you do yesterday evening?",
    "Situation: I am a waiter. You would like to eat something. Start the conversation.",
    "Situation: I am your friend. You cannot come to my party. Tell me why.",
    "Talk for one minute about your favourite café or restaurant."
   ]
  }
 ]
};
