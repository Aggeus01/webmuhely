// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-b1-t2",
 "exam": "LanguageCert",
 "level": "B1",
 "set": 2,
 "full": true,
 "minutes": 172,
 "title": "LanguageCert B1 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 949 szó és 26 kérdés, a hallás 888 szó és 26 kérdés.",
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
     "Can I pay by card?"
    ],
    [
     "Narrator",
     "Two."
    ],
    [
     "Woman",
     "I've got my driving test tomorrow, and I'm so nervous."
    ],
    [
     "Narrator",
     "Three."
    ],
    [
     "Man",
     "What's your new neighbour like?"
    ],
    [
     "Narrator",
     "Four."
    ],
    [
     "Woman",
     "I'd like to make an appointment with Doctor Green, please."
    ],
    [
     "Man",
     "Is it urgent?"
    ],
    [
     "Narrator",
     "Five."
    ],
    [
     "Man",
     "You've been on the phone for an hour! Who was it?"
    ],
    [
     "Narrator",
     "Six."
    ],
    [
     "Woman",
     "Do you mind if I sit here?"
    ],
    [
     "Narrator",
     "Seven."
    ],
    [
     "Man",
     "The heating isn't working again, and it's minus five outside."
    ],
    [
     "Woman",
     "Have you rung the landlord?"
    ]
   ],
   "items": [
    {
     "q": "One. The woman says:",
     "o": [
      "Yes, it's a lovely card.",
      "It was my birthday yesterday.",
      "I'm sorry, we only take cash."
     ]
    },
    {
     "q": "Two. The man says:",
     "o": [
      "You'll be fine. You've practised so much.",
      "I'll drive you there last week.",
      "You should have passed it."
     ]
    },
    {
     "q": "Three. The woman says:",
     "o": [
      "He's very quiet, but friendly.",
      "He lives on the second floor.",
      "He'd like a cup of tea."
     ]
    },
    {
     "q": "Four. The woman says:",
     "o": [
      "No, he's a very good doctor.",
      "Yes, I've had a high temperature since Sunday.",
      "Yes, it was at half past two."
     ]
    },
    {
     "q": "Five. The woman says:",
     "o": [
      "The phone was very expensive.",
      "I'll call you back later.",
      "My sister. She's having problems at work."
     ]
    },
    {
     "q": "Six. The man says:",
     "o": [
      "I don't think so, it was yesterday.",
      "No, not at all. The seat's free.",
      "Yes, I'm sitting here."
     ]
    },
    {
     "q": "Seven. The man says:",
     "o": [
      "Yes, but nobody answers.",
      "Yes, it's a beautiful ring.",
      "No, it's too hot for me."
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
     "Hello, I'm ringing about the room. Is it still free?"
    ],
    [
     "Man",
     "Yes, it is. It's quite small, but it's sunny, and there's a balcony."
    ],
    [
     "Woman",
     "That sounds nice. How many people live in the flat?"
    ],
    [
     "Man",
     "There are three of us. We're all students, but we don't have many parties. Actually, we're looking for somebody quiet."
    ],
    [
     "Woman",
     "I'm a nurse, and I often work at night. So I need to sleep during the day."
    ],
    [
     "Man",
     "Oh. Luca plays the drums in the afternoon."
    ],
    [
     "Woman",
     "Then I'm afraid it isn't the right place for me. But thank you for being honest."
    ],
    [
     "Narrator",
     "Conversation two."
    ],
    [
     "Man",
     "You look different. Have you had your hair cut?"
    ],
    [
     "Woman",
     "No, I've got new glasses. I got them yesterday."
    ],
    [
     "Man",
     "They really suit you! Were they expensive?"
    ],
    [
     "Woman",
     "They cost nothing. I had an accident at the pool, somebody jumped on my bag, and he paid for these. My old ones were horrible."
    ],
    [
     "Man",
     "So you were lucky."
    ],
    [
     "Woman",
     "Yes! And he's asked me out for dinner as well."
    ],
    [
     "Narrator",
     "Conversation three."
    ],
    [
     "Woman",
     "Good evening. Are you ready to order?"
    ],
    [
     "Man",
     "Yes. I'd like the fish, please, but without the cream sauce. I can't eat milk or cheese."
    ],
    [
     "Woman",
     "No problem. The chef can make it with lemon. Would you like potatoes or rice?"
    ],
    [
     "Man",
     "Rice, please. And could we possibly sit at another table? It's rather loud here, next to the kitchen."
    ],
    [
     "Woman",
     "Of course. The one by the window will be free in five minutes. Would you like something to drink while you're waiting?"
    ],
    [
     "Man",
     "Just some water, thank you."
    ]
   ],
   "items": [
    {
     "q": "Conversation 1: What is good about the room?",
     "o": [
      "It is cheap.",
      "It is very big.",
      "It gets a lot of sun."
     ]
    },
    {
     "q": "Conversation 1: Why does the woman not take it?",
     "o": [
      "The others are too young.",
      "It is too far from the hospital.",
      "It would be too noisy for her."
     ]
    },
    {
     "q": "Conversation 2: What is new about the woman?",
     "o": [
      "her hair",
      "her bag",
      "her glasses"
     ]
    },
    {
     "q": "Conversation 2: Who paid for it?",
     "o": [
      "a man from the swimming pool",
      "her friend",
      "her parents"
     ]
    },
    {
     "q": "Conversation 3: Why does the man want the fish without the sauce?",
     "o": [
      "There is something in it that he cannot eat.",
      "He does not like lemon.",
      "He wants to lose weight."
     ]
    },
    {
     "q": "Conversation 3: What else does he ask for?",
     "o": [
      "a quieter table",
      "a glass of wine",
      "the bill"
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
     "Good morning, and welcome to your first day at the Riverside Animal Home. My name's Fiona. It's great that you want to help us in your free time. Let me tell you a few things before we start."
    ],
    [
     "Speaker",
     "At the moment we've got twenty-six dogs, forty cats, and one pig. The pig's called Winston, and he thinks that he's a dog. We open at eight in the morning. The most important job comes first, and that's cleaning. I know that it isn't fun, but it only takes an hour if everybody helps."
    ],
    [
     "Speaker",
     "After that, the animals get their breakfast. Please look at the list on the kitchen door, because some of them are ill and need special food. Never give them anything of your own. Last week somebody gave a dog chocolate, and we had to call the vet in the middle of the night."
    ],
    [
     "Speaker",
     "From ten o'clock you can take the dogs for a walk. Always take one of the blue leads. The red ones are for dogs that don't like other dogs, and only our staff take those out."
    ],
    [
     "Speaker",
     "Visitors come between two and five. If somebody would like to take an animal home, please don't say yes or no. Send them to the office. We always visit the family first, to see where the animal's going to live."
    ],
    [
     "Speaker",
     "We've got a room with free coffee and tea for you. On Fridays my husband brings pizza. If you can't come, please ring us before seven in the morning. Oh, and wear old clothes. Winston loves people, and he's usually very dirty. Any questions?"
    ]
   ],
   "items": [
    {
     "q": "There are ___ dogs in the animal home at the moment."
    },
    {
     "q": "The first job in the morning is ___."
    },
    {
     "q": "The list about the food is on the kitchen ___."
    },
    {
     "q": "A dog became ill because it had eaten ___."
    },
    {
     "q": "New helpers must use the ___ leads."
    },
    {
     "q": "People who want to take an animal home should go to the ___."
    },
    {
     "q": "On Fridays, the helpers get ___."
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
     "Today I'm talking to Ibrahim Said, who's a taxi driver in Liverpool. Ibrahim, last month you were in all the newspapers. What happened?"
    ],
    [
     "Ibrahim",
     "It was a Friday night, and I picked up a young couple. She was going to have a baby, and they wanted to go to the hospital. We didn't get there in time. The baby was born in my taxi, in front of a petrol station."
    ],
    [
     "Presenter",
     "My goodness! Were you afraid?"
    ],
    [
     "Ibrahim",
     "Not really. I've got four children of my own, and I used to be a vet in my country. I know, a cow's different. But I'd done it many times. The young father was much more nervous than I was."
    ],
    [
     "Presenter",
     "What did you do?"
    ],
    [
     "Ibrahim",
     "I put the heating on, I gave them my jacket, and I told her that everything was fine. The woman from the petrol station brought clean towels and hot tea. The tea was for me, I think."
    ],
    [
     "Presenter",
     "And the ambulance?"
    ],
    [
     "Ibrahim",
     "It came ten minutes later. The doctor looked at everything and said, well done. Then he asked me if I could move my car, because it was standing in the way."
    ],
    [
     "Presenter",
     "Did they have to pay for the ride?"
    ],
    [
     "Ibrahim",
     "Of course not! They wanted to. The father ran after me with his money. I said, buy something for the little one."
    ],
    [
     "Presenter",
     "Have you seen the baby again?"
    ],
    [
     "Ibrahim",
     "Yes, last week. It's a girl, and she's called Mercedes. My car's a Toyota, but they thought that Mercedes sounded nicer."
    ],
    [
     "Presenter",
     "Would you like to work as a vet again?"
    ],
    [
     "Ibrahim",
     "I'm going to! I've been learning for the exam for two years, always between two customers. It's in June. An old lady whom I drive to the doctor's every Tuesday tests me on the difficult words. When I pass it, I'll have to find her another driver."
    ]
   ],
   "items": [
    {
     "q": "Where was the baby born?",
     "o": [
      "in a taxi",
      "in a petrol station",
      "in hospital"
     ]
    },
    {
     "q": "Why was Ibrahim not afraid?",
     "o": [
      "He had helped animals to give birth.",
      "He had seen it in a film.",
      "The ambulance was already there."
     ]
    },
    {
     "q": "What did the woman from the petrol station bring?",
     "o": [
      "a jacket",
      "a telephone",
      "towels and tea"
     ]
    },
    {
     "q": "What did the doctor want Ibrahim to do?",
     "o": [
      "move his taxi",
      "hold the baby",
      "drive to the hospital"
     ]
    },
    {
     "q": "What is the baby's name?",
     "o": [
      "Mercedes",
      "Fatima",
      "Toyota"
     ]
    },
    {
     "q": "How does Ibrahim prepare for his exam?",
     "o": [
      "He learns while he is waiting for customers.",
      "He has stopped working.",
      "He goes to evening classes."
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
   "text": "1. NOTICE IN A HOUSE\nDear neighbours, on Saturday we are celebrating my fiftieth birthday, and it may be rather [1] after ten o'clock. If you cannot sleep, come down and have a drink with us! Family Novak, first floor\n\n2. MESSAGE FROM A MOTHER\nI'm at the dentist's. There's some soup in the fridge. Please [2], and don't forget to feed the cat. Back at six.\n\n3. SIGN AT A MUSEUM\nYou may take photos in all the rooms [3] room 7. The pictures there are very old, and strong light damages them.\n\n4. E-MAIL FROM A TEACHER\nDear all, there will be no lesson on Tuesday because I have to go to a meeting. [4], we will meet on Wednesday at the same time. Please bring your dictionaries.\n\n5. ADVERTISEMENT\nLost! Grey parrot, answers to the name of Oscar. He flew out of the kitchen window on Sunday. He can say \"Good morning\" and \"Shut the door\". [5] will get fifty pounds and a big cake.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "loud",
      "quiet",
      "empty"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "write it down",
      "try it on",
      "warm it up"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "except",
      "between",
      "during"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "Instead",
      "For example",
      "However"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "As he comes home",
      "Whoever finds him",
      "Although he is lost"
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
   "text": "A night in the supermarket\n\nIt was the 23rd of December, and it had been snowing since the morning. In a supermarket near Aberdeen, about sixty people were doing their last shopping. Then the manager, Moira Reid, looked out of the window. [1] The police rang and said that all the roads were closed.\n\n\"Ladies and gentlemen,\" said Moira over the loudspeaker, \"it looks as if you are our guests tonight.\" [2] Then a little boy shouted, \"Can we eat everything?\"\n\nThe staff worked quickly. They brought blankets, pillows and even garden chairs from the first floor. [3] For dinner there were chickens from the hot counter, bread and a huge amount of ice cream.\n\nOf course, not everybody was happy. A businessman wanted to leave on foot. [4] Later, people saw him playing cards with two students and a grandmother, and he was laughing loudly.\n\nAt about midnight, a woman began to sing a Christmas song. [5] There was a nurse, a lorry driver and a family from Poland, and each of them taught the others a song from home.\n\nAt seven in the morning, the snowplough arrived. [6] People exchanged telephone numbers, and many of them helped to clean up. Since then, they have met every year on the 23rd of December, in the same supermarket. Moira always puts a sofa next to the bread.",
   "bank": [
    [
     "A",
     "He came back after five minutes with snow in his shoes."
    ],
    [
     "B",
     "At first there was silence."
    ],
    [
     "C",
     "She could no longer see the car park."
    ],
    [
     "D",
     "Nobody was in a hurry to go."
    ],
    [
     "E",
     "Others joined in, one after the other."
    ],
    [
     "F",
     "For this reason the shop is closed on Mondays."
    ],
    [
     "G",
     "The oldest customers got the sofas."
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
   "text": "A. Tango for beginners. You do not need a partner, and you do not need any experience. We meet every Thursday evening in the old post office. The first lesson is free. Please bring shoes with a smooth sole. After the lesson, most of us go for a drink together.\n\nB. First aid. What do you do if somebody falls down in the street? In one Saturday, two nurses will show you everything that you need to know. You will get a certificate at the end, which you need for your driving licence. There is a lunch break, but please bring your own food.\n\nC. Spanish at lunchtime. Learn a language while you are eating! From Monday to Friday, forty minutes a day. The course takes place online, so you can stay in your office. In the last week, we cook a Spanish meal together, each of us in his or her own kitchen.\n\nD. Photography in the city. You walk through the town for three hours with a professional photographer. A phone is enough, you do not need an expensive camera. We only go out when it is dry. Your best photo will hang in the town hall for a month.",
   "bank": [
    [
     "A",
     "Tango for beginners"
    ],
    [
     "B",
     "First aid"
    ],
    [
     "C",
     "Spanish at lunchtime"
    ],
    [
     "D",
     "Photography in the city"
    ]
   ],
   "items": [
    {
     "q": "You do not have to leave your desk for this course."
    },
    {
     "q": "You can try the course without paying."
    },
    {
     "q": "You get an official paper at the end."
    },
    {
     "q": "Other people will be able to see your work."
    },
    {
     "q": "It does not take place when the weather is bad."
    },
    {
     "q": "The course only lasts one day."
    },
    {
     "q": "You can come alone."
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
   "text": "The message in the book\n\nLast autumn, Emma Price, a teacher from Cardiff, bought an old cookbook at a flea market. It cost only two pounds. When she opened it at home, a letter fell out. It was from 1968, and it had never been posted. There was even a stamp on the envelope.\n\nEmma did not want to open it at first. She put it on the kitchen table and looked at it for three days. Then she read it. A woman called Margaret was writing to her brother George in Australia. They had had a terrible argument about their parents' house, and she wanted to say sorry. \"Please come home for Christmas,\" it said at the end. \"I will make your favourite cake.\"\n\nEmma could not stop thinking about it. There was an address on the back, and one Sunday she took the bus there. The house was a dentist's surgery now, and nobody knew Margaret. But the postman, who was just passing, remembered the family. Margaret had died, he said, but her daughter Ruth had a flower shop near the station.\n\nRuth read the letter twice. Then she sat down on a box of tulips and told Emma the whole story. Her mother had waited for an answer all her life. Every December, she had baked a lemon cake, and nobody was allowed to ask why.\n\nThat same evening, they found George on the internet. He was ninety-one, and he lived near Perth. Ruth read the letter to him on the phone. He did not say anything for a long time. Then he asked, \"Does anybody still have the recipe?\"\n\nIt was in the cookbook, on page 47. Emma has given the book to Ruth, and at Christmas a very old man got off a plane in London, with only a small bag and a paper hat.",
   "items": [
    {
     "q": "How much did Emma pay for the book?"
    },
    {
     "q": "When was the letter written?"
    },
    {
     "q": "What had the brother and sister argued about?"
    },
    {
     "q": "What is in Margaret's old house today?"
    },
    {
     "q": "Who remembered Margaret's family?"
    },
    {
     "q": "What kind of shop does Ruth have?"
    },
    {
     "q": "What kind of cake did Margaret bake every December?"
    },
    {
     "q": "Where was the recipe?"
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
   "task": "You have seen an advertisement for the course \"Photography in the city\" and would like to take part. Write an e-mail to the organisers. In your e-mail:\n– say why you are interested,\n– say something about your experience,\n– ask two questions about the course."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "title": "Writing 2 – baráti levél",
   "min": 100,
   "max": 120,
   "task": "Your English friend Emma has written: \"I found an old letter in a book, and I can't stop thinking about it. Have you ever found something special?\" Write a letter to Emma. In your letter:\n– say what you think about her story,\n– tell her about something that you or somebody else once found,\n– say what happened afterwards,\n– ask her a question."
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Tell me something about your family.",
    "What kind of music do you like? When do you listen to it?",
    "Situation: you are at a hotel. The shower in your room is cold. I work at the hotel. Start the conversation.",
    "Situation: I am your friend, and I have passed my driving test. What do you say to me?",
    "We would like to do a course together: dancing, cooking, first aid or a language. Let's talk about it and choose one.",
    "Talk for a minute and a half about your favourite season."
   ]
  }
 ]
};
