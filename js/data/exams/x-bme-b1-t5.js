// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-b1-t5",
 "exam": "BME",
 "level": "B1",
 "set": 5,
 "full": true,
 "minutes": 145,
 "title": "BME B1 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 608 szó és 15 kérdés, a hallás 582 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 18,
   "title": "Reading 1 – ki melyiket választja?",
   "instructions": "Öt ember ajándékot keres. Válaszd ki mindenkinek a megfelelő ajánlatot (A–E). Ha egyik sem jó, válaszd az X-et.",
   "text": "A. A star with your name. Choose a star, and give it the name of somebody you love. You will get a certificate and a map of the sky, so that you can find it at night. We send everything by e-mail in one hour, so it is the right present if you are late. 29 euros.\n\nB. Flight in a balloon. See the world from above! We fly early in the morning, for about an hour. After the landing, there is a glass of sparkling wine. You have to be in good health, and you should not be afraid of heights. We only fly in good weather. 210 euros per person.\n\nC. The box of old songs. Tell us the year in which somebody was born, and we will send you a small music box with ten songs from that time. You just press a button, so it is very easy to use, even for people who do not like technology. Delivery takes five days. 45 euros.\n\nD. Cooking kit \"Hot and spicy\". Six sauces from Mexico, India and Korea, from \"nice\" to \"Call the fire brigade!\". There is also a small recipe book. Not for children! You can buy it in our shop in Mill Street, or order it online. 24 euros.\n\nE. A tree for a baby. For every new child, we plant an apple tree in our garden. The parents get a photo every year, and they can come and pick the apples. A small sign with the child's name is included. We plant in spring and autumn. 60 euros.",
   "bank": [
    [
     "A",
     "A star with your name"
    ],
    [
     "B",
     "Flight in a balloon"
    ],
    [
     "C",
     "The box of old songs"
    ],
    [
     "D",
     "Cooking kit \"Hot and spicy\""
    ],
    [
     "E",
     "A tree for a baby"
    ],
    [
     "X",
     "egyik sem jó"
    ]
   ],
   "items": [
    {
     "q": "Laura's grandfather will be ninety next month. He loves dancing music from his youth, but he cannot use a computer."
    },
    {
     "q": "Peter's brother has just become a father. Peter would like to give the family something that will last for years."
    },
    {
     "q": "It is Maria's wedding anniversary today, and she has forgotten it. Her husband will be home in two hours."
    },
    {
     "q": "Sam is looking for something for his boss, who loves cooking and cannot find any food that is hot enough for her."
    },
    {
     "q": "Nina wants to surprise her mother with a flight. Her mother has a weak heart and must not get excited."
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
   "text": "The girl who wrote to the king\n\nIn 1961, a ten-year-old girl called Birgit lived on a very small island in the north of Norway. There were nine families, forty sheep and a school with seven pupils. There was no bridge, and in winter the boat only came once a week. One night in January, Birgit's little brother became very ill. The doctor lived on the mainland, and the sea was too rough. They had to wait for two days. The boy survived, but he has not been able to hear with his left ear since then.\n\nBirgit was angry. She took a sheet of paper from her school bag and wrote to the king. \"Dear King,\" she wrote, \"you have a big house, and we do not have a bridge. Please come and look.\" She did not tell anybody about it, only the postman, because she needed a stamp.\n\nFour months later, a large ship stopped in front of the island. A tall man in a grey coat got off. He asked for Birgit. Her mother was hanging up the washing, and she nearly fainted. The king drank coffee in their kitchen and ate three waffles. Then he asked Birgit to show him where the bridge should be. They walked along the beach for an hour. He got wet shoes, and Birgit's father lent him a pair of socks.\n\nThe king told her that he could not build bridges, because that was the job of the parliament. But he promised to speak to somebody. In 1965, the bridge was opened. It is 412 metres long. Birgit was allowed to cut the ribbon, and she was the first one who crossed it, on her bicycle.\n\nBirgit is an old woman now. She was a doctor on the island for thirty-five years, and she drove across the bridge almost every day. The letter is in a museum in Oslo. The socks never came back. \"But every Christmas there was a card from the palace,\" she says, \"and he always wrote that they were still warm.\"",
   "items": [
    {
     "q": "How old was Birgit in 1961?"
    },
    {
     "q": "How many pupils were there at the school?"
    },
    {
     "q": "How often did the boat come in winter?"
    },
    {
     "q": "What problem has her brother had since then?"
    },
    {
     "q": "Who knew about the letter?"
    },
    {
     "q": "What was Birgit's mother doing when the king arrived?"
    },
    {
     "q": "What did the king eat?"
    },
    {
     "q": "What did Birgit's father give the king?"
    },
    {
     "q": "How did Birgit cross the new bridge?"
    },
    {
     "q": "What was Birgit's job?"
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
   "task": "Your English friend Laura's grandfather is going to be ninety, and she needs your ideas for the party. Write a letter to Laura. Write about:\n– where they could celebrate and with whom,\n– what kind of music and food there could be,\n– a good present,\n– a birthday party in your own family that you liked."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 27,
   "title": "Writing 2 – vélemény az interneten",
   "min": 80,
   "max": 90,
   "task": "You gave somebody a \"box of old songs\". Write a review for the website. Say who you gave it to and why, how the person reacted, what was good and what was not so good about it."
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
     "Good morning, and welcome to the job information day. I'm Deborah, and I'm going to tell you how you can become a train driver with us. I did it myself eleven years ago. Before that, I sold shoes."
    ],
    [
     "Speaker",
     "You have to be twenty years old, and you must have finished some kind of training or school. Good eyes are very important, but glasses are no problem. You also have to pass a test. It's not about trains at all. We want to see if you can concentrate for a long time."
    ],
    [
     "Speaker",
     "The training takes ten months, and we pay you from the first day. For the first four months, you'll sit in a classroom. Then you'll practise in a machine that's like a computer game, only without monsters. After that, you'll drive a real train, together with an experienced colleague."
    ],
    [
     "Speaker",
     "What's the job like? You'll work at different times, also at night and at Christmas. You have to like being alone. On the other hand, you'll see more sunrises than anybody else. I've counted the deer that I've seen. I stopped at two thousand."
    ],
    [
     "Speaker",
     "You'll get thirty days of holiday, and your family can travel by train for free. That includes your children, and even your grandmother if she lives with you."
    ],
    [
     "Speaker",
     "What don't people like? The early shift begins at half past three. You need a good alarm clock. I've got three, and one of them's in the bathroom, so that I have to get up."
    ],
    [
     "Speaker",
     "If you're interested, please go to the blue table. You can sit in the machine there for five minutes and try it out. Please bring your papers to us by the thirty-first of May. We're looking for forty new people this year, and we'd be happy if half of them were women. At the moment, it's only one in twenty."
    ]
   ],
   "items": [
    {
     "q": "Before she became a train driver, Deborah sold ___."
    },
    {
     "q": "Train drivers must have good ___."
    },
    {
     "q": "The training takes ___ months."
    },
    {
     "q": "The first part of the training takes place in a ___."
    },
    {
     "q": "The machine for practising is like a computer ___."
    },
    {
     "q": "Train drivers have to like being ___."
    },
    {
     "q": "Deborah has seen over two thousand ___."
    },
    {
     "q": "The early shift starts at ___."
    },
    {
     "q": "One of Deborah's alarm clocks is in the ___."
    },
    {
     "q": "This year, the company needs ___ new people."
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
     "Good morning, Theo Marsh! You're a vet, but you don't have a surgery. You have a boat."
    ],
    [
     "Theo",
     "That's right. I live in Venice. There aren't any cars here, so if a dog's ill, somebody has to carry it over twenty bridges. Or I come to the dog."
    ],
    [
     "Presenter",
     "How did an Englishman get to Venice?"
    ],
    [
     "Theo",
     "I was there with my school class when I was sixteen. I fell into a canal, and an old lady pulled me out with a broom. She gave me dry clothes and fish soup. I decided that I'd come back."
    ],
    [
     "Presenter",
     "What animals do you treat?"
    ],
    [
     "Theo",
     "Cats, dogs, parrots, and now and then a tortoise. My most famous patient's a swan. He'd eaten a glove."
    ],
    [
     "Presenter",
     "What's your day like?"
    ],
    [
     "Theo",
     "I start at seven. My phone rings about thirty times, and I plan my way like a taxi driver. When there's high water, some of the bridges are too low, and I can't get under them. Then I have to lie down flat in the boat."
    ],
    [
     "Presenter",
     "Is there anything that you don't like?"
    ],
    [
     "Theo",
     "August. There are so many tourists that I can't get through. They take photos of me, because they think that I sell ice cream. It's because of the white coat."
    ],
    [
     "Presenter",
     "Do your patients like the boat?"
    ],
    [
     "Theo",
     "The cats hate it. But there's a dog called Doge who pretends to be ill. He lies down at the canal when he hears my engine. All he wants is a ride."
    ],
    [
     "Presenter",
     "And do you take him?"
    ],
    [
     "Theo",
     "Of course. Every Friday. His owner pays me with fish soup."
    ],
    [
     "Presenter",
     "The soup! Is she the lady with the broom?"
    ],
    [
     "Theo",
     "Her granddaughter. We're getting married in May."
    ]
   ],
   "items": [
    {
     "q": "Why does Theo use a boat?",
     "o": [
      "He loves the sea.",
      "It is cheaper than a surgery.",
      "There are no cars in the city."
     ]
    },
    {
     "q": "When did he first come to Venice?",
     "o": [
      "on holiday with his parents",
      "for a job",
      "on a school trip"
     ]
    },
    {
     "q": "How did the old lady help him?",
     "o": [
      "She gave him a job.",
      "She pulled him out of the water.",
      "She found his dog."
     ]
    },
    {
     "q": "What was wrong with the swan?",
     "o": [
      "It had hurt its wing.",
      "It had eaten something wrong.",
      "It could not swim."
     ]
    },
    {
     "q": "What is the problem when the water is high?",
     "o": [
      "People do not ring him.",
      "He cannot go under all the bridges.",
      "The boat is too slow."
     ]
    },
    {
     "q": "Why does he not like August?",
     "o": [
      "There are too many people.",
      "The animals are on holiday.",
      "It is too hot."
     ]
    },
    {
     "q": "What do tourists think about him?",
     "o": [
      "that he is a doctor",
      "that he sells ice cream",
      "that he is a taxi driver"
     ]
    },
    {
     "q": "What is wrong with the dog Doge?",
     "o": [
      "He is afraid of water.",
      "nothing",
      "He has a bad leg."
     ]
    },
    {
     "q": "What does Theo get from the dog's owner?",
     "o": [
      "money",
      "a white coat",
      "something to eat"
     ]
    },
    {
     "q": "Who is Theo going to marry?",
     "o": [
      "a colleague",
      "a tourist",
      "a relative of the woman who saved him"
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
    "Introduce yourself. Say something about your family and where you come from.",
    "When is your birthday, and how do you celebrate it?",
    "Picture: imagine a photo of a vet with a dog in a small boat in Venice. Describe it.",
    "Situation: you need a present for a friend. I work in a gift shop. Tell me about your friend, and ask for advice.",
    "Would you like to live on a small island? What would you like about it, and what not?"
   ]
  }
 ]
};
