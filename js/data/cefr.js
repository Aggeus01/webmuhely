// A szintek jelentese a KER (Kozos Europai Referenciakeret, angolul CEFR) szerint, sajat szavakkal, roviden.
// A szintfelmero ehhez meri a diakot, es az AI is ez alapjan ertekeli a sajat mondatait (js/placementai.js).
export const CEFR = {
    A1: { can: 'Nagyon egyszerű mondatokat értesz és mondasz: bemutatkozás, számok, időpont, mindennapi tárgyak.',
        write: 'különálló, nagyon egyszerű mondatok, betanult fordulatok, sok alaphiba' },
    A2: { can: 'Hétköznapi helyzetekben elboldogulsz: vásárlás, utazás, munka. Röviden elmeséled, mi történt.',
        write: 'egyszerű mondatok and, but, because kötőszóval, alapvető múlt és jövő, rendszeres hibákkal, de érthető' },
    B1: { can: 'Ismerős témákról összefüggően beszélsz és írsz, a világos beszéd és szöveg lényegét érted.',
        write: 'összefüggő szöveg, a gyakori igeidők többnyire jók, a hibák ritkán zavarják a megértést' },
    B2: { can: 'Cikkeket, filmeket nagyrészt értesz, folyékonyan beszélsz, és meg tudod indokolni a véleményedet.',
        write: 'változatos szerkezetek és összetett mondatok, kevés hiba, félreértést nem okoznak' },
    C1: { can: 'Hosszú, nehéz szövegeket és rejtett jelentést is értesz, árnyaltan és pontosan fogalmazol.',
        write: 'pontos, árnyalt, természetes fogalmazás ritkább szerkezetekkel, elvétve hibával' },
};
