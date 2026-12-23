// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-b1-t1",
 "exam": "Cambridge",
 "level": "B1",
 "set": 1,
 "full": true,
 "minutes": 132,
 "title": "Cambridge B1 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1085 szó és 20 kérdés, a hallás 1128 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – öt rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. SPORTS CENTRE\nThe climbing wall is closed on Tuesday for safety checks. Members who booked for that day can use the swimming pool free of charge.\n\n2. TEXT MESSAGE\nHi Jake, I've got two tickets for the match on Sunday, but Dad needs me in the shop. Do you want them? You don't have to pay me. Lily\n\n3. SCHOOL NOTICE\nThe school play: We still need people to paint the background. No talent necessary! See Mr Ray in the art room before Friday.\n\n4. LABEL ON A BOTTLE\nShake well before use. Once opened, keep in the fridge and finish within four days.\n\n5. E-MAIL\nDear Ms Park, your laptop is ready. The repair was cheaper than we expected, so you will get ten pounds back when you collect it. PC Doctor",
   "items": [
    {
     "q": "1. What should people do who planned to climb on Tuesday?",
     "o": [
      "They must pay for the pool.",
      "They can do something else without paying.",
      "They should check the wall first."
     ]
    },
    {
     "q": "2. Why is Lily writing to Jake?",
     "o": [
      "to invite him to go with her",
      "to ask for some money",
      "to offer him something that she cannot use"
     ]
    },
    {
     "q": "3. What does the notice say?",
     "o": [
      "Help is wanted, and anybody can offer it.",
      "Only good artists should see Mr Ray.",
      "Mr Ray is looking for actors."
     ]
    },
    {
     "q": "4. What do we learn about the drink?",
     "o": [
      "It must be drunk on the first day.",
      "It does not keep long after it has been opened.",
      "It should be drunk warm."
     ]
    },
    {
     "q": "5. What does the shop tell Ms Park?",
     "o": [
      "Her laptop cannot be repaired.",
      "She paid more than was necessary.",
      "She has to pay another ten pounds."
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
   "instructions": "Öt fiatal nyári programot keres. Melyik illik hozzájuk a legjobban (A–H)? Három felesleges.",
   "text": "A. Film Factory. In one week, you write, act in and edit a short film. Each group gets a professional camera. On the last evening, your family and friends can watch it at the local cinema. You go home every day at five.\n\nB. Wild Coast Camp. Sleep in tents near the beach, learn to surf, and cook over an open fire. You must be a good swimmer. There is no signal for your phone, and nobody misses it!\n\nC. Farm Friends. Help a farmer for two weeks. You feed the animals in the morning and are free in the afternoon. You live with the family. It costs nothing, because you work for your room and your food.\n\nD. City Chefs. Learn to cook dishes from five continents in our modern kitchen. Vegetarians are welcome. The course is on five Saturday mornings, and you can take the food home.\n\nE. Science Week. Build a robot, launch a rocket and spend a night at the observatory. You stay in the rooms of the university. English is spoken all the time, because students come from all over the world.\n\nF. Music on the Move. Bring your instrument and join our orchestra. We travel by bus through three countries and give a concert every second day. You should have played for at least three years.\n\nG. Dance All Day. Hip-hop, salsa and jazz in a bright studio in the city centre. The groups are for beginners and advanced dancers. From Monday to Friday, 10 a.m. to 3 p.m., lunch included.\n\nH. Green Hands. Plant trees, clean a river and learn the names of birds. We meet every morning at the station and travel to the forest together. No camping: you sleep in your own bed. The course costs 30 pounds.",
   "bank": [
    [
     "A",
     "Film Factory"
    ],
    [
     "B",
     "Wild Coast Camp"
    ],
    [
     "C",
     "Farm Friends"
    ],
    [
     "D",
     "City Chefs"
    ],
    [
     "E",
     "Science Week"
    ],
    [
     "F",
     "Music on the Move"
    ],
    [
     "G",
     "Dance All Day"
    ],
    [
     "H",
     "Green Hands"
    ]
   ],
   "items": [
    {
     "q": "Noah wants to improve his English and meet people from other countries. He is interested in space and would like to stay away from home at night."
    },
    {
     "q": "Mia loves being outdoors and wants to do something for nature. She prefers to be home in the evening, and she has little money."
    },
    {
     "q": "Oscar loves water sports and would like to have a break from the internet. He does not mind simple accommodation."
    },
    {
     "q": "Ruby would like to create something together with others and show it to her parents. She has to be at home at night."
    },
    {
     "q": "Finn wants to travel to different places. He has been playing the trumpet since he was eight, and he enjoys being on stage."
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
   "text": "A letter every day\n\nWhen my brother Tim went to university in another city, our grandfather, who was eighty at the time, said that he would write to him. We all thought that he meant once a month. He meant every day. For three years, he sat down at the kitchen table after breakfast, wrote exactly one page, and walked to the postbox. He did it in the rain, and he did it on the day after his operation.\n\nI was fourteen, and I was a little jealous. I also could not understand what he was writing about, as nothing ever happened in our village. When I asked him, he laughed. \"That is the whole trick,\" he said. \"If something happens, everybody can write.\"\n\nTim did not know what to do with all this post at first. He was embarrassed when his flatmates handed him another envelope. He rarely answered, and when he did, it was a text message to our mother. In his second year, he had some problems. He failed an important exam, his girlfriend left him, and he hardly went out of his room. He did not tell us anything about it. But he told me later that every day at eleven, he heard the letterbox. \"It was the only thing that I got up for,\" he said.\n\nOne of the letters was about a snail that was crossing the path in front of our house. It had taken it the whole morning, and Grandfather had stood next to it so that nobody would step on it. At the end he had written, \"It got there.\" There was no advice in it. Tim put this page on the wall above his desk, and the next day he went to see his professor.\n\nGrandfather died last winter. Tim has got all the letters, more than nine hundred of them, in four shoeboxes. He is a teacher now, and he sometimes reads one to his class. The children always want the one about the snail. And I started university in September, in a city where I did not know anybody. On my second morning, there was a letter in my box. It was one page long, and I knew the handwriting. It was my brother's.",
   "items": [
    {
     "q": "What surprised the family about the grandfather's plan?",
     "o": [
      "that he was able to write",
      "how often he wrote",
      "how long his letters were",
      "that he posted them himself"
     ]
    },
    {
     "q": "What did the grandfather mean by \"the whole trick\"?",
     "o": [
      "Letters should be funny.",
      "Nobody will read long letters.",
      "It is an art to write about small things.",
      "You should only write about important news."
     ]
    },
    {
     "q": "How did Tim feel about the letters at the beginning?",
     "o": [
      "angry",
      "proud",
      "uncomfortable",
      "grateful"
     ]
    },
    {
     "q": "What effect did the letter about the snail have on Tim?",
     "o": [
      "It made him want to go home.",
      "It made him laugh about his grandfather.",
      "It gave him the courage to do something about his problems.",
      "It taught him about animals."
     ]
    },
    {
     "q": "What would be the best title for the end of the story?",
     "o": [
      "How we lost the shoeboxes",
      "Why I never write letters",
      "My brother carries on a family habit",
      "My first day as a teacher"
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
   "text": "The boy who built a windmill\n\nWilliam Kamkwamba grew up in a village in Malawi. In 2001, when he was fourteen, there was no rain, and his family lost their harvest. They had only one meal a day. [1] But William did not want to stop learning.\n\nThere was a small library near his village. He went there every day, although his English was not very good. [2] In a book about energy, he saw a photo of a windmill. The text said that it could produce electricity and bring up water from the ground. William thought about the dry fields.\n\nHe began to collect things that other people had thrown away. He found an old bicycle, some pipes and a broken tractor fan. [3] Even his mother was worried and asked herself if he would ever find a wife.\n\nAfter three months, the tower was standing. It was five metres high. A crowd had come together to laugh at him. William climbed up and let the wind turn the wheel. [4] Nobody was laughing any more. People began to clap, and soon they were standing in a queue to charge their phones.\n\nA few years later, a journalist wrote about William. [5] He was invited to a conference, he was able to go back to school, and he later studied in the United States. He has built wells and more windmills in his village. Today, water flows there even when it does not rain.",
   "bank": [
    [
     "A",
     "Unfortunately the library was closed that day."
    ],
    [
     "B",
     "A small lamp in his hand began to shine."
    ],
    [
     "C",
     "So he looked at the pictures first."
    ],
    [
     "D",
     "That article changed his life."
    ],
    [
     "E",
     "That is why he sold the tractor."
    ],
    [
     "F",
     "There was no money for school, either."
    ],
    [
     "G",
     "It was the first car in the village."
    ],
    [
     "H",
     "His neighbours thought that he had gone mad."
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
   "text": "The first alarm clocks\n\nBefore there were alarm clocks, how did people manage to get to work [1] time? In many English towns, there was a \"knocker-up\". This was a person who walked through the streets early in the morning with a long stick and knocked on the bedroom windows. He did not [2] until he was sure that the customer was awake. A woman in London used a different [3]: she blew dried peas at the glass through a pipe. People paid a [4] pence a week for this service. The job disappeared slowly when cheap alarm clocks became [5], but in some towns there were still knocker-ups in the 1970s. Only one question [6]: who woke up the knocker-up?",
   "items": [
    {
     "q": "[1]",
     "o": [
      "on",
      "at",
      "in",
      "by"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "stay",
      "let",
      "allow",
      "leave"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "habit",
      "sense",
      "reason",
      "method"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "much",
      "little",
      "some",
      "few"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "available",
      "ready",
      "possible",
      "successful of"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "holds",
      "remains",
      "continues",
      "keeps"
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
   "text": "Hi Emma,\n\nThanks for your message! I'm sorry that I haven't written for [1] long. I've been very busy because we have moved to a new house. It's much bigger [2] our old one, and I don't have to share a room [3] my sister any more!\n\nThere's a park opposite the house [4] I go running every morning. Yesterday I met a girl there who goes to my new school. She told me all about the teachers. It seems that the maths teacher is very strict, but the others [5] nice.\n\nIf you [6] time in the holidays, come and visit us. We've even got a room for guests!\n\nLove,\nJess",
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
   "task": "You have got this e-mail from your English friend Max: \"Hi! I'm coming to your town with my parents for three days in May. (1: say how you feel about it) We'd like to do something special on Saturday. Shall we go on a boat trip or to a museum? (2: say which and why) My mum wants to buy a present for my grandma. Where can she find something nice? (3: tell him) What will the weather be like? What clothes shall I bring? (4: give advice)\" Write your answer to Max and use all four notes."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 23,
   "title": "Writing 2 – cikk vagy történet",
   "min": 90,
   "max": 115,
   "task": "Choose ONE of the tasks:\nA) ARTICLE. Your school magazine is looking for articles: \"A person who writes to me. Do you like getting letters, or do you prefer messages on your phone? What was the best message that you ever got?\" Write the article.\nB) STORY. Your teacher has asked you to write a story. It begins with this sentence: \"When I opened the letterbox, I could not believe my eyes.\""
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
     "One. What will the girl take to the party?"
    ],
    [
     "Woman",
     "Dad, I've promised to bring something to Zoe's party. Shall I make a salad?"
    ],
    [
     "Man",
     "Your mum's already bought crisps for you."
    ],
    [
     "Woman",
     "Everybody brings crisps, Dad. No, I'll bake a cake. I've got all afternoon."
    ],
    [
     "Narrator",
     "Two. When does the film start?"
    ],
    [
     "Man",
     "Hurry up, it's nearly seven! The film starts at quarter past."
    ],
    [
     "Woman",
     "Relax. There's half an hour of advertising first. The film itself doesn't begin until quarter to eight."
    ],
    [
     "Narrator",
     "Three. How did the man get to work today?"
    ],
    [
     "Man",
     "What a morning! My car wouldn't start, and I'd just missed the bus. I thought about walking, but then I saw my son's old bike in the garage. I haven't been on one for ten years, and now my legs hurt."
    ],
    [
     "Narrator",
     "Four. What has the woman lost?"
    ],
    [
     "Woman",
     "Hello, I was in your café an hour ago. I think that I left something under the table. It's a small brown bag. My phone's here, and I've got my keys, but there's a present for my niece in it."
    ],
    [
     "Narrator",
     "Five. What is the weather going to be like at the weekend?"
    ],
    [
     "Man",
     "After a stormy week, we can all look forward to the weekend. The wind will drop on Friday night, and although there'll be some clouds, it'll stay dry until Monday."
    ],
    [
     "Narrator",
     "Six. What does the boy want to be?"
    ],
    [
     "Woman",
     "You're so good with animals, Alex. Do you want to be a vet?"
    ],
    [
     "Man",
     "My parents would love that. But I can't look at blood. I'd rather train dogs, for the police, for example."
    ],
    [
     "Narrator",
     "Seven. Why is the girl angry with her brother?"
    ],
    [
     "Woman",
     "He borrowed my blue jumper without asking me. That's all right, he always does that. But he's washed it, and now it's the right size for a doll!"
    ]
   ],
   "items": [
    {
     "q": "1. What will the girl take to the party?",
     "o": [
      "crisps",
      "a cake",
      "a salad"
     ]
    },
    {
     "q": "2. When does the film start?",
     "o": [
      "at 7.45",
      "at 7.00",
      "at 7.15"
     ]
    },
    {
     "q": "3. How did the man get to work today?",
     "o": [
      "on foot",
      "by bus",
      "by bike"
     ]
    },
    {
     "q": "4. What has the woman lost?",
     "o": [
      "her keys",
      "her phone",
      "a bag with a present"
     ]
    },
    {
     "q": "5. What is the weather going to be like at the weekend?",
     "o": [
      "stormy",
      "cloudy but dry",
      "rainy"
     ]
    },
    {
     "q": "6. What does the boy want to be?",
     "o": [
      "a vet",
      "a doctor",
      "a dog trainer"
     ]
    },
    {
     "q": "7. Why is the girl angry with her brother?",
     "o": [
      "He has bought a doll.",
      "He has ruined her jumper.",
      "He never asks her."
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
     "One. You hear two friends talking about a new café."
    ],
    [
     "Woman",
     "Have you been to the new café yet?"
    ],
    [
     "Man",
     "Yesterday. The cakes are fantastic, and it isn't expensive. But the music's so loud that I couldn't hear my own sister."
    ],
    [
     "Narrator",
     "Two. You hear a girl telling a friend about her holiday."
    ],
    [
     "Man",
     "So how was Greece?"
    ],
    [
     "Woman",
     "Lovely, but my parents had planned every single minute. Ruins at nine, a museum at eleven. I'd have liked just one day on the beach with a book."
    ],
    [
     "Narrator",
     "Three. You hear two classmates talking about a project."
    ],
    [
     "Man",
     "Have we got enough for our project about rivers?"
    ],
    [
     "Woman",
     "More than enough. We've got twenty pages, and we're only allowed to speak for five minutes. We've got to throw most of it out."
    ],
    [
     "Narrator",
     "Four. You hear a man talking to his neighbour."
    ],
    [
     "Man",
     "Sorry, was my drum kit too loud last night?"
    ],
    [
     "Woman",
     "Not at all, I quite enjoyed it. I was going to ask you something else. My granddaughter's looking for a teacher. Would you have time?"
    ],
    [
     "Narrator",
     "Five. You hear two friends talking about running."
    ],
    [
     "Woman",
     "Are you still training for the race?"
    ],
    [
     "Man",
     "Yes, every morning. I don't care if I win. I used to be out of breath on the stairs, and now I run up them. That's enough for me."
    ],
    [
     "Narrator",
     "Six. You hear a boy talking about a book."
    ],
    [
     "Woman",
     "Did you like the book that I lent you?"
    ],
    [
     "Man",
     "The beginning was so slow that I nearly gave up. I'm glad that I didn't. From page fifty, I couldn't put it down."
    ]
   ],
   "items": [
    {
     "q": "1. What does the man say about the café?",
     "o": [
      "The cakes are not good.",
      "It is too noisy.",
      "It is too expensive."
     ]
    },
    {
     "q": "2. What did the girl miss on her holiday?",
     "o": [
      "her friends",
      "time to relax",
      "interesting sights"
     ]
    },
    {
     "q": "3. What is the problem with the project?",
     "o": [
      "They have too much material.",
      "They have no time left.",
      "They have not found enough."
     ]
    },
    {
     "q": "4. What does the woman want?",
     "o": [
      "drum lessons for a relative",
      "that the man should play more quietly",
      "to buy the drums"
     ]
    },
    {
     "q": "5. Why does the man run?",
     "o": [
      "He would like to win a race.",
      "His friend asked him to.",
      "He feels healthier."
     ]
    },
    {
     "q": "6. What does the boy think about the book?",
     "o": [
      "It was too long.",
      "It became exciting later.",
      "The beginning was the best part."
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
     "Hello, everybody. I'm Rachel Stone from the Young Reporters. We make a magazine for people of your age, and we're looking for new members, so I'd like to tell you a little about us."
    ],
    [
     "Speaker",
     "We started three years ago with four students and an old computer. Now there are twenty-five of us, and our magazine's read by about six thousand people. It comes out six times a year."
    ],
    [
     "Speaker",
     "We meet every Wednesday after school, at half past four, in the rooms above the bakery in King Street. It always smells wonderful there. You don't need any experience. Every new reporter gets a partner who's been with us for a while. For the first two months, you'll work together."
    ],
    [
     "Speaker",
     "What do we write about? Whatever interests us. In our last magazine there was an interview with a woman who builds bridges, and a test of all the pizzas in town. That was a very popular job, as you can imagine. For the next one, we need somebody who likes taking photographs."
    ],
    [
     "Speaker",
     "On the first weekend in March, there's a workshop with a real journalist from the radio. She'll show you how to ask good questions. It's free for members, but you have to bring your own lunch."
    ],
    [
     "Speaker",
     "If you'd like to join, send me a short text about your street. It shouldn't be longer than two hundred words. I don't want to know how many houses there are. Tell me what one can hear there at six in the morning. My e-mail address is on the poster."
    ]
   ],
   "items": [
    {
     "q": "The magazine comes out ___ times a year."
    },
    {
     "q": "The reporters meet in rooms above a ___."
    },
    {
     "q": "A new reporter works with a partner for the first two ___."
    },
    {
     "q": "In the last magazine, there was a test of ___."
    },
    {
     "q": "The workshop in March will be given by a ___ from the radio."
    },
    {
     "q": "New members should write a text about their ___."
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
     "Today I'm talking to seventeen-year-old Ollie Marsh, who's sailed around Britain alone. Ollie, how did you get the idea?"
    ],
    [
     "Ollie",
     "My uncle has a boat, and I've been sailing with him since I was six. When I was sixteen, he broke his arm and couldn't go on his summer trip. He said as a joke that I could go alone. I don't think that he expected me to say yes."
    ],
    [
     "Presenter",
     "What did your parents say?"
    ],
    [
     "Ollie",
     "My dad was all for it. My mum didn't say anything for two days. Then she came into my room with a list. I had to do a first-aid course, I had to learn how to repair the engine, and I had to ring her every evening. I was angry, but later I was glad about the engine."
    ],
    [
     "Presenter",
     "What was the hardest part?"
    ],
    [
     "Ollie",
     "Everybody thinks that it was the storms. There was one near Scotland, and I was sick, but I knew what I had to do. The worst was a week without any wind. I was sitting there, and nothing moved. I'd read all my books. I started talking to a bird."
    ],
    [
     "Presenter",
     "Did you meet any people?"
    ],
    [
     "Ollie",
     "In every harbour. Fishermen knocked on my boat and gave me something to eat. In Wales, an old man repaired my sail during the night. In the morning it was lying on the deck, with a note, \"Good luck, son.\" I never found out who he was."
    ],
    [
     "Presenter",
     "Did you learn anything about yourself?"
    ],
    [
     "Ollie",
     "That I can cook. No, seriously, I used to ask other people about everything. What should I do, what should I wear? Out there, nobody answers. By the end, I was quite good at deciding."
    ],
    [
     "Presenter",
     "And what are your plans now?"
    ],
    [
     "Ollie",
     "First, I've got to finish school. People have asked me if I want to sail around the world. Maybe one day. But this summer, I'm going to go with my uncle again. It's more fun if somebody laughs at your jokes."
    ]
   ],
   "items": [
    {
     "q": "Why did Ollie go on the trip alone?",
     "o": [
      "His parents had suggested it.",
      "He had always wanted to.",
      "His uncle was not able to go."
     ]
    },
    {
     "q": "How did his mother react?",
     "o": [
      "She said no at first.",
      "She gave him some conditions.",
      "She was enthusiastic."
     ]
    },
    {
     "q": "What was worst for him?",
     "o": [
      "being sick",
      "the storm",
      "having nothing to do"
     ]
    },
    {
     "q": "What did the old man in Wales do?",
     "o": [
      "He sold him a sail.",
      "He told him his name.",
      "He helped Ollie secretly."
     ]
    },
    {
     "q": "How has Ollie changed?",
     "o": [
      "He can make decisions better.",
      "He reads more books.",
      "He talks more."
     ]
    },
    {
     "q": "What does he want to do this summer?",
     "o": [
      "finish school early",
      "sail with his uncle",
      "sail around the world"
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
    "What's your name, and where do you come from? Do you work or study?",
    "What did you do last weekend?",
    "Picture: a boy is sitting alone on a sailing boat. Describe what you can see and what he might be feeling.",
    "A friend wants to do something new in the summer holidays. Talk about these ideas and decide which is best: a language course, a camp, a job, helping at an animal home.",
    "Do you prefer spending your holidays with your family or with friends? Why?",
    "Do you still write letters or cards by hand? Do you think that it is important?"
   ]
  }
 ]
};
