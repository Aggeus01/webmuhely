// LinguaPort: heti haladás e-mail szülőnek / tanárnak (Brevo ingyenes e-mail API, napi 300 levél).
// Három hívási mód:
//  1. POST bejelentkezett felhasználóval, { student_id }: azonnali küldés ennek a diáknak a címzettjeinek
//     (csak ha a hívó láthatja a diákot: maga a diák, a tanára vagy admin).
//  2. POST "x-cron-secret: <CRON_SECRET>" fejléccel (heti időzítő): minden aktív címzettnek, akinek 6 napja nem ment levél.
//  3. GET ?unsub=<token>: leiratkozás (a levél alján lévő link).
// Titkok (Edge Functions > Secrets): BREVO_API_KEY, REPORT_FROM (a Brevóban hitelesített feladó címe),
// CRON_SECRET (tetszőleges hosszú jelszó), SITE_URL (pl. https://aggeus01.github.io/webmuhely/).
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const Json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const Html = (body: string, status = 200) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;max-width:520px;margin:40px auto;padding:0 16px">${body}</body>`, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const FN_URL = `${Deno.env.get("SUPABASE_URL")}/functions/v1/weekly-report`;
const SITE = Deno.env.get("SITE_URL") || "";
const DAY = 86400000;

const KIND: [RegExp, string][] = [
    [/^x-/, "Próbavizsga"], [/^(l|lg|lx|listen)-/, "Hallás"], [/^g-/, "Nyelvtan"], [/^drill-/, "Mondatgyakorló"],
    [/^verbs-/, "Rendhagyó igék"], [/^hm-/, "Magyar hibák"], [/^placement$/, "Szintfelmérő"], [/^(r|read|lib)-/, "Olvasás"],
    [/^(w|letter)-/, "Írás"], [/^(s|speak)-/, "Beszéd"],
];
const KindOf = (id: string) => (KIND.find(([re]) => re.test(id)) || [null, "Egyéb feladat"])[1];
const Day = (d: Date) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Budapest" }); // ÉÉÉÉ-HH-NN
const Fmt = (d: Date) => d.toLocaleDateString("hu-HU", { timeZone: "Europe/Budapest", month: "long", day: "numeric" });

async function Summary(studentId: string) {
    const now = new Date(), from = new Date(now.getTime() - 7 * DAY), prevFrom = new Date(now.getTime() - 14 * DAY);
    const [prof, prog, gloss, mis] = await Promise.all([
        admin.from("profiles").select("full_name,level").eq("id", studentId).maybeSingle(),
        admin.from("progress").select("module_id,score,completed_at").eq("user_id", studentId),
        admin.from("glossary").select("word,box,created_at").eq("user_id", studentId),
        admin.from("mistakes").select("category,created_at").eq("user_id", studentId).gte("created_at", prevFrom.toISOString()),
    ]);
    const rows = prog.data || [];
    const days = new Map(rows.filter((p) => String(p.module_id).startsWith("day:")).map((p) => [String(p.module_id).slice(4), Number(p.score) || 0]));
    const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(now.getTime() - (6 - i) * DAY); return { d, pts: days.get(Day(d)) || 0 }; });
    const active = week.filter((x) => x.pts >= 10).length;
    const pts = week.reduce((a, x) => a + x.pts, 0);
    let streak = 0;
    for (let i = 0; i < 400; i++) { const k = Day(new Date(now.getTime() - i * DAY)); if ((days.get(k) || 0) >= 10) streak++; else if (i > 0) break; }
    const done = rows.filter((p) => !String(p.module_id).startsWith("day:") && new Date(p.completed_at) >= from);
    const byKind: Record<string, number[]> = {};
    for (const p of done) (byKind[KindOf(String(p.module_id))] ||= []).push(Number(p.score) || 0);
    const avg = done.length ? Math.round(done.reduce((a, p) => a + (Number(p.score) || 0), 0) / done.length) : null;
    const g = gloss.data || [];
    const newWords = g.filter((x) => new Date(x.created_at) >= from).map((x) => x.word);
    const learned = g.filter((x) => (x.box || 0) >= 3).length;
    const m = mis.data || [];
    const misW = m.filter((x) => new Date(x.created_at) >= from), misP = m.length - misW.length;
    const cats = Object.entries(misW.reduce((o: Record<string, number>, x) => { o[x.category] = (o[x.category] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return { name: prof.data?.full_name || "A diák", level: prof.data?.level || "", from, now, week, active, pts, streak, done: done.length, avg, byKind, newWords, learned, total: g.length, mis: misW.length, misP, cats };
}

function Mail(s: Awaited<ReturnType<typeof Summary>>, c: { name: string; relation: string; unsub_token: string }) {
    const verdict = s.active >= 5 ? "Kiváló hét: szinte minden nap tanult. 🏆" : s.active >= 3 ? "Jó hét, rendszeresen tanult. 👍" : s.active >= 1 ? "Volt tanulás, de több napra lenne szükség (napi 10–15 perc is sokat számít)." : "Ezen a héten nem volt tanulás.";
    const max = Math.max(30, ...s.week.map((x) => x.pts));
    const DOW = ["V", "H", "K", "Sze", "Cs", "P", "Szo"];
    const bars = s.week.map((x) => `<td style="vertical-align:bottom;text-align:center;padding:0 3px"><div style="height:${Math.max(2, Math.round(x.pts / max * 60))}px;width:18px;margin:auto;background:${x.pts >= 10 ? "#2f9e44" : "#dee2e6"};border-radius:3px"></div><div style="font-size:11px;color:#6c757d">${DOW[x.d.getDay()]}</div></td>`).join("");
    const kinds = Object.entries(s.byKind).map(([k, v]) => `<li>${esc(k)}: ${v.length} db, átlag ${Math.round(v.reduce((a, b) => a + b, 0) / v.length)}%</li>`).join("");
    const unsub = `${FN_URL}?unsub=${c.unsub_token}`;
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#23272b">
<div style="background:#343a40;color:#fff;padding:14px 18px;border-bottom:3px solid #e2343a"><b style="font-size:18px">Lingua<span style="color:#ff8a8e">Port</span></b> · heti angol jelentés</div>
<div style="padding:16px 18px;border:1px solid #e3e6ea;border-top:0">
<p>Kedves ${esc(c.name || c.relation)}!</p>
<p><b>${esc(s.name)}</b> ${esc(s.level)} heti angoltanulása (${Fmt(s.from)} – ${Fmt(s.now)}):</p>
<p style="background:#fff3bf;padding:8px 10px;border-radius:4px">${verdict}</p>
<table style="width:100%;text-align:center;margin:8px 0"><tr>
<td><div style="font-size:22px;font-weight:bold">${s.active}/7</div><div style="font-size:12px;color:#6c757d">aktív nap</div></td>
<td><div style="font-size:22px;font-weight:bold">${s.done}</div><div style="font-size:12px;color:#6c757d">elvégzett feladat${s.avg != null ? ` · ${s.avg}%` : ""}</div></td>
<td><div style="font-size:22px;font-weight:bold">${s.newWords.length}</div><div style="font-size:12px;color:#6c757d">új szó</div></td>
<td><div style="font-size:22px;font-weight:bold">${s.streak}</div><div style="font-size:12px;color:#6c757d">napos sorozat</div></td></tr></table>
<table style="margin:6px auto 10px;height:80px"><tr>${bars}</tr></table>
${kinds ? `<p style="margin-bottom:4px"><b>Amit csinált:</b></p><ul style="margin-top:0">${kinds}</ul>` : ""}
<p><b>Szókincs:</b> ${s.learned} megtanult szó (összesen ${s.total} a szószedetében).${s.newWords.length ? `<br><span style="color:#6c757d;font-size:13px">Új szavak: ${esc(s.newWords.slice(0, 20).join(", "))}${s.newWords.length > 20 ? "…" : ""}</span>` : ""}</p>
<p><b>Hibák:</b> ${s.mis} ezen a héten (előző hét: ${s.misP}).${s.cats.length ? ` Leggyakoribb: ${s.cats.map(([k, n]) => `${esc(k)} (${n}×)`).join(", ")}.` : ""}</p>
${SITE ? `<p><a href="${esc(SITE)}" style="color:#e2343a">LinguaPort megnyitása</a></p>` : ""}
<p style="font-size:12px;color:#6c757d;border-top:1px solid #e3e6ea;padding-top:8px">Ez egy automatikus heti levél a LinguaPort angoltanuló oldalról, mert ${esc(s.name)} vagy a tanára megadta ezt a címet. Válaszolni rá nem kell.
<a href="${unsub}" style="color:#6c757d">Leiratkozás</a></p></div></div>`;
    return { subject: `${s.name} heti angol jelentése: ${s.active}/7 aktív nap`, html };
}

async function Send(to: string, subject: string, html: string) {
    const key = Deno.env.get("BREVO_API_KEY"), from = Deno.env.get("REPORT_FROM");
    if (!key || !from) throw new Error("Hiányzik a BREVO_API_KEY vagy a REPORT_FROM titok.");
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json" },
        body: JSON.stringify({ sender: { name: "LinguaPort", email: from }, to: [{ email: to }], subject, htmlContent: html }),
    });
    if (!r.ok) throw new Error(`Brevo hiba (${r.status}): ${(await r.text()).slice(0, 200)}`);
}

async function SendFor(studentId: string, contacts: { id: string; email: string; name: string; relation: string; unsub_token: string }[]) {
    if (!contacts.length) return { sent: 0, errors: [] as string[] };
    const s = await Summary(studentId);
    let sent = 0; const errors: string[] = [];
    for (const c of contacts) {
        try {
            const m = Mail(s, c);
            await Send(c.email, m.subject, m.html);
            await admin.from("report_contacts").update({ last_sent_at: new Date().toISOString() }).eq("id", c.id);
            sent++;
        } catch (e) { errors.push(`${c.email}: ${(e as Error).message}`); }
    }
    return { sent, errors };
}

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    const url = new URL(req.url);

    // leiratkozas
    if (req.method === "GET") {
        const t = url.searchParams.get("unsub") || "";
        if (!/^[0-9a-f-]{36}$/i.test(t)) return Html("<h2>Hibás link.</h2>", 400);
        const { data } = await admin.from("report_contacts").update({ active: false }).eq("unsub_token", t).select("email").maybeSingle();
        return Html(data ? "<h2>Leiratkoztál.</h2><p>Erre a címre többé nem küldünk heti jelentést a LinguaPortról.</p>" : "<h2>Ezt a címet nem találtuk.</h2><p>Lehet, hogy már leiratkoztál.</p>");
    }
    if (req.method !== "POST") return Json({ error: "Csak POST." }, 405);

    // heti idozito
    const secret = Deno.env.get("CRON_SECRET");
    if (secret && req.headers.get("x-cron-secret") === secret) {
        const since = new Date(Date.now() - 6 * DAY).toISOString();
        const { data, error } = await admin.from("report_contacts").select("id,student_id,email,name,relation,unsub_token,last_sent_at").eq("active", true);
        if (error) return Json({ error: error.message }, 500);
        const due = (data || []).filter((c) => !c.last_sent_at || c.last_sent_at < since);
        const by = new Map<string, typeof due>();
        for (const c of due) by.set(c.student_id, [...(by.get(c.student_id) || []), c]);
        let sent = 0; const errors: string[] = [];
        for (const [sid, cs] of by) { const r = await SendFor(sid, cs); sent += r.sent; errors.push(...r.errors); }
        return Json({ sent, errors });
    }

    // azonnali kuldes bejelentkezett felhasznalotol
    const auth = req.headers.get("Authorization") || "";
    const userClient = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
    const { data: u } = await userClient.auth.getUser();
    if (!u?.user) return Json({ error: "Jelentkezz be." }, 401);
    let body: Record<string, unknown>;
    try { body = await req.json(); } catch { return Json({ error: "Hibás kérés." }, 400); }
    const sid = String(body.student_id || u.user.id);
    // a felhasznalo sajat jogaival kerjuk le: az RLS (can_see) dont, hogy lathatja-e
    const { data: cs, error } = await userClient.from("report_contacts").select("id,email,name,relation,unsub_token,last_sent_at").eq("student_id", sid).eq("active", true);
    if (error) return Json({ error: error.message }, 400);
    if (!cs?.length) return Json({ error: "Nincs aktív címzett ennél a diáknál." }, 400);
    // visszaeles ellen: egy cimre legfeljebb oranként egy kezi kuldes
    const hourAgo = new Date(Date.now() - 3600000).toISOString();
    const ready = cs.filter((c) => !c.last_sent_at || c.last_sent_at < hourAgo);
    if (!ready.length) return Json({ error: "Az elmúlt egy órában már ment levél ezekre a címekre. Később próbáld újra." }, 429);
    return Json(await SendFor(sid, ready));
});
