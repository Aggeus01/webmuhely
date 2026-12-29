// Londinium: napi emlékeztető értesítés a tanulók telefonjára (Web Push).
// Két hívási mód:
//  1. POST "x-cron-secret" fejléccel (a supabase/emlekezteto.sql időzítője hívja 5 percenként): akinek eljött az ideje, annak szól.
//  2. POST bejelentkezett felhasználóval, { endpoint }: próbaértesítés a saját készülékére.
// Titkot nem kell felvenni: az aláíró kulcspár az első futáskor készül el, és a reminder_config táblában marad.
// Telepítés: a függvény neve "emlekezteto", a "Verify JWT" kapcsoló legyen KI.
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const Json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const SITE = "https://aggeus01.github.io/webmuhely/";

// ---------- Web Push (RFC 8291 titkosítás, RFC 8292 aláírás) ----------
type Bytes = Uint8Array<ArrayBuffer>;
const enc = (s: string) => new TextEncoder().encode(s) as Bytes;
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)) as Bytes;
const join = (...parts: Uint8Array[]) => {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    return out as Bytes;
};
async function Hkdf(salt: Bytes, ikm: Bytes, info: Bytes, len: number) {
    const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, len * 8)) as Bytes;
}

async function Encrypt(text: string, p256dh: string, auth: string) {
    const ua = unb64u(p256dh), salt = crypto.getRandomValues(new Uint8Array(16)) as Bytes;
    const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]) as CryptoKeyPair;
    const as = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey)) as Bytes;
    const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
    const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256)) as Bytes;
    const ikm = await Hkdf(unb64u(auth), shared, join(enc("WebPush: info\0"), ua, as), 32);
    const cek = await Hkdf(salt, ikm, enc("Content-Encoding: aes128gcm\0"), 16);
    const nonce = await Hkdf(salt, ikm, enc("Content-Encoding: nonce\0"), 12);
    const aes = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
    const body = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, join(enc(text), new Uint8Array([2]))));
    return join(salt, new Uint8Array([0, 0, 16, 0, as.length]), as, body); // rekordméret: 4096
}

type Keys = { pub: string; priv: CryptoKey };
const ES = { name: "ECDSA", namedCurve: "P-256" };
async function LoadKeys(conf: { public_key: string | null; private_key: JsonWebKey | null }): Promise<Keys> {
    if (!conf.public_key || !conf.private_key) {
        const kp = await crypto.subtle.generateKey(ES, true, ["sign", "verify"]) as CryptoKeyPair;
        const pub = b64u(new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey)));
        const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
        // csak ha közben más nem írta be; utána azt használjuk, ami a táblában van
        await admin.from("reminder_config").update({ public_key: pub, private_key: jwk }).eq("id", true).is("public_key", null);
        const { data, error } = await admin.from("reminder_config").select("public_key,private_key").single();
        if (error || !data.public_key) throw new Error("Nem sikerült menteni az aláíró kulcsot: " + (error?.message || ""));
        conf = data;
    }
    return { pub: conf.public_key!, priv: await crypto.subtle.importKey("jwk", conf.private_key!, ES, false, ["sign"]) };
}
async function Vapid(endpoint: string, keys: Keys) {
    const part = (o: unknown) => b64u(enc(JSON.stringify(o)));
    const head = `${part({ typ: "JWT", alg: "ES256" })}.${part({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITE })}`;
    const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, keys.priv, enc(head));
    return `vapid t=${head}.${b64u(new Uint8Array(sig))}, k=${keys.pub}`;
}

// csak a böngészők valódi értesítő szervereire küldünk
const HOSTS = /^(fcm\.googleapis\.com|([\w-]+\.)*push\.services\.mozilla\.com|([\w-]+\.)*notify\.windows\.com|([\w-]+\.)*push\.apple\.com)$/;
type Device = { endpoint: string; p256dh: string; auth: string };
async function Push(d: Device, msg: { title: string; body: string }, keys: Keys): Promise<"sent" | "gone" | string> {
    if (!HOSTS.test(new URL(d.endpoint).hostname)) return "gone";
    const r = await fetch(d.endpoint, {
        method: "POST",
        headers: { Authorization: await Vapid(d.endpoint, keys), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "14400", Urgency: "high" },
        body: await Encrypt(JSON.stringify(msg), d.p256dh, d.auth),
        signal: AbortSignal.timeout(10000),
    });
    if (r.ok) { await r.body?.cancel(); return "sent"; }
    if (r.status === 404 || r.status === 410) { await r.body?.cancel(); return "gone"; } // a készüléken kikapcsolták vagy törölték
    return `${r.status} ${(await r.text()).slice(0, 150)}`;
}

// ---------- a szöveg ----------
type Row = Device & { name: string; today: string; due: number; streak: number; goal: Record<string, unknown> | null };
// a diak oldala elore megirja a szemelyes uzeneteit (js/encourage.js), es a user_state tablaban hagyja; ha a mai napra nincs, az altalanos megy
async function Personal(endpoint: string, today?: string): Promise<{ title: string; body: string } | null> {
    const { data: d } = await admin.from("reminders").select("user_id,tz").eq("endpoint", endpoint).maybeSingle();
    if (!d) return null;
    const { data: s } = await admin.from("user_state").select("value").eq("user_id", d.user_id).eq("key", "lp_biztato").maybeSingle();
    try {
        const saved = JSON.parse(s!.value), day = today || new Date().toLocaleDateString("sv-SE", { timeZone: d.tz });
        const [title, body] = saved.uid === d.user_id ? saved.days[day] : [];
        return typeof title === "string" && typeof body === "string" ? { title: title.slice(0, 100), body: body.slice(0, 250) } : null;
    } catch { return null; }
}
export function Message(r: Row) {
    const hi = r.name ? `${r.name}, ` : "";
    const up = (s: string) => hi ? s : s[0].toUpperCase() + s.slice(1);
    const title = hi + up(r.due ? `ma ${r.due} szó vár rád` : "jöhet a mai angol?");
    const day = Date.parse(r.today + "T12:00:00Z") / 86400000;
    const g = r.goal;
    const left = g && g.plans && !g.skipped && /^\d{4}-\d\d-\d\d$/.test(String(g.date)) ? Math.round(Date.parse(g.date + "T12:00:00Z") / 86400000 - day) : NaN;
    if (left === 0) return { title: `${hi}${up("ma van a vizsgád!")}`, body: "Sok sikert! Egy gyors bemelegítés még belefér." };
    if (left > 0 && left <= 60) return { title, body: `${g!.approx ? "Kb. " : "Még "}${left} nap a vizsgáig. Koppints, és ma is közelebb kerülsz.` };
    if (r.streak >= 2) return { title, body: `${r.streak} napja minden nap tanulsz. Pár perc, és ma sem szakad meg.` };
    const tips = [
        "Napi pár perc, és egyre többet tudsz. Koppints a mai feladatodért.",
        "Fejleszd ma is egy kicsit az angolod. A következő feladatod már vár.",
        "Egy rövid feladat, és a mai nap is számít. Kezdjük?",
    ];
    return { title, body: tips[Math.floor(day) % tips.length] };
}

Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    if (req.method !== "POST") return Json({ error: "Csak POST." }, 405);
    const { data: conf, error: ce } = await admin.from("reminder_config").select("cron_secret,public_key,private_key").single();
    if (ce) return Json({ error: "Előbb futtasd le a supabase/emlekezteto.sql fájlt. " + ce.message }, 500);

    // időzítő
    if (req.headers.has("x-cron-secret")) {
        if (req.headers.get("x-cron-secret") !== conf.cron_secret) return Json({ error: "Hibás jelszó." }, 401);
        const keys = await LoadKeys(conf);
        const { data, error } = await admin.rpc("reminders_claim");
        if (error) return Json({ error: error.message }, 500);
        const rows = (data || []) as Row[];
        let sent = 0; const errors: string[] = [];
        for (let i = 0; i < rows.length; i += 20) {
            await Promise.all(rows.slice(i, i + 20).map(async (r) => {
                try {
                    const res = await Push(r, await Personal(r.endpoint, r.today) || Message(r), keys);
                    if (res === "sent") sent++;
                    else if (res === "gone") await admin.from("reminders").delete().eq("endpoint", r.endpoint);
                    else errors.push(res);
                } catch (e) { errors.push((e as Error).message); }
            }));
        }
        if (errors.length) console.error("emlekezteto:", errors.slice(0, 5));
        return Json({ sent, errors: errors.length });
    }

    // próbaértesítés
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u } = await admin.auth.getUser(token);
    if (!u?.user) return Json({ error: "Jelentkezz be." }, 401);
    let body: { endpoint?: unknown };
    try { body = await req.json(); } catch { return Json({ error: "Hibás kérés." }, 400); }
    const { data: d } = await admin.from("reminders").select("endpoint,p256dh,auth,name,last_test").eq("user_id", u.user.id).eq("endpoint", String(body.endpoint || "")).maybeSingle();
    if (!d) return Json({ error: "Ezen a készüléken nincs bekapcsolva az emlékeztető." }, 404);
    if (d.last_test && Date.now() - Date.parse(d.last_test) < 20000) return Json({ error: "Várj egy kicsit a következő próbáig." }, 429);
    await admin.from("reminders").update({ last_test: new Date().toISOString() }).eq("endpoint", d.endpoint);
    const res = await Push(d, await Personal(d.endpoint) || { title: "Működik az emlékeztető!", body: `${d.name ? d.name + ", így" : "Így"} fogok szólni minden nap. Koppints a mai feladatodért.` }, await LoadKeys(conf));
    if (res === "gone") await admin.from("reminders").delete().eq("endpoint", d.endpoint);
    return res === "sent" ? Json({ sent: 1 }) : Json({ error: res === "gone" ? "Ez a feliratkozás lejárt. Kapcsold ki, majd be az emlékeztetőt." : "Az értesítő szerver hibát jelzett: " + res }, 502);
});
