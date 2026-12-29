// Admin > Beallitasok: elofizetesi csomagok, es hogy ki melyikben van.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { FEATURES } from '../features.js';
import { modifyGate } from '../modify.js';
import { AI_DEFAULTS, AI_MODES, limitOf } from './aimodes.js';

export const plansBox = () => `<div class="lp-box" id="lp_g_plans"><h3 class="h6 fw-bold"><i class="fa-solid fa-layer-group text-danger me-1"></i>Előfizetési csomagok</h3>
        <p class="small text-muted mb-2">A csomagok mondják meg, ki mit lát és mennyi AI-t használhat. Fizetés még nincs: a csomagot te rendeled hozzá a felhasználóhoz, akinek nincs, az az <b>alapértelmezett</b> csomagban van. Ha egy csomagban kikapcsolsz egy menüpontot, a csomag tagjai nem látják. Az AI-keret üresen hagyva a szerepkör szerinti keret. A tanár és diák szerepkör a jogosultságokat adja (pl. Tanári oldal), az admin mindig mindent lát.</p>
        <div id="lp_plans"></div>
    </div>`;

export function wirePlans(main, { app, users, overrides, again, done }) {
    let plans = JSON.parse(JSON.stringify(app.plans || []));
    let defPlan = app.default_plan || plans[0]?.id || '';
    const PB = main.querySelector('#lp_plans');
    const Slug = (t) => (String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'csomag').slice(0, 30);
    const uplan = {}; // csomag-hozzarendelesek, amik a Menteskor mennek el
    const Collect = () => {
        PB.querySelectorAll('[data-pname]').forEach(i => { const p = plans[+i.dataset.pname]; if (p) p.name = i.value.trim() || p.name; });
        const d = PB.querySelector('input[name=lp_pdef]:checked'); if (d) defPlan = d.value;
        plans.forEach(p => { p.modules = {}; p.ai = {}; });
        PB.querySelectorAll('[data-pmod]').forEach(i => { const [k, f] = i.dataset.pmod.split('|'); if (!i.checked) plans[+k].modules[f] = false; });
        PB.querySelectorAll('[data-pai]').forEach(i => { const [k, m] = i.dataset.pai.split('|'); if (String(i.value).trim() !== '') plans[+k].ai[m] = limitOf(i.value); });
    };
    const RenderPlans = () => {
        if (!plans.length) {
            PB.innerHTML = `<div class="small mb-2">Még nincs csomag: most mindenki mindent lát, a szerepkör szerinti beállításokkal.</div>
                <button class="btn btn-lp btn-sm" id="lp_plans_make"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Csomagok létrehozása (Ingyenes, Alap, Prémium)</button>`;
            PB.querySelector('#lp_plans_make').addEventListener('click', () => {
                plans = [{ id: 'ingyenes', name: 'Ingyenes', modules: {}, ai: {} }, { id: 'alap', name: 'Alap', modules: {}, ai: {} }, { id: 'premium', name: 'Prémium', modules: {}, ai: {} }];
                defPlan = 'premium';
                RenderPlans();
                toast('Csomagok előkészítve (mindenki a Prémiumban, minden bekapcsolva). A Mentés gombbal véglegesítsd.', 5000);
            });
            return;
        }
        const head = `<th>Funkció</th>${plans.map((p, k) => `<th style="min-width:140px"><input class="form-control form-control-sm fw-bold" data-pname="${k}" value="${esc(p.name)}" maxlength="40">
            <label class="small fw-normal d-block mt-1"><input type="radio" class="form-check-input me-1" name="lp_pdef" value="${esc(p.id)}" ${p.id === defPlan ? 'checked' : ''}>alapértelmezett</label>
            ${plans.length > 1 ? `<button class="btn btn-link btn-sm text-danger p-0" data-pdel="${k}">törlés</button>` : ''}</th>`).join('')}`;
        PB.innerHTML = `<div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr>${head}</tr></thead><tbody>
                <tr><td colspan="${plans.length + 1}" class="fw-bold bg-light">Menüpontok</td></tr>
                ${FEATURES.map(f => `<tr><td><i class="fa-solid ${f.icon} me-1 text-muted"></i>${esc(f.label)}</td>${plans.map((p, k) => `<td class="text-center"><input type="checkbox" class="form-check-input" data-pmod="${k}|${f.id}" ${p.modules?.[f.id] === false ? '' : 'checked'}></td>`).join('')}</tr>`).join('')}
                <tr><td colspan="${plans.length + 1}" class="fw-bold bg-light">AI-keret naponta (üres = szerepkör szerint, 0 = tiltva, -1 = korlátlan)</td></tr>
                ${AI_MODES.map(([m, n]) => `<tr><td>${esc(n)}</td>${plans.map((p, k) => `<td><input type="number" min="-1" class="form-control form-control-sm" data-pai="${k}|${m}" value="${p.ai?.[m] ?? ''}" placeholder="szerepkör"></td>`).join('')}</tr>`).join('')}
            </tbody></table></div>
            <div class="d-flex flex-wrap gap-2 mb-3"><button class="btn btn-outline-secondary btn-sm" id="lp_plans_add"><i class="fa-solid fa-plus me-1"></i>Új csomag</button></div>
            <details><summary class="small fw-bold">Ki melyik csomagban van?</summary>
                <table class="table table-sm small mt-2 mb-0"><tbody>${users.filter(u => u.role !== 'admin').map(u => {
                    const o = overrides.find(x => x.user_id === u.id) || {};
                    return `<tr><td>${esc(u.full_name || u.email)} <span class="text-muted">(${u.role === 'teacher' ? 'tanár' : 'diák'})</span></td><td style="width:220px"><select class="form-select form-select-sm" data-uplan="${esc(u.id)}">
                        <option value="">alapértelmezett (${esc((plans.find(p => p.id === defPlan) || {}).name || '')})</option>
                        ${plans.map(p => `<option value="${esc(p.id)}" ${((u.id in uplan) ? uplan[u.id] : o.plan) === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></td></tr>`;
                }).join('')}</tbody></table></details>`;
        PB.querySelector('#lp_plans_add').addEventListener('click', () => {
            Collect();
            let id = Slug('csomag-' + (plans.length + 1)); while (plans.some(p => p.id === id)) id += 'x';
            plans.push({ id, name: 'Új csomag', modules: {}, ai: {} });
            RenderPlans();
        });
        PB.querySelectorAll('[data-pdel]').forEach(b => b.addEventListener('click', () => {
            Collect();
            const [gone] = plans.splice(+b.dataset.pdel, 1);
            if (defPlan === gone.id) defPlan = plans[0].id;
            RenderPlans();
            toast(`A(z) „${gone.name}” csomag törölve. Mentsd el; a tagjai az alapértelmezett csomagba kerülnek.`, 4000);
        }));
        PB.querySelectorAll('[data-uplan]').forEach(sel => sel.addEventListener('change', () => { uplan[sel.dataset.uplan] = sel.value || null; }));
    };
    RenderPlans();
    modifyGate(main.querySelector('#lp_g_plans'), { resource: 'settings.plans', label: 'Beállítások › Előfizetési csomagok', onCancel: again, onSave: async () => {
        if (plans.length) Collect();
        await store.appSettingsPatch({ plans, default_plan: defPlan }, { ai: AI_DEFAULTS });
        for (const [uid, plan] of Object.entries(uplan)) {
            const o = overrides.find(x => x.user_id === uid) || { ai: {}, modules: {} };
            await store.userSettingsSave(uid, o.ai || {}, o.modules || {}, plan);
        }
        done('Csomagok elmentve.');
    } });
}
