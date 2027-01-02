// Ahol egy szo helyet cserel, ott a tablan is latszodjon: felul a kiindulo mondat, alatta a kesz, es a *jelolt* szo atuszik a helyere.
// Ha felul nincs jelolt szo, akkor nincs mit atvinni: az also sorban uj szo jelenik meg. Egy lepes: [mibol, mi lesz, amit mond]
export const MOVES = {
    alwhat: [['The dog bit *the man.*', '*The man* bit the dog.', 'Először a kutya harapta meg a férfit. Aztán helyet cseréltek, és máris a férfi harapta meg a kutyát.']],
    stpass: [['We cook *dinner.*', '*Dinner* is cooked.', 'A vacsora eddig tárgy volt. Most előreugrott, és alany lett belőle.']],
    alfront: [['I wake up at six *every day.*', '*Every day* I wake up at six.', 'Előreugrott az idő, a többi szó a helyén maradt.']],
    albook: [['I *book* a room.', 'I read a *book.*', 'Ugyanaz a szó, más helyen. Itt már könyv: könyvet olvasok.']],
    wordo: [['The dog bit *the man.*', '*The man* bit the dog.', 'Először a kutya harapta meg a férfit. Aztán helyet cseréltek, és máris a férfi harapta meg a kutyát.']],
    alwh: [['Are you here?', '*Why* are you here?', 'Miért vagy itt? Csak elé tettem egy szót, más nem változott.'], ['Did you buy it?', '*When* did you buy it?', 'Mikor vetted? Ugyanígy.']],
    allet: [['He goes.', 'Let *him* go!', 'Engedd őt, ezért lett {him.}']],
    stnegq: [['You *don’t* like it.', '*Don’t* you like it?', 'A {don’t} előreugrott, és máris kérdés.'], ['She *isn’t* at home.', '*Isn’t* she at home?', 'Az {isn’t} ugyanígy.']],
    freq: [['I am tired.', 'I am *always* tired.', 'Mindig fáradt vagyok. Az {am} mögé került.'], ['I have seen it.', 'I have *never* seen it.', 'Még soha nem láttam. A {have} mögé került.']],
    giveto: [['Give the book to *me.*', 'Give *me* the book.', 'Előreugrott, hogy kinek, és eltűnt a {to.}']],
    alneg: [['I *am* tired.', 'I *am not* tired.', 'Az {am} mögé.'], ['They *are* here.', 'They *are not* here.', 'Az {are} mögé, ugyanígy.']],
    alq: [['You *are* tired.', '*Are* you tired?', 'Az {are} előreugrott, és máris kérdés.'], ['She *is* a doctor.', '*Is* she a doctor?', 'Az {is} ugyanígy.']],
    neg: [['I *am* cooking.', 'I *am not* cooking.', 'Itt van {am,} elég mögé a {not.}'],
        ['I *have* cooked.', 'I *have not* cooked.', 'A {have} mögé ugyanígy.'],
        ['I cook.', 'I *don’t* cook.', 'Itt nincs segítő, amire a {not} rátapadhatna. Ezért beteszem: {don’t.}']],
    quest: [['You *are* cooking.', '*Are* you cooking?', 'Az {are} átugrott előre, és máris kérdés.'],
        ['You *have* cooked.', '*Have* you cooked?', 'A {have} ugyanígy.'],
        ['You cook.', '*Do* you cook?', 'Itt nincs mit előrevinni. Ezért beteszem a {do} szót.']],
    embq: [['Where *is* the station?', 'Do you know where the station *is?*', 'Az {is} visszament a helyére, a végére.'],
        ['Where does he live?', 'Do you know where he *lives?*', 'A {does} eltűnt, ezért az -s visszakerült az igére.']],
    tag: [['It *is* cold.', 'It is cold, *isn’t* it?', 'Állítok, ezért a végén tagadok.'],
        ['You *aren’t* tired.', 'You aren’t tired, *are* you?', 'Tagadok, ezért a végén állítok.'],
        ['You like it.', 'You like it, *don’t* you?', 'Itt nincs segítő, ezért a {do} jön, tagadva.']],
    sodo: [['I *am* tired.', 'So *am* I.', 'Ő azt mondta, {am,} én is azt viszem tovább.'],
        ['I like tea.', 'So *do* I.', 'Az ő mondatában nincs segítő, ezért {do} kell.']],
    never: [['I have *never* seen it.', '*Never* have I seen it.', 'A {never} előreugrott, és a {have} is az {I} elé került.']],
    hadi: [['If I *had* known,', '*Had* I known,', 'Az {if} eltűnt, a {had} pedig a helyére ugrott.']],
};
export const moveSentence = (en) => en.replace(/\*/g, '');
export function movesLine(key) {
    const list = MOVES[key];
    if (!list) return '';
    return ` [[b:^moves]]${list.map(([from, to, text]) => `[[b:^<${from}]] {${moveSentence(from)}} [[b:^>${to}]] {${moveSentence(to)}} ${text}`).join(' ')}`;
}
