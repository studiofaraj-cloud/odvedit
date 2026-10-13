// Writes the shared site header (src/partials/site-header*.html) into every page that has one.
// The home pages get it from scripts/build-home.mjs. Usage: npm run build:header
//
// Pages carry the header between <!-- site-header:start … --> and <!-- site-header:end -->.
// On the first run the old hand-written header, its mobile menu and the shipping ticker are
// replaced; later runs only rewrite the marked block.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadTranslations } from './lib/translations-file.mjs';
import { renderSiteHeader } from './lib/site-header.mjs';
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

const VERSION = assetVersion(['css/site-header.css', 'js/site-header.js']);
const START = /<!-- site-header:start[\s\S]*?<!-- site-header:end -->/;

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

function ensureAssets(html) {
    html = html.replace(/\s*<link[^>]*href="\/css\/site-header\.css[^"]*"[^>]*>/g, '')
        .replace(/\s*<script[^>]*src="\/js\/site-header\.js[^"]*"[^>]*><\/script>/g, '');
    const assets = `\n    <link rel="stylesheet" href="/css/site-header.css?v=${VERSION}" />\n    <script defer src="/js/site-header.js?v=${VERSION}"></script>\n`;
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
    html = ensureAssets(html);
    for (const [from, to] of SCRIPT_FIXES) html = html.split(from).join(to);

    writeFileSync(path, html);
    console.log(`${file.padEnd(34)} ${page || '-'}`);
}
