// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cam-b1-t2",
 "exam": "Cambridge",
 "level": "B1",
 "set": 2,
 "full": true,
 "minutes": 132,
 "title": "Cambridge B1 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1058 szó és 20 kérdés, a hallás 1107 szó és 25 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 7,
   "title": "Reading 1 – öt rövid szöveg",
   "instructions": "Olvasd el a feliratokat és üzeneteket. Mit jelentenek? Válaszd ki a helyes választ.",
   "text": "1. IN A BUS\nPlease have your ticket money ready when you get on. The driver cannot give change for notes over ten pounds.\n\n2. NOTE ON A FRIDGE\nSam, the pizza is for tonight, when Grandma is here. If you're hungry before that, make yourself a sandwich. Mum\n\n3. MUSEUM\nStudents pay half price on weekdays. Please show your card at the ticket desk before you pay.\n\n4. TEXT MESSAGE\nHi Mia! I'm at the shop. They only have the black boots in your size, not the brown ones. Shall I buy them or not? Tell me quickly, they close in ten minutes! Ella\n\n5. LIBRARY\nThis computer is only for looking for books. If you want to use the internet, ask for a password at the desk.",
   "items": [
    {
     "q": "1. What does the notice in the bus say?",
     "o": [
      "The driver does not sell any tickets.",
      "You must buy your ticket before you get on.",
      "You may have a problem if you want to pay with a twenty-pound note."
     ]
    },
    {
     "q": "2. What does Sam's mother want him to do?",
     "o": [
      "wait before he eats the pizza",
      "cook dinner for his grandmother",
      "make sandwiches for everyone"
     ]
    },
    {
     "q": "3. When is it cheaper for students?",
     "o": [
      "at the weekend",
      "every day",
      "from Monday to Friday"
     ]
    },
    {
     "q": "4. What does Ella want to know?",
     "o": [
      "what size Mia needs",
      "when the shop closes",
      "if Mia would like a different colour"
     ]
    },
    {
     "q": "5. What can you do at this computer?",
     "o": [
      "get a password",
      "read your e-mails",
      "find out if a book is there"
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
   "instructions": "Öt ember könyvet keres. Melyik illik hozzájuk a legjobban (A–H)? Három felesleges.",
   "text": "A. The Last Bus Home. Twelve strangers are stuck in the snow in a bus. By morning, one of them has disappeared. You will not guess the end! It is exciting from the first page, and short enough to finish in one evening.\n\nB. My Life with Penguins. A scientist describes the year that she spent in Antarctica. There are over a hundred of her own photographs, and some of the scenes are very funny. Everything in it really happened.\n\nC. Eat Like a Champion. Which food makes you faster? A trainer who has worked with Olympic runners explains it simply. Includes sixty recipes and a plan for ten weeks.\n\nD. The Girl from Yesterday. Lena wakes up in the year 1910, in her great-grandmother's body. How will she get home, and does she want to? A love story with a lot of information about how people lived at that time.\n\nE. One Pan, One Hour. Easy recipes for people who have just moved into their first flat. The author explains even how to boil an egg. All dishes cost less than three pounds.\n\nF. Dragon School 5. Tom and his dragon are back! The fifth part of the famous series is even longer than the last one, with 700 pages. If you have not read the first four, start with those.\n\nG. How to Fix Almost Everything. From a dripping tap to a flat tyre: clear pictures show you what to do, step by step. You will never need to call a plumber again.\n\nH. Small Steps. Thirty poems about growing up, parents and first love, by a nineteen-year-old author. You can listen to all of them on the internet, read by herself.",
   "bank": [
    [
     "A",
     "The Last Bus Home"
    ],
    [
     "B",
     "My Life with Penguins"
    ],
    [
     "C",
     "Eat Like a Champion"
    ],
    [
     "D",
     "The Girl from Yesterday"
    ],
    [
     "E",
     "One Pan, One Hour"
    ],
    [
     "F",
     "Dragon School 5"
    ],
    [
     "G",
     "How to Fix Almost Everything"
    ],
    [
     "H",
     "Small Steps"
    ]
   ],
   "items": [
    {
     "q": "Paul has just left his parents' home and lives in his own flat now. He has never cooked before, and he does not have much money."
    },
    {
     "q": "Sara likes true stories and is interested in animals. She loves looking at good pictures."
    },
    {
     "q": "Ken has a long train journey tomorrow. He wants a thrilling story that he can finish on the way."
    },
    {
     "q": "Lucy is interested in history, but she finds normal history books boring. She prefers novels, and she likes it when people fall in love."
    },
    {
     "q": "Adam has started training for his first marathon and would like to know what he should eat."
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
   "text": "The worst football team in the world\n\nI play for a football team that has never won. I do not mean \"this season\". I mean never. We have played 118 matches in six years, and we have lost 111 of them. The other seven were draws, and we celebrated them like world championships.\n\nOur team is called FC Thursday, because that is when we train. The youngest player is nineteen, and our goalkeeper, Bert, is sixty-three. He wears glasses. When it rains, he cannot see the ball, and when it does not rain, he usually cannot reach it. Our captain is Lola, a doctor, which is quite practical. We were founded by people whom no other team wanted.\n\nI came to FC Thursday by accident. I used to play in a real club, and I was not bad. But I was always afraid. I was afraid of making a mistake, of the trainer's shouting, and of my father's face in the car on the way home. At eighteen, I stopped, and I did not touch a ball for three years. Then I was sitting in the park one evening, and a ball rolled in front of my feet. \"Are you any good?\" shouted a man with glasses. \"Yes,\" I said. \"That's a pity,\" he shouted back, \"but come anyway!\"\n\nI scored in my first match. Everybody hugged me, although it was one to nine. The next time, I missed a penalty, and they hugged me again. I did not know what to say. After training we always go to the same restaurant and discuss our mistakes, but in a different way from my old club. There is a prize for the funniest one, a golden potato. I have won it four times.\n\nLast month, a television team made a report about us. The reporter asked Lola when we were going to win at last. She thought about it. \"We're not against it,\" she said. \"But what would we talk about on Thursdays?\" My father saw it on TV. He rang me and asked if we needed somebody who could wash the shirts. He has been coming to every match since then. He still makes a face. But now he is laughing.",
   "items": [
    {
     "q": "What do we learn about FC Thursday in the first paragraph?",
     "o": [
      "They have only played for one season.",
      "They have lost every match.",
      "They have never beaten another team.",
      "They once won a championship."
     ]
    },
    {
     "q": "What does the writer say about Bert?",
     "o": [
      "He is the captain.",
      "He is a doctor.",
      "He is not a very good goalkeeper.",
      "He only plays when it is dry."
     ]
    },
    {
     "q": "Why did the writer stop playing in the old club?",
     "o": [
      "because the matches were too far away",
      "because of an accident",
      "because of the pressure",
      "because the team was too bad"
     ]
    },
    {
     "q": "What is the golden potato?",
     "o": [
      "a prize for something that went wrong",
      "the name of the restaurant",
      "a prize for the best goal",
      "a meal in the restaurant"
     ]
    },
    {
     "q": "What has changed between the writer and the father?",
     "o": [
      "They can enjoy football together now.",
      "The father plays in the team now.",
      "The father wants to become the trainer.",
      "They no longer talk to each other."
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
   "text": "A town without waste\n\nKamikatsu is a small town in the mountains of Japan. In the past, people there simply burned their rubbish. Then the town had to close its two ovens because the smoke was dangerous. [1] So the 1,500 inhabitants decided to stop producing rubbish.\n\nToday, everybody in Kamikatsu separates their waste into about forty-five different groups. Paper alone has nine. [2] There are no lorries that pick everything up. People bring it to a centre themselves, and those who are too old for that are helped by their neighbours.\n\nAt first, many of them were against it. It took a lot of time, and they thought that it was ridiculous. [3] When you have to wash a plastic box, take it apart and carry it somewhere, you think twice before you buy the next one. The mountain of rubbish got smaller and smaller.\n\nNext to the centre there is a shop where nothing costs anything. [4] Somebody else will be happy to take it home. Every month, hundreds of kilos of clothes, plates and toys find a new home in this way.\n\nThe town now recycles about eighty per cent of its waste, while the rest of the country manages only about twenty. [5] They can stay in a hotel that is made of old windows. When they check in, they are given small baskets for their rubbish.",
   "bank": [
    [
     "A",
     "There was no money for a new one."
    ],
    [
     "B",
     "He had never seen snow before."
    ],
    [
     "C",
     "The next day it was sold for a lot of money."
    ],
    [
     "D",
     "Whoever does not need a thing any more leaves it there."
    ],
    [
     "E",
     "But after a year, they noticed something."
    ],
    [
     "F",
     "Visitors from all over the world come to learn from it."
    ],
    [
     "G",
     "That is why the shop is closed on Mondays."
    ],
    [
     "H",
     "You have to wash bottles and take off the lids."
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
   "text": "Why do we yawn?\n\nAlmost all animals do it, and it is hard to [1] when we see somebody else yawning. You may even be doing it [2] you are reading this text. For a long time, people believed that we yawn because our body needs more air. Scientists have tested this idea, and it seems to be [3]. One theory is that yawning cools down the brain, a little like a fan in a computer. Another one says that it helps a group to stay awake [4]. What we do know is that we catch it more easily from friends than from [5]. Even dogs yawn when their owners do. So if somebody yawns during your presentation, do not be [6]. Perhaps they simply like you.",
   "items": [
    {
     "q": "[1]",
     "o": [
      "refuse",
      "deny",
      "reject",
      "resist"
     ]
    },
    {
     "q": "[2]",
     "o": [
      "until",
      "during",
      "for",
      "while"
     ]
    },
    {
     "q": "[3]",
     "o": [
      "wrong",
      "guilty",
      "poor",
      "sorry"
     ]
    },
    {
     "q": "[4]",
     "o": [
      "each other",
      "another",
      "together",
      "both"
     ]
    },
    {
     "q": "[5]",
     "o": [
      "relatives",
      "strangers",
      "mates",
      "partners"
     ]
    },
    {
     "q": "[6]",
     "o": [
      "careful",
      "upset",
      "exact",
      "ashamed of"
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
   "text": "Dear Mr Collins,\n\nI am writing to thank you [1] the wonderful week at your summer school. I learned a lot, and I made some new friends as [2]. I would especially like to thank Ms Reid, [3] was very patient with me when I did not understand something.\n\nThere is one problem, however. I have left my dictionary in the classroom. I think it is [4] the shelf next to the door. It is blue, and my name is written on the first page. If you find it, could you please send it [5] me? Of course I [6] pay for the postage.\n\nYours sincerely,\nMarek Nowak",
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
   "task": "You have got this e-mail from your English friend Lola: \"Hi! Our football team would like to play a match in your country in June! (1: react to the idea) We need a place to stay for fifteen people. Can you recommend something cheap? (2: suggest something) What could we do on the day after the match? (3: make a suggestion) Would you like to play with us? We don't care if you're good! (4: answer and explain)\" Write your answer to Lola and use all four notes."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 23,
   "title": "Writing 2 – cikk vagy történet",
   "min": 90,
   "max": 115,
   "task": "Choose ONE of the tasks:\nA) ARTICLE. An English website is looking for articles: \"My favourite book or film. What is it about? Why do you like it so much? Who would you recommend it to?\" Write the article.\nB) STORY. Your teacher has asked you to write a story. It begins with this sentence: \"The ball flew through the open window of the old house.\""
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
     "One. What is the man going to buy?"
    ],
    [
     "Man",
     "Excuse me, I'm looking for something for the garden. I thought about a chair, but I haven't got much space. Those lamps look nice, but we've got no electricity outside. I think I'll take one of these small trees."
    ],
    [
     "Narrator",
     "Two. Where are the two people going to meet?"
    ],
    [
     "Woman",
     "Shall we meet at the station?"
    ],
    [
     "Man",
     "It's always so crowded there. What about in front of the cinema?"
    ],
    [
     "Woman",
     "It's going to rain. I'll be in the café next door, then."
    ],
    [
     "Man",
     "All right, see you there."
    ],
    [
     "Narrator",
     "Three. How much does the girl pay?"
    ],
    [
     "Woman",
     "I'd like two of these notebooks, please."
    ],
    [
     "Man",
     "They're three pounds each. But if you take three, you only pay eight."
    ],
    [
     "Woman",
     "No, two are enough, thanks."
    ],
    [
     "Narrator",
     "Four. What did the boy do yesterday evening?"
    ],
    [
     "Woman",
     "Did you watch the match last night?"
    ],
    [
     "Man",
     "I wanted to, but my cousin rang up. We talked for two hours. I didn't even get my homework done."
    ],
    [
     "Narrator",
     "Five. What is wrong with the hotel room?"
    ],
    [
     "Woman",
     "Reception? It's about room twelve. The view's lovely, and the bed's fine. But I can't have a shower. There isn't any hot water."
    ],
    [
     "Narrator",
     "Six. Which job does the woman have now?"
    ],
    [
     "Woman",
     "After school I worked in a shoe shop, and later I was a waitress for a while. When I had my children, I started baking cakes for their friends. Well, now I bake for the whole town, and I've got two assistants."
    ],
    [
     "Narrator",
     "Seven. When will the dentist see the patient?"
    ],
    [
     "Man",
     "Hello, this is Doctor Webb's surgery. I'm afraid we have to change your appointment on Monday. The doctor's ill. Could you come on Thursday instead, at the same time? If not, please ring us by Wednesday."
    ]
   ],
   "items": [
    {
     "q": "1. What is the man going to buy?",
     "o": [
      "a chair",
      "a tree",
      "a lamp"
     ]
    },
    {
     "q": "2. Where are the two people going to meet?",
     "o": [
      "at the station",
      "in front of the cinema",
      "in a café"
     ]
    },
    {
     "q": "3. How much does the girl pay?",
     "o": [
      "eight pounds",
      "three pounds",
      "six pounds"
     ]
    },
    {
     "q": "4. What did the boy do yesterday evening?",
     "o": [
      "He talked on the phone.",
      "He watched a match.",
      "He did his homework."
     ]
    },
    {
     "q": "5. What is wrong with the hotel room?",
     "o": [
      "the bed",
      "the shower",
      "the view"
     ]
    },
    {
     "q": "6. Which job does the woman have now?",
     "o": [
      "waitress",
      "shop assistant",
      "baker"
     ]
    },
    {
     "q": "7. When will the dentist see the patient?",
     "o": [
      "on Wednesday",
      "on Monday",
      "on Thursday"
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
     "One. You hear two friends talking about a concert."
    ],
    [
     "Man",
     "Did you enjoy the concert last night?"
    ],
    [
     "Woman",
     "The band was brilliant. But there was a very tall man in front of me, and all that I saw was his hat."
    ],
    [
     "Narrator",
     "Two. You hear a girl talking to her father."
    ],
    [
     "Woman",
     "Dad, I'd like to stop my piano lessons."
    ],
    [
     "Man",
     "Oh. Don't you like your teacher any more?"
    ],
    [
     "Woman",
     "She's great. But I'd rather play the guitar, so that I can play in a band with my friends."
    ],
    [
     "Narrator",
     "Three. You hear two colleagues talking."
    ],
    [
     "Man",
     "How's your new office?"
    ],
    [
     "Woman",
     "It's bright, and I've got a wonderful view. That's the problem. I look out of the window all day long."
    ],
    [
     "Narrator",
     "Four. You hear a boy telling a friend about his new school."
    ],
    [
     "Woman",
     "Do you miss your old school?"
    ],
    [
     "Man",
     "I thought that I would. The people here are really friendly. It's just so big. I've been late three times because I couldn't find the room."
    ],
    [
     "Narrator",
     "Five. You hear a man ringing a restaurant."
    ],
    [
     "Man",
     "Hello, I booked a table for four tonight. There are going to be six of us now. Is that all right?"
    ],
    [
     "Woman",
     "No problem, sir. I'll put you at the big table in the corner."
    ],
    [
     "Narrator",
     "Six. You hear two friends talking about a jacket."
    ],
    [
     "Woman",
     "That's a beautiful jacket! Where did you get it?"
    ],
    [
     "Man",
     "It was my grandfather's. My mum was going to give it away, and I said no way."
    ]
   ],
   "items": [
    {
     "q": "1. What was the woman's problem at the concert?",
     "o": [
      "It was too loud.",
      "The band was not good.",
      "She could not see much."
     ]
    },
    {
     "q": "2. Why does the girl want to stop her lessons?",
     "o": [
      "She has no time.",
      "She does not like the teacher.",
      "She prefers another instrument."
     ]
    },
    {
     "q": "3. What does the woman say about her office?",
     "o": [
      "She cannot concentrate well there.",
      "It is too small.",
      "It is too dark."
     ]
    },
    {
     "q": "4. What does the boy find difficult at his new school?",
     "o": [
      "making friends",
      "finding his way",
      "getting up early"
     ]
    },
    {
     "q": "5. Why is the man ringing?",
     "o": [
      "He wants to cancel the table.",
      "More people are coming.",
      "He would like another day."
     ]
    },
    {
     "q": "6. Where did the man get the jacket?",
     "o": [
      "from his family",
      "from the woman",
      "from a second-hand shop"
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
     "Good morning, and welcome to the Moor Park Climbing Forest. My name's Dan. In a few minutes, you'll be up in the trees, but I need five minutes of your attention first."
    ],
    [
     "Speaker",
     "We've got seven different routes. The easiest one's yellow, and it's only two metres above the ground. The hardest one's black. For that you have to be sixteen, and I'd recommend that you try the red one before. It has a bridge that moves, and most people scream there."
    ],
    [
     "Speaker",
     "Everybody gets a helmet and gloves. Please take off your rings and put them into your pocket, and tie your hair back. You can leave your bags in the wooden house, but please keep your water with you."
    ],
    [
     "Speaker",
     "You've got two and a half hours. When you hear the bell, finish your route and come down. If you're stuck, don't be shy. Just shout \"Dan!\", and I'll come up with my ladder. Last week I had to get a whole hockey team down."
    ],
    [
     "Speaker",
     "There must never be more than two people on one platform. And please don't throw anything down. Somebody's always standing underneath, and it's usually me."
    ],
    [
     "Speaker",
     "Afterwards, you can have a drink at the kiosk. If you show your helmet number, the ice cream's half price. And please have a look at the last tree on the way out. There's a family of owls living there. They sleep during the day, so be quiet. We've put up a camera, and you can watch them at home on our website. All right, who's afraid of heights? That's fine, so am I. Let's go!"
    ]
   ],
   "items": [
    {
     "q": "The easiest route has the colour ___."
    },
    {
     "q": "You have to be ___ years old for the black route."
    },
    {
     "q": "Visitors should put their ___ into their pockets."
    },
    {
     "q": "When people hear the ___, they have to come down."
    },
    {
     "q": "The number on the helmet helps you to buy cheaper ___."
    },
    {
     "q": "There is a family of ___ in the last tree."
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
     "With me is Chloe Banks. She's twenty-two, and she makes films about cooking on a very small island. Chloe, how many people live there?"
    ],
    [
     "Chloe",
     "A hundred and four. There was a big party when I was born, because I was number one hundred."
    ],
    [
     "Presenter",
     "How did you start making films?"
    ],
    [
     "Chloe",
     "In winter it's dark at three, and the ferry often doesn't run. I was sixteen, and I was bored. My gran was making a pie, and I filmed her hands, only her hands. I thought that they were beautiful. I put it on the internet, went to bed, and in the morning forty thousand people had seen it."
    ],
    [
     "Presenter",
     "What did your gran say?"
    ],
    [
     "Chloe",
     "She doesn't have the internet. She said, forty thousand, where would they all sit? But she's got used to it. She puts on nail varnish now."
    ],
    [
     "Presenter",
     "You had an offer from a television company in London. Why did you turn it down?"
    ],
    [
     "Chloe",
     "They wanted me to do everything in a studio. They'd have built a kitchen there that looked like ours. And they said that my gran spoke too slowly. That was the moment when I said no."
    ],
    [
     "Presenter",
     "What's changed on the island because of your films?"
    ],
    [
     "Chloe",
     "There are more visitors in summer, and that isn't always easy. We've got one shop and one toilet. But two families have moved here, with five children. The school was going to close, and now it won't. That makes me happier than all the clicks."
    ],
    [
     "Presenter",
     "What's the most difficult thing about your work?"
    ],
    [
     "Chloe",
     "The wind! You can't hear a word outside. And gran's cat. He walks through every film, right in front of the camera. I wanted to cut him out at first. Now people complain when he isn't there."
    ],
    [
     "Presenter",
     "What's your next project?"
    ],
    [
     "Chloe",
     "Everybody on the island is going to show me their favourite dish. All hundred and four of them. The youngest's three. He can only make toast, but he's very proud of it."
    ]
   ],
   "items": [
    {
     "q": "Why did Chloe make her first film?",
     "o": [
      "She had nothing to do.",
      "Her grandmother asked her to.",
      "It was a school project."
     ]
    },
    {
     "q": "What did her grandmother think at first?",
     "o": [
      "She wanted to be famous.",
      "She did not really understand what had happened.",
      "She was angry."
     ]
    },
    {
     "q": "Why did Chloe not work for the television company?",
     "o": [
      "She is afraid of London.",
      "They paid too little.",
      "She did not like what they said about her grandmother."
     ]
    },
    {
     "q": "What is she most pleased about?",
     "o": [
      "A lot of tourists come.",
      "The school can stay open.",
      "There is a new shop."
     ]
    },
    {
     "q": "What does she say about the cat?",
     "o": [
      "He hates the wind.",
      "She cuts him out of the films.",
      "The viewers like him."
     ]
    },
    {
     "q": "What is her next film about?",
     "o": [
      "children on the island",
      "dishes from all the inhabitants",
      "how to make toast"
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
    "Tell me about your best friend.",
    "What kind of books or films do you like?",
    "Picture: some people are climbing between trees with helmets on. Describe what they are doing and how they are feeling.",
    "Your class would like to go on a trip for one day. Talk about these ideas and choose one: a climbing forest, a farm, a big city, a museum, the beach.",
    "Do you prefer team sports, or sports that you can do alone?",
    "What do you do at home to produce less rubbish?"
   ]
  }
 ]
};
