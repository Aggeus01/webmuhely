// Kerdes a tanartol (supabase/tanari-kerdesek.sql): elobb a mar bevalt valaszok kozt keres, uj AI-valaszt csak utana kerunk (js/askteacher.js).

import { DEMO_MODE } from '../config.js';
import { NoFn, sb } from './core.js';

const NOTHING = { hit: null, similar: [] };
// place: { topic, lang, page }: melyik magyarazat, milyen nyelven, es a szovege. Ha nem erheto el, ures valasz: akkor az AI felel.
export async function askFind({ topic, lang, page }, question = '', followup = false) {
    if (DEMO_MODE) return NOTHING;
    const { data, error } = await sb.rpc('teacher_find', { p_topic: topic, p_lang: lang, p_page: page, p_question: question, p_followup: followup });
    return error ? NOTHING : data;
}
// egy korabbi kerdes valasza; null, ha kozben mar nem jar
export async function askTake(id, page, question = '') {
    const { data, error } = await sb.rpc('teacher_take', { p_id: id, p_page: page, p_question: question });
    if (error) throw new Error('Nem sikerült elérni a választ. Nézd meg, van-e internet, és próbáld újra.');
    return data;
}
export async function askRate(id, helped) {
    const { error } = await sb.rpc('teacher_rate', { p_id: id, p_helped: helped });
    if (error) throw new Error('A visszajelzést nem sikerült elmenteni. Próbáld újra.');
}

// Admin > Kerdesek a tanartol
async function Admin(fn, args) {
    if (DEMO_MODE) return { count: 0, asked: 0, saved: 0, rows: [] };
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw new Error(NoFn(error) ? 'Ez még nincs bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-tanari-kerdesek).' : error.message);
    return data;
}
export const askAdminList = (show, q, offset = 0) => Admin('teacher_admin_list', { p_show: show, p_q: q, p_offset: offset });
export const askAdminSet = (id, status, answer = null) => Admin('teacher_admin_set', { p_id: id, p_status: status, p_answer: answer });
