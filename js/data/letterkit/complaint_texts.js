// Rövid szövegek a reklamációhoz: mit veszek ki belőle, és a váz melyik helyére írom.
// text: a szöveg darabjai [szöveg, szerep]; answers: szerepenként [mi kerül a vázba, más jó megoldások…].
// TEXT_GAPS: a váz négy helye, ebben a sorrendben: [szerep, kérdés, a mondat eleje, a vége, a jó választás oka, tipp a beíráshoz]
export const TEXT_GAPS = [
    ['thing', 'Mivel kapcsolatban írok?', 'I am writing to you in connection with', 'I bought from your shop.', 'Ez az a dolog, amiről az egész levél szól.', 'Csak a dolog kell, a the szóval együtt.'],
    ['bad', 'Mi volt a baj?', 'I noticed that', '.', 'Ez a hiba, emiatt írsz.', 'A szövegben was vagy were áll. A levélben egy lépéssel hátrébb vagy: had been.'],
    ['done', 'Mit tettem már az ügyben?', 'I have', ', but I am still waiting for an answer.', 'Ebből látják, hogy nem először szólsz.', 'A have után a harmadik alak jön. A szövegben the shop áll, te nekik írsz: you.'],
    ['want', 'Mit kérek?', 'If you', ', I would be very grateful.', 'Ez a kérésed, enélkül nem tudják, mit tegyenek.', 'Az if mellett egy lépéssel hátrébb: múlt idő. Te kéred: me.'],
];
// ha nem a döntő infót választja: mire jó az a darab
export const ROLE_WHY = {
    thing: 'Ez azt mondja meg, mit vettél.', bad: 'Ez azt mondja meg, mi volt a baj.', done: 'Ez azt mondja meg, mit tettél már.', want: 'Ez azt mondja meg, mit szeretnél kapni.',
    extra: 'Ez csak mellékes részlet, a boltnak nem kell tudnia róla.',
};

export const COMPLAINT_TEXTS = [
    { id: 'washer', text: [['You bought a washing machine.', 'thing'], ['Your kitchen is very small.', 'extra'], ['When it arrived, the door was broken.', 'bad'], ['You called the shop twice.', 'done'], ['You want a new door.', 'want']],
        answers: { thing: ['the washing machine'], bad: ['the door had been broken'], done: ['called you twice'], want: ['sent me a new door', 'gave me a new door'] } },
    { id: 'phone', text: [['Your birthday was on Sunday.', 'extra'], ['You bought a phone.', 'thing'], ['When you opened the box, the screen was damaged.', 'bad'], ['You wrote to the shop three times.', 'done'], ['You want your money back.', 'want']],
        answers: { thing: ['the phone'], bad: ['the screen had been damaged'], done: ['written to you three times'], want: ['gave me my money back', 'sent me my money back', 'gave my money back', 'sent my money back'] } },
    { id: 'chairs', text: [['You bought four chairs.', 'thing'], ['Your brother likes blue.', 'extra'], ['Two chairs were broken.', 'bad'], ['You wrote to the shop on Monday and on Friday, so twice.', 'done'], ['You want two new chairs.', 'want']],
        answers: { thing: ['the chairs', 'the four chairs', 'four chairs'], bad: ['two chairs had been broken'], done: ['written to you twice'], want: ['sent me two new chairs', 'gave me two new chairs'] } },
    { id: 'coat', text: [['It is very cold this winter.', 'extra'], ['You bought a coat.', 'thing'], ['You called the shop three times.', 'done'], ['One pocket was damaged.', 'bad'], ['You want a new coat.', 'want']],
        answers: { thing: ['the coat'], bad: ['one pocket had been damaged'], done: ['called you three times'], want: ['sent me a new coat', 'gave me a new coat'] } },
    { id: 'book', text: [['You bought a dictionary.', 'thing'], ['You have an exam in May.', 'extra'], ['Ten pages were damaged.', 'bad'], ['You want a new dictionary.', 'want'], ['You wrote to the shop twice.', 'done']],
        answers: { thing: ['the dictionary'], bad: ['ten pages had been damaged'], done: ['written to you twice'], want: ['sent me a new dictionary', 'gave me a new dictionary'] } },
    { id: 'lamp', text: [['You called the shop twice.', 'done'], ['You bought a lamp for your bedroom.', 'thing'], ['The glass was broken.', 'bad'], ['The shop is next to a bank.', 'extra'], ['You want your money back.', 'want']],
        answers: { thing: ['the lamp'], bad: ['the glass had been broken'], done: ['called you twice'], want: ['gave me my money back', 'sent me my money back', 'gave my money back', 'sent my money back'] } },
];
