// Site text lives in src/ as nested objects whose leaves hold the four languages side by side:
//   export default { about: { hero: { title: { it: 'La nostra storia', en: 'Our story', de: '…', fr: '…' } } } }
// A leaf can also be a plain string when the text is the same in every language (names, addresses).
// flatten() turns such a module into { it: { 'about.hero.title': '…' }, en: {…}, … }.

export const LANGS = ['it', 'en', 'de', 'fr'];

const isLeaf = (value) => typeof value === 'string'
    || (value && typeof value === 'object' && typeof value.it === 'string');

export function flatten(tree, prefix = '', out = Object.fromEntries(LANGS.map(lang => [lang, {}]))) {
    for (const [name, value] of Object.entries(tree)) {
        const key = prefix ? `${prefix}.${name}` : name;
        if (!isLeaf(value)) {
            if (!value || typeof value !== 'object') throw new Error(`text "${key}": expected an object, got ${typeof value}`);
            flatten(value, key, out);
            continue;
        }
        for (const lang of LANGS) {
            const text = typeof value === 'string' ? value : value[lang];
            if (typeof text !== 'string') throw new Error(`text "${key}": no ${lang.toUpperCase()} version`);
            if (key in out[lang]) throw new Error(`text "${key}" is defined twice`);
            out[lang][key] = text;
        }
    }
    return out;
}

// Several flattened tables into one dictionary per language; a key may only be defined once
export function mergeText(...tables) {
    const out = Object.fromEntries(LANGS.map(lang => [lang, {}]));
    for (const table of tables) {
        for (const lang of LANGS) {
            for (const [key, value] of Object.entries(table[lang] || {})) {
                if (key in out[lang] && out[lang][key] !== value) throw new Error(`text "${key}" is defined twice with different values`);
                out[lang][key] = value;
            }
        }
    }
    return out;
}
