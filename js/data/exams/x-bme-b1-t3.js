// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1-t3",
 "exam": "BME",
 "level": "B1",
 "set": 3,
 "full": true,
 "minutes": 145,
 "title": "BME B1 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 616 szó és 15 kérdés, a hallás 569 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 18,
   "title": "Reading 1 – ki melyiket választja?",
   "instructions": "Öt ember szállást keres. Válaszd ki mindenkinek a megfelelő ajánlatot (A–E). Ha egyik sem jó, válaszd az X-et.",
   "text": "A. Tree house. Sleep eight metres above the ground, in the middle of the forest! The house has a big bed, a small stove and a window in the roof, so you can count the stars. The toilet is on the ground. For two people. There is no electricity and no internet. 90 euros a night, breakfast in a basket.\n\nB. Hotel Express. Modern rooms right at the airport. The free bus to the terminal runs every ten minutes, all night long. You can check in at any time with your phone. There is a gym on the roof. Breakfast from 4 a.m. Single room 75 euros.\n\nC. Grandma's Farm. Our farm has room for families with up to six people. Children can feed the rabbits and ride the pony. There is a playground, a big kitchen and a washing machine for everyone. The next supermarket is ten kilometres away, so you need a car. 110 euros a night for the whole family.\n\nD. Music Hostel. A bed in a room for eight costs only 22 euros. Every evening there is live music in the bar, until 2 a.m. The hostel is in the city centre, five minutes from the main station. There is a kitchen, and you can borrow a guitar at the reception. Only for guests over eighteen.\n\nE. Villa Silence. Relax after a hard year. We offer yoga, massages and walks along the sea. Our cook only uses vegetables from our own garden. There are no children, no televisions and no loud music. Single and double rooms from 140 euros, all meals included.",
   "bank": [
    [
     "A",
     "Tree house"
    ],
    [
     "B",
     "Hotel Express"
    ],
    [
     "C",
     "Grandma's Farm"
    ],
    [
     "D",
     "Music Hostel"
    ],
    [
     "E",
     "Villa Silence"
    ],
    [
     "X",
     "egyik sem jó"
    ]
   ],
   "items": [
    {
     "q": "Mr Novak's flight leaves at 6 in the morning. He will arrive late in the evening and does not want to pay for a taxi."
    },
    {
     "q": "Two friends, both 20, are travelling through Europe by train. They like going out, and they do not have much money."
    },
    {
     "q": "Mrs Hill has worked too much. She wants to do nothing for a week, and she does not eat meat."
    },
    {
     "q": "The Smiths have three small children. They would like a farm holiday, but they are coming by train and have no driving licence."
    },
    {
     "q": "Kim and Lee have just got married. They are looking for a romantic and unusual place, and they do not need any comfort."
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "gap",
   "minutes": 27,
   "title": "Reading – rövid válaszok",
   "instructions": "Olvasd el a szöveget, és válaszolj a kérdésekre. Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.",
   "text": "A shoe for the left foot\n\nSusan Park was born with one leg that is shorter than the other. Her left foot is size 35, and her right foot is size 39. For thirty years, she always bought two pairs of the same shoes and threw away one shoe of each. \"Every time, I felt that I was paying for somebody who did not exist,\" she says.\n\nOne evening in 2016, she wrote a short text on the internet. \"I have forty-one new shoes at home that I cannot wear. Is there anybody who has the opposite problem?\" The next morning, there was an answer from a woman called Maggie in Dublin. Her left foot was size 39, and her right foot was size 35. She even liked the same colour, red.\n\nThe two women met in London at a station. Susan had brought a suitcase, and Maggie had brought two. They sat down on the floor and tried on shoes for three hours. People stopped and stared, and a little girl asked if it was a game. \"Yes,\" said Maggie, \"and we have both won.\"\n\nThen they thought of all the others. They started a website where people with different feet can find a partner. A soldier who had lost a leg was one of the first members. He had always worn only right shoes, and now he sends the left ones to a teacher in Spain. Today the website has 30,000 members in sixty countries. Six couples have met through it and got married. They only need one wardrobe for shoes, says Susan.\n\nSome shoe companies have heard about it as well. One of them, a small factory in Portugal, now sells single shoes for half the price. The big companies have not answered yet. Susan writes to them every year on her birthday.\n\nShe and Maggie go on holiday together every summer. They always take only one pair of hiking boots less than other people would, and they always send Susan's husband a photo of four red shoes. He collects them on the fridge.",
   "items": [
    {
     "q": "What is different about Susan's feet?"
    },
    {
     "q": "What did she do with the shoes that she could not wear in the first thirty years?"
    },
    {
     "q": "In which city does Maggie live?"
    },
    {
     "q": "What is the favourite colour of both women?"
    },
    {
     "q": "Where did they meet for the first time?"
    },
    {
     "q": "How long did they try on shoes?"
    },
    {
     "q": "What had the first member lost?"
    },
    {
     "q": "How many couples have got married?"
    },
    {
     "q": "In which country is the factory that sells single shoes?"
    },
    {
     "q": "Who gets a photo every summer?"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 33,
   "title": "Writing 1 – baráti levél",
   "min": 90,
   "max": 110,
   "task": "You are planning a short holiday with your English friend Kim. Write a letter to Kim. Write about:\n– where you would like to go and why,\n– what kind of place you could stay at,\n– what you could do there,\n– how much money you can spend."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 27,
   "title": "Writing 2 – vélemény az interneten",
   "min": 80,
   "max": 90,
   "task": "You spent a weekend at the Music Hostel. Write a review for the website. Say when you were there, describe the room and the people, say what was good and what disturbed you, and give some advice for other guests."
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 12,
   "title": "Listening 1 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello, everybody, and thank you for giving blood today. For some of you, it's the first time, so I'll explain what's going to happen. My name's Nurse Patrick."
    ],
    [
     "Speaker",
     "First, please fill in the white form. There are twenty questions about your health. Please answer them honestly. If you've been to a hot country in the last six months, tell us, because then we may have to wait a little longer."
    ],
    [
     "Speaker",
     "After that, a doctor will check your blood pressure and your temperature. She'll also take a drop of blood from your finger. If everything's fine, you can go to the next room, lie down and choose your music."
    ],
    [
     "Speaker",
     "We take half a litre. It only takes about ten minutes. You'll feel the needle for a second, and that's all. If you don't like looking at it, look at the ceiling. The children from the primary school have painted it for you. There are eleven fish and one shoe. Nobody knows why."
    ],
    [
     "Speaker",
     "Afterwards, please stay with us for another fifteen minutes. In the café, you'll get a sandwich and something to drink. The most important thing today's water. Drink at least two litres. Don't do any sport until tomorrow, and don't lift anything heavy."
    ],
    [
     "Speaker",
     "If you feel dizzy, sit down at once, and tell one of us. We're the ones in the green trousers."
    ],
    [
     "Speaker",
     "In about three weeks, you'll get a letter with your blood group. Men can come back after three months, and women after four. And one more thing. With one bag, we can help up to three people. You'll never meet them. But they'll go home because you were here today. So thank you. Right, who's going to be first?"
    ]
   ],
   "items": [
    {
     "q": "People have to fill in a ___ form."
    },
    {
     "q": "They have to tell the nurse if they have been to a ___ country."
    },
    {
     "q": "The doctor takes a drop of blood from the ___."
    },
    {
     "q": "Giving blood takes about ___ minutes."
    },
    {
     "q": "The ___ was painted by children."
    },
    {
     "q": "In the café, people get something to drink and a ___."
    },
    {
     "q": "On that day, people should drink a lot of ___."
    },
    {
     "q": "People should not do any ___ until the next day."
    },
    {
     "q": "The nurses are wearing green ___."
    },
    {
     "q": "After three weeks, people will get a ___."
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 13,
   "title": "Listening 2 – interjú",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "I'm talking to Tilda Moore, who's in the kitchen of a prison. Tilda, you're a famous cook. What are you doing here?"
    ],
    [
     "Tilda",
     "I teach. Twice a week, twelve men learn to cook with me. At the end, they get a certificate, and with that they can find work outside."
    ],
    [
     "Presenter",
     "How did you get the idea?"
    ],
    [
     "Tilda",
     "A young man wrote me a letter. He'd seen me on television in his cell. He asked me why his pancakes were always like shoes. I came to show him, and I never stopped."
    ],
    [
     "Presenter",
     "Weren't you afraid on the first day?"
    ],
    [
     "Tilda",
     "Yes, very. I had to count the knives, and my voice was shaking. Then one of the men brought me a chair and a glass of water. He said, don't worry, we're more afraid of you."
    ],
    [
     "Presenter",
     "What's difficult for them?"
    ],
    [
     "Tilda",
     "Not the cooking. It's waiting. Bread needs time. One of them said that it was the first time in his life that waiting had been good for something."
    ],
    [
     "Presenter",
     "Who eats the food?"
    ],
    [
     "Tilda",
     "Once a month we open a restaurant, here in the prison. Guests have to book half a year before and leave their phones at the gate. The waiters are prisoners, too. They wear white shirts, and some of their mothers come."
    ],
    [
     "Presenter",
     "Do the guests talk to them?"
    ],
    [
     "Tilda",
     "At first they look at their plates. After the soup, they ask for the recipe. After dessert, they ask, what's your name?"
    ],
    [
     "Presenter",
     "And do the men really find work later?"
    ],
    [
     "Tilda",
     "Seven out of ten do. Two of them work in my own restaurant. The young man with the pancakes is my best cook. He's called Dean."
    ],
    [
     "Presenter",
     "Can he make pancakes now?"
    ],
    [
     "Tilda",
     "He makes them better than I do. But don't tell him."
    ]
   ],
   "items": [
    {
     "q": "What does Tilda do in the prison?",
     "o": [
      "She makes a television programme.",
      "She gives cooking lessons.",
      "She cooks lunch for everybody."
     ]
    },
    {
     "q": "What was the young man's letter about?",
     "o": [
      "a problem with his cooking",
      "his family",
      "life in prison"
     ]
    },
    {
     "q": "How did Tilda feel on the first day?",
     "o": [
      "nervous",
      "bored",
      "angry"
     ]
    },
    {
     "q": "What did one of the men do for her?",
     "o": [
      "He cooked for her.",
      "He brought her something to drink.",
      "He counted the knives."
     ]
    },
    {
     "q": "What do the men find difficult?",
     "o": [
      "reading recipes",
      "being patient",
      "using knives"
     ]
    },
    {
     "q": "How often is the restaurant open?",
     "o": [
      "twice a week",
      "twice a year",
      "once a month"
     ]
    },
    {
     "q": "What must the guests do?",
     "o": [
      "leave their phones outside",
      "bring their own food",
      "wear white shirts"
     ]
    },
    {
     "q": "How do the guests change during the evening?",
     "o": [
      "They become more open.",
      "They complain more.",
      "They become tired."
     ]
    },
    {
     "q": "How many of the men find a job?",
     "o": [
      "two of them",
      "very few",
      "most of them"
     ]
    },
    {
     "q": "What does Tilda say about Dean?",
     "o": [
      "He does not like pancakes any more.",
      "He is a very good cook today.",
      "He is still in prison."
     ]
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
    "Introduce yourself. Where do you live, and who do you live with?",
    "What do you like to wear? How often do you buy clothes or shoes?",
    "Picture: imagine a photo of a small house in a tree in the forest. Describe it. Would you like to spend a night there?",
    "Situation: you want to give blood for the first time. I am the nurse. Ask me your questions.",
    "Is it important to help people whom you do not know? What can everybody do?"
   ]
  }
 ]
};
