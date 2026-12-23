// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a2-t3",
 "exam": "Cambridge",
 "level": "A2",
 "set": 3,
 "full": true,
 "minutes": 99,
 "title": "Cambridge A2 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 598 szó és 18 kérdés, a hallás 840 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. SIGN IN A CAFÉ\nPlease pay at the bar before you sit down.\n\n2. TEXT MESSAGE\nHi Eva, my train is at 9.15, not at 9.50! Can you take me to the station a bit earlier? Finn\n\n3. SWIMMING POOL\nUnder-12s only until 3 p.m. today.\n\n4. E-MAIL\nDear Mr Hart, the book that you ordered is here. We will keep it for you until Saturday. City Books\n\n5. NOTICE IN A HOUSE\nPlease close the front door quietly after 10 p.m. Some of us have to get up early!\n\n6. ADVERTISEMENT\nGuitar lessons at your home. I come to you! Evenings and weekends only. Call Leo.",
   "items": [
    {
     "q": "1. What do you have to do first?",
     "o": [
      "wait for the waiter",
      "pay",
      "find a table"
     ]
    },
    {
     "q": "2. Why is Finn writing to Eva?",
     "o": [
      "They have to leave earlier.",
      "His train is late.",
      "He has missed his train."
     ]
    },
    {
     "q": "3. Who can swim at two o'clock?",
     "o": [
      "a boy of ten",
      "parents",
      "a girl of fourteen"
     ]
    },
    {
     "q": "4. What should Mr Hart do?",
     "o": [
      "go to the shop this week",
      "send the book back",
      "order the book again"
     ]
    },
    {
     "q": "5. What does the notice ask people to do?",
     "o": [
      "be quiet late in the evening",
      "come home before ten",
      "get up early"
     ]
    },
    {
     "q": "6. What do we learn about Leo's lessons?",
     "o": [
      "They are at Leo's house.",
      "They are in the mornings.",
      "You can have them at home."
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
   "text": "Three people and their collections\n\nGreta\nI collect old postcards. I have got about two thousand of them, and I keep them in shoe boxes under my bed. I buy them at markets. I do not look at the pictures much. I like to read what people wrote a hundred years ago. One card says, \"The weather is bad, and Aunt Mary is worse.\" My friends always ask me to read some aloud when they visit me.\n\nHugo\nMy grandfather gave me his stamps when I was seven. At first I thought that they were boring, but they taught me a lot about other countries. One of my stamps is worth 300 pounds, and it is in a bank. I meet other collectors on the internet, and we exchange stamps. My girlfriend thinks that I should collect something bigger!\n\nInes\nI have got forty-six hats, and I wear them all. I got the first one from my grandmother. My friends bring me hats from their holidays, so I hardly ever have to buy one. My favourite is a green one from Vietnam. My flat is small, so the hats hang on the walls, like pictures. When I am sad, I put on a funny hat and look in the mirror.",
   "bank": [
    [
     "A",
     "Greta"
    ],
    [
     "B",
     "Hugo"
    ],
    [
     "C",
     "Ines"
    ]
   ],
   "items": [
    {
     "q": "Who does not keep one part of the collection at home?"
    },
    {
     "q": "Who shows the collection on the walls?"
    },
    {
     "q": "Who likes reading other people's texts?"
    },
    {
     "q": "Who did not like the hobby at the beginning?"
    },
    {
     "q": "Who gets things from friends?"
    },
    {
     "q": "Who goes to markets?"
    },
    {
     "q": "Who meets people online?"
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
   "text": "A teacher on skis\n\nIn the winter the road to the village of Hochtal is often closed. There is too much snow, and no car can drive there. Eleven children live in the village, and their school is there, too, in an old farmhouse. But their teacher, Miss Berg, lives in the valley, eight kilometres away.\n\n\"In my first winter, I called the parents and said that I could not come,\" says Miss Berg. \"The children were very happy. But after two weeks they had forgotten everything!\" So she bought a pair of skis. Now she gets up at five and takes the ski lift up the mountain with the workers. From the top she skis down to the village. It takes her twenty minutes, and she arrives with red ears and a big smile.\n\nIn her bag she carries books, a computer and sometimes medicine for the old people. Once she had to bring a birthday cake. \"It was a round cake when I started,\" she says, \"but when I arrived, it was flat.\"\n\nAt three o'clock the lessons are over. Then the children go with her to the lift, and they all ski together. The parents say that their children learn more on the way than in the classroom. They know every tree and every animal's footprint.\n\nLast year a school in the city offered Miss Berg a job. She would earn more, and she could sleep until seven. She went there and looked at the school. It had a big car park in front of it. \"And then I thought about my mornings on the mountain,\" she says, \"and I went home again.\"",
   "items": [
    {
     "q": "Why can Miss Berg not drive to the village in winter?",
     "o": [
      "She has no car.",
      "There is too much snow.",
      "She does not like driving."
     ]
    },
    {
     "q": "What was the problem when she stayed at home?",
     "o": [
      "The parents were angry.",
      "The children did not learn anything.",
      "The children were sad."
     ]
    },
    {
     "q": "What happened to the birthday cake?",
     "o": [
      "She forgot it.",
      "It lost its shape.",
      "The workers ate it."
     ]
    },
    {
     "q": "What happens after school?",
     "o": [
      "The parents bring her home.",
      "The children go to the city.",
      "The children go skiing with her."
     ]
    },
    {
     "q": "Why did she not take the job in the city?",
     "o": [
      "The money was not good.",
      "She likes her way to work.",
      "She had to get up too early."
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
   "text": "Ice cream\n\nEverybody loves ice cream, but [1] knows exactly who made it first. Two thousand years ago, rich people in China [2] ate snow with fruit and honey. Workers had to [3] the snow from the mountains.\n\nThree hundred years ago, ice cream was very [4], and only kings and queens could eat it. That changed when people [5] machines to make ice. Today people in New Zealand eat [6] ice cream than people in any other country.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "nobody",
      "somebody",
      "anybody"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "still",
      "yet",
      "already"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "wear",
      "carry",
      "spend"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "heavy",
      "expensive",
      "long"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "visited",
      "believed",
      "invented"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "most",
      "much",
      "more"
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
   "text": "Hi Dan,\n\nI am [1] the airport in Madrid. My plane [2] two hours late, so I have got time to write. The holiday was great! I swam [3] day, and I learned [4] to make paella. Next time you must come [5] me! What [6] you do last week? Write soon.\n\nNora",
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
   "task": "You want to learn the guitar. You have seen Leo's advertisement. Write an e-mail to Leo. Say:\n– why you want to learn the guitar,\n– when you have time,\n– where you live.\nWrite 25 words or more."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – képtörténet",
   "min": 35,
   "max": 60,
   "task": "Look at the story in three pictures. Write the story. Write 35 words or more.\nPicture 1: A woman is skiing down a mountain with a big cake box on her back.\nPicture 2: She falls into the snow.\nPicture 3: The children are laughing and eating a flat cake."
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
     "One. What is the weather like where the woman is?"
    ],
    [
     "Man",
     "How's your holiday, Jill? It's raining here."
    ],
    [
     "Woman",
     "It's sunny here, but there's a strong wind. We can't go on the beach."
    ],
    [
     "Narrator",
     "Two. What does the girl need for school tomorrow?"
    ],
    [
     "Girl",
     "Dad, I need a white T-shirt for tomorrow."
    ],
    [
     "Man",
     "For sport?"
    ],
    [
     "Girl",
     "No, for art. We're going to paint on it."
    ],
    [
     "Narrator",
     "Three. How many brothers has the man got?"
    ],
    [
     "Woman",
     "Have you got any brothers or sisters?"
    ],
    [
     "Man",
     "Yes, there are five of us. I've got one sister, and the others are boys."
    ],
    [
     "Narrator",
     "Four. Where is the cat?"
    ],
    [
     "Woman",
     "The cat's gone! I've looked under the bed."
    ],
    [
     "Man",
     "She isn't in the kitchen. Ah, look at the washing machine! She's sleeping on the warm towels in there."
    ],
    [
     "Narrator",
     "Five. When is the man's appointment?"
    ],
    [
     "Woman",
     "Dr Bell can see you on Monday at two or on Tuesday at ten."
    ],
    [
     "Man",
     "I work in the mornings, so I'll take the first one."
    ]
   ],
   "items": [
    {
     "q": "1. What is the weather like where the woman is?",
     "o": [
      "sunny and calm",
      "sunny and windy",
      "rainy"
     ]
    },
    {
     "q": "2. What does the girl need the T-shirt for?",
     "o": [
      "art",
      "music",
      "sport"
     ]
    },
    {
     "q": "3. How many brothers has the man got?",
     "o": [
      "four",
      "three",
      "five"
     ]
    },
    {
     "q": "4. Where is the cat?",
     "o": [
      "in the washing machine",
      "in the kitchen",
      "under the bed"
     ]
    },
    {
     "q": "5. When is the man's appointment?",
     "o": [
      "on Monday",
      "on Wednesday",
      "on Tuesday"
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
     "Woman",
     "Good evening, everyone. I'm going to tell you about our trip to the farm next week."
    ],
    [
     "Woman",
     "We're going on Friday. Please be at the school at a quarter past eight. The bus is going to leave at half past, and it won't wait for anybody!"
    ],
    [
     "Woman",
     "The farm belongs to the Miller family. They've got cows, pigs and forty goats. In the morning you'll help to make cheese. It's hard work, so please wash your hands well and wear old clothes."
    ],
    [
     "Woman",
     "For lunch, Mrs Miller's going to make potato soup for us. If you can't eat that, please bring a sandwich."
    ],
    [
     "Woman",
     "In the afternoon you can ride on a tractor. After that we'll walk to the lake. You can't swim there, because the water is too cold."
    ],
    [
     "Woman",
     "The trip costs nine pounds. Please give the money to me by Wednesday. Are there any questions?"
    ]
   ],
   "items": [
    {
     "q": "Please be at the school at ___."
    },
    {
     "q": "Name of the family: ___"
    },
    {
     "q": "In the morning the children will make ___."
    },
    {
     "q": "There is potato ___ for lunch."
    },
    {
     "q": "The trip costs ___ pounds."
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
     "Hello, Oscar. I've heard that you were on television!"
    ],
    [
     "Man",
     "Yes, in a cooking show for children. My son Felix was in it. I only sat there and watched."
    ],
    [
     "Woman",
     "How old is Felix?"
    ],
    [
     "Man",
     "He's eleven. He started cooking when he was six. My wife and I both work late, and he didn't like the food at school."
    ],
    [
     "Woman",
     "What did he cook on the show?"
    ],
    [
     "Man",
     "He wanted to make his famous fish soup, but it takes too long. So he made pancakes with mushrooms."
    ],
    [
     "Woman",
     "Was he nervous?"
    ],
    [
     "Man",
     "Not at all! I was nervous. I broke a glass, and everybody could hear it."
    ],
    [
     "Woman",
     "Oh dear! And did he win?"
    ],
    [
     "Man",
     "No, he came second. A girl from Bristol won with a chocolate cake. Felix said that it was better than his pancakes, and he asked her for the recipe."
    ],
    [
     "Woman",
     "That's nice of him. What did he get?"
    ],
    [
     "Man",
     "A set of knives, but I've put them in my cupboard until he's older. And he can spend a day in the kitchen of a big restaurant. He's going there next Monday."
    ],
    [
     "Woman",
     "Does he want to be a cook?"
    ],
    [
     "Man",
     "No, he wants to be a vet. But he says that vets have to eat, too!"
    ]
   ],
   "items": [
    {
     "q": "What did Oscar do on the television show?",
     "o": [
      "He cooked.",
      "He asked questions.",
      "He watched his son."
     ]
    },
    {
     "q": "Why did Felix start cooking?",
     "o": [
      "He saw a cooking show.",
      "His mother taught him.",
      "He did not like the school meals."
     ]
    },
    {
     "q": "What did Felix make on the show?",
     "o": [
      "a cake",
      "fish soup",
      "pancakes"
     ]
    },
    {
     "q": "What did Felix think about the winner?",
     "o": [
      "She was unfriendly.",
      "She was better than him.",
      "She was lucky."
     ]
    },
    {
     "q": "What is Felix going to do next Monday?",
     "o": [
      "buy some knives",
      "cook on television again",
      "visit a restaurant kitchen"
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
     "One. You hear a woman talking about her new car. Why did she buy it?"
    ],
    [
     "Woman",
     "It isn't fast, and I don't really like the colour. But I've got two big dogs, and now there's enough room for them in the back."
    ],
    [
     "Narrator",
     "Two. You hear a message for a man. What should he do?"
    ],
    [
     "Woman",
     "Hello, Mr Dale, it's the dentist's. Dr Shaw is ill today, so please don't come at four. We'll call you next week with a new time."
    ],
    [
     "Narrator",
     "Three. You hear two people talking about a book. What did the man think of it?"
    ],
    [
     "Woman",
     "Did you like it? I thought that it was too sad."
    ],
    [
     "Man",
     "It was sad, but I couldn't stop reading. I finished it in one night!"
    ],
    [
     "Narrator",
     "Four. You hear a teacher talking to a pupil. What did the pupil do wrong?"
    ],
    [
     "Man",
     "Your homework is very good, Ruby, and you were on time today. But you were talking to Emma all morning. I can't teach like that."
    ],
    [
     "Narrator",
     "Five. You hear a man in the street. What is he looking for?"
    ],
    [
     "Man",
     "Excuse me, I'm supposed to meet a friend at the Greek restaurant. I've found the post office, and it should be next to it, but there's only a bank here."
    ]
   ],
   "items": [
    {
     "q": "1. Why did the woman buy the car?",
     "o": [
      "It is fast.",
      "It is big enough for her dogs.",
      "She likes the colour."
     ]
    },
    {
     "q": "2. What should Mr Dale do?",
     "o": [
      "call the doctor next week",
      "stay at home today",
      "come at four"
     ]
    },
    {
     "q": "3. What did the man think of the book?",
     "o": [
      "It was too sad.",
      "It was very exciting.",
      "It was too long."
     ]
    },
    {
     "q": "4. What did Ruby do wrong?",
     "o": [
      "She came late.",
      "She talked during the lesson.",
      "She forgot her homework."
     ]
    },
    {
     "q": "5. What is the man looking for?",
     "o": [
      "a restaurant",
      "a bank",
      "a post office"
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
     "Man",
     "So how does everybody in your office get to work, Anna?"
    ],
    [
     "Woman",
     "Oh, in all kinds of ways! Mark runs. He lives six kilometres away, and he has a shower at the office."
    ],
    [
     "Man",
     "Every day? And Julie?"
    ],
    [
     "Woman",
     "Julie had a car, but she sold it. Now she comes by bike, even in the rain."
    ],
    [
     "Man",
     "What about your boss, Mr King?"
    ],
    [
     "Woman",
     "You won't believe it. He lives on the other side of the river, so he takes a boat!"
    ],
    [
     "Man",
     "Really? I'd like that. And Sam?"
    ],
    [
     "Woman",
     "Sam's leg is broken. He usually takes the underground, but there are too many stairs. So at the moment he comes by taxi."
    ],
    [
     "Man",
     "That's expensive. And how does Olga come?"
    ],
    [
     "Woman",
     "She lives in another town. The train was always late, so now she takes the bus. She sleeps the whole way."
    ],
    [
     "Man",
     "And you?"
    ],
    [
     "Woman",
     "I just walk. I live across the street!"
    ]
   ],
   "bank": [
    [
     "A",
     "bike"
    ],
    [
     "B",
     "boat"
    ],
    [
     "C",
     "bus"
    ],
    [
     "D",
     "car"
    ],
    [
     "E",
     "on foot, running"
    ],
    [
     "F",
     "taxi"
    ],
    [
     "G",
     "train"
    ],
    [
     "H",
     "underground"
    ]
   ],
   "items": [
    {
     "q": "Mark"
    },
    {
     "q": "Julie"
    },
    {
     "q": "Mr King"
    },
    {
     "q": "Sam"
    },
    {
     "q": "Olga"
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
    "What's your name? Where do you come from?",
    "What subjects do you like, or what do you like about your job?",
    "Tell me something about your last birthday.",
    "Here are some ways to travel: by train, by plane, by bike, by ship, on foot. Which ones do you like? Why?",
    "Which is the best way to travel on a long holiday? Why?",
    "Do you prefer to travel with your family or with friends? Why?"
   ]
  }
 ]
};
