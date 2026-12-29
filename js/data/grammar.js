// Nyelvtani leckek A1-tol C1-ig. Sajat magyarazatok, a Londinium fuzet temasorrendjet kovetve.
// gyakorlat tipusok: fill (beiras, a: elfogadott valaszok), choice (options + a: helyes)
// tag: hibakategoria, ide gyulnek a rossz valaszok a hibafigyeloben

import { DEEP, NEW_LESSONS } from './grammar/index.js';

export const GRAMMAR = [
{
    id: 'g-word-order', level: 'A1', icon: 'fa-arrow-right-arrow-left', tag: 'szórend',
    title: 'Szórend', sub: 'Alany + ige + tárgy + hely + idő',
    html: `
<p>Az angolban a szórend <b>kötött</b>: a magyarral ellentétben nem lehet szabadon keverni a szavakat.</p>
<h4>Kijelentő mondat</h4>
<p class="lp-tip"><b>Alany + Ige + Tárgy + (Mód) + Hely + Idő</b></p>
<table class="table table-sm"><tr><td class="lp-en">I read books at home every day.</td><td>Minden nap otthon könyveket olvasok.</td></tr>
<tr><td class="lp-en">She plays tennis in the park on Sundays.</td><td>Vasárnaponként a parkban teniszezik.</td></tr></table>
<p>Az időhatározót kiemelésként a mondat elejére is teheted: <span class="lp-en">Every day I read books at home.</span></p>
<h4>Tagadó mondat</h4>
<p class="lp-tip"><b>Alany + segédige / to be + not + ige</b></p>
<p><span class="lp-en">I don't like coffee.</span> – Nem szeretem a kávét. &nbsp; <span class="lp-en">He isn't at home.</span> – Nincs otthon.</p>
<h4>Kérdő mondat</h4>
<p class="lp-tip"><b>(Kérdőszó) + segédige / to be + alany + ige</b></p>
<p><span class="lp-en">Where do you live?</span> – Hol laksz? &nbsp; <span class="lp-en">Is she Hungarian?</span> – Magyar ő?</p>
<p>Ha van „rendes” ige, segédigével kérdezünk (<b>do, does, did</b>). Ha nincs, a <b>to be</b> kell (am, is, are). A kettő együtt nem lehet: <s>I am live</s> → <b>I live</b>.</p>`,
    exercises: [
        { type: 'choice', q: 'Melyik a helyes?', options: ['I every day coffee drink.', 'I drink coffee every day.', 'Every day drink I coffee.'], a: 'I drink coffee every day.' },
        { type: 'choice', q: 'Kérdezd meg: Hol dolgozol?', options: ['Where you work?', 'Where do you work?', 'Where are you work?'], a: 'Where do you work?' },
        { type: 'fill', q: 'She ___ (nem) like fish.', a: ["doesn't", 'does not'], hint: 'egyes szám 3. személy: does' },
        { type: 'choice', q: 'Melyik a helyes?', options: ['I am live in Budapest.', 'I live in Budapest.', 'I living in Budapest.'], a: 'I live in Budapest.' },
        { type: 'fill', q: '___ (Van) he at school now?', a: ['Is'], hint: 'nincs rendes ige → to be' },
    ],
},
{
    id: 'g-to-be', level: 'A1', icon: 'fa-user', tag: 'to be',
    title: 'A „to be” (lenni)', sub: 'am, is, are – és a személyes névmások',
    html: `
<table class="table table-sm"><thead><tr><th>Állító</th><th>Rövid</th><th>Tagadó</th><th>Magyarul</th></tr></thead>
<tr><td>I am</td><td>I'm</td><td>I'm not</td><td>vagyok</td></tr>
<tr><td>You are</td><td>you're</td><td>you aren't</td><td>vagy / vagytok</td></tr>
<tr><td>He / She / It is</td><td>he's</td><td>he isn't</td><td>van (ő)</td></tr>
<tr><td>We are</td><td>we're</td><td>we aren't</td><td>vagyunk</td></tr>
<tr><td>They are</td><td>they're</td><td>they aren't</td><td>vannak</td></tr></table>
<p class="lp-tip">A magyarban „Péter tanár” – az angolban kell az ige: <b>Peter is a teacher.</b></p>
<h4>Rövid válasz</h4>
<p><span class="lp-en">Are you Hungarian? – Yes, I am. / No, I'm not.</span></p>
<h4>Személyes névmások</h4>
<table class="table table-sm"><tr><th>Alany</th><th>Tárgy</th><th>Birtokos</th><th>Önálló</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr><tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>–</td></tr><tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>`,
    exercises: [
        { type: 'fill', q: 'My sister ___ a nurse.', a: ['is'] },
        { type: 'fill', q: 'We ___ from Hungary.', a: ['are'] },
        { type: 'fill', q: 'I ___ (nem vagyok) tired.', a: ["am not", "'m not"] },
        { type: 'choice', q: 'Ez az ő (nő) autója.', options: ["It's she car.", "It's her car.", "It's hers car."], a: "It's her car." },
        { type: 'choice', q: 'Ez a könyv az enyém.', options: ['This book is my.', 'This book is mine.', 'This book is me.'], a: 'This book is mine.' },
    ],
},
{
    id: 'g-articles', level: 'A1', icon: 'fa-font', tag: 'névelő',
    title: 'Névelők: a / an / the', sub: 'Mikor kell, mikor nem',
    html: `
<p><b>a / an</b> = egy (nem konkrét, először említett). <b>an</b> magánhangzó<i>hang</i> előtt: <span class="lp-en">an apple, an hour</span> (a h néma), de <span class="lp-en">a university</span> (JÚ-val kezdődik).</p>
<p><b>the</b> = a, az (konkrét, már ismert, egyetlen létező): <span class="lp-en">the sun, the door of my room</span>.</p>
<p class="lp-tip">Foglalkozás előtt kell az a/an: <b>She is a doctor.</b> (Magyarul: Orvos.)</p>
<h4>Nem kell névelő</h4>
<ul><li>általánosan, többes számban: <span class="lp-en">I like dogs.</span></li>
<li>nem megszámlálható főnév általánosan: <span class="lp-en">Water is important.</span></li>
<li>étkezések, sportok, nyelvek: <span class="lp-en">have breakfast, play football, speak English</span></li>
<li>legtöbb országnév, városnév: <span class="lp-en">Hungary, London</span> (de: <span class="lp-en">the USA, the UK</span>)</li></ul>
<p>Nemzetek: <span class="lp-en">the Hungarians</span> (a magyarok), de -ch, -sh, -ese végűeknél nincs -s: <span class="lp-en">the English, the French</span>.</p>`,
    exercises: [
        { type: 'fill', q: 'I eat ___ apple every day.', a: ['an'] },
        { type: 'fill', q: 'My father is ___ engineer.', a: ['an'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['I play the football.', 'I play football.', 'I play a football.'], a: 'I play football.' },
        { type: 'fill', q: 'Can you close ___ window, please?', a: ['the'] },
        { type: 'fill', q: 'She goes to ___ university in Szeged.', a: ['a', 'the'] },
    ],
},
{
    id: 'g-present-simple', level: 'A1', icon: 'fa-rotate', tag: 'igeidő',
    title: 'Egyszerű jelen (Present Simple)', sub: 'Szokások, tények, gyakoriság',
    html: `
<p>Amit <b>rendszeresen</b> csinálunk, vagy ami <b>mindig igaz</b>.</p>
<p class="lp-tip">he / she / it után az ige kap egy <b>-s</b>-t: <b>she works, he goes, it watches</b></p>
<table class="table table-sm"><tr><td>Állító</td><td class="lp-en">I work. / She works.</td></tr>
<tr><td>Tagadó</td><td class="lp-en">I don't work. / She doesn't work.</td></tr>
<tr><td>Kérdő</td><td class="lp-en">Do you work? / Does she work?</td></tr></table>
<p>Figyelj: <b>does</b> után már nincs -s: <s>Does she works?</s> → <b>Does she work?</b></p>
<h4>Gyakoriság (az ige elé kerül, de a to be után)</h4>
<p><span class="lp-en">always, usually, often, sometimes, rarely, never</span></p>
<p><span class="lp-en">I always get up at 7.</span> &nbsp; <span class="lp-en">She is never late.</span></p>
<p>Jellemző időhatározók: <span class="lp-en">every day, on Mondays, once a week, in the morning</span></p>`,
    exercises: [
        { type: 'fill', q: 'My brother ___ (work) in a bank.', a: ['works'] },
        { type: 'fill', q: '___ she speak English?', a: ['Does'] },
        { type: 'fill', q: 'They ___ (nem) eat meat.', a: ["don't", 'do not'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['She always is happy.', 'She is always happy.', 'Always she is happy.'], a: 'She is always happy.' },
        { type: 'fill', q: 'He ___ (go) to the gym on Fridays.', a: ['goes'] },
    ],
},
{
    id: 'g-prepositions-time-place', level: 'A1', icon: 'fa-location-dot', tag: 'elöljáró',
    title: 'in / on / at', sub: 'Idő és hely elöljárói',
    html: `
<h4>Idő</h4>
<table class="table table-sm"><tr><td><b>at</b></td><td>pontos idő, ünnep</td><td class="lp-en">at 5 o'clock, at night, at Christmas, at the weekend</td></tr>
<tr><td><b>on</b></td><td>nap, dátum</td><td class="lp-en">on Monday, on 5 May, on my birthday</td></tr>
<tr><td><b>in</b></td><td>hónap, év, évszak, napszak</td><td class="lp-en">in July, in 2025, in summer, in the morning</td></tr></table>
<h4>Hely</h4>
<table class="table table-sm"><tr><td><b>in</b></td><td>valami belsejében, városban, országban</td><td class="lp-en">in the box, in Budapest</td></tr>
<tr><td><b>on</b></td><td>felületen</td><td class="lp-en">on the table, on the wall, on the bus</td></tr>
<tr><td><b>at</b></td><td>egy pontnál, intézménynél</td><td class="lp-en">at home, at work, at school, at the station</td></tr></table>
<p class="lp-tip">Fejtörő: <b>in the morning</b>, de <b>at night</b>.</p>`,
    exercises: [
        { type: 'fill', q: 'The meeting is ___ Monday.', a: ['on'] },
        { type: 'fill', q: 'I was born ___ 1990.', a: ['in'] },
        { type: 'fill', q: 'She is ___ work now.', a: ['at'] },
        { type: 'fill', q: 'The keys are ___ the table.', a: ['on'] },
        { type: 'fill', q: 'We usually sleep ___ night.', a: ['at'] },
        { type: 'fill', q: 'My parents live ___ Debrecen.', a: ['in'] },
    ],
},
{
    id: 'g-to-for', level: 'A2', icon: 'fa-signs-post', tag: 'to / for',
    title: 'to vagy for?', sub: 'A leggyakoribb magyar hiba',
    html: `
<h4>TO</h4>
<ul><li><b>irány, cél-hely</b>: <span class="lp-en">I go to work. Welcome to London.</span></li>
<li><b>kinek adom, mondom</b>: <span class="lp-en">Give it to me. I said it to her. Send an email to Peter.</span></li>
<li><b>miért – ige előtt</b> (azért, hogy): <span class="lp-en">I came here to learn English.</span></li></ul>
<h4>FOR</h4>
<ul><li><b>kinek a javára, számára</b>: <span class="lp-en">This present is for you. I cooked dinner for my family.</span></li>
<li><b>miért – főnév előtt</b>: <span class="lp-en">I went out for a walk. Thanks for your help.</span></li>
<li><b>mennyi ideig</b>: <span class="lp-en">I have lived here for five years.</span></li>
<li><b>mire való egy tárgy</b> (-ing): <span class="lp-en">This knife is for cutting bread.</span></li></ul>
<p class="lp-tip"><b>1. Ige jön utána?</b> → <b>to</b> (<span class="lp-en">to buy</span>). <b>2. Ember vagy dolog?</b> Odaér → <b>to</b> (<span class="lp-en">I gave it to Anna</span>), érte van → <b>for</b> (<span class="lp-en">I bought it for Anna</span>).<br>
<s>I went to the shop for buy milk.</s> → <b>I went to the shop to buy milk.</b> / <b>…for some milk.</b></p>
<h4>Gyakori kifejezések</h4>
<p><span class="lp-en">wait for, look for, ask for, pay for, apply for</span> &nbsp;|&nbsp; <span class="lp-en">listen to, talk to, belong to, explain to</span></p>`,
    exercises: [
        { type: 'fill', q: 'I am waiting ___ the bus.', a: ['for'] },
        { type: 'fill', q: 'She went to London ___ study English.', a: ['to'] },
        { type: 'fill', q: 'Thank you ___ the flowers!', a: ['for'] },
        { type: 'fill', q: 'Please listen ___ me.', a: ['to'] },
        { type: 'fill', q: 'We have been married ___ ten years.', a: ['for'] },
        { type: 'fill', q: 'Can you explain this ___ me?', a: ['to'] },
        { type: 'fill', q: 'I bought this book ___ you.', a: ['for'] },
        { type: 'fill', q: 'He is looking ___ his keys.', a: ['for'] },
    ],
},
{
    id: 'g-present-continuous', level: 'A2', icon: 'fa-person-running', tag: 'igeidő',
    title: 'Folyamatos jelen', sub: 'Most, éppen, ideiglenesen',
    html: `
<p class="lp-tip"><b>am / is / are + ige-ing</b></p>
<p>Ami <b>most, éppen</b> történik: <span class="lp-en">I am reading now.</span> Ideiglenes helyzet: <span class="lp-en">She is living with her parents this month.</span> Megbeszélt jövő: <span class="lp-en">We are meeting tomorrow at 6.</span></p>
<p>Tagadás: <span class="lp-en">He isn't working.</span> Kérdés: <span class="lp-en">What are you doing?</span></p>
<h4>Nem szoktuk folyamatosban használni</h4>
<p>Állapotot kifejező igék: <span class="lp-en">know, like, love, want, need, understand, believe, belong</span> → <s>I am knowing</s> → <b>I know</b>.</p>
<h4>Egyszerű vagy folyamatos?</h4>
<p><span class="lp-en">I work in an office</span> (mindig) ↔ <span class="lp-en">I'm working from home this week</span> (most, ideiglenesen).</p>
<p>Jellemző szavak: <span class="lp-en">now, right now, at the moment, today, this week, Look!, Listen!</span></p>`,
    exercises: [
        { type: 'fill', q: 'Look! It ___ (rain).', a: ["is raining", "'s raining"] },
        { type: 'fill', q: 'What ___ you doing now?', a: ['are'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['I am understanding you.', 'I understand you.', 'I understanding you.'], a: 'I understand you.' },
        { type: 'choice', q: 'Melyik a helyes?', options: ['She usually is drinking tea.', 'She usually drinks tea.', 'She is usually drink tea.'], a: 'She usually drinks tea.' },
        { type: 'fill', q: 'We ___ (meet) Anna tomorrow evening.', a: ['are meeting', "'re meeting"] },
    ],
},
{
    id: 'g-past-simple', level: 'A2', icon: 'fa-clock-rotate-left', tag: 'igeidő',
    title: 'Egyszerű múlt (Past Simple)', sub: 'Lezárt múltbeli esemény',
    html: `
<p>Szabályos ige: <b>-ed</b> (work → worked, live → lived, stop → stopped, study → studied).</p>
<p>Rendhagyó igék, ezeket meg kell tanulni: <span class="lp-en">go – went, see – saw, buy – bought, have – had, make – made, take – took, come – came, get – got, eat – ate, write – wrote</span></p>
<p class="lp-tip">Tagadásban és kérdésben <b>did</b> + szótári alak: <b>I didn't go.</b> <b>Did you see it?</b> (<s>Did you saw</s>)</p>
<p>A to be múltja: <b>was</b> (I, he, she, it), <b>were</b> (you, we, they).</p>
<p>Jellemző időhatározók: <span class="lp-en">yesterday, last week, two days ago, in 2010, when I was a child</span></p>`,
    exercises: [
        { type: 'fill', q: 'Yesterday I ___ (go) to the cinema.', a: ['went'] },
        { type: 'fill', q: 'Did you ___ (see) the film?', a: ['see'] },
        { type: 'fill', q: 'She ___ (nem) call me last night.', a: ["didn't", 'did not'] },
        { type: 'fill', q: 'We ___ (be) in Rome last summer.', a: ['were'] },
        { type: 'fill', q: 'He ___ (buy) a new car two weeks ago.', a: ['bought'] },
    ],
},
{
    id: 'g-comparison', level: 'A2', icon: 'fa-scale-unbalanced', tag: 'fokozás',
    title: 'Melléknevek fokozása', sub: 'bigger, more interesting, the best',
    html: `
<table class="table table-sm"><tr><th>Típus</th><th>Középfok</th><th>Felsőfok</th></tr>
<tr><td>rövid: small</td><td>smaller (than)</td><td>the smallest</td></tr>
<tr><td>-y végű: happy</td><td>happier</td><td>the happiest</td></tr>
<tr><td>hosszú: expensive</td><td>more expensive</td><td>the most expensive</td></tr>
<tr><td>rendhagyó: good / bad / far</td><td>better / worse / further</td><td>the best / the worst / the furthest</td></tr></table>
<p><b>than</b> = mint: <span class="lp-en">My car is older than yours.</span></p>
<p><b>as … as</b> = olyan … mint: <span class="lp-en">He is as tall as his father.</span> &nbsp; <b>not as … as</b>: nem olyan … mint.</p>
<p class="lp-tip">Egyre … : <b>better and better, more and more expensive</b><br>Minél … annál: <b>The more you practise, the better you speak.</b></p>`,
    exercises: [
        { type: 'fill', q: 'London is ___ (big) than Budapest.', a: ['bigger'] },
        { type: 'fill', q: 'This is the ___ (good) pizza in town.', a: ['best'] },
        { type: 'fill', q: 'Flying is ___ (expensive) than taking the train.', a: ['more expensive'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['She is more tall than me.', 'She is taller than me.', 'She is taller as me.'], a: 'She is taller than me.' },
        { type: 'fill', q: 'The ___ you read, the more words you learn.', a: ['more'] },
    ],
},
{
    id: 'g-future', level: 'A2', icon: 'fa-forward', tag: 'igeidő',
    title: 'Jövő idő: will és going to', sub: 'Döntés, jóslat, terv',
    html: `
<p><b>will</b> + ige: hirtelen döntés, ígéret, vélemény a jövőről.<br>
<span class="lp-en">I'm cold. – I'll close the window.</span> &nbsp; <span class="lp-en">I think it will rain.</span></p>
<p><b>be going to</b> + ige: előre eltervezett szándék, vagy amit már látunk, hogy történni fog.<br>
<span class="lp-en">I'm going to visit my grandma at the weekend.</span> &nbsp; <span class="lp-en">Look at the clouds! It's going to rain.</span></p>
<p>Tagadás: <span class="lp-en">won't (will not)</span>, <span class="lp-en">I'm not going to…</span></p>
<p class="lp-tip">Időhatározói mellékmondatban (when, if, after, before, until) <b>nem</b> használunk will-t: <b>When I get home, I'll call you.</b> (<s>When I will get home</s>)</p>`,
    exercises: [
        { type: 'choice', q: 'A telefon csörög. „Majd én felveszem!”', options: ["I'm going to answer it!", "I'll answer it!", 'I answer it!'], a: "I'll answer it!" },
        { type: 'fill', q: 'We have bought the tickets. We ___ going to fly to Spain.', a: ['are'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['When I will finish, I call you.', "When I finish, I'll call you.", "When I'll finish, I'll call you."], a: "When I finish, I'll call you." },
        { type: 'fill', q: 'Don\'t worry, I ___ (nem fogom) tell anyone.', a: ["won't", 'will not'] },
    ],
},
{
    id: 'g-present-perfect', level: 'B1', icon: 'fa-link', tag: 'igeidő',
    title: 'Befejezett jelen (Present Perfect)', sub: 'A múlt, ami most is számít',
    html: `
<p class="lp-tip"><b>have / has + ige 3. alakja</b> (worked, gone, seen, done)</p>
<ul><li><b>tapasztalat</b>, nincs konkrét idő: <span class="lp-en">I have been to London. Have you ever eaten sushi?</span></li>
<li><b>eredménye most is látszik</b>: <span class="lp-en">I have lost my keys.</span> (most sincs meg)</li>
<li><b>a múltban kezdődött és még tart</b> – for/since: <span class="lp-en">I have lived here for 5 years / since 2020.</span></li></ul>
<h4>for vagy since?</h4>
<p><b>for</b> + időtartam (for two hours, for a long time) &nbsp; <b>since</b> + kezdőpont (since Monday, since I was a child)</p>
<h4>Present Perfect vagy Past Simple?</h4>
<p>Ha van <b>konkrét múltbeli idő</b> (yesterday, last year, in 2019, ago), akkor Past Simple: <span class="lp-en">I saw him yesterday.</span> <s>I have seen him yesterday.</s></p>
<p>Jellemző szavak: <span class="lp-en">ever, never, already, yet, just, so far, recently, for, since</span></p>`,
    exercises: [
        { type: 'fill', q: 'I ___ never been to Japan.', a: ['have', "'ve"] },
        { type: 'fill', q: 'She has lived here ___ 2018.', a: ['since'] },
        { type: 'fill', q: 'We have known each other ___ ten years.', a: ['for'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['I have seen her last week.', 'I saw her last week.', 'I have saw her last week.'], a: 'I saw her last week.' },
        { type: 'fill', q: 'Have you finished your homework ___? (már – kérdésben)', a: ['yet'] },
    ],
},
{
    id: 'g-conditionals', level: 'B1', icon: 'fa-code-branch', tag: 'feltételes mód',
    title: 'Feltételes mondatok (If)', sub: '0., 1., 2. és 3. típus',
    html: `
<table class="table table-sm"><tr><th>Típus</th><th>If-ág</th><th>Főmondat</th><th>Jelentés</th></tr>
<tr><td>0</td><td>Present Simple</td><td>Present Simple</td><td>mindig igaz: <span class="lp-en">If you heat ice, it melts.</span></td></tr>
<tr><td>1</td><td>Present Simple</td><td>will + ige</td><td>valós jövő: <span class="lp-en">If it rains, I'll stay at home.</span></td></tr>
<tr><td>2</td><td>Past Simple</td><td>would + ige</td><td>elképzelt jelen: <span class="lp-en">If I had money, I would travel.</span></td></tr>
<tr><td>3</td><td>Past Perfect</td><td>would have + 3. alak</td><td>elképzelt múlt: <span class="lp-en">If I had studied, I would have passed.</span></td></tr></table>
<p class="lp-tip">Az <b>if</b> után soha nincs <b>will</b> vagy <b>would</b>.<br>Udvariasan, 2. típusban: <b>If I were you, I would…</b> (Én a helyedben…)</p>`,
    exercises: [
        { type: 'fill', q: 'If it ___ (rain) tomorrow, we will stay at home.', a: ['rains'] },
        { type: 'fill', q: 'If I ___ (be) you, I would apologise.', a: ['were', 'was'] },
        { type: 'fill', q: 'If I had more time, I ___ learn Spanish.', a: ['would', "'d"] },
        { type: 'fill', q: 'If she had left earlier, she would have ___ (catch) the train.', a: ['caught'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['If I will see him, I tell him.', 'If I see him, I will tell him.', 'If I would see him, I tell him.'], a: 'If I see him, I will tell him.' },
    ],
},
{
    id: 'g-gerund-infinitive', level: 'B1', icon: 'fa-shuffle', tag: 'vonzat',
    title: 'Gerund vagy infinitive?', sub: 'enjoy doing / want to do',
    html: `
<h4>-ing (gerund) után jön</h4>
<p><span class="lp-en">enjoy, finish, mind, avoid, suggest, keep, practise, can't stand, look forward to, be good at, interested in</span><br>
<span class="lp-en">I enjoy swimming. I'm looking forward to hearing from you.</span></p>
<p class="lp-tip">Elöljárószó után mindig -ing: <b>interested in learning</b>, <b>before leaving</b>, <b>look forward to meeting</b>.</p>
<h4>to + ige (infinitive)</h4>
<p><span class="lp-en">want, decide, hope, plan, agree, promise, need, would like, refuse, manage, learn</span><br>
<span class="lp-en">I want to learn English. She decided to leave.</span></p>
<h4>Mindkettő, de mást jelent</h4>
<p><span class="lp-en">stop smoking</span> (abbahagyja) ↔ <span class="lp-en">stop to smoke</span> (megáll, hogy rágyújtson)<br>
<span class="lp-en">remember locking</span> (emlékszik, hogy bezárta) ↔ <span class="lp-en">remember to lock</span> (ne felejtse el bezárni)</p>`,
    exercises: [
        { type: 'fill', q: 'I enjoy ___ (read) in bed.', a: ['reading'] },
        { type: 'fill', q: 'She decided ___ (move) to Vienna.', a: ['to move'] },
        { type: 'fill', q: 'I look forward to ___ (hear) from you.', a: ['hearing'] },
        { type: 'fill', q: 'Would you like ___ (come) with us?', a: ['to come'] },
        { type: 'fill', q: 'He is good at ___ (cook).', a: ['cooking'] },
    ],
},
{
    id: 'g-passive', level: 'B2', icon: 'fa-gears', tag: 'szenvedő',
    title: 'Szenvedő szerkezet (Passive)', sub: 'is made, was built, has been sold',
    html: `
<p class="lp-tip"><b>be (a megfelelő időben) + ige 3. alakja</b></p>
<table class="table table-sm"><tr><td>Present Simple</td><td class="lp-en">English is spoken here.</td></tr>
<tr><td>Past Simple</td><td class="lp-en">The bridge was built in 1849.</td></tr>
<tr><td>Present Perfect</td><td class="lp-en">The tickets have been sold.</td></tr>
<tr><td>will</td><td class="lp-en">The results will be published tomorrow.</td></tr>
<tr><td>modális</td><td class="lp-en">The form must be signed.</td></tr></table>
<p>Akkor használjuk, ha a cselekvő nem fontos vagy nem ismert. Ha mégis megnevezzük: <b>by</b>: <span class="lp-en">The novel was written by Jókai.</span></p>
<h4>Műveltetés: have something done</h4>
<p><span class="lp-en">I had my hair cut.</span> – Levágattam a hajam. &nbsp; <span class="lp-en">We are having our flat painted.</span></p>
<h4>„Azt mondják róla”</h4>
<p><span class="lp-en">It is said that he is rich. / He is said to be rich.</span></p>`,
    exercises: [
        { type: 'fill', q: 'This car ___ (make) in Germany. (jelen)', a: ['is made'] },
        { type: 'fill', q: 'The windows ___ (clean) yesterday.', a: ['were cleaned'] },
        { type: 'fill', q: 'The letter has already ___ (send).', a: ['been sent'] },
        { type: 'fill', q: 'I had my car ___ (repair) last week.', a: ['repaired'] },
        { type: 'fill', q: 'She is said ___ (be) the best doctor in town.', a: ['to be'] },
    ],
},
{
    id: 'g-reported-speech', level: 'B2', icon: 'fa-comments', tag: 'függő beszéd',
    title: 'Függő beszéd', sub: 'He said that…',
    html: `
<p>Ha a bevezető ige múlt idejű (<b>said, told, asked</b>), az idő „egyet hátralép”:</p>
<table class="table table-sm"><tr><th>Egyenes</th><th>Függő</th></tr>
<tr><td>am / is → </td><td>was</td></tr><tr><td>Present Simple →</td><td>Past Simple</td></tr>
<tr><td>Past Simple / Present Perfect →</td><td>Past Perfect</td></tr><tr><td>will →</td><td>would</td></tr><tr><td>can →</td><td>could</td></tr></table>
<p><span class="lp-en">"I am tired." → She said (that) she was tired.</span></p>
<p class="lp-tip"><b>say</b> – nincs utána személy: <b>He said that…</b><br><b>tell</b> – kell utána személy: <b>He told me that…</b></p>
<h4>Kérdések</h4>
<p>Kérdőszóval: <span class="lp-en">"Where do you live?" → He asked me where I lived.</span> (nincs do, kijelentő szórend)<br>
Kérdőszó nélkül: <b>if / whether</b>: <span class="lp-en">"Are you OK?" → She asked if I was OK.</span></p>
<p>Idő- és helyszavak is változnak: <span class="lp-en">today → that day, tomorrow → the next day, here → there, yesterday → the day before</span></p>`,
    exercises: [
        { type: 'fill', q: '"I am hungry." → He said he ___ hungry.', a: ['was'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['She said me that she was busy.', 'She told me that she was busy.', 'She told that she was busy.'], a: 'She told me that she was busy.' },
        { type: 'fill', q: '"Where do you work?" → She asked me where I ___.', a: ['worked'] },
        { type: 'fill', q: '"Is it far?" → He asked ___ it was far.', a: ['if', 'whether'] },
        { type: 'fill', q: '"I will help you." → She said she ___ help me.', a: ['would'] },
    ],
},
{
    id: 'g-inversion', level: 'C1', icon: 'fa-arrows-up-down', tag: 'szórend',
    title: 'Inverzió és nyomatékosítás', sub: 'Never have I…, Not only…but also',
    html: `
<p>Hivatalos, írott stílusban a tagadó vagy korlátozó határozó után <b>kérdő szórend</b> jön:</p>
<ul><li><span class="lp-en">Never have I seen such a mess.</span></li>
<li><span class="lp-en">Not only did she pass, but she also got the highest score.</span></li>
<li><span class="lp-en">Hardly had we arrived when it started to rain.</span></li>
<li><span class="lp-en">Under no circumstances should you open this door.</span></li>
<li><span class="lp-en">Only then did I realise my mistake.</span></li></ul>
<h4>Feltételes mondat if nélkül</h4>
<p><span class="lp-en">Had I known, I would have told you.</span> (= If I had known…) &nbsp; <span class="lp-en">Should you need help, call me.</span></p>
<h4>Kiemelés (cleft sentence)</h4>
<p><span class="lp-en">What I need is a holiday.</span> &nbsp; <span class="lp-en">It was Peter who called you.</span></p>`,
    exercises: [
        { type: 'fill', q: 'Never ___ I heard such nonsense.', a: ['have'] },
        { type: 'fill', q: 'Not only ___ he lie, but he also stole the money.', a: ['did'] },
        { type: 'fill', q: '___ I known about the problem, I would have helped. (if nélkül)', a: ['Had'] },
        { type: 'fill', q: 'What I really want ___ some peace and quiet.', a: ['is'] },
    ],
},

{
    id: 'g-this-possessive', level: 'A1', icon: 'fa-hand-point-right', tag: 'birtokos',
    title: "this / that és a birtokos 's", sub: "ez, az, Péter autója",
    html: `
<table class="table table-sm"><tr><td><b>this</b> – ez</td><td><b>these</b> – ezek</td><td>közel</td></tr>
<tr><td><b>that</b> – az</td><td><b>those</b> – azok</td><td>távol</td></tr></table>
<p><span class="lp-en">This is my phone. Those shoes are expensive.</span></p>
<h4>Birtokos eset: 's</h4>
<p><span class="lp-en">Peter's car</span> – Péter autója &nbsp; <span class="lp-en">my mother's name</span> – anyám neve</p>
<p class="lp-tip">Ha a birtokos -s végű többes szám, csak aposztróf: <b>my parents' house</b> (a szüleim háza).<br>Rendhagyó többes szám: <b>the children's toys</b>.</p>
<p>Tárgyaknál inkább <b>of</b>: <span class="lp-en">the door of the room, the end of the film</span></p>`,
    exercises: [
        { type: 'fill', q: '___ (Ezek) apples are sweet.', a: ['These'] },
        { type: 'choice', q: 'Anna testvére', options: ["Anna's brother", "the brother Anna", "Annas brother"], a: "Anna's brother" },
        { type: 'choice', q: 'a szüleim autója', options: ["my parent's car", "my parents' car", "my parents car"], a: "my parents' car" },
        { type: 'fill', q: 'Look at ___ (az) bird over there!', a: ['that'] },
    ],
},
{
    id: 'g-have-got', level: 'A1', icon: 'fa-hand-holding', tag: 'birtoklás',
    title: 'Birtoklás: have / have got', sub: 'Van egy kutyám',
    html: `
<p>A magyar „van valamim” angolul <b>have</b> (vagy brit angolban <b>have got</b>):</p>
<p><span class="lp-en">I have a dog. / I've got a dog.</span> – Van egy kutyám.<br>
<span class="lp-en">She has two brothers. / She's got two brothers.</span></p>
<table class="table table-sm"><tr><td></td><td>have</td><td>have got</td></tr>
<tr><td>Tagadó</td><td class="lp-en">I don't have a car.</td><td class="lp-en">I haven't got a car.</td></tr>
<tr><td>Kérdő</td><td class="lp-en">Do you have a car?</td><td class="lp-en">Have you got a car?</td></tr></table>
<p class="lp-tip">Ne keverd: <s>I am a dog</s> = kutya vagyok 🙂. Helyesen: <b>I have a dog.</b></p>
<p>A <b>have</b> cselekvést is jelent: <span class="lp-en">have breakfast, have a shower, have a good time</span> – ilyenkor nincs „got”.</p>`,
    exercises: [
        { type: 'fill', q: 'My sister ___ (van neki) a new bike.', a: ['has', "has got", "'s got"] },
        { type: 'fill', q: '___ you got any brothers?', a: ['Have'] },
        { type: 'fill', q: 'We ___ (nincs) a garden.', a: ["don't have", "haven't got", 'do not have', 'have not got'] },
        { type: 'choice', q: 'Reggelizem.', options: ['I have got breakfast.', 'I have breakfast.', 'I am breakfast.'], a: 'I have breakfast.' },
    ],
},
{
    id: 'g-some-any', level: 'A1', icon: 'fa-basket-shopping', tag: 'some / any',
    title: 'some / any, there is / there are', sub: 'Van-e valami valahol',
    html: `
<p><b>There is</b> + egyes szám, <b>there are</b> + többes szám = van (valahol valami).</p>
<p><span class="lp-en">There is a park near my house. There are three bedrooms in the flat.</span></p>
<p class="lp-tip">Ne mondd: <s>In the room is a bed.</s> Helyesen: <b>There is a bed in the room.</b></p>
<h4>some / any</h4>
<ul><li><b>some</b> – állításban: <span class="lp-en">There is some milk in the fridge.</span></li>
<li><b>any</b> – tagadásban és kérdésben: <span class="lp-en">Are there any eggs? There isn't any bread.</span></li>
<li>Kínálásnál, kérésnél kérdésben is some: <span class="lp-en">Would you like some tea?</span></li></ul>
<p>Összetételek: <span class="lp-en">something, somebody, somewhere – anything, anybody, anywhere – nothing, nobody, nowhere</span></p>`,
    exercises: [
        { type: 'fill', q: 'There ___ two cats in the garden.', a: ['are'] },
        { type: 'fill', q: 'Is there ___ coffee left?', a: ['any'] },
        { type: 'fill', q: 'I bought ___ apples at the market.', a: ['some'] },
        { type: 'choice', q: 'Van egy bank a sarkon.', options: ['On the corner is a bank.', 'There is a bank on the corner.', 'It is a bank on the corner.'], a: 'There is a bank on the corner.' },
        { type: 'fill', q: 'Would you like ___ cake?', a: ['some'] },
    ],
},
{
    id: 'g-can-imperative', level: 'A1', icon: 'fa-hand', tag: 'can',
    title: 'can, felszólítás, udvarias kérés', sub: 'Tudok úszni. Nyisd ki! Kinyitnád?',
    html: `
<p><b>can</b> + szótári alak: képesség, lehetőség, engedély. Nincs -s, nincs do:</p>
<p><span class="lp-en">I can swim. She can't drive. Can you help me?</span> (<s>She cans</s>, <s>Do you can</s>)</p>
<p>Múlt: <b>could</b> (<span class="lp-en">I could read when I was four.</span>). Más időkben: <b>be able to</b> (<span class="lp-en">I will be able to come.</span>)</p>
<h4>Felszólítás</h4>
<p><span class="lp-en">Open the door. Don't touch it! Let's go!</span></p>
<h4>Udvarias kérés (egyre udvariasabban)</h4>
<p><span class="lp-en">Can you…? → Could you…? → Would you mind opening the window? → I was wondering if you could…</span></p>
<p class="lp-tip">A <b>Would you mind</b> után -ing jön, és a „Nem bánom” válasz: <b>No, not at all.</b></p>`,
    exercises: [
        { type: 'fill', q: 'My grandfather ___ (nem tud) use a computer.', a: ["can't", 'cannot'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['She cans speak French.', 'She can speak French.', 'She can to speak French.'], a: 'She can speak French.' },
        { type: 'fill', q: '___ you pass me the salt, please? (udvariasan)', a: ['Could', 'Can', 'Would'] },
        { type: 'fill', q: 'Would you mind ___ (close) the door?', a: ['closing'] },
    ],
},
{
    id: 'g-linking', level: 'A2', icon: 'fa-link-slash', tag: 'kötőszó',
    title: 'Mondatok összefűzése', sub: 'and, but, so, because, although, when',
    html: `
<p>A vizsgán és a levélben sokkal jobb, ha a rövid mondatokat <b>összekötöd</b>. Ez a „mondatépítő” gyakorlás alapja.</p>
<table class="table table-sm"><tr><th>Kötőszó</th><th>Jelentés</th><th>Példa</th></tr>
<tr><td>and</td><td>és</td><td class="lp-en">I got up and had a shower.</td></tr>
<tr><td>but</td><td>de</td><td class="lp-en">It was cold, but we went out.</td></tr>
<tr><td>so</td><td>ezért, így</td><td class="lp-en">I was tired, so I went to bed.</td></tr>
<tr><td>because</td><td>mert</td><td class="lp-en">I went to bed because I was tired.</td></tr>
<tr><td>although</td><td>habár</td><td class="lp-en">Although it was raining, we played tennis.</td></tr>
<tr><td>when</td><td>amikor</td><td class="lp-en">When I arrived, they were eating.</td></tr>
<tr><td>which / who</td><td>ami / aki</td><td class="lp-en">I have a friend who lives in Paris.</td></tr></table>
<p class="lp-tip">Vessző: a <b>but</b> és a <b>so</b> elé általában teszünk vesszőt. A <b>because</b> elé nem.<br>
Ha a mellékmondat van elöl, utána vessző: <b>Although it was late, …</b> / <b>When I got home, …</b></p>
<h4>Írásban a fejlettebb változatok</h4>
<p><span class="lp-en">however</span> (azonban – mondat elején, vessző után), <span class="lp-en">therefore</span> (ezért), <span class="lp-en">in addition / moreover</span> (ezenkívül), <span class="lp-en">despite + főnév / -ing</span> (annak ellenére)</p>`,
    exercises: [
        { type: 'combine', q: 'Kösd össze „so”-val: It was raining. We stayed at home.', a: ['It was raining, so we stayed at home.', 'It was raining so we stayed at home.'] },
        { type: 'combine', q: 'Kösd össze „because”-zal: I was late. I missed the bus.', a: ['I was late because I missed the bus.'] },
        { type: 'combine', q: 'Kösd össze „although”-val (elöl): She was tired. She finished her homework.', a: ['Although she was tired, she finished her homework.', 'Although she was tired she finished her homework.'] },
        { type: 'combine', q: 'Kösd össze „who”-val: I have a friend. He lives in London.', a: ['I have a friend who lives in London.'] },
        { type: 'combine', q: 'Kösd össze „but”-tal: The hotel was nice. It was very expensive.', a: ['The hotel was nice, but it was very expensive.', 'The hotel was nice but it was very expensive.'] },
        { type: 'combine', q: 'Kösd össze „when”-nel (elöl): I got home. My family was having dinner.', a: ['When I got home, my family was having dinner.', 'When I got home my family was having dinner.'] },
    ],
},
{
    id: 'g-must-have-to', level: 'A2', icon: 'fa-triangle-exclamation', tag: 'kell',
    title: 'Kell: must, have to, should', sub: 'Kötelesség, tanács, tiltás',
    html: `
<p><b>must</b> – belső kényszer, szabály: <span class="lp-en">I must call my mum. You must wear a seatbelt.</span></p>
<p><b>have to</b> – külső kényszer: <span class="lp-en">I have to work on Saturdays.</span> Múltban: <b>had to</b>.</p>
<p><b>should</b> – tanács (kellene): <span class="lp-en">You should see a doctor.</span></p>
<p class="lp-tip"><b>mustn't</b> = TILOS: <span class="lp-en">You mustn't smoke here.</span><br><b>don't have to</b> = NEM KELL: <span class="lp-en">You don't have to come.</span></p>
<p>„Ugyanolyan / különböző”: <span class="lp-en">the same as</span>, <span class="lp-en">different from</span>: <span class="lp-en">My phone is the same as yours.</span></p>`,
    exercises: [
        { type: 'fill', q: 'You ___ park here. It is forbidden. (tilos)', a: ["mustn't", 'must not'] },
        { type: 'fill', q: 'Tomorrow is Sunday, so I ___ get up early. (nem kell)', a: ["don't have to", 'do not have to'] },
        { type: 'fill', q: 'Yesterday I ___ (kellett) work late.', a: ['had to'] },
        { type: 'fill', q: 'You look ill. You ___ go to bed. (tanács)', a: ['should'] },
    ],
},
{
    id: 'g-relative', level: 'B1', icon: 'fa-diagram-project', tag: 'vonatkozó névmás',
    title: 'Vonatkozó névmások', sub: 'who, which, that, whose, where',
    html: `
<table class="table table-sm"><tr><td><b>who</b></td><td>ember</td><td class="lp-en">The woman who lives next door is a doctor.</td></tr>
<tr><td><b>which</b></td><td>tárgy, állat</td><td class="lp-en">The book which I read was boring.</td></tr>
<tr><td><b>that</b></td><td>mindkettő (nem vesszős mondatban)</td><td class="lp-en">The car that I bought is red.</td></tr>
<tr><td><b>whose</b></td><td>akinek a …-ja</td><td class="lp-en">This is the man whose wife is a singer.</td></tr>
<tr><td><b>where</b></td><td>ahol</td><td class="lp-en">This is the town where I grew up.</td></tr></table>
<p class="lp-tip">Ha a vonatkozó névmás tárgy, elhagyható: <b>The book (that) I read…</b><br>
Vesszős (kiegészítő) mellékmondatban nem lehet „that”: <b>My brother, who lives in Győr, is a teacher.</b></p>`,
    exercises: [
        { type: 'fill', q: 'The man ___ called you is my boss.', a: ['who', 'that'] },
        { type: 'fill', q: 'This is the restaurant ___ we had our first date.', a: ['where'] },
        { type: 'fill', q: 'I have a friend ___ father is a pilot.', a: ['whose'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['My mother, that is a nurse, works nights.', 'My mother, who is a nurse, works nights.', 'My mother, which is a nurse, works nights.'], a: 'My mother, who is a nurse, works nights.' },
    ],
},
{
    id: 'g-used-to', level: 'B1', icon: 'fa-hourglass-half', tag: 'used to',
    title: 'used to, be / get used to', sub: 'Szokott volt, hozzászokni',
    html: `
<p><b>used to</b> + ige: régen szokott, de már nem: <span class="lp-en">I used to smoke.</span> (Régen dohányoztam.)<br>
Tagadás/kérdés: <span class="lp-en">I didn't use to… / Did you use to…?</span></p>
<p><b>be used to</b> + -ing / főnév: hozzá van szokva: <span class="lp-en">I'm used to getting up early.</span></p>
<p><b>get used to</b> + -ing / főnév: hozzászokik, megszokja: <span class="lp-en">I can't get used to the cold weather.</span></p>
<p class="lp-tip">A <b>be/get used to</b> után <b>-ing</b> jön, mert a „to” itt elöljárószó!</p>`,
    exercises: [
        { type: 'fill', q: 'When I was a child, I ___ to play football every day.', a: ['used'] },
        { type: 'fill', q: "I'm used to ___ (work) at night.", a: ['working'] },
        { type: 'fill', q: 'Did you ___ to live in Szeged?', a: ['use'] },
        { type: 'fill', q: "It took me a month to get used to ___ (drive) on the left.", a: ['driving'] },
    ],
},
{
    id: 'g-do-make', level: 'B1', icon: 'fa-hammer', tag: 'do / make',
    title: 'do vagy make?', sub: 'Állandó kifejezések',
    html: `
<p><b>do</b> – tevékenység, munka, feladat: <span class="lp-en">do homework, do the housework, do the shopping, do a course, do business, do your best, do someone a favour, do exercise</span></p>
<p><b>make</b> – létrehoz, előállít: <span class="lp-en">make a cake, make a mistake, make a decision, make a phone call, make money, make friends, make an effort, make an appointment, make noise</span></p>
<p class="lp-tip">Legtipikusabb hibák: <s>do a mistake</s> → <b>make a mistake</b>, <s>make homework</s> → <b>do homework</b></p>`,
    exercises: [
        { type: 'fill', q: 'Everyone ___ mistakes.', a: ['makes'] },
        { type: 'fill', q: 'Have you ___ your homework? (do/make)', a: ['done'] },
        { type: 'fill', q: 'I need to ___ an appointment with the dentist.', a: ['make'] },
        { type: 'fill', q: 'Could you ___ me a favour?', a: ['do'] },
        { type: 'fill', q: 'We have to ___ a decision today.', a: ['make'] },
    ],
},
{
    id: 'g-modals-probability', level: 'B2', icon: 'fa-dice', tag: 'valószínűség',
    title: 'Valószínűség: must, might, can\'t', sub: 'Biztosan, talán, biztos nem',
    html: `
<table class="table table-sm"><tr><td>biztosan igen</td><td class="lp-en">She must be at home. (Biztosan otthon van.)</td></tr>
<tr><td>lehet</td><td class="lp-en">He may / might / could be ill.</td></tr>
<tr><td>biztosan nem</td><td class="lp-en">It can't be true!</td></tr></table>
<h4>Múltra vonatkozóan: + have + 3. alak</h4>
<p><span class="lp-en">She must have forgotten.</span> (Biztosan elfelejtette.)<br>
<span class="lp-en">They might have missed the train.</span> (Lehet, hogy lekésték.)<br>
<span class="lp-en">He can't have seen us.</span> (Nem láthatott minket.)</p>
<p class="lp-tip">Kritika a múltra: <b>You should have told me!</b> (El kellett volna mondanod!)</p>`,
    exercises: [
        { type: 'fill', q: "The lights are on. They ___ be at home. (biztosan)", a: ['must'] },
        { type: 'fill', q: "That ___ be Peter, he is in Spain now. (biztos nem)", a: ["can't", 'cannot'] },
        { type: 'fill', q: 'She is late. She might have ___ (miss) the bus.', a: ['missed'] },
        { type: 'fill', q: 'You should ___ told me earlier!', a: ['have'] },
    ],
},
];

// A tanulasi utvonal sorrendje (a Londinium fuzet temasorrendjet koveti)
export const GRAMMAR_ORDER = [
    'g-word-order', 'g-to-be', 'g-this-possessive', 'g-have-got', 'g-prepositions-time-place', 'g-articles',
    'g-plural', 'g-there-is', 'g-present-simple', 'g-some-any', 'g-can-imperative', 'g-linking', 'g-must-have-to', 'g-comparison', 'g-adverb',
    'g-present-continuous', 'g-past-simple', 'g-past-continuous', 'g-future', 'g-to-for', 'g-relative', 'g-gerund-infinitive',
    'g-do-make', 'g-say-tell', 'g-to-doing', 'g-used-to', 'g-conditionals', 'g-present-perfect', 'g-since-for', 'g-past-perfect', 'g-modals-probability', 'g-passive',
    'g-future-more', 'g-wish', 'g-causative',
    'g-tags', 'g-so-do-i', 'g-reported-speech', 'g-inversion', 'g-past-modals', 'g-participle', 'g-said-to', 'g-subjunctive', 'g-inverted-if', 'g-contrast', 'g-nominal', 'g-letter-mistakes',
];

// reszletes (bovitett) leckek: a js/data/grammar/ mappabol felulirjak a magyarazatot es a feladatokat
for (const g of GRAMMAR) if (DEEP[g.id]) {
    const { more, ...rest } = DEEP[g.id];
    Object.assign(g, rest);
    if (more) g.exercises = [...g.exercises, ...more];
}
GRAMMAR.push(...NEW_LESSONS);
