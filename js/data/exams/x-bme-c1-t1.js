// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-bme-c1-t1",
 "exam": "BME",
 "level": "C1",
 "set": 1,
 "full": true,
 "minutes": 235,
 "title": "BME C1 – 1. próbavizsga",
 "intro": "Teljes hosszúságú próbavizsga: az olvasás 1829 szó és 30 kérdés, a hallás 1303 szó és 20 kérdés.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 25,
   "title": "Reading 1 – állítások és bekezdések",
   "instructions": "Melyik bekezdésre igaz az állítás? Egy betűt többször is használhatsz.",
   "text": "The things we leave on trains\n\nA. In a windowless hall beneath the main station in Zurich, fifty thousand objects a year wait for somebody to miss them. Umbrellas take up a wall of their own. There are crutches, which raises the question of how their owners got off the train, and there is a drawer for single gloves, sorted by colour. Urs Kämpf, who has been in charge of the place for eighteen years, does not regard it as a collection of rubbish. To him it is the most honest museum in the country. Nobody has chosen what is exhibited here, nobody has arranged it so as to make a good impression, and it is renewed every morning at six, when the first trolley comes down from the platforms and he gets out his reading glasses.\n\nB. About half of all the objects are returned, and with wallets the figure is considerably higher. This is less a matter of virtue than of organisation. Whoever finds something can hand it in to any member of staff, and within a few hours it has been given a number and a description. It is in the description that the art lies. \"Black bag\" is useless, there are two hundred of them. Kämpf trains his people to look for what the owner would mention first: the broken zip, the smell of peppermint, the badge of a rowing club. On the telephone, his staff never say what they have in front of them. They ask, and then they keep quiet. Swindlers, he says, always begin with the price. Owners begin with the scratch.\n\nC. Not everything can be put on a shelf. Over the years, the office has taken in a tortoise, a wedding cake and an urn. The tortoise was collected within the hour by a boy who had been crying so hard that he had been unable to state his own name. The cake was a legal problem, since perishable goods must be destroyed after a day. Kämpf interpreted the regulation in his own way, and the staff were rather quiet that afternoon. The urn remained for eleven months. It contained the ashes of a man whose name was engraved on it, and every letter to the family came back. In the end Kämpf took a day off and buried it himself, in the village in which the man had been born. No regulation covered that, so he did not mention it in the files.\n\nD. After three months, whatever has not been claimed is sold. There used to be public auctions in the station hall, noisy affairs with regular customers who bid for suitcases without knowing what was inside. They were given up because of a single incident. A woman had bought a case for forty francs, opened it in front of everybody and held up somebody's love letters. The whole hall laughed. Kämpf was standing at the back, and he found that he could not. Today a dealer takes the goods, and everything personal is removed beforehand and shredded. It brings in less money. He had to justify that to his superiors, and he did so in two sentences, of which he will reveal only that one was not polite.\n\nE. Statistically speaking, we have become more careless and less attached to things at the same time. The number of objects handed in has risen by a third since the turn of the century, whereas the number of enquiries has fallen. When someone lost an umbrella thirty years ago, they came round, described it, and were happy to see it again. Now they order a new one before the train has reached the terminus. The exception is the telephone. Ninety of them are handed in on an average day. People who have lost one arrive out of breath, sometimes with tears in their eyes, and Kämpf has noticed that they never say that they have lost a telephone. They say that they have lost everything.\n\nF. He himself is said never to have left anything behind, and he would like to put this right. On the day on which he was appointed, he was so nervous that he forgot his briefcase on the number eleven tram. It was brought to him the following week by a pensioner, who refused a reward and gave him a piece of advice instead: one should always write one's address on the inside, and a kind word next to it. Kämpf has stuck to that. When he retires in the autumn, he is going to spend three months travelling through Europe by rail. His colleagues have a bet on what will turn up first. He has heard about it, and he has asked them to put ten francs on his hat for him.",
   "bank": [
    [
     "A",
     "Paragraph A"
    ],
    [
     "B",
     "Paragraph B"
    ],
    [
     "C",
     "Paragraph C"
    ],
    [
     "D",
     "Paragraph D"
    ],
    [
     "E",
     "Paragraph E"
    ],
    [
     "F",
     "Paragraph F"
    ]
   ],
   "items": [
    {
     "q": "Money was given up for the sake of people's privacy."
    },
    {
     "q": "One kind of object is missed more than any other."
    },
    {
     "q": "The boss acted outside the rules out of respect for a stranger."
    },
    {
     "q": "A detail can prove who the rightful owner is."
    },
    {
     "q": "Somebody's reputation is not quite correct."
    },
    {
     "q": "The objects give a true picture because nobody has selected them."
    },
    {
     "q": "Attitudes to possessions have changed over the decades."
    },
    {
     "q": "The staff probably ate something they should have thrown away."
    },
    {
     "q": "People at work are expecting something to happen during a journey."
    },
    {
     "q": "Listening is more important than giving information."
    }
   ]
  },
  {
   "id": "r2",
   "skill": "reading",
   "kind": "gap",
   "minutes": 30,
   "title": "Reading – rövid válaszok",
   "instructions": "Olvasd el a szöveget, és válaszolj a kérdésekre. Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.",
   "text": "The man who bet against himself\n\nIn the spring of 1990, three American economists were invited to dinner by a fourth. There was a bowl of cashew nuts on the table, and they kept reaching into it. After a while the host took the bowl and carried it into the kitchen, since he was afraid that nobody would be hungry when the meal was served. When he came back, his guests thanked him, and then, being economists, they began to argue. According to everything that they taught at their universities, they should not have been grateful. More choice is always better than less. Anyone who does not want any more nuts can simply stop eating them. And yet all of them were relieved.\n\nThe story has been told many times, and Richard Thaler, the host, dates it differently depending on the occasion. It marks the beginning of an idea for which he was later to receive the Nobel Prize. There are, he concluded, two people living in each of us, a planner and a doer. The planner sets the alarm for six. The doer switches it off. The planner knows that the other one is coming, and if he is clever, he takes precautions.\n\nSuch precautions are as old as literature. Odysseus wanted to hear the song of the Sirens, and he knew that it would drive him to his death, so he had himself tied to the mast and forbade his men to listen to him, whatever he might shout. Victor Hugo is said to have given all his clothes to his servant, with instructions not to return them until the chapter was finished. He is supposed to have written a good part of a novel wrapped in a grey shawl. These days there are alarm clocks that roll under the bed, and safes for biscuits with a time lock.\n\nOne of the most effective methods was tested on a bank's customers in the Philippines. They were offered a savings account from which they would not be able to withdraw any money before a date that they had fixed themselves. It paid no more interest than an ordinary one. From a purely economic point of view, it was an inferior product, and nobody in his right mind should have wanted it. More than a quarter of those who had been asked signed the contract. A year later, their savings had grown by four fifths compared with those of the others. It was mostly women who had opted for it, and when they were questioned about it, many of them said that it was not themselves whom they needed to protect the money from. It was their relatives.\n\nA website founded by professors at Yale goes a step further. One sets oneself a goal, to give up smoking, say, or to finish a thesis, names a referee and deposits a sum of money. If one fails, the money is lost. Users can choose where it goes, and the founders noticed early on that a good cause is not much of a threat. A person who donates a hundred dollars to a children's hospital through his own weakness feels almost noble. Consequently, one can now choose an organisation that one cannot stand. Supporters of a football club, for example, commit themselves to paying their arch rivals. The success rate of those who do this is more than twice as high as that of people who risk nothing.\n\nIt has to be said that the method has its limits. A promise that costs nothing is worthless, but one that costs too much leads people to cheat. A lawyer in Boston had undertaken to pay ten thousand dollars if he ate dessert before Christmas. In November he redefined cheesecake as cheese. His referee, who was his wife, accepted this, and he lost a certain amount of respect at home, he writes, which hurt him more than the money would have done.\n\nThaler himself has always been cautious about giving advice. When he won the prize in 2017, journalists wanted to know how he intended to spend the million. \"As irrationally as possible,\" he replied. What he does recommend is modest. One should not rely on having more willpower tomorrow than today, for tomorrow is only today in a different shirt. It is easier to move the bowl than to change the person. In his own kitchen, he adds, the nuts are kept on the top shelf, and there is a ladder in the cellar.",
   "items": [
    {
     "q": "What did the host do that pleased his guests?"
    },
    {
     "q": "What are the two people in each of us called?"
    },
    {
     "q": "What was Odysseus tied to?"
    },
    {
     "q": "What did Victor Hugo hand over to his servant?"
    },
    {
     "q": "Who decided how long the money in the Philippines could not be touched?"
    },
    {
     "q": "From whom did many women want to protect their savings?"
    },
    {
     "q": "Why is a children's hospital not a suitable choice for the money?"
    },
    {
     "q": "What did the lawyer promise not to eat?"
    },
    {
     "q": "Who was the lawyer's referee?"
    },
    {
     "q": "What does Thaler consider easier than changing a person?"
    }
   ]
  },
  {
   "id": "r3",
   "skill": "reading",
   "kind": "gap",
   "minutes": 15,
   "title": "Reading – szövegkiegészítés",
   "instructions": "Minden helyre pontosan egy szót írj.",
   "text": "The return of the night\n\nFor most of human history, darkness was simply [1] came after the day. People went to bed, told stories or fell in love, and nobody would have thought [2] protecting it. Today more than eighty per cent of the world's population live under a sky that is never completely dark, and one child in three has [3] seen the Milky Way.\n\nIt is [4] only the astronomers who are complaining. Newly hatched turtles, which ought to crawl towards the brightest spot on the horizon, that is, the sea, end [5] in hotel car parks. Trees next to street lamps keep their leaves for weeks longer [6] others do. In human beings, light at night suppresses a hormone without [7] we sleep badly.\n\nUnlike most environmental problems, this one could be solved overnight, in the literal sense of the word. [8] you switch off a lamp, the pollution is gone, and it leaves nothing behind. Some towns have made a start. In France, shop windows have to be dark by one o'clock in the morning. Elsewhere, lamps have been installed that only light up when somebody is walking [9].\n\nResistance comes chiefly from those who feel unsafe in the dark, and their fears have to be taken seriously, [10] though most studies have found no connection between lighting and crime. A burglar, too, needs to see what he is doing. The mayor of a small town in Hesse, which has been switching off its lamps at eleven for years, was asked whether there had been any complaints. There had been one, he said. A lady had wanted to know who was responsible for all those stars.",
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
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 60,
   "title": "Writing 1 – esszé",
   "min": 250,
   "max": 300,
   "task": "Write an essay on the following topic: \"Do we need rules and prohibitions in order to live sensibly, or is it enough to rely on people's judgement?\" In your essay:\n– explain what the question is about,\n– give arguments for both points of view,\n– use at least two concrete examples, for instance from health, traffic or the environment,\n– state your own opinion clearly."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 40,
   "title": "Writing 2 – hivatalos e-mail",
   "min": 120,
   "max": 140,
   "task": "You left a bag on a train three days ago. The lost property office has written that it has \"a similar one\", but that you must prove that it is yours, and that there is a fee of thirty euros. Write a formal e-mail. In your e-mail:\n– refer to the message,\n– describe the bag and its contents in detail,\n– ask about the fee and politely question it,\n– arrange how you will get the bag."
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "gap",
   "minutes": 22,
   "title": "Listening 1 – jegyzet",
   "instructions": "Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.",
   "script": [
    [
     "Speaker",
     "Good morning, ladies and gentlemen. My name's Leonora Fitch, and I manage a cemetery. It's the largest in the city, a hundred and fourteen hectares, and I'd like to convince you in the next few minutes that it's a very lively place."
    ],
    [
     "Speaker",
     "Let me start with the figures. We've got some four hundred thousand graves, nine thousand trees and forty-one employees. Eleven of these are gardeners. What visitors don't know is that we've also got the highest density of birds in the whole city. Seventy-four species have been counted. There's a pair of eagle owls living in the chapel tower. The reason's simple. We've got old trees, we've got water, and nobody plays football. For an animal, a cemetery's an extremely well-behaved forest."
    ],
    [
     "Speaker",
     "The most urgent question at present is space, but not in the way that you'd expect. We've got too much of it. In the past, nearly everybody was buried in a coffin. Today, seven out of ten are cremated, and an urn takes up very little room. So there are empty areas between the graves, like missing teeth, and every one of them has to be mown. What are we to do with them? My predecessor wanted to sell a strip to the hospital next door for a car park. The idea was dropped when somebody asked where exactly the patients would then be looking out on."
    ],
    [
     "Speaker",
     "We took a different path. Six years ago we opened a café in the old gatehouse. You can't imagine the letters that I received. Eating cake among the dead! What the writers didn't know was who was going to sit there. They're mostly widowers. A widow talks to her neighbour at the next grave, they water the flowers, they exchange cuttings. A man stands there for four minutes with his hat in his hand and goes home again. Now he goes to the café. There's a large table, and we've deliberately not put up any small ones. We've had two weddings since then."
    ],
    [
     "Speaker",
     "On the eastern side, where there've been no burials for thirty years, there are beehives now. The honey's sold at the gate. I wouldn't have dared to do it on my own initiative, but a school class had suggested it. We argued for a long time about what to write on the label. The children's proposal was \"Honey from the Other Side\". It's sold out every August."
    ],
    [
     "Speaker",
     "Not everything's changed for the better, and I don't want to hide that from you. The number of funerals at which nobody turns up has doubled in ten years. The city pays for them, and it's quick. I found that hard to bear. Since last year there've been volunteers, twenty-six of them. Whenever there's a funeral like that, at least two of them go. One reads out the name and says one sentence about the person. We do some research beforehand, we ask the caretaker or the postman. Last week it was a man who'd fed the same dog every day, though it didn't belong to him. It's not much. But it was a sentence."
    ],
    [
     "Speaker",
     "If you'd like to visit us, we're open until sunset. Guided tours take place on the first Sunday of the month, and there's one by torchlight in October for the owls. Dogs are welcome as long as they're on a lead. The only thing I'd ask you not to do is jog between ten and two, on account of the ceremonies. Before that, by all means. The dead have never complained."
    ]
   ],
   "items": [
    {
     "q": "Leonora describes the cemetery as a very ___ place."
    },
    {
     "q": "The cemetery has more ___ than any other part of the city."
    },
    {
     "q": "There are empty areas because most people are now ___."
    },
    {
     "q": "The idea of selling land for a ___ was given up."
    },
    {
     "q": "The café in the gatehouse is used mainly by ___."
    },
    {
     "q": "In the café there is only one ___ table."
    },
    {
     "q": "The idea of keeping bees came from a ___."
    },
    {
     "q": "The number of funerals without any ___ has doubled."
    },
    {
     "q": "At such funerals a volunteer says one ___ about the dead person."
    },
    {
     "q": "People are asked not to ___ between ten and two."
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "choice",
   "minutes": 23,
   "title": "Listening 2 – interjú",
   "instructions": "Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.",
   "script": [
    [
     "Presenter",
     "My guest is a man whom you've all heard and none of you knows. Barnaby Crewe is the voice on the underground, \"Mind the doors, please,\" and he's been telling us where to get off for seventeen years. Barnaby, do people recognise you?"
    ],
    [
     "Barnaby",
     "Not my face. But if I order a coffee, somebody behind me in the queue takes a step back from the door. It's a reflex. I once said \"please\" in a lift, and three people breathed in."
    ],
    [
     "Presenter",
     "How does one become the voice of an underground railway?"
    ],
    [
     "Barnaby",
     "By having a cold. I was an actor, and not a very busy one. There was an audition with two hundred people, and I had such a sore throat that I couldn't do any acting. I just read it out. Afterwards they told me that all the others had tried to make something of it. One of them had wept at \"Terminal station\". They were looking for someone who didn't want anything from the passengers."
    ],
    [
     "Presenter",
     "That sounds easy."
    ],
    [
     "Barnaby",
     "It took eleven days. Two hundred and seventy stations, each of them twice, once with the voice going up, in case the sentence goes on, and once with the voice going down. If you mix them up, people are left hanging in mid-air. And I wasn't to sound cheerful. The psychologists were very strict about that. Imagine that you've just lost your job, you're standing there at half past eight in the evening, and somebody shouts at you in high spirits, \"Next stop, Paradise Street!\" You'd want to strangle him. I was to sound like someone who knows the way and is on your side."
    ],
    [
     "Presenter",
     "Have there been complaints?"
    ],
    [
     "Barnaby",
     "Oh yes, I get a bundle of letters every quarter. My favourite's from a gentleman who claimed that I pronounced his station with contempt. I went and listened to it. He was right! I'd had to change trains there every morning as a schoolboy, in the rain. I recorded it again, and he wrote back that he now felt at home."
    ],
    [
     "Presenter",
     "There's a story that you once changed an announcement for a single person."
    ],
    [
     "Barnaby",
     "It wasn't my idea, and I'm reluctant to take the credit. Before me, somebody else had done it, a man called Edmund Lisle. When the system was renewed, his voice was replaced by mine, and he'd died by then. A few weeks later the staff at Harbour Bridge noticed an old lady who was sitting on the platform and letting one train after another go by. It was his widow. She'd been coming there every day in order to hear him, and now there was a stranger speaking. I was the stranger."
    ],
    [
     "Presenter",
     "And what did you do?"
    ],
    [
     "Barnaby",
     "I rang the management and asked them to throw me out, at that one station. They told me that it was technically impossible. The next day an engineer who'd been listening in rang back. It would take him a night, he said, if nobody asked any questions. So at Harbour Bridge it's still Edmund who says \"Mind the gap\". Most passengers don't notice. It's the only station where I take my hat off."
    ],
    [
     "Presenter",
     "It's now possible to produce voices artificially. Have you been replaced already?"
    ],
    [
     "Barnaby",
     "Half and half. They've got my voice in a computer, and new stations are put together from my syllables. I was asked, and I was paid for it, I can't complain. The first time I heard it, though, I was standing on the platform at a station that hadn't existed when I was recorded, and I heard myself say its name. I knew for certain that I'd never uttered it. I had to sit down."
    ],
    [
     "Presenter",
     "Does it do the job as well as you?"
    ],
    [
     "Barnaby",
     "It makes no mistakes, that's true. But I've asked them to leave one in for me. At Wendover Lane you can hear me swallow, just before the name. It was the last one on the eleventh day, half past nine at night. A little girl wrote to me that she always waits for it. She says that that's how she knows there's somebody there."
    ],
    [
     "Presenter",
     "Do you use the underground yourself?"
    ],
    [
     "Barnaby",
     "I go by bicycle. I spend all day telling people what to do, in a manner of speaking. In my free time I'd like to get off wherever I please."
    ]
   ],
   "items": [
    {
     "q": "How do strangers react to Barnaby?",
     "o": [
      "They ask him for the way.",
      "They recognise his face from the theatre.",
      "They respond to his voice without thinking."
     ]
    },
    {
     "q": "Why was he chosen?",
     "o": [
      "He knew all the stations.",
      "He read the text without trying to impress.",
      "He had the most experience as an actor."
     ]
    },
    {
     "q": "Why was each station recorded twice?",
     "o": [
      "There were trains in both directions.",
      "The first recording might get lost.",
      "The voice depends on whether something follows."
     ]
    },
    {
     "q": "What did the psychologists not want?",
     "o": [
      "that he spoke too slowly",
      "that he sounded too happy",
      "that he sounded too serious"
     ]
    },
    {
     "q": "What was the reason for the \"contempt\" in his voice?",
     "o": [
      "a mistake by the technician",
      "an argument with a passenger",
      "a memory from his schooldays"
     ]
    },
    {
     "q": "Why was the old lady sitting on the platform?",
     "o": [
      "She had lost her way.",
      "She wanted to hear her husband's voice.",
      "She was waiting for a certain train."
     ]
    },
    {
     "q": "Who solved the problem at Harbour Bridge?",
     "o": [
      "the management of the railway",
      "an engineer who acted unofficially",
      "Barnaby himself"
     ]
    },
    {
     "q": "How did Barnaby feel when he heard the artificial version for the first time?",
     "o": [
      "angry about the payment",
      "proud",
      "shaken"
     ]
    },
    {
     "q": "What does the little girl like about Wendover Lane?",
     "o": [
      "the unusual name",
      "the way he says goodbye",
      "a sign that a real person is speaking"
     ]
    },
    {
     "q": "How does he explain that he goes by bicycle?",
     "o": [
      "He does it for his health.",
      "He finds the underground too crowded.",
      "He does not want to be told where to go."
     ]
    }
   ]
  },
  {
   "id": "s",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 20,
   "title": "Speaking – szóbeli gyakorlás",
   "instructions": "Válaszolj hangosan, egész mondatokban.",
   "prompts": [
    "Beszélgetés: Tell me about something that you have lost. Did you get it back? What does losing things tell us about ourselves?",
    "Beszélgetés: How do you deal with your own weaknesses? Do you use any tricks?",
    "Beszélgetés: Which voices or sounds belong to the place where you live?",
    "Vita: \"Cities should be dark after midnight.\" Argue for or against, and respond to the examiner's objections.",
    "Képleírás: Imagine a picture of an old lady on a bench on an underground platform; a train is leaving without her. Describe it, and say what the story behind it might be.",
    "Szituáció: You work at a lost property office. Somebody claims a valuable watch, but you are not convinced that it is theirs. Handle the conversation politely."
   ]
  }
 ]
};
