// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-a2-t3",
 "exam": "LanguageCert",
 "level": "A2",
 "set": 3,
 "full": true,
 "minutes": 109,
 "title": "LanguageCert A2 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 776 szó és 26 kérdés, a hallás 634 szó és 26 kérdés.",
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
     "Can you help me with this box? It's very heavy."
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "How often do you go to the gym?"
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "Is there a bank near here?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "I'm going to get married in June!"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "Did you see Jane at the party?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "May I sit here?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "What does your new teacher look like?"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "Thank you, you're very kind.",
      "Yes, of course. Where do you want to put it?",
      "It's under the bed."
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "In King Street.",
      "Twice a week.",
      "For ten years."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "Yes, there's one next to the cinema.",
      "Yes, I've got some money.",
      "No, I'm not a banker."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "She's my wife.",
      "See you in July.",
      "How wonderful! Congratulations!"
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "No, she wasn't there.",
      "Yes, she is.",
      "At seven o'clock."
     ]
    },
    {
     "q": "Six. The woman says:",
     "o": [
      "Yes, I am tired.",
      "It's in May.",
      "I'm sorry, this seat is taken."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "He likes sport.",
      "He's looking for his glasses.",
      "He's tall, and he's got a beard."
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
     "One. What is wrong with the man?"
    ],
    [
     "Woman",
     "You didn't eat your lunch. Is it your stomach?"
    ],
    [
     "Man",
     "No, it's my tooth. It hurts when I eat something cold."
    ],
    [
     "Narrator",
     "Two. Where did the woman put her glasses?"
    ],
    [
     "Woman",
     "I can't find my glasses. They aren't on my desk."
    ],
    [
     "Man",
     "Have you looked in the bathroom?"
    ],
    [
     "Woman",
     "Yes. Oh, look! They're in the fridge!"
    ],
    [
     "Narrator",
     "Three. What is the man's sister studying?"
    ],
    [
     "Woman",
     "Is your sister a doctor now?"
    ],
    [
     "Man",
     "No, she didn't like medicine. She's studying history, and she wants to be a teacher."
    ],
    [
     "Narrator",
     "Four. How will they travel?"
    ],
    [
     "Man",
     "The train's so expensive. Shall we take the bus?"
    ],
    [
     "Woman",
     "It takes eight hours! My brother can lend us his car."
    ],
    [
     "Man",
     "Oh, that's great. Let's do that."
    ],
    [
     "Narrator",
     "Five. What does the woman want to change?"
    ],
    [
     "Woman",
     "Good morning. I bought this lamp yesterday, but my husband says that it's ugly. Can I have a clock for it?"
    ],
    [
     "Man",
     "Yes, of course."
    ],
    [
     "Narrator",
     "Six. What are they talking about?"
    ],
    [
     "Man",
     "It was too long, and the end was silly. But the music was beautiful."
    ],
    [
     "Woman",
     "Yes, and I liked the actor with the red hair."
    ],
    [
     "Narrator",
     "Seven. How old is the girl?"
    ],
    [
     "Man",
     "Is your daughter six already?"
    ],
    [
     "Woman",
     "Not yet! She's five. Her birthday is in two weeks."
    ]
   ],
   "items": [
    {
     "q": "1. What is wrong with the man?",
     "o": [
      "He has toothache.",
      "He is cold.",
      "He has stomach ache."
     ]
    },
    {
     "q": "2. Where are the woman's glasses?",
     "o": [
      "in the fridge",
      "in the bathroom",
      "on the desk"
     ]
    },
    {
     "q": "3. What is the man's sister studying?",
     "o": [
      "sport",
      "history",
      "medicine"
     ]
    },
    {
     "q": "4. How are they going to travel?",
     "o": [
      "by car",
      "by bus",
      "by train"
     ]
    },
    {
     "q": "5. What does the woman want now?",
     "o": [
      "a clock",
      "her money",
      "a lamp"
     ]
    },
    {
     "q": "6. What are they talking about?",
     "o": [
      "a football match",
      "a film",
      "a book"
     ]
    },
    {
     "q": "7. How old is the girl now?",
     "o": [
      "two",
      "six",
      "five"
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
     "Good morning, City Taxi."
    ],
    [
     "Woman",
     "Good morning. I need a taxi to the airport, please. My flight's at eleven."
    ],
    [
     "Man",
     "Where are you now?"
    ],
    [
     "Woman",
     "At 15 Mill Road."
    ],
    [
     "Man",
     "There's a lot of traffic this morning. I'll send somebody at eight."
    ],
    [
     "Woman",
     "Can the driver help me? I've got three big suitcases."
    ],
    [
     "Man",
     "No problem."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "Hello, Mr Green. I'm your new neighbour, Sally. I've made a cake for you."
    ],
    [
     "Man",
     "Oh, how kind! Come in. Would you like a cup of tea?"
    ],
    [
     "Woman",
     "I'd love one, but I can't stay. My daughter's alone in the flat."
    ],
    [
     "Man",
     "Then bring her with you! I've got three cats. She can play with them."
    ],
    [
     "Woman",
     "She'll love that. She's always wanted a cat."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "Excuse me, you can't take photos in here."
    ],
    [
     "Woman",
     "Oh, I'm sorry. I didn't see the sign. It's such a beautiful picture."
    ],
    [
     "Man",
     "You can buy a postcard of it in our shop. It's next to the exit."
    ],
    [
     "Woman",
     "Good idea. How long are you open today?"
    ],
    [
     "Man",
     "Until six. But the shop closes at half past five."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Where does the woman want to go?",
     "o": [
      "to the airport",
      "to the station",
      "to 15 Mill Road"
     ]
    },
    {
     "q": "Conversation 1: Why does she need help?",
     "o": [
      "She has a lot of luggage.",
      "She is ill.",
      "She does not know the way."
     ]
    },
    {
     "q": "Conversation 2: Who is Sally?",
     "o": [
      "Mr Green's daughter",
      "Mr Green's neighbour",
      "a friend from work"
     ]
    },
    {
     "q": "Conversation 2: What does Mr Green want Sally to do?",
     "o": [
      "bake a cake",
      "bring her daughter",
      "take one of his cats"
     ]
    },
    {
     "q": "Conversation 3: Where are the people?",
     "o": [
      "in a cinema",
      "in a museum",
      "in a photo shop"
     ]
    },
    {
     "q": "Conversation 3: What time does the shop close?",
     "o": [
      "at 6.30",
      "at 6.00",
      "at 5.30"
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
     "Hello, and welcome to the City Run! I'm glad that so many of you are here. Before we start, I've got some information for you."
    ],
    [
     "Speaker",
     "The run is five kilometres long. It starts here, in front of the town hall, and it ends in the park. We're starting at ten o'clock, so you've got twenty minutes."
    ],
    [
     "Speaker",
     "Please put your number on your T-shirt, on the front and not on the back. If you haven't got a number, go to the yellow tent."
    ],
    [
     "Speaker",
     "You can leave your bags in the school. There's a teacher at the door, and she'll look after them. Please don't leave any money in your bag."
    ],
    [
     "Speaker",
     "There's water for you after two kilometres. Please throw your cup into the bin and not on the street. After four kilometres there's a band. They'll play loud music for you, because the last part is the hardest!"
    ],
    [
     "Speaker",
     "You don't have to run fast. You can walk, too. Last year a man of 88 walked the whole way with his dog. He needed two hours, and everybody waited for him."
    ],
    [
     "Speaker",
     "At the end, everybody gets a medal and a hot soup. The money from today is for the new children's hospital. So thank you all, and good luck!"
    ]
   ],
   "items": [
    {
     "q": "The run is ___ kilometres long."
    },
    {
     "q": "The run ends in the ___."
    },
    {
     "q": "People without a number should go to the yellow ___."
    },
    {
     "q": "You can leave your bag in the ___."
    },
    {
     "q": "Last year a man of ___ took part."
    },
    {
     "q": "At the end, everybody gets a medal and a hot ___."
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
   "text": "1. SIGN IN A PARK\nPlease keep your dog on a [1]. There are small children here.\n\n2. TEXT MESSAGE\nHi Dad, I have missed the last bus. Can you [2] from the cinema?\n\n3. NOTICE IN A HOTEL\nBreakfast is from seven [3] ten o'clock.\n\n4. NOTE\nAnna, your mother phoned. Please [4] her back this evening. Tom\n\n5. ADVERTISEMENT\nOld bicycle for [5]. It needs new lights. Only 20 pounds!\n\n6. E-MAIL\nDear Ms Young, I am writing because I left my hat in your restaurant last night. It is black, and it is made [6] wool.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "lead",
      "leaf",
      "lamp"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "take me off",
      "pick me up",
      "put me on"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "at",
      "for",
      "to"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "call",
      "speak",
      "answer"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "money",
      "sale",
      "price"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "with",
      "of",
      "from"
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
   "text": "The big snow\n\nLast February it snowed for three days without a break. We live in a house in the hills. [1] The snow was higher than the window!\n\nMy brother and I were happy, because there was no school. [2] But on the second day, the lights went out. There was no television and no internet. [3] We all sat in one room, and Grandpa told us stories about the war.\n\nOn the third day, we had only a little bread and some potatoes. Dad climbed out of a window on the first floor. [4] He came back after four hours with milk, eggs and a sausage. \"I met the whole village at the shop,\" he said. [5]\n\nOn the fourth day the sun came out, and a big machine cleaned the road. [6] We looked at the television, and we looked at each other. Then my brother turned it off and said, \"Grandpa, tell us another story.\"",
   "bank": [
    [
     "A",
     "Nobody could drive, so they all walked."
    ],
    [
     "B",
     "In the afternoon the lights came on again."
    ],
    [
     "C",
     "He wanted to walk to the village."
    ],
    [
     "D",
     "We played cards and drank hot chocolate."
    ],
    [
     "E",
     "On the first morning, I could not open the front door."
    ],
    [
     "F",
     "They swam in the lake until the evening."
    ],
    [
     "G",
     "Mum found some old candles."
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
   "text": "Who is it?\n\nA\nTina\nI get up at five every day, because my bus leaves at six. I work in a flower shop. In the evening I am so tired that I fall asleep in front of the television. At the weekend I visit my parents in the country. They have got a big garden, and I help them there.\n\nB\nMarco\nI am a waiter, so I work when other people have fun. I start at four in the afternoon, and I come home after midnight. In the morning I sleep, and then I go swimming. I speak four languages, and I practise them with our guests.\n\nC\nOlga\nI work at home. I write texts for websites. I can work in my pyjamas, but sometimes I feel lonely. That is why I go to a café with my computer twice a week. My cat does not like that. She always sits on my bag when I want to go.\n\nD\nBen\nI am a student, and I share a flat with three friends. We have breakfast together every Sunday. In the holidays I work on a building site, because I need the money. I would like to buy a motorbike, but my mother does not know that yet.",
   "bank": [
    [
     "A",
     "Tina"
    ],
    [
     "B",
     "Marco"
    ],
    [
     "C",
     "Olga"
    ],
    [
     "D",
     "Ben"
    ]
   ],
   "items": [
    {
     "q": "This person lives with friends."
    },
    {
     "q": "This person goes to bed very late."
    },
    {
     "q": "This person has a pet."
    },
    {
     "q": "This person works with plants."
    },
    {
     "q": "This person wants to buy something."
    },
    {
     "q": "This person does not have to leave the house for the job."
    },
    {
     "q": "This person does some sport."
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
   "text": "The smallest cinema\n\nIn a street in Bath there is a very small cinema. It has only eight seats. It is in the living room of Harry and Joan Bright, who are both over seventy.\n\nHarry worked in a big cinema for forty years. He showed the films. When the cinema closed, nobody wanted the old machine, so Harry took it home. It was so heavy that five men had to carry it. Joan was not happy. \"Where are we going to put the sofa?\" she asked. Harry sold the sofa. He bought eight red seats from the old cinema and put them in the room.\n\nAt first only friends came. Then their friends told other friends. Now there is a film every Friday evening, and people have to wait for a ticket for three months. The tickets are free, but everybody has to bring a cake or something to drink.\n\nHarry shows only old films, from before 1960. Before the film begins, he says a few words about it. Joan sells sweets in the kitchen, and she wears a red hat, like the women in the old cinemas. In the break the guests sit in the garden and talk. \"Some people have found new friends here,\" says Joan. \"And two of our guests are getting married in May!\"\n\nLast year a big company offered them a lot of money for the old machine. Harry said no. \"What would I do with the money?\" he asks. \"I can't show it on the wall.\" Joan smiles. \"But I would like to have a sofa again,\" she says.",
   "items": [
    {
     "q": "Where is the cinema?",
     "o": [
      "in a garden",
      "in a big building",
      "in a private house"
     ]
    },
    {
     "q": "What was Harry's job?",
     "o": [
      "He sold tickets.",
      "He showed films.",
      "He was an actor."
     ]
    },
    {
     "q": "What did Harry do with the sofa?",
     "o": [
      "He sold it.",
      "He gave it to a friend.",
      "He put it in the kitchen."
     ]
    },
    {
     "q": "What do the guests have to bring?",
     "o": [
      "food or a drink",
      "money",
      "a chair"
     ]
    },
    {
     "q": "What kind of films does Harry show?",
     "o": [
      "old ones",
      "funny ones",
      "new ones"
     ]
    },
    {
     "q": "What does Joan do on Fridays?",
     "o": [
      "She bakes for the guests.",
      "She sells sweets.",
      "She talks about the film."
     ]
    },
    {
     "q": "Why did a company contact them?",
     "o": [
      "It wanted to buy the machine.",
      "It wanted to make a film.",
      "It wanted to sell them seats."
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
   "task": "You want to go to the cinema on Friday. Write a message to your friend Tom. In your message:\n– say what film you want to see,\n– say where and when you can meet."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – e-mail",
   "min": 30,
   "max": 50,
   "task": "Your English friend Olga asks you about your day. Write an e-mail to Olga. In your e-mail:\n– say what you do on a normal day,\n– say what you like best about your day,\n– ask her a question about her cat."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 9,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What's your name? What do you do?",
    "What do you do at the weekend?",
    "What kind of films do you like?",
    "Situation: I am your new neighbour. You meet me for the first time. Start the conversation.",
    "Situation: you are in a museum, and you cannot find the exit. Ask me.",
    "Talk for one minute about a friend of yours."
   ]
  }
 ]
};
