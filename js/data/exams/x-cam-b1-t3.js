// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-b1-t3",
 "exam": "Cambridge",
 "level": "B1",
 "set": 3,
 "full": true,
 "minutes": 132,
 "title": "Cambridge B1 – 3. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1079 szó és 20 kérdés, a hallás 1128 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – öt rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. IN A SHOP WINDOW\nWe are moving! From 1 June you will find us at 25 Bridge Street. Until then, everything here is 30% cheaper.\n\n2. TEXT MESSAGE\nLeo, practice is at 5 today, not at 6, because the hall is needed for a concert in the evening. Please tell Marco, I haven't got his number. Coach\n\n3. AT THE BEACH\nRed flag: No swimming! Yellow flag: Only for good swimmers. If there is no flag, there is no lifeguard on duty.\n\n4. NOTE ON A DOOR\nDoorbell broken. Please knock loudly, or ring 0161 555 0178. If nobody answers, we are in the garden.\n\n5. E-MAIL FROM A SCHOOL\nDear parents, the class photos have arrived. If you would like one, please send your child with four pounds in an envelope by Thursday.",
   "items": [
    {
     "q": "1. What does the shop tell its customers?",
     "o": [
      "It will be in another place from June.",
      "It is going to close for ever.",
      "Things will be cheaper in the new shop."
     ]
    },
    {
     "q": "2. What does the coach want Leo to do?",
     "o": [
      "give him his phone number",
      "pass on some information",
      "come to a concert"
     ]
    },
    {
     "q": "3. What does it mean if there is no flag?",
     "o": [
      "Nobody is watching the swimmers.",
      "Everybody can swim safely.",
      "You must not swim."
     ]
    },
    {
     "q": "4. What can visitors do if they want to come in?",
     "o": [
      "go straight into the garden",
      "make a noise at the door",
      "ring the doorbell"
     ]
    },
    {
     "q": "5. What must parents do if they want a photo?",
     "o": [
      "give their child some money",
      "send an e-mail",
      "come to the school on Thursday"
     ]
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 9,
   "title": "Reading 2 – öt ember, nyolc ajánlat",
   "instructions": "Öt ember szállást keres egy hétvégére. Melyik illik hozzájuk a legjobban (A–H)? Három felesleges.",
   "text": "A. The Lighthouse. Climb 90 steps to the only room, and you will have the sea on all sides. Perfect for couples. There is a small kitchen. Not suitable for children or for people with bad knees.\n\nB. Horse Hill. Simple rooms on a horse farm. Every guest can ride for an hour a day, and beginners are welcome. Families love it here. You eat with the owners. No pets, please.\n\nC. City Pod. Tiny, modern cabins in the middle of the city. You get a bed, a lamp and a locker. Showers are shared. From 25 pounds a night. The underground station is next door.\n\nD. Hotel Royal. Elegant rooms, a swimming pool and a restaurant with two stars. In the evening, a pianist plays in the bar. Guests over sixty get a special price in winter. There is a lift, of course.\n\nE. The Mill. A quiet house by a river, for groups of up to sixteen. There is a big kitchen, a long table and a room for yoga or dancing. You bring your own bed linen and clean up at the end.\n\nF. Dog's Holiday. The hotel where your dog is the most important guest! There are walks in the forest from the front door, and a shower for muddy paws. Breakfast for people is included, too.\n\nG. Tent and Breakfast. Our big tents have real beds and a stove. In the morning, there is a basket with fresh bread in front of your door. The campsite has a playground and a pool with a slide.\n\nH. The Monastery. Spend two days in silence. There is no internet, and the meals are eaten without a word. You can help in the garden if you like. Guests pay what they want.",
   "bank": [
    [
     "A",
     "The Lighthouse"
    ],
    [
     "B",
     "Horse Hill"
    ],
    [
     "C",
     "City Pod"
    ],
    [
     "D",
     "Hotel Royal"
    ],
    [
     "E",
     "The Mill"
    ],
    [
     "F",
     "Dog's Holiday"
    ],
    [
     "G",
     "Tent and Breakfast"
    ],
    [
     "H",
     "The Monastery"
    ]
   ],
   "items": [
    {
     "q": "Twelve members of a dance group want to spend a weekend together to practise. They would like to cook for themselves."
    },
    {
     "q": "Mr and Mrs Bright are celebrating their 45th wedding anniversary in January. They love good food and music. Mr Bright cannot climb stairs."
    },
    {
     "q": "Tina works sixty hours a week and is always online. She needs a complete break and does not want to talk to anybody."
    },
    {
     "q": "Raj is going to a concert in London. He only needs somewhere to sleep, and it must be cheap and easy to reach."
    },
    {
     "q": "The Evans family has two children who love water and playgrounds. They would like to sleep outside, but not on the ground."
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "choice",
   "minutes": 9,
   "title": "Reading – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "Lunch with a stranger\n\nEvery Friday, I have lunch with somebody whom I do not know. It began with a mistake. Two years ago, I was waiting for an old schoolfriend in a restaurant. A man in a grey coat came in, looked around and sat down opposite me. \"Sorry that I'm late,\" he said. We talked for ten minutes about the traffic and the weather before we both understood that he was not my friend, and that I was not his new dentist.\n\nWe laughed, and then we stayed. His name was Walter, he was a retired judge, and he told me things that I have never forgotten. My friend, by the way, was sitting in another restaurant with the same name. When I got home, I thought about my normal lunch breaks. I always ate with the same three colleagues, and we always talked about the same things. I am a shy person, and it had been the most interesting hour of my year.\n\nSo I made a small sign. \"Free seat. Free soup,\" it says. I put it on my table every Friday, in a café near my office. On the first two Fridays, nobody came. People read the sign and looked away, as if I were selling something. On the third, a girl sat down, about twenty years old. She did not want any soup. She asked if I could simply listen for a while.\n\nSince then, I have had lunch with ninety-one people. There was a man who cleans the windows of skyscrapers, a grandmother who plays computer games for money, and a boy who had run away from home. We finished our soup, and then he let me ring his mother. I have only one rule. I never ask, \"What do you do?\" I ask, \"What was good this week?\" You would be surprised how long people have to think about that.\n\nOf course, some conversations are boring, and once somebody took the sign home with him. But I have become a different person. I am not afraid of silence any more. Last Friday, there was a man in a grey coat at the door. \"Sorry that I'm late,\" he said. It was Walter. This time, he had come to the right table.",
   "items": [
    {
     "q": "How did the writer meet Walter?",
     "o": [
      "Walter was an old schoolfriend.",
      "The writer had invited him.",
      "Walter was the writer's dentist.",
      "They both thought that the other was somebody else."
     ]
    },
    {
     "q": "What did the writer realise at home?",
     "o": [
      "that the colleagues were shy",
      "that it is dangerous to talk to strangers",
      "that the friend was angry",
      "that the usual lunch breaks were not very interesting"
     ]
    },
    {
     "q": "How did people react to the sign at first?",
     "o": [
      "They did not trust it.",
      "They laughed at it.",
      "They asked for more soup.",
      "They wanted to buy it."
     ]
    },
    {
     "q": "Why does the writer not ask about people's jobs?",
     "o": [
      "Most of them have no job.",
      "It takes too long.",
      "The writer already knows the answer.",
      "The writer wants them to talk about something positive."
     ]
    },
    {
     "q": "How has the writer changed?",
     "o": [
      "The writer has found a new job.",
      "The writer eats less soup.",
      "The writer talks more than before.",
      "The writer feels more comfortable with other people."
     ]
    }
   ]
  },
  {
   "id": "r4",
   "skill": "reading",
   "kind": "pick",
   "minutes": 8,
   "title": "Reading 4 – kivett mondatok",
   "instructions": "A szövegből öt mondatot kivettünk. Válaszd ki, melyik hova illik. Három mondat felesleges.",
   "text": "The dog at the finishing line\n\nIn 2014, a group of Swedish sportsmen took part in a very hard race through the jungle of Ecuador. They had to run, cycle and paddle for almost 700 kilometres. During a break, the captain, Mikael, was eating some meat from a tin. [1] It had a bad wound on its back. Mikael gave the dog a meatball and forgot about it.\n\nWhen the team went on, the dog came with them. [2] But it followed them through mud and over mountains, for days. When one of the men got stuck in the mud, he pulled himself out and then went back for the dog. They called it Arthur.\n\nOn the last day, they had to cross a river in boats. [3] It would be too dangerous. So the team pushed off without him. Arthur stood on the bank for a moment. Then he jumped into the cold water and began to swim after them.\n\nMikael could not look at it any longer. [4] The people on the bank stood up and clapped. The team lost some time, and they finished in twelfth place. Nobody was sad about it.\n\nAfter the race, Mikael decided to take Arthur home. A lot of people sent money for the vet and the flight. [5] Arthur lived with Mikael's family for six years, and there is even a film about him today.",
   "bank": [
    [
     "A",
     "The shop only sold food for cats."
    ],
    [
     "B",
     "He pulled the dog into the boat."
    ],
    [
     "C",
     "It was the first time that he had lost his shoes."
    ],
    [
     "D",
     "At the airport in Sweden, a crowd was waiting for him."
    ],
    [
     "E",
     "They tried to send it away several times."
    ],
    [
     "F",
     "A thin, dirty dog was watching him."
    ],
    [
     "G",
     "Because of that, they won the race."
    ],
    [
     "H",
     "The organisers warned them not to take the dog."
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
    }
   ]
  },
  {
   "id": "r5",
   "skill": "use",
   "kind": "choice",
   "minutes": 6,
   "title": "Use of English – feleletválasztós szövegkiegészítés",
   "instructions": "Válaszd ki a helyre illő szót.",
   "text": "The man who could not forget\n\nSolomon Shereshevsky was a Russian journalist. One day in the 1920s, his boss got angry because Solomon never [1] any notes. \"Why should I?\" he asked, and repeated every [2] word that had been said in the meeting. He did not know that this was unusual. His boss sent him [3] a psychologist, who tested him for almost thirty years. Solomon could remember long lists of numbers even fifteen years [4]. He saw a colour or tasted something when he heard a word. It sounds wonderful, but his life was not [5]. He had difficulty reading a novel because every word made him think of so many others. In the end, there was only one thing that he really wanted to learn: [6] to forget.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "took",
      "held",
      "brought",
      "did"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "alone",
      "single",
      "lonely",
      "only"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "at",
      "by",
      "to",
      "for"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "since",
      "later",
      "ago",
      "after that"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "slight",
      "simply",
      "soft",
      "easy"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "that",
      "which",
      "how",
      "what"
     ]
    }
   ]
  },
  {
   "id": "r6",
   "skill": "use",
   "kind": "gap",
   "minutes": 6,
   "title": "Use of English – nyitott szövegkiegészítés",
   "instructions": "Minden helyre pontosan egy szót írj.",
   "text": "Hello everyone!\n\nI've been in Lisbon [1] Saturday, and I'm having a great time. Our flat is [2] the old part of the city, on the fourth floor, and there is [3] lift! But the view is wonderful.\n\nYesterday we went to the beach by tram. The water was too cold for swimming, [4] we just walked along the sand and ate ice cream. My sister has [5] here before, so she can show me all the best places.\n\nTomorrow we're [6] to visit a castle. I'll send you some photos in the evening.\n\nLove, Nadia",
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
   "minutes": 22,
   "title": "Writing 1 – e-mail",
   "min": 90,
   "max": 115,
   "task": "You have got this e-mail from your English friend Raj: \"Hi! I've got a free weekend at last, and I'd like to visit you. Is the second weekend in October all right? (1: say no and suggest another date) I'll come by train. Can you pick me up? (2: explain) I'd love to try something typical from your country. (3: suggest a dish) Is there anything that I can bring you from England? (4: tell him)\" Write your answer to Raj and use all four notes."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 23,
   "title": "Writing 2 – cikk vagy történet",
   "min": 90,
   "max": 115,
   "task": "Choose ONE of the tasks:\nA) ARTICLE. An English magazine for young people is looking for articles: \"The perfect lunch break. Where do you eat, and who with? What do you talk about? What would you like to change?\" Write the article.\nB) STORY. Your teacher has asked you to write a story. It begins with this sentence: \"The dog followed me all the way to the station.\""
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 8,
   "title": "Listening 1 – hét rövid helyzet",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. What does the woman order?"
    ],
    [
     "Woman",
     "The chicken looks good, but I had that yesterday. Is the soup made without meat?"
    ],
    [
     "Man",
     "The soup is, yes, but we've just run out of it. I can recommend the vegetable pie."
    ],
    [
     "Woman",
     "All right, I'll have that."
    ],
    [
     "Narrator",
     "Two. Which day are they going to play tennis?"
    ],
    [
     "Man",
     "Are you free on Wednesday for tennis?"
    ],
    [
     "Woman",
     "That's my mum's birthday. What about Tuesday or Friday?"
    ],
    [
     "Man",
     "Tuesday's no good, I've got my course. So Friday it is."
    ],
    [
     "Narrator",
     "Three. What is the girl's hobby now?"
    ],
    [
     "Woman",
     "I used to collect stamps with my grandad, and I still play chess with him sometimes. But most of my free time I spend at the river these days. I've joined a rowing club."
    ],
    [
     "Narrator",
     "Four. Where are the man's glasses?"
    ],
    [
     "Man",
     "I've looked on the desk and in the car."
    ],
    [
     "Woman",
     "Did you have them when you were cooking?"
    ],
    [
     "Man",
     "Yes, because I was reading the recipe. Oh, no. I put it back into the drawer with the spoons. They must be in there, too."
    ],
    [
     "Narrator",
     "Five. Why was the bus late?"
    ],
    [
     "Man",
     "I'm sorry that we're half an hour late, ladies and gentlemen. It wasn't the snow this time, and there's no traffic either. Somebody had parked his car across the bus lane and had gone shopping."
    ],
    [
     "Narrator",
     "Six. What did the woman like best about the show?"
    ],
    [
     "Woman",
     "The costumes were a bit boring, to be honest, and I couldn't understand the story. But the dancing! I've never seen anything like that before."
    ],
    [
     "Narrator",
     "Seven. What does the man need to bring to the picnic?"
    ],
    [
     "Man",
     "What shall I bring on Sunday?"
    ],
    [
     "Woman",
     "Lucy's making sandwiches, and I've got plates and cups. We need something to drink."
    ],
    [
     "Man",
     "Fine, I'll see to that."
    ]
   ],
   "items": [
    {
     "q": "1. What does the woman order?",
     "o": [
      "vegetable pie",
      "chicken",
      "soup"
     ]
    },
    {
     "q": "2. Which day are they going to play tennis?",
     "o": [
      "Friday",
      "Wednesday",
      "Tuesday"
     ]
    },
    {
     "q": "3. What is the girl's hobby now?",
     "o": [
      "collecting stamps",
      "rowing",
      "swimming"
     ]
    },
    {
     "q": "4. Where are the man's glasses?",
     "o": [
      "in the car",
      "in the kitchen",
      "on the desk"
     ]
    },
    {
     "q": "5. Why was the bus late?",
     "o": [
      "There was a lot of traffic.",
      "A car was in the way.",
      "It was snowing."
     ]
    },
    {
     "q": "6. What did the woman like best about the show?",
     "o": [
      "the dancing",
      "the story",
      "the costumes"
     ]
    },
    {
     "q": "7. What does the man need to bring to the picnic?",
     "o": [
      "sandwiches",
      "plates",
      "drinks"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 7,
   "title": "Listening 2 – hat rövid beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Narrator",
     "One. You hear two friends talking about a museum."
    ],
    [
     "Woman",
     "What's the new museum like?"
    ],
    [
     "Man",
     "The building's fantastic. But there's so much to read! After an hour, I had a headache."
    ],
    [
     "Narrator",
     "Two. You hear a woman talking to a shop assistant."
    ],
    [
     "Woman",
     "I bought this kettle here last week, and it leaks."
    ],
    [
     "Man",
     "I'm sorry. Would you like your money back?"
    ],
    [
     "Woman",
     "I'd rather have a new one, if possible. I liked the colour."
    ],
    [
     "Narrator",
     "Three. You hear two students talking about their flat."
    ],
    [
     "Man",
     "Is it nice, living with three other people?"
    ],
    [
     "Woman",
     "Most of the time. We cook together, and we laugh a lot. I just wish that somebody else would clean the bathroom now and then."
    ],
    [
     "Narrator",
     "Four. You hear a boy talking to his grandmother."
    ],
    [
     "Man",
     "Gran, were you good at school?"
    ],
    [
     "Woman",
     "I was terrible! I was always looking out of the window. But don't tell your mother that I told you."
    ],
    [
     "Narrator",
     "Five. You hear two friends talking about a trip."
    ],
    [
     "Woman",
     "Shall we fly to Paris or take the train?"
    ],
    [
     "Man",
     "The plane's cheaper. But if you count the time at the airport, the train's just as fast, and I don't feel sick on it."
    ],
    [
     "Narrator",
     "Six. You hear a man telling a friend about his day."
    ],
    [
     "Woman",
     "You look happy."
    ],
    [
     "Man",
     "I had my last exam today. I don't know yet if I've passed, but I don't care. I'm going to sleep until Sunday!"
    ]
   ],
   "items": [
    {
     "q": "1. What did the man not like about the museum?",
     "o": [
      "There was too much text.",
      "The building was ugly.",
      "It was too expensive."
     ]
    },
    {
     "q": "2. What does the woman want?",
     "o": [
      "her money",
      "another kettle",
      "a different colour"
     ]
    },
    {
     "q": "3. What does the woman complain about?",
     "o": [
      "the cleaning",
      "the noise",
      "the cooking"
     ]
    },
    {
     "q": "4. What does the grandmother say?",
     "o": [
      "that school was easy for her",
      "that she was not a good pupil",
      "that she never went to school"
     ]
    },
    {
     "q": "5. Why does the man prefer the train?",
     "o": [
      "It is much faster.",
      "It is cheaper.",
      "He feels better on it."
     ]
    },
    {
     "q": "6. Why is the man happy?",
     "o": [
      "His exams are over.",
      "He has passed his exam.",
      "He slept well."
     ]
    }
   ]
  },
  {
   "id": "l3",
   "skill": "listening",
   "kind": "gap",
   "minutes": 7,
   "title": "Listening 3 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello, and thank you for inviting me to your school. I'm Nadia Holt, and I've got a job that hardly anybody's heard of. I'm a food stylist. When you see a burger in an advertisement, and it looks much better than the one on your plate, that was me."
    ],
    [
     "Speaker",
     "I studied art, not cooking. After university, I worked in a photo studio, and one day they needed a picture of a cake. It had fallen down on the way. I repaired it with toothpaste, and nobody noticed. That was the beginning."
    ],
    [
     "Speaker",
     "I'll tell you some secrets. The ice cream in the photos is usually mashed potato, because real ice cream melts under the lamps. The milk in the cornflakes is white glue. And the steam above the coffee is made with hot water in a small tube. By the way, if I work for an advertisement, the product itself has to be real. That's the law. Only the rest can be a trick."
    ],
    [
     "Speaker",
     "A photo of one salad can take five hours. I use tweezers, like a doctor, and I've got a suitcase that weighs thirty kilos. There are eleven different brushes in it, and a hairdryer."
    ],
    [
     "Speaker",
     "What do you need for this job? Patience, above all. You also have to be able to stand for a long time. I often start at six in the morning, because I have to go to the market first. For one perfect tomato, I look at about a hundred."
    ],
    [
     "Speaker",
     "People always ask me if I eat the food afterwards. Please don't! There may be hairspray on it. At home, I eat very simply. My favourite meal's a cheese sandwich, and I don't care at all what it looks like. If you'd like to try it yourselves, there's a workshop for young people in the spring holidays, on the twelfth of April. I've left some leaflets with your teacher."
    ]
   ],
   "items": [
    {
     "q": "At university, Nadia studied ___."
    },
    {
     "q": "She once repaired a cake with ___."
    },
    {
     "q": "The ice cream in the photos is really ___."
    },
    {
     "q": "Her suitcase weighs ___ kilos."
    },
    {
     "q": "The most important thing for this job is ___."
    },
    {
     "q": "The workshop takes place on 12 ___."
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
     "My guest today is Marcus Bell, who's a swimming teacher. His pupils are between sixty and ninety. Marcus, why don't you teach children?"
    ],
    [
     "Marcus",
     "I used to. One day I was teaching a little girl, and her grandfather was sitting on the bench, as he did every week. I asked him if he'd like to come in, too. He turned red and said, I've never learned it. He was seventy-one, and he'd never told anybody."
    ],
    [
     "Presenter",
     "Not even his family?"
    ],
    [
     "Marcus",
     "No. On holiday he'd always said that he had a cold. So we began secretly, at seven in the morning, before the pool opened. After three months, he jumped into the water in front of his granddaughter. She said, Grandad, you're splashing!"
    ],
    [
     "Presenter",
     "Is it harder for older people to learn?"
    ],
    [
     "Marcus",
     "They're more afraid, because they know what can happen. Children don't think, they just jump. On the other hand, older people practise. They come every week, and they do their exercises in the bath at home."
    ],
    [
     "Presenter",
     "How do you help them with their fear?"
    ],
    [
     "Marcus",
     "We don't swim at all in the first two lessons. We stand in the water, up to the stomach, and we drink coffee. I've got cups that float. When you're talking about your grandchildren, you forget where you are."
    ],
    [
     "Presenter",
     "Who's your oldest pupil?"
    ],
    [
     "Marcus",
     "Edith, she's ninety. She grew up on an island, and in those days they told the girls that swimming wasn't for them. She's got a swimsuit with flamingos on it. Last week she swam a whole length, and then she said that the water was too cold and that she'd complain."
    ],
    [
     "Presenter",
     "What have you learned from your pupils?"
    ],
    [
     "Marcus",
     "To be patient with myself. I started to learn the piano last year. I'm fifty-two, and I'm terrible. But Edith comes to my concerts. She sits in the first row and says, you're splashing."
    ]
   ],
   "items": [
    {
     "q": "Why did Marcus begin to teach older people?",
     "o": [
      "The pool had asked him to.",
      "He met a man who could not swim.",
      "He did not like working with children."
     ]
    },
    {
     "q": "What had the grandfather done on holiday?",
     "o": [
      "He had been ill.",
      "He had told a lie.",
      "He had taught his granddaughter."
     ]
    },
    {
     "q": "What is an advantage of older pupils?",
     "o": [
      "They are not afraid.",
      "They learn faster.",
      "They work hard."
     ]
    },
    {
     "q": "What happens in the first two lessons?",
     "o": [
      "They get used to the water.",
      "They watch a film.",
      "They learn to jump."
     ]
    },
    {
     "q": "Why had Edith never learned to swim?",
     "o": [
      "Girls were not supposed to.",
      "The water was too cold.",
      "She lived far from the sea."
     ]
    },
    {
     "q": "What does Marcus say about playing the piano?",
     "o": [
      "He is not good at it, but he goes on.",
      "He has stopped.",
      "He plays better than Edith."
     ]
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 12,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "How old are you, and what do you do?",
    "What do you usually have for lunch, and where do you eat it?",
    "Picture: a trainer is standing in a swimming pool with a group of older people. Describe what you can see.",
    "A friend would like to meet new people. Talk about these ideas and choose the best one: a sports club, a language course, an evening of games, helping in the town, a dance course.",
    "Would you talk to a stranger in a café? Why, or why not?",
    "What would you like to learn when you are old?"
   ]
  }
 ]
};
