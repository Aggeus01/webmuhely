// Az esszé, cikk, beszámoló és történet mondataihoz: az összerakás kérdései és a tipikus rossz válaszok (a mezők: ../slips.js).
export const GENRE_QUESTIONS = {
    nowadays: 'Hogyan mondom, hogy ez ma egyre gyakoribb?', depends: 'Hogyan mondom, hogy nincs egyetlen jó válasz?', hands: 'Hogyan mutatom meg a két oldalt?', add: 'Hogyan teszek hozzá még egyet?',
    child: 'Mi volt a szokásom régen?', asfar: 'Mi fontosabb nekem?', imagine: 'Mi lenne, ha másképp lenne?', opinion: 'Hogyan mondom el a véleményemet?', reason: 'Hogyan mondom, hogy ez az oka?',
    forget: 'Melyik napot nem felejtem el?', although: 'Hogyan mondom, hogy valami ellenére is?', such: 'Olyan volt, hogy mi lett belőle?', worth: 'Mit érdemes megtenni?', makesure: 'Mire figyeljen?', recommend: 'Kinek ajánlom?',
    aim: 'Mi a célja ennek a szövegnek?', liked: 'Mi tetszett a legjobban?', becauseof: 'Mi miatt kellett így tennem?', waiting: 'Mi tartott már egy ideje, amikor történt valami?', wish: 'Mit sajnálok utólag?',
};
export const GENRE_TITLES = { essay: 'My Essay', article: 'My Article', report: 'My Report', story: 'My Story' };

const PAST = 'Az a nap már elmúlt, ezért sima múlt kell.';
export const GENRE_SLIPS = {
    nowadays: [[/more and more/, 'more', 'Ez csak annyi: több. Az egyre több kettőzve van: more and more.'], [/people (\w+)/, 'people $1s', 'Az emberek többen vannak, ezért az ige végére nem kell s.']],
    depends: [[/depends on/, 'depends from', 'Magyarul valamitől függ, az angolban viszont valamin: depends on.'], [/on what you need/, 'on what do you need', 'Itt nem kérdezel, ez csak a mondat vége. Ezért sima szórend jön, do nélkül.']],
    hands: [[/On the one hand/, 'In the one hand', 'Az angol nem a kezében tartja, hanem rajta: on the one hand.'], [/on the other hand/, 'on other hand', 'Kimaradt a the. Csak két kezed van, és ez az a másik.']],
    add: [[/^In addition/, 'In additional', 'Az additional azt jelenti: további. Itt a kötőszó kell: in addition.'], [/ (is|are|was|were) not/, ' not', 'Kimaradt a létige. Magyarul elhagyjuk, angolul nem lehet.']],
    child: [[/used to /, 'use to ', 'Ez régen volt, ezért múlt idő: used.'], [/used to /, 'was used to ', 'Ez azt jelentené: hozzá voltam szokva. A régi szokáshoz nem kell a was.']],
    asfar: [[/not as important as/, 'not as important than', 'A than a különbséghez kell középfokkal. Itt mindkét helyen as áll.'], [/I am concerned/, 'I concerned', 'Kimaradt az am. Szó szerint: amennyire én érintve vagyok.']],
    imagine: [[/ would be/, ' will be', 'Csak elképzeled. Az if mellett hátraléptél, a másik fele is hátralép: would.'], [/^If there were/, 'If there would be', 'Az if mellé nem kerül would. Ott csak hátralépsz: were.']],
    opinion: [[/^In my opinion/, 'By my opinion', 'Az angol úgy mondja: az én véleményemben. Ezért in.'], [/^In my opinion, /, 'In my opinion I think ', 'Az in my opinion már azt jelenti: szerintem. Kétszer nem mondjuk ki.']],
    reason: [[/reason why/, 'reason because', 'A reason már maga az ok. Utána why jön: amiért.'], [/^That is/, 'That', 'Kimaradt az is. Magyarul elhagyjuk, angolul nem lehet.']],
    forget: [[/(miss|climb|jump)ed\b|(move|dance)d\b/, '$1$2', PAST], [/ I told /, ' I tell ', PAST], [/ I saw /, ' I see ', PAST], [/will never/, 'will not never', 'A never már tagad. Mellé nem kell még egy not.']],
    although: [[/, /, ', but ', 'Az although már jelzi az ellentétet. Mellé nem kell but.'], [/^Although/, 'Despite', 'A despite után csak egy dolog állhat. Itt egész mondat jön, ezért although.']],
    such: [[/such an? /, 'so ', 'A so mellé csak a jelző kerül. Itt ott van a dolog is, ezért such.'], [/such an? /, 'such ', 'Egy darab dologról beszélsz, ezért kell a such után az a.']],
    worth: [[/worth (\w+)ing/, 'worth to $1', 'A worth után nem to jön, hanem -ing.'], [/^It is/, 'It', 'Kimaradt az is. A worth itt nem ige.']],
    makesure: [[/^Make/, 'Do', 'Ez állandó pár: make sure.'], [/ you /, ' you to ', 'A you után rögtön az ige jön, to nélkül.']],
    recommend: [[/who needs/, 'who need', 'Az anyone egy emberre gondol, ezért kell az s az ige végére.'], [/ to anyone/, ' for anyone', 'Ajánlod valakinek: a -nak, -nek itt to.']],
    aim: [[/is to /, 'is ', 'Kimaradt a to. Ez mondja azt, hogy: azért, hogy.'], [/of this/, 'from this', 'A beszámoló célja: a birtokost itt az of adja.']],
    liked: [[/^What/, 'That', 'Azt mondod: ami tetszett. Mondat elején ez az angolban what.'], [/liked most/, 'liked more', 'A more azt jelenti: jobban. A legjobban: most.']],
    becauseof: [[/^Because of/, 'Because', 'A because után egész mondat jönne. Ha csak egy dolog áll ott, because of kell.'], [/had to/, 'must', 'A must a mostról szól. Ha múltban kellett: had to.']],
    waiting: [[/had been/, 'have been', 'Ez egy másik múltbeli dolog előtt kezdődött, ezért had.'], [/for (an hour|ten minutes)/, 'since $1', 'Ennyi ideig tartott, ez egy szakasz: for. A since egy ponttól indul.']],
    wish: [[/wish I had/, 'wish I would have', 'A would itt nem kell. Csak hátralépsz: had, és a harmadik alak.'], [/wish I had /, 'wish I have ', 'Már vége, nem változtathatsz rajta. Ezért had.']],
};
