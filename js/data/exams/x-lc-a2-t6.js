// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a2-t6",
 "exam": "LanguageCert",
 "level": "A2",
 "set": 6,
 "full": true,
 "minutes": 109,
 "title": "LanguageCert A2 – 6. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 751 szó és 26 kérdés, a hallás 700 szó és 26 kérdés.",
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
     "Are you ready to order?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "Who's that woman in the photo?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "My phone's not working. Can I use yours?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "What would you like to do this evening?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "How far is it to the castle?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "I'm sorry, I've forgotten your name."
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "You've got a lovely garden!"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "Yes, I've read it.",
      "Yes, it's very tidy.",
      "Yes, I'll have the fish, please."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "She took it in Rome.",
      "It's in my bag.",
      "That's my aunt Rosie."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "Sure. Here it is.",
      "It's 07700.",
      "You're working too much."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "I went to a concert.",
      "I'd like to stay at home and read.",
      "I like evenings."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "About three kilometres.",
      "It's very old.",
      "On a hill."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "Yes, I remember it well.",
      "No problem. It's Carla.",
      "I forgot my keys, too."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "I'm sorry, it isn't mine.",
      "Yes, I'd love one.",
      "Thank you. My wife loves flowers."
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
     "One. What is the man looking for?"
    ],
    [
     "Man",
     "Excuse me, is there a baker's in this street?"
    ],
    [
     "Woman",
     "There was one, but now it's a bank. You can get bread at the supermarket."
    ],
    [
     "Man",
     "Thanks. I only want some rolls."
    ],
    [
     "Narrator",
     "Two. Who is Lucas?"
    ],
    [
     "Woman",
     "Is Lucas your brother?"
    ],
    [
     "Man",
     "No, he's my sister's son. We're nearly the same age, so everybody thinks that we're brothers."
    ],
    [
     "Narrator",
     "Three. What did the woman do on Saturday?"
    ],
    [
     "Man",
     "Was it nice at the lake on Saturday?"
    ],
    [
     "Woman",
     "We didn't go. It was raining, so I stayed in bed and read a book."
    ],
    [
     "Narrator",
     "Four. What colour is the new kitchen?"
    ],
    [
     "Man",
     "I liked the white kitchen."
    ],
    [
     "Woman",
     "Me too, but it gets dirty so quickly. So we took the green one. The table's brown."
    ],
    [
     "Narrator",
     "Five. Why can't the man come to the concert?"
    ],
    [
     "Woman",
     "Can't you come because of the baby?"
    ],
    [
     "Man",
     "No, my mother's looking after her. But I don't feel well. I've got a cold."
    ],
    [
     "Narrator",
     "Six. How did the woman hear about the job?"
    ],
    [
     "Man",
     "Did you see the job in the newspaper?"
    ],
    [
     "Woman",
     "No, I was having lunch in the restaurant, and the boss asked me. He needed somebody for that same evening!"
    ],
    [
     "Narrator",
     "Seven. What does the man want the woman to do?"
    ],
    [
     "Man",
     "I'm going out now. The cat's had her dinner, and I've closed the windows. Could you water the plants?"
    ],
    [
     "Woman",
     "Of course."
    ]
   ],
   "items": [
    {
     "q": "1. What does the man want to buy?",
     "o": [
      "bread rolls",
      "shoes",
      "a newspaper"
     ]
    },
    {
     "q": "2. Who is Lucas?",
     "o": [
      "the man's son",
      "the man's brother",
      "the man's nephew"
     ]
    },
    {
     "q": "3. What did the woman do on Saturday?",
     "o": [
      "She worked.",
      "She swam.",
      "She read."
     ]
    },
    {
     "q": "4. What colour is the new kitchen?",
     "o": [
      "white",
      "green",
      "brown"
     ]
    },
    {
     "q": "5. Why can't the man come to the concert?",
     "o": [
      "He has to look after the baby.",
      "He is ill.",
      "His mother is visiting him."
     ]
    },
    {
     "q": "6. How did the woman hear about the job?",
     "o": [
      "A friend told her.",
      "She read about it.",
      "The boss told her."
     ]
    },
    {
     "q": "7. What should the woman do?",
     "o": [
      "give the plants some water",
      "close the windows",
      "feed the cat"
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
     "Good evening. I've got a room for tonight. My name's Wood."
    ],
    [
     "Woman",
     "Good evening, Mr Wood. I'm sorry, but I can't find your name."
    ],
    [
     "Man",
     "I booked it on the internet last week. Look, here's the e-mail."
    ],
    [
     "Woman",
     "Oh, I see. This is for the Park Hotel. We're the Garden Hotel."
    ],
    [
     "Man",
     "Oh no! Is it far?"
    ],
    [
     "Woman",
     "It's just across the street. Everybody makes that mistake!"
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "Hi, Ryan! What are you doing with that guitar?"
    ],
    [
     "Man",
     "I'm selling it. I need the money for my driving lessons."
    ],
    [
     "Woman",
     "But you love that guitar!"
    ],
    [
     "Man",
     "I know. But I've got two, and this one's too small for me."
    ],
    [
     "Woman",
     "How much do you want for it? My sister would like to learn the guitar."
    ],
    [
     "Man",
     "For your sister, 50 pounds. And I can give her the first lesson."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "Granny, how did you and Grandpa meet?"
    ],
    [
     "Woman",
     "At a dance. He stepped on my foot, and I had to go home."
    ],
    [
     "Man",
     "And then?"
    ],
    [
     "Woman",
     "The next day he came to our house with a box of chocolates. My father opened the door, and Grandpa was so nervous that he gave the chocolates to him!"
    ],
    [
     "Man",
     "And did you get any?"
    ],
    [
     "Woman",
     "No. My father ate them all, and he said that he was a very nice young man."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What is Mr Wood's problem?",
     "o": [
      "The hotel is full.",
      "He has forgotten his name.",
      "He is in the wrong hotel."
     ]
    },
    {
     "q": "Conversation 1: Where is the hotel that he booked?",
     "o": [
      "in the park",
      "in another town",
      "near this hotel"
     ]
    },
    {
     "q": "Conversation 2: Why is Ryan selling his guitar?",
     "o": [
      "It is broken.",
      "He does not like it.",
      "He needs money."
     ]
    },
    {
     "q": "Conversation 2: Who is the guitar probably going to be for?",
     "o": [
      "the woman",
      "the woman's sister",
      "Ryan's teacher"
     ]
    },
    {
     "q": "Conversation 3: Why did the grandmother go home from the dance?",
     "o": [
      "Her foot hurt.",
      "She was bored.",
      "Her father was waiting."
     ]
    },
    {
     "q": "Conversation 3: Who ate the chocolates?",
     "o": [
      "the grandmother's father",
      "the grandmother",
      "the grandfather"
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
     "Good afternoon, and welcome to Radio Hill. Here's what is on in our town this weekend."
    ],
    [
     "Speaker",
     "On Friday evening there's a quiz at the White Horse pub. You can come alone or in a team of four. The winners get a free dinner. It starts at eight."
    ],
    [
     "Speaker",
     "On Saturday there's a big market in Church Street. You can buy old books, clothes and furniture. It begins early, at seven o'clock, and the best things are gone by nine! In the afternoon, there's a football match for families. If you want to play, wear a green shirt."
    ],
    [
     "Speaker",
     "On Saturday evening you can see a film in the open air. The film is called \"The Last Island\". Please bring a blanket or a chair. A ticket costs four pounds. If it rains, there won't be a film."
    ],
    [
     "Speaker",
     "On Sunday morning, our local walking club is going to the waterfall. It's a walk of about two hours. They're meeting at the church at nine. Dogs can come, too."
    ],
    [
     "Speaker",
     "On Sunday afternoon the children's choir is singing in the hospital. The patients will be happy to see you! There's coffee and cake afterwards."
    ],
    [
     "Speaker",
     "Is something missing? Please send us a message and tell us about it. Our number is 5 5 0 1 2. And now, here's some music. Have a great weekend!"
    ]
   ],
   "items": [
    {
     "q": "The winners of the quiz get a free ___."
    },
    {
     "q": "The market on Saturday begins at ___ o'clock."
    },
    {
     "q": "The football players should wear a ___ shirt."
    },
    {
     "q": "A ticket for the film costs ___ pounds."
    },
    {
     "q": "The walking club is going to the ___."
    },
    {
     "q": "On Sunday afternoon, children are singing in the ___."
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
   "text": "1. SIGN IN A LIBRARY\nPlease do not [1] in the books. Other people want to read them, too.\n\n2. TEXT MESSAGE\nI am at the party, but I do not know [2] here. When are you coming?\n\n3. NOTE ON A FRIDGE\nLisa, there is some chicken [3] from yesterday. You can have it for lunch.\n\n4. NOTICE\nThe lift is out of order. Please use the [4].\n\n5. E-MAIL\nDear Sir, I am [5] in the flat in Bridge Street. Is it still free?\n\n6. POSTCARD\nWe have been here [6] Monday, and we have already seen three castles.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "write",
      "win",
      "wear"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "anybody",
      "everywhere",
      "nobody"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "last",
      "left",
      "lost"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "stairs",
      "stones",
      "stars"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "interested",
      "interest",
      "interesting"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "for",
      "until",
      "since"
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
   "text": "The lost teddy bear\n\nSophie is three years old, and she has got a teddy bear called Bobo. [1] Last month the family flew home from Greece. At home they opened the suitcases. There was no Bobo! [2]\n\nHer father phoned the airport. The next morning he got an e-mail with a photo. [3] \"He is fine,\" the e-mail said, \"but he is a little tired.\"\n\nEvery day there was a new photo. In one of them, Bobo was having breakfast with the workers at the airport. [4] Sophie looked at the photos again and again. She was not sad any more.\n\nAfter a week, a woman came to the door. She was wearing a uniform. [5] Bobo was in it, and he had his own passport. There were stamps in it from Athens, London and Manchester.\n\nNow Bobo sleeps next to Sophie again. [6] \"Bobo, would you like to go back to the airport?\"",
   "bank": [
    [
     "A",
     "Sophie cried all night."
    ],
    [
     "B",
     "They bought four tickets for the zoo."
    ],
    [
     "C",
     "Bobo was sitting in the pilot's seat!"
    ],
    [
     "D",
     "She had a small box in her hand."
    ],
    [
     "E",
     "But sometimes she looks at him and asks a question."
    ],
    [
     "F",
     "She never goes to bed without him."
    ],
    [
     "G",
     "In another one, he was riding on a suitcase."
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
   "text": "Which flat is it?\n\nA\nSunny room\nA room in a flat with two students. We share the kitchen and the bathroom. The bus to the university stops in front of the house. No smokers, please. 280 pounds a month. You can move in tomorrow.\n\nB\nHouse by the sea\nA small house with three bedrooms and a garden. The beach is five minutes away. There is no heating, so we only rent it from May to September. Dogs are welcome. 600 pounds a week.\n\nC\nFlat in the centre\nTwo rooms on the fifth floor, with a lift and a big balcony. It has no furniture. You have a place for your car under the house. There are shops and restaurants in the same street, so it can be a bit noisy. 750 pounds a month.\n\nD\nRoom with a family\nWe are a family with two small children, and we have a free room under the roof. You do not have to pay any money. We need somebody who takes the children to school and helps them with their English. You eat with us.",
   "bank": [
    [
     "A",
     "Sunny room"
    ],
    [
     "B",
     "House by the sea"
    ],
    [
     "C",
     "Flat in the centre"
    ],
    [
     "D",
     "Room with a family"
    ]
   ],
   "items": [
    {
     "q": "You must bring your own table and bed."
    },
    {
     "q": "You cannot live here in winter."
    },
    {
     "q": "You work here, and you do not pay."
    },
    {
     "q": "You can bring an animal."
    },
    {
     "q": "This is a good place for somebody who studies."
    },
    {
     "q": "You can park here."
    },
    {
     "q": "You get your meals here."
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
   "text": "The oldest pupil\n\nEvery morning at eight, Walter Hughes takes his bag and walks to school. There are many children on the way, and they all say hello to him. Walter is 79 years old, and he is in class two.\n\nWalter grew up on a farm in Wales. He had nine brothers and sisters, and his father was often ill. Walter had to work with the animals, so he only went to school for one winter. Later he worked as a builder. Nobody knew that he could not read. When somebody gave him a letter, he always said, \"I have forgotten my glasses.\"\n\nHis wife knew it, of course. She read everything to him: the newspaper, the letters and the menus in restaurants. Four years ago she died. One day Walter found an envelope in her drawer. His name was on it. He could read that, but he could not read the letter. He did not want to show it to anybody.\n\nThe next week, he went to the village school and asked if he could learn there. The teacher, Miss Evans, gave him a chair next to the window. \"The chair is a bit small,\" says Walter, \"but the children are kind. They explain everything to me, and I repair their bikes.\"\n\nIt was hard work. After a year and a half, Walter took the letter out of the drawer again. It took him an hour to read it. What was in it? Walter smiles. \"I will not tell you everything,\" he says. \"But the last line was this: 'I knew that you would read this one day.'\"",
   "items": [
    {
     "q": "How old is Walter?",
     "o": [
      "eighty-nine",
      "seventy-nine",
      "eight"
     ]
    },
    {
     "q": "Why did he not go to school as a child?",
     "o": [
      "There was no school.",
      "He was ill.",
      "He had to work."
     ]
    },
    {
     "q": "What did he say when people gave him something to read?",
     "o": [
      "that he did not have his glasses",
      "that he could not read",
      "that he had no time"
     ]
    },
    {
     "q": "Who helped him to read things?",
     "o": [
      "his brothers and sisters",
      "his children",
      "his wife"
     ]
    },
    {
     "q": "What did he find in the drawer?",
     "o": [
      "a letter from his wife",
      "his school books",
      "his glasses"
     ]
    },
    {
     "q": "What does Walter do for the children?",
     "o": [
      "He repairs things.",
      "He reads to them.",
      "He brings them small chairs."
     ]
    },
    {
     "q": "What do we learn from the last line of the letter?",
     "o": [
      "His wife was angry with him.",
      "His wife believed that he would learn to read.",
      "His wife wanted him to find a teacher."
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
   "task": "You want to sell your old guitar, bike or computer. Write a message to a friend. In your message:\n– say what you want to sell and how much it costs,\n– say why you are selling it."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "You are looking for a room in England. Write an e-mail to a family who has a free room. In your e-mail:\n– say who you are,\n– say when you want to come and how long you want to stay,\n– ask one question about the room."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? Where were you born?",
    "Tell me about your weekend. What did you do?",
    "What do you like reading or watching?",
    "Situation: I work in a hotel. You have a room for tonight. Start the conversation.",
    "Situation: you want to buy my old bike. Ask me some questions.",
    "Talk for one minute about somebody in your family."
   ]
  }
 ]
};
