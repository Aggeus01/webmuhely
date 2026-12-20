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
// ================================================================ B1
{
    id: 'wl-b1-complaint-restaurant', level: 'B1', icon: 'fa-utensils', type: 'panaszlevél', ...F,
    title: 'Panasz egy étteremre (hivatalos)', sub: 'Levélíró műhely · hivatalos · 120–150 szó',
    input: { kind: 'Az étterem hirdetése', text: `THE GOLDEN SPOON
Celebrate with us! Fresh local food, friendly service, and a free dessert for every birthday guest.
Book a table online or call us. Manager: Mr Paul Hughes` },
    taskEn: `You celebrated your birthday at The Golden Spoon, but you were disappointed. Write a letter of complaint to the manager. In your letter:
• say when you went there and why
• describe the problems with the food and the service
• mention what the advertisement promised
• say what you expect the restaurant to do`,
    task: 'A Golden Spoon étteremben ünnepelted a születésnapod, de csalódtál. Írj panaszlevelet: mikor és miért voltál ott, mi volt a baj az étellel és a kiszolgálással, mit ígért a hirdetés, és mit vársz.',
    min: 120, max: 150,
    phrases: [
        ['Dear Mr Hughes,', 'Tisztelt Hughes úr!'],
        ['I am writing to complain about the meal I had at your restaurant on…', 'Azért írok, hogy panaszt tegyek az éttermükben … elfogyasztott vacsora miatt.'],
        ['We had to wait for over an hour.', 'Több mint egy órát kellett várnunk.'],
        ['The food was cold and the waiter was rude.', 'Az étel hideg volt, és a pincér udvariatlan volt.'],
        ['Your advertisement promised…, however…', 'A hirdetésük azt ígérte, hogy…, azonban…'],
        ['I was extremely disappointed.', 'Rendkívül csalódott voltam.'],
        ['I would appreciate a refund / a voucher.', 'Értékelném, ha visszatérítenék az árat / utalványt adnának.'],
        ['Yours sincerely,', 'Tisztelettel, (névvel megszólítás után)'],
    ],
    template: `Dear ___,

I am writing to complain about the ___ I had at your restaurant on ___. I went there to ___.

Unfortunately, there were several problems. First of all, ___. In addition, ___.

Your advertisement promised ___. However, ___.

I was extremely disappointed. I would appreciate ___.

I look forward to hearing from you.

Yours sincerely,
___`,
    model: `Dear Mr Hughes,

I am writing to complain about the dinner I had at your restaurant on 14 March. I went there with six friends to celebrate my thirtieth birthday.

Unfortunately, there were several problems. First of all, we had to wait for over an hour for our main course, and when it finally arrived, my steak was cold. In addition, the waiter was rude when we asked about the delay.

Your advertisement promised friendly service and a free dessert for birthday guests. However, nobody offered us a dessert, and when I mentioned it, the waiter simply said it was "not possible tonight".

I was extremely disappointed, because it was a special evening for me. I would appreciate a partial refund or a voucher for another meal.

I look forward to hearing from you.

Yours sincerely,
Horváth Eszter`,
},
{
    id: 'wl-b1-complaint-friend', level: 'B1', icon: 'fa-face-angry', type: 'beszámoló rossz élményről', ...I,
    title: 'Egy rossz nyaralás – levél barátnak (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi!
You're back from your holiday in Spain! How was it? Your photos on Instagram look amazing. I'm thinking of booking the same hotel for August – would you recommend it?
Speak soon,
Laura` },
    taskEn: `Reply to Laura. In your email:
• thank her for her email
• explain that the holiday was not as good as the photos
• describe two problems you had
• give her advice about the hotel`,
    task: 'Laura a spanyol nyaralásodról kérdez, és ugyanazt a szállodát foglalná. Írd meg, hogy nem volt olyan jó, mint a fotók, írj két problémát, és adj tanácsot.',
    min: 120, max: 150,
    phrases: [
        ['Thanks for your email – it was great to hear from you!', 'Köszi az e-mailt, jó volt hallani felőled!'],
        ['To be honest, the holiday wasn\'t as good as it looks.', 'Őszintén szólva a nyaralás nem volt olyan jó, mint amilyennek látszik.'],
        ['The photos don\'t show…', 'A fotókon nem látszik…'],
        ['The worst thing was…', 'A legrosszabb az volt, hogy…'],
        ['On top of that,…', 'Ráadásul…'],
        ['If I were you, I wouldn\'t book that hotel.', 'A helyedben nem foglalnám azt a szállodát.'],
        ['You\'d be better off staying in…', 'Jobban járnál, ha … szállnál meg.'],
        ['Let me know what you decide!', 'Írd meg, mit döntöttél!'],
    ],
    template: `Hi ___,

Thanks for your email – it was great to hear from you!

To be honest, the holiday wasn't as good as the photos. The worst thing was ___. On top of that, ___.

It wasn't all bad, though: ___.

If I were you, I wouldn't ___. You'd be better off ___.

Let me know what you decide!
Love,
___`,
    model: `Hi Laura,

Thanks for your email – it was great to hear from you!

To be honest, the holiday wasn't as good as the photos. The worst thing was the noise: there was a nightclub next to the hotel, and the music didn't stop until four in the morning. On top of that, the "sea view" from our room was actually a view of the car park, with a tiny piece of blue sea in the corner!

It wasn't all bad, though. The beach was lovely and the local restaurants were cheap and delicious.

If I were you, I wouldn't book the Hotel Sol. You'd be better off staying in the old town, which is quieter and only ten minutes from the beach. I can send you the name of a nice apartment there.

Let me know what you decide!
Love,
Bea`,
},
{
    id: 'wl-b1-advice-friend', level: 'B1', icon: 'fa-lightbulb', type: 'tanácsadó levél', ...I,
    title: 'Tanács egy barátnak (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi,
I need your help! I'm coming to Hungary to study for a semester, and I'm really nervous. I don't speak any Hungarian, I don't know anyone, and I've got a small budget. What should I do? Any tips?
Thanks!
Ben` },
    taskEn: `Reply to Ben's email. In your email:
• tell him not to worry
• give advice about learning the language
• suggest how he can meet people
• give tips on saving money`,
    task: 'Ben egy félévre Magyarországra jön tanulni, és aggódik. Nyugtasd meg, adj tanácsot a nyelvtanulásról, az ismerkedésről és a spórolásról.',
    min: 120, max: 150,
    phrases: [
        ['Don\'t worry – you\'ll love it here!', 'Ne aggódj, imádni fogod!'],
        ['Why don\'t you…?', 'Miért nem …?'],
        ['You should / You could…', '…-nod kellene / …-hatnál'],
        ['It\'s a good idea to…', 'Jó ötlet …'],
        ['If I were you, I would…', 'A helyedben én…'],
        ['Another tip is to…', 'Egy másik tipp, hogy…'],
        ['Make sure you…', 'Feltétlenül…'],
        ['I can\'t wait to show you around!', 'Alig várom, hogy körbevezesselek!'],
    ],
    template: `Hi ___,

Thanks for your email. Don't worry – ___!

First of all, ___. You could ___. It's a good idea to ___.

If you want to meet people, why don't you ___?

As for money, make sure you ___. Another tip is to ___.

I can't wait to ___!
Best wishes,
___`,
    model: `Hi Ben,

Thanks for your email. Don't worry – you'll love it here, and a lot of people speak English, especially young people.

First of all, learn a few basic words before you come, like "köszönöm" (thank you) and "szia" (hi). People will be very happy if you try. You could also download a language app and practise for ten minutes every day.

If you want to meet people, why don't you join a sports club or the university's international student group? They organise trips and parties every week.

As for money, make sure you get a student card, because it gives you cheap public transport and discounts in museums. Another tip is to buy food at the market instead of the supermarket.

I can't wait to show you around Budapest!
Best wishes,
Ádám`,
},
{
    id: 'wl-b1-apology-formal', level: 'B1', icon: 'fa-handshake', type: 'bocsánatkérés', ...F,
    title: 'Bocsánatkérés egy elmaradt időpont miatt (hivatalos)', sub: 'Levélíró műhely · hivatalos · 120–150 szó',
    input: { kind: 'E-mail a nyelviskolától', text: `Dear Student,
You were booked for a speaking test with Mrs Anderson yesterday at 3 pm, but you did not attend. Please note that missed tests cannot normally be repeated free of charge. If there was a serious reason, please contact us within 3 days.
Student Office, Oxbridge Language Centre` },
    taskEn: `You missed your speaking test. Write a letter to the Student Office. In your letter:
• apologise for missing the test
• explain the reason
• ask if you can take the test again
• suggest a time when you are available`,
    task: 'Lemaradtál a szóbeli tesztről. Írj levelet a tanulmányi irodának: kérj bocsánatot, magyarázd meg az okát, kérdezd meg, megismételheted-e, és javasolj időpontot.',
    min: 120, max: 150,
    phrases: [
        ['I am writing to apologise for missing…', 'Azért írok, hogy bocsánatot kérjek, amiért lemaradtam…'],
        ['Unfortunately, I was unable to attend because…', 'Sajnos nem tudtam megjelenni, mert…'],
        ['I had no way of letting you know.', 'Nem volt módom értesíteni Önöket.'],
        ['I would be very grateful if I could…', 'Nagyon hálás lennék, ha…'],
        ['I am available on… / at any time after…', 'Ráérek …-n / … után bármikor.'],
        ['I can send you a doctor\'s certificate.', 'Tudok küldeni orvosi igazolást.'],
        ['I apologise again for any inconvenience.', 'Még egyszer elnézést a kellemetlenségért.'],
        ['Yours faithfully,', 'Tisztelettel,'],
    ],
    template: `Dear Sir or Madam,

I am writing to apologise for missing my ___ on ___.

Unfortunately, I was unable to attend because ___. ___.

I would be very grateful if I could ___. I can ___ if necessary.

I am available ___.

I apologise again for any inconvenience.

Yours faithfully,
___`,
    model: `Dear Sir or Madam,

I am writing to apologise for missing my speaking test with Mrs Anderson yesterday at 3 pm.

Unfortunately, I was unable to attend because my train broke down between two stations, and we had to wait for more than two hours. My phone battery was also dead, so I had no way of letting you know.

I would be very grateful if I could take the test again, as I need the certificate for a job application. I can send you a confirmation from the railway company about the delay if necessary.

I am available every afternoon next week, and also on Saturday morning.

I apologise again for any inconvenience.

Yours faithfully,
Nagy Dániel`,
},
{
    id: 'wl-b1-recommend-friend', level: 'B1', icon: 'fa-thumbs-up', type: 'ajánló levél', ...I,
    title: 'Ajánlás egy barátnak: hova menjen? (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi!
My parents and I are visiting Hungary in July for five days. We want to see Budapest but also something outside the city. Where should we go? What should we eat? Is there anything we should avoid?
Thanks a lot,
Sophie` },
    taskEn: `Reply to Sophie. In your email:
• recommend places to visit in Budapest
• recommend a day trip outside the city
• recommend some Hungarian food
• warn her about one thing`,
    task: 'Sophie a szüleivel jön Magyarországra. Ajánlj helyeket Budapesten, egy egynapos kirándulást, magyar ételeket, és figyelmeztesd valamire.',
    min: 120, max: 150,
    phrases: [
        ['You definitely have to see…', 'Feltétlenül meg kell nézned…'],
        ['I\'d highly recommend…', 'Nagyon ajánlom…'],
        ['It\'s well worth visiting.', 'Nagyon megéri meglátogatni.'],
        ['If you have a free day, you could go to…', 'Ha van egy szabad napotok, elmehetnétek …-ba/be.'],
        ['You must try…', 'Muszáj megkóstolnod…'],
        ['One thing to be careful about is…', 'Egy dologra figyelj oda:…'],
        ['Have a fantastic trip!', 'Fantasztikus utat!'],
    ],
    template: `Hi ___,

Great news that you're coming to Hungary!

In Budapest, you definitely have to see ___. I'd also recommend ___, because ___.

If you have a free day, you could go to ___. It's well worth visiting because ___.

As for food, you must try ___ and ___.

One thing to be careful about is ___.

Have a fantastic trip!
___`,
    model: `Hi Sophie,

Great news that you're coming to Hungary!

In Budapest, you definitely have to see the Parliament and the view from Fisherman's Bastion. I'd also recommend a relaxing afternoon in one of the thermal baths, because it's a very Hungarian experience.

If you have a free day, you could take a train to Szentendre. It's a small, colourful town by the Danube, only forty minutes from the city, and it's full of galleries and cafés.

As for food, you must try fisherman's soup and lángos, which is fried dough with sour cream and cheese. It's not healthy, but it's delicious!

One thing to be careful about is taxis: always use an official company or an app, or you might pay far too much.

Have a fantastic trip!
Viki`,
},
{
    id: 'wl-b1-invitation-formal', level: 'B1', icon: 'fa-envelope-open', type: 'hivatalos meghívó', ...F,
    title: 'Meghívó egy iskolai rendezvényre (hivatalos)', sub: 'Levélíró műhely · hivatalos · 120–150 szó',
    input: { kind: 'Üzenet az igazgatótól', text: `To the Student Council:
Our school is 50 years old this year! Please invite a famous former student to our anniversary celebration on 12 May. We suggest Dr Mark Fenton, the scientist, who studied here in the 1990s. Write to him in English, as he now lives in the UK.
Principal` },
    taskEn: `You are a member of the student council. Write a letter to Dr Mark Fenton. In your letter:
• introduce yourself and explain why you are writing
• give details of the event (date, time, programme)
• ask him to give a short talk
• explain how the school can help with travel and accommodation`,
    task: 'A diákönkormányzat tagjaként hívd meg Dr Mark Fentont, az iskola egykori diákját az 50 éves évfordulóra: mutatkozz be, add meg a részleteket, kérd meg egy rövid előadásra, és írd meg, miben segít az iskola.',
    min: 120, max: 150,
    phrases: [
        ['Dear Dr Fenton,', 'Tisztelt Dr Fenton!'],
        ['I am writing on behalf of the student council of…', 'A … diákönkormányzata nevében írok.'],
        ['We would be honoured if you could attend…', 'Megtiszteltetés lenne számunkra, ha részt venne…'],
        ['The celebration will take place on… at…', 'Az ünnepség …-án … órakor lesz.'],
        ['The programme will include…', 'A program része lesz…'],
        ['Would you be willing to give a short talk about…?', 'Vállalna egy rövid előadást …-ról/ről?'],
        ['The school will cover your travel expenses and accommodation.', 'Az iskola fedezi az utazási és szállásköltségeit.'],
        ['We very much hope you will be able to join us.', 'Nagyon reméljük, hogy el tud jönni.'],
    ],
    template: `Dear ___,

My name is ___ and I am writing on behalf of ___. ___, and we would be honoured if you could attend ___.

The celebration will take place on ___ at ___. The programme will include ___.

Would you be willing to give a short talk about ___?

The school will ___.

We very much hope you will be able to join us.

Yours sincerely,
___`,
    model: `Dear Dr Fenton,

My name is Kiss Anna and I am writing on behalf of the student council of Petőfi Secondary School. This year our school is celebrating its fiftieth anniversary, and we would be honoured if you could attend the celebration as our special guest.

The celebration will take place on 12 May at 10 am in the school hall. The programme will include speeches, a concert by the school choir and an exhibition of old photos.

Would you be willing to give a short talk about your life as a scientist and your memories of the school? Our students would find it very inspiring.

The school will pay for your flight and book a hotel room for you in the town centre for two nights.

We very much hope you will be able to join us.

Yours sincerely,
Kiss Anna`,
},
{
    id: 'wl-b1-invitation-friend', level: 'B1', icon: 'fa-campground', type: 'meghívó', ...I,
    title: 'Meghívó egy közös nyaralásra (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'Üzenet a barátodtól', text: `Hey! I've just finished my exams and I've got two free weeks in August. I really want to do something fun and active, but I don't have any plans yet. Any ideas?
Mia` },
    taskEn: `Write an email to Mia and invite her to go on holiday with you. In your email:
• suggest where to go and why
• describe what you could do there
• explain the travel and accommodation plans
• ask her to reply by a certain date`,
    task: 'Hívd meg Miát egy közös nyaralásra: hova és miért, mit csinálhatnátok, hogyan utaznátok és hol aludnátok, és kérd, hogy egy adott időpontig válaszoljon.',
    min: 120, max: 150,
    phrases: [
        ['I\'ve got a great idea!', 'Van egy szuper ötletem!'],
        ['How about coming with me to…?', 'Mit szólnál, ha eljönnél velem …-ba/be?'],
        ['It would be perfect for us because…', 'Tökéletes lenne nekünk, mert…'],
        ['We could go hiking / canoeing / cycling.', 'Túrázhatnánk / kenuzhatnánk / bringázhatnánk.'],
        ['My uncle has a cottage there, so…', 'A nagybátyámnak van ott egy házikója, így…'],
        ['It wouldn\'t cost much.', 'Nem kerülne sokba.'],
        ['Could you let me know by Friday?', 'Pénteking szólnál?'],
    ],
    template: `Hi ___,

Congratulations on finishing your exams! I've got a great idea: how about coming with me to ___? It would be perfect for us because ___.

We could ___ during the day, and in the evenings we could ___.

We could travel by ___. As for accommodation, ___, so it wouldn't cost much.

Could you let me know by ___?
Love,
___`,
    model: `Hi Mia,

Congratulations on finishing your exams! I've got a great idea: how about coming with me to the Őrség in western Hungary for a week? It would be perfect for us because it's green, quiet and full of things to do outdoors.

We could go cycling and canoeing during the day, and in the evenings we could cook outside and look at the stars. There's also a lake where you can swim.

We could travel by train to Szombathely, and my uncle would pick us up from the station. As for accommodation, he has a small wooden cottage there, so it wouldn't cost much at all.

Could you let me know by Friday? My uncle needs to know how many people are coming.
Love,
Zsuzsi`,
},
{
    id: 'wl-b1-cancel-booking', level: 'B1', icon: 'fa-calendar-xmark', type: 'foglalás módosítása', ...F,
    title: 'Foglalás módosítása (hivatalos)', sub: 'Levélíró műhely · hivatalos · 120–150 szó',
    input: { kind: 'Visszaigazolás', text: `BOOKING CONFIRMATION – Alpine View Apartments, Austria
Guest: [your name] · Apartment for 4 people
Arrival: 20 February · Departure: 27 February
Free changes up to 14 days before arrival. Cancellation after that: 50% fee.` },
    taskEn: `You need to change your booking. Write to the apartment owner. In your letter:
• give your booking details
• explain why you need to change the dates
• suggest new dates
• ask about one more thing (e.g. ski hire, parking)`,
    task: 'Módosítanod kell a foglalásod. Add meg a foglalás adatait, írd meg, miért kell változtatni, javasolj új dátumot, és kérdezz meg még egy dolgot.',
    min: 120, max: 150,
    phrases: [
        ['I am writing regarding my booking for…', 'A … foglalásommal kapcsolatban írok.'],
        ['I am afraid I need to change the dates.', 'Attól tartok, módosítanom kell a dátumokat.'],
        ['due to an unexpected change at work', 'egy váratlan munkahelyi változás miatt'],
        ['Would it be possible to move the booking to…?', 'Át lehetne tenni a foglalást …-ra/re?'],
        ['According to your conditions, …', 'A feltételeik szerint…'],
        ['I would also like to know whether…', 'Azt is szeretném megtudni, hogy…'],
        ['Thank you in advance for your help.', 'Előre is köszönöm a segítségét.'],
    ],
    template: `Dear ___,

I am writing regarding my booking for ___ from ___ to ___.

I am afraid I need to change the dates due to ___.

Would it be possible to move the booking to ___? According to your conditions, ___.

I would also like to know whether ___.

Thank you in advance for your help.

Yours sincerely,
___`,
    model: `Dear Mr Huber,

I am writing regarding my booking for an apartment for four people from 20 to 27 February.

I am afraid I need to change the dates due to an unexpected change at work: my company has scheduled an important conference for that week, and I have to attend it.

Would it be possible to move the booking to 6–13 March? According to your conditions, changes are free up to fourteen days before arrival, so I hope this will not be a problem. If those dates are not available, we would also be happy with any week in March.

I would also like to know whether there is a ski hire shop near the apartments, and whether we can book equipment in advance.

Thank you in advance for your help.

Yours sincerely,
Varga Tamás`,
},
{
    id: 'wl-b1-congratulations', level: 'B1', icon: 'fa-trophy', type: 'gratuláció', ...I,
    title: 'Gratuláció egy barátnak (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'Üzenet a barátodtól', text: `Guess what?! I got the job at the TV company! I start in September. I can't believe it! But it means I have to move to Manchester… I'm excited and scared at the same time.
Hannah` },
    taskEn: `Reply to Hannah. In your email:
• congratulate her
• ask about the new job
• encourage her about moving to a new city
• suggest celebrating together`,
    task: 'Hannah megkapta az állást, de költöznie kell. Gratulálj, kérdezz az állásról, bátorítsd a költözéssel kapcsolatban, és javasolj közös ünneplést.',
    min: 120, max: 150,
    phrases: [
        ['Congratulations! That\'s fantastic news!', 'Gratulálok! Ez fantasztikus hír!'],
        ['I\'m so proud of you.', 'Nagyon büszke vagyok rád.'],
        ['You really deserve it.', 'Tényleg megérdemled.'],
        ['What exactly will you be doing?', 'Pontosan mit fogsz csinálni?'],
        ['It\'s normal to feel nervous.', 'Normális, hogy izgulsz.'],
        ['You\'ll make new friends in no time.', 'Pillanatok alatt új barátokat szerzel.'],
        ['We have to celebrate!', 'Ezt meg kell ünnepelnünk!'],
    ],
    template: `Hi ___,

Congratulations! That's fantastic news! I'm so proud of you – you really deserve it after ___.

Tell me more about the job! What exactly ___? Who ___?

I know moving to ___ is a big step, but ___. You'll ___ in no time.

We have to celebrate! How about ___?
Love,
___`,
    model: `Hi Hannah,

Congratulations! That's fantastic news! I'm so proud of you – you really deserve it after all those applications and interviews.

Tell me more about the job! What exactly will you be doing? Will you work on a particular programme? And do you know your colleagues yet?

I know moving to Manchester is a big step, and it's normal to feel nervous. But remember how scared you were before university, and then you had the best three years of your life! Manchester is a lively, friendly city, and you'll make new friends in no time. And I'll visit you, I promise.

We have to celebrate before you leave! How about dinner at our favourite Thai restaurant on Saturday? My treat!
Love,
Noémi`,
},
{
    id: 'wl-b1-favour', level: 'B1', icon: 'fa-hands-holding', type: 'szívességkérés', ...I,
    title: 'Szívesség kérése (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'A helyzet', text: `You are moving to a new flat next Saturday. You don't have a car, and you have a lot of boxes and some furniture. Your friend Daniel has a big car and lives nearby.` },
    taskEn: `Write an email to Daniel. In your email:
• tell him about your news
• ask him to help you
• explain what exactly you need
• offer something in return`,
    task: 'Költözöl, és nincs autód. Írd meg Danielnek a hírt, kérd meg, hogy segítsen, írd le pontosan, mire van szükséged, és ajánlj fel valamit cserébe.',
    min: 120, max: 150,
    phrases: [
        ['I\'ve got some exciting news:…', 'Van egy izgalmas hírem:…'],
        ['I was wondering if you could help me.', 'Azon gondolkodtam, tudnál-e segíteni.'],
        ['Would you mind…-ing?', 'Megtennéd, hogy…?'],
        ['It would only take a couple of hours.', 'Csak pár órát venne igénybe.'],
        ['I\'d really appreciate it.', 'Nagyon hálás lennék.'],
        ['In return, I\'ll…', 'Cserébe…'],
        ['No worries if you can\'t.', 'Semmi gond, ha nem tudsz.'],
    ],
    template: `Hi ___,

How are you? I've got some exciting news: ___!

The thing is, ___, so I was wondering if you could help me. Would you mind ___?

I need ___. It would only take ___.

In return, I'll ___. I'd really appreciate it, but no worries if you can't.

Thanks,
___`,
    model: `Hi Daniel,

How are you? I've got some exciting news: I've finally found a flat of my own! It's in Újbuda, near the university, and I'm moving in next Saturday.

The thing is, I haven't got a car, and I've got about twenty boxes, a desk and a small sofa. So I was wondering if you could help me. Would you mind bringing your car and helping me carry everything?

I need to take the things from my parents' house in Zugló to the new flat. It's about thirty minutes by car, so it would only take a couple of hours, maybe two trips.

In return, I'll pay for the petrol and cook you dinner in my new kitchen – my famous chicken paprikash! I'd really appreciate it, but no worries if you can't.

Thanks,
Gergő`,
},
{
    id: 'wl-b1-sell-advert', level: 'B1', icon: 'fa-bicycle', type: 'válasz hirdetésre', ...F,
    title: 'Válasz egy eladási hirdetésre (hivatalos)', sub: 'Levélíró műhely · hivatalos · 120–150 szó',
    input: { kind: 'Apróhirdetés', text: `FOR SALE: Mountain bike, 2 years old, excellent condition.
21 gears, new tyres, lights included. £250 or best offer.
Can deliver within 20 km. Contact: Mr J. Wilson, jwilson.bikes@mail.com` },
    taskEn: `You are interested in the bike. Write to Mr Wilson. In your letter:
• say where you saw the advertisement and why you are interested
• ask two questions about the bike
• ask about delivery
• make an offer and suggest a time to see the bike`,
    task: 'Érdekel a hirdetett bicikli. Írd meg, hol láttad és miért érdekel, kérdezz két dolgot róla, kérdezz a szállításról, tegyél ajánlatot és javasolj időpontot.',
    min: 120, max: 150,
    phrases: [
        ['I am writing in response to your advertisement in…', 'A … megjelent hirdetésükre írok.'],
        ['I am interested in buying…', 'Szívesen megvásárolnám…'],
        ['Could you tell me whether…?', 'Meg tudná mondani, hogy…?'],
        ['Has it ever been damaged or repaired?', 'Volt már sérült vagy javított?'],
        ['Would it be possible to deliver it to…?', 'Ki tudná szállítani …-ba/be?'],
        ['I would like to offer…', '…-t ajánlanék érte.'],
        ['Would it be convenient to see it on…?', 'Megfelelne, ha …-n megnézném?'],
    ],
    template: `Dear ___,

I am writing in response to your advertisement in ___. I am interested in buying ___ because ___.

Could you tell me ___? I would also like to know ___.

Would it be possible to deliver it to ___?

I would like to offer ___. Would it be convenient to see ___ on ___?

I look forward to hearing from you.

Yours sincerely,
___`,
    model: `Dear Mr Wilson,

I am writing in response to your advertisement on the local community website. I am interested in buying your mountain bike, because I have just started cycling to work and I would also like to ride in the hills at weekends.

Could you tell me what size the frame is? I am quite tall, about 188 cm. I would also like to know whether the bike has ever been damaged or repaired.

Would it be possible to deliver it to my address in Riverside, which is about fifteen kilometres from you?

If everything is as described, I would like to offer £220. Would it be convenient to see the bike on Saturday morning, so that I can try it?

I look forward to hearing from you.

Yours sincerely,
Fekete Bálint`,
},
{
    id: 'wl-b1-news-friend', level: 'B1', icon: 'fa-newspaper', type: 'hírek barátnak', ...I,
    title: 'Hírek egy régi barátnak (baráti)', sub: 'Levélíró műhely · baráti · 120–150 szó',
    input: { kind: 'E-mail egy régi barátodtól', text: `Hi stranger!
It's been ages since we last wrote to each other. What's new? Are you still working at the bank? Are you still living in the same flat? I want to hear everything!
Jack` },
    taskEn: `Reply to Jack. In your email:
• apologise for not writing
• tell him about a change in your work or studies
• tell him about a change in your home life
• ask him about his news`,
    task: 'Egy régi barátod ír. Kérj bocsánatot, hogy rég írtál, mesélj egy változásról a munkádban vagy tanulmányaidban, egyről az otthoni életedben, és kérdezz vissza.',
    min: 120, max: 150,
    phrases: [
        ['Sorry I haven\'t written for so long.', 'Bocsi, hogy olyan rég nem írtam.'],
        ['I\'ve been really busy because…', 'Nagyon elfoglalt voltam, mert…'],
        ['A lot has happened since…', 'Sok minden történt, mióta…'],
        ['I\'m not working at the bank any more.', 'Már nem a bankban dolgozom.'],
        ['I\'ve just moved / started / finished…', 'Most költöztem / kezdtem / fejeztem be…'],
        ['Anyway, enough about me.', 'De elég rólam.'],
        ['What about you? How\'s…?', 'És veled mi van? Hogy van…?'],
    ],
    template: `Hi ___,

It's great to hear from you! Sorry I haven't written for so long – I've been really busy because ___.

A lot has happened since ___. First of all, I'm not ___ any more. Now I ___.

My home life has changed too: ___.

Anyway, enough about me. What about you? ___?

Write back soon!
___`,
    model: `Hi Jack,

It's great to hear from you! Sorry I haven't written for so long – I've been really busy because of all the changes in my life.

A lot has happened since we last wrote. First of all, I'm not working at the bank any more. Last spring I decided to follow my dream, and now I'm training to be a primary school teacher. It's hard work and I earn less, but I enjoy every day.

My home life has changed too: I've moved out of my little flat in the city, and now I live in a house with a garden in a village near Vác. And I've got a dog called Bodza!

Anyway, enough about me. What about you? Are you still playing in that band? And how is your sister's new baby?

Write back soon!
Petra`,
},
];
