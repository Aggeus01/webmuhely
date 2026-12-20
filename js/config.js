// Beallitasok. Ha a ket Supabase mezo ures, az oldal BEMUTATO modban fut:
// minden adat csak ebben a bongeszoben marad (localStorage), AI nincs.
// A kitolteset a README.md irja le. Az anon kulcs nyilvanos kulcs, nyugodtan lehet itt.
export const CONFIG = {
    SUPABASE_URL: 'https://xfayrqswpipipcfwearn.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_Cn-oUzauNtcwsL6ngJDyBg_VgJLtlOY',
    // a Supabase szerverfuggveny neve, ami a Claude-ot hivja (supabase/functions/ai)
    AI_FUNCTION: 'hyper-processor',
    APP_NAME: 'LinguaPort',
};

export const DEMO_MODE = !CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_ANON_KEY;
