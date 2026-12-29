// A keresek beszelgetesenek kozos rajza (Kapcsolat es Beerkezett keresek oldal), es varakozas az AI valaszara.
import { esc } from './ui.js';
import { attachList } from './attach.js';

export const When = (iso) => new Date(iso).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
// a keres azonositoja; ugyanez all a levelekben (supabase/functions/ugyfelszolgalat)
export const ticketCode = (f) => f?.ticket_no ? `LON-${f.ticket_no}` : '';
export const linkButton = (link) => /^#\/[\w\/-]+$/.test(link || '') ? `<a class="btn btn-sm btn-ink mt-2" href="${esc(link)}">Megnyitom ezt a részt</a>` : '';

// messages: [{ who: 'ai' | 'staff' | 'user', body, link, created_at, name }]; user: hogyan nevezzuk a kerdezot
export const thread = (messages, user) => messages.map(m => `<div class="lp-sup-m ${m.who}">
    <div class="small text-muted"><b>${m.who === 'ai' ? 'AI segítő' : m.who === 'staff' ? esc(m.name || 'Londinium') : esc(user)}</b> · ${esc(When(m.created_at))}</div>
    <div class="lp-sup-t">${esc(m.body)}</div>${attachList(m.files)}${linkButton(m.link)}</div>`).join('');

// 3 masodpercenkent megnezi, megjott-e, amire varunk; magatol leall, ha elhagytak az oldalt, vagy letelt az ido
export function waitFor(root, check, sec = 90) {
    const until = Date.now() + sec * 1000;
    const tick = async () => {
        if (!root.isConnected) return;
        const done = await check(Date.now() > until).catch(() => false);
        if (!done && Date.now() <= until) setTimeout(tick, 3000);
    };
    setTimeout(tick, 3000);
}
