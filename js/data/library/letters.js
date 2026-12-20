// Levelfeladatok minden vizsgas levelfajtahoz, barati (informal) es hivatalos (formal) valtozatban, A1–C1.
// Mindegyikhez: angol feladat (mint a vizsgan), kiindulo szoveg (hirdetes, kapott e-mail, ertesites),
// magyar segitseg, hasznos fordulatok, egyszeru sablon (megtanulhato) es mintalevel. Minden szoveg sajat.

export const FORMAL = [
    ['Megszólítás', 'Dear Sir or Madam, (ha nem tudod a nevet) / Dear Mr Smith, / Dear Ms Brown,'],
    ['1. bekezdés: miért írsz?', 'I am writing to … / I am writing in response to your advertisement …'],
    ['2–3. bekezdés: a feladat pontjai', 'Minden pontra egy-egy bekezdés. Kötőszavak: First of all, In addition, However, Finally.'],
    ['Záró mondat', 'I would be grateful if you could … / I look forward to hearing from you.'],
    ['Elköszönés', 'Yours faithfully, (Dear Sir or Madam után) / Yours sincerely, (névvel megszólítva) + teljes név.'],
    ['Stílus', 'Nincs rövidítés (I am, nem I\'m), nincs felkiáltójel és szleng. Udvarias, kerek mondatok.'],
];

export const INFORMAL = [
    ['Megszólítás', 'Hi Anna, / Dear Tom, / Hello Kate,'],
    ['Nyitó mondat', 'How are you? / Thanks for your email. / Sorry I haven\'t written for so long.'],
    ['Fő rész', 'A feladat pontjai sorban, rövid bekezdésekben. Lehetnek rövidítések: I\'m, don\'t, can\'t.'],
    ['Záró mondat', 'Write back soon! / Can\'t wait to see you! / Let me know what you think.'],
    ['Elköszönés', 'Love, / Best wishes, / See you soon, / Take care, + keresztnév.'],
    ['Stílus', 'Közvetlen, baráti hang. Kérdezz vissza a barátodtól – ez természetes és jó pont.'],
];

const F = { frame: FORMAL, frameTitle: 'A hivatalos levél felépítése' };
const I = { frame: INFORMAL, frameTitle: 'A baráti levél felépítése' };

export const LETTER_TASKS = [
// ================================================================ A1
{
    id: 'wl-a1-postcard', level: 'A1', icon: 'fa-image', type: 'képeslap', ...I,
    title: 'Képeslap a nyaralásról (baráti)', sub: 'Levélíró műhely · baráti · 35–50 szó',
    input: { kind: 'Üzenet a barátodtól', text: `Hi!
Are you on holiday now? Where are you? Is the weather nice? Send me a postcard!
Bye,
Sam` },
    taskEn: `You are on holiday. Write a postcard to your friend Sam. Write about:
• where you are
• the weather
• what you do every day`,
    task: 'Nyaralsz. Írj képeslapot Samnek: hol vagy, milyen az idő, mit csinálsz minden nap.',
    min: 35, max: 50,
    phrases: [
        ['Hi Sam,', 'Szia Sam!'],
        ['I\'m on holiday in…', 'Nyaralok …-ban/ben'],
        ['The weather is sunny / hot / rainy.', 'Az idő napos / meleg / esős.'],
        ['Every day I swim / walk / eat ice cream.', 'Minden nap úszom / sétálok / fagyit eszem.'],
        ['The hotel is nice.', 'A szálloda szép.'],
        ['See you soon!', 'Hamarosan találkozunk!'],
        ['Love, / Bye,', 'Puszi, / Szia,'],
    ],
    template: `Hi ___,

I'm on holiday in ___. It's great! The weather is ___. Our hotel is ___.

Every day I ___ and ___. In the evening we ___.

See you soon!
Love,
___`,
    model: `Hi Sam,

I'm on holiday in Siófok, at Lake Balaton. It's great! The weather is sunny and hot. Our hotel is small but nice.

Every day I swim in the lake and play volleyball. In the evening we eat fish and ice cream.

See you soon!
Love,
Dóri`,
},
{
    id: 'wl-a1-note-neighbour', level: 'A1', icon: 'fa-note-sticky', type: 'rövid üzenet', ...I,
    title: 'Üzenet a szomszédnak', sub: 'Levélíró műhely · rövid üzenet · 30–45 szó',
    input: { kind: 'A helyzet', text: `You are going away for the weekend. Your cat, Mici, is at home. Your neighbour, Mrs Green, is very nice. She has got your key.` },
    taskEn: `Write a note to your neighbour, Mrs Green. Write:
• where you are going and when you are coming back
• what she must do for the cat
• thank her`,
    task: 'Hétvégére elutazol. Írj üzenetet a szomszédnak: hova mész és mikor jössz vissza, mit kell csinálnia a macskával, és köszönd meg.',
    min: 30, max: 45,
    phrases: [
        ['Dear Mrs Green,', 'Kedves Green asszony!'],
        ['I\'m going to … this weekend.', 'Ezen a hétvégén …-ba/be megyek.'],
        ['I\'m coming back on Sunday evening.', 'Vasárnap este jövök vissza.'],
        ['Can you give the cat food and water, please?', 'Adnál/Adna a macskának enni és inni?'],
        ['The cat food is in the kitchen, under the sink.', 'A macskaeledel a konyhában van, a mosogató alatt.'],
        ['Thank you very much!', 'Nagyon köszönöm!'],
    ],
    template: `Dear ___,

I'm going to ___ this weekend. I'm coming back on ___.

Can you ___, please? The ___ is in the ___.

Thank you very much!
___`,
    model: `Dear Mrs Green,

I'm going to Eger this weekend. I'm coming back on Sunday evening.

Can you give Mici food and water in the morning and in the evening, please? The cat food is in the kitchen, under the sink.

Thank you very much!
Panni`,
},
{
    id: 'wl-a1-email-teacher', level: 'A1', icon: 'fa-chalkboard-user', type: 'e-mail tanárnak', ...F,
    title: 'Hiányzás bejelentése a tanárnak', sub: 'Levélíró műhely · udvarias e-mail · 30–45 szó',
    input: { kind: 'Értesítés a nyelviskolától', text: `Sunshine Language School
English class: Tuesday, 5 pm, Room 3
Teacher: Mr Brown (brown@sunshine-school.com)
If you can't come to class, please send an email to your teacher.` },
    taskEn: `You can't go to your English class on Tuesday. Write an email to your teacher, Mr Brown. Write:
• that you can't come on Tuesday
• why
• ask about the homework`,
    task: 'Kedden nem tudsz elmenni az angolórára. Írj e-mailt Mr Brownnak: nem tudsz menni, miért, és kérdezd meg, mi a házi feladat.',
    min: 30, max: 45,
    phrases: [
        ['Dear Mr Brown,', 'Kedves Brown úr!'],
        ['I\'m sorry, but I can\'t come to class on Tuesday.', 'Sajnálom, de kedden nem tudok órára menni.'],
        ['I am ill. / I have got a doctor\'s appointment.', 'Beteg vagyok. / Orvoshoz megyek.'],
        ['I have to work late.', 'Sokáig kell dolgoznom.'],
        ['What is the homework, please?', 'Mi a házi feladat?'],
        ['Best regards,', 'Üdvözlettel,'],
    ],
    template: `Dear ___,

I'm sorry, but I can't come to class on ___. I ___.

What is the homework, please?

Best regards,
___`,
    model: `Dear Mr Brown,

I'm sorry, but I can't come to class on Tuesday. I have got a doctor's appointment at five o'clock.

What is the homework, please? I want to do it before the next lesson.

Best regards,
Kovács Péter`,
},
// ================================================================ A2
{
    id: 'wl-a2-invitation', level: 'A2', icon: 'fa-champagne-glasses', type: 'meghívó', ...I,
    title: 'Meghívó születésnapi bulira (baráti)', sub: 'Levélíró műhely · baráti · 60–80 szó',
    input: { kind: 'A helyzet', text: `Next Saturday is your birthday. You are having a party. Your English friend, Chris, lives in your town for a year.` },
    taskEn: `Write an email to Chris and invite him to your birthday party. Write about:
• when and where the party is
• what you are going to do at the party
• how he can get there
• what he should bring`,
    task: 'Jövő szombaton születésnapi bulit tartasz. Hívd meg angol barátodat, Christ: mikor és hol, mit fogtok csinálni, hogyan jut oda, mit hozzon.',
    min: 60, max: 80,
    phrases: [
        ['Hi Chris,', 'Szia Chris!'],
        ['Next Saturday is my birthday and I\'m having a party.', 'Jövő szombaton lesz a szülinapom, és bulit tartok.'],
        ['Would you like to come?', 'Lenne kedved eljönni?'],
        ['It starts at seven o\'clock at my flat / in the … café.', 'Hétkor kezdődik a lakásomon / a … kávézóban.'],
        ['We\'re going to have pizza, dance and play games.', 'Pizzázunk, táncolunk és játszunk.'],
        ['You can take the number 5 bus and get off at…', 'Az 5-ös busszal jöhetsz, és a … megállónál szállj le.'],
        ['Can you bring some music / a drink?', 'Hoznál zenét / egy üdítőt?'],
        ['Let me know if you can come!', 'Szólj, ha el tudsz jönni!'],
    ],
    template: `Hi ___,

How are you? Next ___ is my birthday and I'm having a party. Would you like to come?

The party starts at ___ at ___. We're going to ___ and ___.

You can take the ___ and get off at ___. My address is ___.

Can you bring ___?

Let me know if you can come!
Best wishes,
___`,
    model: `Hi Chris,

How are you? Next Saturday is my birthday and I'm having a party. Would you like to come?

The party starts at seven o'clock at my flat. We're going to have pizza, listen to music and play some board games.

You can take the number 5 bus from the station and get off at the swimming pool. My address is 12 Petőfi Street, second floor.

Can you bring some music on your phone? You've got great songs!

Let me know if you can come!
Best wishes,
Bence`,
},
{
    id: 'wl-a2-reply-invitation', level: 'A2', icon: 'fa-reply', type: 'válasz meghívásra', ...I,
    title: 'Válasz egy meghívásra – nem tudok menni (baráti)', sub: 'Levélíró műhely · baráti · 60–80 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi!
I'm having a barbecue in my garden next Sunday afternoon. All our friends are coming. Can you come? Please bring something to drink!
Lots of love,
Emma` },
    taskEn: `Reply to Emma's email. Write:
• thank her for the invitation
• say that you can't come and explain why
• suggest another time to meet`,
    task: 'Válaszolj Emmának: köszönd meg a meghívást, írd meg, hogy nem tudsz menni és miért, és javasolj másik időpontot.',
    min: 60, max: 80,
    phrases: [
        ['Thanks for your email and for the invitation.', 'Köszi az e-mailt és a meghívást.'],
        ['I\'m really sorry, but I can\'t come.', 'Nagyon sajnálom, de nem tudok menni.'],
        ['My grandparents are visiting us that weekend.', 'Azon a hétvégén jönnek hozzánk a nagyszüleim.'],
        ['I have to work / study for an exam.', 'Dolgoznom / vizsgára tanulnom kell.'],
        ['What about next Saturday?', 'Mit szólnál jövő szombathoz?'],
        ['We could go to the cinema / have a coffee.', 'Mehetnénk moziba / ihatnánk egy kávét.'],
        ['Have a great time!', 'Érezzétek jól magatokat!'],
    ],
    template: `Hi ___,

Thanks for your email and for the invitation. A barbecue sounds great!

I'm really sorry, but I can't come on ___. ___.

What about ___? We could ___.

Have a great time!
Love,
___`,
    model: `Hi Emma,

Thanks for your email and for the invitation. A barbecue in your garden sounds great!

I'm really sorry, but I can't come on Sunday. It's my grandmother's eightieth birthday, and all my family is going to her house in Szolnok.

What about next Saturday? We could go to the new café in the centre and have a coffee and a piece of cake. I want to hear about the barbecue!

Have a great time!
Love,
Kata`,
},
{
    id: 'wl-a2-thanks-friend', level: 'A2', icon: 'fa-gift', type: 'köszönőlevél', ...I,
    title: 'Köszönőlevél egy ajándékért (baráti)', sub: 'Levélíró műhely · baráti · 60–80 szó',
    input: { kind: 'A csomag kártyája', text: `Happy birthday! I hope you like this present. I know you love cooking!
Love from London,
Aunt Jenny` },
    taskEn: `Your aunt Jenny sent you a cookbook for your birthday. Write an email to her. Write:
• thank her for the present
• say what you like about it
• tell her about your birthday
• invite her to visit you`,
    task: 'A nagynénéd szakácskönyvet küldött. Köszönd meg, írd meg mi tetszik benne, meséld el a szülinapodat, és hívd meg látogatóba.',
    min: 60, max: 80,
    phrases: [
        ['Thank you so much for the lovely present!', 'Nagyon köszönöm a kedves ajándékot!'],
        ['I really like it because…', 'Nagyon tetszik, mert…'],
        ['I\'ve already tried a recipe from it.', 'Már ki is próbáltam belőle egy receptet.'],
        ['On my birthday I…', 'A szülinapomon…'],
        ['Why don\'t you come and visit us in the summer?', 'Miért nem jössz el hozzánk nyáron?'],
        ['I\'d love to cook for you!', 'Szívesen főznék neked!'],
    ],
    template: `Dear ___,

Thank you so much for the lovely ___! I really like it because ___.

On my birthday I ___. In the evening we ___.

Why don't you come and visit us in ___? I'd love to ___.

Lots of love,
___`,
    model: `Dear Aunt Jenny,

Thank you so much for the lovely cookbook! I really like it because the recipes are easy and the photos are beautiful. I have already made the lemon cake, and it was delicious.

On my birthday I went to a restaurant with my family. In the evening my friends came to my flat and we danced a lot.

Why don't you come and visit us in the summer? I'd love to cook something from your book for you!

Lots of love,
Lilla`,
},
{
    id: 'wl-a2-hotel-booking', level: 'A2', icon: 'fa-hotel', type: 'szobafoglalás', ...F,
    title: 'Szobafoglalás egy panzióban (hivatalos)', sub: 'Levélíró műhely · hivatalos · 60–80 szó',
    input: { kind: 'Hirdetés', text: `SEAVIEW GUESTHOUSE, Brighton
Double rooms from £80 a night, breakfast included
Free Wi-Fi · 5 minutes from the beach · Free parking
Email: info@seaview-guesthouse.co.uk` },
    taskEn: `You want to stay at the Seaview Guesthouse. Write an email. Write:
• when you want to come and for how many nights
• what kind of room you need
• ask about one more thing (e.g. dinner, pets, late arrival)`,
    task: 'A Seaview panzióban szeretnél megszállni. Írd meg: mikor és hány éjszakára, milyen szobát kérsz, és kérdezz meg még egy dolgot.',
    min: 60, max: 80,
    phrases: [
        ['Dear Sir or Madam,', 'Tisztelt Hölgyem/Uram!'],
        ['I would like to book a double room for three nights.', 'Szeretnék lefoglalni egy kétágyas szobát három éjszakára.'],
        ['from 10 to 13 July', 'július 10-től 13-ig'],
        ['If possible, I would like a room with a sea view.', 'Ha lehetséges, tengerre néző szobát szeretnék.'],
        ['Could you tell me if…?', 'Meg tudnák mondani, hogy…?'],
        ['Is it possible to arrive late in the evening?', 'Lehet késő este érkezni?'],
        ['I look forward to hearing from you.', 'Várom válaszukat.'],
        ['Yours faithfully,', 'Tisztelettel,'],
    ],
    template: `Dear Sir or Madam,

I would like to book a ___ room for ___ nights, from ___ to ___.

If possible, I would like a room ___.

Could you tell me if ___?

I look forward to hearing from you.

Yours faithfully,
___`,
    model: `Dear Sir or Madam,

I saw your advertisement and I would like to book a double room for three nights, from 10 to 13 July, for my husband and me.

If possible, I would like a quiet room with a sea view.

Could you tell me if it is possible to arrive late in the evening? Our flight lands at nine o'clock, so we will arrive at about eleven.

I look forward to hearing from you.

Yours faithfully,
Szabó Anna`,
},
{
    id: 'wl-a2-course-info', level: 'A2', icon: 'fa-circle-question', type: 'információkérés', ...F,
    title: 'Érdeklődés egy tanfolyamról (hivatalos)', sub: 'Levélíró műhely · hivatalos · 60–80 szó',
    input: { kind: 'Hirdetés', text: `LEARN TO COOK!
Evening cooking classes for beginners
Every Monday and Wednesday, 6–8 pm
City Cooking School · For more information, write to us!` },
    taskEn: `You saw this advertisement. Write an email to the cooking school. Ask about:
• the price of the course
• when the next course starts
• what you need to bring`,
    task: 'Főzőtanfolyamról láttál hirdetést. Kérdezd meg: mennyibe kerül, mikor indul a következő, mit kell vinni.',
    min: 60, max: 80,
    phrases: [
        ['Dear Sir or Madam,', 'Tisztelt Hölgyem/Uram!'],
        ['I saw your advertisement for evening cooking classes.', 'Láttam a hirdetésüket az esti főzőtanfolyamról.'],
        ['I am very interested, and I would like some more information.', 'Nagyon érdekel, és szeretnék több információt.'],
        ['How much does the course cost?', 'Mennyibe kerül a tanfolyam?'],
        ['When does the next course start?', 'Mikor indul a következő tanfolyam?'],
        ['Do I need to bring anything?', 'Kell valamit vinnem?'],
        ['Thank you for your help.', 'Köszönöm a segítségüket.'],
        ['Best regards,', 'Üdvözlettel,'],
    ],
    template: `Dear Sir or Madam,

I saw your advertisement for ___. I am very interested, and I would like some more information.

First, how much ___? Second, when ___?

Finally, do I need to bring ___?

Thank you for your help.

Best regards,
___`,
    model: `Dear Sir or Madam,

I saw your advertisement for evening cooking classes. I am a complete beginner, but I love food, so I am very interested and I would like some more information.

First, how much does the course cost? Second, when does the next course start?

Finally, do I need to bring anything, for example a knife or an apron?

Thank you for your help.

Best regards,
Tóth Gábor`,
},
{
    id: 'wl-a2-apology-friend', level: 'A2', icon: 'fa-face-frown', type: 'bocsánatkérés', ...I,
    title: 'Bocsánatkérés egy baráttól (baráti)', sub: 'Levélíró műhely · baráti · 60–80 szó',
    input: { kind: 'Üzenet a barátodtól', text: `Hey, where were you yesterday? I waited for you at the cinema for 30 minutes! I called you, but you didn't answer. Are you OK?
Jake` },
    taskEn: `You forgot to meet your friend Jake at the cinema. Reply to his message. Write:
• say sorry
• explain what happened
• suggest how you can make it up to him`,
    task: 'Elfelejtettél találkozni Jake-kel a moziban. Kérj bocsánatot, magyarázd el, mi történt, és javasolj valamit, amivel jóváteszed.',
    min: 60, max: 80,
    phrases: [
        ['I\'m so sorry about yesterday!', 'Annyira sajnálom a tegnapit!'],
        ['I completely forgot about the cinema.', 'Teljesen elfelejtettem a mozit.'],
        ['My phone was off / at home.', 'Ki volt kapcsolva / otthon maradt a telefonom.'],
        ['I had to help my mum because…', 'Segítenem kellett anyukámnak, mert…'],
        ['Let me buy you a ticket next time.', 'Hadd vegyek neked jegyet legközelebb.'],
        ['Are you free on Friday?', 'Ráérsz pénteken?'],
        ['Sorry again!', 'Még egyszer bocsi!'],
    ],
    template: `Hi ___,

I'm so sorry about yesterday! ___.

My phone was ___, so I didn't hear your call.

Let me ___ next time. Are you free on ___?

Sorry again!
___`,
    model: `Hi Jake,

I'm so sorry about yesterday! My little brother fell off his bike in the afternoon, and we took him to the hospital. He is OK now, it's only a small cut.

My phone was at home, so I didn't hear your call. I only saw your message at ten o'clock in the evening.

Let me buy you a ticket and some popcorn next time. Are you free on Friday?

Sorry again!
Marci`,
},
{
    id: 'wl-a2-holiday-news', level: 'A2', icon: 'fa-plane', type: 'élménybeszámoló', ...I,
    title: 'Beszámoló egy kirándulásról (baráti)', sub: 'Levélíró műhely · baráti · 60–80 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi!
How was your school trip to Vienna? Tell me everything! What did you see? What was the best thing?
Write soon,
Olivia` },
    taskEn: `Reply to Olivia. Write about:
• how you travelled and where you stayed
• what you saw and did
• the best thing about the trip`,
    task: 'Olivia a bécsi osztálykirándulásodról kérdez. Írd meg, hogyan utaztatok és hol aludtatok, mit láttatok, és mi volt a legjobb.',
    min: 60, max: 80,
    phrases: [
        ['Thanks for your email!', 'Köszi az e-mailt!'],
        ['The trip was fantastic / OK / a bit boring.', 'A kirándulás fantasztikus / oké / kicsit unalmas volt.'],
        ['We went by bus / train.', 'Busszal / vonattal mentünk.'],
        ['We stayed in a youth hostel.', 'Egy ifjúsági szállóban aludtunk.'],
        ['We visited… / We saw…', 'Meglátogattuk… / Láttuk…'],
        ['The best thing was…', 'A legjobb az volt, hogy…'],
        ['I\'ll send you some photos.', 'Küldök néhány fotót.'],
    ],
    template: `Hi ___,

Thanks for your email! The trip was ___.

We went by ___ and we stayed in ___. On the first day we ___. On the second day we ___.

The best thing was ___.

I'll send you some photos!
Love,
___`,
    model: `Hi Olivia,

Thanks for your email! The trip was fantastic.

We went by train, and it took only three hours. We stayed in a youth hostel near the city centre. On the first day we visited Schönbrunn Palace and its beautiful garden. On the second day we went to a big museum and ate Sachertorte in an old café.

The best thing was the giant wheel in the Prater. We could see the whole city from the top!

I'll send you some photos!
Love,
Réka`,
},
];
