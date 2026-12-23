// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-b1-t4",
 "exam": "Cambridge",
 "level": "B1",
 "set": 4,
 "full": true,
 "minutes": 132,
 "title": "Cambridge B1 – 4. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1059 szó és 20 kérdés, a hallás 1119 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – öt rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. RESTAURANT\nTables that have been booked are kept for fifteen minutes. After that, we will give them to other guests.\n\n2. TEXT MESSAGE\nHi Dad, the train is standing in a field. They say it'll be at least forty minutes. Don't leave home yet, I'll ring you when we're moving again. Kate\n\n3. NOTICE AT A SCHOOL\nFound: one trumpet, in the bus from the class trip. The owner can collect it from the secretary, but has to play something first!\n\n4. IN A TRAIN\nQuiet carriage. Please use the space between the carriages if you need to make a call.\n\n5. E-MAIL\nHi Zara, thanks for the invitation. I can come to the lunch on Sunday, but not to the walk before. My ankle still hurts. Is that OK? Omar",
   "items": [
    {
     "q": "1. What happens if you come twenty minutes late?",
     "o": [
      "You must pay more.",
      "You have to wait for fifteen minutes.",
      "You may lose your table."
     ]
    },
    {
     "q": "2. What does Kate ask her father to do?",
     "o": [
      "come to the field by car",
      "ring the station",
      "wait at home for a call"
     ]
    },
    {
     "q": "3. What must the owner of the trumpet do?",
     "o": [
      "prove that it belongs to him or her",
      "give a concert for the class",
      "pay the bus driver"
     ]
    },
    {
     "q": "4. What does this sign say?",
     "o": [
      "You must not telephone here.",
      "You must leave your phone at home.",
      "You can only talk quietly on the phone here."
     ]
    },
    {
     "q": "5. What does Omar say?",
     "o": [
      "He will only take part in the second part of the day.",
      "He would rather go for a walk.",
      "He cannot come on Sunday."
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
   "instructions": "Öt ember túrát keres a városban. Melyik illik hozzájuk a legjobban (A–H)? Három felesleges.",
   "text": "A. Ghost Walk. When it gets dark, a man with a lamp takes you to the places where terrible things happened. Not for people with weak nerves! Children under twelve cannot take part. Every evening at nine.\n\nB. Under the City. Did you know that there is a river under the streets? Put on a helmet and rubber boots, and see the tunnels from 1870. The tour is short, but it is dirty and there are a lot of ladders.\n\nC. Film City. See the bridges, cafés and houses that you know from famous films, from the comfort of a small bus. The guide shows you scenes on a screen. The whole tour is without steps. Daily at eleven.\n\nD. Hungry Feet. Eat your way through the city! We stop at six small places, from Syria to Brazil. You will be full at the end. Please tell us before if there is something that you cannot eat.\n\nE. Early Birds. The city belongs to us alone at five in the morning. We watch the sun rise from the hill and have breakfast with the bakers. Bring a good camera, because the light is wonderful.\n\nF. The Clever Fox. Families solve a mystery with a map and a bag of tools. It takes about two hours, and there is a surprise for the children at the end. You start whenever you like, without a guide.\n\nG. Art on Walls. A street artist shows you the best pictures in the east of the city and explains how they are made. At the end, everybody can spray something on a wall. It is legal there!\n\nH. Bike by Night. Forty kilometres on quiet roads around the city, with a stop at a lake. You need a good light, and you should be fit. In summer only.",
   "bank": [
    [
     "A",
     "Ghost Walk"
    ],
    [
     "B",
     "Under the City"
    ],
    [
     "C",
     "Film City"
    ],
    [
     "D",
     "Hungry Feet"
    ],
    [
     "E",
     "Early Birds"
    ],
    [
     "F",
     "The Clever Fox"
    ],
    [
     "G",
     "Art on Walls"
    ],
    [
     "H",
     "Bike by Night"
    ]
   ],
   "items": [
    {
     "q": "Marta takes photographs in her free time. She would like to have the streets without any people in them."
    },
    {
     "q": "Mr Yilmaz loves the cinema. He walks with a stick and gets tired quickly."
    },
    {
     "q": "The Berg family has two children of seven and nine who find normal tours boring. They want to decide themselves when they begin."
    },
    {
     "q": "Ravi is a creative person and does not want to just look and listen. He would like to try something out himself."
    },
    {
     "q": "Sofia is interested in how a city works and in old technology. She does not mind if her clothes get dirty."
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
   "text": "The piano on platform 3\n\nFive years ago, somebody left a piano on platform 3 of our station. Nobody knew who it was. One morning it was simply standing there, between the ticket machine and the bin, with a sheet of paper on it: \"Play me!\" I work in the small kiosk opposite, and I sell coffee, newspapers and umbrellas. I saw the whole thing from the beginning.\n\nFor the first two days, people walked around it, as if it were a dangerous animal. On the third day, a boy with a school bag sat down and played with one finger. He was not good. But a woman who always runs to her train, always, stopped and listened, and missed it. She bought a coffee from me and said, \"I don't think that I've ever stood still here before.\"\n\nAfter that, it never stopped. I have heard students, tourists and a policeman who only knew one song. There was a man who slept in the station at night. His hands were dirty, and people moved away from him. He sat down and played something by Chopin, for eleven minutes, by heart. When he had finished, the whole platform was silent, and even the loudspeaker seemed to be waiting. I found out later that he had been a music teacher.\n\nThe station manager was not happy. A piano was not allowed there, he said, and it had to go. Then a strange thing happened. People began to write letters. The train drivers wrote, too, because they had noticed that the passengers no longer shouted at them when a train was late. After three weeks, the manager came down himself, stood next to the bin and listened. The next day, a man came to tune the piano.\n\nI have often wondered who left it there. Last winter, an old lady bought an umbrella from me. She looked across at the platform, where two girls were playing together and laughing. \"My husband never let anybody touch it,\" she said. \"It stood in our living room for forty years, and it was always closed.\" I gave her the umbrella for free. She did not want to play. She just stayed there until it got dark.",
   "items": [
    {
     "q": "What does the writer say about the first days?",
     "o": [
      "People stole the sheet of paper.",
      "People were not sure what to do with the piano.",
      "The piano was damaged.",
      "Everybody wanted to play."
     ]
    },
    {
     "q": "What was unusual about the woman on the third day?",
     "o": [
      "She played with one finger.",
      "She was late.",
      "She took the time to listen.",
      "She bought a coffee."
     ]
    },
    {
     "q": "What does the story of the man who slept in the station show?",
     "o": [
      "The station is dangerous at night.",
      "Nobody likes Chopin.",
      "Music teachers earn too little.",
      "You should not judge people by their appearance."
     ]
    },
    {
     "q": "Why did the train drivers write to the manager?",
     "o": [
      "The trains were always late.",
      "The music was too loud.",
      "They wanted to play themselves.",
      "The passengers had become friendlier."
     ]
    },
    {
     "q": "What do we learn from the old lady?",
     "o": [
      "why she gave the piano away",
      "where her husband is now",
      "that she would like to have it back",
      "how much the piano cost"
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
   "text": "Running with a stranger\n\nHarry Dunn has been blind since he was twenty. Before that, he used to run every day. After he had lost his sight, he tried it on a machine at the gym. [1] There was no wind, there were no smells, and he was not getting anywhere.\n\nThen a friend told him about an app. It brings together blind runners and people who can see. The two runners hold the ends of a short rope. [2] Harry signed up, although he was nervous, and on a cold Sunday morning he met Joanna.\n\nJoanna, a young lawyer, was even more nervous than Harry. [3] \"Left! No, right! Tree!\" she shouted in the first few minutes. Harry stopped and laughed. He told her that she should simply describe what she saw, as if they were on the phone.\n\nSo she began to talk. She told him about the red leaves on the ground and about a dog with a ridiculous coat. [4] After five kilometres, they had both forgotten that they had only just met.\n\nThey have now been running together for four years. In spring they finished their first marathon. [5] Joanna had stopped three times because the view over the river was so beautiful, and because Harry wanted to know exactly why.",
   "bank": [
    [
     "A",
     "He has never worn any shoes since then."
    ],
    [
     "B",
     "She was afraid of making a mistake."
    ],
    [
     "C",
     "The app was much too expensive for him."
    ],
    [
     "D",
     "He hated it from the first minute."
    ],
    [
     "E",
     "In this way, one can feel what the other is doing."
    ],
    [
     "F",
     "She had run there for years and never noticed all this."
    ],
    [
     "G",
     "Their time was not very good."
    ],
    [
     "H",
     "That is why she had to sell the dog."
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
   "text": "Why are flamingos pink?\n\nFlamingos are not born with their famous colour. When a young flamingo [1] out of the egg, it is grey. The pink colour comes [2] its food. Flamingos eat very small plants and animals that [3] a red substance, the same one that makes carrots orange. It takes two to three years [4] the feathers are really pink. In the past, many flamingos in zoos [5] their colour and became white, because nobody knew what they needed. Today the keepers add something to their food. The colour is important, as it shows other birds [6] healthy a flamingo is. The pinker the feathers, the easier it is to find a partner.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "arrives",
      "brings",
      "gets up",
      "comes"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "by",
      "of",
      "with",
      "from"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "consist",
      "hold on",
      "contain",
      "include of"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "while",
      "before",
      "then",
      "during"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "lost",
      "missed",
      "forgot",
      "failed"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "as",
      "what",
      "how",
      "which"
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
   "text": "Dear Tom,\n\nHow are you? I hope your leg is better now. I've got some good news: I've found [1] job! I'm working in a bookshop three afternoons a week. The people there are lovely, and I can read during my break [2] there aren't [3] customers.\n\nYesterday a man wanted to buy a book, but he couldn't remember [4] name. He only knew that the cover was green! It [5] us half an hour to find it.\n\nWould you like to meet [6] Saturday? I don't have to work then.\n\nBest wishes,\nFreya",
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
   "task": "You have got this e-mail from your English friend Freya: \"Hi! I've started a job in a bookshop, and I love it! (1: react) Do you have a job, or would you like to have one? (2: tell her) My boss is looking for a good book from your country. Can you recommend one? (3: say which and why) Shall we have a video call this week? When are you free? (4: suggest a time)\" Write your answer to Freya and use all four notes."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 23,
   "title": "Writing 2 – cikk vagy történet",
   "min": 90,
   "max": 115,
   "task": "Choose ONE of the tasks:\nA) ARTICLE. An English website is looking for articles: \"Music in my life. When and where do you listen to music? Do you play an instrument? Can music change how you feel?\" Write the article.\nB) STORY. Your teacher has asked you to write a story. It begins with this sentence: \"I was waiting for the train when I heard the music.\""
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
     "One. What will the family do on Saturday?"
    ],
    [
     "Woman",
     "Are we still going to the zoo on Saturday?"
    ],
    [
     "Man",
     "They say it's going to rain all day. We could go to the aquarium instead, or stay at home and bake something."
    ],
    [
     "Woman",
     "We stayed at home last week. Let's go and look at the sharks!"
    ],
    [
     "Narrator",
     "Two. What did the man forget to buy?"
    ],
    [
     "Man",
     "I'm back. I've got the bread, the cheese and your magazine."
    ],
    [
     "Woman",
     "And the light bulbs? We're sitting in the dark here!"
    ],
    [
     "Man",
     "Oh, no. I knew that there was something else."
    ],
    [
     "Narrator",
     "Three. How does the girl feel?"
    ],
    [
     "Woman",
     "I should be happy, I suppose. I've got the main part in the play. But when I think of all those people who'll be looking at me, I can't sleep."
    ],
    [
     "Narrator",
     "Four. Which floor is the woman's office on?"
    ],
    [
     "Man",
     "Excuse me, I'm looking for Ms Carter's office."
    ],
    [
     "Woman",
     "That's me! I used to be on the second floor, but we've just moved up one. Come with me, I'm on my way there."
    ],
    [
     "Narrator",
     "Five. What is the weather like now?"
    ],
    [
     "Man",
     "Ring me when you land. It was snowing this morning, and I thought that your plane wouldn't be able to come. But the sky's completely blue now. It's just terribly cold."
    ],
    [
     "Narrator",
     "Six. What did the boy get from his parents?"
    ],
    [
     "Woman",
     "Did you get the bicycle that you wanted?"
    ],
    [
     "Man",
     "No, my parents said that my old one was good enough. They gave me a watch. But my aunt's paying for my guitar lessons, and that's even better."
    ],
    [
     "Woman",
     "And I thought that you'd got a new guitar!"
    ],
    [
     "Narrator",
     "Seven. Why is the woman ringing?"
    ],
    [
     "Woman",
     "Hello, it's Anna Fox. My daughter's in your class. She isn't ill, don't worry. She's just told me that she has to bring a costume tomorrow. Could you tell me what kind?"
    ]
   ],
   "items": [
    {
     "q": "1. What will the family do on Saturday?",
     "o": [
      "go to the aquarium",
      "stay at home",
      "go to the zoo"
     ]
    },
    {
     "q": "2. What did the man forget to buy?",
     "o": [
      "a magazine",
      "cheese",
      "light bulbs"
     ]
    },
    {
     "q": "3. How does the girl feel?",
     "o": [
      "nervous",
      "bored",
      "proud"
     ]
    },
    {
     "q": "4. Which floor is the woman's office on?",
     "o": [
      "the first",
      "the third",
      "the second"
     ]
    },
    {
     "q": "5. What is the weather like now?",
     "o": [
      "cloudy and warm",
      "snowy",
      "cold and sunny"
     ]
    },
    {
     "q": "6. What did the boy get from his parents?",
     "o": [
      "a bicycle",
      "a guitar",
      "a watch"
     ]
    },
    {
     "q": "7. Why is the woman ringing?",
     "o": [
      "She wants to complain.",
      "Her daughter is ill.",
      "She needs some information."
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
     "One. You hear two friends talking about a restaurant."
    ],
    [
     "Man",
     "Shall we go to the new Italian restaurant?"
    ],
    [
     "Woman",
     "I was there on Friday. The food was good, but we waited for over an hour. I don't want to do that again."
    ],
    [
     "Narrator",
     "Two. You hear a girl talking about her cousin."
    ],
    [
     "Man",
     "Your cousin's staying with you, isn't he?"
    ],
    [
     "Woman",
     "Yes, for two weeks. He's very nice, but he knows everything better. Whatever I say, he looks it up on his phone."
    ],
    [
     "Narrator",
     "Three. You hear two neighbours talking."
    ],
    [
     "Woman",
     "Have you heard? They're going to build a car park behind our house."
    ],
    [
     "Man",
     "Really? There's a meadow there now. Where will the children play?"
    ],
    [
     "Woman",
     "That's exactly what I'm going to ask at the meeting tonight. Will you come with me?"
    ],
    [
     "Narrator",
     "Four. You hear a man talking to a colleague."
    ],
    [
     "Woman",
     "You've been here since seven! Why don't you go home?"
    ],
    [
     "Man",
     "I will, as soon as this is finished. If I do it now, I can take tomorrow off and go fishing."
    ],
    [
     "Narrator",
     "Five. You hear two students talking about an exam."
    ],
    [
     "Man",
     "How was the listening test?"
    ],
    [
     "Woman",
     "Easier than I'd expected. It was the writing that worried me. I had so many ideas that I didn't finish."
    ],
    [
     "Narrator",
     "Six. You hear a woman talking about her phone."
    ],
    [
     "Man",
     "Is that a new phone?"
    ],
    [
     "Woman",
     "No, it's my mother's old one. Mine fell into the river last week. I'm going to keep this one. It only makes calls, and I've slept so well since then."
    ]
   ],
   "items": [
    {
     "q": "1. What did the woman not like about the restaurant?",
     "o": [
      "the price",
      "the long wait",
      "the food"
     ]
    },
    {
     "q": "2. What does the girl find annoying about her cousin?",
     "o": [
      "He uses her phone.",
      "He always wants to be right.",
      "He is staying too long."
     ]
    },
    {
     "q": "3. What does the woman want the man to do?",
     "o": [
      "park somewhere else",
      "go to a meeting",
      "play with the children"
     ]
    },
    {
     "q": "4. Why is the man working so late?",
     "o": [
      "He wants to have a free day.",
      "He started late.",
      "His boss has told him to."
     ]
    },
    {
     "q": "5. What was the woman's problem in the test?",
     "o": [
      "She could not hear well.",
      "She ran out of time.",
      "She had no ideas."
     ]
    },
    {
     "q": "6. What does the woman say about the old phone?",
     "o": [
      "It fell into the water.",
      "She is happy with it.",
      "She will give it back soon."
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
     "Good evening, everybody. I'm Christopher Lane, and I'd like to tell you about our long walk for charity this summer. It's the fifth time that we've done it, and it gets a little bigger every year."
    ],
    [
     "Speaker",
     "We'll be walking along the coast from Whitby to Scarborough. That's thirty-four kilometres, and we'll do it in one day. It takes place on the twentieth of June, because that's when the days are longest. We'll start at sunrise, so please be at the harbour at half past four. Yes, in the morning!"
    ],
    [
     "Speaker",
     "The money will go to the children's hospital this year. They'd like to have a new garden. Last year we collected nine thousand pounds. Each of you should find at least ten people who'll give you something for every kilometre. My aunt promised me five pounds for each one last year, because she thought that I'd stop after three. She's more careful now."
    ],
    [
     "Speaker",
     "You don't have to be an athlete, but you should train a little. Begin with ten kilometres in April. And please don't buy new boots in June! In my first year, I walked the last part in my socks."
    ],
    [
     "Speaker",
     "There'll be four stops with water, fruit and somebody who can look after your feet. At noon, there's lunch in a church. The ladies there make an excellent vegetable curry. You only have to carry a small bag. Your other things will go by van."
    ],
    [
     "Speaker",
     "At the finish there's music, and everyone will get a medal. It's made of wood, by a school class. If you'd like to join us, write to me before the end of March. It costs fifteen pounds, and that includes the T-shirt. Any questions? No, dogs don't have to pay."
    ]
   ],
   "items": [
    {
     "q": "The walk is ___ kilometres long."
    },
    {
     "q": "The walk starts at the ___."
    },
    {
     "q": "The money will be used for a new ___ at the hospital."
    },
    {
     "q": "Christopher tells people not to buy new ___ in June."
    },
    {
     "q": "The walkers will have their lunch in a ___."
    },
    {
     "q": "The medals are made of ___."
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
     "Today I'm speaking to Isabel Cruz. She's nineteen, and she writes stories that nobody can read alone. Isabel, please explain!"
    ],
    [
     "Isabel",
     "They're books for two. On the left side, there's a text in normal letters, and on the right, the same story continues in Braille, for people who read with their fingers. If you only read your own half, you don't understand anything."
    ],
    [
     "Presenter",
     "Where did you get the idea?"
    ],
    [
     "Isabel",
     "From my little brother, Leo. He's blind. When we were small, I always read to him, and one day he said that he was fed up with listening. He wanted to read something to me for once. So I wrote a story in which he had all the exciting parts."
    ],
    [
     "Presenter",
     "How old were you?"
    ],
    [
     "Isabel",
     "Fifteen. I made the first one with a needle and thick paper, and it took me the whole summer. My fingers hurt terribly."
    ],
    [
     "Presenter",
     "And now you have a publisher."
    ],
    [
     "Isabel",
     "Yes, but it wasn't easy. Eleven of them said no. They wrote that it was a lovely idea, but too expensive. The twelfth was a small company, and the boss had read it with her daughter in one evening. She rang me at ten at night."
    ],
    [
     "Presenter",
     "Who buys your books?"
    ],
    [
     "Isabel",
     "Families, schools, libraries. But there's also a couple who write to me regularly. She's blind, and he isn't. They'd been married for forty years, and they said that they'd never read a book together before."
    ],
    [
     "Presenter",
     "What do you do when you're not writing?"
    ],
    [
     "Isabel",
     "I'm studying maths. People are surprised about that. But a story like that is a puzzle, really. Each half has to be boring without the other one."
    ],
    [
     "Presenter",
     "And does your brother like your new book?"
    ],
    [
     "Isabel",
     "He's my hardest critic. He says that his part's too short. He says that every time."
    ]
   ],
   "items": [
    {
     "q": "What is special about Isabel's books?",
     "o": [
      "They have no end.",
      "You can only listen to them.",
      "You need another person to understand them."
     ]
    },
    {
     "q": "What did her brother want?",
     "o": [
      "to hear more stories",
      "to be the one who reads",
      "to learn to write"
     ]
    },
    {
     "q": "What does she say about her first book?",
     "o": [
      "It was very expensive.",
      "It was a lot of work.",
      "It was printed quickly."
     ]
    },
    {
     "q": "Why did most publishers refuse her book?",
     "o": [
      "because she was too young",
      "because of the costs",
      "because of the story"
     ]
    },
    {
     "q": "What do we learn about the couple?",
     "o": [
      "They have known Isabel for forty years.",
      "They are both blind.",
      "They discovered something new together."
     ]
    },
    {
     "q": "Why does she compare her stories to a puzzle?",
     "o": [
      "The two parts have to fit together.",
      "They are difficult to sell.",
      "They are written for students of maths."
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
    "What do you like about the place where you live?",
    "Do you play an instrument, or would you like to learn one?",
    "Picture: a young man is playing the piano in a railway station, and some people are listening. Describe the scene.",
    "Your class wants to collect money for a hospital. Talk about these ideas and choose one: a concert, selling cakes, a long walk, washing cars, selling old books.",
    "Do you like walking? When and where do you walk?",
    "Have you ever helped somebody whom you did not know? What happened?"
   ]
  }
 ]
};
