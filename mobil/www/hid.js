// Híd az Android-rész és a felület között. A telefon beépített webes nézete nem tud felolvasni és beszédet felismerni,
// ezért itt ugyanazokat a szabványos böngésző-felületeket adjuk, amiket a tananyag használ, de a telefon saját szolgáltatásaival.
// Böngészőben (fejlesztéskor) az Android objektum hiányzik, és minden marad a régi.
(() => {
    'use strict';
    const A = window.LonAndroid;
    if (!A) return;
    // a keretben futó játék a szülő ablak felolvasóját használja
    if (window.parent !== window && window.parent.lpHid) {
        const P = window.parent;
        Object.defineProperty(window, 'speechSynthesis', { value: P.speechSynthesis, configurable: true });
        window.SpeechSynthesisUtterance = P.SpeechSynthesisUtterance;
        return;
    }
    class Esemenyek {
        constructor() { this.f = {}; }
        addEventListener(t, f) { (this.f[t] ||= []).push(f); }
        removeEventListener(t, f) { this.f[t] = (this.f[t] || []).filter(x => x !== f); }
        dispatchEvent(e) { this['on' + e.type]?.(e); for (const f of this.f[e.type] || []) f.call(this, e); return true; }
    }
    const esemeny = (type, tobb) => Object.assign({ type }, tobb);

    // ---------- felolvasás ----------
    class Mondat extends Esemenyek {
        constructor(text = '') { super(); this.text = String(text); this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1; this.volume = 1; }
    }
    let hangok = [], szam = 0;
    const el = new Map();
    const szinteto = Object.assign(new Esemenyek(), {
        speaking: false, pending: false, paused: false, onvoiceschanged: null,
        getVoices: () => hangok,
        speak(u) {
            const id = 'm' + (++szam);
            el.set(id, u);
            this.speaking = true;
            // a beépített felolvasó egyszerre legfeljebb pár ezer betűt fogad
            A.mondd(id, u.text.slice(0, 3900), u.voice?.voiceURI || '', u.lang || 'en-GB', u.rate || 1, u.pitch || 1);
        },
        cancel() { const regi = [...el.values()]; el.clear(); this.speaking = false; A.hallgass(); for (const u of regi) u.dispatchEvent(esemeny('error', { error: 'canceled', utterance: u })); },
        pause() {}, resume() {},
    });
    Object.defineProperty(window, 'speechSynthesis', { value: szinteto, configurable: true });
    window.SpeechSynthesisUtterance = Mondat;

    // ---------- beszédfelismerés ----------
    let figyelo = null;
    class Felismero extends Esemenyek {
        constructor() { super(); this.lang = 'en-GB'; this.continuous = false; this.interimResults = false; this.maxAlternatives = 1; }
        start() {
            if (figyelo) throw new DOMException('recognition has already started', 'InvalidStateError');
            figyelo = this; this.lista = [];
            A.figyelj(this.lang || 'en-GB', !!this.interimResults, this.maxAlternatives || 1);
        }
        stop() { if (figyelo === this) A.figyelesVege(false); }
        abort() { if (figyelo === this) A.figyelesVege(true); }
    }
    if (A.vanFelismero()) window.SpeechRecognition = window.webkitSpeechRecognition = Felismero;

    window.lpHid = {
        ujVerzio: 0,        // a Playen elérhető újabb verzió száma
        frissites(v) { this.ujVerzio = v; document.dispatchEvent(new Event('app:frissites')); },
        hangok(lista) {
            hangok = lista.map(v => ({ voiceURI: v.id, name: v.nev, lang: v.nyelv, localService: !v.net, default: false }));
            szinteto.dispatchEvent(esemeny('voiceschanged'));
        },
        mondat(id, mi, hely, hossz) {
            const u = el.get(id);
            if (!u) return;
            if (mi === 'start') return u.dispatchEvent(esemeny('start', { utterance: u }));
            if (mi === 'szo') return u.dispatchEvent(esemeny('boundary', { name: 'word', charIndex: hely, charLength: hossz, utterance: u }));
            el.delete(id); szinteto.speaking = el.size > 0;
            u.dispatchEvent(esemeny(mi === 'hiba' ? 'error' : 'end', { error: 'synthesis-failed', utterance: u }));
        },
        beszed(mi, adat) {
            const f = figyelo;
            if (!f) return;
            if (mi === 'start') return f.dispatchEvent(esemeny('start'));
            if (mi === 'reszlet' || mi === 'kesz') {
                const r = Object.assign(adat.map(([transcript, confidence]) => ({ transcript, confidence })), { isFinal: mi === 'kesz' });
                if (!r.length) return;
                f.dispatchEvent(esemeny('result', { resultIndex: 0, results: [r] }));
                return;
            }
            if (mi === 'hiba') return f.dispatchEvent(esemeny('error', { error: adat }));
            if (mi === 'vege') { figyelo = null; f.dispatchEvent(esemeny('end')); }
        },
    };
    A.hangokKerese();

    // ---------- kisebb hiányok pótlása ----------
    window.print = () => A.nyomtat(document.title);
    delete Element.prototype.requestFullscreen;     // az app eleve teljes képernyős
    Object.defineProperty(document, 'fullscreenEnabled', { value: false, configurable: true });     // elfordítva a MainActivity rejti el a telefon sávjait
    const clip = { writeText: async t => { A.masol(String(t)); } };
    try { Object.defineProperty(navigator, 'clipboard', { value: clip, configurable: true }); } catch (e) { /* marad a gyári */ }
    const katt = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
        if (!this.download || !/^(blob|data):/.test(this.href)) return katt.call(this);
        fetch(this.href).then(r => r.blob()).then(b => { const o = new FileReader(); o.onload = () => A.mentes(this.download, b.type || 'application/octet-stream', String(o.result).split(',')[1] || ''); o.readAsDataURL(b); });
    };
})();
