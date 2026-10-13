// Builds the home page in every language from src/home.html and the strings in public/js/translations.js:
//   public/index.html (it), public/en/index.html, public/de/index.html, public/fr/index.html
// Usage: npm run build:home

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTranslations } from './lib/translations-file.mjs';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const SITE = 'https://oliodivaleria.it';

const LANGS = {
    it: { path: '/', file: 'public/index.html', ogLocale: 'it_IT', intl: 'it-IT', label: 'Italiano' },
    en: { path: '/en/', file: 'public/en/index.html', ogLocale: 'en_GB', intl: 'en-GB', label: 'English' },
    de: { path: '/de/', file: 'public/de/index.html', ogLocale: 'de_DE', intl: 'de-DE', label: 'Deutsch' },
    fr: { path: '/fr/', file: 'public/fr/index.html', ogLocale: 'fr_FR', intl: 'fr-FR', label: 'Français' }
};

const FLAGS = {
    it: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><rect width="213.3" height="480" fill="#009246"/><rect x="213.3" width="213.4" height="480" fill="#fff"/><rect x="426.7" width="213.3" height="480" fill="#ce2b37"/></svg>',
    en: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><path fill="#012169" d="M0 0h640v480H0z"/><path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"/><path fill="#C8102E" d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"/><path fill="#FFF" d="M241 0v480h160V0zM0 160v160h640V160z"/><path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z"/></svg>',
    de: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><rect width="640" height="160" fill="#000"/><rect y="160" width="640" height="160" fill="#D00"/><rect y="320" width="640" height="160" fill="#FFCE00"/></svg>',
    fr: '<svg class="flag-svg" viewBox="0 0 640 480" aria-hidden="true"><rect width="213.3" height="480" fill="#002395"/><rect x="213.3" width="213.4" height="480" fill="#fff"/><rect x="426.7" width="213.3" height="480" fill="#ED2939"/></svg>'
};

// Prices and sizes must match shop.html and the product pages (the cart keys items by name + size)
const PRODUCTS = [
    { name: 'MARASCA', page: '/prodotto-marasca.html', image: 'marasca', desc: 'home.products.marasca',
        cartImage: '/assets/olio-extravergine-biologico-bottiglia-marasca-1-litro.webp',
        variants: [{ size: '1 Litro', price: 15.99 }] },
    { name: 'GRANDOLIO', page: '/prodotto-grandolio.html', image: 'grandolio', desc: 'home.products.grandolio',
        cartImage: '/assets/olio-extravergine-biologico-bottiglia-grandolio-siciliano.webp',
        variants: [{ size: '250ml', price: 9.99 }, { size: '500ml', price: 11.99 }, { size: '750ml', price: 13.99 }] },
    { name: 'KING QUADRA', page: '/prodotto-king-quadra.html', image: 'king-quadra', desc: 'home.products.kingquadra',
        cartImage: '/assets/olio-extravergine-biologico-bottiglia-king-quadra-limited-edition.webp',
        variants: [{ size: '250ml', price: 9.99 }, { size: '500ml', price: 11.99 }] },
    { name: 'LATTA', page: '/prodotto-latta.html', image: 'latta', desc: 'home.products.latta',
        cartImage: '/assets/olio-extravergine-biologico-latta-3-litri-5-litri-siciliano.webp',
        variants: [{ size: '3 Litri', price: 47.99 }, { size: '5 Litri', price: 79.99 }] }
];

const FAQ_COUNT = 6;

const escapeAttr = (value) => String(value).replace(/&(?!(?:[a-z]+|#\d+);)/gi, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripTags = (html) => String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const absolute = (path) => SITE + path;

function buildPage(lang, dict) {
    const config = LANGS[lang];
    const t = (key) => {
        const value = dict[key];
        if (typeof value !== 'string') throw new Error(`[${lang}] missing translation "${key}"`);
        return value;
    };
    const money = (amount) => new Intl.NumberFormat(config.intl, { style: 'currency', currency: 'EUR' }).format(amount);
    const fromPrice = (amount) => t('home.price.from').replace('{price}', money(amount));
    const productPrice = (product) => {
        const lowest = Math.min(...product.variants.map(v => v.price));
        return product.variants.length > 1 ? fromPrice(lowest) : money(lowest);
    };
    const productAlt = (product) => t('home.products.alt').replace('{name}', product.name);

    const langSwitcher = [
        '                <div class="language-switcher">',
        `                    <button class="current-lang" type="button" aria-label="${escapeAttr(t('header.language'))}">${FLAGS[lang]} <span class="flag-text">${lang.toUpperCase()}</span> <i class="fas fa-chevron-down chevron" aria-hidden="true"></i></button>`,
        '                    <div class="lang-dropdown">',
        ...Object.entries(LANGS).map(([code, other]) =>
            `                        <a class="lang-btn${code === lang ? ' active' : ''}" data-lang="${code}" href="${other.path}" hreflang="${code}" lang="${code}"${code === lang ? ' aria-current="page"' : ''}>${FLAGS[code]} ${other.label}</a>`),
        '                    </div>',
        '                </div>'
    ].join('\n');

    const alternates = [
        ...Object.entries(LANGS).map(([code, other]) => `    <link rel="alternate" hreflang="${code}" href="${absolute(other.path)}" />`),
        `    <link rel="alternate" hreflang="x-default" href="${absolute('/')}" />`
    ].join('\n');

    // "product-card" / "product-image" are the hooks js/quick-add.js and css/quick-add.css expect
    const productCards = PRODUCTS.map(product => `                    <li class="product-card h-bottle">
                        <div class="product-image h-bottle__photo">
                            <a href="${product.page}" tabindex="-1" aria-hidden="true">
                                <img src="/assets/home/${product.image}-360.webp" srcset="/assets/home/${product.image}-360.webp 360w, /assets/home/${product.image}-720.webp 720w"
                                    sizes="(min-width: 1040px) 270px, 46vw" width="360" height="360" alt="${escapeAttr(productAlt(product))}" loading="lazy" decoding="async" />
                            </a>
                            <button class="quick-add-trigger" type="button" aria-label="${escapeAttr(`${t('home.products.quickAdd')}: ${product.name}`)}"
                                data-product="${product.name}" data-image="${product.cartImage}" data-variants="${escapeAttr(JSON.stringify(product.variants))}"><i class="fas fa-plus" aria-hidden="true"></i></button>
                        </div>
                        <h3 class="h-bottle__name"><a href="${product.page}">${product.name}</a></h3>
                        <p class="h-bottle__desc">${t(product.desc)}</p>
                        <p class="h-bottle__price">${productPrice(product)}</p>
                    </li>`).join('\n');

    const faqItems = Array.from({ length: FAQ_COUNT }, (_, i) => `                    <details class="h-faq__item"${i === 0 ? ' open' : ''}>
                        <summary>${t(`home.faq.q${i + 1}`)}</summary>
                        <p>${t(`home.faq.a${i + 1}`)}</p>
                    </details>`).join('\n');

    const pageUrl = absolute(config.path);
    const jsonld = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': ['Organization', 'LocalBusiness'],
                '@id': `${SITE}/#organization`,
                name: "l'Olio di Valeria",
                url: `${SITE}/`,
                logo: absolute('/assets/odvlogo.png'),
                image: absolute('/assets/odv-bott.jpg'),
                description: stripTags(t('home.meta.description')),
                foundingDate: '1987',
                telephone: '+39 327 309 8513',
                email: 'info@oliodivaleria.it',
                priceRange: '€€',
                vatID: 'IT02957530849',
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Via Alcide De Gasperi, 4',
                    addressLocality: 'San Biagio Platani',
                    addressRegion: 'AG',
                    postalCode: '92020',
                    addressCountry: 'IT'
                },
                geo: { '@type': 'GeoCoordinates', latitude: 37.5081, longitude: 13.5236 },
                sameAs: ['https://www.instagram.com/oliodivaleria/', 'https://www.facebook.com/OliodiValeria/', 'https://www.tiktok.com/@oliodivaleria']
            },
            {
                '@type': 'WebSite',
                '@id': `${SITE}/#website`,
                url: `${SITE}/`,
                name: "l'Olio di Valeria",
                inLanguage: ['it', 'en', 'de', 'fr'],
                publisher: { '@id': `${SITE}/#organization` }
            },
            {
                '@type': 'WebPage',
                '@id': `${pageUrl}#webpage`,
                url: pageUrl,
                name: stripTags(t('home.meta.title')),
                description: stripTags(t('home.meta.description')),
                inLanguage: lang,
                isPartOf: { '@id': `${SITE}/#website` },
                about: { '@id': `${SITE}/#organization` },
                primaryImageOfPage: absolute('/assets/odv-bott.jpg')
            },
            {
                '@type': 'ItemList',
                '@id': `${pageUrl}#bestsellers`,
                name: stripTags(t('home.products.title')),
                itemListElement: PRODUCTS.map((product, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                        '@type': 'Product',
                        name: `${product.name} – l'Olio di Valeria`,
                        description: stripTags(t(product.desc)),
                        url: absolute(product.page),
                        image: absolute(product.cartImage),
                        brand: { '@type': 'Brand', name: "l'Olio di Valeria" },
                        offers: {
                            '@type': 'AggregateOffer',
                            priceCurrency: 'EUR',
                            lowPrice: Math.min(...product.variants.map(v => v.price)).toFixed(2),
                            highPrice: Math.max(...product.variants.map(v => v.price)).toFixed(2),
                            offerCount: product.variants.length,
                            availability: 'https://schema.org/InStock',
                            seller: { '@id': `${SITE}/#organization` }
                        }
                    }
                }))
            },
            {
                '@type': 'FAQPage',
                '@id': `${pageUrl}#faq`,
                mainEntity: Array.from({ length: FAQ_COUNT }, (_, i) => ({
                    '@type': 'Question',
                    name: stripTags(t(`home.faq.q${i + 1}`)),
                    acceptedAnswer: { '@type': 'Answer', text: stripTags(t(`home.faq.a${i + 1}`)) }
                }))
            }
        ]
    };

    const vars = {
        lang,
        canonical: pageUrl,
        ogLocale: config.ogLocale,
        homePath: config.path,
        alternates,
        langSwitcher,
        productCards,
        faqItems,
        version: VERSION,
        jsonld: JSON.stringify(jsonld).replace(/</g, '\\u003c')
    };

    let html = TEMPLATE.replace(/\{\{(=|attr:|json:|url:|price:|from:|lines:)?([^{}\s]+)\}\}/g, (match, kind, name) => {
        switch (kind) {
            // Each <br>-separated line in its own mask, so the hero can reveal the slogan line by line
            case 'lines:': return t(name).split(/\s*<br\s*\/?>\s*/i)
                .map((line, i) => `<span class="h-line" style="--line: ${i}"><span class="h-line__inner">${line}</span></span>`).join('');
            case '=':
                if (!(name in vars)) throw new Error(`unknown build variable {{=${name}}}`);
                return vars[name];
            case 'attr:': return escapeAttr(stripTags(t(name)));
            case 'json:': return JSON.stringify(stripTags(t(name))).slice(1, -1).replace(/</g, '\\u003c');
            case 'url:': return encodeURIComponent(stripTags(t(name)));
            case 'price:': return money(Number(name));
            case 'from:': return fromPrice(Number(name));
            default: return t(name);
        }
    });

    // Strings from translations.js use page-relative links ("shop.html"): make them root-relative for /en/ etc.
    html = html.replace(/\b(href|src)="(?!\/|#|[a-z][a-z0-9+.-]*:)([^"]+)"/gi, '$1="/$2"');

    if (html.includes('{{')) throw new Error(`[${lang}] unreplaced placeholder near: ${html.slice(html.indexOf('{{'), html.indexOf('{{') + 60)}`);
    for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(block[1]);
    return html;
}

const TEMPLATE = readFileSync(root('src/home.html'), 'utf8').replace(/<!-- Template for the home page[\s\S]*?-->\n/, '');
// Cache-busting for the CSS/JS the home links to (Hosting caches them for 5 minutes)
const VERSION = new Date().toISOString().slice(0, 10).replace(/-/g, '');

const translations = loadTranslations();
for (const [lang, config] of Object.entries(LANGS)) {
    const html = buildPage(lang, translations[lang]);
    mkdirSync(dirname(root(config.file)), { recursive: true });
    writeFileSync(root(config.file), html);
    console.log(`${config.file.padEnd(22)} ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
}
