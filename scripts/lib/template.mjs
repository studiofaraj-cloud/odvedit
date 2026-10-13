// Placeholder filling shared by the home page and the site header builds.
//   {{key}}        translation, raw HTML        {{attr:key}}  translation, escaped for attributes
//   {{json:key}}   translation, JSON string      {{url:key}}   translation, URL-encoded
//   {{lines:key}}  translation split on <br>, each line in its own mask (hero slogans)
//   {{price:9.9}}  amount in the page's locale    {{from:9.9}}  "from 9,90 €" in the page's language
//   {{=name}}      value computed by the build

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const LOCALES = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };

// Cache-busting ?v= for linked CSS/JS: a fingerprint of their content, so the URL changes
// exactly when a file changes (Hosting lets browsers keep CSS/JS for 5 minutes)
export function assetVersion(publicPaths) {
    const hash = createHash('sha256');
    for (const path of publicPaths) hash.update(readFileSync(fileURLToPath(new URL(`../../public/${path}`, import.meta.url))));
    return hash.digest('hex').slice(0, 10);
}

export const escapeAttr = (value) => String(value)
    .replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const stripTags = (html) => String(html)
    .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export function translator(lang, dict) {
    return (key) => {
        const value = dict[key];
        if (typeof value !== 'string') throw new Error(`[${lang}] missing translation "${key}"`);
        return value;
    };
}

export function fillTemplate(template, { lang, dict, vars = {} }) {
    const t = translator(lang, dict);
    const money = (amount) => new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'EUR' }).format(amount);
    return template.replace(/\{\{(=|attr:|json:|url:|price:|from:|lines:)?([^{}\s]+)\}\}/g, (match, kind, name) => {
        switch (kind) {
            case '=':
                if (!(name in vars)) throw new Error(`unknown build variable {{=${name}}}`);
                return vars[name];
            case 'attr:': return escapeAttr(stripTags(t(name)));
            case 'json:': return JSON.stringify(stripTags(t(name))).slice(1, -1).replace(/</g, '\\u003c');
            case 'url:': return encodeURIComponent(stripTags(t(name)));
            case 'price:': return money(Number(name));
            case 'from:': return t('home.price.from').replace('{price}', money(Number(name)));
            case 'lines:': return t(name).split(/\s*<br\s*\/?>\s*/i)
                .map((line, i) => `<span class="h-line" style="--line: ${i}"><span class="h-line__inner">${line}</span></span>`).join('');
            default: return t(name);
        }
    });
}

// Strings from translations.js use page-relative links ("shop.html"): make them root-relative
export const rootRelativeLinks = (html) => html.replace(/\b(href|src)="(?!\/|#|[a-z][a-z0-9+.-]*:)([^"]+)"/gi, '$1="/$2"');
