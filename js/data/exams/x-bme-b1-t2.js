// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1-t2",
 "exam": "BME",
 "level": "B1",
 "set": 2,
 "full": true,
 "minutes": 145,
 "title": "BME B1 – 2. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 625 szó és 15 kérdés, a hallás 573 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 18,
   "title": "Reading 1 – ki melyiket választja?",
   "instructions": "Öt ember tanfolyamot keres. Válaszd ki mindenkinek a megfelelő ajánlatot (A–E). Ha egyik sem jó, válaszd az X-et.",
   "text": "A. Sew it yourself. Learn how to use a sewing machine and make your own bag. We are a small group of six people. Machines and material are here, so you only have to bring good mood. Eight Monday evenings from 6 to 8 p.m. Beginners only, 95 euros.\n\nB. Computers without fear. Do you want to write e-mails, send photos and talk to your grandchildren by video? We explain everything slowly and as often as you like. The course is for people over sixty. Tuesday and Thursday mornings, four weeks, 60 euros. Bring your own laptop or use one of ours.\n\nC. Italian for your holiday. Order a pizza, ask for the way and find a hotel room. In one long weekend, you will learn the two hundred most important words. We meet from Friday evening to Sunday afternoon. On Saturday we have lunch in an Italian restaurant. 120 euros, food included.\n\nD. Healthy back. Do you sit all day? Our trainer will show you exercises that you can do at the office or at home. The course takes place at lunchtime, from 12.15 to 12.45, every working day for two weeks. Wear comfortable clothes. You do not have to be sporty. 45 euros.\n\nE. Write your first story. In this online course you write one page a week, and a real author sends you her comments by e-mail. There are no fixed times, so you can write at night or on the train. The course takes ten weeks. At the end, you will get a small book with all the stories. 80 euros.",
   "bank": [
    [
     "A",
     "Sew it yourself"
    ],
    [
     "B",
     "Computers without fear"
    ],
    [
     "C",
     "Italian for your holiday"
    ],
    [
     "D",
     "Healthy back"
    ],
    [
     "E",
     "Write your first story"
    ],
    [
     "X",
     "egyik sem jó"
    ]
   ],
   "items": [
    {
     "q": "Tomas has a baby and works at different times every week. He wants to do something creative, but he cannot leave the house."
    },
    {
     "q": "Eva works in a bank from 9 to 5, and her back hurts. She only has a short break in the middle of the day."
    },
    {
     "q": "Boris has been sewing for years. He would like to learn how to make a real suit."
    },
    {
     "q": "Mrs Lang is seventy-two. Her daughter lives in Canada, and she wants to see her on the screen."
    },
    {
     "q": "Sophie is flying to Rome in two weeks. She has never learned the language, and during the week she has no time."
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
   "text": "The house with the blue door\n\nFor eleven years, a small house at the end of our street was empty. The windows were dirty, and the garden looked like a jungle. The children said that a witch lived there. Then, in April, somebody painted the door blue.\n\nThe new owner was Mr Okoro, a retired engineer from Nigeria. He was tall and quiet, and he always wore a hat. On his second day, he put a table in front of the house, with a teapot and six cups on it. Then he sat down and waited. Nobody came. People said hello and walked on quickly. The next day he sat there again.\n\nAfter a week, it was my son Felix who stopped. He was nine, and he was thirsty. Mr Okoro gave him some tea and asked him if he could play chess. Felix could not. An hour later, I went out to look for him, because dinner was ready. They were both sitting there without saying a word, and Felix had just lost his fourth game. I had never seen him so quiet.\n\nFrom then on, Felix went there every day after school. Soon he took his friends with him. In June, there were five chess boards on five tables, and Mr Okoro had to buy new cups. The parents came to pick up their children, and then they stayed, too. My neighbour, who had not spoken to anybody since her divorce, turned out to be an excellent player. She was the first one who won against Mr Okoro. He stood up and took off his hat.\n\nIn autumn, when it became too cold outside, the school gave us a room. Now the \"Blue Door Club\" has seventy members. The youngest is five, and the oldest is ninety-four. Last month, our team won against a club from the capital. Felix, who is twelve now, played the last game.\n\nSomebody from the newspaper asked Mr Okoro why he had put the table in front of his house. \"In my village, everybody does that,\" he said. \"If you sit behind your house, people think that you are ill.\"",
   "items": [
    {
     "q": "How long was the house empty?"
    },
    {
     "q": "What did the children think about the house?"
    },
    {
     "q": "What was Mr Okoro's job in the past?"
    },
    {
     "q": "What did he put on the table?"
    },
    {
     "q": "Why did Felix stop at the table?"
    },
    {
     "q": "What did Felix learn from Mr Okoro?"
    },
    {
     "q": "What did Mr Okoro have to buy in June?"
    },
    {
     "q": "Who was the first person to beat Mr Okoro?"
    },
    {
     "q": "Where does the club meet when it is cold?"
    },
    {
     "q": "How old is the oldest member?"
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
   "task": "Your English friend Sophie has written: \"I've just finished a wonderful course. Are you learning anything new at the moment?\" Write a letter to Sophie. Write about:\n– what you are learning or would like to learn,\n– when and where you do it,\n– what is difficult and what is fun,\n– what you could learn together."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 27,
   "title": "Writing 2 – vélemény az interneten",
   "min": 80,
   "max": 90,
   "task": "You took part in the course \"Italian for your holiday\". Write a review for the website. Say what you learned, what the teacher and the group were like, what could be better, and if it is worth the money."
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
     "Good morning, everybody. I'm Anita, your guide, and this is the plan for our day in the mountains. Please listen carefully, because there'll be no signal for your phones up there."
    ],
    [
     "Speaker",
     "It's half past eight now. In ten minutes we'll take the cable car up to the middle station. From there, we'll walk to a mountain hut. It takes about two hours, and we'll be going uphill most of the time. There's a waterfall on the way, and we'll have our first break there. You can fill your bottles, the water's clean."
    ],
    [
     "Speaker",
     "At the hut, there's lunch for everybody, noodle soup and apple pie. It's included in the price, but you have to pay for your drinks. Please bring cash, because they don't take any cards."
    ],
    [
     "Speaker",
     "In the afternoon, there are two possibilities. The first group will climb up to the top with me. That's another hour, and you need good boots. The second group will stay at the hut and visit the cheese maker. He's ninety, and he tells wonderful stories. I'm always a little sorry that I can't stay with him."
    ],
    [
     "Speaker",
     "We'll all meet again at three o'clock in front of the hut. The last cable car leaves at five, and if we miss it, we'll have to walk down for three hours in the dark."
    ],
    [
     "Speaker",
     "A few rules. Always stay on the path. If you see cows with their babies, walk around them and keep your dogs close. If the weather changes, I'll blow my whistle, and then we'll turn round at once, even if the sun's still shining. In your rucksack, you should have a jacket, something to eat, and sun cream. Has anybody got a blister already? No? You will."
    ]
   ],
   "items": [
    {
     "q": "The group will go up to the middle station by ___."
    },
    {
     "q": "The walk to the hut takes about ___ hours."
    },
    {
     "q": "The first break will be at a ___."
    },
    {
     "q": "People have to pay for their ___ at the hut."
    },
    {
     "q": "At the hut, you can only pay in ___."
    },
    {
     "q": "The first group will go to the ___ of the mountain."
    },
    {
     "q": "The second group will visit a ___ maker."
    },
    {
     "q": "The groups meet again at ___ o'clock."
    },
    {
     "q": "People should walk around ___ with their babies."
    },
    {
     "q": "Anita will use her ___ when the weather changes."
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
     "My guest is Bernie Cook. He's fifty, and he's just come back from a journey around the world, by bike. Bernie, how far did you cycle?"
    ],
    [
     "Bernie",
     "Thirty-one thousand kilometres, in two years and four months. I was a postman before that, so I'm used to cycling. But the bag was lighter."
    ],
    [
     "Presenter",
     "Why did you do it?"
    ],
    [
     "Bernie",
     "My brother and I had always wanted to do it together, when we were retired. Then he became ill and died, at fifty-one. I looked at the map in his room and thought, I'm not going to wait."
    ],
    [
     "Presenter",
     "What did you take with you?"
    ],
    [
     "Bernie",
     "A tent, a small cooker and two shirts. And his cap. I wore it every day."
    ],
    [
     "Presenter",
     "Which country did you like best?"
    ],
    [
     "Bernie",
     "Iran. I was invited to dinner every evening. One family gave me their only bed. They all slept on the floor, and I couldn't stop them."
    ],
    [
     "Presenter",
     "Were there dangerous moments?"
    ],
    [
     "Bernie",
     "Everybody asks me about bears and robbers. The worst thing was the wind in Patagonia. It blew me off my bike eleven times in one day. In the end, I pushed it and sang."
    ],
    [
     "Presenter",
     "How did you talk to people?"
    ],
    [
     "Bernie",
     "With my hands, and with photos of my cat. Everybody likes cats. My English got better, and I can say \"thank you\" in thirty-four languages. That's the only word that you really need."
    ],
    [
     "Presenter",
     "And what's it like to be home?"
    ],
    [
     "Bernie",
     "Strange. I couldn't sleep in a bed for the first week. I put up my tent in the garden. My wife wasn't pleased."
    ],
    [
     "Presenter",
     "What are you going to do now?"
    ],
    [
     "Bernie",
     "I'm going to deliver letters again, from Monday. But I've got a new map. My wife bought it for me, and she's got a bike, too."
    ]
   ],
   "items": [
    {
     "q": "What was Bernie's job before the journey?",
     "o": [
      "a postman",
      "a teacher",
      "a bus driver"
     ]
    },
    {
     "q": "Why did he not wait until he was retired?",
     "o": [
      "because he had lost his job",
      "because he was ill",
      "because of his brother's death"
     ]
    },
    {
     "q": "What did he wear every day?",
     "o": [
      "a helmet",
      "a red shirt",
      "his brother's cap"
     ]
    },
    {
     "q": "Why did he like Iran so much?",
     "o": [
      "The food was cheap.",
      "The roads were good.",
      "The people were very friendly."
     ]
    },
    {
     "q": "What was the most dangerous thing?",
     "o": [
      "the bears",
      "the robbers",
      "the wind"
     ]
    },
    {
     "q": "What did he do when he could not cycle any more?",
     "o": [
      "He pushed his bike.",
      "He waited for his wife.",
      "He took a bus."
     ]
    },
    {
     "q": "What helped him to talk to people?",
     "o": [
      "pictures of an animal",
      "a phone",
      "a dictionary"
     ]
    },
    {
     "q": "What can he say in thirty-four languages?",
     "o": [
      "I am hungry",
      "good morning",
      "thank you"
     ]
    },
    {
     "q": "Where did he sleep in the first week at home?",
     "o": [
      "at his brother's",
      "in a tent",
      "on the floor"
     ]
    },
    {
     "q": "What do we learn about his wife at the end?",
     "o": [
      "She would like to travel, too.",
      "She is angry with him.",
      "She has sold his bike."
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
    "Introduce yourself. What are you interested in?",
    "How do you spend your holidays? Do you prefer an active holiday or lying on the beach?",
    "Picture: imagine a photo of old and young people playing chess in the street. Describe it.",
    "Situation: you want to give your mother a course as a present. I work at the evening school. Ask me about the courses.",
    "Would you like to travel around the world? What would you take with you, and what would you miss?"
   ]
  }
 ]
};
