// Rövid szövegek a reklamációhoz: mit veszek ki belőle, és a váz melyik helyére írom.
// text: a szöveg darabjai [szöveg, szerep]; answers: szerepenként [mi kerül a vázba, más jó megoldások…].
import { thing, BAD, DONE, WANT } from '../gaps.js';

export const COMPLAINT_GAPS = [thing('I bought from your shop.'), BAD, DONE, WANT];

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
