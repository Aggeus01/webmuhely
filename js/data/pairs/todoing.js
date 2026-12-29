// stop to do vagy stop doing? Egy kerdes dont: mar csinaltam, vagy meg elottem van?
// (Hogy melyik ige utan jon mindig to vagy mindig -ing, azt a "gerund" lecke tanitja.)
import { S, Q, O, M } from '../lessons/kit.js';

const W = (base, ing) => ['to ' + base, ing];

export const todoing = {
    name: 'stop to do vagy stop doing',
    options: [],
    ask: 'Már csináltam, vagy még előttem van?',
    talk: [
        'Szia! Van néhány ige, ami után kétféle alak is jöhet, {to do} vagy {doing.} Csak éppen mást jelentenek! A legfontosabb közülük a {stop.}',
        'Egyetlen kérdés dönt: már csináltam, vagy még előttem van? [[b:már csináltam → *-ing*]] [[b:még előttem van → *to*]]',
        'Leszoktam a dohányzásról. Előtte dohányoztam, és azt hagytam abba. [[b:I stopped *smoking*.]] {I stopped smoking.}',
        'Megálltam, hogy rágyújtsak. Először megálltam, a cigaretta csak utána jött. [[b:I stopped *to smoke*.]] {I stopped to smoke.} Az egyik letette a cigarettát, a másik most gyújt rá!',
        '[[clr]] Ugyanez az emlékezéssel. Emlékszem, hogy bezártam az ajtót. Már bezártam, mögöttem van. [[b:I remember *locking* the door.]] {I remember locking the door.}',
        'Ne felejtsd el bezárni az ajtót! Ez még előtted van. [[b:Remember *to lock* the door!]] {Remember to lock the door!}',
        'Kapaszkodó: a {to} olyan, mint egy nyíl, előre mutat. Az {-ing} már folyik, vagy megtörtént.',
        '[[clr]] A {try} kicsit más. Próbálom kinyitni az ablakot, de nem megy. Erőlködöm. [[b:I tried *to open* the window.]] {I tried to open the window.}',
        'Meleg van? Próbáld meg kinyitni az ablakot, hátha segít! Ez nem nehéz, csak egy ötlet. [[b:Try *opening* the window.]] {Try opening the window.}',
        '[[clr]] És egy jó hír: van, ahol mindegy! Elkezdett esni. [[b:It started *to rain*.]] [[b:It started *raining*.]] {It started to rain. It started raining.} A {start} után mindkettő jó.',
        '[[clr]] Összefoglalva: már csináltam? Akkor {-ing.} [[b:stop *smoking* = leszokni]] Még előttem van? Akkor {to.} [[b:stop *to smoke* = megállni rágyújtani]] Jöhet a gyakorlás!',
    ],
    screens: [
        S(0, 3, 'Már csináltam, vagy még előttem van?', 'Stop smoking: abbahagyom. Stop to smoke: megállok, hogy rágyújtsak.'),
        Q('Abbahagyták a beszélgetést.', 'They stopped ___.', ['talking', 'to talk'], 'Igen: addig beszélgettek, és abbahagyták.', 'Addig beszélgettek, ezért: they stopped talking.'),
        Q('Megálltunk tankolni.', 'We stopped ___ petrol.', ['to get', 'getting'], 'Igen: előbb megálltunk, a tankolás utána jött.', 'A tankolás a megállás után jön: to get petrol.'),
        S(4, 6, 'Emlékszem rá, vagy ne felejtsem el?', 'Remember locking: már bezártam. Remember to lock: még előttem van.'),
        Q('Ne felejts el felhívni!', 'Remember ___ me!', ['to call', 'calling'], 'Igen: a hívás még előtted van.', 'Még előtted van: remember to call me!'),
        M('todoing', 'Mondatgép: egy csere, más történet'),
        S(7, 8, 'Erőlködöm, vagy csak kipróbálom?', 'Try to open: nehéz, igyekszem. Try opening: egy ötlet, hátha segít.'),
        S(9, 9, 'Van, ahol mindegy', 'Start, begin: mindkettő jó.'),
        O('Rakd össze: Leszokott a dohányzásról.', 'He stopped smoking.', ['to', 'smoke'], 'Szuper! Előtte dohányzott, azt hagyta abba.', 'He stopped smoking. Előtte csinálta, ezért -ing.'),
        S(10, 10, 'Egy kérdés, és megvan', 'Már csináltam: -ing. Még előttem van: to.'),
    ],
    crib: [
        ['Abbahagyom', 'I stopped *smoking*.'],
        ['Megállok, hogy…', 'I stopped *to smoke*.'],
        ['Emlékszem rá', 'I remember *locking* the door.'],
        ['Ne felejtsd el!', 'Remember *to lock* the door!|Don’t forget *to call* me!'],
        ['Erőlködöm', 'I tried *to open* it.'],
        ['Kipróbálom', 'Try *opening* the window.'],
        ['Mindegy', 'It started *to rain* / *raining*.'],
    ],
    machine: [
        ['leszoktam', 'I stopped *smoking*.', 'Leszoktam a dohányzásról.'],
        ['megálltam rágyújtani', 'I stopped *to smoke*.', 'Megálltam rágyújtani.'],
        ['emlékszem rá', 'I remember *locking* the door.', 'Emlékszem, hogy bezártam az ajtót.'],
        ['nem felejtem el', 'I must remember *to lock* the door.', 'Nem szabad elfelejtenem bezárni az ajtót.'],
        ['erőlködöm', 'I tried *to open* the window.', 'Próbáltam kinyitni az ablakot. (nehéz volt)'],
        ['kipróbálom', 'I tried *opening* the window.', 'Megpróbáltam azzal, hogy kinyitom az ablakot. (hátha segít)'],
    ],
    practice: {
        'Addig csinálta, és abbahagyta: stop + -ing.': [
            ['He stopped ___ last year, he feels better now. (smoke)', 'smoking', 'Tavaly leszokott a dohányzásról, most jobban van.', W('smoke', 'smoking')],
            ['Please stop ___ that noise! (make)', 'making', 'Hagyd abba ezt a zajongást!', W('make', 'making')],
            ['It has stopped ___, we can go out. (rain)', 'raining', 'Elállt az eső, kimehetünk.', W('rain', 'raining')],
            ['She stopped ___ meat two years ago, she’s a vegetarian now. (eat)', 'eating', 'Két éve nem eszik húst, most vegetáriánus.', W('eat', 'eating')],
            ['The baby has finally stopped ___. (cry)', 'crying', 'Végre abbahagyta a sírást a baba.', W('cry', 'crying')],
            ['We stopped ___ when the teacher came in. (talk)', 'talking', 'Abbahagytuk a beszélgetést, amikor bejött a tanár.', W('talk', 'talking')],
            ['Stop ___ about work, you’re on holiday! (think)', 'thinking', 'Ne gondolj már a munkára, nyaralsz!', W('think', 'thinking')],
        ],
        'Előbb megállt, ez utána jött: stop + to.': [
            ['We stopped ___ a coffee on the way. (have)', 'to have', 'Útközben megálltunk kávézni.', W('have', 'having')],
            ['She stopped ___ the map, then walked on. (check)', 'to check', 'Megállt, hogy megnézze a térképet, aztán továbbment.', W('check', 'checking')],
            ['The driver stopped ___ us for directions. (ask)', 'to ask', 'A sofőr megállt, hogy megkérdezze tőlünk az utat.', W('ask', 'asking')],
            ['He stopped at the shop ___ a present. (get)', 'to get', 'Megállt a boltnál, hogy ajándékot vegyen.', W('get', 'getting')],
            ['On the way home I stopped ___ some bread. (buy)', 'to buy', 'Hazafelé megálltam kenyeret venni.', W('buy', 'buying')],
        ],
        'Már megtörtént, emlékszem rá: remember, forget + -ing.': [
            ['I remember ___ her at a party years ago. (meet)', 'meeting', 'Emlékszem, évekkel ezelőtt egy bulin találkoztam vele.', W('meet', 'meeting')],
            ['Do you remember ___ to school on your first day? (go)', 'going', 'Emlékszel, amikor először mentél iskolába?', W('go', 'going')],
            ['I remember ___ off the oven, I’m sure. (turn)', 'turning', 'Emlékszem, hogy kikapcsoltam a sütőt, biztos vagyok benne.', W('turn', 'turning')],
            ['I don’t remember ___ that. I’m sorry! (say)', 'saying', 'Nem emlékszem, hogy ezt mondtam volna. Bocsánat!', W('say', 'saying')],
            ['I’ll never forget ___ the sea for the first time. (see)', 'seeing', 'Soha nem felejtem el, amikor először láttam a tengert.', W('see', 'seeing')],
        ],
        'Még előttem van, ezt nem szabad elfelejteni: remember, forget + to.': [
            ['Remember ___ the door when you leave! (lock)', 'to lock', 'Ne felejtsd el bezárni az ajtót, amikor elmész!', W('lock', 'locking')],
            ['Don’t forget ___ your passport! (bring)', 'to bring', 'Ne felejtsd el elhozni az útleveled!', W('bring', 'bringing')],
            ['Did you remember ___ the bill? (pay)', 'to pay', 'Nem felejtetted el befizetni a számlát?', W('pay', 'paying')],
            ['Please remember ___ the plants tomorrow! (water)', 'to water', 'Ne felejtsd el holnap meglocsolni a virágokat!', W('water', 'watering')],
            ['He forgot ___ me, so I missed the meeting. (tell)', 'to tell', 'Elfelejtett szólni nekem, ezért lemaradtam a megbeszélésről.', W('tell', 'telling')],
            ['I forgot ___ milk, so we have none. (buy)', 'to buy', 'Elfelejtettem tejet venni, így nincs itthon.', W('buy', 'buying')],
        ],
        'Nehéz volt, erőlködött: try + to.': [
            ['I tried ___ the box, but it was too heavy. (lift)', 'to lift', 'Próbáltam felemelni a dobozt, de túl nehéz volt.', W('lift', 'lifting')],
            ['He tried ___ the door, but it was locked. (open)', 'to open', 'Próbálta kinyitni az ajtót, de zárva volt.', W('open', 'opening')],
            ['I’m trying ___, please be quiet! (work)', 'to work', 'Dolgozni próbálok, légy szíves, maradj csendben!', W('work', 'working')],
            ['She is trying ___ English in six months. (learn)', 'to learn', 'Hat hónap alatt próbál megtanulni angolul.', W('learn', 'learning')],
        ],
        'Csak egy ötlet, hátha beválik: try + -ing.': [
            ['You can’t sleep? Try ___ some warm milk. (drink)', 'drinking', 'Nem tudsz aludni? Próbálj meg meleg tejet inni!', W('drink', 'drinking')],
            ['If the soup is boring, try ___ some lemon. (add)', 'adding', 'Ha unalmas a leves, próbálj meg citromot tenni bele!', W('add', 'adding')],
            ['The computer is slow. Have you tried ___ it? (restart)', 'restarting', 'Lassú a gép. Próbáltad már újraindítani?', W('restart', 'restarting')],
        ],
    },
    grammar: {
        id: 'g-to-doing', level: 'B1', icon: 'fa-arrows-left-right', tag: 'stop to do / doing', title: 'stop to do vagy stop doing?', sub: 'Egy csere, más jelentés',
        html: `
<p class="lp-tip"><b>Már csináltam?</b> → <b>-ing</b> (<span class="lp-en">I stopped smoking</span>). <b>Még előttem van?</b> → <b>to</b> (<span class="lp-en">I stopped to smoke</span>).</p>
<ul><li><b>stop</b>: <span class="lp-en">stop smoking</span> = leszokni; <span class="lp-en">stop to smoke</span> = megállni, hogy rágyújtsak</li>
<li><b>remember, forget</b>: <span class="lp-en">I remember locking the door</span> = emlékszem, hogy bezártam; <span class="lp-en">Remember to lock the door!</span> = ne felejtsd el bezárni</li>
<li><b>try</b>: <span class="lp-en">try to open it</span> = erőlködöm; <span class="lp-en">try opening it</span> = kipróbálom, hátha segít</li>
<li><b>start, begin</b>: mindkettő jó, a jelentés ugyanaz</li></ul>`,
        exercises: [
            { type: 'choice', q: 'Leszokott a dohányzásról.', options: ['He stopped to smoke.', 'He stopped smoking.', 'He stopped smoke.'], a: 'He stopped smoking.' },
            { type: 'choice', q: 'Megálltunk enni valamit.', options: ['We stopped eating.', 'We stopped to eat something.', 'We stopped for eat.'], a: 'We stopped to eat something.' },
            { type: 'fill', q: 'Don’t forget ___ (call) me tomorrow!', a: ['to call'] },
            { type: 'fill', q: 'I remember ___ (meet) him last year.', a: ['meeting'] },
        ],
    },
};
