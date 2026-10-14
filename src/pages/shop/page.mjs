// The shop: every product of src/content/products.mjs, grouped by category.
import { image } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { productCard } from '../../../scripts/lib/product-card.mjs';
import { webPage } from '../../../scripts/lib/seo.mjs';
import { GIFT_BOX, PRODUCTS } from '../../content/products.mjs';
import { ITALY_FREE_SHIPPING_FROM } from '../../../public/js/shipping.js';

const HERO = 'photos/bottles-row';
// Category -> the section id on the page (anchors stay the same in every language)
const SECTIONS = { bottles: 'bottiglie', ceramics: 'ceramica', tins: 'latte', gifts: 'regali' };
const inCategory = (category) => PRODUCTS.filter(p => p.category === category);

export default {
    slug: 'shop.html',
    nav: 'shop',
    css: ['css/shop.css'],

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('shop.meta.title'), description: t('shop.meta.description'), image: '/assets/bottle-2.jpg' }),

    vars(ctx) {
        const { t, money } = ctx;
        const cards = (category) => inCategory(category).map(product => productCard(ctx, product)).join('\n');
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('nav.shop'), slug: 'shop.html' }],
                title: t('shop.title'),
                lead: t('shop.lead'),
                chips: [
                    { icon: 'truck', text: t('shop.chips.shipping').replace('{free}', money(ITALY_FREE_SHIPPING_FROM, { round: true })) },
                    { icon: 'lock', text: t('shop.chips.payment') },
                    { icon: 'leaf', text: t('shop.chips.organic') }
                ]
            }),
            jumpLinks: Object.entries(SECTIONS).map(([category, id]) =>
                `                <li><a href="#${id}">${t(`shop.${category}.title`)} <small>${inCategory(category).length}</small></a></li>`).join('\n'),
            bottles: cards('bottles'),
            ceramics: cards('ceramics'),
            tins: cards('tins'),
            gifts: cards('gifts'),
            ceramicsPhoto: image('photos/teste-di-moro', { alt: t('shop.ceramics.photoAlt'), sizes: '(min-width: 960px) 40vw, 92vw' }),
            giftPhoto: image('products/confezione-regalo', { alt: t('shop.gift.alt'), sizes: '300px' }),
            giftText: t('shop.gift.text').replace('{free}', money(GIFT_BOX.freeBoxFrom))
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        const pageUrl = url('shop.html');
        return [
            webPage({ type: 'CollectionPage', url: pageUrl, name: meta.title, description: meta.description, lang, image: '/assets/bottle-2.jpg' }),
            {
                '@type': 'ItemList',
                '@id': `${pageUrl}#products`,
                name: t('shop.title'),
                itemListElement: PRODUCTS.map((product, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: product.name,
                    url: url(`prodotto-${product.slug}.html`)
                }))
            },
            heroBreadcrumb(ctx, [{ name: t('nav.shop'), slug: 'shop.html' }])
        ];
    }
};
