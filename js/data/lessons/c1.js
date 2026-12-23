// Vezetett kepernyok a C1 leckekhez. A sorszamok a js/data/talks_c1.js soraira mutatnak.
import { S, Q, O } from './kit.js';

export const C1B = {
    pastmod: {
        screens: [
            S(0, 1, 'Kellett volna: már késő', 'A volna azt mondja: elmúlt, és nem így történt. Angolul ezt a have mondja.'),
            Q('Szólnod kellett volna.', 'You ___ me.', ['should have told', 'should told', 'must told'], 'Igen: should + have + 3. alak.', 'Kell a have és a 3. alak: should have told.'),
            S(2, 3, 'shouldn’t have, could have', 'Mindig az ellenkezője történt. Shouldn’t have said: mégis kimondtam. Could have won: mégsem nyertünk.'),
            Q('Nyerhettünk volna.', 'We ___.', ['could have won', 'could won', 'can have won'], 'Pontosan: could have won.', 'Lehetett volna = could + have + won.'),
            S(4, 4, 'needn’t have: fölösleges volt', 'Megcsináltad, pedig nem kellett volna.'),
            O('Rakd össze: Fölösleges volt várnod.', 'You needn’t have waited.', ['to'], 'Szuper!', 'You needn’t have waited.'),
        ],
        crib: [['Kellett volna', 'You *should have told* me.'], ['Nem kellett volna', 'I *shouldn’t have said* that.'], ['-hattunk volna', 'We *could have won*.'], ['Fölösleges volt', 'You *needn’t have waited*.'], ['Vigyázz', '~You should told me~ → You should have told me']],
    },
    participle: {
        screens: [
            S(0, 1, 'Ne mondd kétszer, hogy én', 'Hazafelé sétálva találkoztam Annával. Az angolban ez az -ing alak.'),
            Q('Hazafelé sétálva találkoztam Annával.', '___ home, I met Anna.', ['Walking', 'Walked', 'Walk'], 'Igen: Walking home…', 'Közben történt, ezért -ing: Walking home…'),
            S(2, 2, 'Előbb az egyik: Having finished', 'Ha az egyik már kész, mire jön a másik: having + 3. alak.'),
            Q('Miután befejezte a munkát, hazament.', '___ the work, he went home.', ['Having finished', 'Having finish', 'Have finished'], 'Pontosan.', 'Having + 3. alak: Having finished.'),
            S(3, 3, 'Vele csinálták: Built in 1900', 'A ház nem épít, őt építették. Ilyenkor csak a 3. alak kell.'),
            S(4, 4, 'Vigyázz: ki sétál?', 'A két félmondatnak ugyanaz az alanya, különben az eső sétál haza.'),
            Q('Melyik a helyes?', '', ['Walking home, I got wet.', 'Walking home, it started to rain.'], 'Igen: én sétáltam, és én áztam el.', 'Az eső nem sétál haza! Helyesen: Walking home, I got wet.'),
        ],
        crib: [['Közben, vagy mert', '*Walking* home, I met Anna.|*Feeling* tired, she went to bed.'], ['Miután', '*Having finished*, he went home.'], ['Vele csinálták', '*Built* in 1900, the house needs repairs.'], ['Tagadás', '*Not knowing* what to do, I called her.'], ['Szabály', 'A két félmondat alanya ugyanaz.']],
    },
    saidto: {
        screens: [
            S(0, 1, 'Azt mondják róla…', 'Nem fontos, ki mondja. It is said that he is rich.'),
            S(2, 2, 'He is said to be rich', 'Ő kerül előre, és a that helyett to jön.'),
            Q('Állítólag gazdag.', 'He is said ___ rich.', ['to be', 'that he is', 'being'], 'Igen: is said to be.', 'Ha ő van elöl, to jön: He is said to be rich.'),
            S(3, 3, 'Ha már megtörtént: to have', 'to be: most. to have been: régen.'),
            Q('Úgy vélik, hogy a tolvajok elmenekültek.', 'The thieves are believed ___.', ['to have escaped', 'to escaped', 'that escaped'], 'Pontosan: már megtörtént.', 'Már megtörtént: to have + 3. alak.'),
            S(4, 4, 'believed, thought, known, expected', 'Mind ugyanígy működik. A hírekben ezt hallod a legtöbbet.'),
            O('Rakd össze: Állítólag Rómában él.', 'He is said to live in Rome.', ['that'], 'Szuper!', 'He is said to live in Rome.'),
        ],
        crib: [['Két út', '*It is said that* he is rich.|He *is said to be* rich.'], ['Már megtörtént', 'He is said *to have lived* in Rome.'], ['Ugyanígy', 'is believed to|is thought to|is known to|is expected to'], ['Vigyázz', '~He is said that he is rich~ → He is said to be rich']],
    },
    subj: {
        screens: [
            S(0, 1, 'Azt javaslom, hogy menjen', 'Magyarul: menjen, nem megy. Angolul: go, nem goes. Csupasz alapalak.'),
            Q('Azt javaslom, hogy menjen haza.', 'I suggest that he ___ home.', ['go', 'to go', 'going'], 'Igen: he go, s nélkül.', 'Csupasz alapalak: I suggest that he go home.'),
            S(2, 2, 'she be present', 'A be is csupasz marad: nem is, nem was.'),
            Q('Ragaszkodtak hozzá, hogy jelen legyen.', 'They insisted that she ___ present.', ['be', 'being', 'to be'], 'Pontosan.', 'insist that + ki + alapalak: she be present.'),
            S(3, 4, 'It’s time we went', 'Itt a képzelet egy lépést hátralép: went, didn’t. Pedig mostról van szó!'),
            Q('Ideje, hogy hazamenjünk.', 'It’s time we ___ home.', ['went', 'will go', 'going'], 'Igen: went, pedig most van.', 'it’s time után múlt idejű alak: went.'),
            O('Rakd össze: Jobban szeretném, ha nem mondanád el.', 'I’d rather you didn’t tell anyone.', ['don’t'], 'Szuper!', 'I’d rather you didn’t tell anyone.'),
        ],
        crib: [['Javaslat, követelés', 'I suggest that he *go* home.|They insisted that she *be* present.'], ['Brit változat', 'I suggest that he *should go*.'], ['Ideje', 'It’s time we *went* home.'], ['Jobban szeretném', 'I’d rather you *didn’t tell* anyone.'], ['Vigyázz', '~I suggest you to go~ → I suggest that you go']],
    },
    invif: {
        screens: [
            S(0, 1, 'Tudtam volna, szóltam volna', 'Magyarul is elhagyod a ha szót. Angolul ilyenkor a segítő előreugrik.'),
            Q('Ha tudtam volna, eljöttem volna.', '___, I would have come.', ['Had I known', 'If had I known', 'Had known I'], 'Igen: Had I known.', 'Az if eltűnik, a Had előreugrik: Had I known.'),
            S(2, 3, 'Were I you, Should you need', 'Csak három szó tudja ezt: Had, Were, Should.'),
            Q('Ha bármi kérdése van, hívjon!', '___ you have any questions, call us.', ['Should', 'Would', 'Had'], 'Pontosan: udvarias, hivatalos.', 'Ha esetleg… = Should you have…'),
            S(4, 4, 'A not nem olvad össze', 'Had I not seen it. Nem: Hadn’t I seen it.'),
            O('Rakd össze: Ha nem esett volna, nyertünk volna.', 'Had it not rained, we would have won.', ['if'], 'Szuper!', 'Had it not rained, we would have won.'),
        ],
        crib: [['Elmúlt', '*Had I known*, I would have come.'], ['Képzelet', '*Were I* you, I would accept.'], ['Udvarias', '*Should you need* help, call me.'], ['Ha nincs…', '*Had it not been for* you, …'], ['Vigyázz', '~Hadn’t I seen it~ → Had I not seen it']],
    },
    contrast: {
        screens: [
            S(0, 1, 'Mi jön utána?', 'although + egész mondat. despite + csak egy dolog.'),
            Q('Az eső ellenére kimentünk.', '___ the rain, we went out.', ['Despite', 'Although', 'Despite of'], 'Igen: the rain csak egy dolog.', 'the rain nem mondat, ezért Despite. Of nem kell utána!'),
            S(2, 2, 'despite + -ing', 'Cselekvés is jöhet, de csak -ing alakban: despite feeling ill.'),
            Q('Bár késő volt, maradt.', '___ it was late, he stayed.', ['Although', 'Despite', 'In spite of'], 'Pontosan: it was late egész mondat.', 'it was late mondat, ezért Although.'),
            S(3, 4, 'whereas, provided that, unless', 'whereas: míg. provided that: feltéve, hogy. unless: hacsak nem, ez már tagad!'),
            Q('Ha nem sietsz, elkésel.', 'Unless you ___, you’ll be late.', ['hurry', 'don’t hurry', 'will hurry'], 'Igen: az unless már tagad.', 'Az unless már tagad, még egy don’t nem kell.'),
            O('Rakd össze: Az eső ellenére kimentünk.', 'We went out in spite of the rain.', ['despite'], 'Szuper!', 'We went out in spite of the rain.'),
        ],
        crib: [['+ mondat', '*although* it rained|*whereas* he likes tea'], ['+ főnév, -ing', '*despite* the rain|*in spite of* the rain|*despite feeling* ill'], ['Feltétel', '*provided that* you are back|*unless* you hurry|*in case* it rains'], ['Vigyázz', '~despite of~ → despite']],
    },
    nominal: {
        screens: [
            S(0, 1, 'Dönt, döntés', 'Baráti: they decided. Hivatalos: their decision.'),
            Q('A döntés nem volt könnyű.', 'The ___ was not easy.', ['decision', 'decide', 'deciding'], 'Igen: decide, decision.', 'dönt = decide, döntés = decision.'),
            S(2, 2, 'A végződést meg kell tanulni', 'arrive, arrival. refuse, refusal. improve, improvement. grow, growth.'),
            Q('Meglepett, hogy nem akart segíteni.', 'His ___ to help surprised me.', ['refusal', 'refuse', 'refusement'], 'Pontosan.', 'refuse → refusal.'),
            S(3, 3, 'quickly → quick', 'Főnév mellé melléknév kell: a quick rise in prices.'),
            O('Rakd össze: Az árak gyors emelkedése.', 'The rapid rise in prices', ['rapidly'], 'Szuper!', 'The rapid rise in prices'),
            S(4, 4, 'Csak írásban, módjával', 'Bekezdésenként egy-kettő elég.'),
        ],
        crib: [['-sion, -tion', 'decide → *decision*|reduce → *reduction*'], ['-al', 'arrive → *arrival*|refuse → *refusal*'], ['-ment', 'improve → *improvement*|develop → *development*'], ['Más', 'grow → *growth*|fail → *failure*|know → *knowledge*'], ['Melléknév', 'prices rose rapidly → a *rapid* rise in prices']],
    },
};
