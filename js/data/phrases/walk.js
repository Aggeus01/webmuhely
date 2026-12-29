// A tanar vegigvezetese a kifejezeseken: mi ez, miert jo tudni, hogyan epul fel, es mikor melyiket mondjuk.
// Kulcs: a tabla fulenek azonositoja (talk-1 = Beszelgetes, Nagyon gyakori; get = a phrasal verbs get fule).
// Lepes: key = a tabla kiemelt eleme (lehet ures), h = cim, say = bekezdesek. A {…} resz angol,
// [[b:…]] a tablara ir, [[clr]] letorli, [[3]] ennyi masodpercet hagy gondolkodni (js/talkparse.js).
// Ha a szoveg valtozik, a hangot ujra kell gyartani: python tools/lecke-hang.py kif-<kulcs>
export const WALKS = {
    'talk-1': { board: 'Csak egy darabot cserélek', steps: [
        { h: 'Mik ezek, és miért jó tudni őket?', say: [
            'Ezeket a kis kifejezéseket hallod a legtöbbször, amikor angolul beszélgetnek. Magyarul te is folyton használod őket. [[b:igazából = *actually*]][[b:na mindegy = *anyway*]] Igazából. Na mindegy.',
            'Miért jó tudni őket? Mert készen vannak. Nem kell felépítened, csak kimondod, és közben van időd gondolkodni.',
            'A másik pedig rögtön érti, hogyan gondolod, amit mondasz.'] },
        { h: 'Így épül fel', say: [
            "[[clr]][[b:I'm tired.]]Veszek egy mondatot. {I'm tired.} Fáradt vagyok. Ez végig marad.",
            "[[b:*?* + I'm tired.]]Elé teszek egy kifejezést. Csak ezt cserélem, és a mondat mindig mást üzen."] },
        { key: 'actually', h: 'Actually: kijavítom, amit gondolsz', say: [
            "[[b:*Actually,* I'm tired.]]{Actually, I'm tired.} Igazából fáradt vagyok.",
            'Akkor mondom, ha a másik mást gondol. Azt hiszi, mehetünk bulizni, én pedig kijavítom.',
            'Vigyázz, nem azt jelenti, hogy aktuálisan! Csak hasonlít rá.'] },
        { key: 'the-thing-is', h: 'The thing is: megmagyarázom', say: [
            "[[b:*The thing is,* I'm tired.]]{The thing is, I'm tired.} Az a helyzet, hogy fáradt vagyok.",
            'Akkor mondom, ha nemet mondok, és elmondom, miért. Vacsorázni hívnak, de nincs erőm elmenni.'] },
        { key: 'to-be-honest', h: 'To be honest: bevallom', say: [
            "[[clr]][[b:*To be honest,* I'm tired.]]{To be honest, I'm tired.} Őszintén szólva fáradt vagyok.",
            'Akkor mondom, ha olyat vallok be, aminek a másik talán nem örül. Így nem hangzik nyersen.'] },
        { key: 'i-mean', h: 'I mean: pontosítok', say: [
            "[[b:I'm fine.]]Először azt mondom: {I'm fine.} Jól vagyok. De ez nem egészen igaz.",
            "[[b:*I mean,* I'm tired.]]{I mean, I'm tired.} Úgy értem, fáradt vagyok.",
            'Az {actually} azt javítja ki, amit te gondolsz. Az {I mean} azt, amit én mondtam az előbb.'] },
        { key: 'anyway', h: 'Anyway: lezárom', say: [
            "[[b:*Anyway,* I'm tired.]]{Anyway, I'm tired.} Na mindegy, fáradt vagyok.",
            'Ezzel lezárom a témát, és jelzem, hogy lassan mennék. Búcsúzni is így szoktak.',
            '{Anyway, I have to go.} Na, mennem kell.'] },
        { key: 'kind-of', h: 'Kind of: tompítok', say: [
            "[[clr]][[b:I'm *kind of* tired.]]Most nem az elejére, hanem a mondat közepébe teszek valamit. {I'm kind of tired.} Olyan fáradtas vagyok.",
            'Akkor mondom, ha csak félig-meddig igaz. Magyarul a szó végére ragasztod, fáradtas. Az angol a szó elé teszi.'] },
        { key: 'not-really', h: 'Not really: kedvesen mondok nemet', say: [
            "[[b:Are you tired?]]Kérdeznek. {Are you tired?} Fáradt vagy? [[b:*Not really.*]]{Not really.} Nem igazán.",
            'Miért nem elég a {no?} Mert egymagában könnyen ridegnek hangzik. A {not really} is nemet jelent, csak kedvesebb.'] },
        { h: 'Melyiket mondjam?', say: [
            '[[clr]][[b:kijavítom = *actually*]][[b:megmagyarázom = *the thing is*]][[b:lezárom = *anyway*]]Egyetlen kérdés dönt: mit akarok a mondattal? Kijavítom, megmagyarázom, vagy lezárom?',
            "Most te! A főnököd azt hiszi, hogy hétfőn dolgozol, pedig szabadságon vagy. Melyikkel kezded? [[3]] [[b:*Actually,* I'm on holiday.]]{Actually, I'm on holiday on Monday.} Igazából hétfőn szabadságon vagyok.",
            'A többit is így nézd meg! Ne csak azt tanuld meg, mit jelent, hanem azt is, mikor mondod.'] },
    ] },
    get: { board: 'Csak a kis szót cserélem', steps: [
        { h: 'Mik ezek, és miért jó tudni őket?', say: [
            'Beszéd közben az angol ritkán keres új szót. Inkább a {get} igét használja, és mellé tesz egy kis szót.',
            '[[b:megy]][[b:*ki*megy]][[b:*vissza*megy]]Magyarul te is ezt csinálod! Megy, kimegy, visszamegy.',
            'Mi az ige elejére ragasztjuk a kis szót, az angol mögé teszi. Ennyi a különbség.',
            'És miért jó? Mert egyetlen igéből és pár kis szóból rengeteg mindent el tudsz mondani.'] },
        { h: 'Így épül fel', say: [
            '[[clr]][[b:get = jut]]A {get} képe ez: jutok valahova.',
            '[[b:get + *kis szó*]]Az ige marad. A kis szó mondja meg, merre jutok.'] },
        { key: 'get-in', h: 'in és out: be és ki', say: [
            '[[b:get *in* = bejut, beszáll]]{In,} magyarul be. Bejutok, vagyis beszállok az autóba. {Get in!} Szállj be az autóba!',
            '[[b:get *out* = kijut, kiszáll]]{Out,} magyarul ki. Kijutok, vagyis kiszállok. {Get out of the car!} Szállj ki az autóból!'] },
        { key: 'get-on', h: 'on és off: rá és le', say: [
            '[[clr]][[b:get *on* the bus = felszáll]]{On,} magyarul rá. {Get on the bus!} Szállj fel a buszra!',
            '[[b:get *off* the bus = leszáll]]{Off,} magyarul le. {Get off the bus!} Szállj le a buszról!',
            'Miért nem {get in?} Az autóba csak beülsz. A buszon viszont állni és járni is tudsz. Arra rálépsz, aztán lelépsz róla.'] },
        { key: 'get-back', h: 'back: vissza', say: [
            "[[clr]][[b:get *back* = visszajut, visszaér]]{Back,} magyarul vissza. Visszajutok, vagyis visszaérek. {I'll get back around seven.} Hét körül érek vissza."] },
        { key: 'get-up', h: 'up: fel', say: [
            '[[b:get *up* = feljut, felkel]]{Up,} magyarul fel. Feljutok az ágyból, vagyis felkelek. {I get up at six.} Hatkor kelek.',
            'Ne keverd össze azzal, hogy {wake up!} Az csak a felébredés. Utána még fekhetsz az ágyban.'] },
        { key: 'get-over', h: 'over: át', say: [
            '[[b:get *over* = átjut rajta, kiheveri]]{Over,} magyarul át. Képzelj el egy falat! Átjutok fölötte, és már mögöttem van.',
            'Így jutsz túl egy betegségen vagy egy szakításon is. {I got over my cold.} Kihevertem a megfázást.'] },
        { h: 'together: találd ki!', say: [
            "[[b:get *together* = ?]]Most te! {Together,} magyarul össze. Akkor mit jelent, hogy {get together?} [[3]] Összejönni, vagyis találkozni. {Let's get together on Friday.} Jöjjünk össze pénteken!"] },
        { key: 'get-rid-of', h: 'Amit nem lehet kitalálni', say: [
            '[[clr]][[b:get *rid of* = megszabadul tőle]]Van, ami nem jön ki a képből. {I want to get rid of this chair.} Meg akarok szabadulni ettől a széktől.',
            'Az ilyet ne fejtegesd, tanuld meg egyben!'] },
        { h: 'Egy kérdés segít: merre?', say: [
            'Ha újat látsz, először a kis szót nézd meg. Be, ki, fel, le vagy vissza? Sokszor ebből már kitalálod.',
            '[[b:come *back* = visszajön]][[b:go *out* = kimegy]]Más igével is ugyanez a képe. {Come back!} Gyere vissza! {Go out!} Menj ki!'] },
    ] },
};

// a tanar sorai: lepesenkent egy (ebbol keszul a hang is)
export const walkLines = (walk) => walk.steps.map(s => s.say.join(' '));
export const walkVoice = (id) => 'kif-' + id;
