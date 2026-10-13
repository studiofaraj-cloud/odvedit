// Writes the shared site header and footer (src/partials/site-*.html) into every page that has them.
// The home pages get them from scripts/build-home.mjs. Usage: npm run build:header
//
// Pages carry them between <!-- site-header:start … --> / <!-- site-header:end --> and
// <!-- site-footer:start … --> / <!-- site-footer:end -->. On the first run the old hand-written
// header (with its mobile menu and the shipping ticker) and footer are replaced; later runs only
// rewrite the marked blocks. The checkout has no footer, to keep the payment free of distractions.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadTranslations } from './lib/translations-file.mjs';
import { renderSiteFooter, renderSiteHeader } from './lib/site-header.mjs';
import { assetVersion } from './lib/template.mjs';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const PAGES = {
    'chisiamo.html': 'chisiamo',
    'aziendaagr.html': 'azienda',
    'qualita.html': 'qualita',
    'galleria.html': 'galleria',
    'dovesiamo.html': 'where',
    'contatti.html': 'contact',
    'faq.html': null,
    'shop.html': 'shop',
    'checkout.html': 'checkout',
    ...Object.fromEntries([
        'confezione-regalo', 'grandolio', 'king-quadra', 'king-rotonda', 'latta', 'lattina',
        'marasca', 'olea', 'spallata', 'spray', 'testa-di-moro-f', 'testa-di-moro-m'
    ].map(name => [`prodotto-${name}.html`, 'product']))
};

const VERSION = assetVersion(['css/site-header.css', 'css/site-footer.css', 'js/site-header.js']);
const START = /<!-- site-header:start[\s\S]*?<!-- site-header:end -->/;
const FOOTER = /<!-- site-footer:start[\s\S]*?<!-- site-footer:end -->/;

// End index of the element that opens at `start` (balanced on its own tag name)
function elementEnd(html, start) {
    const tag = html.slice(start).match(/^<([a-z]+)/i)[1];
    const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    re.lastIndex = start;
    let depth = 0;
    for (let m; (m = re.exec(html));) {
        depth += m[1] ? -1 : 1;
        if (depth === 0) return m.index + m[0].length;
    }
    throw new Error(`unclosed <${tag}> at ${start}`);
}

// First-run replacement of the old markup
function replaceOldHeader(html, rendered, file) {
    // Shipping ticker: its content moved into the header's top bar
    const ticker = html.search(/<div[^>]*class="shipping-ticker"/);
    if (ticker !== -1) {
        let from = ticker;
        const comment = html.lastIndexOf('<!-- Shipping Ticker -->', ticker);
        if (comment !== -1 && /^\s*$/.test(html.slice(comment + 24, ticker))) from = comment;
        html = html.slice(0, from) + html.slice(elementEnd(html, ticker));
    }

    const start = html.search(/<header class="header"/);
    if (start === -1) throw new Error(`${file}: no <header class="header">`);
    let end = elementEnd(html, start);

    // The old mobile menu (overlay + panel) follows the header
    for (const id of ['mobileMenuOverlay', 'mobileMenu']) {
        const rest = html.slice(end);
        const match = rest.match(new RegExp(`^(\\s*(?:<!--[^>]*-->\\s*)*)<div[^>]*id="${id}"`));
        if (match) end = elementEnd(html, end + match[1].length);
    }
    return html.slice(0, start) + rendered + html.slice(end);
}

// First-run replacement of the old <footer class="footer">
function replaceOldFooter(html, rendered, file) {
    const start = html.search(/<footer class="footer"/);
    if (start === -1) throw new Error(`${file}: no <footer class="footer">`);
    return html.slice(0, start) + rendered + html.slice(elementEnd(html, start));
}

function ensureAssets(html, withFooter) {
    html = html.replace(/\s*<link[^>]*href="\/css\/site-(?:header|footer)\.css[^"]*"[^>]*>/g, '')
        .replace(/\s*<script[^>]*src="\/js\/site-header\.js[^"]*"[^>]*><\/script>/g, '');
    const footerCss = withFooter ? `    <link rel="stylesheet" href="/css/site-footer.css?v=${VERSION}" />\n` : '';
    const assets = `\n    <link rel="stylesheet" href="/css/site-header.css?v=${VERSION}" />\n${footerCss}    <script defer src="/js/site-header.js?v=${VERSION}"></script>\n`;
    if (!html.includes('</head>')) throw new Error('no </head>');
    // The old mobile menu scripts have nothing left to drive
    html = html.replace(/\s*<script[^>]*src="(?:\/)?js\/(?:mobile-nav|mobile-menu-accessibility)\.js"[^>]*><\/script>/g, '');
    return html.replace('</head>', `${assets}</head>`);
}

// Page scripts that looked up the old header
const SCRIPT_FIXES = [
    ["document.querySelector('.header').offsetHeight || 80", "(document.querySelector('.sh') || {}).offsetHeight || 80"],
    ["const header = document.getElementById('header')", "const header = document.querySelector('.sh') || document.createElement('div')"],
    ["const header = document.querySelector('.header');", "const header = document.querySelector('.sh') || document.createElement('div');"]
];

const translations = loadTranslations();
for (const [file, page] of Object.entries(PAGES)) {
    const path = root(`public/${file}`);
    let html = readFileSync(path, 'utf8');
    const eol = html.includes('\r\n') ? '\r\n' : '\n';
    const rendered = renderSiteHeader('it', translations.it, page === 'checkout' ? { variant: 'checkout' } : { page }).replace(/\n/g, eol);

    html = START.test(html) ? html.replace(START, () => rendered) : replaceOldHeader(html, rendered, file);

    const withFooter = page !== 'checkout';
    if (withFooter) {
        const footer = renderSiteFooter('it', translations.it).replace(/\n/g, eol);
        html = FOOTER.test(html) ? html.replace(FOOTER, () => footer) : replaceOldFooter(html, footer, file);
    }
    html = ensureAssets(html, withFooter);
    for (const [from, to] of SCRIPT_FIXES) html = html.split(from).join(to);

    writeFileSync(path, html);
    console.log(`${file.padEnd(34)} ${page || '-'}`);
}
