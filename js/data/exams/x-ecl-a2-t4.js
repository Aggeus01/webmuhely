// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2-t4",
 "exam": "ECL",
 "level": "A2",
 "set": 4,
 "full": true,
 "minutes": 105,
 "title": "ECL A2 – 4. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 423 szó és 20 kérdés, a hallás 479 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Olvasás 1 – hiányzó részek",
   "instructions": "A szövegből tíz részt kivettünk. Válaszd ki, melyik illik az egyes helyekre. Két válasz felesleges.",
   "text": "The night nurse\n\nDavid is a nurse. He works [1] in Leeds. Most people sleep at night, but David works [2] until six in the morning. He looks after [3].\n\nAt night the hospital is quiet. Every hour David walks through the rooms [4]. Some people cannot sleep. He brings them [5] and talks to them. \"They want to tell me [6],\" he says.\n\nAt two o'clock David has a break. He eats a sandwich and [7]. The only other person in the kitchen is Rosa. She cleans the floors, and she can [8].\n\nDavid gets home at seven. His children are [9]. He takes them to school, and then [10]. \"I like my job,\" he says, \"but I would like to see the sun more often.\"",
   "bank": [
    [
     "A",
     "about their families"
    ],
    [
     "B",
     "under the bridge"
    ],
    [
     "C",
     "on the beach"
    ],
    [
     "D",
     "having breakfast"
    ],
    [
     "E",
     "a glass of water"
    ],
    [
     "F",
     "in a big hospital"
    ],
    [
     "G",
     "with a small lamp"
    ],
    [
     "H",
     "tell very good jokes"
    ],
    [
     "I",
     "from nine in the evening"
    ],
    [
     "J",
     "thirty patients"
    ],
    [
     "K",
     "listens to the radio"
    ],
    [
     "L",
     "he goes to bed"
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
    },
    {
     "q": "[7]"
    },
    {
     "q": "[8]"
    },
    {
     "q": "[9]"
    },
    {
     "q": "[10]"
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "choice",
   "minutes": 18,
   "title": "Olvasás 2 – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "A new life in the country\n\nKate and Mark lived in London for ten years. They had good jobs, but they were always tired. Their flat was small and dark, and they paid a lot of money for it. They had two children, Lily and Max, and the children did not have a garden to play in.\n\nOne day, Mark saw a photo of an old house on the internet. It was in Wales, in a village with only fifty people. The house was cheap, but the roof was broken, and there was no heating. \"You are crazy,\" said Kate. Then she looked at the photo again. There was a big garden with a river.\n\nThey moved in May. The first weeks were difficult. It rained into the bedroom, and they all slept in the kitchen. But the neighbours were very kind. A man called Owen repaired the roof with them, and an old lady brought them soup every day.\n\nNow they have lived there for two years. Mark works from home, on his computer. Kate opened a small café in the living room. She makes cakes and sells eggs from their own chickens. At the weekend, people come from the city and sit in the garden.\n\nLily and Max go to a school with only eighteen children. They walk there, and it takes them ten minutes. They have learned the names of all the birds. In the summer they swim in the river after school.\n\nDo they miss London? \"I miss the cinema,\" says Mark. \"I miss the shops a little,\" says Kate. The children do not miss anything.",
   "items": [
    {
     "q": "How long did the family live in London?",
     "o": [
      "for ten years",
      "for fifty years",
      "for two years"
     ]
    },
    {
     "q": "What was their flat like?",
     "o": [
      "sunny",
      "expensive",
      "cheap"
     ]
    },
    {
     "q": "Where did Mark find the house?",
     "o": [
      "in a newspaper",
      "on a trip",
      "on the internet"
     ]
    },
    {
     "q": "What was the problem with the house?",
     "o": [
      "It was too big.",
      "The roof was broken.",
      "It was too expensive."
     ]
    },
    {
     "q": "What did Kate like in the photo?",
     "o": [
      "the kitchen",
      "the roof",
      "the garden"
     ]
    },
    {
     "q": "Where did the family sleep at first?",
     "o": [
      "in the bedroom",
      "in the kitchen",
      "in the garden"
     ]
    },
    {
     "q": "What did the old lady do?",
     "o": [
      "She gave them food.",
      "She repaired the roof.",
      "She sold them eggs."
     ]
    },
    {
     "q": "What does Kate do now?",
     "o": [
      "She works on her computer.",
      "She has a café.",
      "She works in a school."
     ]
    },
    {
     "q": "How do the children go to school?",
     "o": [
      "on foot",
      "by bike",
      "by bus"
     ]
    },
    {
     "q": "What does Mark miss?",
     "o": [
      "the shops",
      "the cinema",
      "his friends"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 17,
   "title": "Írás 1 – e-mail",
   "min": 45,
   "max": 60,
   "task": "You have a new home. Write an e-mail to your English friend Kate. Write about:\n- where your new home is\n- what it is like\n- when she can visit you"
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 18,
   "title": "Írás 2 – fórumbejegyzés",
   "min": 45,
   "max": 60,
   "task": "You have read this question on the internet: \"Do you like living in a city or in a village?\" Write a short answer. Write about:\n- where you live now\n- what you like there\n- what you do not like there"
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 10,
   "title": "Hallás 1 – beszélgetés",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "Good morning! Today I'm talking to Amy White. Amy is nineteen, and she drives an ice cream van. Hello, Amy!"
    ],
    [
     "Amy",
     "Hello!"
    ],
    [
     "Presenter",
     "Is that your van?"
    ],
    [
     "Amy",
     "No, it's my uncle's. He did this job for thirty years. Last year he hurt his back, and now I drive the van."
    ],
    [
     "Presenter",
     "When do you work?"
    ],
    [
     "Amy",
     "From April to September, every day if the sun is shining. When it rains, I stay at home."
    ],
    [
     "Presenter",
     "And what do you do in winter?"
    ],
    [
     "Amy",
     "I'm a student. I study history at the university."
    ],
    [
     "Presenter",
     "How many kinds of ice cream do you sell?"
    ],
    [
     "Amy",
     "Twelve. Everybody likes vanilla, but my favourite is mango."
    ],
    [
     "Presenter",
     "Who buys your ice cream?"
    ],
    [
     "Amy",
     "Children, of course. But there's also an old lady. She's ninety-two, and she comes every day at three o'clock. She always wants two balls of strawberry."
    ],
    [
     "Presenter",
     "That's sweet! Where can people find you?"
    ],
    [
     "Amy",
     "In the morning I'm at the beach. In the afternoon I drive to the schools. The children hear my music, and they run!"
    ],
    [
     "Presenter",
     "What music do you play?"
    ],
    [
     "Amy",
     "It's a song by the Beatles."
    ],
    [
     "Presenter",
     "Is your job difficult?"
    ],
    [
     "Amy",
     "It's very hot in the van, and I'm on my feet all day. But people are always happy when they see me. That isn't true for a dentist!"
    ],
    [
     "Presenter",
     "Do you eat a lot of ice cream?"
    ],
    [
     "Amy",
     "One every day, after work. I need it! And on Sundays I give one to my dog."
    ]
   ],
   "items": [
    {
     "q": "How old is Amy?",
     "o": [
      "nineteen",
      "thirty",
      "twelve"
     ]
    },
    {
     "q": "Who does the van belong to?",
     "o": [
      "her father",
      "her uncle",
      "Amy"
     ]
    },
    {
     "q": "When does Amy not work?",
     "o": [
      "when it rains",
      "in April",
      "on Sundays"
     ]
    },
    {
     "q": "What does she do in winter?",
     "o": [
      "She travels.",
      "She studies.",
      "She sells coffee."
     ]
    },
    {
     "q": "How many kinds of ice cream has she got?",
     "o": [
      "twelve",
      "two",
      "twenty"
     ]
    },
    {
     "q": "What is her favourite ice cream?",
     "o": [
      "vanilla",
      "strawberry",
      "mango"
     ]
    },
    {
     "q": "When does the old lady come?",
     "o": [
      "at three o'clock",
      "in the evening",
      "in the morning"
     ]
    },
    {
     "q": "Where is Amy in the morning?",
     "o": [
      "at a school",
      "at the university",
      "at the beach"
     ]
    },
    {
     "q": "What does she not like about her job?",
     "o": [
      "The music is loud.",
      "It is hot in the van.",
      "People are not friendly."
     ]
    },
    {
     "q": "Who gets an ice cream on Sundays?",
     "o": [
      "her dog",
      "her uncle",
      "her sister"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – üzletbemondó, jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Good morning, dear customers, and welcome to the City Supermarket. It's Saturday, and we've got some special prices for you today."
    ],
    [
     "Speaker",
     "Let's start with fruit. Apples from Kent are only one pound a kilo. Bananas are cheap, too. You'll find the fruit next to the entrance."
    ],
    [
     "Speaker",
     "Do you like fish? Today we've got fresh fish from Scotland. If you buy two, you'll get a lemon for free."
    ],
    [
     "Speaker",
     "Our bakery is open all day. The bread is still warm! Try our new bread with nuts. It costs two pounds fifty."
    ],
    [
     "Speaker",
     "On the first floor, you'll find clothes and things for the house. Children's shoes are half price today. We've also got big towels for the summer, in yellow and blue."
    ],
    [
     "Speaker",
     "Are you tired? Our café is on the second floor. A cup of coffee and a piece of cake is only four pounds until eleven o'clock."
    ],
    [
     "Speaker",
     "Parents, please listen! There's a clown in the toy department today. He's there from ten to twelve, and your children can paint with him."
    ],
    [
     "Speaker",
     "We are looking for a new shop assistant for the evenings. If you are interested, please talk to Mrs Taylor in the office."
    ],
    [
     "Speaker",
     "And now a message for the driver of a white car with the number LK 21. Your lights are on! Please go to the car park. Today we close at eight o'clock, and tomorrow, on Sunday, we are open from eleven to four. Thank you for shopping with us, and have a nice weekend!"
    ]
   ],
   "items": [
    {
     "q": "What fruit costs one pound a kilo?"
    },
    {
     "q": "Where does the fresh fish come from?"
    },
    {
     "q": "What do you get for free if you buy two fish?"
    },
    {
     "q": "What is in the new bread?"
    },
    {
     "q": "Which shoes are cheap today?"
    },
    {
     "q": "Where is the café?"
    },
    {
     "q": "What can the children do with the clown?"
    },
    {
     "q": "Who should you talk to about the job?"
    },
    {
     "q": "What colour is the car?"
    },
    {
     "q": "What time does the supermarket open on Sunday?"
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
    "What is your job, or what are you studying?",
    "What do you usually do on Saturdays?",
    "What is your favourite food? Can you cook it?",
    "Look at a picture of an ice cream van and some children. What can you see?",
    "You are in a shop, and you want to buy a present for your mother. I am the shop assistant. Talk to me."
   ]
  }
 ]
};
