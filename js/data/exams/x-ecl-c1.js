// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-ecl-c1",
 "exam": "ECL",
 "level": "C1",
 "minutes": 160,
 "title": "ECL C1 – rövid próba",
 "intro": "Két olvasás, két hallás, két írásfeladat és szóbeli gyakorlás, C1 szinten.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "pick",
   "minutes": 25,
   "title": "Olvasás 1 – címek a bekezdésekhez",
   "instructions": "Melyik cím (A–G) melyik bekezdéshez (1–5) illik? Két cím felesleges.",
   "text": "Why we keep buying things we do not need\n\n[1] Most of us like to think that our purchases are rational. We compare prices, read reviews and buy what we genuinely require. Behavioural economists, however, have spent decades showing how far this picture is from reality.\n\n[2] Take the simple trick of the \"decoy\". When a cinema offers a small popcorn for £3 and a large one for £7, most people choose the small one. Add a medium size at £6.50, and suddenly the large looks like a bargain. Nobody wanted the medium; its only purpose was to change how the other options were perceived.\n\n[3] Online shops have refined such techniques to an extraordinary degree. Countdown timers, messages announcing that \"only two items are left\", and notifications that \"fourteen people are looking at this hotel\" are all designed to create a sense of urgency that discourages careful thought.\n\n[4] It would be easy to blame consumers for being gullible, but the research suggests otherwise. These effects are remarkably consistent across cultures, incomes and levels of education. Even people who know about them are only partly protected.\n\n[5] What does help is time. Experts recommend a simple rule: wait twenty-four hours before any purchase that is not essential. In many cases the desire simply fades, and the money stays where it belongs – in your account.",
   "bank": [
    [
     "A",
     "A strategy that actually works"
    ],
    [
     "B",
     "The illusion of rational choice"
    ],
    [
     "C",
     "Not a matter of intelligence"
    ],
    [
     "D",
     "Manufactured pressure"
    ],
    [
     "E",
     "How a useless option changes our minds"
    ],
    [
     "F",
     "The history of advertising"
    ],
    [
     "G",
     "Why shops are losing customers"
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
   "title": "Olvasás 2 – szavak a szövegbe",
   "instructions": "Melyik szó (A–J) illik a hiányokba (1–8)? Két szó felesleges.",
   "text": "Urban rewilding – the idea of allowing nature to [1] parts of our cities – has moved from the margins to the mainstream. Councils that once [2] every patch of grass to within a centimetre are now leaving verges uncut and planting wildflowers [3] of neat lawns. The [4] are not merely aesthetic: wilder spaces support insects, absorb rainwater and help to keep streets cooler in summer.\n\nNot everyone is [5], however. Some residents complain that unmown areas look neglected, and that they attract litter. Advocates argue that this is largely a question of [6]; a few signs explaining what is happening can transform an \"untidy\" corner into a source of local pride. What seems [7] is that the debate is no longer about whether nature belongs in the city, but about how much of it we are willing to [8].",
   "bank": [
    [
     "A",
     "reclaim"
    ],
    [
     "B",
     "trimmed"
    ],
    [
     "C",
     "instead"
    ],
    [
     "D",
     "benefits"
    ],
    [
     "E",
     "convinced"
    ],
    [
     "F",
     "communication"
    ],
    [
     "G",
     "clear"
    ],
    [
     "H",
     "tolerate"
    ],
    [
     "I",
     "despite"
    ],
    [
     "J",
     "disadvantages"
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
    }
   ]
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 15,
   "title": "Hallás 1 – interjú",
   "instructions": "Egy interjút hallasz egy hegymászóval. Válaszd ki a helyes választ.",
   "script": [
    [
     "Interviewer",
     "You have climbed some of the highest mountains in the world. What is it that keeps drawing you back?"
    ],
    [
     "Climber",
     "People expect me to say the view from the top, but honestly the summit is the least interesting part. You are exhausted, it is freezing, and you are already worrying about the descent, which is where most accidents happen. What I love is the weeks of preparation and the way a team learns to trust each other."
    ],
    [
     "Interviewer",
     "You turned back only a hundred metres from the top on your last expedition. Was that difficult?"
    ],
    [
     "Climber",
     "At the time it was heartbreaking. But the weather was changing, and one of my partners was showing early signs of altitude sickness. Ten years ago I might have pushed on. Experience teaches you that the mountain will still be there next year; you might not be."
    ],
    [
     "Interviewer",
     "Has climbing become too commercial?"
    ],
    [
     "Climber",
     "In some places, yes. There are routes where inexperienced clients pay huge sums to be practically pulled up by guides. That puts everyone at risk, including the local staff, who often take the greatest dangers for the least money."
    ]
   ],
   "items": [
    {
     "q": "What does the climber enjoy most?",
     "o": [
      "Reaching the summit.",
      "The preparation and teamwork.",
      "The view from the top.",
      "The descent."
     ]
    },
    {
     "q": "Why did she turn back on her last expedition?",
     "o": [
      "She was injured.",
      "Bad weather and a partner's health.",
      "She ran out of equipment.",
      "The guides refused to continue."
     ]
    },
    {
     "q": "What does she imply about her younger self?",
     "o": [
      "She was more careful.",
      "She might have taken a greater risk.",
      "She was a better climber.",
      "She climbed alone."
     ]
    },
    {
     "q": "Who, according to her, faces the most danger on commercial routes?",
     "o": [
      "The paying clients",
      "Experienced climbers",
      "Local staff",
      "Tour organisers"
     ]
    }
   ]
  },
  {
   "id": "l2",
   "skill": "listening",
   "kind": "gap",
   "minutes": 10,
   "title": "Hallás 2 – jegyzet kiegészítése",
   "instructions": "Egy konferencia szervezési tájékoztatóját hallod. Egészítsd ki a jegyzetet egy-két szóval.",
   "script": [
    [
     "Organiser",
     "Good morning, everyone, and welcome to the conference. A few practical points before we begin."
    ],
    [
     "Organiser",
     "The keynote speech, originally scheduled for this morning, has been moved to two o'clock this afternoon, as the speaker's flight was delayed."
    ],
    [
     "Organiser",
     "Workshops will take place on the third floor. Places are limited, so please sign up at the registration desk during the first coffee break."
    ],
    [
     "Organiser",
     "Lunch will be served in the garden, weather permitting; otherwise in the main hall. And finally, please remember that all sessions are being recorded, so if you ask a question, wait for the microphone."
    ]
   ],
   "items": [
    {
     "q": "New time of the keynote speech: ___ p.m."
    },
    {
     "q": "Reason: the speaker's ___ was delayed."
    },
    {
     "q": "Workshops: on the ___ floor"
    },
    {
     "q": "Sign up during the first ___"
    },
    {
     "q": "Lunch: in the ___, if the weather is good"
    },
    {
     "q": "Before asking a question, wait for the ___"
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 40,
   "min": 200,
   "max": 250,
   "title": "Írás 1 – jelentés",
   "task": "Your company has asked you to write a report on the staff canteen. Describe the current situation (food, prices, atmosphere), summarise the main complaints of employees, and make well-supported recommendations for improvement."
  },
  {
   "id": "w2",
   "skill": "writing",
   "kind": "text",
   "minutes": 30,
   "min": 150,
   "max": 180,
   "title": "Írás 2 – vélemény (komment)",
   "task": "A popular news website has published an article claiming that \"children today learn more from screens than from teachers\". Write a comment in which you respond to this claim, giving examples and a balanced view."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Beszéd – szóbeli gyakorlás",
   "prompts": [
    "How do you think your profession or field will change in the coming decade?",
    "Imagine a photo of a crowded city street at night. What does it tell us about modern urban life?",
    "You are negotiating with a landlord who wants to raise your rent by 20%. Argue your case.",
    "Is it ever right to break a rule? Give examples."
   ]
  }
 ],
 "short": true
};
