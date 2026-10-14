// The catalogue: the only place prices and sizes are written. The home, the shop, the product pages,
// the gift box builder and the structured data are all built from it.
//
//   name      cart and order key (shown as is): keep it stable, past orders and saved carts use it
//   variants  size is the cart/order value (Italian, never translated; the label shown comes from
//             site text "size.<size>"); was = previous price, shown struck through
//   image     original product photo (cart, og:image, JSON-LD); /assets/img/products/<slug>-<w>.webp are
//             the resized copies made by `npm run build:images`
//   related   the four products suggested on the product page
//
// Product text (descriptions, details, FAQ) is in src/pages/product/text.mjs.

export const CATEGORIES = ['bottles', 'ceramics', 'tins', 'gifts'];

export const PRODUCTS = [
    {
        slug: 'grandolio', name: 'GRANDOLIO', sku: 'ODV-GRANDOLIO', category: 'bottles',
        image: '/assets/olio-extravergine-biologico-bottiglia-grandolio-siciliano.webp',
        variants: [{ size: '250ml', price: 9.99 }, { size: '500ml', price: 11.99 }, { size: '750ml', price: 13.99 }],
        related: ['olea', 'spray', 'king-rotonda', 'spallata']
    },
    {
        slug: 'marasca', name: 'MARASCA', sku: 'ODV-MARASCA', category: 'bottles', badge: 'offer',
        image: '/assets/olio-extravergine-biologico-bottiglia-marasca-1-litro.webp',
        variants: [{ size: '1 Litro', price: 15.99, was: 17.99 }],
        related: ['grandolio', 'latta', 'olea', 'testa-di-moro-f']
    },
    {
        slug: 'king-quadra', name: 'KING QUADRA', sku: 'ODV-KINGQUADRA', category: 'bottles', badge: 'bestseller',
        image: '/assets/olio-extravergine-biologico-bottiglia-king-quadra-limited-edition.webp',
        variants: [{ size: '250ml', price: 9.99 }, { size: '500ml', price: 11.99 }],
        related: ['testa-di-moro-f', 'spallata', 'latta', 'king-rotonda']
    },
    {
        slug: 'king-rotonda', name: 'KING ROTONDA', sku: 'ODV-KINGROTONDA', category: 'bottles',
        image: '/assets/olio-extravergine-biologico-bottiglia-king-rotonda-siciliano.webp',
        variants: [{ size: '250ml', price: 9.99 }, { size: '500ml', price: 11.99 }],
        related: ['spray', 'lattina', 'confezione-regalo', 'spallata']
    },
    {
        slug: 'olea', name: 'OLEA', sku: 'ODV-OLEA', category: 'bottles',
        image: '/assets/olio-extravergine-biologico-bottiglia-olea-design-moderno.webp',
        variants: [{ size: '250ml', price: 9.99 }, { size: '500ml', price: 11.99 }],
        related: ['marasca', 'lattina', 'confezione-regalo', 'king-quadra']
    },
    {
        slug: 'spallata', name: 'SPALLATA', sku: 'ODV-SPALLATA', category: 'bottles', badge: 'limited',
        image: '/assets/olio-extravergine-biologico-bottiglia-spallata-siciliano.webp',
        variants: [{ size: '500ml', price: 11.99 }],
        related: ['lattina', 'marasca', 'spray', 'grandolio']
    },
    {
        slug: 'testa-di-moro-f', name: 'TESTA DI MORO F', sku: 'ODV-TDM-F', category: 'ceramics', badge: 'special',
        image: '/assets/olio-extravergine-testa-di-moro-femmina-bottiglia-ceramica-siciliana.webp',
        variants: [{ size: '250ml', price: 29.99 }, { size: '500ml', price: 49.99 }],
        related: ['latta', 'testa-di-moro-m', 'olea', 'king-quadra']
    },
    {
        slug: 'testa-di-moro-m', name: 'TESTA DI MORO M', sku: 'ODV-TDM-M', category: 'ceramics', badge: 'special',
        image: '/assets/olio-extravergine-testa-di-moro-maschio-bottiglia-ceramica-siciliana.webp',
        variants: [{ size: '250ml', price: 29.99 }, { size: '500ml', price: 49.99 }],
        related: ['olea', 'latta', 'lattina', 'confezione-regalo']
    },
    {
        slug: 'latta', name: 'LATTA', sku: 'ODV-LATTA', category: 'tins', badge: 'offer',
        image: '/assets/olio-extravergine-biologico-latta-3-litri-5-litri-siciliano.webp',
        variants: [{ size: '3 Litri', price: 47.99, was: 53.99 }, { size: '5 Litri', price: 79.99 }],
        related: ['marasca', 'spallata', 'confezione-regalo', 'lattina']
    },
    {
        slug: 'lattina', name: 'LATTINA', sku: 'ODV-LATTINA', category: 'tins',
        image: '/assets/olio-extravergine-biologico-lattina-250ml-design-bianco-nero.webp',
        variants: [{ size: '250ml', price: 9.99 }],
        related: ['spray', 'king-rotonda', 'testa-di-moro-m', 'spallata']
    },
    {
        slug: 'spray', name: 'SPRAY', sku: 'ODV-SPRAY', category: 'gifts',
        image: '/assets/olio-extravergine-biologico-spray-100ml-condimento.webp',
        variants: [{ size: '100ml', price: 9.99 }],
        related: ['spallata', 'lattina', 'king-quadra', 'confezione-regalo']
    },
    {
        // Filled in the gift box builder (js/gift-builder.js): no sizes, its price follows GIFT_BOX
        slug: 'confezione-regalo', name: 'CONFEZIONE REGALO', sku: 'ODV-GIFT', category: 'gifts', badge: 'gift',
        image: '/assets/confezione-regalo-olio-extravergine-biologico-siciliano.jpeg',
        builder: true,
        variants: [],
        related: ['spray', 'king-quadra', 'king-rotonda', 'marasca']
    }
];

// The gift box rules, read by js/gift-builder.js (prices of the bottles come from PRODUCTS)
export const GIFT_BOX = {
    maxBottles: 4,
    standardPrice: 29.99,          // 1× King Quadra 500ml + 1× King Rotonda 500ml, box included
    standardPair: [['king-quadra', '500ml'], ['king-rotonda', '500ml']],
    customBoxFee: 5.99,            // box price for any other choice…
    freeBoxFrom: 49.95,            // …free from this bottle total, and for a Testa di Moro F + M couple
    // Bottles offered in the builder; the Testa di Moro only in 500ml
    bottles: [
        ['grandolio'], ['olea'], ['marasca'], ['king-rotonda'], ['king-quadra'], ['spallata'],
        ['testa-di-moro-f', ['500ml']], ['testa-di-moro-m', ['500ml']], ['lattina']
    ]
};

export const productBySlug = (slug) => {
    const product = PRODUCTS.find(p => p.slug === slug);
    if (!product) throw new Error(`no product "${slug}"`);
    return product;
};

export const lowestPrice = (product) => product.builder ? giftBoxPrices().low : Math.min(...product.variants.map(v => v.price));
export const highestPrice = (product) => product.builder ? giftBoxPrices().high : Math.max(...product.variants.map(v => v.price));

// The bottles the gift box builder offers, each with the sizes allowed in the box
export const giftBoxBottles = () => GIFT_BOX.bottles.map(([slug, sizes]) => {
    const product = productBySlug(slug);
    return { product, variants: product.variants.filter(v => !sizes || sizes.includes(v.size)) };
});

// What a gift box can cost: from the cheapest bottle plus the box, to four of the dearest (box free)
export function giftBoxPrices() {
    const prices = giftBoxBottles().flatMap(b => b.variants.map(v => v.price));
    const cents = (n) => Math.round(n * 100) / 100;
    return { low: cents(Math.min(...prices) + GIFT_BOX.customBoxFee), high: cents(Math.max(...prices) * GIFT_BOX.maxBottles) };
}
