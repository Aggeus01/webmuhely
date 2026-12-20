// Szorend: reszletes lecke minden igeidore (kijelento, tagado, kerdo), sajat peldakkal, sok gyakorlattal.
const R = (en, hu) => `<tr><td class="lp-en">${en}</td><td>${hu}</td></tr>`;
const T = (name, lv, st, neg, q, note = '') => `<tr><td><b>${name}</b> <span class="badge text-bg-light border">${lv}</span>${note ? `<div class="small text-muted">${note}</div>` : ''}</td><td class="lp-en">${st}</td><td class="lp-en">${neg}</td><td class="lp-en">${q}</td></tr>`;

export const WORD_ORDER = {
    sub: 'Kijelentés, tagadás, kérdés minden igeidőben',
    html: `
<p>Az angolban a szórend <b>kötött</b>. Magyarul szinte bármilyen sorrendben mondhatod: „Könyvet olvasok otthon” vagy „Otthon olvasok könyvet”. Angolul a szavak <b>helye</b> mondja meg, ki csinál mit. Ezért a jó szórend a legfontosabb alapszabály.</p>

<h4>1. Az alapképlet</h4>
<p class="lp-tip"><b>Alany + Ige + Tárgy + (Mód) + Hely + Idő</b> &nbsp; – röviden: <b>A–I–T–M–H–I</b></p>
<table class="table table-sm">
${R('I read books at home every evening.', 'Minden este otthon könyveket olvasok.')}
${R('She plays tennis well in the park on Sundays.', 'Vasárnaponként jól teniszezik a parkban.')}
${R('We met our teacher at the station yesterday.', 'Tegnap az állomáson találkoztunk a tanárunkkal.')}
</table>
<ul>
<li>Az <b>alany mindig kell</b>, akkor is, ha magyarul elhagyjuk: „Esik.” = <span class="lp-en">It is raining.</span> „Fáradt vagyok.” = <span class="lp-en">I am tired.</span></li>
<li>Az ige és a tárgy közé <b>nem kerül semmi</b>: <s>I like very much pizza.</s> → <span class="lp-en">I like pizza very much.</span></li>
<li>Előbb a <b>hely</b>, utána az <b>idő</b>: <span class="lp-en">I'll be at home at six.</span></li>
<li>Az időhatározót kiemelésként a mondat <b>elejére</b> is teheted: <span class="lp-en">Every evening I read books at home.</span></li>
</ul>

<h4>2. Gyakorisági határozók (always, usually, often, sometimes, never)</h4>
<p class="lp-tip">A <b>fő ige ELÉ</b>, de a <b>be</b> ige és a segédige <b>UTÁN</b>.</p>
<table class="table table-sm">
${R('I <b>often</b> drink tea.', 'Gyakran iszom teát. (fő ige elé)')}
${R('She is <b>always</b> late.', 'Mindig késik. (a be után)')}
${R('I have <b>never</b> been to London.', 'Még sosem voltam Londonban. (a segédige után)')}
${R("We don't <b>usually</b> eat meat.", 'Általában nem eszünk húst.')}
</table>

<h4>3. A nagy szabály: az első segédige dolgozik</h4>
<p>Minden angol igeidőben van egy <b>első segédige</b> (do/does/did, am/is/are, was/were, have/has/had, will, can…). Ez végzi a munkát:</p>
<ul>
<li><b>Tagadás:</b> a <b>not</b> az első segédige UTÁN jön: <span class="lp-en">She <b>has not</b> finished.</span> <span class="lp-en">They <b>will not</b> come.</span></li>
<li><b>Kérdés:</b> az első segédige az alany ELÉ ugrik: <span class="lp-en"><b>Has</b> she finished?</span> <span class="lp-en"><b>Will</b> they come?</span></li>
<li>Ha nincs segédige (present simple és past simple kijelentő mondat), <b>do / does / did</b> kell. Utána a fő ige <b>alapalakban</b> van: <span class="lp-en">Does she <b>work</b>?</span> (nem works), <span class="lp-en">Did you <b>see</b> it?</span> (nem saw).</li>
</ul>

<h4>4. Minden igeidő egy táblázatban</h4>
<div class="table-responsive"><table class="table table-sm align-middle small">
<thead><tr><th>Igeidő</th><th>Kijelentő</th><th>Tagadó</th><th>Kérdő</th></tr></thead>
${T('to be', 'A1', 'She is at home.', "She isn't at home.", 'Is she at home?', 'nincs do!')}
${T('Present Simple', 'A1', 'She works here.', "She doesn't work here.", 'Does she work here?', 'do / does + alapalak')}
${T('Present Continuous', 'A2', 'She is working now.', "She isn't working now.", 'Is she working now?', 'am/is/are + -ing')}
${T('Past Simple', 'A2', 'She worked yesterday.', "She didn't work yesterday.", 'Did she work yesterday?', 'did + alapalak')}
${T('Past Continuous', 'B1', 'She was working at 8.', "She wasn't working at 8.", 'Was she working at 8?', 'was/were + -ing')}
${T('Present Perfect', 'B1', 'She has finished.', "She hasn't finished.", 'Has she finished?', 'have/has + 3. alak')}
${T('Present Perfect Cont.', 'B1', 'She has been waiting for an hour.', "She hasn't been waiting long.", 'Has she been waiting long?', 'have/has been + -ing')}
${T('Past Perfect', 'B1', 'She had left before we arrived.', "She hadn't left yet.", 'Had she left?', 'had + 3. alak')}
${T('Future (will)', 'A2', 'She will help you.', "She won't help you.", 'Will she help you?', 'won’t = will not')}
${T('Going to', 'A2', 'She is going to call.', "She isn't going to call.", 'Is she going to call?', 'terv, szándék')}
${T('Future Continuous', 'B2', 'She will be working at 9.', "She won't be working at 9.", 'Will she be working at 9?')}
${T('Future Perfect', 'B2', 'She will have finished by 5.', "She won't have finished by 5.", 'Will she have finished by 5?')}
${T('Módbeli segédige', 'A1–B1', 'She can swim.', "She can't swim.", 'Can she swim?', 'can, must, should, may… + alapalak')}
${T('Szenvedő (passive)', 'B2', 'The bridge was built in 1900.', "It wasn't built in 1900.", 'Was it built in 1900?', 'be + 3. alak')}
</table></div>
<p class="small text-muted">Magyarul: Itthon van. Nincs itthon. Itthon van? · Itt dolgozik. Nem itt dolgozik. Itt dolgozik? · Már befejezte. Még nem fejezte be. Befejezte már?</p>

<h4>5. Kérdőszavas kérdések</h4>
<p class="lp-tip"><b>Kérdőszó + segédige + alany + ige + …?</b></p>
<table class="table table-sm">
${R('Where <b>do</b> you live?', 'Hol laksz?')}
${R('What <b>are</b> you doing?', 'Mit csinálsz (éppen)?')}
${R('When <b>did</b> she arrive?', 'Mikor érkezett?')}
${R('How long <b>have</b> you been learning English?', 'Mióta tanulsz angolul?')}
${R('Who <b>are</b> you talking <b>to</b>?', 'Kivel beszélsz? (az elöljáró a mondat végére kerül)')}
</table>
<p><b>Alanyra kérdezés:</b> ha a kérdőszó maga az alany (ki? mi?), <b>nincs do/does/did</b>, és a szórend olyan, mint a kijelentő mondatban:</p>
<table class="table table-sm">
${R('<b>Who called</b> you?', 'Ki hívott téged? (a hívó a kérdés)')}
${R('<b>Who did</b> you call?', 'Kit hívtál? (a hívott a kérdés)')}
${R('<b>What happened</b>?', 'Mi történt?')}
</table>

<h4>6. Függő (beágyazott) kérdés – B1</h4>
<p>Ha a kérdés egy másik mondat belsejében van (Do you know…? Can you tell me…? I wonder…), akkor <b>kijelentő szórend</b> jön, és nincs do/does/did:</p>
<table class="table table-sm">
${R('Where <b>does she live</b>? → Do you know where <b>she lives</b>?', 'Tudod, hol lakik?')}
${R('What time <b>is it</b>? → Can you tell me what time <b>it is</b>?', 'Meg tudnád mondani, hány óra van?')}
${R('<b>Did</b> he call? → I wonder <b>if he called</b>.', 'Kíváncsi vagyok, hívott-e.')}
</table>

<h4>7. Kis szavak helye: already, just, still, yet, also, only</h4>
<ul>
<li><b>just, already, never, also, only</b>: a fő ige elé, a segédige után: <span class="lp-en">I have <b>just</b> arrived.</span> <span class="lp-en">She <b>also</b> speaks German.</span></li>
<li><b>yet</b>: a tagadó vagy kérdő mondat végére: <span class="lp-en">I haven't eaten <b>yet</b>.</span> <span class="lp-en">Have you finished <b>yet</b>?</span></li>
<li><b>still</b>: a fő ige elé, de tagadásban a segédige elé: <span class="lp-en">I <b>still</b> live here.</span> <span class="lp-en">He <b>still</b> hasn't called.</span></li>
<li><b>enough</b>: melléknév után, főnév előtt: <span class="lp-en">old <b>enough</b></span>, <span class="lp-en"><b>enough</b> money</span>.</li>
</ul>

<h4>8. Összetett mondatok</h4>
<p>Mindkét tagmondatban saját alany és ige kell. A <b>because, when, if, although, before, after</b> kezdetű mellékmondat elöl is lehet, ilyenkor vessző kell utána:</p>
<table class="table table-sm">
${R("I stayed at home because I was ill.", 'Otthon maradtam, mert beteg voltam.')}
${R("Because I was ill, I stayed at home.", 'Mivel beteg voltam, otthon maradtam.')}
${R("When I get home, I'll call you.", 'Ha hazaérek, felhívlak. (a when után jelen idő!)')}
</table>

<h4>Tipikus magyar hibák</h4>
<table class="table table-sm">
${R('<s>Every day I coffee drink.</s> → I drink coffee every day.', 'az ige az alany után jön')}
${R('<s>Where you live?</s> → Where do you live?', 'kérdésben kell a segédige')}
${R('<s>Does she works?</s> → Does she work?', 'does után alapalak')}
${R('<s>I am live in Pécs.</s> → I live in Pécs.', 'be és rendes ige együtt nem')}
${R('<s>Do you know where does she live?</s> → Do you know where she lives?', 'függő kérdésben kijelentő szórend')}
${R('<s>Who did call you?</s> → Who called you?', 'alanyra kérdezés: nincs did')}
${R('<s>Is raining.</s> → It is raining.', 'az alany mindig kell')}
</table>`,
    exercises: [
        // alapszorend
        { sec: '1. Alapszórend', type: 'order', q: 'Minden este otthon könyveket olvasok.', a: ['I read books at home every evening.', 'Every evening I read books at home.'] },
        { sec: '1. Alapszórend', type: 'order', q: 'Tegnap az állomáson találkoztunk Annával.', a: ['We met Anna at the station yesterday.', 'Yesterday we met Anna at the station.'], keep: ['Anna'] },
        { sec: '1. Alapszórend', type: 'choice', q: 'Melyik a helyes?', options: ['I like very much pizza.', 'I like pizza very much.', 'I very much like pizza very.'], a: 'I like pizza very much.' },
        { sec: '1. Alapszórend', type: 'choice', q: 'Melyik a helyes? („Esik az eső.”)', options: ['Is raining.', 'It is raining.', 'Raining it is.'], a: 'It is raining.' },
        { sec: '1. Alapszórend', type: 'order', q: 'A gyerekek hétvégén a kertben játszanak.', a: ['The children play in the garden at the weekend.', 'At the weekend the children play in the garden.'] },
        // gyakorisag
        { sec: '2. Gyakorisági határozók', type: 'order', q: 'Gyakran iszom teát reggel.', a: ['I often drink tea in the morning.'] },
        { sec: '2. Gyakorisági határozók', type: 'choice', q: 'Melyik a helyes?', options: ['She always is late.', 'She is always late.', 'Always she late is.'], a: 'She is always late.' },
        { sec: '2. Gyakorisági határozók', type: 'order', q: 'Általában nem eszünk húst.', a: ["We don't usually eat meat."] },
        { sec: '2. Gyakorisági határozók', type: 'choice', q: 'Melyik a helyes?', options: ['I have never been to Rome.', 'I never have been to Rome.', 'I have been never to Rome.'], a: 'I have never been to Rome.' },
        // tagadas
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'She ___ (nem dolgozik) on Mondays. (present simple)', a: ["doesn't work", 'does not work'], hint: 'does + not + alapalak' },
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'They ___ (nem jöttek) to the party. (past simple)', a: ["didn't come", 'did not come'], hint: 'did + not + alapalak' },
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'I ___ (még nem fejeztem be) my homework yet. (present perfect)', a: ["haven't finished", 'have not finished'], hint: 'have + not + 3. alak' },
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'We ___ (nem nézünk) TV right now. (present continuous)', a: ["aren't watching", 'are not watching', "'re not watching"], hint: 'are + not + -ing' },
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'He ___ (nem fog segíteni) us tomorrow. (will)', a: ["won't help", 'will not help'] },
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'She ___ (nem aludt) when I called. (past continuous)', a: ["wasn't sleeping", 'was not sleeping'] },
        { sec: '3. Tagadás minden igeidőben', type: 'fill', q: 'The letter ___ (nem küldték el) yesterday. (szenvedő, past)', a: ["wasn't sent", 'was not sent'], hint: 'was + not + 3. alak' },
        // kerdes
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Itt dolgozik a nővéred?', a: ['Does your sister work here?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Mit csinálsz most?', a: ['What are you doing now?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Láttad tegnap a filmet?', a: ['Did you see the film yesterday?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Voltál már Londonban?', a: ['Have you ever been to London?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Mióta vársz?', a: ['How long have you been waiting?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Segítesz holnap?', a: ['Will you help me tomorrow?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Mit fogsz csinálni a hétvégén? (going to)', a: ['What are you going to do at the weekend?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'choice', q: 'Melyik a helyes?', options: ['Does she works here?', 'Does she work here?', 'Do she work here?'], a: 'Does she work here?' },
        { sec: '4. Kérdés minden igeidőben', type: 'choice', q: 'Melyik a helyes? („Mikor ért haza?”)', options: ['When did he got home?', 'When he got home?', 'When did he get home?'], a: 'When did he get home?' },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Tudsz úszni?', a: ['Can you swim?'] },
        { sec: '4. Kérdés minden igeidőben', type: 'order', q: 'Mikor épült ez a ház? (szenvedő)', a: ['When was this house built?'] },
        // kerdoszo, alany
        { sec: '5. Kérdőszó, alanyra kérdezés', type: 'choice', q: '„Ki hívott téged?”', options: ['Who did call you?', 'Who called you?', 'Who you called?'], a: 'Who called you?' },
        { sec: '5. Kérdőszó, alanyra kérdezés', type: 'choice', q: '„Kit hívtál fel?”', options: ['Who called you?', 'Who did you call?', 'Who you did call?'], a: 'Who did you call?' },
        { sec: '5. Kérdőszó, alanyra kérdezés', type: 'order', q: 'Mi történt tegnap?', a: ['What happened yesterday?'] },
        { sec: '5. Kérdőszó, alanyra kérdezés', type: 'order', q: 'Kivel beszélsz?', a: ['Who are you talking to?'] },
        // fuggo kerdes
        { sec: '6. Függő kérdés', type: 'choice', q: '„Tudod, hol lakik?”', options: ['Do you know where does she live?', 'Do you know where she lives?', 'Do you know where lives she?'], a: 'Do you know where she lives?' },
        { sec: '6. Függő kérdés', type: 'order', q: 'Meg tudnád mondani, hány óra van?', a: ['Can you tell me what time it is?'] },
        { sec: '6. Függő kérdés', type: 'fill', q: 'I wonder ___ (hogy hívott-e) he called.', a: ['if', 'whether'] },
        // kis szavak
        { sec: '7. Kis szavak helye', type: 'order', q: 'Épp most érkeztem.', a: ['I have just arrived.'] },
        { sec: '7. Kis szavak helye', type: 'choice', q: 'Melyik a helyes?', options: ["I haven't yet eaten.", "I haven't eaten yet.", "I yet haven't eaten."], a: "I haven't eaten yet." },
        { sec: '7. Kis szavak helye', type: 'choice', q: 'Melyik a helyes?', options: ['He is enough old.', 'He is old enough.', 'He enough is old.'], a: 'He is old enough.' },
        // osszetett
        { sec: '8. Összetett mondatok', type: 'order', q: 'Ha hazaérek, felhívlak.', a: ["When I get home, I'll call you.", "I'll call you when I get home."] },
        { sec: '8. Összetett mondatok', type: 'choice', q: 'Melyik a helyes?', options: ['When I will arrive, I call you.', 'When I arrive, I will call you.', 'When arrive I, I will call you.'], a: 'When I arrive, I will call you.' },
    ],
};
