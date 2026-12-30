// A Londinium modszer bemutatoja (#/method): fejezetek es a felmondott szoveg. A {…} resz angol.
// A hang elore elkeszitett fajl (audio/modszer.mp3), az idozitese a method_time.js-ben van: ha egy sor szovege valtozik,
// a hangot es az idozitest is ujra kell gyartani (tools/modszer-hang.py). A tabla rajzai (js/methodboard.js) a sorok id-jere hivatkoznak.
export const CHAPTERS = [
    { title: 'Miért nehéz?', lines: [
        ['a1', 'Szia, örülök, hogy itt vagy! Évek óta tanulsz angolul, és amikor meg kellene szólalnod, mégis lefagysz?'],
        ['a2', 'Nem veled van a baj. Szabályokat kaptál, egyesével. A rendszert viszont senki nem mutatta meg.'],
        ['a3', 'A Londinium ezt a rendszert tanítja. Szakemberek fejlesztették ki, magyar fejjel, magyaroknak. Gyere, megmutatom!'],
    ] },
    { title: 'A helyek', lines: [
        ['b1', 'Magyarul a szavak végén ott a rag. A kutya megharapta a postást.'],
        ['b2', 'Cseréljük meg őket! A postást megharapta a kutya. Ugyanaz történt, mert a rag elárulja, kit haraptak meg.'],
        ['b3', 'Az angolban nincs ilyen rag. Ott a szórend dönt. {The dog bit the postman.}'],
        ['b4', 'Most itt is cseréljük meg őket! {The postman bit the dog.} Hoppá! Most a postás harapta meg a kutyát.'],
        ['b5', 'Ezért az angol mondatnak helyei vannak: ki, mit csinál, és kit vagy mit.'],
    ] },
    { title: 'Az egyenlet', lines: [
        ['c1', 'Ha ezt látod, a mondat olyan lesz, mint egy egyenlet. {I am a teacher.} Tanár vagyok.'],
        ['c2', 'Egyetlen elemet cserélek. {I was a teacher.} Tanár voltam. Ez már mögöttem van.'],
        ['c3', 'Most még egyet cserélek. {I will be a teacher.} Tanár leszek. Ez még előttem van.'],
        ['c4', 'Minden más a helyén maradt. Egy csere, és máris másik időben vagy.'],
    ] },
    { title: 'Kérdés és tagadás', lines: [
        ['q1', 'Kérdezni akarsz? Az első két elem helyet cserél. {Are you a teacher?}'],
        ['q2', 'Tagadni akarsz? A második elem mögé beteszel egyetlen szót. {I am not a teacher.}'],
        ['q3', 'Ugyanaz az egyenlet, csak egy apró mozdulat.'],
    ] },
    { title: 'A segédigék', lines: [
        ['d1', 'Eddig azt cseréltük, mikor történik valami. A segédigék azt is megmondják, hol tart. {I am cooking.} Főzök, éppen a közepén vagyok.'],
        ['d2', 'Most két elemet cserélek. {I have cooked.} Megfőztem. Kész van, és itt van nálam.'],
        ['d2e', 'Nézd a szó végét! Ott az -ed végződés. Csak a rendhagyó igéknél más, de azokat is szépen megtanuljuk együtt.'],
    ] },
    { title: 'A nevek', lines: [
        ['e1', 'Az iskolában ennek ijesztő neve volt: {Present Perfect.} Magyarul csak annyi: befejezett jelen.'],
        ['e2', 'Befejezett, mert a főzés már kész. Jelen, mert az eredménye most is itt van nálam. Ez tehát nem múlt, hanem jelen, csak már kész van.'],
    ] },
    { title: 'Have vagy sima múlt?', lines: [
        ['h1', 'És mikor kell a sima múlt? Kezdd egyetlen kérdéssel: van most eredménye?'],
        ['h2', '{I have cooked.} Megfőztem, itt a vacsora. Van eredménye, tehát {have.}'],
        ['h3', '{I was a child.} Gyerek voltam. Egyszer volt, elmúlt, tehát {was.}'],
        ['h4', '{I cooked yesterday.} Tegnap főztem. A vacsora talán még ott van a hűtőben, mégis sima múlt. Miért? Mert kimondtam, mikor volt. Ha megmondod, mikor történt, mindig sima múlt kell, nem {have.}'],
        ['h5', 'Sok tankönyv az angol gyerekeknek írt szabályt fordítja le magyarra. Mi abból indulunk ki, ahogy te gondolkodsz. Nem szabályt magolsz, csak felteszel magadnak egy kérdést.'],
    ] },
    { title: 'A rendszer', lines: [
        ['f1', 'Most rakjuk össze: mögöttem, nálam, előttem. Három hely az időben.'],
        ['f2', 'És négyféleképpen nézhetem a cselekvést: megtörténik, éppen folyik, már kész, vagy egy ideje tart.'],
        ['f3', 'Háromszor négy, az tizenkettő. Itt van mind a tizenkét igeidő, egyetlen táblán.'],
        ['f4', 'Amit eddig tanultál, az sem veszett el. Itt a helyére kerül.'],
    ] },
    { title: 'A te vizsgád', lines: [
        ['i1', 'Ha már érted a rendszert, jöhet a nyelvvizsga. De melyik való neked? Nem mindegy, mert nem ugyanazt kérik.'],
        ['i2', 'A telc vizsgán külön nyelvtani rész is van. Ha a nyelvtan az erősséged, ott pontot hoz.'],
        ['i3', 'A LanguageCert vizsgán nincs nyelvtani teszt. Viszont hosszabb leveleket írsz, mint a telcen, és minden részből kell az ötven százalék.'],
        ['i4', 'Ha a vizsga nem az erősségeidre épít, könnyen többször kell nekifutnod.'],
        ['i5', 'Ezért megnézzük, miben vagy erős, és ahhoz ajánlunk vizsgát. Így érsz a leggyorsabban a célodhoz. A döntés a tiéd.'],
    ] },
    // az oraszamok a Cambridge English tajekoztato adatai, nullarol osszeadva (guided learning hours)
    { title: 'Mennyi idő?', lines: [
        ['k1', 'És mennyi idő alatt érsz oda? Nulláról a B2, vagyis a középfok nagyjából ötszáz-hatszáz óra.'],
        ['k2', 'Ha naponta két és fél órát tanulsz, kis szünetekkel, az ideális esetben hét-nyolc hónap. Napi egy órával másfél-két év.'],
        ['k3', 'De az óra csak akkor számít, ha tényleg gyakorolsz, és érted is, amit tanulsz. Nem az a lényeg, hogy valaki elmondja, hanem hogy te megértsd.'],
    ] },
    { title: 'Kik állnak mögötte?', lines: [
        ['m1', 'És kik állnak a módszer mögött? Szakemberek: angoltanári diplomával, külföldön szerzett tapasztalattal és több mint húsz év tanítással.'],
        ['m2', 'Ők találták ki, és folyamatosan fejlesztik. Az AI a gyakorlásban segít: annyi feladatot kapsz, amennyit csak szeretnél, és rögtön ki is javítja.'],
    ] },
    { title: 'Londinium', lines: [
        ['g1', 'Ez a Londinium módszer. Emberi módszer, végtelen gyakorlás.'],
        ['g2', 'Értsd meg a rendszert, és váljon magabiztossá az angol nyelvhasználatod!'],
        ['g3', 'Kezdjük el együtt!'],
    ] },
];

// egy sor mondatokra es nyelvekre bontva: [{ lang, text }]; a hang is ebben a bontasban keszul
export function pieces(text) {
    const out = [];
    text.split(/(\{[^}]*\})/).forEach(p => {
        if (!p.trim()) return;
        if (p[0] === '{') out.push({ lang: 'en', text: p.slice(1, -1).trim() });
        else (p.match(/[^.!?]+[.!?]*/g) || []).map(x => x.trim()).filter(Boolean).forEach(x => out.push({ lang: 'hu', text: x }));
    });
    return out;
}
