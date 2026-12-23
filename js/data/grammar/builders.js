// Uj leckek (sajat szoveg): there is, tobbes szam, melleknev vagy hatarozo, utokerdes, En is / En sem.
const T = (...rows) => `<table class="table table-sm">${rows.map(([en, hu]) => `<tr><td class="lp-en">${en}</td><td>${hu}</td></tr>`).join('')}</table>`;
const Fl = (q, ...a) => ({ type: 'fill', q, a }), Co = (a, ...w) => ({ type: 'choice', q: 'Melyik a helyes?', options: [a, ...w], a }), Od = (q, a) => ({ type: 'order', q: 'Rakd sorba: ' + q, a: [a] });

export const BUILDERS = [
{
    id: 'g-there-is', level: 'A1', icon: 'fa-location-dot', tag: 'there is',
    title: 'there is / there are', sub: 'Van egy bank az utcában: így mutatod meg, mi hol van',
    html: `
<p>Magyarul azt mondod: <b>van egy bank ebben az utcában</b>. Angolul ilyenkor a mondat elejére a <span class="lp-en">there</span> kerül. Nem fordítjuk le, csak azt jelzi: most mondom, mi van ott.</p>
<p class="lp-tip"><b>there is</b> + egy dolog &nbsp; · &nbsp; <b>there are</b> + több dolog</p>
${T(['There <b>is</b> a bank in this street.', 'Van egy bank ebben az utcában.'], ['There <b>are</b> two chairs in the kitchen.', 'Két szék van a konyhában.'], ['There <b>is</b> some milk in the fridge.', 'Van tej a hűtőben. (Amit nem számolunk, az egyes szám.)'])}
<h4>Tagadás és kérdés</h4>
${T(["There <b>isn't</b> a lift.", 'Nincs lift.'], ["There <b>aren't</b> any shops here.", 'Itt nincsenek boltok.'], ['<b>Is there</b> a bank near here?', 'Van a közelben bank?'], ['<b>Are there</b> any questions?', 'Van kérdés?'])}
<h4>Múlt és jövő</h4>
<p>Csak a be cserélődik, mint mindig.</p>
${T(['There <b>was</b> a party yesterday.', 'Tegnap buli volt.'], ['There <b>were</b> many people.', 'Sokan voltak.'], ['There <b>will be</b> a storm.', 'Vihar lesz.'])}
<h4>there is vagy it is?</h4>
<p>Ha most hozod szóba: <span class="lp-en">There is a bank in this street.</span> Ha már tudjuk, miről van szó: <span class="lp-en">It is next to the school.</span></p>
<h4>Tipikus magyar hiba</h4>
<p><s>In this street is a bank.</s> → <span class="lp-en">There is a bank in this street.</span></p>`,
    exercises: [Fl('There ___ a cat in the garden. (jelen)', 'is'), Fl('There ___ three bedrooms in the flat. (jelen)', 'are'), Fl('There ___ some bread on the table. (jelen)', 'is'), Fl('___ there a chemist near here? (jelen)', 'Is'), Fl('There ___ a lot of people at the concert last night.', 'were'),
        Co('There is a bank in this street.', 'In this street is a bank.', 'It is a bank in this street.'), Co("There aren't any chairs here.", "There isn't any chairs here.", 'There are no any chairs here.'), Od('Van kérdés?', 'Are there any questions?')],
},
{
    id: 'g-plural', level: 'A1', icon: 'fa-clone', tag: 'plural',
    title: 'Többes szám: car, cars, de child, children', sub: 'Mikor kell -s, mikor -es, és melyik szó változik meg egészen',
    html: `
<p>A legtöbb szó egyszerűen egy <b>-s</b> betűt kap: <span class="lp-en">one car, two cars</span>. Vigyázz: magyarul szám után egyes szám áll (két autó), <b>angolul többes</b>.</p>
<h4>Kis változások az íráskor</h4>
${T(['bus → bus<b>es</b>, box → box<b>es</b>, watch → watch<b>es</b>', 'Sziszegő hang után -es, különben nem lehetne kimondani.'], ['city → cit<b>ies</b>, baby → bab<b>ies</b>', 'Mássalhangzó + y: az y-ból ie lesz.'], ['boy → boys, key → keys', 'Magánhangzó + y: marad.'], ['knife → kni<b>ves</b>, leaf → lea<b>ves</b>', 'A -f, -fe több szónál -ves lesz.'], ['potato → potato<b>es</b>, de photo → photos', 'Az -o végűeket érdemes egyenként megjegyezni.'])}
<h4>Amik egészen megváltoznak</h4>
${T(['child → <b>children</b>', 'gyerek'], ['man → <b>men</b>, woman → <b>women</b>', 'férfi, nő'], ['person → <b>people</b>', 'ember'], ['foot → <b>feet</b>, tooth → <b>teeth</b>', 'láb, fog'], ['mouse → <b>mice</b>', 'egér'], ['sheep → <b>sheep</b>, fish → <b>fish</b>', 'nem változik'])}
<h4>Aminek nincs többes száma</h4>
<p><span class="lp-en">information, advice, furniture, money, news, homework</span>. Ezeket nem számolod: <s>two informations</s> → <span class="lp-en">two pieces of information</span>.</p>
<h4>Tipikus magyar hiba</h4>
<p><s>I have two child.</s> → <span class="lp-en">I have two children.</span> <s>Many people is here.</s> → <span class="lp-en">Many people are here.</span></p>`,
    exercises: [Fl('I have two ___. (child)', 'children'), Fl('There are five ___ in the room. (woman)', 'women'), Fl('Brush your ___! (tooth)', 'teeth'), Fl('Budapest and Vienna are big ___. (city)', 'cities'), Fl('Put the ___ on the table. (knife)', 'knives'),
        Co('Three buses are late today.', 'Three bus are late today.', 'Three busies are late today.'), Co('Many people are waiting.', 'Many people is waiting.', 'Many peoples are waiting.'), Od('Hány gyereked van?', 'How many children have you got?')],
},
{
    id: 'g-adverb', level: 'A2', icon: 'fa-gauge-high', tag: 'good / well',
    title: 'Melléknév vagy határozó: good, well', sub: 'Jó énekes, de jól énekel: milyen és hogyan',
    html: `
<p>A magyar is különbséget tesz: <b>jó</b> énekes, de <b>jól</b> énekel. Kérdezz rá: <b>milyen?</b> akkor melléknév kell, <b>hogyan?</b> akkor határozó.</p>
${T(['She is a <b>careful</b> driver.', 'Óvatos sofőr. (milyen?)'], ['She drives <b>carefully</b>.', 'Óvatosan vezet. (hogyan?)'])}
<p class="lp-tip"><b>melléknév + ly</b> = határozó. Ez a magyar -an, -en, -ul, -ül.</p>
<h4>Írás</h4>
${T(['easy → eas<b>ily</b>, happy → happ<b>ily</b>', 'Az y-ból i lesz.'], ['beautiful → beautiful<b>ly</b>', 'Két l betű.'])}
<h4>Amik kilógnak a sorból</h4>
${T(['good → <b>well</b>', 'jó, jól'], ['fast → <b>fast</b>', 'gyors, gyorsan'], ['hard → <b>hard</b>', 'kemény, keményen'], ['late → <b>late</b>', 'késő, későn'])}
<p>A <span class="lp-en">hardly</span> mást jelent: alig. <span class="lp-en">He hardly works.</span> Alig dolgozik.</p>
<h4>look, feel, sound, smell, taste után</h4>
<p>Ezek azt mondják el, milyen valami, ezért melléknév jön: <span class="lp-en">It smells good. You look tired.</span></p>
<h4>Tipikus magyar hiba</h4>
<p><s>She speaks English very good.</s> → <span class="lp-en">She speaks English very well.</span></p>`,
    exercises: [Fl('He speaks English very ___. (good)', 'well'), Fl('Drive ___, please! (careful)', 'carefully'), Fl('She works very ___. (hard)', 'hard'), Fl('This soup smells ___. (good vagy well)', 'good'), Fl('They won the match ___. (easy)', 'easily'),
        Co('Anna sings beautifully.', 'Anna sings beautiful.', 'Anna is sing beautifully.'), Co('He is a fast runner.', 'He is a fastly runner.', 'He runs fastly.'), Od('Nagyon jól főz.', 'She cooks very well.')],
},
{
    id: 'g-tags', level: 'B1', icon: 'fa-circle-question', tag: 'question tags',
    title: 'Utókérdés: You like it, don\'t you?', sub: 'Az angol „ugye?”: ugyanaz a segítő, megfordítva',
    html: `
<p>Magyarul egyetlen szó: <b>ugye?</b> Angolul a mondat végére egy pici kérdés kerül, és mindig a mondathoz igazodik.</p>
<p class="lp-tip">állítás, <b>tagadó</b> utókérdés? &nbsp; · &nbsp; tagadás, <b>állító</b> utókérdés?</p>
${T(["You <b>are</b> tired, <b>aren't you</b>?", 'Fáradt vagy, ugye?'], ["She <b>can</b> swim, <b>can't she</b>?", 'Tud úszni, ugye?'], ["He <b>hasn't</b> finished, <b>has he</b>?", 'Még nem végzett, ugye?'])}
<h4>Ha nincs segítő a mondatban</h4>
<p>Akkor előjön a rejtett do, ugyanúgy, mint a kérdésnél.</p>
${T(["You <b>like</b> coffee, <b>don't you</b>?", 'Szereted a kávét, ugye?'], ["She <b>works</b> here, <b>doesn't she</b>?", 'Itt dolgozik, ugye?'], ["They <b>went</b> home, <b>didn't they</b>?", 'Hazamentek, ugye?'])}
<h4>A végén mindig névmás áll</h4>
<p><span class="lp-en">Anna is nice, isn't she?</span> Nem ismételjük meg a nevet.</p>
<h4>Három különleges</h4>
${T(["I'm late, <b>aren't I</b>?", 'Elkéstem, ugye?'], ["Let's go, <b>shall we</b>?", 'Menjünk, jó?'], ['Open the window, <b>will you</b>?', 'Kinyitnád az ablakot?'])}
<h4>Hanglejtés</h4>
<p>Ha biztos vagy benne, a hangod lefelé megy. Ha tényleg kérdezed, felfelé.</p>`,
    exercises: [Fl("It's cold today, ___ it?", "isn't"), Fl('You speak German, ___ you?', "don't"), Fl("She doesn't eat meat, ___ she?", 'does'), Fl('They went to Spain, ___ they?', "didn't"), Fl("You haven't seen Tom, ___ you?", 'have'),
        Co("Anna is nice, isn't she?", "Anna is nice, isn't Anna?", 'Anna is nice, is she?'), Co("I'm late, aren't I?", "I'm late, amn't I?", "I'm late, don't I?"), Od('Tudsz úszni, ugye?', "You can swim, can't you?")],
},
{
    id: 'g-so-do-i', level: 'B1', icon: 'fa-user-group', tag: 'so do I',
    title: 'Én is, én sem: So do I, Neither do I', sub: 'Rövid válasz egy másik ember mondatára',
    html: `
<p>Valaki mond valamit, és te azt feleled: <b>én is</b> vagy <b>én sem</b>. Angolul ez három szó, fordított sorrendben.</p>
<p class="lp-tip"><b>So</b> + segítő + személy = is &nbsp; · &nbsp; <b>Neither</b> + segítő + személy = sem</p>
${T(["I'm tired. / So <b>am</b> I.", 'Fáradt vagyok. / Én is.'], ['I like tea. / So <b>do</b> I.', 'Szeretem a teát. / Én is.'], ["I can't swim. / Neither <b>can</b> I.", 'Nem tudok úszni. / Én sem.'], ["I didn't sleep well. / Neither <b>did</b> I.", 'Nem aludtam jól. / Én sem.'])}
<h4>Honnan jön a segítő?</h4>
<p>Az elhangzott mondatból. Ha abban nincs, akkor a do vagy a did jön elő. Mindig ahhoz igazodik, akiről te beszélsz: <span class="lp-en">So does my brother.</span></p>
<h4>Ha te másképp vagy vele</h4>
${T(["I like tea. / <b>I don't</b>.", 'Szeretem a teát. / Én nem.'], ["I can't swim. / <b>I can</b>.", 'Nem tudok úszni. / Én igen.'])}
<h4>A legegyszerűbb válasz</h4>
<p>Beszélgetésben a <span class="lp-en">Me too.</span> (én is) és a <span class="lp-en">Me neither.</span> (én sem) is teljesen jó.</p>
<h4>Tipikus magyar hiba</h4>
<p><s>So I do.</s> (mást jelent) → <span class="lp-en">So do I.</span></p>`,
    exercises: [Fl('„I like jazz.” „So ___ I.”', 'do'), Fl("„I'm hungry.” „So ___ I.”", 'am'), Fl("„I haven't eaten.” „Neither ___ I.”", 'have'), Fl('„I went to bed late.” „So ___ my sister.”', 'did'), Fl("„I don't smoke.” „___ do I.”", 'Neither', 'Nor'),
        { type: 'choice', q: '„I love pizza.” Mondd: a bátyám is.', options: ['So does my brother.', 'So do my brother.', 'So my brother does.'], a: 'So does my brother.' }, { type: 'choice', q: "„I can't drive.” Mondd: én sem.", options: ['Neither can I.', 'So can I.', 'Neither I can.'], a: 'Neither can I.' }, Od('Én is. („I was at home.”)', 'So was I.')],
},
];
export const BUILDERS_ORDER = BUILDERS.map(b => b.id);
