// The gift box page (/prodotto-confezione-regalo.html): the builder of src/content/products.mjs's
// GIFT_BOX. js/gift-builder.js gets the bottles, rules and labels from the page's #gift-data.
import { escapeAttr } from '../../../scripts/lib/template.mjs';
import { image, imageInfo, preloadImage } from '../../../scripts/lib/images.mjs';
import { productCard } from '../../../scripts/lib/product-card.mjs';
import { absolute, breadcrumbList, ORGANIZATION_ID, webPage } from '../../../scripts/lib/seo.mjs';
import { GIFT_BOX, giftBoxBottles, giftBoxPrices, productBySlug } from '../../content/products.mjs';

const SLUG = 'prodotto-confezione-regalo.html';
const GIFT = productBySlug('confezione-regalo');
const PHOTO = 'products/confezione-regalo';
const FAQ_COUNT = 5;
const BUILDER_LABELS = ['size', 'add', 'addBottle', 'remove', 'empty', 'free1', 'freeN', 'full', 'locked', 'ruleStandard',
    'ruleCouple', 'ruleCustom', 'ruleEmpty', 'box', 'boxFree', 'nudge', 'emptyBox', 'chooseOne'];

// "TESTA DI MORO F" -> "Testa di Moro F": the bottle names as the order lists them
const titleCase = (name) => name.split(' ').map(w => w === 'DI' ? 'di' : w[0] + w.slice(1).toLowerCase()).join(' ');

export default {
    slug: SLUG,
    nav: 'product',
    bodyClass: 'product-page gift-page',
    ogType: 'product',
    css: ['css/product.css', 'css/gift-box.css'],
    scripts: [{ src: 'js/gift-builder.js', defer: true }],

    preload: () => preloadImage(PHOTO, '300px'),

    meta: ({ t }) => ({ title: t('giftBox.meta.title'), description: t('giftBox.meta.description'), image: GIFT.image }),

    vars(ctx) {
        const { lang, t, money } = ctx;
        const fill = (text, values) => Object.entries(values).reduce((out, [name, value]) => out.replaceAll(`{${name}}`, value), text);
        const amounts = {
            price: money(GIFT_BOX.standardPrice),
            fee: money(GIFT_BOX.customBoxFee),
            free: money(GIFT_BOX.freeBoxFrom),
            pair: money(['testa-di-moro-f', 'testa-di-moro-m'].reduce((sum, slug) => sum + productBySlug(slug).variants.find(v => v.size === '500ml').price, 0))
        };

        const bottles = giftBoxBottles().map(({ product, variants }) => {
            const name = titleCase(product.name);
            const choice = variants.length > 1
                ? `<label class="gb-bottle__label" for="gb-size-${product.slug}">${t('giftBox.builder.size')}</label>
                            <select class="gb-bottle__size" id="gb-size-${product.slug}">${variants.map(v => `<option value="${escapeAttr(v.size)}">${t(`size.${v.size}`)} · ${money(v.price)}</option>`).join('')}</select>`
                : `<p class="gb-bottle__single">${t(`size.${variants[0].size}`)} · ${money(variants[0].price)}</p>`;
            return `                        <li class="gb-bottle" data-bottle="${product.slug}">
                            <div class="gb-bottle__photo">${image(`products/${product.slug}`, { alt: '', sizes: '160px' })}</div>
                            <h3 class="gb-bottle__name">${name}</h3>
                            ${choice}
                            <button class="ui-btn ui-btn--dark gb-bottle__add" type="button" aria-label="${escapeAttr(t('giftBox.builder.addBottle').replace('{name}', name))}"><i class="fas fa-plus" aria-hidden="true"></i> ${t('giftBox.builder.add')}</button>
                        </li>`;
        }).join('\n');

        // What js/gift-builder.js needs; the cart and the order keep Italian names and sizes
        const data = {
            lang,
            rules: {
                maxBottles: GIFT_BOX.maxBottles,
                standardPrice: GIFT_BOX.standardPrice,
                standardPair: GIFT_BOX.standardPair,
                customBoxFee: GIFT_BOX.customBoxFee,
                freeBoxFrom: GIFT_BOX.freeBoxFrom,
                couple: ['testa-di-moro-f', 'testa-di-moro-m']
            },
            bottles: giftBoxBottles().map(({ product, variants }) => ({
                id: product.slug,
                name: titleCase(product.name),
                image: imageInfo(`products/${product.slug}`).files[0].src,   // the small copy: slots and cart
                sizes: variants.map(v => ({ size: v.size, label: t(`size.${v.size}`), price: v.price }))
            })),
            labels: Object.fromEntries(BUILDER_LABELS.map(key => [key, t(`giftBox.builder.${key}`)]))
        };

        const faqItems = Array.from({ length: FAQ_COUNT }, (_, i) => `                    <details class="ui-faq__item"${i === 0 ? ' open' : ''}>
                        <summary>${t(`giftBox.faq.q${i + 1}`)}</summary>
                        <p>${fill(t(`giftBox.faq.a${i + 1}`), amounts)}</p>
                    </details>`).join('\n');

        return {
            photo: image(PHOTO, { alt: t('giftBox.photoAlt'), sizes: '300px', eager: true }),
            ruleStandard: fill(t('giftBox.rules.standard'), amounts),
            ruleFree: fill(t('giftBox.rules.free'), amounts),
            bottles,
            faqItems,
            related: GIFT.related.map(slug => productCard(ctx, productBySlug(slug))).join('\n'),
            data: JSON.stringify(data).replace(/</g, '\\u003c')
        };
    },

    jsonld({ lang, t, url, path }, meta) {
        const pageUrl = url(SLUG);
        const { low, high } = giftBoxPrices();
        return [
            {
                '@type': 'Product',
                '@id': `${pageUrl}#product`,
                name: `${t('giftBox.title')} – l'Olio di Valeria`,
                description: meta.description,
                image: [absolute(GIFT.image)],
                sku: GIFT.sku,
                brand: { '@type': 'Brand', name: "l'Olio di Valeria" },
                offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'EUR',
                    lowPrice: low.toFixed(2),
                    highPrice: high.toFixed(2),
                    availability: 'https://schema.org/InStock',
                    url: pageUrl,
                    seller: { '@id': ORGANIZATION_ID }
                }
            },
            webPage({ type: 'ItemPage', url: pageUrl, name: meta.title, description: meta.description, lang, image: GIFT.image }),
            breadcrumbList([
                { name: t('nav.home'), path: path('index.html') },
                { name: t('nav.shop'), path: path('shop.html') },
                { name: t('giftBox.title'), path: path(SLUG) }
            ])
        ];
    }
};
