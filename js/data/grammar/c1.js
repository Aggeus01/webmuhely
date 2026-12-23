// C1 leckek (sajat szoveg): should have, igeneves szerkezet, He is said to, kotomod, if nelkuli feltetel, ellentet, igebol fonev.
const T = (...rows) => `<table class="table table-sm">${rows.map(([en, hu]) => `<tr><td class="lp-en">${en}</td><td>${hu}</td></tr>`).join('')}</table>`;
const Fl = (q, ...a) => ({ type: 'fill', q, a }), Co = (a, ...w) => ({ type: 'choice', q: 'Melyik a helyes?', options: [a, ...w], a }), Od = (q, a) => ({ type: 'order', q: 'Rakd sorba: ' + q, a: [a] });

export const C1_LESSONS = [
{
    id: 'g-past-modals', level: 'C1', icon: 'fa-rotate-left', tag: 'should have',
    title: 'Kellett volna: should have, needn’t have', sub: 'Már megtörtént, nem lehet rajta változtatni: megbánás, szemrehányás, fölösleges fáradság',
    html: `
<p>Magyarul egy kis szó, a <b>volna</b> mondja meg, hogy a dolog már elmúlt: <b>szólnod kellett volna</b>. Angolul ezt a <span class="lp-en">have</span> + 3. alak mondja.</p>
<p class="lp-tip"><b>should / could / needn’t</b> + <b>have</b> + 3. alak</p>
${T(['You <b>should have told</b> me.', 'Szólnod kellett volna. (De nem szóltál.)'], ['You <b>shouldn’t have said</b> that.', 'Ezt nem kellett volna mondanod. (De mondtad.)'], ['We <b>could have won</b>.', 'Nyerhettünk volna. (De nem nyertünk.)'], ['You <b>needn’t have waited</b>.', 'Fölösleges volt várnod. (De vártál.)'])}
<h4>Mindig az ellenkezője történt</h4>
<p>Ha azt mondod, <span class="lp-en">I should have called</span>, akkor mindenki tudja: nem hívtad fel. Ezért jó ez a forma bocsánatkéréshez is: <span class="lp-en">I should have called you, I’m sorry.</span></p>
<h4>needn’t have vagy didn’t need to?</h4>
${T(['I <b>needn’t have cooked</b>.', 'Fölöslegesen főztem. (Megfőztem.)'], ['I <b>didn’t need to cook</b>.', 'Nem kellett főznöm. (Többnyire nem is főztem.)'])}
<h4>Tipikus magyar hiba</h4>
<p><s>You should told me.</s> → <span class="lp-en">You should have told me.</span> <s>He should has called.</s> → <span class="lp-en">He should have called.</span> A should után mindig <b>have</b>, sosem has.</p>`,
    exercises: [Fl('You were late. You ___ got up earlier. (kellett volna)', 'should have'), Fl('I ___ have said that. I’m sorry. (nem kellett volna)', "shouldn't", 'should not'), Fl('We ___ have won, but we played badly. (nyerhettünk volna)', 'could'), Fl('You needn’t have ___ a present, but thank you! (buy)', 'bought'),
        Co('She should have called us.', 'She should has called us.', 'She should called us.'), Co("You needn't have waited for me.", "You needn't waited for me.", "You didn't needed wait for me."), Od('Szólnod kellett volna nekem.', 'You should have told me.')],
},
{
    id: 'g-participle', level: 'C1', icon: 'fa-link', tag: 'having done',
    title: 'Rövidítés igenévvel: Walking home…, Having finished…', sub: 'Két mondatból egy: elég egyszer megmondani, ki csinálja',
    html: `
<p>Magyarul is tudsz ilyet: <b>Hazafelé sétálva találkoztam Annával.</b> Nem mondod kétszer, hogy én. Az angolban ugyanezt az <b>-ing</b> alak tudja.</p>
${T(['When I was walking home, I met Anna.', 'Amikor hazafelé sétáltam, találkoztam Annával.'], ['<b>Walking</b> home, I met Anna.', 'Hazafelé sétálva találkoztam Annával.'])}
<h4>Három fajta van</h4>
${T(['<b>Feeling</b> tired, she went to bed.', 'Egy időben, vagy mert: mivel fáradt volt…'], ['<b>Having finished</b> the work, he went home.', 'Előbb az egyik, aztán a másik: miután befejezte…'], ['<b>Built</b> in 1900, the house needs repairs.', 'Szenvedő: vele csinálták. 1900-ban épült, ezért…'])}
<h4>Tagadás</h4>
<p>A <b>not</b> az elejére kerül: <span class="lp-en">Not knowing what to do, I called my mother.</span> Mivel nem tudtam, mit tegyek, felhívtam anyámat.</p>
<h4>A legfontosabb szabály</h4>
<p class="lp-tip">A két félmondatnak <b>ugyanaz az alanya</b>.</p>
<p><s>Walking home, it started to rain.</s> Ez azt jelentené, hogy az eső sétált haza. Helyesen: <span class="lp-en">When I was walking home, it started to rain.</span></p>
<h4>Mikor használd?</h4>
<p>Főleg írásban: cikkben, beszámolóban, esszében. Beszédben a <span class="lp-en">when, because, after</span> természetesebb.</p>`,
    exercises: [Fl('___ home, I met an old friend. (walk)', 'Walking'), Fl('___ finished her homework, she went out. (miután)', 'Having'), Fl('___ knowing the answer, I said nothing. (mivel nem tudtam)', 'Not'), Fl('___ in 1850, the bridge is still used. (build)', 'Built'),
        Co('Having eaten, we paid the bill.', 'Having ate, we paid the bill.', 'Have eaten, we paid the bill.'), Co('When I was walking home, it started to rain.', 'Walking home, it started to rain.'), Od('Mivel fáradt volt, lefeküdt.', 'Feeling tired, she went to bed.')],
},
{
    id: 'g-said-to', level: 'C1', icon: 'fa-newspaper', tag: 'is said to',
    title: 'Azt mondják róla: He is said to be rich', sub: 'A hírek és a hivatalos szövegek kedvenc formája',
    html: `
<p>Magyarul: <b>azt mondják, hogy gazdag</b>, vagy röviden: <b>állítólag gazdag</b>. Nem fontos, ki mondja. Angolul két út van:</p>
${T(['<b>It is said that</b> he is rich.', 'Azt mondják, hogy gazdag.'], ['He <b>is said to be</b> rich.', 'Állítólag gazdag. (Ez a választékosabb.)'])}
<p class="lp-tip">valaki + <b>is said to</b> + alapalak</p>
<h4>Ha már megtörtént: to have + 3. alak</h4>
${T(['He is said <b>to live</b> in Rome.', 'Állítólag Rómában él. (most)'], ['He is said <b>to have lived</b> in Rome.', 'Állítólag Rómában élt. (régen)'], ['The thieves are believed <b>to have escaped</b> by car.', 'Úgy vélik, a tolvajok autóval menekültek el.'])}
<h4>Ugyanígy</h4>
${T(['is <b>believed</b> to', 'úgy vélik'], ['is <b>thought</b> to', 'úgy gondolják'], ['is <b>known</b> to', 'tudják róla'], ['is <b>expected</b> to', 'várhatóan'], ['is <b>reported</b> to', 'a hírek szerint'])}
<h4>Tipikus magyar hiba</h4>
<p><s>He is said that he is rich.</s> → <span class="lp-en">He is said to be rich.</span> Vagy it is said that, vagy he is said to. A kettőt ne keverd!</p>`,
    exercises: [Fl('He is said ___ be very rich.', 'to'), Fl('She is believed to ___ left the country. (már elment)', 'have'), Fl('___ is said that the house is empty.', 'It'), Fl('The minister is ___ to resign tomorrow. (várhatóan: expect)', 'expected'),
        Co('He is said to be a genius.', 'He is said that he is a genius.', 'He says to be a genius.'), Co('They are thought to have won millions.', 'They are thought to won millions.', 'They are thought have won millions.'), Od('Állítólag Rómában él.', 'He is said to live in Rome.')],
},
{
    id: 'g-subjunctive', level: 'C1', icon: 'fa-gavel', tag: 'kötőmód',
    title: 'Kötőmód: I suggest that he go', sub: 'Javaslat, követelés, kérés hivatalosan, és az it’s time',
    html: `
<p>Magyarul javaslatkor más alak jön: azt javaslom, hogy <b>menjen</b> el (nem: megy). Angolul ez még egyszerűbb: <b>csupasz alapalak</b>, mindenkinél.</p>
<p class="lp-tip">suggest, insist, demand, recommend + that + ki + <b>alapalak</b></p>
${T(['I suggest that he <b>go</b> home.', 'Azt javaslom, hogy menjen haza. (nem goes!)'], ['They insisted that she <b>be</b> present.', 'Ragaszkodtak hozzá, hogy jelen legyen.'], ['It is essential that everyone <b>arrive</b> on time.', 'Elengedhetetlen, hogy mindenki időben érkezzen.'], ['We ask that you <b>not smoke</b> here.', 'Kérjük, hogy itt ne dohányozzon.'])}
<h4>Kevésbé hivatalosan</h4>
<p>Brit angolban gyakori a <b>should</b> is: <span class="lp-en">I suggest that he should go home.</span> Mindkettő jó.</p>
<h4>it’s time, would rather: múlt idejű alak</h4>
<p>Itt a <b>képzelet</b> egy lépést hátralép az időben, mint a wish után, pedig most van:</p>
${T(['It’s time we <b>went</b> home.', 'Ideje, hogy hazamenjünk.'], ['I’d rather you <b>didn’t tell</b> anyone.', 'Jobban szeretném, ha nem mondanád el senkinek.'])}
<h4>Tipikus magyar hiba</h4>
<p><s>I suggest you to go.</s> → <span class="lp-en">I suggest that you go.</span> A suggest után nincs to.</p>`,
    exercises: [Fl('I suggest that he ___ a doctor. (see)', 'see', 'should see'), Fl('They demanded that the shop ___ closed. (be)', 'be', 'should be'), Fl('It’s time we ___ home. (go)', 'went'), Fl('I’d rather you ___ tell anyone. (ne mondd el)', "didn't", 'did not'),
        Co('I suggest that she take a taxi.', 'I suggest her to take a taxi.', 'I suggest that she takes to a taxi.'), Co("It's time you told the truth.", "It's time you will tell the truth.", "It's time that you to tell the truth."), Od('Elengedhetetlen, hogy mindenki időben érkezzen.', 'It is essential that everyone arrive on time.')],
},
{
    id: 'g-inverted-if', level: 'C1', icon: 'fa-shuffle', tag: 'Had I known',
    title: 'Ha, de if nélkül: Had I known…', sub: 'Az if eltűnik, a segítő ugrik előre',
    html: `
<p>Magyarul is el tudod hagyni a <b>ha</b> szót: <b>Tudtam volna, szóltam volna.</b> Angolul az <span class="lp-en">if</span> elhagyását az jelzi, hogy a segítő szó <b>előreugrik</b>, mint a kérdésben.</p>
${T(['If I <b>had</b> known, I would have come.', 'Ha tudtam volna, eljöttem volna.'], ['<b>Had I</b> known, I would have come.', 'Ugyanaz, választékosan.'])}
<h4>Csak három szó tudja ezt</h4>
${T(['<b>Had</b> I known, …', 'Ha tudtam volna… (elmúlt)'], ['<b>Were</b> I you, I would accept.', 'A helyedben elfogadnám. (képzelet)'], ['<b>Should</b> you need help, call me.', 'Ha esetleg segítség kellene, hívj! (udvarias)'])}
<p>A <span class="lp-en">Should you…</span> forma tele van a hivatalos levelekben: <span class="lp-en">Should you have any questions, please contact us.</span></p>
<h4>Were it not for, Had it not been for</h4>
${T(['<b>Were it not for</b> you, I would give up.', 'Ha te nem lennél, feladnám.'], ['<b>Had it not been for</b> the rain, we would have won.', 'Ha nem esett volna, nyerünk.'])}
<h4>Tagadás</h4>
<p>A <b>not</b> külön marad: <span class="lp-en">Had I not seen it, …</span> <s>Hadn’t I seen it, …</s></p>`,
    exercises: [Fl('___ I known, I would have helped you.', 'Had'), Fl('___ you have any questions, please call us.', 'Should'), Fl('___ I you, I would accept the job.', 'Were'), Fl('Had it not ___ for you, I would have failed.', 'been'),
        Co('Had I known, I would have come.', 'If had I known, I would have come.', 'Had known I, I would have come.'), Co('Had he not helped us, we would have lost.', "Hadn't he helped us, we would have lost.", 'Had not he helped us, we would lost.'), Od('Ha esetleg segítség kellene, hívj!', 'Should you need help, call me.')],
},
{
    id: 'g-contrast', level: 'C1', icon: 'fa-scale-balanced', tag: 'despite',
    title: 'Ellentét és feltétel: despite, whereas, provided that', sub: 'Kötőszavak az esszéhez: melyik után jön mondat, és melyik után nem',
    html: `
<p>Mindegyiknél egyetlen kérdés számít: <b>mi jön utána?</b> Egész mondat (ki + mit csinál), vagy csak egy főnév, illetve -ing alak?</p>
${T(['<b>although</b> it rained', 'bár esett + mondat'], ['<b>despite</b> the rain, <b>in spite of</b> the rain', 'az eső ellenére + főnév'], ['<b>despite</b> feeling ill', 'bár betegnek érezte magát + -ing'], ['<b>despite the fact that</b> it rained', 'így mondat is jöhet utána'])}
<h4>Két dolog egymás mellett</h4>
${T(['She loves cities, <b>whereas</b> he prefers the country.', 'Ő a városokat szereti, míg a férfi a vidéket.'], ['The plan is good. <b>However</b>, it is expensive.', 'A terv jó. Viszont drága. (Új mondat, utána vessző.)'])}
<h4>Feltétel, de nem if</h4>
${T(['You can go <b>provided that</b> you are back by ten.', 'Elmehetsz, feltéve, hogy tízre itthon vagy.'], ['Take a map <b>in case</b> you get lost.', 'Vigyél térképet arra az esetre, ha eltévednél.'], ['<b>Unless</b> you hurry, you will be late.', 'Ha nem sietsz, elkésel. (Az unless már tagad!)'])}
<h4>Tipikus magyar hiba</h4>
<p><s>Despite of the rain</s> → <span class="lp-en">despite the rain</span> (of csak az <span class="lp-en">in spite of</span>-ban van). <s>Although…, but…</s> → a kettő közül csak az egyik kell.</p>`,
    exercises: [Fl('___ the rain, we went out. (ellenére, egy szó)', 'Despite'), Fl('In spite ___ the cold, he wore a T-shirt.', 'of'), Fl('You can borrow it ___ that you bring it back. (feltéve, hogy)', 'provided', 'providing'), Fl('___ you hurry, you will miss the train. (hacsak nem)', 'Unless'),
        Co('Despite feeling ill, she went to work.', 'Despite of feeling ill, she went to work.', 'Despite she felt ill, she went to work.'), Co('Although it was late, he stayed.', 'Although it was late, but he stayed.', 'Despite it was late, he stayed.'), Od('Vigyél térképet arra az esetre, ha eltévednél.', 'Take a map in case you get lost.')],
},
{
    id: 'g-nominal', level: 'C1', icon: 'fa-file-lines', tag: 'hivatalos stílus',
    title: 'Igéből főnév: hivatalos stílus', sub: 'They decided → their decision: esszéhez, jelentéshez, hivatalos levélhez',
    html: `
<p>Magyarul is más a baráti és a hivatalos mondat: <b>úgy döntöttek, hogy bezárják</b>, illetve <b>a bezárásról szóló döntés</b>. Az angol írott stílus is szereti, ha az igéből <b>főnév</b> lesz.</p>
${T(['They decided to close the school. People were angry.', 'Két egyszerű mondat.'], ['The <b>decision</b> to close the school caused anger.', 'Egy tömör, hivatalos mondat.'])}
<h4>A leggyakoribb párok</h4>
${T(['decide → <b>decision</b>', 'dönt, döntés'], ['fail → <b>failure</b>', 'nem sikerül, kudarc'], ['arrive → <b>arrival</b>', 'érkezik, érkezés'], ['grow → <b>growth</b>', 'nő, növekedés'], ['reduce → <b>reduction</b> (in)', 'csökkent, csökkenés'], ['improve → <b>improvement</b> (in)', 'javul, javulás'], ['refuse → <b>refusal</b>', 'visszautasít, elutasítás'], ['analyse → <b>analysis</b>', 'elemez, elemzés'], ['know → <b>knowledge</b>', 'tud, tudás'], ['able → <b>ability</b>', 'képes, képesség'])}
<h4>Hogyan alakítsd át?</h4>
<p>Aki csinálja, birtokos lesz: <span class="lp-en">He refused to help. → his <b>refusal</b> to help</span>. A határozóból melléknév lesz: <span class="lp-en">Prices rose <b>quickly</b>. → a <b>quick</b> rise in prices</span>.</p>
<h4>Csak mértékkel!</h4>
<p>Baráti levélben ez furcsán hangzik. Jelentésben és esszében bekezdésenként egy-kettő elég.</p>`,
    exercises: [Fl('They made an important ___. (decide)', 'decision'), Fl('There has been a big ___ in prices. (reduce)', 'reduction'), Fl('His ___ to help surprised us. (refuse)', 'refusal'), Fl('We are waiting for the ___ of the train. (arrive)', 'arrival'), Fl('The rapid ___ of the city causes problems. (grow)', 'growth'),
        Co('Her knowledge of history is impressive.', 'Her knowing of history is impressive.', 'Her know of history is impressive.'), Od('A döntés haragot váltott ki.', 'The decision caused anger.')],
},
];
