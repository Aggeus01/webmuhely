// a hanggyártónak: melyik magyarázathoz milyen sorok tartoznak (egy sor egy lépés)
export const talkLines = (steps) => steps.map(s => s.say.join(' '));
