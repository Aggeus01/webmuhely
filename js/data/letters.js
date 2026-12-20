// Levelíró műhely: a felhasznalo sajat gyakorlo leveleibol keszult, javitott mintalevelek
// (koszono, panasz, szobafoglalas, allasjelentkezes, informaciokeres) es a tipikus hibak leckeje.

const FORMAL_FRAME = [
    ['A te címed (jobb felső sarok)', 'Név, utca, házszám, irányítószám, város, ország – a te adataid.'],
    ['A címzett címe (bal oldalt, lejjebb)', 'Cég / szálloda neve és címe.'],
    ['Dátum', '23 August 2025 (brit) vagy 23.08.2025 – a dátum a te címed alá kerül.'],
    ['Tárgy (nem kötelező)', 'Re: Room reservation – a „Re:” jelentése: tárgy.'],
    ['Megszólítás', 'Dear Sir or Madam, (ha nem tudod a nevet) / Dear Mr Smith, / Dear Ms Brown,'],
    ['1. bekezdés: miért írsz?', 'I am writing to … (with regard to / in response to …)'],
    ['2–3. bekezdés: a lényeg', 'Minden kért pontra külön bekezdés, kötőszavakkal (First of all, Furthermore, In addition, However).'],
    ['Záró bekezdés', 'I would be grateful if you could reply as soon as possible. I look forward to hearing from you.'],
    ['Elköszönés', 'Yours faithfully, (Dear Sir or Madam után) / Yours sincerely, (névvel megszólítva) – alá a teljes neved.'],
];

export const LETTERS = [
{
    id: 'w-letter-thanks', level: 'B1', icon: 'fa-heart', type: 'köszönőlevél',
    title: 'Köszönőlevél egy szállodának', sub: 'Levélíró műhely · 150–180 szó',
    taskEn: "You spent a week at the Royal Park Hotel in London and you were very satisfied. Write a letter to the hotel manager. In your letter:\n• say when you stayed there and who with\n• say what you liked most (room, restaurant, staff)\n• describe one situation when the staff helped you\n• say whether you would recommend the hotel and come back",
    input: { kind: "Az e-mail, amit a szállodától kaptál", text: "Dear Guest,\nThank you for choosing the Royal Park Hotel. We hope you enjoyed your stay. We would be delighted to hear about your experience – your feedback helps us to improve.\nKind regards,\nHelen Watts, Hotel Manager" },
    task: 'Egy hetet töltöttél egy londoni szállodában, és nagyon elégedett voltál. Írj köszönőlevelet a szálloda vezetőjének: (1) mikor és kivel voltál ott, (2) mi tetszett a legjobban (szoba, étterem, személyzet), (3) egy konkrét eset, amikor segítettek, (4) ajánlanád-e másoknak, és visszatérnél-e.',
    min: 150, max: 180, frame: FORMAL_FRAME,
    phrases: [
        ['I am writing to thank you for…', 'Azért írok, hogy megköszönjem…'],
        ['My wife and I spent a week at your hotel in…', 'A feleségemmel egy hetet töltöttünk a szállodájukban …-ban/ben'],
        ['First of all, the room was…', 'Először is, a szoba … volt'],
        ['Furthermore, / In addition,', 'Továbbá, / Ezen kívül'],
        ['The staff were extremely kind and helpful.', 'A személyzet rendkívül kedves és segítőkész volt.'],
        ['If I had known about your hotel earlier, I would have chosen it before.', 'Ha korábban tudtam volna a szállodájukról, már korábban is ezt választottam volna.'],
        ['I will certainly recommend your hotel to my friends.', 'Biztosan ajánlani fogom a szállodájukat a barátaimnak.'],
        ['I hope to stay with you again soon.', 'Remélem, hamarosan újra Önöknél szállhatok meg.'],
        ['Yours faithfully, / Yours sincerely,', 'Tisztelettel,'],
    ],
    model: `Dear Sir or Madam,

I am writing to thank you for the wonderful week my wife and I spent at your hotel from 14 to 21 August.

First of all, our room was clean, quiet and comfortable, and the view of the park was beautiful. We also had a lovely romantic dinner in your restaurant: the music was pleasant and the food was delicious.

In addition, your staff were extremely kind and helpful. When we had a problem with the air conditioning, it was repaired within half an hour, and the receptionist even gave us free tickets to a museum to apologise.

To be honest, if I had known about your hotel earlier, I would have chosen it for our previous holidays too. If I had more free time, I would come back every year.

I will certainly recommend your hotel to my friends, and I hope we will see you again soon.

Yours faithfully,
András Minta`,
},
{
    id: 'w-letter-complaint', level: 'B1', icon: 'fa-triangle-exclamation', type: 'panaszlevél',
    title: 'Panaszlevél egy hibás termék miatt', sub: 'Levélíró műhely · 150–180 szó',
    taskEn: "Last week you ordered a pizza oven online, but it did not work when you switched it on. Write a letter of complaint to the company. In your letter:\n• say what you ordered, when, and why you chose it\n• describe the problem and what you tried\n• explain how this affects you\n• say what you want the company to do (replace, repair or refund)",
    input: { kind: "A hirdetés, ami alapján rendeltél", text: "HOTSTONE PIZZA OVEN – Restaurant-quality pizza at home!\nReady in 15 minutes · 2-year guarantee · Free delivery in 3 days\nNot satisfied? Contact our customer service: help@hotstone-ovens.com" },
    task: 'Múlt héten interneten rendeltél egy pizzasütőt, de az első bekapcsoláskor nem működött. Írj panaszlevelet a cégnek: (1) mit és mikor rendeltél, miért választottad, (2) mi a hiba, és mit próbáltál, (3) hogyan érint ez téged, (4) mit kérsz (csere, javítás vagy visszatérítés).',
    min: 150, max: 180, frame: FORMAL_FRAME,
    phrases: [
        ['I am writing to complain about…', 'Azért írok, hogy panaszt tegyek … miatt'],
        ['which I ordered from your website on…', 'amit …-án rendeltem a weboldalukon'],
        ['When I switched it on for the first time, nothing happened.', 'Amikor először bekapcsoltam, semmi sem történt.'],
        ['I was very disappointed because…', 'Nagyon csalódott voltam, mert…'],
        ['If I had known this, I would have chosen another product.', 'Ha ezt tudtam volna, másik terméket választottam volna.'],
        ['I would like a full refund / a replacement.', 'Teljes visszatérítést / cserét kérek.'],
        ['Could you please let me know what I should do?', 'Kérem, tudassák velem, mit tegyek.'],
        ['I look forward to your prompt reply.', 'Várom mielőbbi válaszukat.'],
    ],
    model: `Dear Sir or Madam,

I am writing to complain about the Toasty pizza maker which I ordered from your website last week.

My family loves pizza, so I chose this product because the price was good and the reviews were excellent. Unfortunately, when I switched it on for the first time, nothing happened. I checked the plug and tried another socket, but it still did not work.

I was very disappointed, because I had planned a pizza evening with friends and had to cancel it. If I had known about the problem, I would have chosen a different product.

I would therefore be grateful if you could send me a replacement or give me a full refund. Could you also tell me whether I should return the faulty pizza maker, and who will pay for the postage?

I would appreciate a reply as soon as possible.

Yours faithfully,
András Minta`,
},
{
    id: 'w-letter-booking', level: 'B1', icon: 'fa-bed', type: 'szobafoglalás',
    title: 'Szobafoglalás és érdeklődés', sub: 'Levélíró műhely · 150–180 szó',
    taskEn: "You saw an advertisement for a hotel in a travel magazine. You would like to stay there with your family from 10 to 17 July. Write a letter to the hotel. In your letter:\n• say where you saw the advertisement\n• say what kind of room(s) and meals you would like\n• ask about activities (swimming, horse riding, sports) and whether you can bring your dog\n• ask for a price",
    input: { kind: "Hirdetés egy utazási magazinban", text: "LAKESIDE COUNTRY HOTEL\nFamily rooms · Indoor and outdoor pools · Horse riding · Tennis courts\nHalf board or full board available\nSpecial summer offers for families!\nreservations@lakeside-country-hotel.com" },
    task: 'Egy utazási magazinban láttál egy szállodát, és a családoddal mennél oda július 10. és 17. között. Írj levelet: (1) hol láttad a hirdetést, (2) milyen szobát és ellátást szeretnél, (3) kérdezz a programokról (úszás, lovaglás, sport) és arról, hogy viheted-e a kutyádat, (4) kérj árajánlatot.',
    min: 150, max: 180, frame: FORMAL_FRAME,
    phrases: [
        ['I am writing in response to your advertisement which I saw in…', 'A hirdetésükre írok, amit …-ban láttam'],
        ['I would like to book two double rooms from 10 to 17 July.', 'Két kétágyas szobát szeretnék foglalni július 10. és 17. között.'],
        ['We would like half board / full board.', 'Félpanziót / teljes ellátást szeretnénk.'],
        ['Could you tell me whether…?', 'Meg tudná mondani, hogy…?'],
        ['Is it possible to bring a dog?', 'Lehet kutyát hozni?'],
        ['My daughter is crazy about horse riding.', 'A lányom imádja a lovaglást.'],
        ['I was wondering if you could send me more detailed information about…', 'Érdeklődnék, hogy tudnának-e részletesebb tájékoztatást küldeni…-ról/ről'],
        ['Could you also let me know the total price?', 'A teljes árat is megírná?'],
    ],
    model: `Dear Sir or Madam,

I am writing in response to your advertisement which I saw in Travel Magazine yesterday. My friends have also recommended your hotel, so I would like to spend a holiday there with my family.

We would like to stay from 10 to 17 July, and I would like to book two double rooms with half board.

I would also like to ask about your special programmes. My daughter is crazy about horse riding, my husband loves all kinds of sports, and I would be happy to go swimming every day. Could you tell me whether these activities are included in the price? In addition, we have a small, friendly dog called Molly. Is it possible to bring her with us?

Finally, I was wondering if you could send me more detailed information about your prices, including any discounts for families.

I would be grateful if you could reply as soon as possible.

Yours faithfully,
Anna Minta`,
},
{
    id: 'w-letter-job', level: 'B2', icon: 'fa-briefcase', type: 'álláspályázat',
    title: 'Jelentkezés egy állásra', sub: 'Levélíró műhely · 160–200 szó',
    taskEn: "You saw a job advertisement in a local newspaper. Write a letter of application. In your letter:\n• say where and when you saw the advertisement\n• explain why you are interested in the job\n• describe your experience and skills\n• ask for more information (salary, working hours, holidays)",
    input: { kind: "Álláshirdetés egy helyi újságban", text: "INTERNATIONAL LOGISTICS COMPANY seeks\nCUSTOMER SERVICE ASSISTANT\n• good English (spoken and written) • computer skills • friendly personality\nExperience is an advantage but not essential.\nSend your application to Mr David Clarke, HR Manager: jobs@eurologix.com" },
    task: 'Egy helyi újságban láttál egy állashirdetést egy nemzetközi cégnél. Írj jelentkező levelet: (1) hol és mikor láttad a hirdetést, (2) miért érdekel az állás, (3) milyen tapasztalatod van, (4) kérj további információt (fizetés, munkaidő, szabadság).',
    min: 160, max: 200, frame: FORMAL_FRAME,
    phrases: [
        ['I am writing to apply for the position of … which was advertised in…', 'Azért írok, hogy jelentkezzem a … állásra, amelyet a …-ban hirdettek meg'],
        ['I have been working in a similar position for six years.', 'Hat éve dolgozom hasonló munkakörben.'],
        ['I have a lot of experience in…', 'Sok tapasztalatom van …-ban/ben'],
        ['My career is very important to me.', 'A karrierem nagyon fontos számomra.'],
        ['This job would be a great challenge for me.', 'Ez a munka nagy kihívás lenne számomra.'],
        ['I would like to develop my skills.', 'Szeretném fejleszteni a képességeimet.'],
        ['Could you send me further information about the salary, working hours and holidays?', 'Küldenének további információt a fizetésről, a munkaidőről és a szabadságról?'],
        ['I would be available for an interview at any time.', 'Bármikor rendelkezésre állok egy interjúra.'],
    ],
    model: `Dear Sir or Madam,

I am writing to apply for the position of warehouse manager which was advertised in the local newspaper yesterday.

I have been working in a similar position for six years, so I have a lot of experience in organising teams and managing stock. I believe this position would be perfect for me, as your company is known all over the world and I am very interested in modern, international businesses.

My career is very important to me, and this job would be a great challenge. I would like to develop my skills further, and I would be very happy if I were chosen for the position.

Before I make a final decision, could you please send me some further information about the salary, the working hours, overtime and paid holidays?

I enclose my CV, and I would be available for an interview at any time. I would be grateful if you could reply as soon as possible.

I look forward to hearing from you.

Yours faithfully,
András Minta`,
},
{
    id: 'w-letter-info', level: 'B1', icon: 'fa-circle-info', type: 'információkérés',
    title: 'Információkérés egy étteremtől', sub: 'Levélíró műhely · 150–180 szó',
    taskEn: "You are organising a birthday dinner for your large family (about 60 people) next weekend at an Italian restaurant you saw advertised. Write a letter to the restaurant. In your letter:\n• say where you saw the advertisement and what you are organising\n• ask about group discounts\n• ask about food and drinks (pizza, iced coffee)\n• ask if you can order a birthday cake",
    input: { kind: "Hirdetés", text: "TRATTORIA BELLA VISTA\nAuthentic Italian food in the heart of the city\nPrivate room for up to 80 guests – perfect for parties and celebrations!\nAsk about our group menus: events@bellavista-trattoria.com" },
    task: 'Jövő hétvégén születésnapi vacsorát szervezel a nagy családodnak (kb. 60 fő) egy olasz étteremben, amelynek a hirdetését láttad. Írj levelet: (1) hol láttad a hirdetést, mit szervezel, (2) kérdezz a csoportos kedvezményről, (3) az ételekről és italokról (pizza, jeges kávé), (4) arról, hogy rendelhetsz-e tortát.',
    min: 150, max: 180, frame: FORMAL_FRAME,
    phrases: [
        ['I am writing to ask for some information about…', 'Azért írok, hogy információt kérjek …-ról/ről'],
        ['I am organising a birthday dinner for about sixty people.', 'Születésnapi vacsorát szervezek körülbelül hatvan fő részére.'],
        ['Do you offer any discounts for large groups?', 'Adnak kedvezményt nagy csoportoknak?'],
        ['We would prefer to have…', 'Inkább … szeretnénk'],
        ['Would it be possible to order a birthday cake?', 'Lehetne születésnapi tortát rendelni?'],
        ['I was wondering if you could send me a menu and a price list.', 'Érdeklődnék, hogy tudnának-e étlapot és árlistát küldeni.'],
        ['Thank you in advance for your help.', 'Előre is köszönöm a segítségét.'],
    ],
    model: `Dear Sir or Madam,

I am writing to ask for some information about your restaurant, which I saw advertised in the local newspaper yesterday.

I am organising a birthday dinner for my family next weekend, and as we are all crazy about modern Italian food, your restaurant seems perfect for us. However, my family is quite large: there will be about sixty of us.

First of all, I would like to know whether you offer any discounts for large groups. Furthermore, food and drinks are very important to us. We would prefer to have a selection of pizzas, and some of the younger guests would love iced coffee. Is that possible?

Finally, would it be possible to order a birthday cake from your restaurant? It would be a lovely surprise for my mother.

I was wondering if you could also send me a menu and a price list. I would be grateful if you could reply as soon as possible.

Yours faithfully,
András Minta`,
},
];

// a felhasznalo sajat leveleiben elofordult tipikus hibak – nyelvtani leckekent
export const LETTER_LESSON = {
    id: 'g-letter-mistakes', level: 'B1', icon: 'fa-envelope-circle-check', tag: 'levélírás',
    title: 'Levélírás: a leggyakoribb hibák', sub: 'A saját leveleidből gyűjtve',
    html: `
<p>Ezek a hibák a saját gyakorló leveleidben fordultak elő. Ha ezt a pár dolgot megjegyzed, a leveleid azonnal sokkal profibbak lesznek.</p>
<h4>1. Elköszönés: Yours, nem Your</h4>
<p class="lp-tip"><b>Yours faithfully,</b> – ha <i>Dear Sir or Madam</i> volt a megszólítás &nbsp;·&nbsp; <b>Yours sincerely,</b> – ha névvel szólítottad meg (<i>Dear Mr Smith</i>)</p>
<p><s>Your faithfully</s> → <b>Yours faithfully</b> (a „yours” = „az öné”).</p>
<h4>2. Vonatkozó névmás: which / that, nem what</h4>
<p><s>your advertisement what I saw</s> → <span class="lp-en">your advertisement <b>which</b> I saw</span>. A <b>what</b> = „amit” csak akkor, ha nincs előtte főnév: <span class="lp-en">This is what I need.</span></p>
<h4>3. Harmadik feltételes: had + 3. alak</h4>
<p><s>If I had know it, I would have choosen…</s> → <span class="lp-en">If I had <b>known</b>, I would have <b>chosen</b>…</span> A 3. alak rendhagyó igéknél külön tanulandó: know – knew – <b>known</b>, choose – chose – <b>chosen</b>.</p>
<h4>4. Írásmód – a leggyakoribb elírások</h4>
<table class="table table-sm"><tr><th>Rossz</th><th>Jó</th><th>Kiejtés</th></tr>
<tr><td><s>crasy</s></td><td class="lp-en">crazy</td><td class="lp-phon">KRÉJZI</td></tr>
<tr><td><s>hollyday</s></td><td class="lp-en">holiday</td><td class="lp-phon">HOLIDÉJ</td></tr>
<tr><td><s>satisfaied</s></td><td class="lp-en">satisfied</td><td class="lp-phon">SZETISZFÁJD</td></tr>
<tr><td><s>disapointed</s></td><td class="lp-en">disappointed</td><td class="lp-phon">DISZÖPOJNTID</td></tr>
<tr><td><s>refound</s></td><td class="lp-en">refund</td><td class="lp-phon">RÍFAND</td></tr>
<tr><td><s>ect</s></td><td class="lp-en">etc.</td><td class="lp-phon">ETSZETRÖ</td></tr>
<tr><td><s>magasine</s></td><td class="lp-en">magazine</td><td class="lp-phon">MEGÖZÍN</td></tr>
<tr><td><s>carrier</s> (szállító!)</td><td class="lp-en">career (karrier)</td><td class="lp-phon">KÖRÍÖ</td></tr>
<tr><td><s>new paper</s></td><td class="lp-en">newspaper</td><td class="lp-phon">NYÚZPÉJPÖ</td></tr>
<tr><td><s>horse raiding</s></td><td class="lp-en">horse riding</td><td class="lp-phon">HÓSZ RÁJDING</td></tr></table>
<h4>5. Apró, de fontos</h4>
<ul><li><s>I would like apply</s> → <span class="lp-en">I would like <b>to</b> apply</span></li>
<li><s>We are 60 of us people</s> → <span class="lp-en">There will be 60 of us.</span></li>
<li><s>I am writing to your connection with</s> → <span class="lp-en">I am writing <b>in</b> connection with</span> / <span class="lp-en">I am writing <b>about</b></span></li>
<li><s>Can you offer me good room for as?</s> → <span class="lp-en">Could you offer us a good room?</span> (as = mint, us = minket)</li>
<li><s>Can you spend me more details</s> → <span class="lp-en">Could you <b>send</b> me more details</span> (spend = költ, send = küld)</li>
<li>Kérésnél udvariasabb a <b>Could you…?</b>, mint a <i>Can you…?</i></li></ul>`,
    exercises: [
        { type: 'choice', q: 'Melyik a helyes elköszönés, ha „Dear Sir or Madam” volt a megszólítás?', options: ['Your faithfully,', 'Yours faithfully,', 'Yours sincerely,'], a: 'Yours faithfully,' },
        { type: 'choice', q: 'I am writing about your advertisement ___ I saw in the newspaper.', options: ['what', 'which', 'who'], a: 'which' },
        { type: 'fill', q: 'If I had ___ (know) about the problem, I would have chosen another product.', a: ['known'] },
        { type: 'fill', q: 'If I had known, I would have ___ (choose) your hotel earlier.', a: ['chosen'] },
        { type: 'choice', q: 'Melyik a helyes írásmód?', options: ['hollyday', 'holiday', 'holyday'], a: 'holiday' },
        { type: 'choice', q: 'A karrierem nagyon fontos.', options: ['My carrier is very important.', 'My career is very important.', 'My carier is very important.'], a: 'My career is very important.' },
        { type: 'fill', q: 'Could you ___ me more details about the prices? (küld)', a: ['send'] },
        { type: 'choice', q: 'Melyik az udvariasabb kérés?', options: ['Send me the price.', 'Can you send me the price?', 'Could you send me the price?'], a: 'Could you send me the price?' },
        { type: 'fill', q: 'I would like ___ apply for the job.', a: ['to'] },
        { type: 'choice', q: 'We are crazy ___ sports.', options: ['about', 'for', 'on'], a: 'about' },
    ],
};
