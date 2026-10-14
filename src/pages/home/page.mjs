// The home page: /, /en/, /de/, /fr/
import { stripTags } from '../../../scripts/lib/template.mjs';
import { productCard } from '../../../scripts/lib/product-card.mjs';
import { absolute, ORGANIZATION_ID, WEBSITE_ID, webPage } from '../../../scripts/lib/seo.mjs';

// The four bestsellers on the shelf
const BESTSELLERS = ['marasca', 'grandolio', 'king-quadra', 'latta'];
const FAQ_COUNT = 6;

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

    vars(ctx) {
        const { t, product } = ctx;
        const productCards = BESTSELLERS.map(slug => productCard(ctx, product(slug))).join('\n');

        const faqItems = Array.from({ length: FAQ_COUNT }, (_, i) => `                    <details class="ui-faq__item"${i === 0 ? ' open' : ''}>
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
                // A summary list: the full Product data is on each product page
                itemListElement: BESTSELLERS.map((slug, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: product(slug).name,
                    url: url(`prodotto-${slug}.html`)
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
        ];
    }
};
