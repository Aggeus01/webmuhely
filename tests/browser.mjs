// A tesztek kozos kornyezete: a bongeszo legszuksegesebb reszei (tarolo, ablak), es bemutato mod, igy semmi nem megy ki a halozatra.
import { registerHooks } from 'node:module';

const stored = new Map();
globalThis.localStorage = {
    getItem: (key) => stored.has(key) ? stored.get(key) : null,
    setItem: (key, value) => { stored.set(key, String(value)); },
    removeItem: (key) => { stored.delete(key); },
    clear: () => stored.clear(),
};
globalThis.sessionStorage = globalThis.localStorage;
globalThis.window = globalThis;
globalThis.location = { hash: '', origin: 'http://localhost', pathname: '/', search: '' };
globalThis.addEventListener = () => {};
globalThis.Audio = class { addEventListener() {} };
globalThis.document = { addEventListener() {}, dispatchEvent() {}, getElementById: () => null, querySelector: () => null, body: { classList: { toggle() {}, add() {}, remove() {} } } };

// a js/config.js helyett ures Supabase-cim: ettol lesz bemutato mod
registerHooks({
    load(url, context, next) {
        if (!url.endsWith('/js/config.js')) return next(url, context);
        return { format: 'module', shortCircuit: true, source: "export const CONFIG = { APP_NAME: 'Londinium' }; export const DEMO_MODE = true;" };
    },
});
