// Shipping zones and rates - single source for checkout.js and checkout-ui.js.
// The rates are also advertised in the "Spedizione" banners (product pages, shop.html,
// checkout.html, translations.js t_41e7d15c / t_b3de9194 / t_8f26acd4): keep them in sync.

export const ITALY_RATE = 9.90;
export const ITALY_FREE_SHIPPING_FROM = 100;
export const EUROPE_RATE = 24.90;
export const INTERNATIONAL_RATE = 47.90;

export const EUROPE_COUNTRIES = [
    // European Union
    'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR',
    'HU', 'IE', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK',
    // Rest of Europe
    'AD', 'CH', 'GB', 'IS', 'LI', 'MC', 'NO', 'SM', 'VA'
];

// Countries offered in the checkout dropdown (plus "OTHER")
export const CHECKOUT_COUNTRIES = ['IT', ...EUROPE_COUNTRIES];

export function calculateShipping(subtotal, country) {
    if (country === 'IT') {
        // Compare in cents so float sums like 99.99999 don't miss the threshold
        const isFree = Math.round(subtotal * 100) >= ITALY_FREE_SHIPPING_FROM * 100;
        return isFree ? 0 : ITALY_RATE;
    }
    if (EUROPE_COUNTRIES.includes(country)) {
        return EUROPE_RATE;
    }
    // Anything else, including "OTHER" with a country we couldn't recognise
    return INTERNATIONAL_RATE;
}

// Names customers look for that differ from the official one ("Olanda", not "Paesi Bassi")
const LABEL_OVERRIDES = {
    it: { NL: 'Paesi Bassi (Olanda)', CZ: 'Repubblica Ceca' },
    en: { NL: 'Netherlands (Holland)' },
    de: { NL: 'Niederlande (Holland)' },
    fr: { NL: 'Pays-Bas (Hollande)' }
};

export function canLocalizeCountryNames() {
    return typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function';
}

const displayNamesByLang = {};

function officialCountryName(code, lang) {
    try {
        if (!displayNamesByLang[lang]) {
            displayNamesByLang[lang] = new Intl.DisplayNames([lang], { type: 'region' });
        }
        return displayNamesByLang[lang].of(code) || code;
    } catch (e) {
        return code;
    }
}

export function countryName(code, lang) {
    const override = LABEL_OVERRIDES[lang] && LABEL_OVERRIDES[lang][code];
    return override || officialCountryName(code, lang);
}

// Languages whose official country names are accepted when typed in "Specifica Paese"
const ALIAS_LANGS = ['it', 'en', 'de', 'fr', 'nl', 'es', 'pt'];

// Native, colloquial and constituent-country names that Intl.DisplayNames doesn't produce
const EXTRA_ALIASES = {
    IT: ['italia', 'italy'],
    NL: ['olanda', 'holland', 'hollande', 'holanda', 'the netherlands', 'nederland', 'paesi bassi'],
    GB: ['uk', 'england', 'inghilterra', 'angleterre', 'scotland', 'scozia', 'wales', 'galles',
         'northern ireland', 'irlanda del nord', 'nordirland', 'great britain', 'gran bretagna',
         'grossbritannien', 'grande bretagne', 'britain'],
    DE: ['deutschland', 'monaco di baviera'],
    CH: ['schweiz', 'suisse', 'svizzera', 'svizra', 'switzerland'],
    AT: ['osterreich', 'oesterreich'],
    BE: ['belgie', 'belgique', 'belgien'],
    LU: ['letzebuerg', 'luxemburg'],
    DK: ['danmark'],
    SE: ['sverige'],
    FI: ['suomi'],
    NO: ['norge', 'noreg'],
    IS: ['iceland', 'islanda'],
    IE: ['eire', 'ireland'],
    PL: ['polska'],
    CZ: ['cesko', 'ceska republika', 'czech republic', 'czechia'],
    SK: ['slovensko'],
    SI: ['slovenija'],
    HR: ['hrvatska'],
    HU: ['magyarorszag'],
    GR: ['ellada', 'hellas', 'greece'],
    BG: ['balgariya', 'bulgariya'],
    LT: ['lietuva'],
    LV: ['latvija'],
    EE: ['eesti'],
    CY: ['kypros', 'kibris'],
    ES: ['espana'],
    VA: ['vaticano', 'citta del vaticano', 'stato della citta del vaticano', 'vatican',
         'holy see', 'santa sede'],
    SM: ['san marino', 'repubblica di san marino'],
    MC: ['monaco', 'principato di monaco', 'principaute de monaco'],
    LI: ['liechtenstein'],
    AD: ['andorra', 'andorre']
};

function normalizeCountryText(text) {
    return String(text || '')
        .toLowerCase()
        .replace(/ß/g, 'ss')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

let aliasIndex = null;

function getAliasIndex() {
    if (aliasIndex) {
        return aliasIndex;
    }
    const byAlias = new Map();
    const add = (alias, code) => {
        const key = normalizeCountryText(alias);
        if (key && !byAlias.has(key)) {
            byAlias.set(key, code);
        }
    };
    // Explicit aliases first: they win if an Intl name ever collides with one
    Object.entries(EXTRA_ALIASES).forEach(([code, aliases]) => aliases.forEach(alias => add(alias, code)));
    if (canLocalizeCountryNames()) {
        ALIAS_LANGS.forEach(lang => {
            CHECKOUT_COUNTRIES.forEach(code => {
                add(officialCountryName(code, lang), code);
                add(countryName(code, lang), code);
            });
        });
    }
    aliasIndex = byAlias;
    return aliasIndex;
}

// Maps free text typed under "Altro..." to a country code from the dropdown, or null.
// Only whole names match, never words inside a longer name ("New South Wales" is not Wales).
// "Olanda" -> "NL", "Amsterdam, Netherlands" -> "NL", "Netherlands (Holland)" -> "NL", "USA" -> null
export function resolveCountryCode(text) {
    const index = getAliasIndex();
    const candidates = [text, ...String(text || '').split(/[,;/()[\]|]+|\s-\s/)];
    for (const candidate of candidates) {
        const code = index.get(normalizeCountryText(candidate));
        if (code) {
            return code;
        }
    }
    return null;
}
