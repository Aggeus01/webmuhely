// A kozos bank anyagait (content_items) a bekuldo bongeszoje irja, ezert a tartalmukban nem bizhatunk.
// A szovegeket az oldalak esc()-vel irjak ki; itt a szamok lesznek biztosan szamok, a szinek pedig szinkodok.
const NUMBERS = new Set(['done', 'total', 'words', 'pages', 'min', 'max', 'min_words', 'max_words', 'minutes', 'set', 'answer_index']);
const COLORS = new Set(['bg', 'colors']);
const COLOR = /^#[0-9a-f]{3,8}$/i;

function clean(value, key) {
    if (COLORS.has(key)) return Array.isArray(value) && value.length === 2 && value.every(c => COLOR.test(c)) ? value : undefined;
    if (Array.isArray(value)) return value.map(v => clean(v, ''));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v, k)]));
    return NUMBERS.has(key) && value != null ? Number(value) || 0 : value;
}

// egy sor a kozos bankbol; a data a teljes anyag, a meta a listakhoz kert osszefoglalo
export const cleanContent = (row) => row && { ...row, data: clean(row.data, 'data'), meta: clean(row.meta, 'meta') };
