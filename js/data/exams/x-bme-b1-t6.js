// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1-t6",
 "exam": "BME",
 "level": "B1",
 "set": 6,
 "full": true,
 "minutes": 145,
 "title": "BME B1 – 6. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 610 szó és 15 kérdés, a hallás 581 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 18,
   "title": "Reading 1 – ki melyiket választja?",
   "instructions": "Öt ember éttermet keres. Válaszd ki mindenkinek a megfelelő ajánlatot (A–E). Ha egyik sem jó, válaszd az X-et.",
   "text": "A. The Green Spoon. Everything here is made without meat, fish, milk or eggs, and you will not miss them. The lentil burger has won a prize. The restaurant is small and always full, so please book. Closed on Mondays. Main dishes from 11 to 16 euros. We have a table in the garden for dogs and their people.\n\nB. Captain's Table. Fresh fish from our own boat, every day from noon to 10 p.m. You can sit outside and watch the ships. We have a playground and a children's menu for five euros. No bookings: just come, and wait at the bar if we are full.\n\nC. The Dark Room. Dinner without light! You cannot see what you are eating, and you have to guess. Our waiters are blind, and they will help you. The menu is a surprise. Please tell us before if you cannot eat something. Fridays and Saturdays only, 65 euros. Not for children under fourteen.\n\nD. Non-Stop Noodles. We never close. Whether it is noon or four in the morning, you will get a hot soup or a big plate of noodles for less than eight euros. You order at the counter and carry your food yourself. Next to the main station.\n\nE. The Old Library. Eat between ten thousand books. Our rooms are quiet, and the tables are far apart, so nobody will listen to your conversation. You can book a room for up to twenty people for business dinners. Four-course menu with wine, 80 euros. Please wear smart clothes. Open from Monday to Friday.",
   "bank": [
    [
     "A",
     "The Green Spoon"
    ],
    [
     "B",
     "Captain's Table"
    ],
    [
     "C",
     "The Dark Room"
    ],
    [
     "D",
     "Non-Stop Noodles"
    ],
    [
     "E",
     "The Old Library"
    ],
    [
     "X",
     "egyik sem jó"
    ]
   ],
   "items": [
    {
     "q": "Mr Grant wants to invite twelve customers of his company to an elegant dinner on Thursday. They have important things to discuss."
    },
    {
     "q": "Zoe's train arrives at 2.30 in the morning. She will be very hungry, and she only has ten euros."
    },
    {
     "q": "The Millers have two small children who cannot sit still. They would like to have lunch near the water."
    },
    {
     "q": "Lisa and Marc are both vegans. They want to go out on Monday evening, because it is their only free day."
    },
    {
     "q": "Oskar wants to surprise his girlfriend on Saturday with something that she has never experienced before. Money does not matter."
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
   "text": "Thirty-two years on a crane\n\nEvery working day, Rita Vogel climbed 312 steps. It took her twelve minutes, and then she was at her office, sixty metres above the ground. Rita was a crane driver. She has helped to build two hospitals, a stadium and the tallest hotel in Hamburg.\n\nWhen she started in 1986, she was the only woman on the building site. The men did not talk to her for the first two weeks. They sent her for coffee, and once they hid her boots. Then, on a windy day in November, a heavy piece of steel began to swing. Two workers were standing under it. Rita put it down next to them, as softly as an egg. In the evening, her boots were in front of her door again, and they had been cleaned.\n\n\"You are very much alone up there,\" says Rita. \"But I liked that.\" She had a small radio, a flask of tea and a pair of binoculars. She knew all the birds. Once, a pair of falcons made a nest on her crane. Work was stopped for five weeks, until the young ones could fly. The boss was furious, but the newspapers were full of it, and in the end he had his photo taken with them.\n\nThe hardest thing was the wind. Rita could hear it before it came. If it was too strong, she had to stop, even if everybody on the ground was shouting. \"A good crane driver is somebody who can say no,\" she says.\n\nShe stopped working in 2018, because of her knees. On her last day, her colleagues had a surprise for her. They had put a sofa, a carpet and a lamp on a platform, and they lifted her up on it. She sat there for half an hour with a glass of sparkling wine and looked at her city.\n\nNow she lives in a flat on the ground floor. She says that she likes it. But every evening at sunset, she takes the lift up to the roof, just for a few minutes.",
   "items": [
    {
     "q": "How many steps did Rita have to climb every day?"
    },
    {
     "q": "What was her job?"
    },
    {
     "q": "In which city did she work?"
    },
    {
     "q": "What did the men hide?"
    },
    {
     "q": "What did she have to drink with her?"
    },
    {
     "q": "What made a nest on her crane?"
    },
    {
     "q": "How long was the work stopped?"
    },
    {
     "q": "What was the hardest thing for Rita?"
    },
    {
     "q": "Which part of her body gave her problems?"
    },
    {
     "q": "Where does she go every evening?"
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
   "task": "Your English friend Marc has written: \"I'm going to visit you in June! I love good food. Where shall we eat?\" Write a letter to Marc. Write about:\n– a restaurant or café that you like, and why,\n– a typical dish from your country and what is in it,\n– what you could cook together at home,\n– ask him about something that he cannot eat."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 27,
   "title": "Writing 2 – vélemény az interneten",
   "min": 80,
   "max": 90,
   "task": "You had dinner at \"The Dark Room\". Write a review for the website. Say when and with whom you were there, describe how it felt, say what you thought of the food, and say for whom it is not suitable."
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
     "Good evening, dear dog owners, and welcome to our dog school. My name's Gwen, and this is Boris, my assistant. As you can see, he's asleep. That's what a well-trained dog looks like."
    ],
    [
     "Speaker",
     "Our course has got ten lessons. We'll meet every Sunday morning at nine, here on the field. If it rains, we'll meet in the hall next to the farm. Rain isn't a problem for the dogs, only for you."
    ],
    [
     "Speaker",
     "What do you need? A lead, a blanket and a lot of small pieces of cheese. Please don't use chocolate, it's dangerous for dogs. And please leave the ball at home. When there's a ball, no dog listens to me."
    ],
    [
     "Speaker",
     "Let me tell you something about training. Never shout. A dog can hear four times better than you. If he doesn't come, he's heard you very well. He's just thinking about it. And practise for five minutes three times a day. That's better than an hour on Saturday."
    ],
    [
     "Speaker",
     "The most important word isn't \"sit\". It's \"wait\". A dog that can wait won't run into the street, and he won't steal your steak. We'll begin with that today."
    ],
    [
     "Speaker",
     "In the last lesson, there's a small exam. We'll walk through the city together, past a school, a butcher's and a man with an umbrella. That's my husband. Most dogs don't like him."
    ],
    [
     "Speaker",
     "The course costs a hundred and fifty euros, and you can pay in two parts. There's one more thing that I have to tell you. In this school, we don't really train the dogs. The dogs already know everything. We train you. So please don't be angry if you get a biscuit."
    ]
   ],
   "items": [
    {
     "q": "The course has ___ lessons."
    },
    {
     "q": "The group meets on ___ mornings."
    },
    {
     "q": "If it rains, they will meet in the ___."
    },
    {
     "q": "The owners need small pieces of ___."
    },
    {
     "q": "The owners should not bring a ___."
    },
    {
     "q": "You should never ___ at your dog."
    },
    {
     "q": "You should practise three times a day for ___ minutes."
    },
    {
     "q": "The most important word is \"___\"."
    },
    {
     "q": "The exam takes place in the ___."
    },
    {
     "q": "The man with the ___ is Gwen's husband."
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
     "Today I'm visiting Fred Archer in his museum. Fred, how many teapots are there in this room?"
    ],
    [
     "Fred",
     "Two thousand three hundred. And there are more in the bathroom."
    ],
    [
     "Presenter",
     "How does one start something like that?"
    ],
    [
     "Fred",
     "With a mistake. In 1979, I wanted to buy a cup for my mother. The shop assistant didn't understand me and gave me a teapot in the shape of a cat. It was ugly. My mother laughed so much that I bought another one the next year. After that, everybody thought that we collected them."
    ],
    [
     "Presenter",
     "Which is the most valuable one?"
    ],
    [
     "Fred",
     "People always ask that. There's one from China, it's three hundred years old. But I'd rather lose that one than the cat."
    ],
    [
     "Presenter",
     "Has anything ever been broken?"
    ],
    [
     "Fred",
     "Eleven, in forty years. Seven of them by me. I don't let anybody else clean them now. It takes me three weeks, and then I start again from the beginning."
    ],
    [
     "Presenter",
     "Does your wife like them?"
    ],
    [
     "Fred",
     "She drinks coffee. I should have asked her before the wedding. But she built the shelves, all of them. She's a carpenter."
    ],
    [
     "Presenter",
     "How many visitors do you have?"
    ],
    [
     "Fred",
     "About forty a week, in summer more. They don't have to pay. But they have to sit down with me and drink a cup of tea. A teapot that nobody uses is sad."
    ],
    [
     "Presenter",
     "Do people bring you teapots as well?"
    ],
    [
     "Fred",
     "All the time. A young man came last month with one from his grandmother. He didn't want to throw it away, and he didn't want to keep it. I gave it a place, and I wrote her name under it. Now he comes every Sunday to visit it."
    ],
    [
     "Presenter",
     "And what'll happen to all this one day?"
    ],
    [
     "Fred",
     "My granddaughter wants to take it over. She's six. She says that she'll sell cake, too. She's got a better head for business than me."
    ]
   ],
   "items": [
    {
     "q": "Why did Fred buy his first teapot?",
     "o": [
      "He needed one.",
      "It was a misunderstanding.",
      "His mother had asked for it."
     ]
    },
    {
     "q": "What did his mother think of the teapot?",
     "o": [
      "It was funny.",
      "It was too small.",
      "It was expensive."
     ]
    },
    {
     "q": "Which teapot is most important to him?",
     "o": [
      "the one from China",
      "the biggest one",
      "the cat"
     ]
    },
    {
     "q": "Who has broken most of the teapots?",
     "o": [
      "the visitors",
      "his wife",
      "Fred himself"
     ]
    },
    {
     "q": "How long does it take to clean them all?",
     "o": [
      "three weeks",
      "forty days",
      "one day"
     ]
    },
    {
     "q": "How has his wife helped him?",
     "o": [
      "She made the shelves.",
      "She cleans the teapots.",
      "She makes the tea."
     ]
    },
    {
     "q": "What do visitors have to do?",
     "o": [
      "buy a ticket",
      "bring a teapot",
      "drink tea with Fred"
     ]
    },
    {
     "q": "Why did the young man come to Fred?",
     "o": [
      "He had a teapot from his grandmother.",
      "He wanted to buy a teapot.",
      "He was looking for a job."
     ]
    },
    {
     "q": "What did Fred write under the teapot?",
     "o": [
      "a name",
      "a date",
      "a price"
     ]
    },
    {
     "q": "What does his granddaughter want to do?",
     "o": [
      "build new shelves",
      "sell cake in the museum",
      "sell the teapots"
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
    "Introduce yourself. Talk about your daily routine.",
    "Do you like going to restaurants? What was the best meal of your life?",
    "Picture: imagine a photo of a woman on a crane, high above a city. Describe it. How would you feel up there?",
    "Situation: you have ordered a vegetarian dish, but there is meat in it. I am the waiter. Talk to me.",
    "Do you collect anything? Why do people like collecting things?"
   ]
  }
 ]
};
