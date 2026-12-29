// Admin > Beallitasok: AI-hasznalat es koltseg.
import { esc } from '../ui.js';
import { ModeName, Usd } from './aimodes.js';

const today = () => new Date().toISOString().slice(0, 10);
const monthStart = () => today().slice(0, 8) + '01';

// ebben a honapban a legtobbet hasznalok: [azonosito, { calls, cost }]
export function topUsers(usage) {
    const month = monthStart(), byUser = {};
    usage.filter(r => r.day >= month).forEach(r => { const x = byUser[r.user_id] || (byUser[r.user_id] = { calls: 0, cost: 0 }); x.calls += r.calls || 0; x.cost += Number(r.cost_usd || 0); });
    return Object.entries(byUser).sort((a, b) => b[1].cost - a[1].cost || b[1].calls - a[1].calls).slice(0, 10);
}

export function usageBox({ ai, usage, names }) {
    const month = monthStart();
    const week = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
    const Sum = (rows) => rows.reduce((a, r) => ({ calls: a.calls + (r.calls || 0), tin: a.tin + Number(r.in_tok || 0), tout: a.tout + Number(r.out_tok || 0), cost: a.cost + Number(r.cost_usd || 0) }), { calls: 0, tin: 0, tout: 0, cost: 0 });
    const tD = Sum(usage.filter(r => r.day === today())), tW = Sum(usage.filter(r => r.day >= week)), tM = Sum(usage.filter(r => r.day >= month));
    const byMode = {};
    usage.filter(r => r.day >= month).forEach(r => Object.entries(r.modes || {}).forEach(([k, v]) => { byMode[k] = (byMode[k] || 0) + v; }));
    const top = topUsers(usage);
    const pct = ai.budget_usd > 0 ? Math.min(100, Math.round(100 * tM.cost / ai.budget_usd)) : 0;

    return `<div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-chart-pie text-danger me-1"></i>AI-használat és költség</h3>
        <div class="row g-2 text-center mb-2">
            ${[['Ma', tD], ['Utolsó 7 nap', tW], ['Ebben a hónapban', tM]].map(([t, x]) => `<div class="col-md-4"><div class="border rounded p-2"><div class="small text-muted">${t}</div><div class="fs-4 fw-bold">${Usd(x.cost)}</div><div class="small text-muted">${x.calls} kérés</div></div></div>`).join('')}
        </div>
        ${ai.budget_usd > 0 ? `<div class="small mb-1">Havi plafon: <b>${Usd(tM.cost)}</b> / ${Usd(Number(ai.budget_usd))} (${pct}%). Ha elfogy, a hónap végéig csak az admin használhatja az AI-t.</div>
            <div class="progress mb-2" style="height:8px"><div class="progress-bar ${pct >= 80 ? 'bg-danger' : 'bg-success'}" style="width:${pct}%"></div></div>` : '<div class="small text-muted mb-2">Nincs havi plafon beállítva.</div>'}
        <div class="row g-3">
            <div class="col-md-6"><div class="small fw-bold mb-1">Funkciónként (e hónap)</div>
                ${Object.keys(byMode).length ? `<table class="table table-sm small mb-0"><tbody>${Object.entries(byMode).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${esc(ModeName(k))}</td><td class="text-end">${v} db</td></tr>`).join('')}</tbody></table>` : '<div class="small text-muted">Még nincs adat.</div>'}</div>
            <div class="col-md-6"><div class="small fw-bold mb-1">Legtöbbet használók (e hónap)</div>
                ${top.length ? `<table class="table table-sm small mb-0"><tbody>${top.map(([id, x]) => `<tr><td>${esc(names[id] || 'ismeretlen')}</td><td class="text-end">${x.calls} kérés</td><td class="text-end">${Usd(x.cost)}</td></tr>`).join('')}</tbody></table>` : '<div class="small text-muted">Még nincs adat.</div>'}</div>
        </div>
        <div class="small text-muted mt-2">A költség becslés, a pontos összeg a szolgáltató számláján látszik.</div>
    </div>`;
}
