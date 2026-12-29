// A megszólítás és az elköszönés gyakorlása: „Tudom, kinek írok?” Vagy ez, vagy az, és a kettő mindig párban jár.
// ADDRESS_CASES: [kinek (WHO kulcsa), a feladat szövege, a név úgy, ahogy a megszólításban áll].
export const RULES = [
    ['Nem tudom a nevét', 'Dear Sir or Madam,', 'Yours faithfully,', 'cég, bolt, iroda'],
    ['Tudom, férfi', 'Dear Mr Smith,', 'Yours sincerely,', 'vezetéknév, keresztnév nélkül'],
    ['Tudom, nő', 'Dear Ms Brown,', 'Yours sincerely,', 'a Ms mindig jó, a Mrs csak akkor, ha ő is így írja'],
    ['A barátom', 'Hi Tom,', 'Best wishes,', 'vagy Take care, ha közeli barát'],
];
export const ADDRESS_CASES = [
    ['unknown', 'You bought a laptop from a shop. Write an email to the shop.', ''],
    ['unknown', 'You saw a room on a hotel website. Write an email to the hotel.', ''],
    ['unknown', 'You want to know more about a course. Write to the language school.', ''],
    ['unknown', 'You lost your bag on a train. Write to the lost property office.', ''],
    ['mr', 'You bought a used bike from David Green. The bike was broken. Write to him.', 'Mr Green'],
    ['mr', 'You are applying for a job. The manager is Peter Hill.', 'Mr Hill'],
    ['mr', 'You missed a lesson. Write to your teacher, John Carter.', 'Mr Carter'],
    ['named', 'You bought a camera from Helen White. It does not work. Write to her.', 'Ms White'],
    ['named', 'You want to thank the hotel manager, Susan Clark.', 'Ms Clark'],
    ['named', 'You are writing to your landlady, Emma Wood, about the heating.', 'Ms Wood'],
    ['friend', 'Your friend Kate has invited you to her party. You cannot go.', 'Kate'],
    ['friend', 'You have moved to a new flat. Tell your old friend Ben about it.', 'Ben'],
    ['friend', 'Your friend Lucy has a problem at work. Give her some advice.', 'Lucy'],
];
const first = (text, last) => (text.match(new RegExp(`(\\w+) ${last}\\b`)) || [])[1];

// egy helyzet választható megszólításai: [szöveg, miért nem jó], a jónál az ok üres
export function helloOptions([who, text, name]) {
    const last = name.split(' ')[1], given = last && first(text, last);
    const sir = 'Dear Sir or Madam,';
    if (who === 'unknown') return [[sir, ''], ['Dear Mr Smith,', 'Nincs név a feladatban, ezért nem találhatsz ki egyet.'], ['Hi there,', 'Ez laza, barátoknak való. Itt egy idegennek írsz.']];
    if (who === 'friend') return [[`Hi ${name},`, ''], [sir, 'Ez idegennek szól. A barátodat a keresztnevén szólítod.'], [`Dear Friend ${name},`, 'A Friend szót nem írjuk ki. Barátnak elég a keresztneve.']];
    const right = `Dear ${name},`, mr = who === 'mr';
    return [[right, ''], [sir, `Tudod a nevét, akkor használd is: ${name}.`], [`Dear ${mr ? 'Mr' : 'Ms'} ${given},`, `A ${mr ? 'Mr' : 'Ms'} után a vezetéknév jön: ${last}.`], [`Dear ${mr ? 'Ms' : 'Mr'} ${last},`, mr ? 'A Ms nőnek szól. Ő férfi, ezért Mr.' : 'A Mr férfinak szól. Ő nő, ezért Ms.']];
}
const BYE = { unknown: 'Yours faithfully,', mr: 'Yours sincerely,', named: 'Yours sincerely,', friend: 'Best wishes,' };
const BYE_WHY = {
    unknown: 'Nem tudtad a nevét, ezért a párja a faithfully.',
    mr: 'Név szerint szólítottad meg, ezért a párja a sincerely.',
    named: 'Név szerint szólítottad meg, ezért a párja a sincerely.',
    friend: 'Barátnak nem kell a hivatalos zárás, elég ennyi: Best wishes.',
};
export const byeOptions = ([who]) => ['Yours faithfully,', 'Yours sincerely,', 'Best wishes,'].map(text => [text, text === BYE[who] ? '' : BYE_WHY[who]]);
export const byeWhy = ([who]) => BYE_WHY[who];
