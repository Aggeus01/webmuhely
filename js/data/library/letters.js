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
// ================================================================ B2
{
    id: 'wl-b2-complaint-airline', level: 'B2', icon: 'fa-plane-circle-exclamation', type: 'panaszlevél', ...F,
    title: 'Panasz egy légitársaságnak (hivatalos)', sub: 'Levélíró műhely · hivatalos · 160–200 szó',
    input: { kind: 'E-mail a légitársaságtól', text: `Dear Passenger,
We regret to inform you that your checked baggage did not arrive on flight SK 2047 from Copenhagen to Budapest. We are doing our best to locate it and will deliver it within 48 hours. We apologise for any inconvenience.
SkyNord Customer Relations` },
    taskEn: `Your luggage arrived five days late, and the airline staff were unhelpful. Write a letter of complaint to SkyNord Customer Relations. In your letter:
• describe what happened
• explain how the delay affected your trip
• criticise the way the staff dealt with the problem
• state clearly what compensation you expect`,
    task: 'A csomagod 5 napot késett, a személyzet nem segített. Írd le, mi történt, hogyan érintette az utadat, kifogásold a személyzet hozzáállását, és írd meg pontosan, milyen kártérítést vársz.',
    min: 160, max: 200,
    phrases: [
        ['I am writing to express my dissatisfaction with…', 'Azért írok, hogy kifejezzem elégedetlenségemet … miatt.'],
        ['Despite your assurance that…, …', 'Annak ellenére, hogy biztosítottak arról, hogy…'],
        ['As a result, I was forced to…', 'Ennek következtében kénytelen voltam…'],
        ['To make matters worse,…', 'Hogy még rosszabb legyen,…'],
        ['I found the attitude of your staff unacceptable.', 'Elfogadhatatlannak tartottam a munkatársaik hozzáállását.'],
        ['I enclose copies of the receipts.', 'Mellékelem a nyugták másolatát.'],
        ['I therefore expect full reimbursement of…', 'Ezért elvárom … teljes megtérítését.'],
        ['Should I not receive a satisfactory reply,…', 'Amennyiben nem kapok kielégítő választ,…'],
    ],
    template: `Dear Sir or Madam,

I am writing to express my dissatisfaction with ___ on ___.

Despite your assurance that ___, ___. As a result, I was forced to ___.

To make matters worse, ___. I found the attitude of your staff ___.

I enclose ___. I therefore expect ___.

Should I not receive a satisfactory reply within ___, I will ___.

Yours faithfully,
___`,
    model: `Dear Sir or Madam,

I am writing to express my dissatisfaction with the way my lost luggage was handled after flight SK 2047 from Copenhagen to Budapest on 3 June.

Despite your assurance that my suitcase would be delivered within 48 hours, it arrived five days later. As a result, I was forced to buy clothes, toiletries and a formal suit for a business meeting, which cost me nearly 400 euros. I also missed most of the first day of the conference I was attending, because I had to go shopping.

To make matters worse, every time I phoned your helpline, I waited for over thirty minutes, and the staff could not tell me where my luggage was. One employee even suggested that it was my fault for not travelling with hand luggage only. I found this attitude unacceptable.

I enclose copies of all my receipts. I therefore expect full reimbursement of these costs, as well as appropriate compensation for the inconvenience.

Should I not receive a satisfactory reply within fourteen days, I will refer the matter to the national consumer protection authority.

Yours faithfully,
Molnár Krisztina`,
},
{
    id: 'wl-b2-complaint-neighbour-friend', level: 'B2', icon: 'fa-volume-high', type: 'panaszkodás barátnak', ...I,
    title: 'Panaszkodás egy barátnak és tanácskérés (baráti)', sub: 'Levélíró műhely · baráti · 160–200 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi!
How's life in your new flat? Last time we spoke you sounded a bit stressed. Is everything OK? Tell me what's going on – maybe I can help.
Rob` },
    taskEn: `Reply to Rob. In your email:
• describe the problem you have with your new neighbours
• explain how it affects your everyday life
• say what you have already tried
• ask for his advice`,
    task: 'Rob a lakásodról kérdez. Írd le a problémát az új szomszédokkal, hogyan befolyásolja a mindennapjaidat, mit próbáltál már, és kérj tanácsot.',
    min: 160, max: 200,
    phrases: [
        ['You\'re right, things haven\'t been easy lately.', 'Igazad van, mostanában nem volt könnyű.'],
        ['The thing is,…', 'A helyzet az, hogy…'],
        ['It\'s driving me crazy.', 'Megőrjít.'],
        ['I\'m absolutely exhausted because…', 'Teljesen ki vagyok merülve, mert…'],
        ['I\'ve already tried…, but it didn\'t help.', 'Már próbáltam …-t, de nem segített.'],
        ['I don\'t want to cause a scene.', 'Nem akarok jelenetet rendezni.'],
        ['What would you do if you were me?', 'Te mit tennél a helyemben?'],
        ['Any advice would be really welcome.', 'Bármilyen tanácsnak nagyon örülnék.'],
    ],
    template: `Hi ___,

Thanks for asking. You're right, things haven't been easy lately. The thing is, ___.

It's driving me crazy. I'm ___ because ___, and ___.

I've already tried ___, but ___. I don't want to ___, but ___.

What would you do if you were me? Should I ___ or ___? Any advice would be really welcome.

Hope you're doing well!
___`,
    model: `Hi Rob,

Thanks for asking. You're right, things haven't been easy lately. The thing is, the young couple who moved in upstairs a month ago are incredibly noisy. They play loud music almost every night, often until two or three in the morning, and they seem to have friends over constantly.

It's driving me crazy. I'm absolutely exhausted because I have to get up at six for work, and I've started making silly mistakes in the office. I even fell asleep on the tram last week and missed my stop!

I've already tried knocking on their door and asking them politely to turn it down. They apologised and were quiet for two days, but then it started again. I also left a friendly note, but nothing changed. I don't want to cause a scene, but I can't go on like this.

What would you do if you were me? Should I complain to the landlord, or even call the police next time? Any advice would be really welcome.

Hope you're doing well!
Zoli`,
},
{
    id: 'wl-b2-course-application', level: 'B2', icon: 'fa-user-graduate', type: 'jelentkezés ösztöndíjra', ...F,
    title: 'Jelentkezés egy ösztöndíjas nyári kurzusra (hivatalos)', sub: 'Levélíró műhely · hivatalos · 160–200 szó',
    input: { kind: 'Hirdetés', text: `GREEN FUTURE SUMMER ACADEMY – Edinburgh, 1–21 July
Three weeks of lectures, workshops and field trips on climate and sustainability.
10 full scholarships available for students from Central Europe (course fee, accommodation and meals).
Apply by letter to Dr Fiona McLeod, explaining why you should be selected.` },
    taskEn: `Write a letter of application to Dr McLeod. In your letter:
• explain why you are interested in the course
• describe relevant experience or studies
• explain how you would use what you learn
• explain why you need the scholarship`,
    task: 'Jelentkezz az edinburghi nyári akadémia ösztöndíjára: miért érdekel, milyen tapasztalatod/tanulmányaid vannak, hogyan használnád a tanultakat, és miért van szükséged az ösztöndíjra.',
    min: 160, max: 200,
    phrases: [
        ['I am writing to apply for one of the scholarships advertised…', 'A meghirdetett ösztöndíjak egyikére szeretnék jelentkezni.'],
        ['I have been passionate about… since…', '… óta szenvedélyesen érdekel…'],
        ['I am currently in my second year of…', 'Jelenleg …-on vagyok másodéves.'],
        ['I gained valuable experience in…', 'Értékes tapasztalatot szereztem …-ban/ben.'],
        ['On my return, I intend to…', 'Hazatérésem után szeretném…'],
        ['Without financial support, I would not be able to…', 'Anyagi támogatás nélkül nem tudnék…'],
        ['I would welcome the opportunity to…', 'Örömmel élnék a lehetőséggel, hogy…'],
        ['Thank you for considering my application.', 'Köszönöm, hogy mérlegelik a jelentkezésemet.'],
    ],
    template: `Dear Dr ___,

I am writing to apply for one of the scholarships advertised for ___.

I have been passionate about ___ since ___. I am currently ___.

Last year I gained valuable experience in ___, where I ___.

On my return, I intend to ___.

Without financial support, I would not be able to ___, as ___.

Thank you for considering my application. I look forward to hearing from you.

Yours sincerely,
___`,
    model: `Dear Dr McLeod,

I am writing to apply for one of the scholarships advertised for the Green Future Summer Academy in Edinburgh.

I have been passionate about environmental issues since secondary school, when I started a recycling project in my town. I am currently in my second year of Environmental Engineering at the University of Debrecen, where I am specialising in water management.

Last summer I gained valuable experience as a volunteer with an organisation that cleans up rivers in eastern Hungary. I learnt a great deal about pollution, but I also realised how much I still need to learn about international solutions.

On my return, I intend to share what I have learnt by organising workshops for younger students and writing articles for our university magazine. I would also like to use the knowledge in my thesis.

Without financial support, I would not be able to take part, as the course fee and the cost of living in Scotland are far beyond what my family can afford.

Thank you for considering my application. I look forward to hearing from you.

Yours sincerely,
Balogh Lilla`,
},
{
    id: 'wl-b2-reference', level: 'B2', icon: 'fa-user-check', type: 'ajánlólevél', ...F,
    title: 'Ajánlólevél egy kollégáról (hivatalos)', sub: 'Levélíró műhely · hivatalos · 160–200 szó',
    input: { kind: 'Levél egy cégtől', text: `Dear Sir or Madam,
Ms Réka Fazekas has applied for the position of Team Leader at our company and has given your name as a referee. We would be grateful if you could tell us how long you have known her, describe her main strengths and comment on whether she would be suitable for a leadership role.
Thomas Berg, HR Director, NordTech AB` },
    taskEn: `Réka was your colleague for three years. Write a reference letter to Mr Berg. In your letter:
• explain how you know Réka and for how long
• describe her main skills and personal qualities
• give an example of something she achieved
• say whether you recommend her for the position`,
    task: 'Réka 3 évig a kollégád volt. Írj ajánlólevelet: honnan és mióta ismered, milyen képességei és tulajdonságai vannak, egy konkrét eredménye, és ajánlod-e.',
    min: 160, max: 200,
    phrases: [
        ['I am pleased to recommend…', 'Örömmel ajánlom…'],
        ['I have known her for…, during which time…', '… óta ismerem, és ezalatt…'],
        ['She worked under my supervision as…', 'Az irányításom alatt dolgozott …-ként.'],
        ['She is highly organised, reliable and…', 'Rendkívül szervezett, megbízható és…'],
        ['One of her greatest strengths is…', 'Egyik legnagyobb erőssége…'],
        ['A good example of this is when…', 'Jó példa erre, amikor…'],
        ['I have no hesitation in recommending her for…', 'Habozás nélkül ajánlom … pozícióra.'],
        ['Please do not hesitate to contact me if…', 'Kérem, keressen bátran, ha…'],
    ],
    template: `Dear Mr ___,

I am pleased to recommend ___ for the position of ___.

I have known her for ___, during which time she worked ___ as ___.

She is ___, ___ and ___. One of her greatest strengths is ___.

A good example of this is when ___.

I have no hesitation in recommending her for ___. I am confident that she would ___.

Please do not hesitate to contact me if you require any further information.

Yours sincerely,
___`,
    model: `Dear Mr Berg,

I am pleased to recommend Ms Réka Fazekas for the position of Team Leader at NordTech.

I have known Réka for three years, during which time she worked in my department as a project coordinator at Danube Software Ltd.

Réka is highly organised, reliable and excellent at communicating with people at every level. One of her greatest strengths is her ability to stay calm under pressure and to help others do the same. Her colleagues often turned to her for advice, even though she was not officially their manager.

A good example of this is when our team lost two developers shortly before an important deadline last year. Réka reorganised the schedule, negotiated an extra week with the client and kept the team motivated. As a result, we delivered the project successfully, and the client signed a new contract with us.

I have no hesitation in recommending her for a leadership role. I am confident that she would be a valuable member of your company.

Please do not hesitate to contact me if you require any further information.

Yours sincerely,
Kerekes András
Head of Development, Danube Software Ltd.`,
},
{
    id: 'wl-b2-advice-career', level: 'B2', icon: 'fa-signs-post', type: 'tanácsadó levél', ...I,
    title: 'Tanács egy fontos döntéshez (baráti)', sub: 'Levélíró műhely · baráti · 160–200 szó',
    input: { kind: 'E-mail a barátodtól', text: `Hi,
I need your honest opinion. I've been offered a well-paid job in Germany, but my girlfriend doesn't want to move, and my parents are getting older. Or I could stay here in a job I find boring. I've got to decide by the end of the month. What would you do?
Alex` },
    taskEn: `Reply to Alex. In your email:
• show that you understand his situation
• discuss the advantages and disadvantages of moving
• suggest a possible compromise
• say what you would do in his position`,
    task: 'Alex Németországban kapott jól fizető állást, de a barátnője nem akar költözni, a szülei idősödnek. Mutasd meg, hogy megérted, mérlegeld az előnyöket és hátrányokat, javasolj kompromisszumot, és írd meg, te mit tennél.',
    min: 160, max: 200,
    phrases: [
        ['I can see why you\'re torn.', 'Értem, miért őrlődsz.'],
        ['On the one hand,… On the other hand,…', 'Egyrészt… Másrészt…'],
        ['It\'s a once-in-a-lifetime opportunity.', 'Ez egyszeri lehetőség.'],
        ['The downside is that…', 'A hátránya az, hogy…'],
        ['Have you thought about…?', 'Gondoltál már arra, hogy…?'],
        ['Maybe there\'s a middle way:…', 'Talán van középút:…'],
        ['If I were in your shoes, I\'d…', 'A helyedben én…'],
        ['Whatever you decide, I\'m sure…', 'Bárhogy döntesz, biztos vagyok benne, hogy…'],
    ],
    template: `Hi ___,

Thanks for trusting me with this. I can see why you're torn – ___.

On the one hand, ___. It's a once-in-a-lifetime opportunity, and ___.

On the other hand, ___. The downside is that ___.

Have you thought about ___? Maybe there's a middle way: ___.

If I were in your shoes, I'd ___, because ___.

Whatever you decide, I'm sure ___.
Take care,
___`,
    model: `Hi Alex,

Thanks for trusting me with this. I can see why you're torn – it's one of those decisions where every option has a price.

On the one hand, the job in Germany sounds fantastic. You'd earn much more, gain international experience and finally do something that excites you. It's a once-in-a-lifetime opportunity, and you might regret it if you say no.

On the other hand, your relationship and your family are important to you. The downside is that you'd see your parents only a few times a year, and long-distance relationships can be really tough.

Have you thought about asking the company if you could work partly from home? Many firms allow that now. Maybe there's a middle way: you could try it for one year, and your girlfriend could visit you first to see if she likes the city.

If I were in your shoes, I'd accept the job but agree on a clear trial period, because staying in a boring job for years would make you unhappy too.

Whatever you decide, I'm sure you'll make it work.
Take care,
Dávid`,
},
{
    id: 'wl-b2-apology-company', level: 'B2', icon: 'fa-headset', type: 'bocsánatkérés cég nevében', ...F,
    title: 'Bocsánatkérés egy ügyféltől a cég nevében (hivatalos)', sub: 'Levélíró műhely · hivatalos · 160–200 szó',
    input: { kind: 'Panaszlevél egy ügyféltől', text: `Dear Sir or Madam,
I booked your company's "Danube Evening Cruise with Dinner" for my parents' 40th wedding anniversary. The boat left 45 minutes late, the dinner was nothing like the menu on your website, and the live music you promised never appeared. This was supposed to be a special evening. I expect an explanation.
Mrs Karen Lewis` },
    taskEn: `You work in the customer service department of the cruise company. Reply to Mrs Lewis. In your letter:
• apologise and show that you understand her disappointment
• explain what went wrong
• describe what the company is doing to prevent it from happening again
• offer appropriate compensation`,
    task: 'Egy hajós cég ügyfélszolgálatán dolgozol. Válaszolj a panaszra: kérj bocsánatot, magyarázd meg, mi történt, írd le, mit tesz a cég, és ajánlj kártérítést.',
    min: 160, max: 200,
    phrases: [
        ['Thank you for taking the time to write to us.', 'Köszönjük, hogy időt szánt arra, hogy írjon nekünk.'],
        ['Please accept our sincere apologies for…', 'Kérem, fogadja őszinte bocsánatkérésünket … miatt.'],
        ['I fully understand how disappointing…', 'Teljesen megértem, mennyire csalódást keltő…'],
        ['Having looked into the matter, I can explain that…', 'Utánajártam a dolognak, és elmondhatom, hogy…'],
        ['This is no excuse, however.', 'Ez azonban nem mentség.'],
        ['To ensure this does not happen again, we have…', 'Hogy ez ne fordulhasson elő újra, …'],
        ['As a gesture of goodwill, we would like to offer…', 'Jóindulatunk jeléül szeretnénk felajánlani…'],
        ['We hope to have the opportunity to welcome you again.', 'Reméljük, lesz alkalmunk újra vendégül látni.'],
    ],
    template: `Dear Mrs ___,

Thank you for taking the time to write to us. Please accept our sincere apologies for ___. I fully understand how disappointing ___.

Having looked into the matter, I can explain that ___. This is no excuse, however, and ___.

To ensure this does not happen again, we have ___.

As a gesture of goodwill, we would like to offer ___.

We hope to have the opportunity to welcome ___ again.

Yours sincerely,
___`,
    model: `Dear Mrs Lewis,

Thank you for taking the time to write to us. Please accept our sincere apologies for the problems on the Danube Evening Cruise on 18 August. I fully understand how disappointing it must have been, especially on such a special occasion for your parents.

Having looked into the matter, I can explain that a technical fault was discovered shortly before departure, and our engineers needed time to repair it. Unfortunately, our regular chef was also ill that evening, and the band cancelled at the last minute. This is no excuse, however, and our staff should have informed all guests immediately and offered alternatives.

To ensure this does not happen again, we have introduced a new procedure: guests will now be contacted by text message about any delay, and we have agreed with a second band that can replace the first one at short notice.

As a gesture of goodwill, we would like to offer a full refund of the price you paid, as well as two free tickets for your parents for any cruise this year.

We hope to have the opportunity to welcome your family again.

Yours sincerely,
Simon Péter
Customer Service Manager`,
},
{
    id: 'wl-b2-enquiry-school', level: 'B2', icon: 'fa-language', type: 'részletes érdeklődés', ...F,
    title: 'Részletes érdeklődés egy nyelviskolánál (hivatalos)', sub: 'Levélíró műhely · hivatalos · 160–200 szó',
    input: { kind: 'Hirdetés', text: `ATLANTIC ENGLISH COLLEGE, Dublin
General English · Business English · Exam preparation (B2, C1)
Courses from 2 to 12 weeks · Host family or student residence
Small groups · Afternoon social programme
Contact: admissions@atlanticenglish.ie` },
    taskEn: `You want to take an exam preparation course in Dublin next summer. Write to the college. In your letter:
• introduce yourself and say what level you are
• ask about the exam preparation courses
• ask about accommodation options
• ask about one other thing that is important to you`,
    task: 'Jövő nyáron vizsgafelkészítőre mennél Dublinba. Mutatkozz be és add meg a szinted, kérdezz a vizsgafelkészítő kurzusokról, a szállásról és még egy fontos dologról.',
    min: 160, max: 200,
    phrases: [
        ['I am writing to enquire about…', 'Azért írok, hogy érdeklődjek … iránt.'],
        ['I am a … from Hungary and my current level is…', '… vagyok Magyarországról, jelenlegi szintem…'],
        ['I would be grateful if you could provide information on…', 'Hálás lennék, ha tájékoztatást adnának …-ról/ről.'],
        ['In particular, I would like to know…', 'Különösen azt szeretném tudni, hogy…'],
        ['Could you also let me know whether…?', 'Azt is meg tudnák írni, hogy…?'],
        ['As far as accommodation is concerned,…', 'Ami a szállást illeti,…'],
        ['Finally, it is important for me that…', 'Végül fontos számomra, hogy…'],
        ['I look forward to your reply.', 'Várom válaszukat.'],
    ],
    template: `Dear Sir or Madam,

I am writing to enquire about ___. I am a ___ from Hungary and my current level is ___.

I would be grateful if you could provide information on ___. In particular, I would like to know ___. Could you also let me know whether ___?

As far as accommodation is concerned, ___.

Finally, it is important for me that ___.

I look forward to your reply.

Yours faithfully,
___`,
    model: `Dear Sir or Madam,

I am writing to enquire about your exam preparation courses next summer. I am a 24-year-old nurse from Hungary and my current level of English is a strong B2. I would like to take the C1 exam in September, as I am planning to work in Ireland.

I would be grateful if you could provide information on the length and timetable of your C1 preparation courses. In particular, I would like to know how many hours of lessons there are per week and whether the course includes practice tests under exam conditions. Could you also let me know whether you can register students for the exam itself?

As far as accommodation is concerned, I would prefer to stay with a host family, as I would like to practise my English as much as possible. Could you tell me the price per week and whether meals are included?

Finally, it is important for me that I can practise medical vocabulary. Do you offer any optional classes in English for healthcare?

I look forward to your reply.

Yours faithfully,
Pintér Zsófia`,
},
{
    id: 'wl-b2-editor', level: 'B2', icon: 'fa-newspaper', type: 'olvasói levél', ...F,
    title: 'Olvasói levél egy újságnak (hivatalos)', sub: 'Levélíró műhely · hivatalos · 160–200 szó',
    input: { kind: 'Cikk egy helyi újságban', text: `CITY TO CLOSE YOUTH CENTRE
The council announced yesterday that the Riverside Youth Centre will close in January to save money. "Young people today spend most of their time online anyway," said a council spokesperson. The building may be sold to a private company to build a car park.` },
    taskEn: `You have read the article and you disagree with the decision. Write a letter to the editor of the newspaper. In your letter:
• say why you are writing
• explain what the youth centre means to young people
• respond to the spokesperson's comment
• suggest an alternative solution`,
    task: 'Olvastad, hogy bezárják az ifjúsági központot. Írj olvasói levelet: miért írsz, mit jelent a központ a fiataloknak, reagálj a szóvivő mondatára, és javasolj más megoldást.',
    min: 160, max: 200,
    phrases: [
        ['I am writing in response to your article on…', 'A … szóló cikkükre reagálva írok.'],
        ['I was shocked to read that…', 'Megdöbbenve olvastam, hogy…'],
        ['For many young people, the centre is…', 'Sok fiatal számára a központ…'],
        ['I strongly disagree with the claim that…', 'Határozottan nem értek egyet azzal az állítással, hogy…'],
        ['In fact, …', 'Valójában…'],
        ['Surely there must be another way to…', 'Biztosan van más módja is annak, hogy…'],
        ['One possible solution would be to…', 'Egy lehetséges megoldás az lenne, hogy…'],
        ['I urge the council to reconsider…', 'Arra kérem a képviselő-testületet, gondolja újra…'],
    ],
    template: `Dear Editor,

I am writing in response to your article on ___. I was shocked to read that ___.

For many young people, the centre is ___. ___.

I strongly disagree with the claim that ___. In fact, ___.

Surely there must be another way to ___. One possible solution would be to ___.

I urge the council to reconsider ___.

Yours faithfully,
___`,
    model: `Dear Editor,

I am writing in response to your article on the planned closure of the Riverside Youth Centre. As a regular visitor for the past six years, I was shocked to read that the council wants to sell the building for a car park.

For many young people, the centre is a second home. It offers free homework help, a music studio and sports clubs, and above all, it is a safe place where teenagers can meet in the evenings instead of hanging around on the streets.

I strongly disagree with the claim that young people spend most of their time online anyway. In fact, the centre is full every afternoon, and its football and drama groups have waiting lists. If it closes, many teenagers will have nowhere else to go, and they will indeed end up spending all their free time in front of a screen.

Surely there must be another way to save money. One possible solution would be to rent out some of the rooms to local businesses in the mornings, when the centre is not used.

I urge the council to reconsider its decision.

Yours faithfully,
Kardos Máté`,
},
{
    id: 'wl-b2-thanks-host', level: 'B2', icon: 'fa-house-chimney-user', type: 'köszönőlevél', ...I,
    title: 'Köszönőlevél a vendéglátó családnak (baráti)', sub: 'Levélíró műhely · baráti · 160–200 szó',
    input: { kind: 'E-mail a vendéglátó családtól', text: `Dear [your name],
We hope you got home safely! The house feels very quiet without you. The children keep asking when you're coming back. Did you manage to finish your project? Let us know how everything is going.
Love,
The Millers` },
    taskEn: `You spent a month with the Miller family in Canada. Reply to their email. In your email:
• thank them for their hospitality
• mention some special memories
• explain how the stay helped you
• invite them to visit you`,
    task: 'Egy hónapot töltöttél a kanadai Miller családnál. Köszönd meg a vendéglátást, említs különleges emlékeket, írd meg, miben segített az ott tartózkodás, és hívd meg őket.',
    min: 160, max: 200,
    phrases: [
        ['I can\'t thank you enough for…', 'Nem tudom eléggé megköszönni…'],
        ['You made me feel like part of the family.', 'Úgy éreztem magam, mintha a család tagja lennék.'],
        ['I\'ll never forget the day when…', 'Soha nem felejtem el azt a napot, amikor…'],
        ['It was the highlight of my stay.', 'Ez volt az ott tartózkodásom fénypontja.'],
        ['Thanks to you, I…', 'Nektek köszönhetően…'],
        ['My English has improved enormously.', 'Rengeteget fejlődött az angolom.'],
        ['You\'re always welcome to stay with us.', 'Mindig szívesen látunk titeket.'],
        ['Give my love to…', 'Puszilom …-t.'],
    ],
    template: `Dear ___,

Thanks for your lovely email – I got home safely, but I miss you all already!

I can't thank you enough for ___. You made me feel ___.

I'll never forget ___. And ___ was the highlight of my stay.

Thanks to you, I ___. ___.

You're always welcome to stay with us. ___.

Give my love to ___!
___`,
    model: `Dear Millers,

Thanks for your lovely email – I got home safely, but I miss you all already! My house feels quiet too, without the children's laughter and the dog barking at the postman.

I can't thank you enough for the wonderful month I spent with you. From the very first evening, you made me feel like part of the family, and you were so patient with my English.

I'll never forget the weekend at the lake, when Tom tried to teach me to paddle a canoe and we both fell into the water! And the Thanksgiving dinner with your whole family was the highlight of my stay.

Thanks to you, I finished my research project on time, and my English has improved enormously. I'm much more confident when I speak now, and my supervisor was really impressed with my presentation.

You're always welcome to stay with us in Hungary. Why don't you come next summer? I'd love to show you Lake Balaton and cook you a real Hungarian goulash.

Give my love to Emma and Jack!
Kriszta`,
},
// ================================================================ C1
{
    id: 'wl-c1-complaint-compensation', level: 'C1', icon: 'fa-scale-balanced', type: 'panaszlevél kártérítési igénnyel', ...F,
    title: 'Panasz és kártérítési igény egy építőcégnek (hivatalos)', sub: 'Levélíró műhely · hivatalos · 220–260 szó',
    input: { kind: 'A szerződés részlete és a cég e-mailje', text: `CONTRACT EXTRACT – BrightHome Renovations Ltd.
"The company guarantees completion of the kitchen renovation within six weeks of the start date (1 March). In the event of delays caused by the company, the client will receive compensation of 1% of the total price per day."

Email from the company, 2 May:
"Dear Customer, due to supplier issues beyond our control, the completion date has been moved to the end of May. We thank you for your understanding."` },
    taskEn: `The renovation of your kitchen is now seven weeks late, and the quality of the work is poor. Write a formal letter to the managing director of BrightHome Renovations. In your letter:
• outline the history of the problem
• challenge the company's explanation, referring to the contract
• describe the defects in the work completed so far
• set out clearly what you require and by when`,
    task: 'A konyhafelújítás 7 hetet késik, a munka minősége rossz. Írj hivatalos levelet a cégvezetőnek: foglald össze az előzményeket, vitasd a cég magyarázatát a szerződésre hivatkozva, írd le a hibákat, és fogalmazd meg pontosan, mit és mikorra követelsz.',
    min: 220, max: 260,
    phrases: [
        ['I am writing to draw your attention to…', 'Azért írok, hogy felhívjam a figyelmét …-ra/re.'],
        ['Under the terms of our contract,…', 'Szerződésünk feltételei értelmében…'],
        ['I find it difficult to accept that…', 'Nehezen tudom elfogadni, hogy…'],
        ['At no point was I informed that…', 'Egyetlen alkalommal sem tájékoztattak arról, hogy…'],
        ['Furthermore, the work carried out so far falls well below…', 'Ráadásul az eddig elvégzett munka messze elmarad…'],
        ['I am therefore entitled to…', 'Ezért jogosult vagyok …-ra/re.'],
        ['I must insist that…', 'Ragaszkodnom kell ahhoz, hogy…'],
        ['Failing this, I shall have no choice but to…', 'Ennek hiányában nem lesz más választásom, mint…'],
    ],
    template: `Dear ___,

I am writing to draw your attention to ___, which ___.

Under the terms of our contract, ___. However, ___.

I find it difficult to accept that ___. At no point was I informed that ___.

Furthermore, the work carried out so far falls well below ___: ___.

I am therefore entitled to ___. I must insist that ___ by ___.

Failing this, I shall have no choice but to ___.

Yours sincerely,
___`,
    model: `Dear Mr Harrison,

I am writing to draw your attention to the serious delays and shortcomings in the renovation of my kitchen, which your company began on 1 March.

Under the terms of our contract, the work was guaranteed to be completed within six weeks, that is, by 12 April. However, it is now seven weeks past that date, and the kitchen remains unusable. My family has been forced to rely on takeaway meals for over three months.

I find it difficult to accept your explanation that the delay is due to "supplier issues beyond your control". At no point during March or April was I informed of any such problem; on the contrary, your site manager repeatedly assured me that everything was on schedule. Moreover, the contract makes no exception for supplier delays.

Furthermore, the work carried out so far falls well below an acceptable standard: several wall tiles are already cracked, two cupboard doors do not close properly, and the new sink leaks whenever it is used.

I am therefore entitled to compensation of 1% of the total price for each day of delay, as stated in clause 7. I must insist that the defects are repaired and the work completed by 15 June, and that the compensation is paid within thirty days.

Failing this, I shall have no choice but to take legal advice and pursue the matter through the courts.

Yours sincerely,
Dr Szilágyi Márta`,
},
{
    id: 'wl-c1-editor-tourism', level: 'C1', icon: 'fa-city', type: 'olvasói levél', ...F,
    title: 'Olvasói levél: túlturizmus a városban (hivatalos)', sub: 'Levélíró műhely · hivatalos · 220–260 szó',
    input: { kind: 'Vélemény egy újságban', text: `TOURISTS ARE THE BEST THING THAT EVER HAPPENED TO OUR CITY
"Anyone complaining about tourism should remember where the money comes from. Hotels, restaurants and bars employ thousands of local people. Without visitors, our old town would be empty and our economy would collapse. Residents should stop moaning and start smiling."
– Column by Martin Reeves, Tourism Board` },
    taskEn: `Write a letter to the editor responding to Martin Reeves's column. In your letter:
• acknowledge the benefits of tourism he mentions
• describe the negative effects on local residents
• challenge his tone and his conclusion
• propose measures that could balance the interests of tourists and residents`,
    task: 'Reagálj egy rovatvezető cikkére a turizmusról: ismerd el az előnyöket, írd le a lakókra gyakorolt negatív hatásokat, vitasd a hangnemét és következtetését, és javasolj kiegyensúlyozó intézkedéseket.',
    min: 220, max: 260,
    phrases: [
        ['I read Martin Reeves\'s column with considerable interest – and some dismay.', 'Nagy érdeklődéssel – és némi megdöbbenéssel – olvastam…'],
        ['There is no denying that…', 'Tagadhatatlan, hogy…'],
        ['What the column fails to mention, however, is…', 'Amit a cikk viszont elmulaszt megemlíteni:…'],
        ['Residents have been priced out of…', 'A lakókat kiszorították az árak…'],
        ['To dismiss these concerns as "moaning" is…', 'Ezeket az aggodalmakat „nyafogásnak” titulálni…'],
        ['A more balanced approach would involve…', 'Egy kiegyensúlyozottabb megközelítés magában foglalná…'],
        ['Measures such as… have proved effective in…', 'Az olyan intézkedések, mint …, hatékonynak bizonyultak …-ban/ben.'],
        ['Tourism should serve the city, not the other way round.', 'A turizmusnak a várost kell szolgálnia, nem fordítva.'],
    ],
    template: `Dear Editor,

I read ___'s column with considerable interest – and some dismay.

There is no denying that ___. ___.

What the column fails to mention, however, is ___. ___.

To dismiss these concerns as ___ is ___.

A more balanced approach would involve ___. Measures such as ___ have proved effective in ___.

___.

Yours faithfully,
___`,
    model: `Dear Editor,

I read Martin Reeves's column on tourism with considerable interest – and some dismay.

There is no denying that visitors bring money and jobs to our city. Many of my neighbours work in hotels and restaurants, and the restoration of several historic buildings would hardly have been possible without income from tourism.

What the column fails to mention, however, is the price residents are paying. In the old town, short-term holiday lets have pushed rents so high that young families and elderly people on fixed incomes have been forced to move out. Grocery shops have been replaced by souvenir stalls, and noise from late-night bars makes sleep almost impossible at weekends. A neighbourhood without residents is not a living city; it is a stage set.

To dismiss these concerns as "moaning" is both insulting and short-sighted. If the people who live here no longer feel at home, the very atmosphere that attracts visitors will disappear.

A more balanced approach would involve limiting the number of short-term rentals in the historic centre, introducing a modest tourist tax to fund local services, and enforcing existing noise regulations. Measures such as these have proved effective in cities like Amsterdam and Barcelona, without driving tourists away.

Tourism should serve the city, not the other way round.

Yours faithfully,
Bodnár Gábor`,
},
{
    id: 'wl-c1-proposal-council', level: 'C1', icon: 'fa-landmark', type: 'javaslat az önkormányzatnak', ...F,
    title: 'Javaslat az önkormányzatnak (hivatalos)', sub: 'Levélíró műhely · hivatalos · 220–260 szó',
    input: { kind: 'Felhívás az önkormányzat honlapján', text: `HAVE YOUR SAY! – Community Fund 2027
The town council has set aside €50,000 to improve life in our town. Residents are invited to submit proposals explaining what the money should be spent on, who would benefit, and how the project would be managed. The best proposal will be funded.` },
    taskEn: `Write a letter to the council putting forward your proposal. In your letter:
• describe the project you are proposing
• explain why it is needed and who would benefit
• outline how the money would be spent and how the project would be run
• anticipate one possible objection and respond to it`,
    task: 'Az önkormányzat 50 000 eurót oszt ki. Írj levelet a javaslatoddal: mi a projekt, miért kell és kinek jó, hogyan költenéd el a pénzt és ki működtetné, és válaszolj előre egy lehetséges ellenvetésre.',
    min: 220, max: 260,
    phrases: [
        ['I would like to put forward a proposal for…', 'Szeretnék javaslatot tenni …-ra/re.'],
        ['The project would aim to…', 'A projekt célja … lenne.'],
        ['At present, there is a lack of…', 'Jelenleg hiány van …-ból/ből.'],
        ['Those who would benefit most include…', 'Leginkább … járnának jól.'],
        ['The bulk of the funding would be allocated to…', 'A támogatás nagy része …-ra/re menne.'],
        ['The day-to-day running would be the responsibility of…', 'A napi működtetésért … felelne.'],
        ['It could be argued that… However,…', 'Lehet azzal érvelni, hogy… Azonban…'],
        ['I am convinced that this project would…', 'Meggyőződésem, hogy ez a projekt…'],
    ],
    template: `Dear Councillors,

I would like to put forward a proposal for ___. The project would aim to ___.

At present, there is a lack of ___. Those who would benefit most include ___.

The bulk of the funding would be allocated to ___. ___. The day-to-day running would be the responsibility of ___.

It could be argued that ___. However, ___.

I am convinced that this project would ___.

Yours faithfully,
___`,
    model: `Dear Councillors,

I would like to put forward a proposal for a community garden and outdoor learning space on the unused land behind the public library. The project would aim to bring together residents of all ages while promoting healthy eating and environmental awareness.

At present, there is a lack of green spaces where people can meet informally, particularly in the eastern part of town, where most residents live in blocks of flats without gardens. Those who would benefit most include families with young children, elderly people who live alone, and the two primary schools nearby, which could use the garden for biology lessons.

The bulk of the funding would be allocated to preparing the land, building raised beds and a small greenhouse, and installing a water supply and benches. Around €8,000 would be reserved for tools, seeds and workshops during the first two years. The day-to-day running would be the responsibility of a volunteer association, supported by the library staff, with plots allocated to residents for a small annual fee.

It could be argued that such projects often fail once the initial enthusiasm fades. However, over sixty residents have already signed up to volunteer, and the fees would cover running costs, making the garden self-sustaining.

I am convinced that this project would make a lasting difference to the quality of life in our town.

Yours faithfully,
Lengyel Orsolya`,
},
{
    id: 'wl-c1-cover-letter', level: 'C1', icon: 'fa-file-signature', type: 'motivációs levél', ...F,
    title: 'Motivációs levél egy nemzetközi szervezetnek (hivatalos)', sub: 'Levélíró műhely · hivatalos · 220–260 szó',
    input: { kind: 'Álláshirdetés', text: `EUROPEAN CULTURAL EXCHANGE FOUNDATION – Brussels
Programme Officer (full-time, 2-year contract)
We are looking for a motivated professional to coordinate exchange programmes for young artists across Europe.
Requirements: degree in a relevant field · project management experience · excellent English; a second EU language is an advantage · strong intercultural skills
Please send a CV and a cover letter explaining how your profile matches the role.` },
    taskEn: `Write a cover letter for the position. In your letter:
• state which position you are applying for and why it appeals to you
• show how your education and experience match the requirements
• demonstrate your intercultural skills with an example
• explain what you could contribute to the foundation`,
    task: 'Írj motivációs levelet a brüsszeli alapítvány programkoordinátori állására: melyik állásra jelentkezel és miért vonz, hogyan illik hozzá a végzettséged és tapasztalatod, egy példa a kultúrák közötti készségeidre, és mivel járulnál hozzá.',
    min: 220, max: 260,
    phrases: [
        ['I wish to apply for the post of…, as advertised on…', 'Szeretnék jelentkezni a … meghirdetett … állásra.'],
        ['The role particularly appeals to me because…', 'A pozíció különösen vonz, mert…'],
        ['I hold a degree in… from…', '… diplomám van a …-ról/ről.'],
        ['In my current position as…, I am responsible for…', 'Jelenlegi …-i munkakörömben én felelek …-ért.'],
        ['This experience has equipped me with…', 'Ez a tapasztalat … vértezett fel.'],
        ['I am fluent in… and have a working knowledge of…', '… nyelven folyékonyan beszélek, és … nyelven munkaszinten.'],
        ['I believe I could make a valuable contribution to…', 'Úgy vélem, értékesen hozzá tudnék járulni …-hoz/hez.'],
        ['I would welcome the opportunity to discuss my application further.', 'Örömmel beszélném meg részletesebben a jelentkezésemet.'],
    ],
    template: `Dear Sir or Madam,

I wish to apply for the post of ___, as advertised on ___. The role particularly appeals to me because ___.

I hold a degree in ___ from ___. In my current position as ___, I am responsible for ___. This experience has equipped me with ___.

I am fluent in ___ and have a working knowledge of ___. ___.

I believe I could make a valuable contribution to ___ by ___.

I would welcome the opportunity to discuss my application further.

Yours faithfully,
___`,
    model: `Dear Sir or Madam,

I wish to apply for the post of Programme Officer, as advertised on your website. The role particularly appeals to me because it combines my two professional passions: the arts and international cooperation.

I hold a master's degree in Cultural Management from Eötvös Loránd University. In my current position as project coordinator at a contemporary art centre in Budapest, I am responsible for planning residencies for foreign artists, managing budgets of up to €200,000 and reporting to EU funding bodies. This experience has equipped me with strong organisational skills and the ability to meet demanding deadlines.

I am fluent in English and Hungarian and have a working knowledge of French. More importantly, I have learnt that intercultural work is about more than language. Last year, for example, a joint exhibition nearly collapsed because Finnish and Italian participants had very different expectations about planning and deadlines. By arranging an informal meeting in which each group explained its working style, I helped them find a compromise, and the exhibition opened on time to excellent reviews.

I believe I could make a valuable contribution to the foundation by bringing practical experience of Central European cultural networks, which are currently under-represented in many exchange programmes.

I would welcome the opportunity to discuss my application further.

Yours faithfully,
Vörös Eszter`,
},
{
    id: 'wl-c1-informal-catchup', level: 'C1', icon: 'fa-mug-saucer', type: 'baráti levél véleménnyel', ...I,
    title: 'Baráti levél: vélemény egy vitás kérdésről (baráti)', sub: 'Levélíró műhely · baráti · 200–240 szó',
    input: { kind: 'E-mail egy régi barátodtól', text: `Hey you!
Big news here: my sister has decided to home-school her two kids. Half the family thinks she's brilliant, the other half thinks she's lost her mind. I honestly don't know what to think. You're a teacher – what's your take on it? And how are things with you? It's been far too long!
Chloe` },
    taskEn: `Reply to Chloe. In your email:
• react to her news
• give your balanced opinion on home-schooling, drawing on your experience
• suggest what her sister should consider
• share some news of your own`,
    task: 'Chloe húga otthon akarja taníttatni a gyerekeit. Reagálj a hírre, mondd el kiegyensúlyozott véleményed a tapasztalataid alapján, javasold, mit vegyen figyelembe a húga, és mesélj saját hírekről.',
    min: 200, max: 240,
    phrases: [
        ['Wow, that\'s quite a bombshell!', 'Hű, ez aztán a bomba hír!'],
        ['I can see why the family is divided.', 'Értem, miért oszlik meg a család.'],
        ['From what I\'ve seen in my job,…', 'Abból, amit a munkám során láttam,…'],
        ['It can work brilliantly, provided that…', 'Remekül működhet, feltéve, hogy…'],
        ['What worries me slightly is…', 'Ami egy kicsit aggaszt, az…'],
        ['If I were her, I\'d think long and hard about…', 'A helyében alaposan átgondolnám…'],
        ['As for me, life has been…', 'Ami engem illet, az élet…'],
        ['We really must catch up properly soon.', 'Tényleg rendesen be kell pótolnunk mindent mihamarabb.'],
    ],
    template: `Hi ___,

Wow, that's quite a bombshell! I can see why ___.

From what I've seen in my job, ___. It can work brilliantly, provided that ___. What worries me slightly is ___.

If I were her, I'd think long and hard about ___. ___.

As for me, ___.

We really must catch up properly soon!
Lots of love,
___`,
    model: `Hi Chloe,

Wow, that's quite a bombshell! I can see why the family is divided – it's the kind of decision people have very strong feelings about.

From what I've seen in my job, there's no simple answer. A few of my former students were home-schooled for a couple of years, and academically they were often ahead of their classmates, because they'd had lessons tailored to their pace. It can work brilliantly, provided that the parent is organised, patient and genuinely enjoys teaching. What worries me slightly is the social side. School isn't just about maths and grammar; it's where kids learn to deal with people they didn't choose, handle conflict and cope with the odd unfair teacher!

If I were her, I'd think long and hard about how the kids will spend time with other children – clubs, sports teams, home-schooling groups. I'd also make it a trial year rather than a permanent decision, and ask the kids what they think.

As for me, life has been hectic but good. I've just been made head of the English department, which means more meetings and less sleep, and we've adopted a rescue cat called Pogácsa who has taken over the house.

We really must catch up properly soon – maybe a video call next weekend?
Lots of love,
Judit`,
},
{
    id: 'wl-c1-formal-apology-event', level: 'C1', icon: 'fa-calendar-minus', type: 'hivatalos lemondás', ...F,
    title: 'Előadás lemondása és pótlás felajánlása (hivatalos)', sub: 'Levélíró műhely · hivatalos · 220–260 szó',
    input: { kind: 'E-mail a konferencia szervezőjétől', text: `Dear Speaker,
We are delighted to confirm your keynote presentation at the International Teaching Conference in Vienna on 14 October. Your session will open the conference, and over 400 participants have already registered. Please send us your presentation slides by 30 September.
Kind regards,
Prof. Ingrid Hofmann, Conference Chair` },
    taskEn: `A serious family matter means you can no longer travel to Vienna. Write to Prof. Hofmann. In your letter:
• apologise and explain the situation with appropriate discretion
• acknowledge the difficulties this may cause
• offer at least two alternative solutions
• express your hope for future cooperation`,
    task: 'Komoly családi ügy miatt nem tudsz Bécsbe utazni a konferenciára, ahol nyitóelőadást tartanál. Kérj bocsánatot tapintatosan, ismerd el a nehézséget, ajánlj legalább két megoldást, és fejezd ki a jövőbeli együttműködés reményét.',
    min: 220, max: 260,
    phrases: [
        ['It is with great regret that I must inform you…', 'Nagy sajnálattal kell tájékoztatnom…'],
        ['Owing to unforeseen family circumstances,…', 'Előre nem látható családi körülmények miatt…'],
        ['I am fully aware of the inconvenience this may cause.', 'Teljesen tisztában vagyok vele, milyen kellemetlenséget okozhat ez.'],
        ['particularly at such short notice', 'különösen ilyen rövid határidővel'],
        ['In order to minimise the disruption, I would like to propose…', 'Hogy a lehető legkisebb legyen a fennakadás, szeretném javasolni…'],
        ['Alternatively,…', 'Vagy pedig…'],
        ['I would be more than happy to…', 'Több mint szívesen…'],
        ['I very much hope that there will be an opportunity to…', 'Nagyon remélem, hogy lesz alkalom…'],
    ],
    template: `Dear Professor ___,

It is with great regret that I must inform you that ___.

Owing to unforeseen family circumstances, ___.

I am fully aware of the inconvenience this may cause, particularly ___.

In order to minimise the disruption, I would like to propose ___. Alternatively, ___. I would be more than happy to ___.

I very much hope that there will be an opportunity to ___.

Yours sincerely,
___`,
    model: `Dear Professor Hofmann,

It is with great regret that I must inform you that I will no longer be able to travel to Vienna to deliver the keynote presentation on 14 October.

Owing to unforeseen family circumstances, I need to remain in Budapest for the coming weeks to care for a close relative who has been taken seriously ill. I hope you will understand that I would prefer not to go into further detail.

I am fully aware of the inconvenience this may cause, particularly at such short notice and given that my session was planned to open the conference. Please accept my sincere apologies to you and to the organising committee.

In order to minimise the disruption, I would like to propose two possible solutions. First, I could deliver the presentation live via video link, provided that the venue has the necessary equipment; I would, of course, be available for questions from the audience. Alternatively, my colleague Dr Péter Kálmán, with whom I have conducted the research on which the talk is based, has kindly agreed to present it in person in my place. I would be more than happy to send you his details and the finished slides by 30 September as planned.

I very much hope that there will be an opportunity to attend one of your future conferences and to thank you in person for your understanding.

Yours sincerely,
Dr Takács Ildikó`,
},
];
