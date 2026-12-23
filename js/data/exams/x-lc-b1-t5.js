// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-b1-t5",
 "exam": "LanguageCert",
 "level": "B1",
 "set": 5,
 "full": true,
 "minutes": 172,
 "title": "LanguageCert B1 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1029 szó és 26 kérdés, a hallás 917 szó és 26 kérdés.",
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
     "Woman",
     "What time shall we meet tomorrow?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Man",
     "I'm looking for a present for my wife. She likes gardening."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Woman",
     "You speak very good English! Where did you learn it?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Man",
     "I feel terrible. I've forgotten my mother's birthday."
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Woman",
     "Is this seat taken?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Man",
     "The washing machine's broken, and all my shirts are in it."
    ],
    [
     "Woman",
     "Can't you open it?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Woman",
     "Who's going to water your plants while you're on holiday?"
    ]
   ],
   "items": [
    {
     "q": "One. The man says:",
     "o": [
      "For two hours.",
      "It was at six o'clock.",
      "How about half past seven?"
     ]
    },
    {
     "q": "Two. The woman says:",
     "o": [
      "I'd rather stay indoors.",
      "Thank you, that's very kind of you.",
      "These gloves are very popular."
     ]
    },
    {
     "q": "Three. The man says:",
     "o": [
      "Since I was ten.",
      "It's a difficult language.",
      "I worked in Dublin for two years."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "You should go to bed, then.",
      "Many happy returns!",
      "Ring her now. It's not too late."
     ]
    },
    {
     "q": "Five. The man says:",
     "o": [
      "No, I don't take sugar.",
      "Yes, sorry, my friend's just getting some coffee.",
      "Yes, please take it with you."
     ]
    },
    {
     "q": "Six. The man says:",
     "o": [
      "No, they're blue.",
      "No, the door won't move.",
      "Yes, it opens at nine."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "They need a lot of sun.",
      "Twice a week.",
      "My neighbour. She's got a key."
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
     "Man",
     "I'm here for my first driving lesson. I'm a bit old for it, I'm afraid. I'm fifty-six."
    ],
    [
     "Woman",
     "My oldest pupil was seventy-eight! Why do you want to learn now?"
    ],
    [
     "Man",
     "My wife always drove. She's had an operation on her eyes, and now it's my turn."
    ],
    [
     "Woman",
     "That's a good reason. Have you ever sat behind the wheel before?"
    ],
    [
     "Man",
     "Once, in 1985. It was a tractor, and it ended in the river."
    ],
    [
     "Woman",
     "Then we'll start in the car park. There's no water there."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Woman",
     "Look, there's a letter from the school. Lily doesn't want to eat her lunch there."
    ],
    [
     "Man",
     "What's wrong with it? I thought that it was healthy."
    ],
    [
     "Woman",
     "She says that it's the noise. There are two hundred children in one room."
    ],
    [
     "Man",
     "Can she take some sandwiches and eat them somewhere else?"
    ],
    [
     "Woman",
     "That's what I thought. Her teacher says that there's a small group that eats in the library. They're allowed to if they don't leave any crumbs."
    ],
    [
     "Man",
     "Then we shouldn't give her any biscuits."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Man",
     "Hello, it's Room 214. I think that there's somebody in my bathroom."
    ],
    [
     "Woman",
     "I beg your pardon, sir?"
    ],
    [
     "Man",
     "I can hear someone singing in there, and the door's locked."
    ],
    [
     "Woman",
     "One moment, please. Room 214 shares a bathroom with Room 215. It was on your booking."
    ],
    [
     "Man",
     "Oh! I didn't read that. So who's in there?"
    ],
    [
     "Woman",
     "That's Mr Rossi. He's an opera singer. He's got a concert tonight."
    ],
    [
     "Man",
     "Then I'd better not disturb him. He's very good, actually. Are there any tickets left?"
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: Why does the man want to learn to drive?",
     "o": [
      "His wife cannot drive at the moment.",
      "He would like to buy a tractor.",
      "He has got a new job."
     ]
    },
    {
     "q": "Conversation 1: What do we learn about his experience?",
     "o": [
      "He once had an accident.",
      "He drives very well.",
      "He has never driven anything."
     ]
    },
    {
     "q": "Conversation 2: What is Lily's problem with lunch at school?",
     "o": [
      "The food is unhealthy.",
      "She has no friends.",
      "The room is too loud."
     ]
    },
    {
     "q": "Conversation 2: What will Lily probably do?",
     "o": [
      "come home for lunch",
      "change schools",
      "eat in a quieter place"
     ]
    },
    {
     "q": "Conversation 3: What had the man not noticed?",
     "o": [
      "that he had to share a bathroom",
      "that his door was open",
      "that there was a concert"
     ]
    },
    {
     "q": "Conversation 3: What would the man like to do now?",
     "o": [
      "complain about the noise",
      "hear Mr Rossi in the evening",
      "get another room"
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
     "Good morning, and thank you for calling the Highland Railway. This is a recorded message with some information about our steam train."
    ],
    [
     "Speaker",
     "The train runs from Easter to the end of October, every day except Wednesday. It leaves at a quarter past ten and gets to the sea two hours later. The line is a hundred and thirty years old, and there are eleven bridges on the way. The highest one was in a famous film, and so we always stop there for five minutes. Please don't open the doors!"
    ],
    [
     "Speaker",
     "Tickets for adults cost forty-nine pounds, there and back. For children it's half price. If you'd like to sit in first class, it's seventy pounds, and that includes a pot of tea and a scone. We recommend that you book at least three weeks earlier, because in summer the train's nearly always full."
    ],
    [
     "Speaker",
     "On the train, there's a small shop where you can buy drinks, cakes and postcards. If you write a card, give it to our conductor, and it'll get a special stamp."
    ],
    [
     "Speaker",
     "At the end of the line, you've got an hour and a half before the train goes back. You can visit the harbour, or try the best fish soup in Scotland, in the blue house next to the church. Please listen for the whistle. It blows ten minutes before we leave, and we can't wait for anybody."
    ],
    [
     "Speaker",
     "Dogs may travel with us, and they don't need a ticket. Bicycles aren't allowed, I'm afraid. One last tip. Sit on the left side if you can, that's where you'll see the lakes. And wear dark clothes. The engine burns coal, and white shirts don't stay white for long."
    ]
   ],
   "items": [
    {
     "q": "There is no train on ___."
    },
    {
     "q": "The train stops for five minutes on the highest ___."
    },
    {
     "q": "A normal ticket for an adult costs ___ pounds."
    },
    {
     "q": "You should book at least three ___ before your trip."
    },
    {
     "q": "Postcards should be given to the ___."
    },
    {
     "q": "You can hear the ___ ten minutes before the train leaves."
    },
    {
     "q": "You cannot take a ___ on the train."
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
     "Today I'm in a very small shop in York. It belongs to Mr Edward Finch, and he repairs toys. Mr Finch, who are your customers?"
    ],
    [
     "Edward",
     "You'd think children. But most of them are grown-ups. Yesterday a police officer brought me his teddy bear. He looked left and right before he came in."
    ],
    [
     "Presenter",
     "Were you always a toy doctor?"
    ],
    [
     "Edward",
     "No, I was a watchmaker, like my father. But people don't have their watches repaired any more, they buy a new one. One day a little girl came in with a doll that couldn't close its eyes. I'd never done that before, but it's just like a watch, really. She told all her friends."
    ],
    [
     "Presenter",
     "What's the most common problem?"
    ],
    [
     "Edward",
     "Bears lose their ears, because children carry them like that. And dogs, real dogs, do a lot of damage. I've got a box with four hundred glass eyes. You need to find exactly the right one, or it isn't the same bear any more."
    ],
    [
     "Presenter",
     "Is it expensive?"
    ],
    [
     "Edward",
     "For children it's always one pound. They must pay something, so that they understand that it's worth something. Grown-ups pay more. The police officer paid thirty."
    ],
    [
     "Presenter",
     "What do people say when they come to collect their toys?"
    ],
    [
     "Edward",
     "Often they don't say anything. They hold it and smell it. That's why I never wash them unless somebody asks me to. I made that mistake once. The bear was beautifully clean, and the lady cried, because it no longer smelled of her mother's house."
    ],
    [
     "Presenter",
     "Is there anything that you can't repair?"
    ],
    [
     "Edward",
     "Things with a computer inside. They talk and they dance, and after two years they're dead, and nobody can open them. I send those customers away."
    ],
    [
     "Presenter",
     "You're seventy-four. Who's going to do this work after you?"
    ],
    [
     "Edward",
     "The little girl with the doll. She's twenty-six now, and she's been coming to me every Thursday for a year. She's already better at noses than I am."
    ]
   ],
   "items": [
    {
     "q": "Who brings toys to Mr Finch most often?",
     "o": [
      "adults",
      "children",
      "shop owners"
     ]
    },
    {
     "q": "Why did he start repairing toys?",
     "o": [
      "He had lost his own teddy bear.",
      "His father had done it.",
      "There was not enough work with watches."
     ]
    },
    {
     "q": "What does he have to be careful about with glass eyes?",
     "o": [
      "They must be the right ones.",
      "They are dangerous for children.",
      "They break easily."
     ]
    },
    {
     "q": "Why do children have to pay a pound?",
     "o": [
      "because the shop needs money",
      "to learn that the work has a value",
      "because their parents want it"
     ]
    },
    {
     "q": "What mistake did he once make?",
     "o": [
      "He washed a bear.",
      "He lost a doll.",
      "He took too much money."
     ]
    },
    {
     "q": "What do we learn about the future of the shop?",
     "o": [
      "It will sell computers.",
      "A former customer is learning the work.",
      "It will close soon."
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
   "text": "1. NOTICE IN A CAFÉ\nWe are looking for a new cook, because our Maria is going to have a baby. Please ask at the [1] for more information.\n\n2. MESSAGE FROM A COLLEAGUE\nHi Tom, I've had to go home early. My daughter has got a temperature. Could you please [2] when you leave? The key's in my top drawer. Thanks!\n\n3. SIGN IN A LIFT\nThis lift can carry six people. If the door does not close, one of you will [3].\n\n4. E-MAIL FROM A LANGUAGE SCHOOL\nDear Ms Varga, thank you for taking our test. Your result was very good, [4] we would like to offer you a place in the higher group. It meets on Mondays and Thursdays.\n\n5. ADVERTISEMENT\nWe have got too many apples! Come to our garden and take as many as you like. Bring your own bags and a ladder. [5] you bring us a glass of jam when it is ready. Family Fox, Hill Road 9",
   "items": [
    {
     "q": "[1]",
     "o": [
      "baby",
      "bar",
      "bill"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "lock the office",
      "lose the office",
      "look for the office"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "be able to sing",
      "have to get out",
      "want to sit down"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "because",
      "but",
      "so"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "Nobody knows why",
      "All we ask is that",
      "It is not true that"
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
   "text": "The shop without shop assistants\n\nIn the little village of Marsby, the last shop closed in 2018. The owner was seventy, and nobody wanted to take it over. [1] The older ones, who had no car, had to ask their neighbours each time.\n\nThen three women had an idea. They rented the empty shop and filled the shelves. [2] So they decided to do without. There is a scale, a price list and a wooden box. Customers write down what they have taken and put the money into the box.\n\nMany people thought that this was crazy. [3] The women hung up a sign: \"We trust you.\" In the first month, they counted the money very carefully. There were four pounds too much in the box.\n\nThe shop is open day and night. [4] Parents of babies come at three in the morning. A teenager once came at midnight, because he had forgotten to buy a present for his girlfriend. He took a pot of honey and left a note with \"Thank you, you've saved my life.\"\n\nThere has only been one problem so far. Cheese kept disappearing from the fridge, and nobody had paid for it. [5] In the film, they saw a fox. It opened the door with its nose and seemed to know exactly what it wanted.\n\nToday there are forty shops of this kind in the area. [6] In Marsby, there is a new lock on the fridge. But every Friday, somebody puts a small piece of cheese outside the door.",
   "bank": [
    [
     "A",
     "Farmers come before sunrise."
    ],
    [
     "B",
     "\"They'll steal everything,\" said the policeman."
    ],
    [
     "C",
     "People from other countries come to look at them."
    ],
    [
     "D",
     "The women put up a small camera."
    ],
    [
     "E",
     "For this reason the milk is always too warm."
    ],
    [
     "F",
     "But they did not have any money for staff."
    ],
    [
     "G",
     "For a carton of milk, people had to drive twelve kilometres."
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
   "text": "A. The Lost Key. A crime story for the whole family. Somebody has stolen the key to the town hall, and three children find it in a birthday cake. It is exciting, but nobody gets hurt. The writer is a policeman himself, and he knows what he is talking about. For readers from eight to eighty.\n\nB. My Year in the North. Nora Lind, a hairdresser from London, moved to a village in Greenland with four hundred people and no hairdresser. In this true story, she tells us about long nights, good friends and frozen shampoo. There are beautiful photos. You will want to pack your bags at once.\n\nC. Cooking with Nothing. What can you make with an onion, an old piece of bread and two eggs? This book gives you ninety ideas for the end of the month. The recipes are short, and you do not need more than one pan. It is ideal for students. There are no pictures, but it only costs five pounds.\n\nD. Letters to Tom. Two people have never met. They write letters to each other for twenty years. When they finally want to meet, one of them does not come. This novel is quiet and sad, and I read it in one night. Have some tissues ready. It is going to be made into a film next year.",
   "bank": [
    [
     "A",
     "The Lost Key"
    ],
    [
     "B",
     "My Year in the North"
    ],
    [
     "C",
     "Cooking with Nothing"
    ],
    [
     "D",
     "Letters to Tom"
    ]
   ],
   "items": [
    {
     "q": "This book is useful if you do not have much money."
    },
    {
     "q": "This book will probably make you cry."
    },
    {
     "q": "Children and adults can enjoy this book."
    },
    {
     "q": "The things in this book really happened."
    },
    {
     "q": "You will be able to see this story at the cinema."
    },
    {
     "q": "The writer knows the subject from his work."
    },
    {
     "q": "This book may make you want to travel."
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
   "text": "The clock that nobody could stop\n\nIn the town of Halford, there is a clock on the tower of the town hall. For as long as people could remember, it had been five minutes fast. The people of Halford loved it. \"Because of our clock, nobody here ever misses the train,\" they used to say.\n\nIn 2019, the town got a new mayor, Mr Brand. He came from the city, and on his second day he arrived five minutes early for a meeting and had to wait in the rain. He was very angry. He called a company from Birmingham and ordered them to repair the clock.\n\nThe mechanic, a young woman called Zoe, climbed up the tower. It took her an hour to find out why the clock was fast. Somebody had put seven old pennies on the pendulum. Next to them, there was a piece of paper from 1921: \"Please do not touch. For my wife Alice, who is always late. J. Barnes, clockmaker.\"\n\nZoe took a photo of it and climbed down again. She showed it to the mayor, and she also showed it to the baker, because she was hungry. Two hours later, the whole town knew about it.\n\nThe next morning, there were two hundred people in front of the town hall. Many of them had brought a penny. An old lady with a stick came forward. She was the granddaughter of Alice and J. Barnes. \"My grandmother was late for everything,\" she said, \"even for her own wedding. But she never missed a train.\"\n\nThe mayor looked at the clock, and then he looked at the people. He was not a stupid man. He put his own watch five minutes forward. The people clapped, and the baker brought rolls for everybody.\n\nThe pennies are still there today. Zoe comes once a year to clean the clock. She does not send a bill, but she has married the baker. They say that she was late for the wedding.",
   "items": [
    {
     "q": "How fast was the clock?"
    },
    {
     "q": "What did the people of Halford never miss?"
    },
    {
     "q": "Where did the mayor have to wait?"
    },
    {
     "q": "What was on the pendulum?"
    },
    {
     "q": "What was J. Barnes's job?"
    },
    {
     "q": "What did people bring to the town hall the next morning?"
    },
    {
     "q": "What did the mayor change?"
    },
    {
     "q": "Who did Zoe marry?"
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
   "task": "You travelled on the Highland Railway last week and left something on the train. Write an e-mail to the railway company. In your e-mail:\n– say when you travelled and where you were sitting,\n– describe what you have lost,\n– say how they can contact you, and thank them."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 2 – baráti levél",
   "min": 100,
   "max": 120,
   "task": "Your English friend Zoe has written: \"I've just read a wonderful book, and now I need another one. Can you recommend something?\" Write a letter to Zoe. In your letter:\n– recommend a book or a film and say what it is about,\n– say why you liked it,\n– tell her when and where you like to read or watch films,\n– ask her about her own book."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "What are your hobbies? How much time do you have for them?",
    "Did you have a favourite toy when you were a child? What happened to it?",
    "Situation: I am a waiter. You have found a hair in your soup. Start the conversation.",
    "Situation: we are colleagues. I look very tired today. What do you say to me?",
    "We want to spend a Sunday together with friends. Shall we go by train, by bike or by car, and where? Let's plan it.",
    "Talk for a minute and a half about shopping: where, when and how you do it."
   ]
  }
 ]
};
