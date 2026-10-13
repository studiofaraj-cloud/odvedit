// Renders the shared site header (src/partials/site-header*.html) for one page.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { escapeAttr, fillTemplate, translator } from './template.mjs';

const root = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

export const HOME_PATHS = { it: '/', en: '/en/', de: '/de/', fr: '/fr/' };
const LABELS = { it: 'Italiano', en: 'English', de: 'Deutsch', fr: 'Français' };

const FLAGS = {
    it: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><rect width="213.3" height="480" fill="#009246"/><rect x="213.3" width="213.4" height="480" fill="#fff"/><rect x="426.7" width="213.3" height="480" fill="#ce2b37"/></svg>',
    en: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><path fill="#012169" d="M0 0h640v480H0z"/><path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"/><path fill="#C8102E" d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"/><path fill="#FFF" d="M241 0v480h160V0zM0 160v160h640V160z"/><path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z"/></svg>',
    de: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><rect width="640" height="160" fill="#000"/><rect y="160" width="640" height="160" fill="#D00"/><rect y="320" width="640" height="160" fill="#FFCE00"/></svg>',
    fr: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><rect width="213.3" height="480" fill="#002395"/><rect x="213.3" width="213.4" height="480" fill="#fff"/><rect x="426.7" width="213.3" height="480" fill="#ED2939"/></svg>'
};

// Which nav entries a page highlights
const CURRENT = {
    home: ['home'], shop: ['shop'], product: ['shop'], where: ['where'], contact: ['contact'],
    chisiamo: ['about', 'chisiamo'], azienda: ['about', 'azienda'], qualita: ['about', 'qualita'], galleria: ['about', 'galleria']
};
const CURRENT_KEYS = ['home', 'about', 'chisiamo', 'azienda', 'qualita', 'galleria', 'shop', 'where', 'contact'];

/**
 * @param {string} lang page language (static language pages) or 'it' for client-translated pages
 * @param {object} dict translations for lang
 * @param {object} options
 *   staticLang: the page exists in this language at its own address, so the language buttons are links
 *   alternates: { it: '/chisiamo.html', en: '/en/chisiamo.html', … } the same page in the other languages
 *               (a language the page doesn't exist in falls back to that language's home)
 *   page: key of CURRENT, for aria-current
 *   overlay: header floats over the hero (home)
 *   variant: 'checkout' for the reduced checkout header
 */
export function renderSiteHeader(lang, dict, { staticLang = false, alternates = {}, page = null, overlay = false, variant = 'default' } = {}) {
    const t = translator(lang, dict);
    // Links are written for Italian; the build points them at the page language afterwards
    const homePath = '/';

    // The language links carry hreflang, which tells the build to leave their address alone
    const buttons = Object.keys(HOME_PATHS).map((code) => {
        const active = code === lang ? ' active' : '';
        const label = `${FLAGS[code]} <span>${LABELS[code]}</span>`;
        return staticLang
            ? `                        <a class="lang-btn${active}" data-lang="${code}" href="${alternates[code] || HOME_PATHS[code]}" hreflang="${code}" lang="${code}"${active ? ' aria-current="page"' : ''}>${label}</a>`
            : `                        <button class="lang-btn${active}" type="button" data-lang="${code}" lang="${code}">${label}</button>`;
    });
    const langSwitcher = [
        '                <div class="language-switcher sh__lang">',
        `                    <button class="current-lang" type="button" aria-haspopup="true" aria-label="${escapeAttr(t('header.language'))}" data-i18n-aria-label="header.language">${FLAGS[lang]}<span class="flag-text">${lang.toUpperCase()}</span><svg class="chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`,
        '                    <div class="lang-dropdown">',
        ...buttons,
        '                    </div>',
        '                </div>'
    ].join('\n');

    const highlighted = new Set(CURRENT[page] || []);
    const vars = { homePath, langSwitcher, shellClass: overlay ? ' sh-shell--overlay' : '' };
    for (const key of CURRENT_KEYS) vars[`current:${key}`] = highlighted.has(key) ? ' aria-current="page"' : '';

    const file = variant === 'checkout' ? 'src/partials/site-header-checkout.html' : 'src/partials/site-header.html';
    return fillTemplate(readFileSync(root(file), 'utf8'), { lang, dict, vars }).trim();
}

/** The shared site footer (src/partials/site-footer.html) for one page. */
export function renderSiteFooter(lang, dict) {
    const vars = { homePath: '/', year: String(new Date().getFullYear()) };
    return fillTemplate(readFileSync(root('src/partials/site-footer.html'), 'utf8'), { lang, dict, vars }).trim();
}
