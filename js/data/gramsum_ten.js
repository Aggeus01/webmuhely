// Nyelvtan roviden, Keveres ful vege: tiz magyar mondat, mindegyikhez ki kell valasztani, melyik szerkezet kell.
// Rossz valasznal a tanar ujra elmondja a szabalyt. Amit a diak elrontott, abbol a kovetkezo korben tobb jon.
import { randomItem, shuffle } from '../util.js';

// szerkezet: name, cell: melyik cella magyarazza el, when: mikor kellene, board es rule: amit a tanar felir es elmond, rivals: amivel ossze szoktak keverni
// (a szenvedo es a muveltetes mellett nincs ott a sima mult, mert a was made es a had it cut is mult)
export const KINDS = {
    pres: { name: 'egyszerű jelen', cell: 'simple-pres', when: 'ha ez szokás, vagy mindig így van', rivals: ['now', 'perf', 'pc'], board: 'sima ige', rule: 'Szokás, vagy mindig így van. Ilyenkor sima jelen idő kell: {I cook every day.}' },
    now: { name: 'folyamatos jelen', cell: 'cont-pres', when: 'ha most éppen folyik', rivals: ['pres', 'pc', 'cont'], board: 'am, is, are + *-ing*', rule: 'Most éppen folyik. Ilyenkor {be} és -ing kell: {I am cooking.}' },
    past: { name: 'egyszerű múlt', cell: 'simple-past', when: 'ha elmúlt, és azt is tudjuk, mikor', rivals: ['perf', 'cont', 'before'], board: 'cook + *-ed*', rule: 'Elmúlt, és kimondom, mikor volt. Ilyenkor sima múlt kell: {I cooked yesterday.}' },
    cont: { name: 'folyamatos múlt', cell: 'cont-past', when: 'ha akkor éppen a közepén jártam', rivals: ['past', 'perf', 'before'], board: 'was, were + *-ing*', rule: 'A közepén jártam, amikor közbejött valami. Ilyenkor {was} és -ing kell: {I was cooking.}' },
    perf: { name: 'befejezett jelen', cell: 'perf-pres', when: 'ha most megvan az eredménye', rivals: ['past', 'before', 'pres'], board: 'have + *3. alak*', rule: 'Most megvan, és nem mondok lezárult időt. Ilyenkor {have} és harmadik alak kell: {I have cooked.}' },
    pc: { name: 'befejezett folyamatos jelen', cell: 'pc-pres', when: 'ha régebben kezdődött, és még most is tart', rivals: ['pres', 'now', 'past'], board: 'have been + *-ing*', rule: 'Régebben kezdődött, és még most is tart. Ilyenkor {have been} és -ing kell: {I have been cooking.}' },
    before: { name: 'befejezett múlt', cell: 'perf-past', when: 'ha már kész volt, mire a múltban más történt', rivals: ['perf', 'cont', 'caus'], board: 'had + *3. alak*', rule: 'Már kész volt, mire valami más történt. Ilyenkor {had} és harmadik alak kell: {When Anna came home, I had cooked.}' },
    by: { name: 'befejezett jövő', cell: 'perf-will', when: 'ha egy későbbi határidőre kész lesz', rivals: ['perf', 'caus', 'if1'], board: 'will have + *3. alak*', rule: 'Egy határidőre kész lesz. Ilyenkor {will have} és harmadik alak kell: {I will have cooked by six.}' },
    pass: { name: 'szenvedő', cell: 'pass-past', when: 'ha a dologgal csinálják, és nem az a fontos, ki teszi', rivals: ['caus', 'pc', 'cont'], board: 'be + *3. alak*', rule: 'A dologgal csinálják, és azt mondom róla, milyen lett: megfőzött. Ahhoz kell a létige, vagyis {be} és harmadik alak: {Dinner is cooked.}' },
    caus: { name: 'műveltetés', cell: 'caus-past', when: 'ha mással csináltatom', rivals: ['pass', 'perf', 'before'], board: 'have + mit + *3. alak*', rule: 'Mással csináltatom, vagyis elintézem, hogy a hajam levágott legyen. Ezért a dolog középre kerül: {I have my hair cut.}' },
    if1: { name: '1-es típusú feltételes', cell: 'if1', when: 'ha ez tényleg megtörténhet', rivals: ['if2', 'if3'], board: 'If + jelen, *will*', rule: 'Tényleg megtörténhet. Az {if} után jelen idő áll, a másik felében {will}: {If it rains, I will stay at home.}' },
    if2: { name: '2-es típusú feltételes', cell: 'if2', when: 'ha most csak elképzelem', rivals: ['if1', 'if3'], board: 'If + múlt, *would*', rule: 'Csak elképzelem. Az {if} után múlt idejű alak áll, a másik felében {would}: {If I had time, I would help.}' },
    if3: { name: '3-as típusú feltételes', cell: 'if3', when: 'ha már elmúlt, és nem lehet rajta változtatni', rivals: ['if1', 'if2'], board: 'If + had, *would have*', rule: 'Elmúlt, és már nem lehet rajta változtatni. Az {if} után {had} áll, a másik felében {would have}: {If I had known, I would have come.}' },
};
export const kindName = (cell) => Object.values(KINDS).find(k => k.cell === cell)?.name;

export const kindMistake = (good, chosen) => `kind-${good}-${chosen}`;   // a hiba neve (gramsum_mistakes.js)

// szerkezet -> [magyar, angol]; a magyarbol egyertelmunek kell lennie, melyik kell a valaszthatok kozul
export const BANK = {
    pres: [['Minden reggel kávét iszom.', 'I drink coffee every morning.'], ['A bank kilenckor nyit.', 'The bank opens at nine.'], ['Hétvégén soha nem dolgozom.', 'I never work at weekends.'], ['A nővérem mindig busszal jár dolgozni.', 'My sister always goes to work by bus.'], ['A Föld a Nap körül kering.', 'The Earth goes round the Sun.']],
    now: [['Halkabban, a baba éppen alszik!', 'Be quiet, the baby is sleeping!'], ['Most nem tudok beszélni, éppen vezetek.', 'I can’t talk now, I’m driving.'], ['Nézd, esik a hó!', 'Look, it’s snowing!'], ['Mit csinálsz most éppen?', 'What are you doing right now?'], ['Anna éppen telefonál, mindjárt jön.', 'Anna is talking on the phone, she’ll be here soon.']],
    past: [['Tegnap este moziba mentünk.', 'We went to the cinema last night.'], ['Tavaly vettem ezt az autót.', 'I bought this car last year.'], ['Két órája találkoztam Péterrel.', 'I met Peter two hours ago.'], ['Hétfőn felhívtam az orvost.', 'I called the doctor on Monday.'], ['2010-ben költöztek ide.', 'They moved here in 2010.']],
    cont: [['Éppen zuhanyoztam, amikor csengettek.', 'I was having a shower when the doorbell rang.'], ['Tegnap nyolckor éppen vacsoráztunk.', 'We were having dinner at eight yesterday.'], ['Éppen hazafelé sétáltam, amikor eleredt az eső.', 'I was walking home when it started to rain.'], ['Amikor beléptem, éppen rólam beszéltek.', 'When I came in, they were talking about me.']],
    perf: [['Elvesztettem a kulcsomat, most nem tudok bemenni.', 'I’ve lost my key, I can’t get in now.'], ['Még soha nem jártam Skóciában.', 'I’ve never been to Scotland.'], ['Már megírtam a levelet, elküldheted.', 'I’ve already written the letter, you can send it.'], ['Láttad már ezt a filmet?', 'Have you seen this film yet?'], ['Már megettem az ebédemet, nem vagyok éhes.', 'I’ve already had my lunch, I’m not hungry.']],
    pc: [['Két órája várok rád!', 'I’ve been waiting for you for two hours!'], ['Reggel óta esik az eső.', 'It’s been raining since morning.'], ['Három éve tanulok angolul.', 'I’ve been learning English for three years.'], ['Mióta dolgozol itt?', 'How long have you been working here?']],
    before: [['Mire kiértem az állomásra, a vonat már elment.', 'When I got to the station, the train had left.'], ['Nem voltam éhes, mert előtte már ettem.', 'I wasn’t hungry because I had already eaten.'], ['Mire a tűzoltók odaértek, a ház már leégett.', 'When the firefighters got there, the house had burnt down.'], ['Rájöttem, hogy otthon hagytam a telefonomat.', 'I realised I had left my phone at home.']],
    by: [['Péntekre befejezem ezt a könyvet.', 'I’ll have finished this book by Friday.'], ['Mire hazaérsz, már elmosogatok.', 'When you get home, I’ll have done the dishes.'], ['Nyolcra már mindenki hazamegy.', 'Everyone will have gone home by eight.'], ['Jövő nyárra letesszük a vizsgát.', 'We’ll have passed the exam by next summer.']],
    pass: [['Ezt a sajtot Franciaországban készítik.', 'This cheese is made in France.'], ['Ellopták a biciklimet.', 'My bike was stolen.'], ['A csomagot holnap kézbesítik.', 'The parcel will be delivered tomorrow.'], ['Ezt a hidat 1849-ben építették.', 'This bridge was built in 1849.'], ['A belépőt online is meg lehet venni.', 'Tickets can be bought online.']],
    caus: [['Tegnap levágattam a hajam.', 'I had my hair cut yesterday.'], ['Kifestettük egy szakemberrel a nappalit.', 'We had the living room painted by a professional.'], ['Minden évben átnézetem az autómat.', 'I have my car checked every year.'], ['Megjavíttattam a mosógépet.', 'I had the washing machine repaired.'], ['Meg kell vizsgáltatnom a szememet.', 'I need to have my eyes tested.']],
    if1: [['Ha esik, otthon maradunk.', 'If it rains, we’ll stay at home.'], ['Ha ráérek, felhívlak.', 'If I have time, I’ll call you.'], ['Ha sietsz, még eléred a buszt.', 'If you hurry, you’ll catch the bus.'], ['Ha megkapom az állást, elköltözöm.', 'If I get the job, I’ll move.']],
    if2: [['Ha gazdag lennék, sokat utaznék.', 'If I were rich, I would travel a lot.'], ['Ha több időm lenne, sportolnék.', 'If I had more time, I would do sport.'], ['Ha tudnám a választ, elmondanám.', 'If I knew the answer, I would tell you.'], ['Ha közelebb laknál, gyakrabban találkoznánk.', 'If you lived closer, we would meet more often.']],
    if3: [['Ha tudtam volna, szóltam volna.', 'If I had known, I would have told you.'], ['Ha korábban indultunk volna, elértük volna a vonatot.', 'If we had left earlier, we would have caught the train.'], ['Ha tanultál volna, átmentél volna a vizsgán.', 'If you had studied, you would have passed the exam.'], ['Ha nem esett volna, kirándultunk volna.', 'If it hadn’t rained, we would have gone hiking.']],
};

// weak: { szerkezet: hanyszor ment rosszul }, seen: a mar latott magyar mondatok. Egy szerkezet egy korben legfeljebb haromszor jon elo.
const question = (kind, hu, en) => ({ hu, en, kind, options: shuffle([kind, ...shuffle(KINDS[kind].rivals).slice(0, 2)]) });
// hiba utan egy masik mondat ugyanabbol a szerkezetbol; asked: a korben mar szerepelt magyar mondatok
export function anotherOf(kind, asked) {
    const rest = BANK[kind].filter(([hu]) => hu !== asked.at(-1)), fresh = rest.filter(([hu]) => !asked.includes(hu));
    return question(kind, ...randomItem(fresh.length ? fresh : rest));
}
export function pickTen(weak = {}, seen = []) {
    const chosen = [], count = {};
    const Fresh = (kind) => BANK[kind].filter(([hu]) => !chosen.some(c => c.hu === hu));
    while (chosen.length < 10) {
        const lot = Object.keys(KINDS).filter(k => (count[k] || 0) < (weak[k] ? 3 : 1)).flatMap(k => Array(1 + 3 * Math.min(3, weak[k] || 0)).fill(k));
        const kind = randomItem(lot), fresh = Fresh(kind), unseen = fresh.filter(([hu]) => !seen.includes(hu));
        const [hu, en] = randomItem(unseen.length ? unseen : fresh);
        count[kind] = (count[kind] || 0) + 1;
        chosen.push(question(kind, hu, en));
    }
    return shuffle(chosen);
}
