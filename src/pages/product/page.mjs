// The product pages: one per product of src/content/products.mjs (the gift box has its own page,
// src/pages/gift-box). Shipping rates come from public/js/shipping.js, the checkout's own source.
import { escapeAttr, stripTags } from '../../../scripts/lib/template.mjs';
import { image, preloadImage } from '../../../scripts/lib/images.mjs';
import { productCard } from '../../../scripts/lib/product-card.mjs';
import { absolute, breadcrumbList, ORGANIZATION_ID, webPage } from '../../../scripts/lib/seo.mjs';
import { PRODUCTS } from '../../content/products.mjs';
import { EUROPE_COUNTRIES, EUROPE_RATE, INTERNATIONAL_RATE, ITALY_FREE_SHIPPING_FROM, ITALY_RATE } from '../../../public/js/shipping.js';

const PHOTO_SIZES = '(min-width: 960px) 540px, 92vw';
const FAQ_COUNT = 3;

// Shipping and returns in the structured data (rest-of-the-world shipping has no country list, so it
// is only on the page). Returns: 14 days, sent back at the customer's expense, as in the terms.
function offerExtras() {
    const destination = (countries) => countries.map(addressCountry => ({ '@type': 'DefinedRegion', addressCountry }));
    const shipping = (rate, countries) => ({
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: rate.toFixed(2), currency: 'EUR' },
        shippingDestination: destination(countries)
    });
    return {
        shippingDetails: [shipping(ITALY_RATE, ['IT']), shipping(EUROPE_RATE, EUROPE_COUNTRIES)],
        hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: ['IT', ...EUROPE_COUNTRIES],
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: 14,
            returnMethod: 'https://schema.org/ReturnByMail',
            returnFees: 'https://schema.org/ReturnShippingFees'
        }
    };
}

export default PRODUCTS.filter(product => !product.builder).map(product => {
    const key = (name) => `products.${product.slug}.${name}`;
    const slug = `prodotto-${product.slug}.html`;
    const photo = `products/${product.slug}`;

    return {
        slug,
        nav: 'product',
        bodyClass: 'product-page',
        ogType: 'product',
        css: ['css/product.css'],
        scripts: [{ src: 'js/product.js', defer: true }],

        preload: () => preloadImage(photo, PHOTO_SIZES),

        meta: ({ t }) => ({
            title: `${t(key('title'))} | l'Olio di Valeria`,
            description: t(key('intro')),
            image: product.image
        }),

        vars(ctx) {
            const { t, money } = ctx;
            const size = (variant) => t(`size.${variant.size}`);
            const first = product.variants[0];
            const fill = (text, values) => Object.entries(values).reduce((out, [name, value]) => out.replace(`{${name}}`, value), text);

            // Radio buttons: arrow keys move between sizes; js/product.js updates the price
            const sizeOptions = product.variants.map((variant, index) => {
                const attrs = `data-size="${escapeAttr(variant.size)}" data-price="${variant.price}"${variant.was ? ` data-was="${variant.was}"` : ''}`;
                return `                    <label class="pp-size size-option${index === 0 ? ' selected' : ''}" ${attrs}>
                        <input type="radio" name="size" value="${escapeAttr(variant.size)}"${index === 0 ? ' checked' : ''} />
                        <span class="pp-size__label">${size(variant)}</span>
                        <span class="pp-size__price">${money(variant.price)}</span>
                    </label>`;
            }).join('\n');

            const faqItems = Array.from({ length: FAQ_COUNT }, (_, i) => `                    <details class="ui-faq__item"${i === 0 ? ' open' : ''}>
                        <summary>${t(key(`faq.q${i + 1}`))}</summary>
                        <p>${t(key(`faq.a${i + 1}`))}</p>
                    </details>`).join('\n');

            return {
                name: product.name,
                cartName: escapeAttr(product.name),
                tagline: t(key('tagline')),
                intro: t(key('intro')),
                pack: t(key('pack')),
                photo: image(photo, { alt: t('product.alt').replace('{name}', product.name), sizes: PHOTO_SIZES, eager: true }),
                badge: product.badge ? `                <span class="ui-bottle__badge">${t(`badge.${product.badge}`)}</span>` : '',
                sizeOptions,
                sizeList: product.variants.map(size).join(' · '),
                price: money(first.price),
                was: first.was ? money(first.was) : '',
                wasHidden: first.was ? '' : ' hidden',
                shipItaly: fill(t('productPage.shipping.italy'), { price: money(ITALY_RATE), free: money(ITALY_FREE_SHIPPING_FROM, { round: true }) }),
                shipEurope: fill(t('productPage.shipping.europe'), { price: money(EUROPE_RATE) }),
                shipWorld: fill(t('productPage.shipping.world'), { price: money(INTERNATIONAL_RATE) }),
                faqItems,
                related: product.related.map(other => productCard(ctx, ctx.product(other))).join('\n')
            };
        },

        jsonld({ lang, t, url, path }, meta) {
            const pageUrl = url(slug);
            const productName = `${product.name} – l'Olio di Valeria`;
            const offer = (variant) => ({
                '@type': 'Offer',
                url: pageUrl,
                price: variant.price.toFixed(2),
                priceCurrency: 'EUR',
                availability: 'https://schema.org/InStock',
                itemCondition: 'https://schema.org/NewCondition',
                seller: { '@id': ORGANIZATION_ID },
                ...offerExtras()
            });
            const common = {
                description: meta.description,
                image: [absolute(product.image)],
                brand: { '@type': 'Brand', name: "l'Olio di Valeria" },
                category: 'Olio extravergine di oliva'
            };

            // One size: a Product; several: a ProductGroup with one Product per size
            const item = product.variants.length === 1
                ? { '@type': 'Product', '@id': `${pageUrl}#product`, name: productName, sku: product.sku, ...common, offers: offer(product.variants[0]) }
                : {
                    '@type': 'ProductGroup',
                    '@id': `${pageUrl}#product`,
                    name: productName,
                    productGroupID: product.sku,
                    variesBy: 'https://schema.org/size',
                    ...common,
                    hasVariant: product.variants.map(variant => ({
                        '@type': 'Product',
                        name: `${productName} ${stripTags(t(`size.${variant.size}`))}`,
                        sku: `${product.sku}-${variant.size.replace(/\s+/g, '').toUpperCase()}`,
                        size: stripTags(t(`size.${variant.size}`)),
                        image: absolute(product.image),
                        offers: offer(variant)
                    }))
                };

            return [
                item,
                webPage({ type: 'ItemPage', url: pageUrl, name: meta.title, description: meta.description, lang, image: product.image }),
                breadcrumbList([
                    { name: t('nav.home'), path: path('index.html') },
                    { name: t('nav.shop'), path: path('shop.html') },
                    { name: product.name, path: path(slug) }
                ])
            ];
        }
    };
});
