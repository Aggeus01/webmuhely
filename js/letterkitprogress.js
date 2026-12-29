// A levélírás haladása: melyik alapmondatot hányszor írta le hibátlanul, és a végigvezetés melyik lépései vannak kész.
// Egy kulcs van felhasználónként; a js/sync.js mezőnként viszi át másik eszközre, ezért lapos: { 's:conn': 3, 'done:complaint:find': 1 }.
import * as store from './store.js';
import { readJson, writeJson } from './util.js';

const Key = () => 'lp_letterkit_' + store.currentUser()?.id;
export const ENOUGH = 3;     // ennyi hibátlan leírás után mondjuk azt, hogy megvan

const Add = (field) => { const all = readJson(Key()) || {}; all[field] = (all[field] || 0) + 1; writeJson(Key(), all); };
export const writtenCount = (id) => (readJson(Key()) || {})['s:' + id] || 0;
export const countWritten = (id) => Add('s:' + id);
export const stepDone = (walk, step) => !!(readJson(Key()) || {})[`done:${walk}:${step}`];
export const markStep = (walk, step) => { if (!stepDone(walk, step)) Add(`done:${walk}:${step}`); };
export const countTask = (walk, task) => Add(`task:${walk}:${task}`);
export const taskCount = (walk, task) => (readJson(Key()) || {})[`task:${walk}:${task}`] || 0;
