// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2-t6",
 "exam": "ECL",
 "level": "A2",
 "set": 6,
 "full": true,
 "minutes": 105,
 "title": "ECL A2 – 6. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 429 szó és 20 kérdés, a hallás 482 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Olvasás 1 – hiányzó részek",
   "instructions": "A szövegből tíz részt kivettünk. Válaszd ki, melyik illik az egyes helyekre. Két válasz felesleges.",
   "text": "The football granny\n\nMary Fox is 74, and she loves football. She plays [1] in Cardiff. All the players are women, and all of them are [2]. They train every Wednesday morning, even [3].\n\nMary started to play [4]. After her husband died, she was [5], and she did not go out. One day her granddaughter said, \"Come and play [6], Granny!\" They played in the garden, and Mary [7]. \"It was fantastic!\" she says.\n\nNow her team travels to other cities. Last year they went to Portugal [8] and played against a team there. They lost three to one, but after the match, both teams [9].\n\nMary feels healthy and strong. She has got twenty new friends, and there is only [10]: her favourite television programme is on Wednesdays.",
   "bank": [
    [
     "A",
     "with a pencil"
    ],
    [
     "B",
     "under the table"
    ],
    [
     "C",
     "when it is raining"
    ],
    [
     "D",
     "ate cake together"
    ],
    [
     "E",
     "for a real team"
    ],
    [
     "F",
     "one problem"
    ],
    [
     "G",
     "very sad"
    ],
    [
     "H",
     "by plane"
    ],
    [
     "I",
     "six years ago"
    ],
    [
     "J",
     "over sixty"
    ],
    [
     "K",
     "with me"
    ],
    [
     "L",
     "broke a window"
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
    },
    {
     "q": "[7]"
    },
    {
     "q": "[8]"
    },
    {
     "q": "[9]"
    },
    {
     "q": "[10]"
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 18,
   "title": "Olvasás 2 – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "My first day at work\n\nHi Nina,\n\nI started my new job on Monday! I am working in a hotel for the summer, at the reception. I want to tell you about my first day, because it was terrible!\n\nI got up at half past five and put on my new white shirt. On the way I bought a coffee, and a man on a bike hit my arm. You can guess what my shirt looked like! I had no time to go home, so I turned my shirt round.\n\nAt seven I met my boss, Mrs Stone. She looked at my shirt, but she did not say anything. She showed me the computer, the keys and the telephone. Then she went to a meeting, and I was alone.\n\nThe first guest was a man from Japan. He wanted a taxi to the airport. I called the taxi, but I said \"station\" and not \"airport\". He came back after an hour. He was very polite, but his plane was gone. I found another flight for him, and he smiled again.\n\nThen the phone rang. It was a woman in room 12. There was a mouse in her bathroom! I took a box and ran up the stairs. I caught the mouse, but the box had a hole. Now there is a mouse on the second floor.\n\nAt three o'clock, I was finished. Mrs Stone gave me an envelope. \"Oh no,\" I thought, \"I have lost my job.\" But in the envelope there was a new shirt. \"On my first day,\" she said, \"I lost a guest's dog.\" I really like her.\n\nI am going back tomorrow. Please think of me!\n\nLove,\nElla",
   "items": [
    {
     "q": "Where does Ella work?",
     "o": [
      "at an airport",
      "in a shop",
      "in a hotel"
     ]
    },
    {
     "q": "What happened on the way to work?",
     "o": [
      "She missed the bus.",
      "She fell off her bike.",
      "She got coffee on her shirt."
     ]
    },
    {
     "q": "What did Mrs Stone say about the shirt?",
     "o": [
      "nothing",
      "that it was dirty",
      "that it was nice"
     ]
    },
    {
     "q": "What did the man from Japan want?",
     "o": [
      "a plane ticket",
      "a taxi",
      "a room"
     ]
    },
    {
     "q": "What was Ella's mistake?",
     "o": [
      "She sent the man to the wrong place.",
      "She was impolite.",
      "She forgot to call."
     ]
    },
    {
     "q": "How did the man feel at the end?",
     "o": [
      "happy",
      "angry",
      "ill"
     ]
    },
    {
     "q": "What was in the bathroom of room 12?",
     "o": [
      "an animal",
      "a bag",
      "a hole"
     ]
    },
    {
     "q": "Where is the mouse now?",
     "o": [
      "in the street",
      "on the second floor",
      "in the box"
     ]
    },
    {
     "q": "What was in the envelope?",
     "o": [
      "a letter",
      "some money",
      "some clothes"
     ]
    },
    {
     "q": "What does Ella think about her boss?",
     "o": [
      "She likes her.",
      "She thinks that she is unfair.",
      "She is afraid of her."
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 17,
   "title": "Írás 1 – e-mail",
   "min": 45,
   "max": 60,
   "task": "You have a new job or a new school. Write an e-mail to your English friend Ella. Write about:\n- when you started and where it is\n- what the people are like\n- what you like and what you do not like"
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 18,
   "title": "Írás 2 – hirdetés",
   "min": 45,
   "max": 60,
   "task": "You would like to play a sport or do a hobby with other people. Write a short text for the internet. Write about:\n- what you want to do\n- when you have time\n- who you are looking for"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 1 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Lisa",
     "Hi, Dad! What are you doing?"
    ],
    [
     "Dad",
     "I'm looking for a present for your grandmother. It's her birthday on Saturday. Have you got an idea?"
    ],
    [
     "Lisa",
     "What about a book?"
    ],
    [
     "Dad",
     "She can't see very well now. Reading is difficult for her."
    ],
    [
     "Lisa",
     "Flowers, then?"
    ],
    [
     "Dad",
     "She always gets flowers. Uncle Jim is going to bring some, too."
    ],
    [
     "Lisa",
     "What does she like doing?"
    ],
    [
     "Dad",
     "She likes listening to the radio, and she loves talking to people."
    ],
    [
     "Lisa",
     "Then buy her a new phone, with big numbers."
    ],
    [
     "Dad",
     "That's a good idea! But is it expensive?"
    ],
    [
     "Lisa",
     "I've seen one for 35 pounds, in the shop at the station."
    ],
    [
     "Dad",
     "Great! I'll go there tomorrow after work."
    ],
    [
     "Lisa",
     "Can I come with you? I need some new headphones. My old ones are broken."
    ],
    [
     "Dad",
     "All right. Let's meet in front of the shop at five."
    ],
    [
     "Lisa",
     "At five I'm still at my piano lesson. Half past five?"
    ],
    [
     "Dad",
     "Fine. And what are we going to cook on Saturday? Twelve people are coming!"
    ],
    [
     "Lisa",
     "Let's make a big salad and some chicken. And Mum can bake an apple pie."
    ],
    [
     "Dad",
     "Mum's working on Saturday. I'll make the pie."
    ],
    [
     "Lisa",
     "Oh, Dad! Do you remember your last pie? The dog didn't eat it!"
    ],
    [
     "Dad",
     "That's true. Let's buy a cake, then."
    ],
    [
     "Lisa",
     "Where are we having the party? In the garden?"
    ],
    [
     "Dad",
     "Yes, if it's sunny. If not, we'll all sit in the living room."
    ],
    [
     "Lisa",
     "I'll ask the neighbours for some chairs."
    ],
    [
     "Dad",
     "Thank you, Lisa. You're a great help!"
    ]
   ],
   "items": [
    {
     "q": "What are they looking for?",
     "o": [
      "a birthday present",
      "a radio",
      "a cake"
     ]
    },
    {
     "q": "Why is a book not a good idea?",
     "o": [
      "She does not like reading.",
      "Her eyes are not good.",
      "She has too many books."
     ]
    },
    {
     "q": "Who is going to bring flowers?",
     "o": [
      "Uncle Jim",
      "Lisa",
      "the neighbours"
     ]
    },
    {
     "q": "What does the grandmother love?",
     "o": [
      "playing the piano",
      "cooking",
      "talking to people"
     ]
    },
    {
     "q": "What are they going to buy?",
     "o": [
      "flowers",
      "a book",
      "a telephone"
     ]
    },
    {
     "q": "What does Lisa need?",
     "o": [
      "headphones",
      "a phone",
      "a piano"
     ]
    },
    {
     "q": "When are they meeting?",
     "o": [
      "at 5.00",
      "at 4.30",
      "at 5.30"
     ]
    },
    {
     "q": "How many people are coming on Saturday?",
     "o": [
      "twelve",
      "two",
      "twenty"
     ]
    },
    {
     "q": "What are they going to do about the cake?",
     "o": [
      "bake one",
      "buy one",
      "ask the mother"
     ]
    },
    {
     "q": "What does Lisa want to get from the neighbours?",
     "o": [
      "chairs",
      "plates",
      "a dog"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – tájékoztató, jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Good evening, ladies and gentlemen. Welcome to the night train from London to Fort William in Scotland. My name is George, and I am here for you all night."
    ],
    [
     "Speaker",
     "We are leaving in five minutes, at a quarter past nine. We arrive in Fort William tomorrow morning at ten o'clock. The journey is about eight hundred kilometres."
    ],
    [
     "Speaker",
     "Every room has two beds, a lamp and a small table. There is a bottle of water for each person on the table. The toilets are at the end of the carriage. If you are cold, there is another blanket under the bed."
    ],
    [
     "Speaker",
     "The restaurant is in carriage number six. It is open until midnight. You can get hot meals there, but I like the soup best. It is made with fish, and it comes from a very old recipe."
    ],
    [
     "Speaker",
     "Breakfast is included in your ticket. I will bring it to your room at eight o'clock. Please tell me tonight if you would like tea or coffee."
    ],
    [
     "Speaker",
     "Tomorrow morning, please get up early and look out of the window. You will see mountains and lakes. At seven o'clock, you can often see big deer next to the line. Last week a passenger counted sixty of them!"
    ],
    [
     "Speaker",
     "Please close your door at night, and keep your money with you. Smoking is not allowed on the train. If you have a problem, press the green button over your bed. I will come at once. Now I wish you a good night!"
    ]
   ],
   "items": [
    {
     "q": "What is the name of the man who is speaking?"
    },
    {
     "q": "What time does the train leave?"
    },
    {
     "q": "How many beds are there in a room?"
    },
    {
     "q": "What is there on the table?"
    },
    {
     "q": "Where can you find another blanket?"
    },
    {
     "q": "Which carriage is the restaurant in?"
    },
    {
     "q": "What is the soup made with?"
    },
    {
     "q": "When does George bring the breakfast?"
    },
    {
     "q": "Which animals can you see in the morning?"
    },
    {
     "q": "What colour is the button over the bed?"
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "How do you spell your family name? What is your address?",
    "Do you like sport? Which sport do you do or watch?",
    "What time do you get up and go to bed?",
    "Look at a picture of a birthday party. What can you see? What are the people doing?",
    "You are at the station, and you want to go to Scotland. I work there. Ask me about the train."
   ]
  }
 ]
};
