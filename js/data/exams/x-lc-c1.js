// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-lc-c1",
 "exam": "LanguageCert",
 "level": "C1",
 "minutes": 170,
 "title": "LanguageCert C1 – rövid próba",
 "intro": "Hallás, két olvasás, hivatalos és hosszabb írásfeladat, szóbeli gyakorlás, C1 (Expert) szinten.",
 "parts": [
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 15,
   "title": "Listening – vita a munka jövőjéről",
   "instructions": "Két szakértő vitatkozik a mesterséges intelligenciáról a munkahelyeken. Válaszd ki a helyes választ.",
   "script": [
    [
     "Host",
     "Joining me are Dr Ruth Ellis, an economist, and Marcus Webb, who runs a recruitment agency. Ruth, should office workers be worried about automation?"
    ],
    [
     "Ruth",
     "Worried is the wrong word, I think. History suggests that technology rarely destroys work altogether; it reshapes it. What tends to disappear are tasks rather than entire professions. The difficulty is that the transition is uneven, and the people whose tasks vanish are not always the ones who benefit from the new ones."
    ],
    [
     "Marcus",
     "I would go further than that. In my sector we are already seeing employers advertise for fewer junior positions, because the routine work that used to train young people is now done by software. My concern is less about unemployment than about how people will gain experience in the first place."
    ],
    [
     "Host",
     "That is an interesting point. Ruth, is that a problem economists have anticipated?"
    ],
    [
     "Ruth",
     "Frankly, not enough. We have tended to measure jobs in terms of numbers, not in terms of career ladders. If the bottom rungs are removed, you may have plenty of senior vacancies and nobody qualified to fill them in ten years' time."
    ],
    [
     "Marcus",
     "Which is why I keep telling companies that apprenticeships are not a charitable gesture. They are an investment in their own future workforce."
    ],
    [
     "Host",
     "So what should governments be doing?"
    ],
    [
     "Ruth",
     "Rather than trying to slow the technology down, which seldom works, they should make retraining genuinely accessible – affordable, flexible, and recognised by employers. At the moment, adult education is too often an afterthought."
    ]
   ],
   "items": [
    {
     "q": "What is Ruth's view of automation?",
     "o": [
      "It will eliminate most office professions.",
      "It mainly changes the content of jobs.",
      "It benefits everyone equally."
     ]
    },
    {
     "q": "What is Marcus most concerned about?",
     "o": [
      "Rising unemployment among older workers.",
      "Young people losing opportunities to learn on the job.",
      "Software being too expensive for small firms."
     ]
    },
    {
     "q": "Ruth admits that economists have…",
     "o": [
      "overestimated the speed of change.",
      "focused too much on the number of jobs.",
      "ignored senior positions."
     ]
    },
    {
     "q": "How does Marcus describe apprenticeships?",
     "o": [
      "As a form of charity.",
      "As a long-term benefit for companies.",
      "As an outdated system."
     ]
    },
    {
     "q": "What does Ruth recommend to governments?",
     "o": [
      "Slowing down new technology.",
      "Making retraining easier and more valued.",
      "Reducing adult education budgets."
     ]
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 25,
   "title": "Reading – hiányzó mondatok",
   "instructions": "Hat mondatból öt illik a szöveg hiányaiba. Melyik hova?",
   "text": "The quiet revolution of the public library\n\nFew institutions have been declared dead as often as the public library. When the internet made information freely available, commentators predicted that libraries would become little more than museums of paper. [1]\n\nWhat happened instead is that libraries quietly reinvented themselves. Many now lend not only books but tools, musical instruments and even fishing rods. [2] In some cities, the library is the only indoor public space where nobody expects you to buy anything.\n\nThis last point is more significant than it may appear. [3] For a teenager with nowhere quiet to study, an elderly person living alone, or a newly arrived family who need help with forms, the library offers something that is increasingly rare: time and space without a price tag.\n\nLibrarians themselves have had to acquire a remarkable range of skills. [4] It is not unusual for the same person to run a coding club in the morning and help someone apply for a job in the afternoon.\n\nNone of this has made libraries immune to budget cuts, and many have reduced their opening hours or closed altogether. [5] The real question, then, is not whether we need libraries, but whether we are prepared to pay for what they have become.",
   "bank": [
    [
     "A",
     "Others host language cafes, job clubs and workshops on everything from tax returns to 3D printing."
    ],
    [
     "B",
     "Yet where they survive, visitor numbers have often risen rather than fallen."
    ],
    [
     "C",
     "Shops and cafes, after all, are welcoming only as long as you are a customer."
    ],
    [
     "D",
     "Some even suggested that the buildings should be sold off and the money spent elsewhere."
    ],
    [
     "E",
     "Cataloguing books is now only a small part of a job that increasingly resembles social work."
    ],
    [
     "F",
     "E-books have since replaced printed books almost entirely."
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
   "id": "r2",
   "skill": "reading",
   "kind": "pick",
   "minutes": 20,
   "title": "Reading – négy vélemény",
   "instructions": "Négy szakértő ír a négynapos munkahétről. Melyikükre (A–D) igaz az állítás?",
   "text": "A – A business owner\nWe moved to a four-day week two years ago, and productivity has not suffered at all. If anything, meetings have become shorter and more focused, because everyone knows time is limited. I will not pretend it suits every industry, though.\n\nB – A health researcher\nThe benefits for wellbeing are well documented: less stress, better sleep, more time for family. My reservation is that some firms simply squeeze five days of work into four, which can leave employees more exhausted than before.\n\nC – A trade union representative\nFor us, the key issue is fairness. A four-day week must not become a privilege reserved for office staff while nurses, drivers and shop workers carry on as before. Any national policy has to address that.\n\nD – An economist\nThe evidence so far comes mostly from voluntary trials, in which companies that expected to succeed chose to take part. That makes the results encouraging but hardly conclusive. We need larger, more representative studies.",
   "bank": [
    [
     "A",
     "A – business owner"
    ],
    [
     "B",
     "B – health researcher"
    ],
    [
     "C",
     "C – union representative"
    ],
    [
     "D",
     "D – economist"
    ]
   ],
   "items": [
    {
     "q": "questions whether existing results can be generalised."
    },
    {
     "q": "warns that the change could make some workers more tired."
    },
    {
     "q": "speaks from first-hand experience of introducing the change."
    },
    {
     "q": "is concerned that some groups of workers may be left out."
    },
    {
     "q": "mentions an unexpected improvement in how people work together."
    },
    {
     "q": "calls for further research."
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 35,
   "min": 150,
   "max": 200,
   "title": "Writing 1 – hivatalos levél",
   "task": "Your local council has announced plans to close the town's only public swimming pool to save money. Write a letter to the council. Explain why the pool is important to the community, challenge the council's reasoning, and propose at least one practical alternative that would reduce costs."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 50,
   "min": 250,
   "max": 300,
   "title": "Writing 2 – esszé",
   "task": "Write an essay for an international magazine: \"Should universities be free for everyone?\" Discuss the arguments on both sides and give your own reasoned opinion."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "What has been the most significant change in your life in the last five years?",
    "To what extent do you think social media shapes people's opinions?",
    "A colleague has asked you to take over a project you have no time for. Respond diplomatically.",
    "Talk for two minutes: \"The best way to learn something is to teach it.\" Do you agree?",
    "How might the way we travel change in the next twenty years?"
   ]
  }
 ],
 "short": true
};
