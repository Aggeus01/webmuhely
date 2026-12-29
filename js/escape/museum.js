// A2: The Dinosaur Museum. Nagy szamok, felsofok, multbeli kerdesek (did), evszamok, testreszek, osszehasonlitas.
// Lanc: ormester uzenete -> tablak -> tojasok -> csont (vitrin kodja) -> csontvaz -> festmeny -> kapu.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const B = '#f1e6cf';
const rex = `<g transform="translate(600 562) scale(.94)">${box(-230, -16, 470, 20, '#4b3a26', 3)}${line('M-20-190q70-40 130-20t120 90', B, 13)}${line('M-20-190q-60-30-90-100', B, 13)}${line(N(5, i => `M${-4 + i * 24} ${-206 - (i > 2 ? 2 : i * 4)}q-22 44 4 78`), B, 8)}
    ${line('M20-190l30 80-34 56 20 40M80-196l44 76-24 60 26 46', B, 14)}${line('M-50-222l-34 34 14 20', B, 7)}${shape('M-206-330q40-34 96-12l14 34-22 22-78 2-20-22Z', B)}${shape('M-196-290l72-2 24-10-10 28-74 8Z', B)}${dot(-140, -322, 10, '#4b3a26')}${line(N(7, i => `M${-192 + i * 13} -294v11`), '#4b3a26', 3)}</g>`;
const egg = (x, y, k, c) => `<ellipse cx="${x}" cy="${y - 34 * k}" rx="${26 * k}" ry="${34 * k}" fill="${c}"/>` + dot(x - 8 * k, y - 44 * k, 5 * k, 'rgba(0,0,0,.15)') + dot(x + 9 * k, y - 26 * k, 4 * k, 'rgba(0,0,0,.15)');
const GUARD = { hair: 'short', hairColor: '#3b3029', clothes: '#3b4a6b', extra: { cap: '#26314a', moustache: true }, skin: '#d9a877' };

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#6b5a35', wall2: '#8f7a4c', pattern: 'panels', mark: 'rgba(40,28,8,.25)', trim: '#3f3218', floor: '#d9cba8', floor2: '#bca97e', floorKind: 'tiles', floorMark: 'rgba(80,60,20,.25)' })}
    ${hot('door', 'gate', P.door(46, { kind: 'stone', color: '#7a8a5a', dark: '#4b5a32', frame: '#3f3218', out: 'day' }))}
    ${hot('boards', 'information boards', P.board(316, 220, 120, 100, 4, { title: 'T. REX', size: 15 }) + P.board(316, 352, 120, 100, 4, { title: 'STEGO', size: 15 }))}
    ${hot('desk', 'guard’s desk', P.desk(320, 640, 190, 104, '#8a5232', '#4b2a1a') + P.phone(290, 536, .7, '#26313a') + P.lantern(366, 536, .7))}
    ${hot('skeleton', 'skeleton', rex + P.on('skeleton', `<g transform="translate(600 562) scale(.94)">${line('M226-124q24 34 10 92', B, 11)}</g>`) + P.off('skeleton', words(838, 480, 40, '#c0392b', '?')))}
    ${hot('painting', 'painting', P.picture(710, 200, 230, 126, P.landscape('desert', 230, 126) + shape('M40 100q10-40 34-40l20-26q14-2 8 10l-10 20q24 10 44 36Z', '#5a7a4a') + shape('M150 50q20-20 34 0 14-18 30-2-16 4-28 14-16-10-36-12Z', '#7a4a3a')))}
    ${hot('eggs', 'eggs', P.table(950, 540, 190, 90, '#8a5232', '#4b2a1a') + egg(885, 450, .8, '#d9c7a0') + egg(935, 450, 1.25, '#a9b890') + egg(980, 450, .55, '#e0a98a') + egg(1022, 450, 1, '#9fb8c4'))}
    ${hot('case', 'glass case', box(1080, 330, 100, 200, '#4b3a26', 4) + box(1086, 240, 88, 96, 'rgba(190,225,235,.55)', 4, 'stroke="#e6edf2" stroke-width="4"') + P.off('case', line('M1108 312l42-42', B, 11) + dot(1104, 308, 7, B) + dot(1112, 318, 7, B) + dot(1146, 264, 7, B) + dot(1156, 273, 7, B)) + box(1100, 370, 60, 28, '#0d2c3a', 3) + words(1130, 390, 18, '#8dffdf', '????'))}
    ${hot('phoneposter', 'poster', P.board(1130, 180, 110, 110, 3, { title: 'QUIZ', size: 22, c: '#f0c25a', frame: '#7a2f1f' }))}</svg>`;

export default buildRoom({
    scene, voices: { Guard: 'm' }, rate: .88, ending: P.portrait(GUARD, '#e8dcb8'),
    start: 'The museum is quiet. A dinosaur is looking at you. It has no tail!',
    intro: 'You sat down behind the big dinosaur for five minutes… and you fell asleep. Now the museum is closed. The guard isn’t here, and the gate has a very strange lock. It only opens when the skeleton is complete!',
    words: ['dinosaur', 'skeleton', 'bone', 'tail', 'the biggest|a legnagyobb', 'the heaviest|a legnehezebb', 'million', 'plant', 'to lay|(tojást) rak', 'egg', 'to die', 'museum'],
    vocab: 'gate|kapu|GÉJT\nplant|növény|PLÁNT\nplants|növények|PLÁNTSZ\ncase|vitrin; eset|KÉJSZ\nlay|(tojást) rak|LÉJ\nlaid|(tojást) rakott|LÉJD\ngus|Gus (név)|GASZ\ndiplodocus|diplodocus (növényevő dinoszaurusz)|DIPLODÖKÖSZ\nraptor|raptor (ragadozó dinoszaurusz)|REPTÖR\nrex|T. rex: a zsarnokgyík|REKSZ\nstegosaurus|stegosaurus (hátlemezes dinoszaurusz)|SZTEGÖSZÓRÖSZ\nmary|Mary (név)|MERI\nmantell|Mantell (név)|MENTEL\nmegalosaurus|megalosaurus (dinoszaurusz)|MEGÖLÖSZÓRÖSZ\npteranodon|pteranodon (repülő őshüllő)|TERENÖDON\ntriceratops|triceratops (háromszarvú dinoszaurusz)|TRÁJSZERÖTOPSZ\n',
    items: { bone: ['tail bone', 'bone', '#e0cfa4', 'The last bone of the tail!'] },
    notes: {
        guard: { who: 'Guard', lines: ['Hello, this is Gus, the night guard.', 'I am at the doctor’s. A bone fell on my foot!', 'The missing bone is in the glass case. The code is a year.', 'Do the information boards first. Somebody mixed them up!'] },
        eggs: { lines: ['WHOSE EGGS ARE THESE?', 'The biggest egg is from the longest dinosaur, Diplodocus.', 'The smallest egg is from Raptor. It was as big as a chicken.', 'The T. rex egg is bigger than the Stegosaurus egg.'] },
        year: { who: 'Guard', cls: 'diary', lines: ['People didn’t know about dinosaurs for a long time.', 'In eighteen twenty-two Mary Mantell found some very big teeth in England.', 'Two years later the first dinosaur got its name: Megalosaurus.', 'The code is the year when it got its name.'] },
        body: { who: 'Guard', lines: ['Be careful with the tail bone!', 'Start at the head and go to the back:', 'after the head comes the neck, after the neck comes the back, and then the tail.'] },
        quiz: { who: 'Guard', lines: ['The quiz is on the gate, too.', 'Dinosaurs lived for 165 million years. People have lived here for only 300 thousand years!', 'They died 66 million years ago.'] },
    },
    things: {
        desk: [{ if: 'guard', read: 'guard' }, { play: { kind: 'pick', title: 'A message from Gus', text: 'There is a message on the phone. Listen! Where is the missing bone?', listen: 'guard', opts: [['a', 'at the doctor’s'], ['b', 'in the glass case'], ['c', 'on the guard’s foot'], ['d', 'behind the boards']], ans: 'b', bad: 'No. Listen again: “The missing bone is…”' }, set: 'guard', read: 'guard', say: 'The bone is in the glass case. But first look at the information boards.' }],
        phoneposter: [{ if: 'painting', read: 'quiz' }, { say: 'Dinosaur quiz! Every Sunday at three o’clock.' }],
        boards: [{ if: 'boards', say: 'The information boards are right now.' }, { if: '!guard', say: 'There is a lot of information about dinosaurs here.' },
            { play: { kind: 'match', title: 'The information boards', text: 'Which dinosaur is it?', pairs: [['T. rex', 'It had very short arms, but it was the most dangerous.'], ['Stegosaurus', 'It had plates on its back, and it ate plants.'], ['Diplodocus', 'It had the longest neck and tail.'], ['Pteranodon', 'It could fly over the sea and catch fish.'], ['Triceratops', 'It had three horns on its head.']], bad: 'No, that was a different animal.' }, set: 'boards', read: 'eggs', say: 'Now look at the eggs on the table.', why: 'had = volt neki, ate = evett, could = tudott, képes volt. Az állatok kihaltak, ezért végig múlt időben beszélünk róluk.' }],
        eggs: [{ if: 'eggs', read: 'year' }, { if: '!boards', say: 'Four eggs. One is very big, and one is very small.' },
            { play: { kind: 'order', title: 'The four eggs', text: 'Put the eggs in order. Start with the smallest.', opts: [['dip', 'Diplodocus'], ['rex', 'T. rex'], ['rap', 'Raptor'], ['steg', 'Stegosaurus']], ans: ['rap', 'steg', 'rex', 'dip'], bad: 'No. Which one is bigger, and which one is the biggest?' }, set: 'eggs', read: 'year', show: 'Crack! The biggest egg opens. There is a paper in it, not a baby dinosaur.', say: 'The paper is about the code.', why: 'small – smaller – the smallest, big – bigger – the biggest (dupla g!). bigger than = nagyobb, mint.' }],
        case: [{ if: 'case', say: 'The glass case is empty.' }, { if: '!eggs', say: 'The missing bone is here! But the case needs a code.' }, { play: { kind: 'code', title: 'The glass case', text: 'Which year was it?', ans: '1824', bad: 'No. Eighteen twenty-two… and then two years later.' }, set: 'case', give: 'bone', read: 'body', show: 'The case opens. The bone is heavy!', say: 'Take the bone to the skeleton.', why: 'eighteen twenty-two = 1822. two years later = két évvel később, tehát 1824.' }],
        skeleton: [{ if: 'skeleton', say: 'It’s perfect! It is twelve metres long.' }, { if: '!has:bone', say: 'One bone is missing from the skeleton.' },
            { play: { kind: 'place', title: 'The skeleton', text: 'The labels fell down, too. Put them back! Go from left to right.', cols: 2, slots: [['1. It has teeth in it.', 'the head'], ['2. The head is on it.', 'the neck'], ['3. It is in the middle.', 'the back'], ['4. The new bone is here.', 'the tail']], extra: ['the wing'], bad: 'No. Did a T. rex have wings? Read Gus’s note.' }, set: 'skeleton', drop: 'bone', show: 'The skeleton is complete! A light goes on above the painting.', say: 'Look at the painting.' }],
        painting: [{ if: 'painting', read: 'quiz' }, { if: '!skeleton', say: 'A painting of a hot place with dinosaurs.' },
            { play: { kind: 'gaps', title: 'Children’s questions', text: 'Children wrote questions on a paper behind the painting. Complete them.', lines: ['What {did|do|was} dinosaurs eat?', '{Were|Did|Are} they all dangerous?', 'Where did they {live|lived|living}?', 'Why did they {die|died|dead}?', 'How long {was|did|were} the biggest one?'], bad: 'DID comes with a verb: did they live. WAS and WERE come with adjectives.' }, set: 'painting', read: 'quiz', show: 'All the questions are right. On the other side of the paper there are some numbers.', say: 'Now you are ready for the gate.', why: 'Did they live…? Ha van ige a kérdésben, did + alapalak kell. Ha tulajdonságot kérdezel (long, dangerous): was / were.' }],
        door: [{ if: '!painting', say: 'The stone gate says: “Come back when you know everything about us.”' }, { play: { kind: 'dials', title: 'The last quiz', text: 'Turn the stones to the right numbers.', rows: [['Dinosaurs lived for…', ['66 thousand years', '165 million years', '300 thousand years'], 1], ['They died…', ['300 years ago', '165 thousand years ago', '66 million years ago'], 2], ['People have lived here for…', ['300 thousand years', '66 million years', '165 years'], 0]], btn: 'Open the gate', bad: 'The gate doesn’t move. Look at the numbers in your notebook.' }, set: 'door', leave: 'The gate opens. Did the dinosaur just smile at you?' }],
    },
    steps: [
        ['guard', 'desk', 'Az őr üzenetet hagyott a telefonon.', 'The missing bone = a hiányzó csont, glass case = üvegvitrin.', 'in the glass case'],
        ['boards', 'boards', 'Összekeveredtek az információs táblák.', 'arms = karok, plates = lemezek, neck = nyak, horns = szarvak, fly = repül.', 'T. rex: short arms; Stegosaurus: plates; Diplodocus: longest; Pteranodon: fly; Triceratops: three horns'],
        ['eggs', 'eggs', 'Négy tojás van az asztalon. Melyik mekkora?', 'the smallest = a legkisebb, bigger than = nagyobb, mint, the biggest = a legnagyobb.', 'Raptor, Stegosaurus, T. rex, Diplodocus'],
        ['case', 'case', 'A vitrin kódja egy évszám.', 'eighteen twenty-two = 1822, two years later = két évvel később.', '1824'],
        ['skeleton', 'skeleton', 'Vidd a csontot a csontvázhoz!', 'Balról jobbra: fej (head), nyak (neck), hát (back), farok (tail). Szárnya (wing) nem volt.', 'head, neck, back, tail'],
        ['painting', 'painting', 'A festmény mögött kérdések vannak.', 'Ha van ige: did + alapalak. Ha melléknév: was / were.', 'did, Were, live, die, was'],
        ['door', 'door', 'Jöhet a kapu utolsó kérdése.', 'A számokat a jegyzetedben találod: lived for = ennyi ideig éltek, ago = ennyivel ezelőtt.', '165 million, 66 million years ago, 300 thousand'],
    ],
});
