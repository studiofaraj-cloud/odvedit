// The home page: /, /en/, /de/, /fr/
import { escapeAttr, stripTags } from '../../../scripts/lib/template.mjs';
import { absolute, ORGANIZATION_ID, WEBSITE_ID, webPage } from '../../../scripts/lib/seo.mjs';
import { highestPrice, lowestPrice } from '../../content/products.mjs';

// The four bestsellers on the shelf, with their short description in text.mjs
const BESTSELLERS = [
    ['marasca', 'home.products.marasca'],
    ['grandolio', 'home.products.grandolio'],
    ['king-quadra', 'home.products.kingquadra'],
    ['latta', 'home.products.latta']
];
const FAQ_COUNT = 6;

const cartVariants = (product) => escapeAttr(JSON.stringify(product.variants.map(({ size, price }) => ({ size, price }))));

export default {
    slug: 'index.html',
    nav: 'home',
    overlay: true,
    bodyClass: 'home',
    css: ['css/home.css'],
    scripts: [{ src: 'js/home.js', defer: true }],

    preload: () => `    <link rel="preload" as="image" type="image/webp" href="/assets/home/slide-1-1024.webp"
        imagesrcset="/assets/home/slide-1-640.webp 640w, /assets/home/slide-1-1024.webp 1024w" imagesizes="100vw" />`,

    meta: ({ t }) => ({ title: t('home.meta.title'), description: t('home.meta.description'), image: '/assets/odv-bott.jpg' }),

    vars({ t, money, from, path, product }) {
        // "product-card" / "product-image" are the hooks js/quick-add.js and css/quick-add.css expect
        const productCards = BESTSELLERS.map(([slug, desc]) => {
            const item = product(slug);
            const alt = t('home.products.alt').replace('{name}', item.name);
            const price = item.variants.length > 1 ? from(lowestPrice(item)) : money(lowestPrice(item));
            return `                    <li class="product-card h-bottle">
                        <div class="product-image h-bottle__photo">
                            <a href="${path(`prodotto-${slug}.html`)}" tabindex="-1" aria-hidden="true">
                                <img src="/assets/home/${slug}-360.webp" srcset="/assets/home/${slug}-360.webp 360w, /assets/home/${slug}-720.webp 720w"
                                    sizes="(min-width: 1040px) 270px, 46vw" width="360" height="360" alt="${escapeAttr(alt)}" loading="lazy" decoding="async" />
                            </a>
                            <button class="quick-add-trigger" type="button" aria-label="${escapeAttr(`${t('home.products.quickAdd')}: ${item.name}`)}"
                                data-product="${item.name}" data-image="${item.image}" data-variants="${cartVariants(item)}"><i class="fas fa-plus" aria-hidden="true"></i></button>
                        </div>
                        <h3 class="h-bottle__name"><a href="${path(`prodotto-${slug}.html`)}">${item.name}</a></h3>
                        <p class="h-bottle__desc">${t(desc)}</p>
                        <p class="h-bottle__price">${price}</p>
                    </li>`;
        }).join('\n');

        const faqItems = Array.from({ length: FAQ_COUNT }, (_, i) => `                    <details class="h-faq__item"${i === 0 ? ' open' : ''}>
                        <summary>${t(`home.faq.q${i + 1}`)}</summary>
                        <p>${t(`home.faq.a${i + 1}`)}</p>
                    </details>`).join('\n');

        return { productCards, faqItems };
    },

    jsonld({ lang, t, url, product }, meta) {
        const pageUrl = url('index.html');
        return [
            {
                '@type': ['Organization', 'LocalBusiness'],
                '@id': ORGANIZATION_ID,
                name: "l'Olio di Valeria",
                url: absolute('/'),
                logo: absolute('/assets/odvlogo.png'),
                image: absolute('/assets/odv-bott.jpg'),
                description: meta.description,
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
                '@id': WEBSITE_ID,
                url: absolute('/'),
                name: "l'Olio di Valeria",
                inLanguage: ['it', 'en', 'de', 'fr'],
                publisher: { '@id': ORGANIZATION_ID }
            },
            { ...webPage({ url: pageUrl, name: meta.title, description: meta.description, lang, image: '/assets/odv-bott.jpg' }), about: { '@id': ORGANIZATION_ID } },
            {
                '@type': 'ItemList',
                '@id': `${pageUrl}#bestsellers`,
                name: stripTags(t('home.products.title')),
                itemListElement: BESTSELLERS.map(([slug, desc], index) => {
                    const item = product(slug);
                    return {
                        '@type': 'ListItem',
                        position: index + 1,
                        item: {
                            '@type': 'Product',
                            name: `${item.name} – l'Olio di Valeria`,
                            description: stripTags(t(desc)),
                            url: url(`prodotto-${slug}.html`),
                            image: absolute(item.image),
                            brand: { '@type': 'Brand', name: "l'Olio di Valeria" },
                            offers: {
                                '@type': 'AggregateOffer',
                                priceCurrency: 'EUR',
                                lowPrice: lowestPrice(item).toFixed(2),
                                highPrice: highestPrice(item).toFixed(2),
                                offerCount: item.variants.length,
                                availability: 'https://schema.org/InStock',
                                seller: { '@id': ORGANIZATION_ID }
                            }
                        }
                    };
                })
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
        ];
    }
};
