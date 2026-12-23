// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-cae-c1",
 "exam": "Cambridge",
 "level": "C1",
 "minutes": 200,
 "title": "Cambridge C1 Advanced – rövid próba",
 "intro": "A Use of English négy feladattípusa, egy olvasás, egy hallás, esszé és szóbeli gyakorlás, C1 szinten.",
 "parts": [
  {
   "id": "u1",
   "skill": "use",
   "kind": "choice",
   "minutes": 12,
   "title": "Use of English 1 – feleletválasztós szövegkiegészítés",
   "instructions": "Válaszd ki a mondatba illő szót (A–D).",
   "items": [
    {
     "q": "The new policy has ___ a great deal of criticism from teachers.",
     "o": [
      "drawn",
      "pulled",
      "taken",
      "brought"
     ]
    },
    {
     "q": "She was ___ aware of the risks involved.",
     "o": [
      "wholly",
      "fully",
      "utterly",
      "entirely"
     ]
    },
    {
     "q": "The negotiations came to a ___ when neither side would compromise.",
     "o": [
      "standstill",
      "standpoint",
      "standby",
      "stand-off"
     ]
    },
    {
     "q": "His argument does not ___ up to close examination.",
     "o": [
      "hold",
      "stand",
      "keep",
      "bear"
     ]
    },
    {
     "q": "The company is on the ___ of bankruptcy.",
     "o": [
      "edge",
      "verge",
      "border",
      "rim"
     ]
    },
    {
     "q": "I have no ___ of resigning, whatever happens.",
     "o": [
      "purpose",
      "aim",
      "intention",
      "plan"
     ]
    },
    {
     "q": "The film failed to ___ up to expectations.",
     "o": [
      "live",
      "come",
      "catch",
      "make"
     ]
    },
    {
     "q": "He was ___ with a difficult decision.",
     "o": [
      "confronted",
      "opposed",
      "challenged",
      "encountered"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "skill": "use",
   "kind": "gap",
   "minutes": 12,
   "title": "Use of English 2 – nyitott szövegkiegészítés",
   "instructions": "Írj EGY szót minden hiányba.",
   "items": [
    {
     "q": "___ as it may seem, the plan actually worked."
    },
    {
     "q": "On no ___ should you open this door."
    },
    {
     "q": "He talks as ___ he knew everything."
    },
    {
     "q": "The house is in need ___ urgent repair."
    },
    {
     "q": "There is no point ___ arguing about it now."
    },
    {
     "q": "___ you need any help, just call me."
    },
    {
     "q": "She would rather you ___ not tell anyone."
    },
    {
     "q": "The results were far ___ impressive than we had hoped."
    }
   ]
  },
  {
   "id": "u3",
   "skill": "use",
   "kind": "gap",
   "minutes": 12,
   "title": "Use of English 3 – szóképzés",
   "instructions": "A zárójelben lévő szóból képezd a mondatba illő alakot.",
   "items": [
    {
     "q": "The museum's collection is of enormous historical ___. (SIGNIFY)"
    },
    {
     "q": "Her explanation was clear and ___. (CONVINCE)"
    },
    {
     "q": "The proposal was approved ___ – not a single member voted against it. (UNANIMOUS)"
    },
    {
     "q": "There has been widespread ___ with the government. (SATISFY)"
    },
    {
     "q": "The ___ of the two companies was announced today. (MERGE)"
    },
    {
     "q": "His comments were completely ___ to the discussion. (RELEVANT)"
    },
    {
     "q": "The town is famous for its ___ hospitality. (LEGEND)"
    },
    {
     "q": "We were impressed by the ___ of her research. (THOROUGH)"
    }
   ]
  },
  {
   "id": "u4",
   "skill": "use",
   "kind": "gap",
   "minutes": 15,
   "title": "Use of English 4 – átalakítás kulcsszóval",
   "instructions": "Fejezd be a második mondatot úgy, hogy ugyanazt jelentse. Használd a NAGYBETŰS szót, ne változtasd meg, és 3–6 szót írj.",
   "items": [
    {
     "q": "I didn't realise how difficult the job was until I started it. (ONLY)\n___ how difficult the job was."
    },
    {
     "q": "It's possible that the meeting will be cancelled. (CHANCE)\nThere ___ the meeting will be cancelled."
    },
    {
     "q": "People believe that the painting was stolen last year. (BELIEVED)\nThe painting ___ stolen last year."
    },
    {
     "q": "She didn't mind at all that she had to wait. (OBJECTION)\nShe had ___ to wait."
    },
    {
     "q": "He regrets not taking the job in London. (WISHES)\nHe ___ the job in London."
    },
    {
     "q": "They postponed the match because of the storm. (PUT)\nThe match ___ because of the storm."
    }
   ]
  },
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 20,
   "title": "Reading – feleletválasztós szövegértés",
   "instructions": "Olvasd el a szöveget, és válaszd ki a helyes választ.",
   "text": "In praise of boredom\n\nThere was a time when boredom was an unavoidable part of life. Waiting for a train, sitting in a doctor's waiting room or lying awake on a rainy Sunday morning, people had little choice but to let their minds wander. Today, that emptiness is filled almost instantly by the device in our pocket, and boredom has become something to be eliminated at all costs.\n\nPsychologists are increasingly suggesting that this may be a mistake. In one widely cited experiment, participants who first completed a deliberately tedious task – copying numbers from a telephone directory – subsequently produced more original ideas in a creativity test than those who had gone straight to the test. The researchers concluded that boredom pushes the mind to seek stimulation internally, a process that can lead to unexpected connections.\n\nThis is not to romanticise tedium. Chronic boredom, particularly among teenagers, has been associated with risk-taking and poor mental health. The distinction, it seems, lies between boredom that is a temporary pause and boredom that reflects a lack of meaning or purpose in one's life.\n\nPerhaps the most useful lesson is a modest one: that not every quiet moment needs to be filled. Allowing children – and ourselves – a little unstructured time may be one of the simplest ways to encourage the kind of thinking that no app can provide.",
   "items": [
    {
     "q": "According to the first paragraph, what has changed?",
     "o": [
      "People now have more free time.",
      "Empty moments are now quickly filled by technology.",
      "Trains and waiting rooms are less common.",
      "People are bored more often."
     ]
    },
    {
     "q": "What did the experiment suggest?",
     "o": [
      "Boring tasks reduce creativity.",
      "A dull task beforehand can increase originality.",
      "Telephone directories are useful for creativity tests.",
      "Creativity cannot be measured."
     ]
    },
    {
     "q": "Why does the writer mention teenagers?",
     "o": [
      "To show that boredom is always harmful.",
      "To point out that some forms of boredom are problematic.",
      "To argue that teenagers use phones too much.",
      "To criticise schools."
     ]
    },
    {
     "q": "What is the writer's main conclusion?",
     "o": [
      "Boredom should be avoided entirely.",
      "Apps can teach creative thinking.",
      "Some unstructured time can be valuable.",
      "Children need more organised activities."
     ]
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 15,
   "title": "Listening – rövid részletek",
   "instructions": "Hallgasd meg a részleteket, és válaszd ki a helyes választ.",
   "script": [
    [
     "Woman",
     "Extract one. I was sceptical when the company introduced flexible hours. I assumed people would take advantage of it. But, if anything, my team is more committed than ever. I suppose being trusted makes you want to deserve that trust."
    ],
    [
     "Man",
     "Extract two. The novel has been praised for its style, and I can see why – some of the sentences are beautiful. But I finished it feeling oddly empty. The characters never really came alive for me; it was like admiring a house in which nobody lives."
    ],
    [
     "Woman",
     "Extract three. Moving back to my home town after fifteen years abroad was harder than leaving in the first place. Everyone expected me to be the same person, and I had changed in ways I could not easily explain."
    ]
   ],
   "items": [
    {
     "q": "1. How does the woman now feel about flexible hours?",
     "o": [
      "She still doubts they work.",
      "She thinks they have increased commitment.",
      "She believes staff abuse them."
     ]
    },
    {
     "q": "2. What is the man's main criticism of the novel?",
     "o": [
      "The style is poor.",
      "The characters lack depth.",
      "It is too long."
     ]
    },
    {
     "q": "3. What made returning home difficult?",
     "o": [
      "She could not find a job.",
      "People did not recognise how she had changed.",
      "The town had changed completely."
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 45,
   "min": 220,
   "max": 260,
   "title": "Writing – esszé",
   "task": "Your class has attended a panel discussion on how governments can encourage healthier lifestyles. You made the notes below. Write an essay discussing TWO of the methods, explaining which is more effective and giving reasons. Methods: taxing unhealthy food; public information campaigns; investing in sports facilities."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Speaking – szóbeli gyakorlás",
   "prompts": [
    "What do you find most rewarding about the work or studies you do?",
    "Imagine two photos: one of a busy open-plan office, one of a person working alone in a cafe. Compare them and say which environment encourages better work.",
    "Some people say that success is mainly a matter of luck. How far do you agree?",
    "Should museums return objects that were taken from other countries in the past?"
   ]
  }
 ],
 "short": true
};
