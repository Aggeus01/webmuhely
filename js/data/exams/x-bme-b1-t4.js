// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1-t4",
 "exam": "BME",
 "level": "B1",
 "set": 4,
 "full": true,
 "minutes": 145,
 "title": "BME B1 – 4. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 613 szó és 15 kérdés, a hallás 588 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 18,
   "title": "Reading 1 – ki melyiket választja?",
   "instructions": "Öt ember munkát keres. Válaszd ki mindenkinek a megfelelő ajánlatot (A–E). Ha egyik sem jó, válaszd az X-et.",
   "text": "A. Dog walker. We need somebody who will take our three dogs out every day at noon, for one hour. They are big, but they are friendly. You should be strong and fit. You can start tomorrow. 15 euros an hour. If you are a student, that is no problem.\n\nB. Voice for audio books. Do you have a clear and pleasant voice? We record children's books in our studio. You do not need any training, but you must be able to read well. You can choose your hours yourself, also in the evening. Please send us a short recording of your voice.\n\nC. Kitchen help at a holiday camp. From 1 July to 31 August, you help our cook with breakfast and lunch for sixty children. You sleep in the camp and eat for free. In the afternoon you can go swimming in the lake. You must be at least sixteen. We like people who sing while they work.\n\nD. Night porter. Our small hotel is looking for a quiet and friendly person for the reception, five nights a week, from 10 p.m. to 6 a.m. You have to speak English and French. There is not much to do after midnight, so you can read or study. A full-time job with a contract.\n\nE. Gardener. The botanical garden is looking for an experienced gardener for its roses. You must have finished your training and have worked for at least three years. The work begins at 6 a.m. in summer. There is a flat in the garden for you and your family.",
   "bank": [
    [
     "A",
     "Dog walker"
    ],
    [
     "B",
     "Voice for audio books"
    ],
    [
     "C",
     "Kitchen help at a holiday camp"
    ],
    [
     "D",
     "Night porter"
    ],
    [
     "E",
     "Gardener"
    ],
    [
     "X",
     "egyik sem jó"
    ]
   ],
   "items": [
    {
     "q": "Ben is seventeen. He wants to earn some money in the summer holidays and be with other people, away from home."
    },
    {
     "q": "Clara finished her training as a gardener last month. Now she is looking for her first job with plants."
    },
    {
     "q": "Henri comes from Paris and is studying law in the evening of his life, as he says. He cannot sleep at night anyway and needs a real contract."
    },
    {
     "q": "Mrs Bold was a teacher for forty years. She loves reading aloud. She can only work when her husband is at home, usually late in the day."
    },
    {
     "q": "Ivan studies in the mornings and evenings, but he is free in the middle of the day. He likes animals and sport."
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
   "text": "The man who gave away his watch\n\nUntil three years ago, Anton Hart was the head of a company with four hundred workers. He got up at five, he answered e-mails while he was brushing his teeth, and he ate his lunch in the car. He wore an expensive watch, and he looked at it about two hundred times a day. He knows that because his daughter once counted.\n\nThen, on a Tuesday in March, he fell asleep at a red light. Nothing serious happened. The driver behind him got out, knocked on the window and asked if he was all right. Anton started to cry, and he could not stop. The other man, a plumber called Joe, parked both cars and bought him a coffee.\n\nAnton's doctor told him to rest for three months. During the first week, he cleaned the garage twice. During the second week, his wife sent him out for a walk without his phone. By chance, he came past a small workshop where an old man was making violins. Anton stood at the window for an hour. The next day he came back, and on the third day the old man opened the door and gave him a broom.\n\nHe learned very slowly. It took him seven months to make his first violin, and it sounded like a sick cat. His teacher, Mr Lorenzi, only said, \"The second one will be better.\" It was. Anton sold his company to his workers, and he has been working in the shop ever since. He earns about as much in a year as he used to earn in two weeks.\n\nWhat has happened to the watch? He gave it to Joe. The plumber did not want to take it at first, but Anton explained that he did not need it any more. In the workshop there is no clock at all. When the light no longer falls on the table, it is time to go home.\n\nHis daughter plays the violin now, the second one. The first one is hanging in the kitchen, to remind him.",
   "items": [
    {
     "q": "How many people worked for Anton's company?"
    },
    {
     "q": "Where did he eat his lunch?"
    },
    {
     "q": "What did his daughter count?"
    },
    {
     "q": "Where did he fall asleep?"
    },
    {
     "q": "What was Joe's job?"
    },
    {
     "q": "What did Anton clean twice?"
    },
    {
     "q": "What did the old man make?"
    },
    {
     "q": "How long did Anton need for his first violin?"
    },
    {
     "q": "Who bought the company?"
    },
    {
     "q": "Where is the first violin now?"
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
   "task": "Your English friend Ben has written: \"I'm going to work at a holiday camp in summer. It's my first job!\" Write a letter to Ben. Write about:\n– what you think of his job,\n– your own first job, or a job that you would like to do in summer,\n– what he should take with him,\n– when you can meet after the summer."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 27,
   "title": "Writing 2 – vélemény az interneten",
   "min": 80,
   "max": 90,
   "task": "Your child or a child whom you know spent two weeks at a holiday camp. Write a review for the website. Say how old the child is, what he or she liked, what the food was like, and what could be better."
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
     "Good evening, and welcome to the opening of our repair café. I'm Leonard, and I'd like to tell you how it works. We're open on the first Saturday of every month, from ten to four, here in the old school."
    ],
    [
     "Speaker",
     "You bring something that's broken, and we repair it together. I say \"together\" because this isn't a shop. You sit next to one of our helpers, you hold the screws, and you learn how it's done. It doesn't cost anything, but you can put something into the red pig at the door."
    ],
    [
     "Speaker",
     "We've got nine helpers. Two of them are electricians, and there's a lady who can repair clothes. We're still looking for somebody who knows something about bicycles. If that's you, please talk to me later."
    ],
    [
     "Speaker",
     "What can you bring? Lamps, toasters, radios, trousers, toys. You have to be able to carry it yourself, so no washing machines, please. Last month in our sister café in Leeds, a man came with a piano. On his back! He was very strong, but it was the wrong place."
    ],
    [
     "Speaker",
     "Coffee machines are the most common thing. In eight out of ten cases, they aren't broken at all, they're just dirty. A little vinegar, and they'll work again."
    ],
    [
     "Speaker",
     "Can we repair everything? No. About two thirds. If it doesn't work, we'll drink a cup of tea with you and say goodbye to it."
    ],
    [
     "Speaker",
     "While you're waiting, there's cake. My husband bakes it, and today it's chocolate. Please take a number at the table over there. And don't be sad if you have to wait. Last week, two people who'd both brought the same broken radio started talking to each other. They've still not repaired it, but they're going to the theatre on Friday."
    ]
   ],
   "items": [
    {
     "q": "The repair café is open on the first ___ of the month."
    },
    {
     "q": "It takes place in an old ___."
    },
    {
     "q": "People can put money into a red ___."
    },
    {
     "q": "Two of the helpers are ___."
    },
    {
     "q": "The café still needs somebody who can repair ___."
    },
    {
     "q": "You cannot bring a ___ machine."
    },
    {
     "q": "Most coffee machines are not broken but ___."
    },
    {
     "q": "To repair them, people use ___."
    },
    {
     "q": "Today, there is a ___ cake."
    },
    {
     "q": "Two visitors are going to the ___ together on Friday."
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
     "Today with me is Wendy Lee, and she reads letters. Wendy, what kind of letters?"
    ],
    [
     "Wendy",
     "Letters to Father Christmas! I work at a post office in the north of Finland. In December we get up to thirty thousand a day, from all over the world. There are twelve of us, and we answer as many as we can."
    ],
    [
     "Presenter",
     "How did you get this job?"
    ],
    [
     "Wendy",
     "I came here on holiday six years ago. It was so cold that my car didn't start, and I had to stay for a week. The post office was the only warm place, so I helped them. I'm still here."
    ],
    [
     "Presenter",
     "What do the children want?"
    ],
    [
     "Wendy",
     "Phones and dogs, mostly. But a lot of them don't ask for anything. They ask him how he is. One girl sent him a plaster because she'd heard that he'd had a cold."
    ],
    [
     "Presenter",
     "Are there sad letters, too?"
    ],
    [
     "Wendy",
     "Yes. A boy asked if he could have his dad back for one day. I thought about the answer for a whole evening. We never promise anything. I wrote about my own father, and what he used to cook for me."
    ],
    [
     "Presenter",
     "Do adults write, too?"
    ],
    [
     "Wendy",
     "More than you'd think. A man of seventy apologised for something that he'd done in 1958. He'd stolen his sister's chocolate and said that it was the dog."
    ],
    [
     "Presenter",
     "What did you answer?"
    ],
    [
     "Wendy",
     "That Father Christmas had always known, and that the dog had forgiven him."
    ],
    [
     "Presenter",
     "What do you do in summer?"
    ],
    [
     "Wendy",
     "I sort the stamps, and we sell them for a children's hospital. And I sleep."
    ],
    [
     "Presenter",
     "What do you wish for yourself at Christmas?"
    ],
    [
     "Wendy",
     "That nobody writes to me. No, really, last year there was a letter in the pile with my name on it. It was from my colleagues. I've put it above my bed."
    ]
   ],
   "items": [
    {
     "q": "Where does Wendy work?",
     "o": [
      "in a toy shop",
      "in a school",
      "at a post office"
     ]
    },
    {
     "q": "Why did she have to stay in the north?",
     "o": [
      "She was ill.",
      "She had a problem with her car.",
      "She had no money."
     ]
    },
    {
     "q": "What do many children do in their letters?",
     "o": [
      "ask Father Christmas how he feels",
      "complain about their parents",
      "send him food"
     ]
    },
    {
     "q": "Why did a girl send a plaster?",
     "o": [
      "She thought that Father Christmas was ill.",
      "She had hurt herself.",
      "She was a nurse."
     ]
    },
    {
     "q": "What did Wendy write to the boy who missed his father?",
     "o": [
      "that his father would come back",
      "that she could not help",
      "something about her own father"
     ]
    },
    {
     "q": "What had the man of seventy done as a child?",
     "o": [
      "taken chocolate",
      "hurt a dog",
      "written a bad letter"
     ]
    },
    {
     "q": "What did Wendy tell him?",
     "o": [
      "that he was forgiven",
      "that he should ring his sister",
      "that he should buy a dog"
     ]
    },
    {
     "q": "What happens to the stamps?",
     "o": [
      "Wendy collects them.",
      "They are thrown away.",
      "They are sold for a good purpose."
     ]
    },
    {
     "q": "Who wrote to Wendy?",
     "o": [
      "the people she works with",
      "a child",
      "her father"
     ]
    },
    {
     "q": "How do you think Wendy feels about her letter?",
     "o": [
      "It is important to her.",
      "She did not like it.",
      "She has forgotten it."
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
    "Introduce yourself. Talk about your job, or about the job that you would like to have.",
    "Do you wear a watch? Are you usually on time?",
    "Picture: imagine a photo of an old man who is making a violin. Describe the workshop and the man.",
    "Situation: you have bought a lamp, and it does not work. I am the shop assistant. Talk to me.",
    "What is more important in a job: money, free time or nice colleagues? Why?"
   ]
  }
 ]
};
