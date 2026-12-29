// Beallitasok. Ha a ket Supabase mezo ures, az oldal BEMUTATO modban fut:
// minden adat csak ebben a bongeszoben marad (localStorage), AI nincs.
// A kitolteset a README.md irja le. Az anon kulcs nyilvanos kulcs, nyugodtan lehet itt.
export const CONFIG = {
    SUPABASE_URL: 'https://xfayrqswpipipcfwearn.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_Cn-oUzauNtcwsL6ngJDyBg_VgJLtlOY',
    // a Supabase szerverfuggveny neve, ami a Claude-ot hivja (supabase/functions/ai)
    AI_FUNCTION: 'hyper-processor',
    // a heti jelentes e-mailt kuldo edge fuggveny neve (supabase/functions/weekly-report)
    REPORT_FUNCTION: 'weekly-report',
    // a napi emlekeztetot kuldo edge fuggveny neve (supabase/functions/emlekezteto)
    REMINDER_FUNCTION: 'emlekezteto',
    // a Kapcsolat oldalon megjeleno e-mail cim (a tulajdonos kerte, hogy nyilvanos legyen)
    CONTACT_EMAIL: 'londinium.angol@gmail.com',
    // a „nem vagyok robot” ellenorzes nyilvanos kulcsa (Cloudflare Turnstile, Site Key); uresen ki van kapcsolva, a README irja le
    CAPTCHA_SITE_KEY: '',
    APP_NAME: 'Londinium',
};

export const DEMO_MODE = !CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_ANON_KEY;
