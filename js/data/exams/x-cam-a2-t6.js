// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-a2-t6",
 "exam": "Cambridge",
 "level": "A2",
 "set": 6,
 "full": true,
 "minutes": 99,
 "title": "Cambridge A2 – 6. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 574 szó és 18 kérdés, a hallás 895 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – hat rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. SIGN IN A TRAIN\nThis seat is for people who find it hard to stand.\n\n2. TEXT MESSAGE\nJo, do not cook tonight! I have won 50 pounds, and I am taking you to a restaurant. Phil\n\n3. NOTICE IN A SHOP\nWe need help on Saturdays. You must be 16 or older. Ask inside.\n\n4. NOTE\nKate, I have borrowed your red pen. You will find it on my desk when you need it. Ron\n\n5. CINEMA\nThe film \"Moon Boy\" is not suitable for children under 10.\n\n6. E-MAIL\nHi all, the football training is at the sports hall tonight, because the field is under water. Coach Dave",
   "items": [
    {
     "q": "1. Who is the seat for?",
     "o": [
      "people without a ticket",
      "an old man with a bad leg",
      "a boy with a big bag"
     ]
    },
    {
     "q": "2. What does Phil want to do?",
     "o": [
      "eat out with Jo",
      "cook for Jo",
      "give Jo some money"
     ]
    },
    {
     "q": "3. What is the notice about?",
     "o": [
      "a job",
      "a sale",
      "a course"
     ]
    },
    {
     "q": "4. What does Ron say to Kate?",
     "o": [
      "He has lost her pen.",
      "He has got something that belongs to her.",
      "He needs a pen."
     ]
    },
    {
     "q": "5. Who should not see the film?",
     "o": [
      "a child of eight",
      "a child of twelve",
      "parents"
     ]
    },
    {
     "q": "6. Why has the place changed?",
     "o": [
      "because the hall is closed",
      "because Dave is ill",
      "because of the weather"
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
   "text": "Three unusual schools\n\nOlive\nMy school is in a forest. We have no classrooms, only a small wooden house for very bad weather. We learn maths with stones and sticks. In winter we wear so many clothes that we look like snowmen! We do not have tests. My cousin says that it is not a real school, but I can read better than she can.\n\nPedro\nI live with a circus. My parents are acrobats, and we are in a new town every two weeks. Our teacher travels with us, and the school is in a blue bus. There are only seven of us, from six to fifteen years old, so the big ones help the small ones. After the lessons I practise on the trapeze.\n\nQuinn\nMy home is a farm in Australia, and the next school is 400 kilometres away. So I have my lessons on the computer. I see my teacher and my classmates on the screen every morning. Once a year we all meet and spend a week together. I like that best! The rest of the time my dog is my classmate.",
   "bank": [
    [
     "A",
     "Olive"
    ],
    [
     "B",
     "Pedro"
    ],
    [
     "C",
     "Quinn"
    ]
   ],
   "items": [
    {
     "q": "Who often moves to another place?"
    },
    {
     "q": "Who learns outside?"
    },
    {
     "q": "Who does not often meet the other pupils?"
    },
    {
     "q": "Who has older and younger children in the same class?"
    },
    {
     "q": "Who has a relative who does not think much of the school?"
    },
    {
     "q": "Who needs the internet for school?"
    },
    {
     "q": "Who never has to write a test?"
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
   "text": "The parrot that called the police\n\nMr and Mrs Holt have a grey parrot called Einstein. He is twenty-two years old, and he can say more than two hundred words. He can also copy sounds: the telephone, the doorbell and Mr Holt's cough. \"When the phone rings, I never know if it is real,\" says Mrs Holt.\n\nLast November the Holts went to the theatre. Einstein was alone at home. At about nine o'clock, a man broke the kitchen window and climbed in. It was dark, and he thought that the house was empty. He was putting Mrs Holt's rings into a bag when he heard a loud voice. \"What are you doing there?\" it said. It was Mr Holt's voice! Then a door closed, and somebody coughed.\n\nThe man was so afraid that he ran up the stairs and hid in the bathroom. He locked the door. But the voice did not stop. \"Come here! Sit down! Do you want a nut?\" The man did not understand anything any more. Finally, he took out his phone and called the police himself. \"Please come quickly,\" he said. \"There is a crazy person in this house!\"\n\nWhen the Holts came home, there were two police cars in front of their house. The officers were laughing so much that they could not speak. The man was sitting in one of the cars. \"Where is the crazy person?\" he asked. A police officer showed him the parrot.\n\nEinstein got a big bag of nuts that evening. He has also learned a new sound since then. When somebody comes to the door now, he sounds exactly like a police car.",
   "items": [
    {
     "q": "What can Einstein do?",
     "o": [
      "answer the phone",
      "make the same sounds as other things",
      "open the door"
     ]
    },
    {
     "q": "Where were Mr and Mrs Holt when the man came?",
     "o": [
      "at the theatre",
      "in the kitchen",
      "in bed"
     ]
    },
    {
     "q": "What did the man do when he heard the voice?",
     "o": [
      "He jumped out of the window.",
      "He hid in a room.",
      "He looked for the person."
     ]
    },
    {
     "q": "Who called the police?",
     "o": [
      "the man",
      "a neighbour",
      "Mr Holt"
     ]
    },
    {
     "q": "What does Einstein do now when people come?",
     "o": [
      "He makes the sound of a police car.",
      "He says \"Come here\".",
      "He asks for nuts."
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
   "text": "Chewing gum\n\nPeople have always liked to chew something. Thousands of years ago, they [1] gum from trees. In Mexico people made it from the milk of a special tree. They thought that it was good [2] their teeth.\n\nIn 1928 a young man [3] worked in an American factory made the first bubble gum. He only had one colour in the factory, and it was pink. That is [4] bubble gum is still often pink today. [5] year, people buy millions of packets. But in Singapore you cannot buy it in the shops, because the streets were [6] dirty.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "turned",
      "used",
      "wrote"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "to",
      "for",
      "by"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "which",
      "who",
      "whose"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "who",
      "because",
      "why"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "Every",
      "All",
      "Many"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "enough",
      "too",
      "to"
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
   "text": "Hi Vicky,\n\nI am sorry that I [1] not at your party yesterday. I had a terrible headache, [2] I stayed in bed all day. Did you have [3] good time? How [4] people were there? I have got a present [5] you. I can bring it to school tomorrow. It is something that you [6] wear!\n\nHannah",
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
   "task": "Your friend Hannah could not come to your party. Write a message to Hannah. Say:\n– how you feel about it,\n– what you did at the party,\n– when you can meet.\nWrite 25 words or more."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 15,
   "title": "Writing 2 – képtörténet",
   "min": 35,
   "max": 60,
   "task": "Look at the story in three pictures. Write the story. Write 35 words or more.\nPicture 1: A man is climbing into a house through the window at night.\nPicture 2: A parrot is shouting, and the man is very afraid.\nPicture 3: The police are taking the man away. The parrot is eating a nut."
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
     "One. What are they going to have for dinner?"
    ],
    [
     "Man",
     "Shall we order a pizza?"
    ],
    [
     "Woman",
     "We had pizza on Monday. I've got some potatoes. I could make a soup, or we could bake them with cheese."
    ],
    [
     "Man",
     "Not soup, it's too hot today. Let's bake them."
    ],
    [
     "Narrator",
     "Two. How many tickets does the woman buy?"
    ],
    [
     "Woman",
     "Three tickets for the boat, please."
    ],
    [
     "Man",
     "Is the little boy with you? Children under five don't pay."
    ],
    [
     "Woman",
     "Oh, he's four. Then only two, please."
    ],
    [
     "Narrator",
     "Three. What does the boy have to do first?"
    ],
    [
     "Boy",
     "Mum, can I go out and play?"
    ],
    [
     "Woman",
     "Have you done your homework?"
    ],
    [
     "Boy",
     "Yes, and I've made my bed."
    ],
    [
     "Woman",
     "Then take the dog out first, please. After that you can play."
    ],
    [
     "Narrator",
     "Four. Where did the man get his tattoo?"
    ],
    [
     "Woman",
     "Is that a real tattoo? Did you get it in Thailand?"
    ],
    [
     "Man",
     "No, I got it here in Leeds. But the picture is from a book about Japan."
    ],
    [
     "Narrator",
     "Five. What is the woman afraid of?"
    ],
    [
     "Man",
     "Come on, let's take the lift. Or are you afraid of heights?"
    ],
    [
     "Woman",
     "No, I love heights. I climb mountains! But I don't like small rooms with a closed door."
    ]
   ],
   "items": [
    {
     "q": "1. What are they going to have for dinner?",
     "o": [
      "pizza",
      "soup",
      "baked potatoes"
     ]
    },
    {
     "q": "2. How many tickets does the woman buy?",
     "o": [
      "three",
      "two",
      "four"
     ]
    },
    {
     "q": "3. What does the boy have to do first?",
     "o": [
      "do his homework",
      "go for a walk with the dog",
      "make his bed"
     ]
    },
    {
     "q": "4. Where did the man get his tattoo?",
     "o": [
      "in Japan",
      "in Thailand",
      "in Leeds"
     ]
    },
    {
     "q": "5. What is the woman afraid of?",
     "o": [
      "dogs",
      "heights",
      "small rooms"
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
     "Good morning, and welcome to City Bikes. Here's some information about how to use our orange bikes."
    ],
    [
     "Man",
     "First, you need our app on your phone. Then look for a bike. There are 900 bikes in the city. Every bike has got a number on the back. Type in this number, and the lock will open."
    ],
    [
     "Man",
     "The first half hour is free. After that, you pay one pound for every half hour. You can also buy a ticket for the whole month for 18 pounds."
    ],
    [
     "Man",
     "When you've finished, please leave the bike next to a blue sign. You mustn't take it into your house or your garden!"
    ],
    [
     "Man",
     "You have to be fourteen or older to ride our bikes. You don't need a helmet, but we think that you should wear one."
    ],
    [
     "Man",
     "Is something broken? Send us a photo of it, and we'll come. If you lose something in the basket, call our office in Market Street. Have a safe ride!"
    ]
   ],
   "items": [
    {
     "q": "The colour of the bikes: ___"
    },
    {
     "q": "There are ___ bikes in the city."
    },
    {
     "q": "A ticket for a month costs ___ pounds."
    },
    {
     "q": "You must be ___ or older."
    },
    {
     "q": "The office is in ___ Street."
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
     "Hi, Dave. You look tired!"
    ],
    [
     "Man",
     "I am. I've started swimming before work. I go to the lake at six every morning."
    ],
    [
     "Woman",
     "At six? In October? The water must be freezing!"
    ],
    [
     "Man",
     "It's eleven degrees at the moment. My sister told me about it. She does it, too, and she's never ill."
    ],
    [
     "Woman",
     "Do you swim alone?"
    ],
    [
     "Man",
     "No, never. That would be dangerous. There are nine of us. The oldest is a man of 76, and he always goes in first!"
    ],
    [
     "Woman",
     "How long do you stay in the water?"
    ],
    [
     "Man",
     "Only for three or four minutes. The first minute is terrible. But when I come out, I feel great."
    ],
    [
     "Woman",
     "And then?"
    ],
    [
     "Man",
     "We put on dry clothes, and somebody brings hot soup. We sit on the grass and talk. To be honest, that's the best part."
    ],
    [
     "Woman",
     "So why are you so tired?"
    ],
    [
     "Man",
     "Because I still go to bed at midnight! I need to change that."
    ],
    [
     "Woman",
     "Can I try it, too?"
    ],
    [
     "Man",
     "Of course. Come on Saturday. We start later at the weekend, at eight. You need a towel, warm socks and a hat."
    ],
    [
     "Woman",
     "A hat? In the water?"
    ],
    [
     "Man",
     "Yes! You'll see that it helps."
    ]
   ],
   "items": [
    {
     "q": "Who gave Dave the idea?",
     "o": [
      "his sister",
      "an old man",
      "his doctor"
     ]
    },
    {
     "q": "Why does Dave not swim alone?",
     "o": [
      "He does not know the lake.",
      "It is not safe.",
      "It is boring."
     ]
    },
    {
     "q": "What does Dave like most?",
     "o": [
      "the first minute",
      "the cold water",
      "sitting together afterwards"
     ]
    },
    {
     "q": "Why is Dave tired?",
     "o": [
      "He goes to bed late.",
      "He swims too long.",
      "He works at night."
     ]
    },
    {
     "q": "What does the woman have to bring on Saturday?",
     "o": [
      "some soup",
      "something warm for her head",
      "a friend"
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
     "One. You hear a woman talking about her neighbour. What does she think about him?"
    ],
    [
     "Woman",
     "He never says hello, and he looks angry all the time. But when I was ill last month, he put a bag of oranges in front of my door. He's really very kind."
    ],
    [
     "Narrator",
     "Two. You hear a boy phoning his father. Where is the boy?"
    ],
    [
     "Boy",
     "Dad, I'm still here. They've closed the doors, and I can't get out! I was reading behind the big shelves, and I didn't hear the bell. There are books everywhere, but no people."
    ],
    [
     "Narrator",
     "Three. You hear a man talking about a present. What does he say about it?"
    ],
    [
     "Man",
     "My wife gave me this watch. It counts my steps, and it tells me when I should drink. It's clever, but I miss my old one. That one only told me the time."
    ],
    [
     "Narrator",
     "Four. You hear two people in a kitchen. What did the woman forget?"
    ],
    [
     "Man",
     "This cake's very flat. Did you forget the eggs?"
    ],
    [
     "Woman",
     "No, there are four eggs in it. And the sugar's in it, too. Oh! Look, here's the baking powder!"
    ],
    [
     "Narrator",
     "Five. You hear a teacher. What does she tell her class?"
    ],
    [
     "Woman",
     "I know that you've all worked hard for the test. But half of you are ill. So we'll write it next week, when everybody's back."
    ]
   ],
   "items": [
    {
     "q": "1. What does the woman think about her neighbour?",
     "o": [
      "He is nice.",
      "He is dangerous.",
      "He is ill."
     ]
    },
    {
     "q": "2. Where is the boy?",
     "o": [
      "in a school bus",
      "at the cinema",
      "in a library"
     ]
    },
    {
     "q": "3. What does the man say about the watch?",
     "o": [
      "He liked his old one more.",
      "He does not know how to use it.",
      "It is broken."
     ]
    },
    {
     "q": "4. What did the woman forget?",
     "o": [
      "baking powder",
      "eggs",
      "sugar"
     ]
    },
    {
     "q": "5. What does the teacher say?",
     "o": [
      "Everybody has to come tomorrow.",
      "The test will be later.",
      "The test was very good."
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
     "I've found our old class photo, Joe! Do you know what everybody does now?"
    ],
    [
     "Man",
     "Some of them. Look, there's Barbara. She always helped everybody. Is she a doctor?"
    ],
    [
     "Woman",
     "Nearly. She's a vet. She's got a small practice in the country."
    ],
    [
     "Man",
     "And Chris? He was always late."
    ],
    [
     "Woman",
     "He's a pilot now! And his planes are always on time, he says."
    ],
    [
     "Man",
     "That's funny. This is Diane. She wanted to be a famous singer."
    ],
    [
     "Woman",
     "She only sings at home now. She's a farmer, and she's got eighty cows."
    ],
    [
     "Man",
     "And who's this tall boy? Is it Eric?"
    ],
    [
     "Woman",
     "Yes. He was so bad at maths. And now he's a maths teacher!"
    ],
    [
     "Man",
     "No! And Fatima? She talked all the time."
    ],
    [
     "Woman",
     "She still talks all the time. You can hear her on the radio every morning."
    ],
    [
     "Man",
     "And I'm a hairdresser. I've cut the hair of half the people in this photo."
    ]
   ],
   "bank": [
    [
     "A",
     "actor"
    ],
    [
     "B",
     "doctor"
    ],
    [
     "C",
     "farmer"
    ],
    [
     "D",
     "hairdresser"
    ],
    [
     "E",
     "pilot"
    ],
    [
     "F",
     "radio presenter"
    ],
    [
     "G",
     "teacher"
    ],
    [
     "H",
     "vet"
    ]
   ],
   "items": [
    {
     "q": "Barbara"
    },
    {
     "q": "Chris"
    },
    {
     "q": "Diane"
    },
    {
     "q": "Eric"
    },
    {
     "q": "Fatima"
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
    "What's your name? Can you spell it, please?",
    "What time do you get up during the week? And at the weekend?",
    "Tell me something about an animal that you know.",
    "Here are some things for a birthday: a big party, a trip, a dinner in a restaurant, a concert, a day at home. Which ones do you like? Why?",
    "Which is best for an old person's birthday? Why?",
    "Do you like getting presents or giving presents more? Why?"
   ]
  }
 ]
};
