// Where Stripe sends the customer back after a card payment (functions/checkoutSession.js):
// /checkout-success.html?session_id=… and /checkout-cancel.html. One file each for every language,
// translated in the browser (text in src/content/site.mjs, payment.*).
const page = (name, extra = {}) => ({
    slug: `checkout-${name}.html`,
    template: `${name}.html`,
    client: true,
    titleKey: `payment.${name}.metaTitle`,
    robots: 'noindex',
    bodyClass: 'result-page',
    css: ['css/result.css'],
    meta: ({ t }) => ({ title: t(`payment.${name}.metaTitle`), description: t(`payment.${name}.lead`) }),
    ...extra
});

export default [
    // js/checkout-result.js empties the cart: the order is paid
    page('success', { scripts: [{ src: 'js/checkout-result.js', module: true }] }),
    page('cancel')
];
