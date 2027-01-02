// Londinium oktatasi anyagok: a tanar bemutatoi sorszam szerint (supabase/bemutatok.sql, decks tabla es a zart „bemutatok” tarhely).
import { DEMO_MODE } from '../config.js';
import { DemoDb, DemoSave, Now, Uid, sb } from './core.js';
import { logEvent, logFail } from './log.js';

const DECK_BUCKET = 'bemutatok';
const OPEN_SECONDS = 15 * 60;       // ennyi ideig ervenyes egy megnyitott bemutato cime
const TYPES = {
    ppt: 'application/vnd.ms-powerpoint', pps: 'application/vnd.ms-powerpoint',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ppsx: 'application/vnd.openxmlformats-officedocument.presentationml.slideshow',
};
export const DECK_MAX_MB = 40;
const NoTable = (e) => ['42P01', 'PGRST205'].includes(e?.code);
const Fail = (error) => new Error(NoTable(error) ? 'Ez még nincs bekapcsolva (hibakód: DB-bemutatok).' : error.code === '23505' ? 'Ezen a sorszámon már van bemutató.'
    : /row-level|policy/i.test(error.message || '') ? 'Ehhez nincs jogod.' : 'Nem sikerült elérni a szervert. Nézd meg, van-e internet, és próbáld újra.');
const DemoDecks = (db) => (db.decks = db.decks || []);

// [{ number, title, path, updated_at }] sorszam szerint
export async function deckList() {
    if (DEMO_MODE) return [...DemoDecks(DemoDb())].sort((a, b) => a.number - b.number);
    const { data, error } = await sb.from('decks').select('*').order('number');
    if (error) { if (NoTable(error)) return []; throw Fail(error); }
    return data;
}

// uj bemutato, vagy csere, ha a sorszam mar foglalt. Elobb az uj fajl megy fel, a regi csak a sikeres csere utan torlodik.
export async function deckSave(number, title, file) {
    const ext = file.name.split('.').pop().toLowerCase(), path = `${Uid()}.${ext}`, row = { number, title, path, updated_at: Now() };
    let old;
    if (DEMO_MODE) {
        const db = DemoDb();
        old = DemoDecks(db).find(d => d.number === number);
        db.decks = [...db.decks.filter(d => d.number !== number), row];
        DemoSave(db);
    } else {
        const files = sb.storage.from(DECK_BUCKET);
        const before = await sb.from('decks').select('path').eq('number', number).maybeSingle();
        if (before.error) throw Fail(before.error);
        old = before.data;
        const up = await files.upload(path, file, { contentType: TYPES[ext], cacheControl: '3600' });
        if (up.error) { logFail('tartalom', 'Bemutató feltöltése nem sikerült', `${number}. ${title}`, up.error); throw Fail(up.error); }
        const { error } = await sb.from('decks').upsert(row);
        if (error) { await files.remove([path]).catch(() => {}); throw Fail(error); }
        if (old) await files.remove([old.path]).catch(() => {});
    }
    logEvent('tartalom', old ? 'Bemutató kicserélve' : 'Új bemutató', `${number}. ${title}`);
}

export async function deckRename(number, patch) {
    if (DEMO_MODE) {
        const db = DemoDb(), list = DemoDecks(db);
        if (patch.number !== number && list.some(d => d.number === patch.number)) throw Fail({ code: '23505' });
        Object.assign(list.find(d => d.number === number), patch);
        DemoSave(db);
    } else {
        const { error } = await sb.from('decks').update(patch).eq('number', number);
        if (error) throw Fail(error);
    }
    logEvent('tartalom', 'Bemutató átnevezve', `${patch.number}. ${patch.title}`);
}

export async function deckRemove(deck) {
    if (DEMO_MODE) { const db = DemoDb(); db.decks = DemoDecks(db).filter(d => d.number !== deck.number); DemoSave(db); }
    else {
        const { error } = await sb.from('decks').delete().eq('number', deck.number);
        if (error) throw Fail(error);
        await sb.storage.from(DECK_BUCKET).remove([deck.path]).catch(() => {});
    }
    logEvent('tartalom', 'Bemutató törölve', `${deck.number}. ${deck.title}`);
}

// ideiglenes cim, amellyel a Microsoft megjelenitoje beolvassa a fajlt; bemutato modban nincs
export async function deckUrl(deck) {
    if (DEMO_MODE) return null;
    const { data, error } = await sb.storage.from(DECK_BUCKET).createSignedUrl(deck.path, OPEN_SECONDS);
    if (error) throw Fail(error);
    return data.signedUrl;
}
