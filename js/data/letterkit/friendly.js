// Baráti levelek végigvezetése. A mezők leírása: complaint.js.
import { thing, BAD, FOR, IDEA, REASON } from './gaps.js';

const SOON = ['look', 'I look forward to [hearing from you]!', 'Várom, hogy írj!'];
const SEE = ['look', 'I look forward to [seeing you]!', 'Alig várom, hogy lássalak!'];
const TOM = (at) => ['Kinek írok?', at, 'Kinek?', 'Tomnak, a barátomnak', 'Hi Tom, … Best wishes,', 'Barátnak írsz, ezért keresztnév, és lehet rövidíteni: I’m, don’t.'];
const skip = (at, what) => ['Melyik mondat nem kell a levélbe?', at, 'Mi nem kell?', what, 'kihagyom', 'Ez egyik kérdésre sem felel, ezért kihagyod.'];

export const invite = {
    id: 'invite', exam: 'wl-b1-invitation-friend', base: 'Buli', optional: ['group', 'way', 'told', 'tell'],
    task: ['Last week you told Tom about your party.', 'There will be ten people.', 'Someone told you Tom was free on Saturday.', 'He can stay with you for the weekend.', 'Your shoes are new.', 'Write an email to your friend Tom.', 'Ask when his train arrives.', 'Say how happy you would be if he came.'],
    clues: [
        TOM(5),
        ['Mire hívom meg?', 0, 'Mire?', 'a bulimra, már meséltem róla', 'I’m writing about the party I mentioned last week', 'Ugyanaz a nyitás, mint a hivatalosban, csak rövidebben: I’m, és in connection with helyett about.'],
        ['Hányan leszünk?', 1, 'Hányan?', 'tízen', 'There will be ten of us', 'A barátod tudni akarja, mekkora buli lesz.'],
        ['Honnan tudom, hogy ráér?', 2, 'Ráér?', 'azt mondták, szombaton igen', 'I was told that you were free on Saturday', 'Baráti levélben is jól mutat a szenvedő.'],
        ['Mit ajánlok fel neki?', 3, 'Mit ajánlok?', 'maradjon nálunk hétvégére', 'Why don’t you stay with us …?', 'Az ajánlatot kérdésnek öltöztetjük, így kedvesebb.'],
        ['Mit kérdezek tőle?', 6, 'Mit kérdezek?', 'mikor érkezik a vonata', 'Can you tell me when your train arrives?', 'Barátnak a Could helyett Can is elég.'],
        ['Mit éreznék, ha eljönne?', 7, 'Mit éreznék?', 'nagyon örülnék', 'If you came, I’d be very happy', 'Még nem biztos, hogy jön, ezért 2-es if.'],
        skip(4, 'az új cipő'),
    ],
    cases: [
        { id: 'trip', name: 'Kirándulás', words: 'trip = kirándulás', note: 'Csak a program, a létszám és az időpont más.', lines: [
            ['conn', 'I’m writing about [the trip] I [mentioned] [yesterday].', 'A kirándulás miatt írok, amelyről tegnap meséltem.'],
            ['group', 'There will be [five] of us.', 'Öten leszünk.'],
            ['way', '[Hiking] is the best way to [relax].', 'A túrázás a legjobb módja a pihenésnek.'],
            ['told', 'I was told that [you] were [free in August].', 'Azt mondták, hogy augusztusban ráérsz.'],
            ['whydont', 'Why don’t you [bring your sister]?', 'Mi lenne, ha elhoznád a nővéredet?'],
            ['tell', 'Can you tell me [what time you get up]?', 'Meg tudod mondani, hánykor kelsz?'],
            ['cond2', 'If you [came with us], I’d be very happy.', 'Nagyon örülnék, ha velünk jönnél.'], SEE] },
        { id: 'concert', name: 'Koncert', words: 'ticket = jegy, cheap = olcsó', note: 'A jegyek többen vannak, ezért were.', lines: [
            ['conn', 'I’m writing about [the concert] I [mentioned] [on Monday].', 'A koncert miatt írok, amelyről hétfőn meséltem.'],
            ['group', 'There will be [three] of us.', 'Hárman leszünk.'],
            ['way', '[Live music] is the best way to [forget about work].', 'Az élőzene a legjobb módja annak, hogy elfelejtsd a munkát.'],
            ['told', 'I was told that [the tickets] were [very cheap].', 'Azt mondták, hogy nagyon olcsók a jegyek.'],
            ['whydont', 'Why don’t you [sleep at my place]?', 'Mi lenne, ha nálam aludnál?'],
            ['tell', 'Can you tell me [when you finish work]?', 'Meg tudod mondani, mikor végzel a munkával?'],
            ['cond2', 'If you [came with us], I’d be very happy.', 'Nagyon örülnék, ha velünk jönnél.'], SEE] },
    ],
    gaps: [thing('I mentioned.', true),
        ['num', 'Hányan leszünk?', 'There will be', 'of us.', 'Ennyien lesztek.', 'Csak a szám kell, betűvel.'],
        IDEA('you'),
        ['wish', 'Mit szeretnék, mit tegyen?', 'If you', ', I’d be very happy.', 'Ennek örülnél.', 'Az if mellett egy lépéssel hátrébb: múlt idő.']],
    texts: [
        { id: 'birthday', text: [['You told Tom about a birthday party.', 'thing'], ['It is cold.', 'extra'], ['Eight people will be there.', 'num'], ['Tom can bring his guitar.', 'idea'], ['You want him to come.', 'wish']],
            answers: { thing: ['the birthday party', 'my birthday party'], num: ['eight'], idea: ['bring your guitar'], wish: ['came'] } },
        { id: 'picnic', text: [['Six people will be there.', 'num'], ['You told Tom about a picnic.', 'thing'], ['Tom can bring his dog.', 'idea'], ['You like apples.', 'extra'], ['You want him to help you.', 'wish']],
            answers: { thing: ['the picnic'], num: ['six'], idea: ['bring your dog'], wish: ['helped me', 'helped us'] } },
        { id: 'match', text: [['Your ball is old.', 'extra'], ['You told Tom about a football match.', 'thing'], ['Twelve people will be there.', 'num'], ['You want him to play.', 'wish'], ['Tom can invite his brother.', 'idea']],
            answers: { thing: ['the football match'], num: ['twelve'], idea: ['invite your brother'], wish: ['played'] } },
        { id: 'weekend', text: [['You told Tom about a weekend trip.', 'thing'], ['Tom can take his camera.', 'idea'], ['Four people will be there.', 'num'], ['Your bag is small.', 'extra'], ['You want him to join you.', 'wish']],
            answers: { thing: ['the weekend trip'], num: ['four'], idea: ['take your camera'], wish: ['joined me', 'joined us'] } },
    ],
};

export const cancel = {
    id: 'cancel', exam: 'wl-a2-reply-invitation', base: 'Buli', optional: ['cond3', 'feel'],
    task: ['Tom invited you to his party.', 'You cannot go because you have to work.', 'You heard about it too late to ask for a day off.', 'You love his parties.', 'Your phone is black.', 'Write an email to your friend Tom.', 'Suggest meeting on Sunday.'],
    clues: [
        TOM(5),
        ['Mire válaszolok?', 0, 'Mire?', 'a meghívására', 'Thanks for your invitation', 'Előbb megköszönöd, csak utána mondasz nemet.'],
        ['Miért nem tudok menni?', 1, 'Miért nem?', 'dolgoznom kell', 'I’m sorry, but I can’t come because …', 'Sajnálom, nem megy, és az ok. Ez a három együtt udvarias.'],
        ['Mit tettem volna, ha előbb tudom?', 2, 'Ha tudom…', 'szabadnapot kérek', 'If I had known about the party earlier, I would have …', 'Már késő, nem változtatsz rajta. Ezért 3-as if.'],
        ['Miért vagyok szomorú?', 3, 'Mit érzek?', 'imádom a bulijait', 'I’m very sad because …', 'Ebből látja, hogy tényleg mennél.'],
        ['Mit javaslok helyette?', 6, 'Mi legyen helyette?', 'találkozzunk vasárnap', 'Why don’t we meet on Sunday?', 'Egy jó lemondás új javaslattal zárul.'],
        skip(4, 'a fekete telefon'),
    ],
    cases: [
        { id: 'dinner', name: 'Vacsora', words: 'ill = beteg, babysitter = bébiszitter, cook = szakács', note: 'Más az ok és a javaslat, a sorrend ugyanaz.', lines: [
            ['thanks', 'Thanks for [inviting me to dinner].', 'Köszi, hogy meghívtál vacsorára.'],
            ['cant', 'I’m sorry, but I can’t come because [my daughter is ill].', 'Sajnálom, de nem tudok menni, mert beteg a lányom.'],
            ['cond3', 'If I had known about [the dinner earlier], I would have [found a babysitter].', 'Ha korábban tudtam volna a vacsoráról, kerestem volna egy bébiszittert.'],
            ['feel', 'I’m very [sad] because [you are a great cook].', 'Nagyon szomorú vagyok, mert remekül főzöl.'],
            ['whydont', 'Why don’t we [have lunch next week]?', 'Mi lenne, ha jövő héten ebédelnénk?'], SOON] },
        { id: 'film', name: 'Mozi', words: 'film = film, exam = vizsga', note: 'A thanks for után bármi állhat, amit megköszönsz.', lines: [
            ['thanks', 'Thanks for [your message].', 'Köszi az üzenetedet.'],
            ['cant', 'I’m sorry, but I can’t come because [I have an exam tomorrow].', 'Sajnálom, de nem tudok menni, mert holnap vizsgám van.'],
            ['cond3', 'If I had known about [the film earlier], I would have [studied last week].', 'Ha korábban tudtam volna a filmről, már múlt héten tanultam volna.'],
            ['feel', 'I’m very [sad] because [I want to see that film].', 'Nagyon szomorú vagyok, mert látni akarom azt a filmet.'],
            ['whydont', 'Why don’t we [go on Friday]?', 'Mi lenne, ha pénteken mennénk?'], SOON] },
    ],
    gaps: [FOR('Thanks for'), REASON('I’m sorry, but I can’t come because'), ['sad', 'Mit szeretek, amit most kihagyok?', 'I’m very sad because', '.', 'Ezért sajnálod.', 'Magadról írsz: I. Ami Tomé, az a levélben your.'], IDEA('we')],
    texts: [
        { id: 'wedding', text: [['Tom sent you an invitation.', 'for'], ['You have to travel.', 'why'], ['Your hat is blue.', 'extra'], ['You love weddings.', 'sad'], ['You can meet next month.', 'idea']],
            answers: { for: ['your invitation', 'the invitation'], why: ['I have to travel'], sad: ['I love weddings'], idea: ['meet next month'] } },
        { id: 'message', text: [['It is Tuesday today.', 'extra'], ['Tom sent you a message.', 'for'], ['Your son is ill.', 'why'], ['You can have a coffee on Monday.', 'idea'], ['You like his friends.', 'sad']],
            answers: { for: ['your message', 'the message'], why: ['my son is ill'], sad: ['I like your friends'], idea: ['have a coffee on Monday'] } },
        { id: 'letter', text: [['You like his family.', 'sad'], ['Tom sent you a letter.', 'for'], ['You have an exam.', 'why'], ['You can go out on Friday.', 'idea'], ['The stamp was nice.', 'extra']],
            answers: { for: ['your letter', 'the letter'], why: ['I have an exam'], sad: ['I like your family'], idea: ['go out on Friday'] } },
        { id: 'leg', text: [['Tom sent you an email.', 'for'], ['You broke your leg.', 'why'], ['You can watch a film at home.', 'idea'], ['You love dancing.', 'sad'], ['Your sofa is grey.', 'extra']],
            answers: { for: ['your email', 'the email'], why: ['I broke my leg'], sad: ['I love dancing'], idea: ['watch a film at home'] } },
    ],
};

export const advice = {
    id: 'advice', exam: 'wl-b1-advice-friend', base: 'Baj a főnökkel', optional: ['cond3', 'still'],
    task: ['Tom wrote you an email about a problem with his boss.', 'You did not know about it, so you did not call him.', 'You had the same problem, and you are still working there.', 'You think he should talk to his boss.', 'He can call him tonight.', 'You had fish for lunch.', 'Write an email to your friend Tom.'],
    clues: [
        TOM(6),
        ['Mire válaszolok?', 0, 'Mire?', 'a levelére', 'Thanks for your email', 'Előbb jelzed, hogy megkaptad, amit írt.'],
        ['Mit tettem volna, ha tudom?', 1, 'Ha tudom…', 'felhívom', 'If I had known about this, I would have called you', 'Ezzel mutatod, hogy fontos neked. Múlt, nem változik, ezért 3-as if.'],
        ['Mi a saját példám?', 2, 'Saját példa?', 'nekem is volt ilyen', 'I’ve had the same problem, but I’m still working there', 'A saját példa megnyugtatja, és szép nyelvtan van benne.'],
        ['Mit tennék a helyében?', 3, 'A tanácsom?', 'beszéljen a főnökével', 'If I were you, I’d talk to him', 'Ez a levél szíve. Csak elképzeled, ezért were.'],
        ['Mi legyen az első lépés?', 4, 'Első lépés?', 'hívja fel ma este', 'Why don’t you call him tonight?', 'A tanács mellé adsz egy könnyű első lépést.'],
        skip(5, 'az ebéd'),
    ],
    cases: [
        { id: 'exam', name: 'Rossz vizsga', words: 'fail = megbukik, plan = terv, part = rész', note: 'Más a baj és a tanács, a váz ugyanaz.', lines: [
            ['thanks', 'Thanks for [your message].', 'Köszi az üzenetedet.'],
            ['cond3', 'If I had known about [your exam], I would have [helped you].', 'Ha tudtam volna a vizsgádról, segítettem volna.'],
            ['still', 'I’ve [failed two exams], but I’m still [studying].', 'Én két vizsgán megbuktam, de még mindig tanulok.'],
            ['ifwere', 'If I were you, I’d [make a plan].', 'A helyedben én készítenék egy tervet.'],
            ['whydont', 'Why don’t you [start with the easy part]?', 'Mi lenne, ha a könnyű résszel kezdenél?'], SOON] },
        { id: 'noise', name: 'Zajos szomszéd', words: 'noise = zaj, loud = hangos, neighbour = szomszéd', note: 'A szomszédok többen vannak, ezért them.', lines: [
            ['thanks', 'Thanks for [your letter].', 'Köszi a leveledet.'],
            ['cond3', 'If I had known about [the noise], I would have [invited you to my flat].', 'Ha tudtam volna a zajról, meghívtalak volna a lakásomba.'],
            ['still', 'I’ve [had loud neighbours], but I’m still [living here].', 'Nekem is voltak hangos szomszédaim, de még mindig itt lakom.'],
            ['ifwere', 'If I were you, I’d [write to them].', 'A helyedben én írnék nekik.'],
            ['whydont', 'Why don’t you [take them a cake]?', 'Mi lenne, ha vinnél nekik egy süteményt?'], SOON] },
    ],
    gaps: [FOR('Thanks for'),
        ['past', 'Mit tettem volna, ha tudom?', 'If I had known about this, I would have', '.', 'Ezt nem tetted meg, mert nem tudtál róla.', 'A have után a harmadik alak jön. Tomnak írsz: you.'],
        ['should', 'Mi a tanácsom?', 'If I were you, I’d', '.', 'Ezt tennéd a helyében.', 'Az I’d után az ige sima alakja jön, should nélkül.'],
        IDEA('you')],
    texts: [
        { id: 'ill', text: [['Tom sent you an email.', 'for'], ['You did not help him because you did not know.', 'past'], ['He should see a doctor.', 'should'], ['He can stay in bed today.', 'idea'], ['Your tea is hot.', 'extra']],
            answers: { for: ['your email', 'the email'], past: ['helped you'], should: ['see a doctor'], idea: ['stay in bed today'] } },
        { id: 'maths', text: [['Your pen is new.', 'extra'], ['Tom sent you a letter.', 'for'], ['He should study every day.', 'should'], ['You did not visit him because you did not know.', 'past'], ['He can find a teacher.', 'idea']],
            answers: { for: ['your letter', 'the letter'], past: ['visited you'], should: ['study every day'], idea: ['find a teacher'] } },
        { id: 'flowers', text: [['He should say sorry.', 'should'], ['Tom sent you a message.', 'for'], ['You did not call him because you did not know.', 'past'], ['You saw a cat.', 'extra'], ['He can buy her some flowers.', 'idea']],
            answers: { for: ['your message', 'the message'], past: ['called you'], should: ['say sorry'], idea: ['buy her some flowers'] } },
        { id: 'money', text: [['Tom sent you a postcard.', 'for'], ['He can sell his car.', 'idea'], ['The picture was nice.', 'extra'], ['He should save some money.', 'should'], ['You did not write to him because you did not know.', 'past']],
            answers: { for: ['your postcard', 'the postcard'], past: ['written to you'], should: ['save some money'], idea: ['sell your car'] } },
    ],
};

export const news = {
    id: 'news', exam: 'wl-b1-news-friend', base: 'Nyaralás', optional: ['notice', 'comp', 'sup', 'used', 'way'],
    task: ['Tom wrote you an email.', 'Last week you told him about your holiday.', 'When you opened the window, you saw that the hotel was on the beach.', 'It was more beautiful than the photos, so you stayed for two weeks.', 'It was the best holiday of your life.', 'You have been home for a week, and you are still thinking about the sea.', 'You bought a new toothbrush.', 'Write an email to your friend Tom.', 'Suggest going together next summer.'],
    clues: [
        TOM(7),
        ['Mire válaszolok?', 0, 'Mire?', 'a levelére', 'Thanks for your email', 'Előbb jelzed, hogy megkaptad, amit írt.'],
        ['Miről mesélek?', 1, 'Miről?', 'a nyaralásról', 'I’m writing about the holiday I mentioned', 'Ez a téma, ezt a szót cseréled.'],
        ['Mi volt a meglepetés?', 2, 'Meglepetés?', 'a tengerparton volt a szálloda', 'I noticed that the hotel had been built on the beach', 'Egy konkrét kép élővé teszi a levelet.'],
        ['Mihez hasonlítom?', 3, 'Milyen volt?', 'szebb a képeknél', 'more beautiful than the photos', 'Itt jön a fokozás.'],
        ['Mi volt ez nekem?', 4, 'Legjobb?', 'életem nyaralása', 'the best holiday of my life', 'A felsőfok jól összefoglalja az élményt.'],
        ['Mi tart még most is?', 5, 'Most is?', 'a tengerre gondolok', 'I’ve been home for a week, but I’m still …', 'Egy hete itthon, és a gondolat most is tart.'],
        ['Mit javaslok?', 8, 'Mit javaslok?', 'menjünk együtt', 'Why don’t we go together next summer?', 'Így Tomnak is van mire válaszolnia.'],
        skip(6, 'a fogkefe'),
    ],
    cases: [
        { id: 'flat', name: 'Új lakás', words: 'paint = fest, move in = beköltözik, decision = döntés', note: 'A big rövid szó, ezért bigger, more nélkül.', lines: [
            ['thanks', 'Thanks for [your message].', 'Köszi az üzenetedet.'],
            ['conn', 'I’m writing about [the flat] I [mentioned] [last month].', 'A lakás miatt írok, amelyről múlt hónapban meséltem.'],
            ['notice', 'When I opened [the door], I noticed that [the kitchen] had been [painted yellow].', 'Amikor kinyitottam az ajtót, észrevettem, hogy a konyhát sárgára festették.'],
            ['comp', '[It] was [bigger] than [my old flat], so I [moved in at once].', 'Nagyobb volt, mint a régi lakásom, ezért azonnal beköltöztem.'],
            ['sup', 'It was [the best decision] of my life.', 'Ez volt életem legjobb döntése.'],
            ['used', 'I used to be crazy about [old houses], but nowadays I prefer [modern flats].', 'Régen odavoltam a régi házakért, de mostanában jobban szeretem a modern lakásokat.'],
            ['way', '[Moving] is the best way to [start a new life].', 'A költözés a legjobb módja annak, hogy új életet kezdj.'],
            ['still', 'I’ve [lived here for a week], but I’m still [opening boxes].', 'Egy hete itt lakom, de még mindig dobozokat bontok.'],
            ['whydont', 'Why don’t we [have dinner here on Friday]?', 'Mi lenne, ha pénteken itt vacsoráznánk?'], SOON] },
        { id: 'job', name: 'Új munka', words: 'desk = íróasztal, leave = otthagy', note: 'Az interesting hosszú szó, ezért more interesting.', lines: [
            ['thanks', 'Thanks for [your letter].', 'Köszi a leveledet.'],
            ['conn', 'I’m writing about [the job] I [mentioned] [last month].', 'Az állás miatt írok, amelyről múlt hónapban meséltem.'],
            ['notice', 'When I opened [my desk], I noticed that [a card] had been [left for me].', 'Amikor kinyitottam az íróasztalomat, észrevettem, hogy egy kártyát hagytak nekem.'],
            ['comp', '[It] was [more interesting] than [my old job], so I [said yes].', 'Érdekesebb volt, mint a régi munkám, ezért igent mondtam.'],
            ['sup', 'It was [the best week] of my life.', 'Ez volt életem legjobb hete.'],
            ['used', 'I used to be crazy about [travelling], but nowadays I prefer [office work].', 'Régen odavoltam az utazásért, de mostanában jobban szeretem az irodai munkát.'],
            ['way', '[Working in a team] is the best way to [learn new things].', 'A csapatmunka a legjobb módja annak, hogy új dolgokat tanulj.'],
            ['still', 'I’ve [worked here for a month], but I’m still [learning names].', 'Egy hónapja itt dolgozom, de még mindig neveket tanulok.'],
            ['whydont', 'Why don’t we [meet after work on Friday]?', 'Mi lenne, ha pénteken munka után találkoznánk?'], SOON] },
    ],
    gaps: [thing('I mentioned.', true), BAD,
        ['more', 'Milyen volt a képekhez képest?', 'It was', 'than the photos.', 'Két dolgot mérsz össze: a képet és a valóságot.', 'Rövid szó végére -er, hosszú szó elé more. A very eltűnik.'],
        IDEA('we')],
    texts: [
        { id: 'castle', text: [['You told Tom about a trip.', 'thing'], ['You had a sandwich.', 'extra'], ['The old castle was repaired.', 'bad'], ['The photos were nice, but the real place was very beautiful.', 'more'], ['You can go back together.', 'idea']],
            answers: { thing: ['the trip', 'my trip'], bad: ['the old castle had been repaired'], more: ['more beautiful'], idea: ['go back together'] } },
        { id: 'flat', text: [['The walls were painted.', 'bad'], ['You told Tom about a new flat.', 'thing'], ['In the photos it was small, but the real flat was very big.', 'more'], ['You can have dinner together.', 'idea'], ['Your lamp is old.', 'extra']],
            answers: { thing: ['the new flat', 'my new flat'], bad: ['the walls had been painted'], more: ['bigger'], idea: ['have dinner together'] } },
        { id: 'pool', text: [['Your towel was wet.', 'extra'], ['You told Tom about a hotel.', 'thing'], ['The photos were good, but the real hotel was very comfortable.', 'more'], ['The pool was cleaned.', 'bad'], ['You can go there in May.', 'idea']],
            answers: { thing: ['the hotel'], bad: ['the pool had been cleaned'], more: ['more comfortable'], idea: ['go there in May'] } },
        { id: 'town', text: [['You told Tom about a small town.', 'thing'], ['You can visit it in spring.', 'idea'], ['The bridge was closed.', 'bad'], ['You bought a map.', 'extra'], ['The photos were good, but the real town was very interesting.', 'more']],
            answers: { thing: ['the small town'], bad: ['the bridge had been closed'], more: ['more interesting'], idea: ['visit it in spring'] } },
    ],
};
