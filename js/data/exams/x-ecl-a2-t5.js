// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-a2-t5",
 "exam": "ECL",
 "level": "A2",
 "set": 5,
 "full": true,
 "minutes": 105,
 "title": "ECL A2 – 5. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 404 szó és 20 kérdés, a hallás 494 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 17,
   "title": "Olvasás 1 – hiányzó részek",
   "instructions": "A szövegből tíz részt kivettünk. Válaszd ki, melyik illik az egyes helyekre. Két válasz felesleges.",
   "text": "A school on a boat\n\nIn Bangladesh there is a lot of water. When it rains for many weeks, the children [1]. The streets are [2]. A man called Mohammed had a good idea. \"If the children cannot come to the school,\" he said, \"the school [3].\"\n\nNow there are schools [4]. Every morning a boat stops [5] and picks up the children. Then it stays in one place, and [6]. On the boat there are tables, books and even [7]. It gets its electricity [8].\n\nAfter three hours the boat takes the children [9]. Then it goes to other children [10]. The teachers live near the river. Many of them learned to read on the same boat.",
   "bank": [
    [
     "A",
     "must come to them"
    ],
    [
     "B",
     "in the afternoon"
    ],
    [
     "C",
     "under water"
    ],
    [
     "D",
     "home again"
    ],
    [
     "E",
     "at each village"
    ],
    [
     "F",
     "a small computer"
    ],
    [
     "G",
     "the lesson begins"
    ],
    [
     "H",
     "cannot go to school"
    ],
    [
     "I",
     "on boats"
    ],
    [
     "J",
     "because it is Sunday"
    ],
    [
     "K",
     "from the sun"
    ],
    [
     "L",
     "in a warm bed"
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
   "text": "The wrong bag\n\nLast month I flew from Budapest to Manchester to visit my cousin Peter. At the airport I took my black bag and went to the bus. It was late, and I was very tired. Peter's flat is in the north of the city, and I arrived there at midnight. We drank some tea, and then I opened my bag.\n\n\"Peter,\" I said, \"why have I got a pink dress?\" There were also three pairs of high shoes, a book about cooking, and a big box of sweets. It was not my bag!\n\nPeter laughed so much that his neighbour knocked on the wall. I was not so happy. My pyjamas, my clothes and a present for Peter were in the other bag. I slept in Peter's football shirt that night.\n\nThe next morning I found a small card in the bag. \"Clara Jones, singer,\" it said, and there was a phone number. I called her at nine o'clock. \"Oh, thank you!\" said a woman. \"I have a concert tonight, and I only have your green pyjamas!\"\n\nWe met in a café in the city centre at eleven. Clara was very nice. She gave me my bag, and I gave her the pink dress. She also gave me two tickets for her concert. In the evening Peter and I went there. Clara sang beautifully. Before the last song, she said, \"This one is for the man with the green pyjamas!\"\n\nNow I have a red ribbon on my black bag, so I can find it easily. And Peter has a girlfriend. She is a singer.",
   "items": [
    {
     "q": "Who did the writer visit?",
     "o": [
      "a girlfriend",
      "a brother",
      "a cousin"
     ]
    },
    {
     "q": "How did the writer get from the airport to the city?",
     "o": [
      "by bus",
      "by taxi",
      "by train"
     ]
    },
    {
     "q": "What was in the bag?",
     "o": [
      "a dress",
      "green pyjamas",
      "a present for Peter"
     ]
    },
    {
     "q": "What did the writer wear at night?",
     "o": [
      "pyjamas",
      "a coat",
      "a shirt"
     ]
    },
    {
     "q": "What was on the card?",
     "o": [
      "an address",
      "a photo",
      "a phone number"
     ]
    },
    {
     "q": "What is Clara's job?",
     "o": [
      "She cooks.",
      "She works in a café.",
      "She sings."
     ]
    },
    {
     "q": "Where did Clara and the writer meet?",
     "o": [
      "at the concert",
      "at the airport",
      "in a café"
     ]
    },
    {
     "q": "What did Clara give the writer?",
     "o": [
      "sweets",
      "a book",
      "tickets"
     ]
    },
    {
     "q": "What is on the writer's bag now?",
     "o": [
      "something green",
      "a card",
      "something red"
     ]
    },
    {
     "q": "What do we learn at the end?",
     "o": [
      "Peter has lost his bag.",
      "The writer is a singer now.",
      "Peter and Clara are together."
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
   "task": "You have taken the wrong bag at the airport. You have found an e-mail address in it. Write an e-mail to the owner. Write about:\n- who you are and what happened\n- what your own bag looks like\n- where and when you can meet"
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 18,
   "title": "Írás 2 – üzenet",
   "min": 45,
   "max": 60,
   "task": "You are staying with your friend Peter. He is at work. Write a note to him. Write about:\n- where you are going\n- when you are coming back\n- what you would like to do in the evening"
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
     "Man",
     "Hello, this is the Blue Lake Hotel. Can I help you?"
    ],
    [
     "Woman",
     "Good afternoon. I'd like to book a room, please."
    ],
    [
     "Man",
     "When would you like to come?"
    ],
    [
     "Woman",
     "From the tenth to the fourteenth of July."
    ],
    [
     "Man",
     "So that's four nights. For how many people?"
    ],
    [
     "Woman",
     "For two adults and one child. My daughter's six."
    ],
    [
     "Man",
     "One moment, please. Yes, we've got a nice room on the ground floor. It has a big bed and a small one."
    ],
    [
     "Woman",
     "Can we see the lake from the window?"
    ],
    [
     "Man",
     "No, I'm sorry. You can see the garden from there. The rooms with a lake view are all full."
    ],
    [
     "Woman",
     "That's all right. How much is it?"
    ],
    [
     "Man",
     "It's ninety pounds a night, with breakfast."
    ],
    [
     "Woman",
     "Good. Is there a swimming pool?"
    ],
    [
     "Man",
     "No, but you can swim in the lake. It's very clean, and we've got a small beach."
    ],
    [
     "Woman",
     "Lovely! Can we also have dinner at the hotel?"
    ],
    [
     "Man",
     "Yes, every evening from six to nine, but not on Mondays. The restaurant's closed then."
    ],
    [
     "Woman",
     "My husband doesn't eat meat. Is that a problem?"
    ],
    [
     "Man",
     "Not at all. Our cook makes very good vegetable dishes."
    ],
    [
     "Woman",
     "Great. How can we get there from the station?"
    ],
    [
     "Man",
     "You can take bus number four. Or I can pick you up. When does your train arrive?"
    ],
    [
     "Woman",
     "At ten past three."
    ],
    [
     "Man",
     "Then I'll be there with a yellow car."
    ],
    [
     "Woman",
     "That's very kind of you! Oh, one more question. Can we bring our dog?"
    ],
    [
     "Man",
     "Is he big?"
    ],
    [
     "Woman",
     "No, he's very small, and he's very old."
    ],
    [
     "Man",
     "Then he's welcome. What's your name, please?"
    ],
    [
     "Woman",
     "Sandra Bell. B, E, double L."
    ],
    [
     "Man",
     "Thank you, Mrs Bell. See you in July!"
    ]
   ],
   "items": [
    {
     "q": "How many nights does the woman want to stay?",
     "o": [
      "two",
      "four",
      "fourteen"
     ]
    },
    {
     "q": "How old is her daughter?",
     "o": [
      "six",
      "four",
      "nine"
     ]
    },
    {
     "q": "What can they see from their room?",
     "o": [
      "the lake",
      "the car park",
      "the garden"
     ]
    },
    {
     "q": "How much is the room for one night?",
     "o": [
      "40 pounds",
      "19 pounds",
      "90 pounds"
     ]
    },
    {
     "q": "Where can they swim?",
     "o": [
      "in a pool",
      "in the sea",
      "in the lake"
     ]
    },
    {
     "q": "When is the restaurant closed?",
     "o": [
      "every evening",
      "on Mondays",
      "on Sundays"
     ]
    },
    {
     "q": "What does her husband not eat?",
     "o": [
      "meat",
      "vegetables",
      "fish"
     ]
    },
    {
     "q": "How will they get from the station to the hotel?",
     "o": [
      "by car",
      "on foot",
      "by bus"
     ]
    },
    {
     "q": "What time does the train arrive?",
     "o": [
      "at 2.50",
      "at 10.03",
      "at 3.10"
     ]
    },
    {
     "q": "Who else is coming?",
     "o": [
      "a friend",
      "a dog",
      "a grandmother"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – rádióműsor, jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Hello, and welcome to \"Easy Cooking\" on Radio Six. My name is Robert. Today I'm going to make vegetable soup with you. It's cheap, it's healthy, and everybody can make it."
    ],
    [
     "Speaker",
     "You need four carrots, two potatoes, an onion and some beans. You can also use other vegetables. Look in your fridge! You need one litre of water, some salt and a spoon of butter."
    ],
    [
     "Speaker",
     "First wash the vegetables and cut them into small pieces. Please be careful with the knife! Then put the butter into a big pot. Cook the onion in it for five minutes. After that, put in the carrots and the potatoes."
    ],
    [
     "Speaker",
     "Now add the water and the salt. The soup has to cook for twenty-five minutes. You can read a book or call your mother. At the end, put in the beans."
    ],
    [
     "Speaker",
     "I like this soup with cheese, but my wife eats it with an egg. Our son doesn't like carrots, so he gives them to our rabbit."
    ],
    [
     "Speaker",
     "The soup is for four people. If you are alone, you can eat it again the next day. It's even better then!"
    ],
    [
     "Speaker",
     "You can find this recipe on our website. Next Wednesday I'm going to make a chocolate cake. You only need five things for it. Please write to me if you've got a good recipe. The best one wins a cookbook. Goodbye, and enjoy your soup!"
    ]
   ],
   "items": [
    {
     "q": "What is Robert going to make today?"
    },
    {
     "q": "How many carrots do you need?"
    },
    {
     "q": "How much water do you need?"
    },
    {
     "q": "What do you have to put into the pot first?"
    },
    {
     "q": "How long does the soup have to cook?"
    },
    {
     "q": "What do you put in at the end?"
    },
    {
     "q": "What does Robert's wife eat with the soup?"
    },
    {
     "q": "Which animal eats the son's carrots?"
    },
    {
     "q": "What is Robert going to make next Wednesday?"
    },
    {
     "q": "What can you win?"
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
    "Tell me about your home. How many rooms are there?",
    "What is the weather like today? What weather do you like?",
    "What did you do last summer?",
    "Look at a picture of an airport. What can you see?",
    "You want to book a hotel room. I work at the hotel. Phone me."
   ]
  }
 ]
};
