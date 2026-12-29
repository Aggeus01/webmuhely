// Sajat hangfelvetelek a hangos magyarazathoz (Supabase Storage, „hang” tarolo)
// Fajlnev: <lepes>/<mondat-azonosito>.<webm|m4a>; a mondat-azonosito a mondat szovegebol jon, igy ha a szoveg valtozik, a regi felvetel nem szol rossz helyen.

import { DEMO_MODE } from '../config.js';
import { sb } from './core.js';
import { logFail } from './log.js';

const VOICE_BUCKET = 'hang';
const demoVoice = new Map(); // bemutato modban csak erre a munkamenetre
export async function voiceList(stepId) {
    const out = new Map();
    if (DEMO_MODE) { demoVoice.forEach((v, k) => { if (k.startsWith(stepId + '/')) out.set(k.split('/')[1].split('.')[0], { name: k, url: v.url }); }); return out; }
    const { data, error } = await sb.storage.from(VOICE_BUCKET).list(stepId, { limit: 1000 });
    if (error) throw error;
    (data || []).forEach(f => {
        if (!f.name || f.name.startsWith('.')) return;
        const { data: u } = sb.storage.from(VOICE_BUCKET).getPublicUrl(`${stepId}/${f.name}`);
        out.set(f.name.split('.')[0], { name: `${stepId}/${f.name}`, url: u.publicUrl + '?v=' + encodeURIComponent(f.updated_at || '') });
    });
    return out;
}
export async function voiceSave(stepId, key, blob) {
    const ext = /mp4|m4a|aac/.test(blob.type) ? 'm4a' : 'webm';
    const name = `${stepId}/${key}.${ext}`;
    if (DEMO_MODE) { demoVoice.set(name, { url: URL.createObjectURL(blob) }); return; }
    const other = `${stepId}/${key}.${ext === 'm4a' ? 'webm' : 'm4a'}`;
    await sb.storage.from(VOICE_BUCKET).remove([other]).catch(() => {});
    const { error } = await sb.storage.from(VOICE_BUCKET).upload(name, blob, { upsert: true, contentType: blob.type || 'audio/webm', cacheControl: '3600' });
    if (error) { logFail('tartalom', 'Hangfelvétel mentése nem sikerült', name, error); throw error; }
}
export async function voiceRemove(name) {
    if (DEMO_MODE) { demoVoice.delete(name); return; }
    const { error } = await sb.storage.from(VOICE_BUCKET).remove([name]);
    if (error) throw error;
}
