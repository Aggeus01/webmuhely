// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A helyes valaszok nincsenek benne:
// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).
export default {
 "id": "x-origo-c1",
 "exam": "Origó",
 "level": "C1",
 "minutes": 180,
 "title": "Origó C1 – rövid próba (kétnyelvű)",
 "intro": "Olvasás magyar kérdésekkel, közvetítés angolból magyarra, hallás, érvelő esszé és szóbeli gyakorlás, C1 szinten.",
 "parts": [
  {
   "id": "r1",
   "skill": "reading",
   "kind": "choice",
   "minutes": 30,
   "title": "Olvasáskészség – magyar kérdések",
   "instructions": "Olvasd el a szöveget, és válaszolj a magyar kérdésekre.",
   "text": "The paradox of choice in modern medicine\n\nPatients today are encouraged, quite rightly, to take an active part in decisions about their own treatment. Gone are the days when doctors simply announced what would happen and expected unquestioning obedience. Yet a growing number of physicians are beginning to ask whether the pendulum has swung too far.\n\nThe problem is not that patients are given information, but how that information is presented. Faced with a list of options, each accompanied by percentages and potential side effects, many people feel not empowered but overwhelmed. Studies have shown that anxious patients, in particular, may postpone a decision indefinitely, or choose the option that seems least frightening rather than the one most likely to help them.\n\nSome doctors have responded by returning to a more directive style, but this risks undermining the hard-won principle of informed consent. A more promising approach, known as \"shared decision-making\", attempts to steer a middle course. The doctor explains the options, but also asks about the patient's priorities – whether, for instance, they value a quick recovery over a lower long-term risk – and then makes a clear recommendation based on those values.\n\nCritics point out that this takes time, a resource in short supply in most health systems. Supporters reply that time spent on a good decision is likely to be repaid many times over in fewer complications and more satisfied patients.",
   "items": [
    {
     "q": "Mit kérdőjeleznek meg egyre több orvos?",
     "o": [
      "A betegek tájékoztatásának szükségességét",
      "Hogy nem ment-e túl messzire a betegek bevonása",
      "Az orvosi képzés minőségét",
      "A gyógyszerek hatékonyságát"
     ]
    },
    {
     "q": "Mi a gond a szöveg szerint?",
     "o": [
      "A betegek túl kevés információt kapnak.",
      "Az információ módja sok beteget inkább megterhel.",
      "Az orvosok nem értik a statisztikát.",
      "A mellékhatásokat eltitkolják."
     ]
    },
    {
     "q": "Hogyan döntenek gyakran a szorongó betegek?",
     "o": [
      "A leghatékonyabb kezelést választják.",
      "Halogatják a döntést, vagy a legkevésbé ijesztőt választják.",
      "Mindig az orvosra hagyják a döntést.",
      "Második véleményt kérnek."
     ]
    },
    {
     "q": "Mi a „közös döntéshozatal” lényege?",
     "o": [
      "A beteg egyedül dönt.",
      "Az orvos dönt a beteg megkérdezése nélkül.",
      "Az orvos a beteg értékrendje alapján egyértelmű javaslatot tesz.",
      "Egy bizottság dönt."
     ]
    },
    {
     "q": "Mi a kritikusok fő ellenvetése?",
     "o": [
      "Túl drága gyógyszerek",
      "Időigényes",
      "Jogi kockázatok",
      "A betegek nem értik"
     ]
    },
    {
     "q": "Mit válaszolnak a támogatók?",
     "o": [
      "Az idő megtérül kevesebb szövődményben és elégedettebb betegekben.",
      "Több orvost kell felvenni.",
      "Az idő nem számít.",
      "Rövidebb konzultációk kellenek."
     ]
    }
   ]
  },
  {
   "id": "m1",
   "skill": "mediation",
   "kind": "text",
   "minutes": 35,
   "min": 100,
   "max": 170,
   "lang": "hu",
   "title": "Közvetítés – angolból magyarra",
   "task": "A munkahelyed vezetője fontolgatja, hogy bevezeti a cégnél a „csendes órákat”. Megkért, hogy foglald össze neki MAGYARUL (kb. 120–150 szóban) az alábbi cikk lényegét: mi a javaslat, milyen eredményeket hozott, és milyen buktatókra kell figyelni.\n\nSource text:\n\"A growing number of companies are introducing 'quiet hours' – fixed periods, usually in the morning, during which meetings are banned, notifications are switched off and colleagues are asked not to interrupt each other. The aim is to give employees uninterrupted time for complex work. Early results are promising: in one software firm, staff reported completing demanding tasks up to 30% faster, and the number of evening emails fell noticeably. However, managers warn that the system only works if it is respected at every level; when senior staff continue to send urgent messages, the quiet hours quickly lose credibility. Customer-facing teams also need special arrangements, as clients cannot be expected to wait.\""
  },
  {
   "id": "l1",
   "skill": "listening",
   "kind": "choice",
   "minutes": 20,
   "title": "Hallott szöveg értése – magyar kérdések",
   "instructions": "Egy rádiós előadásrészletet hallasz a nyelvek kihalásáról. Válaszolj a magyar kérdésekre.",
   "script": [
    [
     "Lecturer",
     "Of the roughly seven thousand languages spoken in the world today, linguists estimate that around forty percent are endangered. Many have fewer than a thousand speakers, most of them elderly."
    ],
    [
     "Lecturer",
     "Languages rarely die because people are forbidden to speak them, although that has happened. More often, parents decide that their children will have better prospects in a dominant language, and simply stop passing on their own."
    ],
    [
     "Lecturer",
     "Why should this matter to anyone else? Partly because each language encodes knowledge that exists nowhere else – about local plants, for instance, or ways of navigating the sea."
    ],
    [
     "Lecturer",
     "There are encouraging examples of revival. Welsh, once in steep decline, is now taught in schools and used in public life, and the number of young speakers is growing. The key factor in every successful case has been the same: the community itself must want the language to survive."
    ]
   ],
   "items": [
    {
     "q": "A nyelvek kb. hány százaléka veszélyeztetett?",
     "o": [
      "10%",
      "25%",
      "40%",
      "70%"
     ]
    },
    {
     "q": "Mi a nyelvek kihalásának leggyakoribb oka?",
     "o": [
      "Betiltják őket.",
      "A szülők nem adják tovább gyerekeiknek.",
      "Háborúk",
      "Járványok"
     ]
    },
    {
     "q": "Miért fontos ez mindenkinek az előadó szerint?",
     "o": [
      "Mert minden nyelv egyedi tudást őriz.",
      "Mert gazdasági haszna van.",
      "Mert a turizmus miatt kell.",
      "Mert a tudósok így kapnak munkát."
     ]
    },
    {
     "q": "Mi a sikeres újraélesztés legfontosabb feltétele?",
     "o": [
      "Állami pénz",
      "A közösség akarata",
      "Iskolai kötelező oktatás",
      "Nemzetközi támogatás"
     ]
    }
   ]
  },
  {
   "id": "w1",
   "skill": "writing",
   "kind": "text",
   "minutes": 50,
   "min": 230,
   "max": 270,
   "title": "Íráskészség – érvelő esszé",
   "task": "Write an argumentative essay for an online magazine: \"Working from home should become a legal right for all office workers.\" Present arguments for and against, address possible counter-arguments, and conclude with your own position."
  },
  {
   "id": "s1",
   "skill": "speaking",
   "kind": "speak",
   "minutes": 15,
   "title": "Beszédkészség – szóbeli gyakorlás",
   "prompts": [
    "What qualities make a good leader? Give an example from your experience.",
    "Should famous people be expected to be role models?",
    "You are at a job interview. Explain a gap in your CV positively.",
    "Present your view: \"Tourism destroys what it loves.\" Then consider the opposite view."
   ]
  }
 ],
 "short": true
};
