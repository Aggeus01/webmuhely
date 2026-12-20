// Egyszeru jelen (Present Simple): reszletes lecke, sajat szoveggel es peldakkal.
const R = (en, hu) => `<tr><td class="lp-en">${en}</td><td>${hu}</td></tr>`;

export const PRESENT_SIMPLE = {
    sub: 'Hogyan néz ki, mikor használjuk, tipikus hibák',
    html: `
<p>Az <b>egyszerű jelen</b> (Present Simple) a leggyakoribb angol igeidő. Azt mondjuk vele, amit <b>rendszeresen</b> csinálunk, ami <b>mindig igaz</b>, vagy ami <b>tartós állapot</b>. Magyarul egyszerűen jelen időt használunk: <i>dolgozom, lakik, szeretjük</i>.</p>

<h4>1. Hogyan néz ki? Az állító mondat</h4>
<p class="lp-tip">Az ige <b>alapalakja</b>, kivéve <b>he / she / it</b> után: ott az ige végére <b>-s</b> kerül.</p>
<table class="table table-sm">
<tr><th>Alany</th><th>Ige</th><th>Példa</th></tr>
<tr><td class="lp-en">I / you / we / they</td><td class="lp-en">work</td><td><span class="lp-en">I work in an office.</span> Irodában dolgozom.</td></tr>
<tr><td class="lp-en">he / she / it</td><td class="lp-en">work<b>s</b></td><td><span class="lp-en">She works in a shop.</span> Egy boltban dolgozik.</td></tr>
</table>
<p>Az <b>-s</b> minden olyan alany után kell, ami helyett he, she vagy it állhatna: <span class="lp-en">My mother works.</span> <span class="lp-en">The dog sleeps.</span> <span class="lp-en">Peter plays football.</span> <span class="lp-en">Everybody knows it.</span></p>
<p><b>Az alany soha nem maradhat el!</b> Magyarul mondhatod, hogy „Dolgozom”, angolul kell az <b>I</b>: <span class="lp-en">I work.</span></p>

<h4>2. Az -s helyesírása</h4>
<table class="table table-sm">
<tr><th>Ha az ige vége…</th><th>akkor</th><th>Példa</th></tr>
<tr><td>a legtöbb ige</td><td>+ s</td><td class="lp-en">work → works, play → plays, read → reads</td></tr>
<tr><td>-s, -ss, -sh, -ch, -x, -o</td><td>+ es</td><td class="lp-en">miss → misses, wash → washes, watch → watches, fix → fixes, go → goes, do → does</td></tr>
<tr><td>mássalhangzó + y</td><td>y → ies</td><td class="lp-en">study → studies, fly → flies, try → tries</td></tr>
<tr><td>magánhangzó + y</td><td>+ s</td><td class="lp-en">play → plays, buy → buys, enjoy → enjoys</td></tr>
<tr><td>have</td><td>rendhagyó</td><td class="lp-en">have → has</td></tr>
</table>
<p><b>Kiejtés:</b> az -s hol „sz”, hol „z”, hol „iz”: <span class="lp-en">works</span> (VÖRKSZ), <span class="lp-en">plays</span> (PLÉJZ), <span class="lp-en">watches</span> (VOCSIZ). A -ches, -shes, -ses, -xes végű szavakban mindig hallatszik egy plusz szótag.</p>

<h4>3. Tagadás: don't / doesn't</h4>
<p class="lp-tip"><b>Alany + don't / doesn't + az ige alapalakja</b></p>
<table class="table table-sm">
${R("I <b>don't</b> eat meat.", 'Nem eszem húst. (don\'t = do not)')}
${R("They <b>don't</b> live here.", 'Nem itt laknak.')}
${R("He <b>doesn't</b> work on Sundays.", 'Vasárnap nem dolgozik. (doesn\'t = does not)')}
${R("It <b>doesn't</b> matter.", 'Nem számít.')}
</table>
<p><b>Fontos:</b> az -s átvándorol a <b>does</b>-ba, a fő ige alapalakban marad: <s>He doesn't works.</s> → <span class="lp-en">He doesn't work.</span></p>

<h4>4. Kérdés: Do / Does</h4>
<p class="lp-tip"><b>Do / Does + alany + az ige alapalakja?</b></p>
<table class="table table-sm">
${R('<b>Do</b> you speak English?', 'Beszélsz angolul?')}
${R('<b>Does</b> she like coffee?', 'Szereti a kávét?')}
${R('<b>Do</b> your parents live in Budapest?', 'A szüleid Budapesten laknak?')}
</table>
<p><b>Rövid válaszok</b> (angolul nem elég a Yes vagy No, a segédigét megismételjük):<br>
<span class="lp-en">Do you like tea? – Yes, I do. / No, I don't.</span><br>
<span class="lp-en">Does he drive? – Yes, he does. / No, he doesn't.</span></p>
<p><b>Kérdőszavas kérdés:</b> a kérdőszó elöl, utána ugyanaz a sorrend:<br>
<span class="lp-en">Where <b>do</b> you work?</span> <span class="lp-en">What time <b>does</b> the film start?</span> <span class="lp-en">How often <b>do</b> you go swimming?</span></p>
<p>Ha a <b>who</b> vagy a <b>what</b> az alany, nincs do/does: <span class="lp-en">Who lives here?</span> (Ki lakik itt?) <span class="lp-en">What happens next?</span></p>

<h4>5. Mikor használjuk?</h4>
<table class="table table-sm">
<tr><td><b>Szokás, rendszeres cselekvés</b></td><td><span class="lp-en">I get up at seven every day.</span> <span class="lp-en">We go to the gym twice a week.</span></td></tr>
<tr><td><b>Általános igazság, tény</b></td><td><span class="lp-en">Water boils at 100 degrees.</span> <span class="lp-en">The sun rises in the east.</span></td></tr>
<tr><td><b>Tartós állapot</b></td><td><span class="lp-en">She lives in Debrecen.</span> <span class="lp-en">My brother works for a bank.</span></td></tr>
<tr><td><b>Érzés, vélemény, tudás</b> (állapotigék)</td><td><span class="lp-en">I like jazz. I know the answer. I don't understand. Do you want a coffee?</span></td></tr>
<tr><td><b>Menetrend, program</b></td><td><span class="lp-en">The train leaves at 8.15.</span> <span class="lp-en">The shop opens at nine.</span></td></tr>
</table>

<h4>6. Gyakoriság: always, usually, often, sometimes, never</h4>
<p class="lp-tip">A gyakorisági szó a <b>fő ige ELÉ</b> kerül, de a <b>be</b> ige (am, is, are) <b>UTÁN</b>.</p>
<table class="table table-sm">
${R('I <b>always</b> drink tea in the morning.', 'Reggel mindig teát iszom.')}
${R('She <b>usually</b> walks to work.', 'Általában gyalog megy dolgozni.')}
${R('We <b>sometimes</b> eat out.', 'Néha étteremben eszünk.')}
${R('He is <b>never</b> late.', 'Sosem késik. (a be után)')}
${R("I don't <b>often</b> watch TV.", 'Nem nézek gyakran tévét.')}
</table>
<p>100% <span class="lp-en">always</span> → <span class="lp-en">usually</span> → <span class="lp-en">often</span> → <span class="lp-en">sometimes</span> → <span class="lp-en">rarely</span> → <span class="lp-en">never</span> 0%</p>
<p><b>Időhatározók</b> a mondat végén: <span class="lp-en">every day, every week, on Mondays, at weekends, once a week, twice a month, in the morning, in the evening</span></p>

<h4>7. Tipikus magyar hibák</h4>
<ul>
<li><s>She work in a bank.</s> → <span class="lp-en">She work<b>s</b> in a bank.</span> (he/she/it: -s!)</li>
<li><s>Does she works?</s> → <span class="lp-en">Does she work?</span> (a does után alapalak)</li>
<li><s>I not like it.</s> / <s>I no like it.</s> → <span class="lp-en">I don't like it.</span></li>
<li><s>You speak English?</s> → <span class="lp-en">Do you speak English?</span> (kérdésben kell a do)</li>
<li><s>I am work here.</s> → <span class="lp-en">I work here.</span> (nem kell am)</li>
<li><s>I like very much pizza.</s> → <span class="lp-en">I like pizza very much.</span></li>
<li><s>Always I get up early.</s> → <span class="lp-en">I always get up early.</span></li>
<li><s>Now I work.</s> (most éppen) → <span class="lp-en">I'm working now.</span> Ami most, ebben a pillanatban zajlik, az folyamatos jelen, ez a következő lecke.</li>
</ul>`,
    more: [
        { sec: 'Az -s', type: 'fill', q: 'My sister ___ (watch) TV every evening.', a: ['watches'] },
        { sec: 'Az -s', type: 'fill', q: 'Tom ___ (study) English at university.', a: ['studies'] },
        { sec: 'Az -s', type: 'fill', q: 'She ___ (have) two brothers.', a: ['has'] },
        { sec: 'Az -s', type: 'fill', q: 'The shop ___ (close) at six.', a: ['closes'] },
        { sec: 'Az -s', type: 'fill', q: 'He ___ (play) the guitar.', a: ['plays'] },
        { sec: 'Tagadás', type: 'fill', q: 'Tagadó: „She likes fish.” →', a: ["She doesn't like fish.", 'She does not like fish.', "She doesn't like fish", 'She does not like fish'] },
        { sec: 'Tagadás', type: 'fill', q: 'Tagadó: „We live in a flat.” →', a: ["We don't live in a flat.", 'We do not live in a flat.', "We don't live in a flat", 'We do not live in a flat'] },
        { sec: 'Kérdés', type: 'fill', q: '___ your brother play tennis?', a: ['Does'] },
        { sec: 'Kérdés', type: 'fill', q: 'Where ___ you work?', a: ['do'] },
        { sec: 'Kérdés', type: 'fill', q: 'Rövid válasz: Do you like chocolate? – Yes, I ___.', a: ['do'] },
        { sec: 'Kérdés', type: 'fill', q: 'Rövid válasz: Does he smoke? – No, he ___.', a: ["doesn't", 'does not'] },
        { sec: 'Gyakoriság', type: 'order', q: 'Rakd sorba: Általában hétkor kelek.', a: ['I usually get up at seven.'] },
        { sec: 'Gyakoriság', type: 'choice', q: 'Melyik a helyes?', options: ['He never is tired.', 'He is never tired.', 'Never he is tired.'], a: 'He is never tired.' },
        { sec: 'Tipikus hibák', type: 'choice', q: 'Melyik a helyes?', options: ['I am work in Budapest.', 'I working in Budapest.', 'I work in Budapest.'], a: 'I work in Budapest.' },
        { sec: 'Tipikus hibák', type: 'choice', q: 'Melyik a helyes?', options: ['You speak German?', 'Do you speak German?', 'Speak you German?'], a: 'Do you speak German?' },
    ],
};
