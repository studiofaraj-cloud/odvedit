/**
 * createCheckoutSession — HTTPS endpoint that creates a Stripe Checkout session
 * for the frontend's checkout flow.
 *
 * The amount charged comes from the order saved in Firestore by
 * submitCheckoutOrder (orders/{orderDocumentId}), not from the cart in the
 * request: the checkout page shrinks that cart for big orders (short keys,
 * dropped lines), which used to turn lines into "Prodotto" at €0. The request
 * body is only used when the order document is missing (see checkoutCart.js).
 *
 * Metadata holds ONLY {orderId, orderDocumentId, paymentMethod}: Stripe limits
 * each metadata value to 500 chars, and stripeWebhook.js reads the full order
 * from Firestore through orderDocumentId.
 */

const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const stripe = require('stripe');
const { CartError, loadCheckoutCart, buildLineItems, lineItemsTotalCents } = require('./checkoutCart');

const stripeSecretKey = defineSecret('STRIPE_SECRET_KEY');

const SUCCESS_URL = 'https://oliodivaleria.it/checkout-success.html?session_id={CHECKOUT_SESSION_ID}';
const CANCEL_URL  = 'https://oliodivaleria.it/checkout-cancel.html';

/**
 * Creates the Stripe Checkout session for a request body.
 * Returns {status, payload} for the HTTP response.
 */
const createCheckoutSessionForRequest = async ({ body, db, stripeClient }) => {
    let cart;
    try {
        cart = await loadCheckoutCart(db, body || {});
    } catch (err) {
        if (err instanceof CartError) {
            console.warn(`[Checkout Session] Refused (${err.status}): ${err.message}`, err.details || {});
            return { status: err.status, payload: { success: false, error: err.message } };
        }
        throw err;
    }

    const lineItems = buildLineItems(cart);
    const chargedCents = lineItemsTotalCents(lineItems);
    if (cart.total !== null && Math.round(cart.total * 100) !== chargedCents) {
        console.warn(`[Checkout Session] Order ${cart.orderId}: line items add up to ${chargedCents} cents, order total is ${Math.round(cart.total * 100)} cents`);
    }

    // Metadata: ONLY small reference fields. The webhook resolves the full
    // order from Firestore using orderDocumentId.
    const metadata = {
        orderId: String(cart.orderId).slice(0, 500),
        orderDocumentId: String(cart.orderDocumentId).slice(0, 500),
        paymentMethod: 'card'
    };

    const sessionParams = {
        mode: 'payment',
        payment_method_types: ['card'],
        line_items: lineItems,
        success_url: SUCCESS_URL,
        cancel_url: CANCEL_URL,
        metadata,
        payment_intent_data: { metadata },
        locale: 'it'
    };

    // Prefill email when the customer provided one — Stripe Checkout shows it.
    if (cart.email && typeof cart.email === 'string') {
        sessionParams.customer_email = cart.email.trim();
    }

    const session = await stripeClient.checkout.sessions.create(sessionParams);

    console.log(`[Checkout Session] Created session: ${session.id} for order: ${cart.orderId} (${cart.items.length} lines, ${chargedCents} cents, from ${cart.source})`);

    return {
        status: 200,
        payload: {
            success: true,
            sessionId: session.id,
            url: session.url,
            orderId: cart.orderId
        }
    };
};

exports.createCheckoutSession = onRequest(
    {
        region: 'us-central1',
        secrets: [stripeSecretKey],
        invoker: 'public',
        memory: '256MiB',
        cors: [
            'https://oliodivaleria.it',
            'https://www.oliodivaleria.it',
            'https://l-olio-di-valeria.web.app',
            'https://l-olio-di-valeria.firebaseapp.com',
            // Localhost for emulator/dev testing
            /^https?:\/\/localhost(:\d+)?$/,
            /^https?:\/\/127\.0\.0\.1(:\d+)?$/
        ]
    },
    async (req, res) => {
        if (req.method !== 'POST') {
            res.status(405).json({ success: false, error: 'Method not allowed' });
            return;
        }

        try {
            const { status, payload } = await createCheckoutSessionForRequest({
                body: req.body || {},
                db: admin.firestore(),
                stripeClient: stripe(stripeSecretKey.value())
            });
            res.status(status).json(payload);
        } catch (err) {
            console.error('[Checkout Session] Error:', err);
            res.status(500).json({
                success: false,
                error: err.message || 'Failed to create checkout session',
                message: err.message,
                type: err.type
            });
        }
    }
);
