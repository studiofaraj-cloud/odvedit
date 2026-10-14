// One product in a grid (home bestsellers, shop, related products): photo with its sizes and badge,
// quick add button, name, short description, price. "product-card" / "product-image" are the hooks
// js/quick-add.js and js/cart.js look for.

import { escapeAttr } from './template.mjs';
import { image } from './images.mjs';
import { lowestPrice } from '../../src/content/products.mjs';

// What the cart stores: size and price only (the size in Italian, it is the order's value)
const cartVariants = (product) => escapeAttr(JSON.stringify(product.variants.map(({ size, price }) => ({ size, price }))));

export function productCard({ t, money, from, path }, product, { heading = 'h3', sizes = '(min-width: 1040px) 270px, 46vw' } = {}) {
    const url = path(`prodotto-${product.slug}.html`);
    const lowest = lowestPrice(product);
    const was = product.variants.find(v => v.price === lowest && v.was)?.was;
    const price = product.variants.length > 1 || product.builder ? from(lowest) : money(lowest);
    const indent = '                    ';

    const lines = [
        `<li class="product-card ui-bottle">`,
        `    <div class="product-image ui-bottle__photo">`,
        `        <a href="${url}" tabindex="-1" aria-hidden="true">${image(`products/${product.slug}`, { alt: t('product.alt').replace('{name}', product.name), sizes })}</a>`,
        product.badge && `        <span class="ui-bottle__badge">${t(`badge.${product.badge}`)}</span>`,
        !product.builder && `        <ul class="ui-bottle__sizes">${product.variants.map(v => `<li>${t(`size.${v.size}`)}</li>`).join('')}</ul>`,
        !product.builder && `        <button class="quick-add-trigger" type="button" aria-label="${escapeAttr(`${t('cart.add')}: ${product.name}`)}"`,
        !product.builder && `            data-product="${product.name}" data-image="${product.image}" data-variants="${cartVariants(product)}"><i class="fas fa-plus" aria-hidden="true"></i></button>`,
        `    </div>`,
        `    <${heading} class="ui-bottle__name"><a href="${url}">${product.name}</a></${heading}>`,
        `    <p class="ui-bottle__desc">${t(`products.${product.slug}.card`)}</p>`,
        // On phones the sizes read as a line here instead of labels on the photo
        !product.builder && `    <p class="ui-bottle__formats" aria-hidden="true">${product.variants.map(v => t(`size.${v.size}`)).join(' · ')}</p>`,
        `    <p class="ui-bottle__price">${was ? `<s class="ui-bottle__was"><span class="ui-sr">${t('price.was')} </span>${money(was)}</s>` : ''}${price}</p>`,
        `</li>`
    ];
    return lines.filter(Boolean).map(line => indent + line).join('\n');
}
