// Londinium: heti haladás e-mailben szülőnek vagy tanárnak.
// Csak annak megy levél, aki a felkérő levélben elfogadta (confirmed_at). Hívási módok:
//  1. POST "x-cron-secret" fejléccel (vasárnap esti időzítő, supabase/heti-email.sql): minden elfogadott, aktív címzettnek.
//  2. POST bejelentkezett felhasználóval, { student_id }: azonnali küldés ennek a diáknak a címzettjeinek
//     (csak ha a hívó láthatja a diákot: maga a diák, a tanára vagy admin).
//  3. POST bejelentkezett felhasználóval, { invite: <címzett azonosítója> }: felkérő levél az új címre.
//  4. POST { answer: "yes" | "no", id, sig }: a címzett válasza a level.html oldalról (elfogadja, vagy soha többet ne írjunk).
// Telepítés: a függvény neve "weekly-report", a "Verify JWT" kapcsoló legyen KI (a hívót a függvény maga ellenőrzi).
// Titkok (Edge Functions > Secrets): MAIL_USER, MAIL_PASS. Közös az "ugyfelszolgalat" függvénnyel, ott már fel van véve.
import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@^11";

const CORS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const Json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const env = (k: string) => Deno.env.get(k) || "";
const admin = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
const SITE = (env("SITE_URL") || "https://aggeus01.github.io/webmuhely/").replace(/\/*$/, "/");
const HOUR = 3600_000, DAY = 24 * HOUR;
type Contact = { id: string; email: string; name: string; relation: string };

const Hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const EmailHash = async (email: string) => Hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email.trim().toLowerCase())));
// a levelben levo link alairasa: csak a cimzett kapja meg, a diak nem tudja helyette kitalalni
let signKey: Promise<CryptoKey> | null = null;
const SignKey = () => signKey ||= crypto.subtle.importKey("raw", new TextEncoder().encode(env("SUPABASE_SERVICE_ROLE_KEY")), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
const Sign = async (id: string) => Hex(await crypto.subtle.sign("HMAC", await SignKey(), new TextEncoder().encode(`report:${id}`)));
const SignOk = async (id: string, sig: string) => /^[0-9a-f]{64}$/.test(sig)
    && await crypto.subtle.verify("HMAC", await SignKey(), Uint8Array.from(sig.match(/../g)!, (h) => parseInt(h, 16)), new TextEncoder().encode(`report:${id}`));
const AnswerLink = async (id: string, answer: "yes" | "no") => `${SITE}level.html?a=${answer}&id=${id}&sig=${await Sign(id)}`;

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
    const [prof, dayRows, doneRows, fresh, learned, total, mis] = await Promise.all([
        admin.from("profiles").select("full_name,level").eq("id", studentId).maybeSingle(),
        admin.from("progress").select("module_id,score").eq("user_id", studentId).like("module_id", "day:%").order("module_id", { ascending: false }).limit(400),
        admin.from("progress").select("module_id,score").eq("user_id", studentId).not("module_id", "like", "day:%").gte("completed_at", from.toISOString()),
        admin.from("glossary").select("word").eq("user_id", studentId).gte("created_at", from.toISOString()).order("created_at"),
        admin.from("glossary").select("id", { count: "exact", head: true }).eq("user_id", studentId).gte("box", 3),
        admin.from("glossary").select("id", { count: "exact", head: true }).eq("user_id", studentId),
        admin.from("mistakes").select("category,created_at").eq("user_id", studentId).gte("created_at", prevFrom.toISOString()),
    ]);
    // hiányos adatból ne menjen ki téves jelentés
    const failed = [prof, dayRows, doneRows, fresh, learned, total, mis].find((r) => r.error);
    if (failed) throw new Error(failed.error!.message);
    const days = new Map((dayRows.data || []).map((p) => [String(p.module_id).slice(4), Number(p.score) || 0]));
    const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(now.getTime() - (6 - i) * DAY); return { d, pts: days.get(Day(d)) || 0 }; });
    const active = week.filter((x) => x.pts >= 10).length;
    const pts = week.reduce((a, x) => a + x.pts, 0);
    let streak = 0;
    for (let i = 0; i < 400; i++) { const k = Day(new Date(now.getTime() - i * DAY)); if ((days.get(k) || 0) >= 10) streak++; else if (i > 0) break; }
    const done = doneRows.data || [];
    const byKind: Record<string, number[]> = {};
    for (const p of done) (byKind[KindOf(String(p.module_id))] ||= []).push(Number(p.score) || 0);
    const avg = done.length ? Math.round(done.reduce((a, p) => a + (Number(p.score) || 0), 0) / done.length) : null;
    const m = mis.data || [];
    const misW = m.filter((x) => new Date(x.created_at) >= from), misP = m.length - misW.length;
    const cats = Object.entries(misW.reduce((o: Record<string, number>, x) => { o[x.category] = (o[x.category] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return { name: prof.data?.full_name || "A diák", level: prof.data?.level || "", from, now, week, active, pts, streak, done: done.length, avg, byKind, newWords: (fresh.data || []).map((x) => x.word), learned: learned.count || 0, total: total.count || 0, mis: misW.length, misP, cats };
}

// ==================== levelek ====================
type Letter = { subject: string; title: string; body: string; button: [string, string]; foot: string; stop: string };
const FONT = "font-family:'Open Sans','Segoe UI',Arial,Helvetica,sans-serif";
const P = (html: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6">${html}</p>`;

// ugyanaz a kinézet, mint az ügyfélszolgálat leveleié; stop: a letiltó link
function Page(m: Letter): string {
    return `<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(m.subject)}</title>
<style>@media (max-width:520px){.belso{padding-left:22px !important;padding-right:22px !important}.cim{font-size:22px !important}}</style></head>
<body style="margin:0;padding:0;background:#efe3e5"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#efe3e5"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td bgcolor="#610313"><img src="${esc(SITE)}img/email/fejlec.jpg" width="600" alt="LONDINIUM" style="display:block;width:100%;height:auto;border:0;${FONT};font-size:24px;font-weight:700;color:#ffffff;text-align:center"></td></tr>
<tr><td class="belso" style="padding:28px 44px 10px;${FONT};color:#2a1318"><h1 class="cim" style="margin:0 0 16px;font-size:26px;line-height:1.25;font-weight:800;color:#610313">${esc(m.title)}</h1>
${m.body}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 22px"><tr><td bgcolor="#a30f2d" style="border-radius:99px"><a href="${esc(m.button[1])}" style="display:inline-block;padding:14px 28px;${FONT};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none">${esc(m.button[0])}</a></td></tr></table></td></tr>
<tr><td class="belso" style="padding:0 44px 26px;${FONT};font-size:13px;line-height:1.55;color:#6f6165">${esc(m.foot)} <a href="${esc(m.stop)}" style="color:#6f6165">Nem kérek több levelet</a></td></tr>
</table></td></tr></table></body></html>`;
}
const Plain = (m: Letter) => `${m.title}\n\n${m.body.replace(/\s*\n\s*/g, " ").replace(/<table class="oszlopok".*?<\/table>/, "").replace(/<\/(p|li|td)>|<br>/g, "\n").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/ *\n[ \n]*/g, "\n").trim()}\n\n${m.button[0]}: ${m.button[1]}\n\n${m.foot}\nNem kérek több levelet: ${m.stop}`;

function ReportLetter(s: Awaited<ReturnType<typeof Summary>>, c: Contact, stop: string): Letter {
    const verdict = s.active >= 5 ? "Kiváló hét: szinte minden nap tanult. 🏆" : s.active >= 3 ? "Jó hét, rendszeresen tanult. 👍" : s.active >= 1 ? "Volt tanulás, de több napra lenne szükség (napi 10–15 perc is sokat számít)." : "Ezen a héten nem volt tanulás.";
    const max = Math.max(30, ...s.week.map((x) => x.pts));
    const DOW = ["V", "H", "K", "Sze", "Cs", "P", "Szo"];
    const bars = s.week.map((x) => `<td style="vertical-align:bottom;text-align:center;padding:0 5px"><div style="height:${Math.max(2, Math.round(x.pts / max * 60))}px;width:22px;margin:auto;background:${x.pts >= 10 ? "#a30f2d" : "#e2d3d6"};border-radius:4px"></div><span style="font-size:12px;color:#6f6165">${DOW[new Date(Day(x.d)).getUTCDay()]}</span></td>`).join("");
    const Tile = (n: string | number, label: string) => `<td width="25%" style="text-align:center;vertical-align:top;padding:12px 4px"><span style="font-size:24px;font-weight:800;color:#610313">${n}</span> <br/><span style="font-size:12px;color:#6f6165">${label}</span></td>`;
    const kinds = Object.entries(s.byKind).map(([k, v]) => `<li>${esc(k)}: ${v.length} db, átlag ${Math.round(v.reduce((a, b) => a + b, 0) / v.length)}%</li>`).join("");
    const more = s.newWords.length > 20 ? "…" : "";
    return {
        subject: `${s.name} heti angol jelentése: ${s.active}/7 aktív nap`,
        title: `${s.name} heti angoltanulása`,
        body: `${P(`Kedves ${esc(c.name || "Címzett")}!`)}
${P(`Így telt a hét (${Fmt(s.week[0].d)} – ${Fmt(s.now)})${s.level ? `, szint: ${esc(s.level)}` : ""}.`)}
<p style="margin:0 0 16px;background:#f7edef;border-radius:14px;padding:14px 18px;font-size:16px;line-height:1.5;font-weight:700">${verdict}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px"><tr>${Tile(`${s.active}/7`, "aktív nap")}${Tile(s.done, `feladat${s.avg != null ? `, átlag ${s.avg}%` : ""}`)}${Tile(s.newWords.length, "új szó")}${Tile(s.streak, "napos sorozat")}</tr></table>
<table class="oszlopok" role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 18px;height:84px"><tr>${bars}</tr></table>
${kinds ? `<p style="margin:0 0 4px;font-size:16px"><b>Amit csinált:</b></p><ul style="margin:0 0 16px;font-size:16px;line-height:1.6">${kinds}</ul>` : ""}
${P(`<b>Szókincs:</b> ${s.learned} megtanult szó, összesen ${s.total} a szószedetében.${s.newWords.length ? `<br>Új szavak: ${esc(s.newWords.slice(0, 20).join(", "))}${more}` : ""}`)}
${P(`<b>Hibák:</b> ${s.mis} ezen a héten (előző hét: ${s.misP}).${s.cats.length ? ` Leggyakoribb: ${s.cats.map(([k, n]) => `${esc(k)} (${n}×)`).join(", ")}.` : ""}`)}`,
        button: ["Londinium megnyitása", SITE],
        foot: "Ez egy automatikus heti levél a Londinium angoltanuló oldalról. Azért kapod, mert elfogadtad. Válaszolni rá nem kell.",
        stop,
    };
}

// ==================== küldés ====================
// a Gmail napi kerete kb. 500 levél; ezen a regisztrációs és az ügyfélszolgálati levelek is osztoznak
const MAX_MAILS = 200;
const NOT_SENT = "A levelet most nem sikerült elküldeni. Próbáld újra később.";
// a fiókkal vagy a kerettel van baj: a többi címzettnél is ugyanez lenne
class MailDown extends Error {}

let transport: ReturnType<typeof nodemailer.createTransport> | null = null;
async function Send(to: Contact, studentId: string, kind: "report" | "invite", m: Letter) {
    const user = env("MAIL_USER").trim(), pass = env("MAIL_PASS").replace(/\s+/g, ""); // a Gmail szóközökkel írja ki a jelszót
    if (!user || !pass) throw new MailDown("A levélküldés még nincs beállítva (hibakód: MAIL-1).");
    const { count, error } = await admin.from("support_mails").select("id", { count: "exact", head: true }).gte("sent_at", new Date(Date.now() - DAY).toISOString());
    if (error) throw new MailDown(error.message);
    if ((count || 0) >= MAX_MAILS) throw new MailDown("Mára elfogyott a kiküldhető levelek kerete. Próbáld újra holnap.");
    transport ||= nodemailer.createTransport({
        host: env("MAIL_HOST") || "smtp.gmail.com", port: Number(env("MAIL_PORT") || 465), secure: true, auth: { user, pass },
        connectionTimeout: 15_000, greetingTimeout: 15_000, socketTimeout: 25_000,
    });
    try {
        await transport.sendMail({
            from: { name: "Londinium", address: user }, to: to.email, subject: m.subject.replace(/\s+/g, " ").slice(0, 150), html: Page(m), text: Plain(m),
            headers: { "Auto-Submitted": "auto-generated", "List-Unsubscribe": `<${m.stop}>` },
        });
    } catch (e) {
        console.error("levél:", (e as Error).message);
        throw /^(EENVELOPE|EMESSAGE)$/.test(String((e as { code?: string }).code)) ? new Error(NOT_SENT) : new MailDown(NOT_SENT);
    }
    const log = await admin.from("support_mails").insert({ user_id: studentId, kind, ref: to.id });
    if (log.error) console.error("napló:", log.error.message);
}

async function SendFor(studentId: string, contacts: Contact[]) {
    const s = await Summary(studentId);
    let sent = 0; const errors: string[] = [];
    for (const c of contacts) {
        try {
            await Send(c, studentId, "report", ReportLetter(s, c, await AnswerLink(c.id, "no")));
            sent++;
            const { error } = await admin.from("report_contacts").update({ last_sent_at: new Date().toISOString() }).eq("id", c.id);
            // enélkül a következő körben ugyanaz a levél újra kimenne
            if (error) throw new MailDown(error.message);
        } catch (e) {
            errors.push(`${c.email}: ${(e as Error).message}`);
            if (e instanceof MailDown) return { sent, errors, down: true };
        }
    }
    return { sent, errors, down: false };
}

// a vasárnap esti kör; ami nem fér bele az időbe, azt az időzítő 10 perc múlva folytatja
async function Weekly() {
    const stopAt = Date.now() + 90_000;
    const { data, error } = await admin.from("report_contacts").select("id,student_id,email,name,relation").eq("active", true).not("confirmed_at", "is", null)
        .or(`last_sent_at.is.null,last_sent_at.lt.${new Date(Date.now() - 20 * HOUR).toISOString()}`).order("last_sent_at", { nullsFirst: true }).limit(MAX_MAILS);
    if (error) throw new Error(error.message);
    const byStudent = new Map<string, Contact[]>();
    for (const c of data) byStudent.set(c.student_id, [...(byStudent.get(c.student_id) || []), c]);
    for (const [studentId, contacts] of byStudent) {
        if (Date.now() > stopAt) return;
        // egy diák hibája ne állítsa meg a többiekét
        const r = await SendFor(studentId, contacts).catch((e) => ({ errors: [(e as Error).message], down: false }));
        if (r.errors.length) console.error("heti levél:", r.errors.length, "hiba");
        if (r.down) return;
    }
}

// ==================== felkérés és válasz ====================
// a felkero level szovege allando: semmi olyat nem tartalmaz, amit a diak irt be
async function InviteLetter(id: string): Promise<Letter> {
    return {
        subject: "Londinium: szeretnél heti tanulási összefoglalót kapni?",
        title: "Heti összefoglaló egy tanulóról",
        body: P("Kedves Címzett!")
            + P("A Londinium angoltanuló oldalon valaki ezt az e-mail címet adta meg, hogy ide küldjük egy tanuló heti összefoglalóját: hány napot tanult, milyen feladatokat csinált.")
            + P("Csak akkor küldjük, ha elfogadod."),
        button: ["Megnézem és elfogadom", await AnswerLink(id, "yes")],
        foot: "Ha nem tudod, miről van szó, nincs teendőd. Ha később sem szeretnél tőlünk ilyen felkérést kapni, itt letilthatod:",
        stop: await AnswerLink(id, "no"),
    };
}

// uj cimzett felkerese; a cimenkenti es naponkenti korlatot a report_invite tartja
async function Invite(contact: Contact & { student_id: string; confirmed_at: string | null }, uid: string): Promise<Response> {
    if (contact.confirmed_at) return Json({ error: "Ez a címzett már elfogadta a heti levelet." }, 400);
    const hash = await EmailHash(contact.email);
    const { data: free, error } = await admin.rpc("report_invite", { p_hash: hash, p_user: uid });
    if (error) return Json({ error: "A felkérés most nem küldhető el." }, 500);
    if (!free) return Json({ error: "Erre a címre most nem küldhető felkérés. Lehet, hogy nemrég már kapott, vagy ma már több címet is felvettél." }, 429);
    try {
        await Send(contact, contact.student_id, "invite", await InviteLetter(contact.id));
    } catch (e) {
        await admin.from("report_addresses").update({ invited_at: null }).eq("email_hash", hash);
        return Json({ error: (e as Error).message }, 502);
    }
    return Json({ invited: true });
}

async function BlockAddress(email: string) {
    await admin.from("report_addresses").upsert({ email_hash: await EmailHash(email), blocked_at: new Date().toISOString() });
    await admin.from("report_contacts").update({ active: false, confirmed_at: null }).eq("email", email);
}

// a cimzett valasza a level.html oldalrol
async function Answer(answer: unknown, id: string, sig: string): Promise<Response> {
    if (!/^[0-9a-f-]{36}$/i.test(id) || !await SignOk(id, sig)) return Json({ error: "Hibás vagy hiányos link." }, 400);
    const { data: c } = await admin.from("report_contacts").select("id,email").eq("id", id).maybeSingle();
    if (!c) return Json({ error: "Ez a felkérés már nem él: a tanuló közben törölte a címet." }, 404);
    if (answer === "no") { await BlockAddress(c.email); return Json({ ok: true }); }
    if (answer !== "yes") return Json({ error: "Hibás kérés." }, 400);
    const { data: blocked } = await admin.from("report_addresses").select("blocked_at").eq("email_hash", await EmailHash(c.email)).not("blocked_at", "is", null).maybeSingle();
    if (blocked) return Json({ error: "Ezt a címet korábban letiltottad, ezért nem küldünk rá levelet." }, 409);
    const { error } = await admin.from("report_contacts").update({ confirmed_at: new Date().toISOString(), active: true }).eq("id", id);
    return error ? Json({ error: "Most nem sikerült. Próbáld újra később." }, 500) : Json({ ok: true });
}

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    if (req.method !== "POST") return Json({ error: "Csak POST." }, 405);

    // heti idozito
    const given = req.headers.get("x-cron-secret");
    if (given) {
        const { data, error } = await admin.from("report_config").select("cron_secret").single();
        if (error) return Json({ error: "Előbb futtasd le a supabase/heti-email.sql fájlt." }, 500);
        if (given !== data.cron_secret) return Json({ error: "Hibás jelszó." }, 401);
        const work = Weekly().catch((e) => console.error("heti levél:", (e as Error).message));
        // a hívó (az adatbázis) nem vár: a munka a válasz után fut tovább
        const rt = (globalThis as unknown as { EdgeRuntime?: { waitUntil(p: Promise<unknown>): void } }).EdgeRuntime;
        if (rt) rt.waitUntil(work); else await work;
        return Json({ ok: true });
    }

    let body: Record<string, unknown>;
    try { body = await req.json(); } catch { return Json({ error: "Hibás kérés." }, 400); }
    if (body.answer) return await Answer(body.answer, String(body.id || ""), String(body.sig || ""));

    // bejelentkezett felhasznalo: felkeres vagy azonnali kuldes
    const auth = req.headers.get("Authorization") || "";
    const userClient = createClient(env("SUPABASE_URL"), env("SUPABASE_ANON_KEY"), { global: { headers: { Authorization: auth } } });
    const { data: u } = await userClient.auth.getUser();
    if (!u?.user) return Json({ error: "Jelentkezz be." }, 401);
    const cols = "id,student_id,email,name,relation,last_sent_at,confirmed_at";
    if (body.invite) {
        const { data: c } = await userClient.from("report_contacts").select(cols).eq("id", String(body.invite)).maybeSingle();
        return c ? await Invite(c, u.user.id) : Json({ error: "Ezt a címzettet nem találjuk." }, 404);
    }
    const sid = String(body.student_id || u.user.id);
    // a felhasznalo sajat jogaival kerjuk le: az RLS (can_see) dont, hogy lathatja-e
    const { data: cs, error } = await userClient.from("report_contacts").select(cols).eq("student_id", sid).eq("active", true).not("confirmed_at", "is", null);
    if (error) return Json({ error: error.message }, 400);
    if (!cs?.length) return Json({ error: "Még egyik címzett sem fogadta el a heti levelet." }, 400);
    // visszaeles ellen: egy cimre legfeljebb oranként egy kezi kuldes
    const hourAgo = new Date(Date.now() - HOUR).toISOString();
    const ready = cs.filter((c) => !c.last_sent_at || c.last_sent_at < hourAgo);
    if (!ready.length) return Json({ error: "Az elmúlt egy órában már ment levél ezekre a címekre. Később próbáld újra." }, 429);
    try {
        const { sent, errors } = await SendFor(sid, ready);
        return Json({ sent, errors });
    } catch (e) { console.error("heti levél:", (e as Error).message); return Json({ error: NOT_SENT }, 500); }
});
