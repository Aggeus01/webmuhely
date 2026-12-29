// „Nem vagyok robot” ellenőrzés a belépéshez, a regisztrációhoz és az új jelszó kéréséhez (Cloudflare Turnstile).
// A legtöbb embernek nem kell semmit csinálnia; ha mégis kell egy kattintás, felugró ablakban jelenik meg.
// Amíg a js/config.js CAPTCHA_SITE_KEY mezője üres, nem töltődik be semmi.
import { CONFIG } from './config.js';

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const LOAD_LIMIT = 15000, ANSWER_LIMIT = 120000;
let loading = null;

function loadTurnstile() {
    loading ||= new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = SCRIPT;
        script.onload = () => resolve(window.turnstile);
        script.onerror = () => reject(new Error('captcha load'));
        setTimeout(() => reject(new Error('captcha load')), LOAD_LIMIT);
        document.head.appendChild(script);
    }).catch(e => { loading = null; throw e; });
    return loading;
}

function showBox() {
    const box = document.createElement('div');
    box.className = 'lp-captcha';
    // a stílus itt van, mert a weboldal és az app is ezt a fájlt használja
    box.style.cssText = 'position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.5);visibility:hidden';
    box.innerHTML = '<div role="dialog" aria-label="Robotellenőrzés" style="padding:20px;border-radius:12px;background:#fff;color:#23272b;text-align:center"><p>Egy pillanat, csak ellenőrizzük, hogy nem robot vagy.</p><div data-widget></div></div>';
    // a kileptetes utani belepes (js/idle.js) nyitott dialog: ami azon kivul van, nem latszana
    (document.querySelector('dialog[open]') || document.body).appendChild(box);
    return box;
}

// Egyszer használható igazolás. Ha nem sikerül, undefined: ilyenkor a szerver dönti el, beenged-e nélküle.
export async function captchaToken() {
    if (!CONFIG.CAPTCHA_SITE_KEY) return undefined;
    let turnstile;
    try { turnstile = await loadTurnstile(); } catch (e) { return undefined; }
    const box = showBox();
    let widget, timer;
    try {
        return await new Promise(resolve => {
            timer = setTimeout(resolve, ANSWER_LIMIT);
            const giveUp = () => { resolve(); return true; };
            widget = turnstile.render(box.querySelector('[data-widget]'), {
                sitekey: CONFIG.CAPTCHA_SITE_KEY, language: 'hu', appearance: 'interaction-only',
                callback: resolve, 'error-callback': giveUp, 'unsupported-callback': giveUp,
                'before-interactive-callback': () => { box.style.visibility = 'visible'; },
            });
        });
    } catch (e) {
        return undefined;
    } finally {
        clearTimeout(timer);
        if (widget) turnstile.remove(widget);
        box.remove();
    }
}
