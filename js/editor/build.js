// Tartalomszerkeszto: a kitoltott urlapbol a kozos bank sora, anyagtipusonkent egy fuggveny.
import { phoneticHu } from '../phonetic.js';
import { GENRES } from '../data/books/parse.js';
import { parseQuestions, toAiItems, parseScript, parseWords, parseDrama } from '../teachercontent.js';
import { Chapters } from './book.js';

function Need(v, what) { if (!String(v || '').trim()) throw new Error(`Hiányzik: ${what}.`); return String(v).trim(); }
function Qs(src, min = 1) {
    const { items, errors } = parseQuestions(src);
    if (errors.length) throw new Error(errors.slice(0, 3).join(' · '));
    if (items.length < min) throw new Error(`Legalább ${min} kérdés kell.`);
    return items;
}

const BUILD = {
    words(f, { level, title, topic }) {
        const words = parseWords(f.src.value).map(w => ({ ...w, ph: w.ph || phoneticHu(w.en).phon }));
        if (!words.length) throw new Error('Írj legalább egy szót: angol | magyar.');
        const bad = words.find(w => !w.hu); if (bad) throw new Error(`Hiányzik a jelentés: ${bad.en}`);
        return { kind: 'words', level, title, topic, data: { topic, words } };
    },
    grammar(f, { level, title, topic }) {
        const items = Qs(f.src.value, 2);
        return { kind: 'grammar', level, title, topic, data: { explain: f.explain.value.trim(), items, src: f.src.value } };
    },
    reading(f, { level, title, topic }) {
        const text = Need(f.text.value, 'a szöveg');
        const qs = Qs(f.src.value, 1).filter(q => q.type !== 'gap');
        const words = (text.match(/[A-Za-z'’-]+/g) || []).length;
        return { kind: 'reading', level, title, topic, data: { title, sub_hu: `Tanári olvasmány · kb. ${Math.round(words / 10) * 10} szó`, text,
            questions: toAiItems(qs).map(q => ({ q: q.q, options: q.options, answer_index: q.answer_index, explain_hu: q.explain_hu })), src: f.src.value } };
    },
    listening(f, { level, title, topic }) {
        const script = parseScript(f.script.value);
        if (script.length < 2) throw new Error('Írj legalább két sort a felolvasandó szövegbe (Név: mondat).');
        const items = toAiItems(Qs(f.src.value, 1));
        return { kind: 'exam_part', level, title, topic: `Tanári · listening${topic ? ' · ' + topic : ''}`,
            data: { exam: 'Tanári', skill: 'listening', r: { title, instructions_hu: f.instr.value.trim(), text: '', script, items }, scriptSrc: f.script.value, src: f.src.value } };
    },
    letter(f, { level, title, topic }) {
        const min = Math.max(20, Number(f.min.value) || 120), max = Math.max(min + 10, Number(f.max.value) || 180);
        return { kind: 'letter', level, title, topic, data: { title, task_hu: Need(f.task_hu.value, 'a feladat magyarul'), task_en: f.task_en.value.trim(), min, max,
            phrases: f.phrases.value.split('\n').map(x => x.trim()).filter(Boolean), model: f.model.value.trim() } };
    },
    exam(f, { level, title }) {
        const exam = f.exam.value, skill = f.skill.value;
        const items = toAiItems(Qs(f.src.value, 1));
        if (skill === 'reading') Need(f.text.value, 'az olvasandó szöveg');
        return { kind: 'exam_part', level, title, topic: `${exam} · ${skill}`, data: { exam, skill, r: { title, instructions_hu: f.instr.value.trim(), text: f.text.value.trim(), script: [], items }, src: f.src.value } };
    },
    reel(f, { level, title }) {
        const t = f.rtype.value, vocab = f.vocab.value.trim();
        const bgs = [['#1b1f3b', '#7a1f3d'], ['#0f2027', '#2c5364'], ['#2b1d0e', '#a8552b'], ['#1d2b1f', '#3f7a4a'], ['#30113d', '#8a3a8f']];
        const bg = bgs[Math.floor(Math.random() * bgs.length)];
        if (t === 'drama') {
            const p = parseDrama(f.dsrc.value);
            if (!p.scenes.length || p.scenes.reduce((a, s) => a + s.lines.length, 0) < 2) throw new Error('A forgatókönyvbe írj legalább két sort.');
            let quiz = null;
            if (f.quiz.value.trim()) { const q = Qs(f.quiz.value, 1)[0]; if (q.type !== 'mc') throw new Error('A záró kérdés feleletválasztós legyen (* = helyes).'); quiz = { q: q.q, o: q.o, a: q.a }; }
            return { kind: 'reel', level, title, topic: 'történet', data: { type: 'drama', hook: f.hook.value.trim(), src: f.dsrc.value, twist: Need(f.twist.value, 'a csavar'), quiz, quizSrc: f.quiz.value.trim(), vocab, bg } };
        }
        if (t === 'mistakes') {
            const rows = f.msrc.value.split('\n').map(l => l.split('|').map(x => x.trim())).filter(x => x[0] && x[1]);
            if (!rows.length) throw new Error('Írj legalább egy sort: rossz | jó | miért.');
            return { kind: 'reel', level, title, topic: 'magyar hibák', data: { type: 'mistakes', src: f.msrc.value, vocab, bg } };
        }
        const word = Need(f.word.value, 'a szó'), hu = Need(f.hu.value, 'a jelentés');
        return { kind: 'reel', level, title, topic: t === 'idiom' ? 'kifejezés' : 'a nap szava', data: { type: t, word, hu, ph: f.ph.value.trim() || phoneticHu(word).phon, ex: f.ex.value, note: f.note.value.trim(), vocab, bg } };
    },
    book(f, { level, title }) {
        const src = Need(f.src.value, 'a könyv szövege');
        if (!/^# /m.test(src)) throw new Error('Kezdd az első fejezetet így: # Fejezetcím');
        const words = (src.replace(/^[#?].*$/gm, '').match(/[A-Za-z'’-]+/g) || []).length;
        const pages = Math.max(1, (src.match(/^---$/gm) || []).length);
        const genre = f.genre.value, blurb = f.blurb.value.trim();
        const A = f._art || {}, chs = Chapters(src);
        const ch = {}, chImg = {};
        chs.forEach(c => { if (A.ch?.[c]) ch[c] = A.ch[c]; if (A.chImg?.[c]) chImg[c] = A.chImg[c]; });
        const art = { cover: A.cover || '', colors: A.colors || null, img: A.img || '', imgTitle: !!A.imgTitle };
        if (JSON.stringify({ art, ch, chImg }).length > 3_500_000) throw new Error('A feltöltött képek együtt túl nagyok. Törölj néhány fejezetképet.');
        return { kind: 'book', level, title, topic: GENRES[genre]?.[0] || genre, data: { genre, blurb, vocab: f.vocab.value.trim(), src, teacher: true, art: { ch, chImg }, meta: { genre, blurb, total: 1, done: 1, words, pages, art } } };
    },
};

export function buildRow(kind, f) {
    const level = f.level.value, title = Need(f.title.value, 'a cím');
    const topic = f.topic ? f.topic.value.trim() : '';
    return BUILD[kind](f, { level, title, topic });
}
