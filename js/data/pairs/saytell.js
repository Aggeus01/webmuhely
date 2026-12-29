// say vagy tell? Egy kerdes dont: ott all mogotte, hogy kinek mondom?
import { S, Q, O, M } from '../lessons/kit.js';

const PAST = ['said', 'told'];

export const saytell = {
    name: 'say vagy tell',
    options: ['say', 'tell'],
    ask: 'Ott áll mögötte, hogy kinek? (múltban: said, told)',
    talk: [
        'Szia! Magyarul egyszerűen azt mondjuk: mond. Az angolban két szó van rá: {say, tell.} Egyetlen kérdés dönt köztük.',
        'A kérdés ez: ott áll rögtön mögötte, hogy kinek mondom? [[b:kinek? igen → *tell*]] [[b:kinek? nem → *say*]]',
        'Azt mondta nekem, hogy fáradt. Nekem, tehát megmondom, kinek. [[b:She *told me* she was tired.]] {She told me she was tired.}',
        'Azt mondta, hogy fáradt. Itt nem mondom meg, kinek. [[b:She *said* she was tired.]] {She said she was tired.}',
        '[[clr]] A leggyakoribb hiba ez: {She said me.} Ilyen nincs! Mondhatod így: {She told me.} Esetleg így: {She said.} [[b:She *told* me  (nem: said me)]]',
        'És ha a másik szóhoz teszem oda, hogy kinek? Akkor kell közéjük egy {to.} [[b:What did she *say to* you?]] {What did she say to you?} Mit mondott neked?',
        '[[clr]] Van néhány kivétel, de adok hozzájuk kapaszkodót! A {tell} azt is jelenti: elmesél. Ezért mesét, viccet, igazságot és hazugságot is mesélek, akkor is, ha nem mondom meg, kinek. [[b:*tell* a story, *tell* a joke]] [[b:*tell* the truth, *tell* a lie]] {He told a funny story.}',
        'A {say} pedig azt jelenti: kimondok egy szót. Köszönök, köszönetet mondok, bocsánatot kérek. [[b:*say* hello, *say* thank you]] {Say thank you!} Mondd szépen, hogy köszönöm!',
        '[[clr]] Ha valakinek azt mondom, hogy csináljon valamit, akkor is {tell} kell. [[b:She *told me to* wait.]] {She told me to wait.} Azt mondta, hogy várjak.',
        '[[clr]] Összefoglalva: megmondom, kinek? [[b:*tell* me]] {Tell me!} Csak azt mondom, mit? [[b:*say* something]] {Say something!} Jöhet a gyakorlás!',
    ],
    screens: [
        S(0, 3, 'Ott áll mögötte, hogy kinek?', 'Igen: she told me. Nem: she said.'),
        Q('Azt mondta nekünk, hogy késik.', 'He ___ us he was late.', ['told', 'said'], 'Igen: us, vagyis nekünk.', 'Ott áll, kinek: us. Ezért told us.'),
        Q('Azt mondta, hogy késik.', 'He ___ he was late.', ['said', 'told'], 'Igen: nem derül ki, kinek mondta.', 'Nem áll ott, hogy kinek: he said.'),
        S(4, 5, 'Ilyen nincs: said me', 'Told me, vagy said to me.'),
        M('saytell', 'Mondatgép: kinek, vagy mit?'),
        S(6, 7, 'Kapaszkodó: mesélek, vagy kimondom?', 'Mesélek: tell a story, tell the truth. Kimondok egy szót: say hello.'),
        Q('Mondd el az igazat!', '___ the truth!', ['Tell', 'Say'], 'Igen: az igazságot elmesélem.', 'Kapaszkodó: elmesélem. Tell the truth!'),
        S(8, 8, 'Azt mondta, hogy várjak', 'Ha valakit megkérek valamire: she told me to wait.'),
        O('Rakd össze: Azt mondta, hogy várjak.', 'She told me to wait.', ['said'], 'Szuper! Told me, és utána to wait.', 'She told me to wait. Ott áll, kinek: me.'),
        S(9, 9, 'Egy kérdés, és megvan', 'Kinek? Tell me. Csak azt, hogy mit? Say something.'),
    ],
    crib: [
        ['Megmondom, kinek', 'She *told me* she was tired.'],
        ['Nem mondom, kinek', 'She *said* she was tired.'],
        ['Kinek, de say-jel', 'What did she *say to* you?'],
        ['Mesélek', '*tell* a story, a joke, the truth, a lie'],
        ['Kimondok egy szót', '*say* hello, thank you, sorry'],
        ['Megkérem rá', 'She *told me to* wait.'],
        ['Vigyázz', '~She said me.~ → She told me.'],
    ],
    machine: [
        ['nekem mondta', 'She *told me* she was tired.', 'Azt mondta nekem, hogy fáradt.'],
        ['csak mondta', 'She *said* she was tired.', 'Azt mondta, hogy fáradt.'],
        ['mesét mond', 'She *told* a story.', 'Elmesélt egy történetet.'],
        ['köszön', 'She *said* hello.', 'Köszönt.'],
        ['megkért rá', 'She *told me to* wait.', 'Azt mondta, hogy várjak.'],
    ],
    practice: {
        'Ott áll mögötte, hogy kinek: tell.': [
            ['She ___ me that she was tired.', 'told', 'Azt mondta nekem, hogy fáradt.', PAST],
            ['He ___ his boss about the problem.', 'told', 'Szólt a főnökének a problémáról.', PAST],
            ['Can you ___ me your name, please?', 'tell', 'Megmondaná a nevét?'],
            ['Don’t ___ Anna, it’s a surprise!', 'tell', 'El ne mondd Annának, meglepetés!'],
            ['We ___ them the good news.', 'told', 'Elmondtuk nekik a jó hírt.', PAST],
            ['Why didn’t you ___ me?', 'tell', 'Miért nem szóltál nekem?'],
            ['My sister ___ me about her new job.', 'told', 'A nővérem mesélt nekem az új munkájáról.', PAST],
            ['Could you ___ us the price?', 'tell', 'Megmondaná nekünk az árat?'],
            ['He ___ the police everything.', 'told', 'Mindent elmondott a rendőrségnek.', PAST],
            ['I’ll ___ you tomorrow.', 'tell', 'Holnap elmondom neked.'],
        ],
        'Nem áll mögötte, hogy kinek: say.': [
            ['She ___ that she was tired.', 'said', 'Azt mondta, hogy fáradt.', PAST],
            ['What did he ___?', 'say', 'Mit mondott?'],
            ['Tom ___ it was too expensive.', 'said', 'Tom azt mondta, hogy túl drága.', PAST],
            ['Did she ___ anything about the party?', 'say', 'Mondott valamit a buliról?'],
            ['Peter ___, “I’m hungry.”', 'said', 'Péter azt mondta: „Éhes vagyok.”', PAST],
            ['He didn’t ___ a word.', 'say', 'Egy szót sem szólt.'],
            ['What does the letter ___?', 'say', 'Mi áll a levélben?'],
            ['Could you ___ that again?', 'say', 'Megismételné?'],
            ['They ___ they would come later.', 'said', 'Azt mondták, később jönnek.', PAST],
        ],
        'Van előtte egy to (to me, to everyone), ezért say.': [
            ['What did he ___ to you?', 'say', 'Mit mondott neked?'],
            ['I ___ nothing to Anna.', 'said', 'Nem mondtam semmit Annának.', PAST],
            ['What should I ___ to my boss?', 'say', 'Mit mondjak a főnökömnek?'],
            ['She ___ goodbye to everyone.', 'said', 'Mindenkitől elköszönt.', PAST],
        ],
        'Kapaszkodó: elmesélem (történet, vicc, igazság, hazugság), ezért tell.': [
            ['Grandpa often ___ funny stories.', 'tells', 'Nagypapa gyakran mesél vicces történeteket.', ['says', 'tells']],
            ['Please ___ the truth.', 'tell', 'Kérlek, mondd el az igazat!'],
            ['He ___ a joke, and everybody laughed.', 'told', 'Mondott egy viccet, és mindenki nevetett.', PAST],
            ['Will you ___ the children a story tonight?', 'tell', 'Mesélsz ma este a gyerekeknek?'],
            ['She never ___ jokes.', 'tells', 'Soha nem mond vicceket.', ['says', 'tells']],
            ['You shouldn’t ___ lies.', 'tell', 'Nem kellene hazudnod.'],
        ],
        'Kapaszkodó: kimondok egy szót (szia, köszönöm, bocsánat), ezért say.': [
            ['Don’t forget to ___ thank you.', 'say', 'Ne felejtsd el megköszönni!'],
            ['How do you ___ “cheers” in Hungarian?', 'say', 'Hogy mondják magyarul, hogy cheers?'],
            ['He ___ yes at once.', 'said', 'Azonnal igent mondott.', PAST],
            ['He left without ___ hello.', 'saying', 'Köszönés nélkül ment el.', ['saying', 'telling']],
            ['She ___ sorry and left.', 'said', 'Bocsánatot kért, és elment.', PAST],
        ],
        'Megkérem valamire: tell + kit + to.': [
            ['The doctor ___ me to rest.', 'told', 'Az orvos azt mondta, hogy pihenjek.', PAST],
            ['My mum ___ me to buy bread.', 'told', 'Anyukám azt mondta, hogy vegyek kenyeret.', PAST],
            ['They ___ us not to worry.', 'told', 'Azt mondták, hogy ne aggódjunk.', PAST],
            ['___ him to wait outside.', 'Tell', 'Mondd neki, hogy várjon kint!', ['Say', 'Tell']],
        ],
    },
    grammar: {
        id: 'g-say-tell', level: 'A2', icon: 'fa-comment-dots', tag: 'say / tell', title: 'say vagy tell?', sub: 'Mond, elmond, megmond',
        html: `
<p class="lp-tip"><b>Ott áll mögötte, hogy kinek?</b> Igen → <b>tell</b> (<span class="lp-en">She told me</span>). Nem → <b>say</b> (<span class="lp-en">She said</span>).</p>
<ul><li>A <b>say</b> után csak <b>to</b> szóval jöhet ember: <span class="lp-en">What did she say to you?</span></li>
<li><b>tell</b>, mert elmesélem: <span class="lp-en">tell a story, tell a joke, tell the truth, tell a lie</span></li>
<li><b>say</b>, mert kimondok egy szót: <span class="lp-en">say hello, say thank you, say sorry</span></li>
<li>Megkérek valakit valamire: <span class="lp-en">She told me to wait.</span></li></ul>
<p><s>She said me that…</s> → <b>She told me that…</b></p>`,
        exercises: [
            { type: 'choice', q: 'He ___ me his name.', options: ['said', 'told'], a: 'told' },
            { type: 'choice', q: 'He ___ his name was Tom.', options: ['said', 'told'], a: 'said' },
            { type: 'choice', q: 'Melyik a helyes?', options: ['She said me to wait.', 'She told me to wait.', 'She told to me wait.'], a: 'She told me to wait.' },
            { type: 'fill', q: 'You must always ___ the truth. (say / tell)', a: ['tell'] },
        ],
    },
};
