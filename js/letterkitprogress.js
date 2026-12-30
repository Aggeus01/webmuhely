// A levélírás haladása: melyik alapmondatot hányszor írta le hibátlanul, a végigvezetés melyik lépései vannak kész, és hol tart a tanár magyarázata.
// Egy kulcs van felhasználónként; a js/sync.js mezőnként viszi át másik eszközre, ezért lapos: { 's:conn': 3, 'done:complaint:find': 1 }.
import * as store from './store.js';
import { readJson, writeJson } from './util.js';

const Key = () => 'lp_letterkit_' + store.currentUser()?.id;
export const ENOUGH = 3;     // ennyi hibátlan leírás után mondjuk azt, hogy megvan

const Put = (field, value) => { const all = readJson(Key()) || {}; all[field] = value; writeJson(Key(), all); };
const Add = (field) => Put(field, ((readJson(Key()) || {})[field] || 0) + 1);
export const writtenCount = (id) => (readJson(Key()) || {})['s:' + id] || 0;
export const countWritten = (id) => Add('s:' + id);
export const stepDone = (walk, step) => !!(readJson(Key()) || {})[`done:${walk}:${step}`];
export const markStep = (walk, step) => { if (!stepDone(walk, step)) Add(`done:${walk}:${step}`); };
export const countTask = (walk, task) => Add(`task:${walk}:${task}`);
export const taskCount = (walk, task) => (readJson(Key()) || {})[`task:${walk}:${task}`] || 0;
export const talkPlace = (talk) => (readJson(Key()) || {})['talk:' + talk] || 0;     // a tanár magyarázatának hányadik részénél tart
export const keepTalkPlace = (talk, k) => { if (k !== talkPlace(talk)) Put('talk:' + talk, k); };
// ennyi levelet, fogalmazást írt meg eddig
export const writtenLetters = () => Object.entries(readJson(Key()) || {}).filter(([k]) => k.startsWith('task:')).reduce((sum, [, n]) => sum + n, 0);
