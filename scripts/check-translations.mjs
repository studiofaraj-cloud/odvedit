// Checks public/js/translations.js for the mistakes found in October 2026:
// translated brand names, broken HTML, find-and-replace leftovers, untranslated strings.
// Usage: node scripts/check-translations.mjs [--verbose]   (exit code 1 if anything is wrong)

import { fileURLToPath } from 'node:url';
import { LANGS, loadTranslations } from './lib/translations-file.mjs';

export { loadTranslations };

// The brand is always "l'Olio di Valeria", in every language
const BRAND_VARIANTS = /Valeria[-\s]?[öÖ]l|Huile\s+(de\s+)?Val[ée]ria|Valeria'?s?\s+Oil|Oil\s+of\s+Valeria|Olio\s+Valeria\b/i;
// "LebensmittelONLINESHOPe": a word replaced inside another word
const UPPERCASE_INSIDE_WORD = /[a-zàèéìòùäöüß][A-ZÄÖÜ]{4,}[a-zäöüß]/;
const UPPERCASE_CLASS = /class="[^"]*[A-Z]{2,}[^"]*"/;
// Words an old find-and-replace put in the wrong places ("Geschäft" -> "Onlineshop", "boutique" -> "épicerie fine")
const REPLACE_LEFTOVERS = /ÉPICERIE FINE|Onlineshops?bedingungen|in ein Onlineshop|^100% CERTIFIÉ BIOLOGIQUE et/;
const RELATIVE_SITE_LINK = /href="(?!https?:\/\/|mailto:)[^"]*oliodivaleria\.it/;
const VOID_TAGS = new Set(['br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'wbr']);

// Strings that are legitimately the same in every language (names, addresses, codes)
const SAME_AS_ITALIAN_ALLOWED = /^(?:[A-ZÀ-Ú0-9\s'’&.,:()\-–+/@€%]+|[\w.+-]+@[\w.-]+|\+?[\d\s]+|.*\b(?:Via|Contrada|San Biagio Platani)\b.*|Slow Food|Gourmet|Spray|Olea|Marasca|Grandolio|Spallata)$/;

function unbalancedTags(html) {
    const stack = [];
    for (const match of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g)) {
        const [, closing, rawName, selfClosing] = match;
        const name = rawName.toLowerCase();
        if (VOID_TAGS.has(name) || selfClosing) continue;
        if (!closing) {
            stack.push(name);
        } else if (stack[stack.length - 1] === name) {
            stack.pop();
        } else {
            return `unexpected </${name}>`;
        }
    }
    return stack.length ? `unclosed <${stack.join('>, <')}>` : null;
}

// Tags with the attributes that must not change between languages (links, images, classes).
// Text, alt, title and aria-label may differ.
function markupSignature(html) {
    return Array.from(html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?[a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g), ([, name, attrs]) => {
        const kept = Array.from(attrs.matchAll(/\b(href|src|class|id|data-i18n|type|style)\s*=\s*"([^"]*)"/gi), ([, attr, value]) => `${attr.toLowerCase()}=${value}`);
        return `<${name.toLowerCase()} ${kept.join(' ')}>`;
    });
}

function markupDifference(italian, translated) {
    if (!/[<>]/.test(italian) && !/[<>]/.test(translated)) return null;
    const a = markupSignature(italian);
    const b = markupSignature(translated);
    const index = a.findIndex((tag, i) => tag !== b[i]);
    if (index === -1 && a.length === b.length) return null;
    const at = index === -1 ? Math.min(a.length, b.length) : index;
    return `markup differs from Italian at tag ${at + 1}: ${a[at] || '(none)'} vs ${b[at] || '(none)'}`;
}

export function checkTranslations(translations) {
    const problems = [];
    const add = (lang, key, issue, value) => problems.push({ lang, key, issue, value });
    const italianKeys = Object.keys(translations.it);

    for (const lang of LANGS) {
        const dict = translations[lang] || {};
        for (const key of italianKeys) {
            if (!(key in dict)) add(lang, key, 'missing key', '');
        }
        for (const [key, value] of Object.entries(dict)) {
            if (typeof value !== 'string') continue;
            if (BRAND_VARIANTS.test(value)) add(lang, key, 'translated brand name', value);
            if (UPPERCASE_INSIDE_WORD.test(value.replace(/<[^>]+>/g, ' '))) add(lang, key, 'uppercase leftover inside a word', value);
            if (UPPERCASE_CLASS.test(value)) add(lang, key, 'uppercase class name', value);
            if (REPLACE_LEFTOVERS.test(value)) add(lang, key, 'find-and-replace leftover', value);
            if (RELATIVE_SITE_LINK.test(value)) add(lang, key, 'relative link to oliodivaleria.it (404)', value);
            const tags = unbalancedTags(value);
            if (tags) add(lang, key, `broken HTML: ${tags}`, value);
            if (lang !== 'it' && typeof translations.it[key] === 'string') {
                const difference = markupDifference(translations.it[key], value);
                if (difference) add(lang, key, 'markup differs from Italian', `${difference.slice(0, 220)} ⟶ ${value}`);
            }
            if (lang !== 'it' && value === translations.it[key] && /[a-zà-ú]{4,}\s+[a-zà-ú]{3,}/.test(value.replace(/<[^>]+>/g, ' '))
                && !SAME_AS_ITALIAN_ALLOWED.test(value.replace(/<[^>]+>/g, '').trim())) {
                add(lang, key, 'not translated (same as Italian)', value);
            }
        }
    }
    return problems;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
    const problems = checkTranslations(loadTranslations());
    const verbose = process.argv.includes('--verbose');
    const byIssue = {};
    for (const p of problems) (byIssue[p.issue] ||= []).push(p);
    for (const [issue, list] of Object.entries(byIssue)) {
        console.log(`\n${issue}: ${list.length}`);
        for (const p of verbose ? list : list.slice(0, 8)) {
            console.log(`  [${p.lang}] ${p.key}: ${p.value.slice(0, 140).replace(/\s+/g, ' ')}`);
        }
        if (!verbose && list.length > 8) console.log(`  … ${list.length - 8} more (--verbose)`);
    }
    // Untranslated text is a warning: some pages outside the home page are still Italian-only
    const errors = problems.filter(p => !p.issue.startsWith('not translated'));
    console.log(errors.length
        ? `\n${errors.length} errors, ${problems.length - errors.length} warnings`
        : `translations.js: no errors (${problems.length} warnings)`);
    process.exit(errors.length ? 1 : 0);
}
