// Uj, reszletes nyelvtani leckek (sajat szoveg): Past Continuous, Past Perfect, jovo ideju igeidok,
// feltetelesek (reszletes), I wish, muveltetes. A leckek alatt a gramgen.js mindig uj feladatokat is ad.
const R = (en, hu) => `<tr><td class="lp-en">${en}</td><td>${hu}</td></tr>`;
const F = (a, b, c) => `<tr><td class="lp-en">${a}</td><td class="lp-en">${b}</td><td class="lp-en">${c}</td></tr>`;
const FH = '<tr><th>Kijelentő</th><th>Tagadó</th><th>Kérdő</th></tr>';

export const NEW_LESSONS = [
{
    id: 'g-past-continuous', level: 'A2', icon: 'fa-hourglass-half', tag: 'past continuous',
    title: 'Folyamatos múlt (Past Continuous)', sub: 'was / were + -ing: épp csináltam valamit, amikor…',
    html: `
<p>A <b>Past Continuous</b> azt mondja el, hogy egy múltbeli pillanatban <b>épp folyamatban volt</b> valami. Magyarul ezt gyakran az „épp” vagy a „közben” szóval érezzük.</p>
<p class="lp-tip"><b>was / were + ige-ing</b> &nbsp; (I, he, she, it → was; you, we, they → were)</p>
<table class="table table-sm">${FH}
${F('I was reading.', "I wasn't reading.", 'Was I reading?')}
${F('She was cooking.', "She wasn't cooking.", 'Was she cooking?')}
${F('They were sleeping.', "They weren't sleeping.", 'Were they sleeping?')}
</table>
<h4>Mikor használjuk?</h4>
<ul>
<li><b>Egy pontos múltbeli időpontban</b> zajló cselekvés: <span class="lp-en">At eight o'clock yesterday I was having dinner.</span> (Tegnap nyolckor épp vacsoráztam.)</li>
<li><b>Hosszú cselekvés, amit egy rövid megszakít</b> (when + Past Simple): <span class="lp-en">I was watching TV when the phone rang.</span> (Épp tévéztem, amikor megcsörrent a telefon.)</li>
<li><b>Két párhuzamos cselekvés</b> (while): <span class="lp-en">While I was cooking, my husband was cleaning.</span></li>
<li><b>Háttér egy történetben:</b> <span class="lp-en">It was raining and people were hurrying home.</span></li>
</ul>
<h4>when vagy while?</h4>
<table class="table table-sm">
${R('I was walking home <b>when</b> I saw an accident.', 'when + rövid esemény (Past Simple)')}
${R('<b>While</b> I was walking home, I saw an accident.', 'while + hosszú, folyamatban lévő (Past Continuous)')}
</table>
<p class="lp-tip"><b>Vigyázz:</b> az állapotot kifejező igék (know, like, want, believe, understand) nem állnak folyamatos alakban: <s>I was knowing</s> → <span class="lp-en">I knew.</span></p>
<h4>Tipikus magyar hiba</h4>
<p><s>When I arrived, they had dinner.</s> → Ha azt akarod mondani, hogy épp vacsoráztak: <span class="lp-en">When I arrived, they were having dinner.</span> (Az elsőben a vacsora az érkezésem <b>után</b> kezdődött!)</p>`,
    exercises: [
        { type: 'fill', q: 'At 7 pm yesterday I ___ (watch) a film.', a: ['was watching'] },
        { type: 'fill', q: 'They ___ (play) football when it started to rain.', a: ['were playing'] },
        { type: 'fill', q: 'While she ___ (sleep), somebody knocked on the door.', a: ['was sleeping'] },
        { type: 'fill', q: 'I was cooking when the phone ___ (ring).', a: ['rang'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['When I came home, my sister was doing her homework.', 'When I was coming home, my sister did her homework yesterday at the same time.', 'When I came home, my sister were doing her homework.'], a: 'When I came home, my sister was doing her homework.' },
        { type: 'choice', q: 'Melyik a helyes?', options: ['I was knowing the answer.', 'I knew the answer.', 'I were knowing the answer.'], a: 'I knew the answer.' },
        { type: 'order', q: 'Rakd sorba: Épp a buszra vártam, amikor megláttam Pétert.', a: ['I was waiting for the bus when I saw Peter.', 'When I saw Peter I was waiting for the bus.'], keep: ['Peter'] },
        { type: 'fill', q: 'Tagadó: „We were working at midnight.” →', a: ["We weren't working at midnight.", 'We were not working at midnight.', "We weren't working at midnight", 'We were not working at midnight'] },
    ],
},
{
    id: 'g-past-perfect', level: 'B1', icon: 'fa-backward', tag: 'past perfect',
    title: 'Befejezett múlt (Past Perfect)', sub: 'had + 3. alak: ami még korábban történt',
    html: `
<p>A <b>Past Perfect</b> a „múlt előtti múlt”. Akkor kell, ha két múltbeli eseményről beszélsz, és meg akarod mutatni, hogy az egyik <b>még korábban</b> történt.</p>
<p class="lp-tip"><b>had + ige 3. alakja</b> &nbsp; (minden személyben ugyanaz)</p>
<table class="table table-sm">${FH}
${F('I had finished.', "I hadn't finished.", 'Had I finished?')}
${F('She had left.', "She hadn't left.", 'Had she left?')}
${F('They had eaten.', "They hadn't eaten.", 'Had they eaten?')}
</table>
<h4>Mikor kell?</h4>
<ul>
<li><b>Két múltbeli esemény sorrendje:</b> <span class="lp-en">When I arrived at the station, the train had already left.</span> (Mire odaértem, a vonat már elment.)</li>
<li><b>Ok a múltban:</b> <span class="lp-en">She was tired because she hadn't slept well.</span></li>
<li><b>Függő beszédben</b>, a Past Simple és a Present Perfect visszalép: <span class="lp-en">He said he had lost his keys.</span></li>
<li><b>3. típusú feltételben:</b> <span class="lp-en">If I had known, I would have helped.</span></li>
<li><b>I wish + had:</b> <span class="lp-en">I wish I had studied more.</span> (Bárcsak többet tanultam volna.)</li>
</ul>
<h4>Gyakori kísérőszavak</h4>
<p><span class="lp-en">already, just, never… before, by the time, after, before, when, because</span></p>
<table class="table table-sm">
${R('By the time we got there, the film <b>had started</b>.', 'Mire odaértünk, a film már elkezdődött.')}
${R('I <b>had never seen</b> the sea before that trip.', 'Az előtt az utazás előtt még sosem láttam a tengert.')}
${R('After she <b>had finished</b> her work, she went home.', 'Miután befejezte a munkát, hazament.')}
</table>
<h4>Past Simple vagy Past Perfect?</h4>
<table class="table table-sm">
${R('When I got home, my wife <b>cooked</b> dinner.', 'Hazaértem, és UTÁNA a feleségem főzött.')}
${R('When I got home, my wife <b>had cooked</b> dinner.', 'Mire hazaértem, a vacsora már KÉSZ volt.')}
</table>
<p class="lp-tip">Ha az after / before már egyértelművé teszi a sorrendet, a Past Simple is jó: <span class="lp-en">After I finished, I left.</span></p>`,
    exercises: [
        { type: 'fill', q: 'When we arrived, the film ___ already ___ (start). (két szó, szóközzel)', a: ['had started', 'had already started'] },
        { type: 'fill', q: 'She was hungry because she ___ (not eat) all day.', a: ["hadn't eaten", 'had not eaten'] },
        { type: 'fill', q: 'I ___ never ___ (see) snow before I moved to Canada. (két szó)', a: ['had seen', 'had never seen'] },
        { type: 'choice', q: 'Mire odaértem, már mindenki elment.', options: ['When I arrived, everybody left.', 'When I arrived, everybody had left.', 'When I had arrived, everybody leaves.'], a: 'When I arrived, everybody had left.' },
        { type: 'fill', q: 'He told me he ___ (lose) his phone.', a: ['had lost'] },
        { type: 'fill', q: 'Kérdő: „They had booked a table.” →', a: ['Had they booked a table?', 'Had they booked a table'] },
        { type: 'order', q: 'Rakd sorba: Miután megírta a levelet, elment a postára.', a: ['After she had written the letter she went to the post office.', 'She went to the post office after she had written the letter.'] },
    ],
},
{
    id: 'g-future-more', level: 'B2', icon: 'fa-forward', tag: 'jövő idők',
    title: 'Folyamatos és befejezett jövő', sub: 'will be doing, will have done',
    html: `
<p>A sima <b>will</b> és a <b>going to</b> mellett van még két jövő idő, amivel nagyon pontosan lehet beszélni a jövőről. Vizsgán (B2–C1) gyakran előkerülnek.</p>
<h4>1. Future Continuous: will be + -ing</h4>
<p>Egy jövőbeli <b>időpontban épp zajló</b> cselekvés.</p>
<table class="table table-sm">${FH}
${F('I will be working.', "I won't be working.", 'Will you be working?')}
</table>
<table class="table table-sm">
${R('This time tomorrow I <b>will be lying</b> on the beach.', 'Holnap ilyenkor épp a strandon fogok feküdni.')}
${R("Don't call at eight, we <b>will be having</b> dinner.", 'Ne hívj nyolckor, akkor épp vacsorázunk.')}
${R('<b>Will</b> you <b>be using</b> the car tonight?', 'Udvarias kérdés a tervekről: Kell ma este az autó?')}
</table>
<h4>2. Future Perfect: will have + 3. alak</h4>
<p>Ami egy jövőbeli időpontra <b>már kész lesz</b>. Kulcsszó: <b>by</b> (-ra, -re, addigra).</p>
<table class="table table-sm">${FH}
${F('I will have finished.', "I won't have finished.", 'Will you have finished?')}
</table>
<table class="table table-sm">
${R('By Friday I <b>will have finished</b> the report.', 'Péntekre befejezem a jelentést. (péntekre kész lesz)')}
${R('By 2030 they <b>will have built</b> the new bridge.', '2030-ra megépítik az új hidat.')}
${R("By the time you arrive, we <b>won't have eaten</b>.", 'Mire megérkezel, még nem fogunk enni.')}
</table>
<h4>Melyik jövő idő mikor?</h4>
<table class="table table-sm"><tr><th>Alak</th><th>Mire való</th></tr>
<tr><td class="lp-en">will + ige</td><td>hirtelen döntés, ígéret, jóslás: <span class="lp-en">I'll help you.</span></td></tr>
<tr><td class="lp-en">going to + ige</td><td>előre eldöntött terv, látható jel: <span class="lp-en">It's going to rain.</span></td></tr>
<tr><td class="lp-en">Present Continuous</td><td>megbeszélt program: <span class="lp-en">I'm meeting Anna tomorrow.</span></td></tr>
<tr><td class="lp-en">will be + -ing</td><td>épp folyamatban lesz: <span class="lp-en">I'll be travelling at noon.</span></td></tr>
<tr><td class="lp-en">will have + 3. alak</td><td>addigra kész lesz: <span class="lp-en">I'll have left by then.</span></td></tr></table>
<p class="lp-tip">Időhatározói mellékmondatban (when, before, after, as soon as, until, by the time) <b>nincs will</b>: <s>when I will arrive</s> → <span class="lp-en">when I arrive</span>.</p>`,
    exercises: [
        { type: 'fill', q: 'This time next week we ___ (fly) to New York.', a: ['will be flying', "'ll be flying"] },
        { type: 'fill', q: 'By the end of the year she ___ (save) enough money.', a: ['will have saved', "'ll have saved"] },
        { type: 'fill', q: "Don't phone at nine. I ___ (watch) the match.", a: ['will be watching', "'ll be watching"] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['When I will get home, I will call you.', 'When I get home, I will call you.', 'When I get home, I call you tomorrow.'], a: 'When I get home, I will call you.' },
        { type: 'choice', q: 'Holnapra kész lesz a munka.', options: ['The work will be finishing by tomorrow.', 'The work will have been finished by tomorrow.', 'The work is finished by tomorrow.'], a: 'The work will have been finished by tomorrow.' },
        { type: 'fill', q: 'Tagadó: „By six I will have finished.” →', a: ["By six I won't have finished.", 'By six I will not have finished.', "By six I won't have finished", 'By six I will not have finished'] },
    ],
},
{
    id: 'g-wish', level: 'B2', icon: 'fa-star', tag: 'wish',
    title: 'Bárcsak… (I wish, If only)', sub: 'jelen, múlt és mások viselkedése',
    html: `
<p>A <b>wish</b> („bárcsak”) után az igeidő <b>egy lépéssel visszalép</b>, ugyanúgy, mint a feltételes mondatokban.</p>
<table class="table table-sm"><tr><th>Mire vonatkozik</th><th>Szerkezet</th><th>Példa</th></tr>
<tr><td>jelen (most nem így van)</td><td>wish + <b>Past Simple</b> (be → were)</td><td><span class="lp-en">I wish I had more time.</span> Bárcsak több időm lenne.<br><span class="lp-en">I wish I were taller.</span></td></tr>
<tr><td>múlt (sajnálom, ami történt)</td><td>wish + <b>had + 3. alak</b></td><td><span class="lp-en">I wish I had listened to you.</span> Bárcsak hallgattam volna rád.</td></tr>
<tr><td>képesség most</td><td>wish + <b>could</b></td><td><span class="lp-en">I wish I could swim.</span> Bárcsak tudnék úszni.</td></tr>
<tr><td>más bosszantó viselkedése</td><td>wish + <b>would</b></td><td><span class="lp-en">I wish you would stop talking.</span> Bárcsak abbahagynád!</td></tr></table>
<p class="lp-tip"><b>If only</b> ugyanígy működik, csak erősebb: <span class="lp-en">If only I had known!</span> (Ha ezt tudtam volna!)</p>
<h4>Tipikus magyar hibák</h4>
<ul>
<li><s>I wish I would have more money.</s> → <span class="lp-en">I wish I had more money.</span> (magunkra nem mondunk would-ot)</li>
<li><s>I wish I knew it yesterday.</s> → <span class="lp-en">I wish I had known it yesterday.</span></li>
<li><s>I wish it will stop raining.</s> → <span class="lp-en">I wish it would stop raining.</span> vagy reményként: <span class="lp-en">I hope it stops raining.</span></li>
</ul>
<p><b>hope vagy wish?</b> A <b>hope</b> lehetséges dologra vonatkozik (<span class="lp-en">I hope you pass.</span>), a <b>wish</b> valótlanra vagy szinte lehetetlenre.</p>`,
    exercises: [
        { type: 'fill', q: 'I wish I ___ (have) a bigger flat.', a: ['had'] },
        { type: 'fill', q: 'I wish I ___ (not say) that yesterday.', a: ["hadn't said", 'had not said'] },
        { type: 'fill', q: 'She wishes she ___ (can) speak French.', a: ['could'] },
        { type: 'fill', q: 'I wish you ___ (stop) shouting!', a: ['would stop', "'d stop"] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['I wish I would be rich.', 'I wish I were rich.', 'I wish I am rich.'], a: 'I wish I were rich.' },
        { type: 'choice', q: 'Melyik a helyes? (vizsga előtt valaki másnak)', options: ['I wish you pass the exam.', 'I hope you pass the exam.', 'I wish you will pass the exam.'], a: 'I hope you pass the exam.' },
        { type: 'fill', q: 'If only I ___ (know) the truth then!', a: ['had known'] },
    ],
},
{
    id: 'g-causative', level: 'B2', icon: 'fa-screwdriver-wrench', tag: 'műveltetés',
    title: 'Műveltetés (have something done)', sub: 'megcsináltatom; make / let / get someone',
    html: `
<p>Magyarul a <b>-tat, -tet</b> képzővel mondjuk: megjavíttatom, levágatom. Angolul egy külön szerkezet kell.</p>
<h4>1. have + tárgy + 3. alak (megcsináltatok valamit valakivel)</h4>
<table class="table table-sm">
${R('I <b>had</b> my hair <b>cut</b> yesterday.', 'Tegnap levágattam a hajam.')}
${R('We are <b>having</b> the kitchen <b>painted</b>.', 'Most festetjük ki a konyhát.')}
${R('She <b>has</b> just <b>had</b> her car <b>repaired</b>.', 'Most javíttatta meg az autóját.')}
${R("I'm going to <b>have</b> my eyes <b>tested</b>.", 'Szemvizsgálatra megyek. (megvizsgáltatom a szemem)')}
</table>
<p class="lp-tip">A <b>have</b> az igeidőt viszi (had, is having, has had, will have), a fő ige mindig <b>3. alak</b>. Beszélt nyelvben a <b>get</b> is jó: <span class="lp-en">I got my phone fixed.</span></p>
<p><b>Vigyázz a szórendre:</b> <span class="lp-en">I had my hair cut.</span> = levágattam (fodrász). <span class="lp-en">I had cut my hair.</span> = én magam vágtam le (Past Perfect)!</p>
<p>Rossz élmény is lehet: <span class="lp-en">He had his wallet stolen.</span> (Ellopták a pénztárcáját.)</p>
<h4>2. Valakit rávenni, engedni: make / let / have / get</h4>
<table class="table table-sm"><tr><th>Szerkezet</th><th>Jelentés</th><th>Példa</th></tr>
<tr><td class="lp-en">make + valaki + alapalak</td><td>kényszerít</td><td><span class="lp-en">My mum made me tidy my room.</span></td></tr>
<tr><td class="lp-en">let + valaki + alapalak</td><td>enged</td><td><span class="lp-en">My boss let me leave early.</span></td></tr>
<tr><td class="lp-en">have + valaki + alapalak</td><td>megbíz (munkakörben)</td><td><span class="lp-en">I'll have my assistant call you.</span></td></tr>
<tr><td class="lp-en">get + valaki + <b>to</b> + alapalak</td><td>rávesz, meggyőz</td><td><span class="lp-en">I got my brother to help me.</span></td></tr></table>
<p class="lp-tip">A make és a let után <b>nincs to</b>: <s>made me to tidy</s>. Szenvedőben viszont van: <span class="lp-en">I was made to tidy my room.</span> A let szenvedője: <span class="lp-en">be allowed to</span>.</p>`,
    exercises: [
        { type: 'fill', q: 'Levágattam a hajam: I ___ my hair ___ . (két szó, szóközzel)', a: ['had cut', 'got cut'] },
        { type: 'fill', q: 'We are having our house ___ (paint) at the moment.', a: ['painted'] },
        { type: 'fill', q: 'My parents never let me ___ (stay) out late.', a: ['stay'] },
        { type: 'fill', q: 'I finally got my son ___ (clean) his room.', a: ['to clean'] },
        { type: 'choice', q: 'Melyik a helyes?', options: ['The teacher made us to write an essay.', 'The teacher made us write an essay.', 'The teacher made us writing an essay.'], a: 'The teacher made us write an essay.' },
        { type: 'choice', q: 'A szerelő megjavította az autómat (én fizettem érte).', options: ['I repaired my car.', 'I had my car repaired.', 'I had repaired my car.'], a: 'I had my car repaired.' },
        { type: 'fill', q: 'Írd át: „A mechanic is going to service my bike.” → I am going to …', a: ['I am going to have my bike serviced.', "I'm going to have my bike serviced.", 'I am going to have my bike serviced', "I'm going to have my bike serviced", 'I am going to get my bike serviced.', 'I am going to get my bike serviced'] },
    ],
},
];

// a feltételes mondatok lecke bovitett magyarazata (a regi feladatok mellé ujak)
export const COND_DEEP = {
    sub: '0., 1., 2., 3. és vegyes típus, unless, in case',
    html: `
<p>A feltételes mondat két részből áll: az <b>if-ágból</b> (feltétel) és a <b>főmondatból</b> (következmény). A sorrend felcserélhető. Ha az if-ág áll elöl, <b>vessző</b> választja el: <span class="lp-en">If it rains, we'll stay in.</span> = <span class="lp-en">We'll stay in if it rains.</span></p>
<table class="table table-sm"><tr><th>Típus</th><th>If-ág</th><th>Főmondat</th><th>Jelentés</th></tr>
<tr><td>0</td><td>Present Simple</td><td>Present Simple</td><td>mindig igaz, szabály, szokás: <span class="lp-en">If you heat ice, it melts.</span></td></tr>
<tr><td>1</td><td>Present Simple</td><td>will + ige</td><td>valós, lehetséges jövő: <span class="lp-en">If it rains, I'll stay at home.</span></td></tr>
<tr><td>2</td><td>Past Simple</td><td>would + ige</td><td>elképzelt jelen/jövő: <span class="lp-en">If I had money, I would travel.</span></td></tr>
<tr><td>3</td><td>Past Perfect</td><td>would have + 3. alak</td><td>elképzelt múlt (már nem változtatható): <span class="lp-en">If I had studied, I would have passed.</span></td></tr>
<tr><td>vegyes</td><td>Past Perfect</td><td>would + ige</td><td>múltbeli ok, mostani következmény: <span class="lp-en">If I had taken the job, I would live in London now.</span></td></tr>
<tr><td>vegyes</td><td>Past Simple</td><td>would have + 3. alak</td><td>mostani tulajdonság, múltbeli következmény: <span class="lp-en">If I were braver, I would have said something.</span></td></tr></table>
<h4>Hogyan döntsd el, melyik típus kell?</h4>
<ol>
<li>Igaz ez mindig? → <b>0.</b></li>
<li>Megtörténhet a jövőben? → <b>1.</b></li>
<li>Most nem igaz, csak elképzelem? → <b>2.</b> (magyarul: „-na, -ne”: ha lenne, mennék)</li>
<li>A múltban nem így történt? → <b>3.</b> (magyarul: „volna”: ha tudtam volna, segítettem volna)</li>
</ol>
<p class="lp-tip">Az <b>if</b> után soha nincs <b>will</b> vagy <b>would</b>: <s>If I will see him</s>, <s>If I would have known</s>.<br>
A 2. típusban minden személyben lehet <b>were</b>: <span class="lp-en">If I were you, I would…</span> (Én a helyedben…)</p>
<h4>Rövidítések, amik összezavarnak</h4>
<p><span class="lp-en">If I'd known, I'd have come.</span> Itt az első <b>'d = had</b>, a második <b>'d = would</b>. Szabály: az if után 'd = had, a főmondatban 'd = would.</p>
<h4>Más kötőszavak</h4>
<table class="table table-sm">
${R('<b>Unless</b> you hurry, you will miss the bus.', 'Hacsak nem sietsz… (= if you don\'t hurry)')}
${R('Take an umbrella <b>in case</b> it rains.', 'Vigyél esernyőt, hátha esik. (nem feltétel, hanem óvintézkedés)')}
${R('You can borrow it <b>as long as</b> you give it back.', 'Feltéve, hogy visszaadod.')}
${R('<b>Had I known</b>, I would have helped.', 'Választékos, inverziós 3. típus (= If I had known)')}
${R('<b>Should you need</b> help, call me.', 'Választékos 1. típus (= If you need help)')}
</table>
<h4>Tipikus magyar hibák</h4>
<ul>
<li><s>If I would have time, I would go.</s> → <span class="lp-en">If I had time, I would go.</span></li>
<li><s>If I had known it, I would help you.</s> (múltra) → <span class="lp-en">I would have helped you.</span></li>
<li><s>When I will finish, I call you.</s> → <span class="lp-en">When I finish, I'll call you.</span></li>
</ul>
<p>Lent mindig új, véletlen feladatokat kapsz mind a hat típusból. Egy-egy típust külön a <a href="#/gram/c2">Nyelvtan gyakorlóban</a> gyakorolhatsz.</p>`,
    more: [
        { type: 'fill', q: 'If you ___ (mix) red and blue, you get purple.', a: ['mix'] },
        { type: 'fill', q: 'If I had taken that job, I ___ (live) in London now.', a: ['would live', "'d live", 'would be living'] },
        { type: 'fill', q: '___ you study, you will fail. (Hacsak nem…)', a: ['Unless'] },
        { type: 'choice', q: 'Vigyél kabátot, hátha hideg lesz.', options: ['Take a coat if it gets cold.', 'Take a coat in case it gets cold.', 'Take a coat unless it gets cold.'], a: 'Take a coat in case it gets cold.' },
        { type: 'fill', q: 'If she ___ (not miss) the bus, she would have arrived on time.', a: ["hadn't missed", 'had not missed'] },
        { type: 'choice', q: 'Ha tudtam volna, segítettem volna.', options: ['If I knew, I would help.', 'If I had known, I would have helped.', 'If I would have known, I had helped.'], a: 'If I had known, I would have helped.' },
    ],
};
