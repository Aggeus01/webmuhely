// Magyar tükör: minden nyelvtani leckéhez megmutatja, hogyan mondjuk ugyanezt magyarul, miben más az angol,
// és mi lesz, ha szóról szóra fordítunk (tükörfordítás). Saját anyag.
// pairs: [magyar mondat, szó szerinti (hibás) fordítás, helyes angol, rövid magyarázat]

export const MIRROR = {
    'g-word-order': {
        hu: 'A magyarban a szórend szabad: a hangsúlyos rész kerül az ige elé („Kávét iszom”, „Iszom kávét”, „Én iszom kávét”).',
        en: 'Az angolban a szórend jelenti a mondat értelmét: alany, ige, tárgy, aztán hely és idő. A hangsúlyt a hanglejtés vagy külön szerkezet adja.',
        pairs: [
            ['Minden nap kávét iszom.', 'Every day coffee I drink.', 'I drink coffee every day.', 'Alany + ige + tárgy, az idő a végére (vagy a legelejére).'],
            ['Holnap a barátommal moziba megyünk.', 'Tomorrow with my friend to the cinema we go.', "I'm going to the cinema with my friend tomorrow.", 'Az alany és az ige mindig együtt áll az elején.'],
            ['Nem szeretem a halat.', 'Not I like the fish.', "I don't like fish.", 'A tagadáshoz segédige kell: don\'t / doesn\'t.'],
        ],
    },
    'g-to-be': {
        hu: 'Magyarul jelen időben harmadik személyben elhagyjuk a „van” igét: „Péter orvos.”, „A ház nagy.”',
        en: 'Az angolban mindig kell ige a mondatba, ezért a „to be” sosem maradhat el: Peter is a doctor.',
        pairs: [
            ['Péter orvos.', 'Peter doctor.', 'Peter is a doctor.', 'Kell az „is”, és foglalkozás elé „a / an”.'],
            ['Fáradt vagyok.', 'I tired.', "I'm tired.", 'Melléknév előtt is kell a to be.'],
            ['Hány éves vagy?', 'How many years do you have?', 'How old are you?', 'A korunkat a to be-vel mondjuk, nem a have-vel.'],
        ],
    },
    'g-this-possessive': {
        hu: 'Magyarul a birtokot raggal jelöljük (könyvem, Anna könyve), és a birtokos névmás el is maradhat.',
        en: 'Az angolban a birtokos névmás a főnév elé kerül (my book), az élő birtokos pedig ’s-t kap (Anna\'s book). Testrészeknél is kötelező a névmás.',
        pairs: [
            ['Anna könyve az asztalon van.', 'The book of Anna is on the table.', "Anna's book is on the table.", 'Embernél ’s a természetes.'],
            ['Fáj a fejem.', 'Hurts the head.', 'My head hurts. / I have a headache.', 'Testrésznél kell a my.'],
            ['Ez az én autóm, az ott a tiéd.', 'This is the my car, that there is the yours.', 'This is my car, and that one is yours.', 'Névelő és birtokos névmás nem állhat együtt.'],
        ],
    },
    'g-have-got': {
        hu: 'Magyarul a birtoklást a „van valamim” szerkezettel mondjuk: „Van egy kutyám.”',
        en: 'Az angol a birtokost teszi alanynak: I have (got) a dog. A „there is” helyhez kötött létezést jelent, nem birtoklást.',
        pairs: [
            ['Van egy kutyám.', 'There is a dog of mine. / Is a dog to me.', "I have a dog. / I've got a dog.", 'Birtoklás = have (got).'],
            ['Nincs időm.', "Isn't time to me.", "I don't have time. / I haven't got time.", 'Tagadásnál is have.'],
            ['Van testvéred?', 'Is there your sibling?', 'Do you have any brothers or sisters?', 'Kérdés: Do you have…? / Have you got…?'],
        ],
    },
    'g-prepositions-time-place': {
        hu: 'Magyarul ragokkal mondjuk a helyet és az időt: -ban, -ben, -on, -kor, -én.',
        en: 'Az angol elöljárószót tesz a szó elé: at (pont), on (nap, felület), in (hónap, év, belül). A ragot nem lehet egy az egyben megfeleltetni.',
        pairs: [
            ['Hétfőn találkozunk.', 'We meet in Monday.', 'We are meeting on Monday.', 'Napok előtt on.'],
            ['Hat órakor kezdődik.', 'It starts in six hours.', 'It starts at six.', 'Pontos idő előtt at. (in six hours = hat óra múlva)'],
            ['A buszon ülök.', 'I sit in the bus.', "I'm sitting on the bus.", 'Járműveknél, amin állni lehet: on the bus / train.'],
        ],
    },
    'g-articles': {
        hu: 'Magyarul általános dolgokról is névelővel beszélünk: „A kutyák hűségesek.”, „Szeretem a zenét.”',
        en: 'Az angolban általánosságban nincs névelő (Dogs are loyal. I love music.), a „the” csak konkrét, ismert dologra mutat.',
        pairs: [
            ['Szeretem a zenét.', 'I love the music.', 'I love music.', 'Általában beszélsz róla: nincs the.'],
            ['Az élet szép.', 'The life is beautiful.', 'Life is beautiful.', 'Elvont főnév általános értelemben: névelő nélkül.'],
            ['Tanár vagyok.', 'I am teacher.', 'I am a teacher.', 'Foglalkozás előtt kell az a / an.'],
        ],
    },
    'g-present-simple': {
        hu: 'Magyarul egyetlen jelen idő van, és az ige ragja mutatja a személyt (dolgozom, dolgozik).',
        en: 'Az angolban a szokásos, ismétlődő dolgokra a present simple kell, harmadik személyben -s-sel (he works), kérdésben és tagadásban do / does segédigével.',
        pairs: [
            ['Ő Londonban dolgozik.', 'He work in London.', 'He works in London.', 'He / she / it után -s.'],
            ['Hol laksz?', 'Where you live?', 'Where do you live?', 'Kérdéshez do kell.'],
            ['Nem eszik húst.', "She not eats meat.", "She doesn't eat meat.", 'doesn\'t után alapalak, -s nélkül.'],
        ],
    },
    'g-some-any': {
        hu: 'Magyarul a „valami, valamennyi, néhány, semmi” szavak sokszor el is maradnak: „Van tej?”',
        en: 'Az angolban állításban some, kérdésben és tagadásban általában any áll, megszámlálhatatlan főnév előtt is.',
        pairs: [
            ['Van tej a hűtőben?', 'Is milk in the fridge?', 'Is there any milk in the fridge?', 'Kérdésben any, és kell a there is.'],
            ['Nincs pénzem.', 'I have no any money.', "I don't have any money. / I have no money.", 'Vagy not … any, vagy no, a kettő együtt nem.'],
            ['Kérsz egy kis kávét?', 'Do you want a little coffee?', 'Would you like some coffee?', 'Kínálásnál kérdésben is some.'],
        ],
    },
    'g-can-imperative': {
        hu: 'Magyarul a „tud” és a „-hat, -het” ugyanazt fedi, a felszólítást pedig raggal jelöljük (gyere, üljetek le).',
        en: 'Az angolban a can után alapalak jön (to nélkül), a felszólítás pedig maga az alapige: Come here! Sit down, please.',
        pairs: [
            ['Tudok úszni.', 'I can to swim.', 'I can swim.', 'can után nincs to.'],
            ['Bejöhetek?', 'Can I to come in?', 'Can I come in?', 'Engedélykérés: Can / Could I…?'],
            ['Ne nyúlj hozzá!', 'Not touch it!', "Don't touch it!", 'Tiltás: Don\'t + ige.'],
        ],
    },
    'g-linking': {
        hu: 'Magyarul a kötőszavak előtt mindig vessző áll („…, mert…”, „…, hogy…”), és a „hogy” szinte mindig ott van.',
        en: 'Az angolban a because, that és a hasonlók előtt általában nincs vessző, a „that” sokszor el is maradhat.',
        pairs: [
            ['Azt hiszem, hogy igaza van.', 'I think, that he has right.', "I think (that) he's right.", 'Nincs vessző, és „igaza van” = be right.'],
            ['Otthon maradtam, mert beteg voltam.', 'I stayed at home, because I was ill.', 'I stayed at home because I was ill.', 'because előtt nincs vessző.'],
            ['Bár fáradt volt, mégis eljött.', 'Although he was tired, but he came.', 'Although he was tired, he came.', 'although és but nem állhat együtt.'],
        ],
    },
    'g-must-have-to': {
        hu: 'Magyarul a „kell” személytelen: „Ma dolgoznom kell.” A „nem kell” és a „nem szabad” két külön dolog.',
        en: 'Az angolban az alany a kötelezett: I must / I have to work today. A mustn\'t tiltás (nem szabad), a don\'t have to azt jelenti, hogy nem kötelező.',
        pairs: [
            ['Ma dolgoznom kell.', 'Today must I work.', 'I have to work today.', 'Az alany elöl áll.'],
            ['Nem kell sietned.', "You mustn't hurry.", "You don't have to hurry.", 'Nem kell = don\'t have to.'],
            ['Itt nem szabad dohányozni.', "Here don't have to smoke.", "You mustn't smoke here.", 'Nem szabad = mustn\'t.'],
        ],
    },
    'g-comparison': {
        hu: 'Magyarul minden melléknév raggal fokozható: nagyobb, legnagyobb, érdekesebb, legérdekesebb.',
        en: 'Az angolban a rövid melléknevek -er / -est végződést kapnak, a hosszabbak more / most-ot. A „mint” = than.',
        pairs: [
            ['Ez a film érdekesebb, mint az.', 'This film is interestinger as that.', 'This film is more interesting than that one.', 'Hosszú melléknév: more, és a „mint” = than.'],
            ['Ő a legjobb a csapatban.', 'He is the most good in the team.', "He's the best in the team.", 'good – better – best rendhagyó.'],
            ['Egyre melegebb van.', 'It is more and more warm.', "It's getting warmer and warmer.", 'Rövid melléknévnél: warmer and warmer.'],
        ],
    },
    'g-present-continuous': {
        hu: 'Magyarul nincs folyamatos igeidő: „Most olvasok.” és „Minden nap olvasok.” ugyanazzal az igealakkal megy.',
        en: 'Az angol külön alakot használ arra, ami éppen most vagy ideiglenesen történik: I\'m reading now.',
        pairs: [
            ['Most éppen főzök.', 'Now I cook.', "I'm cooking right now.", 'Most zajlik: am / is / are + -ing.'],
            ['Mit csinálsz?', 'What do you do?', 'What are you doing?', 'What do you do? = Mi a foglalkozásod?'],
            ['Holnap Bécsbe utazom.', 'Tomorrow I travel to Vienna.', "I'm travelling to Vienna tomorrow.", 'Megbeszélt jövőbeli terv: present continuous.'],
        ],
    },
    'g-past-simple': {
        hu: 'Magyarul egy múlt idő van (-t, -tt), és a „tegnap”, „tavaly” mellett is ugyanaz.',
        en: 'Az angolban lezárt múltbeli időpontnál a past simple kell, a kérdés és a tagadás did-del megy, utána alapalak.',
        pairs: [
            ['Tegnap moziba mentem.', 'Yesterday I goed to cinema.', 'I went to the cinema yesterday.', 'go – went rendhagyó.'],
            ['Nem láttam őt.', "I didn't saw him.", "I didn't see him.", 'didn\'t után alapalak.'],
            ['Mikor érkeztél?', 'When you arrived?', 'When did you arrive?', 'Kérdésben did + alapalak.'],
        ],
    },
    'g-future': {
        hu: 'Magyarul a jövőt legtöbbször jelen idővel mondjuk: „Holnap megyek.” A „fog” ritkább.',
        en: 'Az angolban a jövőt jelölni kell: will (döntés most, jóslás), going to (terv), present continuous (megbeszélt program).',
        pairs: [
            ['Holnap felhívlak.', 'Tomorrow I call you.', "I'll call you tomorrow.", 'Ígéret, most döntöm el: will.'],
            ['Jövőre Angliába költözünk.', 'Next year we move to England.', "We're going to move to England next year.", 'Eldöntött terv: going to.'],
            ['Ha esni fog, otthon maradok.', 'If it will rain, I stay at home.', "If it rains, I'll stay at home.", 'Az if-es tagmondatban nincs will.'],
        ],
    },
    'g-to-for': {
        hu: 'Magyarul a „-nak, -nek” és a „-ért” ragokat sokféle jelentésben használjuk.',
        en: 'Az angolban a to irányt, címzettet jelöl (give it to her), a for célt, valaki javára (a gift for you, I did it for you).',
        pairs: [
            ['Ezt neked vettem.', 'I bought this to you.', 'I bought this for you.', 'Valaki javára: for.'],
            ['Add oda Annának!', 'Give it for Anna!', 'Give it to Anna.', 'Átadás, irány: to.'],
            ['Kenyérért mentem a boltba.', 'I went to the shop to bread.', 'I went to the shop for some bread. / to buy bread.', 'Cél: for + főnév vagy to + ige.'],
        ],
    },
    'g-relative': {
        hu: 'Magyarul a vonatkozó névmás mindig kitehető és vesszővel választjuk el: „A fiú, aki ott áll, …”',
        en: 'Az angolban emberre who, dologra which / that, és ha a mondat nélküle is egyértelmű, nincs vessző (defining).',
        pairs: [
            ['A fiú, aki ott áll, a bátyám.', 'The boy, which stands there, is my brother.', 'The boy who is standing there is my brother.', 'Emberre who, és nincs vessző.'],
            ['Ez az a könyv, amit olvasok.', 'This is the book what I read.', "This is the book (that / which) I'm reading.", 'A „what” itt hiba: that / which, vagy el is maradhat.'],
            ['Késett, ami idegesített.', 'He was late, what annoyed me.', 'He was late, which annoyed me.', 'Az egész előző mondatra: , which.'],
        ],
    },
    'g-gerund-infinitive': {
        hu: 'Magyarul az ige után főnévi igenév áll: „Szeretek úszni”, „Abbahagytam a dohányzást.”',
        en: 'Az angolban az ige dönti el, mi jön utána: enjoy / stop / avoid + -ing, want / decide / hope + to.',
        pairs: [
            ['Élvezem az olvasást.', 'I enjoy to read.', 'I enjoy reading.', 'enjoy + -ing.'],
            ['Úgy döntöttem, hogy maradok.', 'I decided staying.', 'I decided to stay.', 'decide + to.'],
            ['Várom, hogy lássalak.', 'I look forward to see you.', 'I look forward to seeing you.', 'Itt a to elöljárószó, ezért -ing.'],
        ],
    },
    'g-do-make': {
        hu: 'Magyarul a „csinál” mindkettőt lefedi: csinálok házit, csinálok vacsorát, csinálok hibát.',
        en: 'Az angolban a do inkább tevékenység, munka (do homework), a make létrehozás, eredmény (make dinner, make a mistake).',
        pairs: [
            ['Hibát csináltam.', 'I did a mistake.', 'I made a mistake.', 'mistake: make.'],
            ['Megcsinálod a házit?', 'Will you make your homework?', 'Will you do your homework?', 'homework: do.'],
            ['Döntést kell hoznom.', 'I must bring a decision.', 'I have to make a decision.', 'Döntést „hozni” = make a decision.'],
        ],
    },
    'g-used-to': {
        hu: 'Magyarul a „régen …-t” vagy a „szokott” szóval mondjuk: „Régen dohányoztam.”',
        en: 'Az angolban a used to + ige a régi, már nem élő szokás. A be used to + -ing azt jelenti, hogy hozzászoktam valamihez.',
        pairs: [
            ['Régen dohányoztam.', 'Before I smoked.', 'I used to smoke.', 'Megszűnt szokás: used to.'],
            ['Hozzászoktam a korai keléshez.', 'I used to get up early.', "I'm used to getting up early.", 'Hozzászokás: be used to + -ing.'],
            ['Nem szoktam reggelizni.', "I didn't use to breakfast.", "I don't usually have breakfast.", 'Jelenlegi szokás: usually + present simple.'],
        ],
    },
    'g-conditionals': {
        hu: 'Magyarul a feltételes mód (-na, -ne) mindkét tagmondatba bekerül: „Ha gazdag lennék, vennék egy házat.”',
        en: 'Az angolban a „ha” után múlt idő áll, a would csak a másik tagmondatba kerül: If I were rich, I would buy a house.',
        pairs: [
            ['Ha gazdag lennék, vennék egy házat.', 'If I would be rich, I would buy a house.', 'If I were rich, I would buy a house.', 'if után nincs would.'],
            ['Ha tudtam volna, szóltam volna.', 'If I would have known, I would have told.', "If I had known, I would have told you.", 'Múltbeli feltétel: had + 3. alak (known, nem know).'],
            ['Ha esik, otthon maradok.', 'If it will rain, I stay home.', "If it rains, I'll stay at home.", 'Valós feltétel: if + jelen, will a másikban.'],
        ],
    },
    'g-present-perfect': {
        hu: 'Magyarul nincs külön alak: „Már láttam ezt a filmet.” és „Tegnap láttam a filmet.” ugyanúgy múlt idő.',
        en: 'Az angolban ha az idő nincs megmondva, vagy a hatás a jelenben is tart, present perfect kell. Konkrét múltbeli időpontnál past simple.',
        pairs: [
            ['Már láttam ezt a filmet.', 'I already saw this film.', "I've already seen this film.", 'Nincs időpont, élmény: have + 3. alak.'],
            ['Öt éve lakom itt.', 'I live here since five years.', "I've lived here for five years.", 'Ami ma is tart: present perfect + for.'],
            ['Voltál már Londonban?', 'Were you already in London?', 'Have you ever been to London?', 'Élet során: Have you ever…?'],
        ],
    },
    'g-modals-probability': {
        hu: 'Magyarul a valószínűséget szavakkal fejezzük ki: „biztos otthon van”, „lehet, hogy elfelejtette”.',
        en: 'Az angolban módbeli segédigékkel: must (biztos), might / may / could (lehet), can\'t (kizárt). Múltra: must have done.',
        pairs: [
            ['Biztos otthon van.', 'Sure he is at home.', 'He must be at home.', 'Erős feltételezés: must be.'],
            ['Lehet, hogy elfelejtette.', 'Can be that he forgot.', 'He might have forgotten.', 'Múltbeli lehetőség: might have + 3. alak.'],
            ['Az nem lehet, hogy ő volt.', "It can't be that it was him.", "It can't have been him.", 'Kizárt: can\'t have been.'],
        ],
    },
    'g-passive': {
        hu: 'Magyarul a szenvedő szerkezet ritka, inkább többes szám 3. személyt használunk: „A házat 1900-ban építették.”',
        en: 'Az angolban, ha a cselekvő nem fontos, szenvedő szerkezetet használunk: The house was built in 1900.',
        pairs: [
            ['A házat 1900-ban építették.', 'They built the house in 1900. (ritkán hiba, de nem természetes)', 'The house was built in 1900.', 'Ha nem fontos, ki: be + 3. alak.'],
            ['Azt mondják, hogy gazdag.', 'They say that he is rich.', 'He is said to be rich.', 'Választékos: be said to.'],
            ['Megjavíttattam az autómat.', 'I repaired my car. (pedig a szerelő javította)', 'I had my car repaired.', 'Mással csináltatni: have something done.'],
        ],
    },
    'g-reported-speech': {
        hu: 'Magyarul a függő beszédben nem változik az igeidő: „Azt mondta, hogy fáradt.”',
        en: 'Az angolban múlt idejű bevezető után az igeidő általában egyet „hátralép”: She said she was tired.',
        pairs: [
            ['Azt mondta, hogy fáradt.', 'She said that she is tired.', 'She said (that) she was tired.', 'is → was.'],
            ['Megkérdezte, hol lakom.', 'He asked where do I live.', 'He asked where I lived.', 'Függő kérdésben kijelentő szórend.'],
            ['Azt mondta, hogy holnap jön.', 'He said he comes tomorrow.', 'He said he would come the next day.', 'will → would, tomorrow → the next day.'],
        ],
    },
    'g-inversion': {
        hu: 'Magyarul a nyomatékot a szórend szabadsága adja: „Soha nem láttam ilyet!”',
        en: 'Az angolban a tagadó jelentésű szó a mondat elején fordított (kérdő) szórendet kér: Never have I seen anything like it.',
        pairs: [
            ['Soha nem láttam ilyet!', 'Never I have seen such!', 'Never have I seen anything like it!', 'Never + segédige + alany.'],
            ['Alig értem haza, máris csörgött a telefon.', 'Hardly I got home, the phone rang.', 'Hardly had I got home when the phone rang.', 'Hardly had I … when.'],
            ['Nemcsak okos, hanem kedves is.', 'Not only she is clever, but kind.', 'Not only is she clever, but she is also kind.', 'Not only + is she.'],
        ],
    },
    'g-letter-mistakes': {
        hu: 'Magyar levélben a megszólítás után felkiáltójel vagy vessző jön, és a mondatokat gyakran „Szeretném…”-mel kezdjük.',
        en: 'Az angol levél formulái kötöttek: Dear Sir or Madam, → Yours faithfully; Dear Mr Smith, → Yours sincerely. Nincs felkiáltójel.',
        pairs: [
            ['Tisztelt Hölgyem/Uram!', 'Respected Sir/Madam!', 'Dear Sir or Madam,', 'Vessző, nem felkiáltójel.'],
            ['Várom mielőbbi válaszát.', 'I wait your fast answer.', 'I look forward to hearing from you.', 'Kötött zárómondat.'],
            ['Tisztelettel:', 'Your faithfully,', 'Yours faithfully,', 'YourS, a végén s-sel.'],
        ],
    },
};
