/**
 * createCheckoutSession against the Firestore emulator, with Stripe stubbed.
 *
 * Run from the repository root:
 *   firebase emulators:exec --only firestore --project demo-odv "node functions/test/checkoutSession.emulator.test.js"
 * (or `npm run test:checkout` in functions/).
 */

const assert = require('node:assert/strict');
const path = require('node:path');

if (!process.env.FIRESTORE_EMULATOR_HOST) {
    console.error('FIRESTORE_EMULATOR_HOST is not set: run this through `firebase emulators:exec --only firestore`.');
    process.exit(1);
}
process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || 'demo-odv';
process.env.STRIPE_SECRET_KEY = 'sk_test_stub';

const functionsDir = path.join(__dirname, '..');

// Stub the stripe package before checkoutSession.js loads it.
const stripeCalls = [];
let stripeFailure = null;
const stripeStub = () => ({
    checkout: {
        sessions: {
            create: async (params) => {
                if (stripeFailure) throw stripeFailure;
                stripeCalls.push(params);
                const id = `cs_test_${stripeCalls.length}`;
                return { id, url: `https://checkout.stripe.com/c/pay/${id}` };
            }
        }
    }
});
const stripePath = require.resolve('stripe', { paths: [functionsDir] });
require.cache[stripePath] = { id: stripePath, filename: stripePath, loaded: true, exports: stripeStub };

const admin = require(require.resolve('firebase-admin', { paths: [functionsDir] }));
admin.initializeApp({ projectId: process.env.GCLOUD_PROJECT });
const db = admin.firestore();

const { createCheckoutSession } = require(path.join(functionsDir, 'checkoutSession.js'));

// --- helpers ---------------------------------------------------------------

const call = (body, { method = 'POST' } = {}) => new Promise((resolve, reject) => {
    const headers = { origin: 'https://oliodivaleria.it', 'content-type': 'application/json' };
    const req = {
        method,
        body,
        headers,
        url: '/createCheckoutSession',
        get: (name) => headers[String(name).toLowerCase()],
        header: (name) => headers[String(name).toLowerCase()]
    };
    const resHeaders = {};
    const res = {
        statusCode: 200,
        on: () => res,
        setHeader: (k, v) => { resHeaders[k.toLowerCase()] = v; },
        getHeader: (k) => resHeaders[k.toLowerCase()],
        removeHeader: (k) => { delete resHeaders[k.toLowerCase()]; },
        status(code) { this.statusCode = code; return this; },
        json(payload) { resolve({ status: this.statusCode, payload }); return this; },
        send(payload) { resolve({ status: this.statusCode, payload }); return this; },
        end(payload) { resolve({ status: this.statusCode, payload }); return this; }
    };
    Promise.resolve(createCheckoutSession(req, res)).catch(reject);
});

// The checkout page's trimming (public/checkout-assets/js/checkout-ui.js,
// createStripeCheckoutSession): Tier 1 keeps 4 keys, Tier 2 renames them to
// {n,s,q,p}, Tier 3 drops lines and adds a {n: "+X more"} placeholder.
const trimLikeCheckoutPage = (items) => {
    const shortSize = (s) => {
        if (typeof s !== 'string') return s;
        if (s.length <= 40) return s;
        const m = s.match(/\[([^\]]+)\]/);
        return m ? m[0] : s.slice(0, 37) + '...';
    };
    let payloadItems = items.map(it => ({ name: it.name, size: shortSize(it.size), quantity: it.quantity || 1, price: it.price }));
    let tier = 1;
    if (JSON.stringify(payloadItems).length > 480) {
        tier = 2;
        payloadItems = items.map(it => ({ n: it.name, s: shortSize(it.size), q: it.quantity || 1, p: it.price }));
    }
    if (JSON.stringify(payloadItems).length > 480) {
        let kept = [...payloadItems];
        while (kept.length > 1) {
            kept.pop();
            const probe = [...kept, { n: `+${payloadItems.length - kept.length} more` }];
            if (JSON.stringify(probe).length <= 480) {
                payloadItems = probe;
                tier = 3;
                break;
            }
        }
    }
    return { payloadItems, tier };
};

// An order as checkout-ui.js sends it to submitCheckoutOrder.
const makeOrder = (orderId, cartLines, { country = 'IT', email = 'cliente@example.com' } = {}) => {
    const items = cartLines.map(([name, size, quantity, price]) => ({
        productId: name.toLowerCase().replace(/\s+/g, '-'),
        name, size, quantity, price,
        totalPrice: price * quantity,
        image: '/images/product.webp'
    }));
    const subtotal = items.reduce((t, it) => t + it.price * it.quantity, 0);
    const shipping = country === 'IT' ? (subtotal >= 100 ? 0 : 9.90) : 24.90;
    return {
        orderId,
        customerInfo: { name: 'Mario Rossi', email, country },
        items,
        subtotal,
        shipping,
        shippingCost: shipping,
        total: subtotal + shipping,
        paymentMethod: 'card',
        paymentStatus: 'pending',
        status: 'pending',
        source: 'checkout_ui'
    };
};

// The request body checkout-ui.js sends to createCheckoutSession.
const requestBodyFor = (order, orderDocumentId) => ({
    items: trimLikeCheckoutPage(order.items).payloadItems,
    customerInfo: order.customerInfo,
    subtotal: order.subtotal,
    shippingCost: order.shippingCost,
    total: order.total,
    orderId: order.orderId,
    orderDocumentId
});

const cents = (euros) => Math.round(euros * 100);
const sessionTotal = (params) => params.line_items.reduce((t, li) => t + li.price_data.unit_amount * li.quantity, 0);
const lineNames = (params) => params.line_items.map(li => li.price_data.product_data.name);

const saveOrder = async (order) => {
    const ref = await db.collection('orders').add(order);
    return ref.id;
};

const THREE_LINES = [
    ['Olio Extravergine di Oliva', '0,5 L', 2, 14.90],
    ['Olio Extravergine di Oliva', '1 L', 1, 24.90],
    ['Olio al Limone', '250 ml', 1, 9.90]
];

const NINE_LINES = [
    ['Olio Extravergine di Oliva', '0,5 L', 2, 14.90],
    ['Olio Extravergine di Oliva', '1 L', 3, 24.90],
    ['Olio Extravergine di Oliva', '3 L', 1, 59.90],
    ['Olio Extravergine di Oliva', '5 L', 1, 89.90],
    ['Olio al Limone', '250 ml', 2, 9.90],
    ['Olio al Peperoncino', '250 ml', 1, 9.90],
    ['Olio al Rosmarino', '250 ml', 1, 9.90],
    ['Box Regalo', '[Box Personalizzata] 2x Olio EVO 0,5 L, 1x Olio al Limone 250 ml', 1, 49.90],
    ['Paté di Olive', '180 g', 4, 6.50]
];

// --- tests -----------------------------------------------------------------

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('3-line cart: charged from the order document, shipping line added', async () => {
    const order = makeOrder('ODV-1001', THREE_LINES);
    const docId = await saveOrder(order);
    stripeCalls.length = 0;

    const { status, payload } = await call(requestBodyFor(order, docId));

    assert.equal(status, 200, JSON.stringify(payload));
    assert.equal(payload.success, true);
    assert.equal(payload.sessionId, 'cs_test_1');
    assert.equal(payload.orderId, 'ODV-1001');
    assert.equal(stripeCalls.length, 1);
    const params = stripeCalls[0];
    assert.deepEqual(lineNames(params), [
        'Olio Extravergine di Oliva - 0,5 L',
        'Olio Extravergine di Oliva - 1 L',
        'Olio al Limone - 250 ml',
        'Spedizione'
    ]);
    assert.deepEqual(params.line_items.map(li => [li.price_data.unit_amount, li.quantity]),
        [[1490, 2], [2490, 1], [990, 1], [990, 1]]);
    assert.equal(sessionTotal(params), cents(order.total));
    assert.deepEqual(params.metadata, { orderId: 'ODV-1001', orderDocumentId: docId, paymentMethod: 'card' });
    assert.deepEqual(params.payment_intent_data, { metadata: params.metadata });
    assert.equal(params.customer_email, 'cliente@example.com');
    assert.equal(params.mode, 'payment');
    assert.equal(params.locale, 'it');
});

test('9-line cart, free shipping in Italy: every line charged although the page sent a trimmed cart', async () => {
    const order = makeOrder('ODV-1002', NINE_LINES);
    assert.equal(order.shipping, 0);
    const docId = await saveOrder(order);
    const body = requestBodyFor(order, docId);
    // The page really did trim this cart down to a placeholder (the old bug).
    assert.equal(trimLikeCheckoutPage(order.items).tier, 3);
    assert.ok(body.items.some(it => /^\+\d+ more$/.test(it.n || '')), JSON.stringify(body.items));
    stripeCalls.length = 0;

    const { status, payload } = await call(body);

    assert.equal(status, 200, JSON.stringify(payload));
    const params = stripeCalls[0];
    assert.equal(params.line_items.length, 9);
    assert.ok(!lineNames(params).includes('Spedizione'));
    assert.ok(!lineNames(params).some(n => n === 'Prodotto' || /more/.test(n)));
    assert.ok(params.line_items.every(li => li.price_data.unit_amount > 0));
    assert.equal(lineNames(params)[7], 'Box Regalo - [Box Personalizzata] 2x Olio EVO 0,5 L, 1x Olio al Limone 250 ml');
    assert.equal(sessionTotal(params), cents(order.total));
    assert.equal(sessionTotal(params), 36980);
    assert.deepEqual(params.metadata, { orderId: 'ODV-1002', orderDocumentId: docId, paymentMethod: 'card' });
});

test('9-line cart abroad: lines plus EU shipping', async () => {
    const order = makeOrder('ODV-1003', NINE_LINES, { country: 'DE' });
    const docId = await saveOrder(order);
    stripeCalls.length = 0;

    const { status } = await call(requestBodyFor(order, docId));

    assert.equal(status, 200);
    const params = stripeCalls[0];
    assert.equal(params.line_items.length, 10);
    assert.equal(lineNames(params)[9], 'Spedizione');
    assert.equal(params.line_items[9].price_data.unit_amount, 2490);
    assert.equal(sessionTotal(params), cents(order.total));
});

test('missing order document: charged from the request body (long keys)', async () => {
    const order = makeOrder('ODV-1004', THREE_LINES);
    stripeCalls.length = 0;

    const { status, payload } = await call(requestBodyFor(order, 'doesNotExist123'));

    assert.equal(status, 200, JSON.stringify(payload));
    const params = stripeCalls[0];
    assert.equal(sessionTotal(params), cents(order.total));
    assert.equal(params.line_items.length, 4);
    assert.deepEqual(params.metadata, { orderId: 'ODV-1004', orderDocumentId: 'doesNotExist123', paymentMethod: 'card' });
});

test('missing order document: Tier 2 short keys {n,s,q,p} are understood', async () => {
    const order = makeOrder('ODV-1005', NINE_LINES.slice(0, 7), { country: 'FR' });
    const { payloadItems, tier } = trimLikeCheckoutPage(order.items);
    assert.equal(tier, 2, 'this cart should hit Tier 2');
    assert.ok('n' in payloadItems[0] && !('name' in payloadItems[0]));
    stripeCalls.length = 0;

    const { status, payload } = await call({ ...requestBodyFor(order, ''), items: payloadItems, orderDocumentId: '' });

    assert.equal(status, 200, JSON.stringify(payload));
    const params = stripeCalls[0];
    assert.equal(params.line_items.length, 8);
    assert.equal(lineNames(params)[7], 'Spedizione');
    assert.ok(!lineNames(params).includes('Prodotto'));
    assert.equal(sessionTotal(params), cents(order.total));
});

test('missing order document + Tier 3 placeholder: refused, nothing sent to Stripe', async () => {
    const order = makeOrder('ODV-1006', NINE_LINES);
    stripeCalls.length = 0;

    const { status, payload } = await call(requestBodyFor(order, 'alsoMissing456'));

    assert.equal(status, 400);
    assert.equal(payload.success, false);
    assert.match(payload.error, /Incomplete cart/);
    assert.equal(stripeCalls.length, 0);
});

test('invalid orderDocumentId (contains "/") is treated as missing', async () => {
    const order = makeOrder('ODV-1007', THREE_LINES);
    stripeCalls.length = 0;

    const { status } = await call(requestBodyFor(order, 'orders/abc'));

    assert.equal(status, 200);
    assert.equal(sessionTotal(stripeCalls[0]), cents(order.total));
});

test('order already paid: refused with 409', async () => {
    const order = { ...makeOrder('ODV-1008', THREE_LINES), paymentStatus: 'paid', status: 'processing' };
    const docId = await saveOrder(order);
    stripeCalls.length = 0;

    const { status, payload } = await call(requestBodyFor(order, docId));

    assert.equal(status, 409);
    assert.equal(payload.success, false);
    assert.equal(stripeCalls.length, 0);
});

test('empty cart in the order document: refused with 400', async () => {
    const order = { ...makeOrder('ODV-1009', THREE_LINES), items: [] };
    const docId = await saveOrder(order);
    stripeCalls.length = 0;

    const { status } = await call(requestBodyFor(makeOrder('ODV-1009', THREE_LINES), docId));

    assert.equal(status, 400);
    assert.equal(stripeCalls.length, 0);
});

test('Stripe error: 500 with the message', async () => {
    const order = makeOrder('ODV-1010', THREE_LINES);
    const docId = await saveOrder(order);
    stripeFailure = Object.assign(new Error('Amount too small'), { type: 'StripeInvalidRequestError' });
    try {
        const { status, payload } = await call(requestBodyFor(order, docId));
        assert.equal(status, 500);
        assert.equal(payload.success, false);
        assert.equal(payload.error, 'Amount too small');
        assert.equal(payload.type, 'StripeInvalidRequestError');
    } finally {
        stripeFailure = null;
    }
});

test('GET is refused with 405', async () => {
    const { status } = await call({}, { method: 'GET' });
    assert.equal(status, 405);
});

(async () => {
    let failed = 0;
    for (const { name, fn } of tests) {
        try {
            await fn();
            console.log(`  ok    ${name}`);
        } catch (err) {
            failed++;
            console.log(`  FAIL  ${name}\n        ${err.stack.split('\n').slice(0, 4).join('\n        ')}`);
        }
    }
    console.log(`\n${tests.length - failed}/${tests.length} passed`);
    await admin.app().delete();
    process.exit(failed ? 1 : 0);
})();
