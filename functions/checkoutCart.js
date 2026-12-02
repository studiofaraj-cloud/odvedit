/**
 * What a Stripe Checkout session charges: the cart and shipping of an order.
 *
 * The order is read from Firestore (orders/{orderDocumentId}), where
 * submitCheckoutOrder saves the full cart before the browser asks for a
 * payment session. The request body is used only when that document does not
 * exist: the checkout page shrinks the items it sends (short keys, dropped
 * lines with a "+X more" placeholder) once the cart passes about 7 lines, so
 * the body is not a reliable copy of the cart.
 */

// Firestore document ids: non-empty, no "/", not "." or "..", at most 1500 bytes.
const isValidDocumentId = (id) =>
    typeof id === 'string' &&
    id.length > 0 &&
    Buffer.byteLength(id, 'utf8') <= 1500 &&
    !id.includes('/') &&
    id !== '.' && id !== '..' &&
    !/^__.*__$/.test(id);

const toNumber = (value) => {
    if (typeof value === 'number') return value;
    if (typeof value === 'string' && value.trim() !== '') return Number(value.replace(',', '.'));
    return NaN;
};

const toCents = (euros) => Math.round(euros * 100);

const firstDefined = (...values) => values.find((v) => v !== undefined && v !== null);

/**
 * One cart line as {name, size, quantity, price}. Lines from the request body
 * may use the checkout page's short keys {n, s, q, p}. Returns null for a line
 * that has no usable price (e.g. the "+X more" placeholder).
 */
const normalizeItem = (raw, { allowShortKeys }) => {
    if (!raw || typeof raw !== 'object') return null;
    const pick = (long, short) => (allowShortKeys ? firstDefined(raw[long], raw[short]) : raw[long]);

    const price = toNumber(pick('price', 'p'));
    if (!Number.isFinite(price) || price < 0) return null;

    const quantityRaw = toNumber(pick('quantity', 'q'));
    const quantity = Number.isFinite(quantityRaw) && quantityRaw >= 1 ? Math.round(quantityRaw) : 1;

    const name = String(firstDefined(pick('name', 'n'), 'Prodotto')).trim() || 'Prodotto';
    const size = String(firstDefined(pick('size', 's'), '')).trim();

    return { name, size, quantity, price };
};

const shippingFrom = (source) => {
    const value = toNumber(firstDefined(source.shippingCost, source.shipping, 0));
    return Number.isFinite(value) && value > 0 ? value : 0;
};

class CartError extends Error {
    constructor(status, message, details) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

/**
 * Loads what to charge for a checkout request.
 * Returns {source: 'firestore'|'request', orderId, orderDocumentId, email, items, shippingCost, total}.
 * Throws CartError (status 400/409) when the cart cannot be charged correctly.
 */
const loadCheckoutCart = async (db, body) => {
    const orderDocumentId = typeof body.orderDocumentId === 'string' ? body.orderDocumentId.trim() : '';
    const bodyOrderId = body.orderId ? String(body.orderId) : '';
    const bodyEmail = body.customerInfo && body.customerInfo.email;

    let snap = null;
    if (isValidDocumentId(orderDocumentId)) {
        // A failed read throws: better no payment page than one with the wrong amount.
        snap = await db.collection('orders').doc(orderDocumentId).get();
    }

    if (snap && snap.exists) {
        const order = snap.data() || {};
        if (order.paymentStatus === 'paid') {
            throw new CartError(409, 'Order already paid', { orderDocumentId });
        }
        const rawItems = Array.isArray(order.items) ? order.items : [];
        const items = rawItems.map((it) => normalizeItem(it, { allowShortKeys: false }));
        if (items.length === 0) {
            throw new CartError(400, 'Cart is empty', { orderDocumentId });
        }
        if (items.some((it) => it === null)) {
            throw new CartError(400, 'Order has a line without a valid price', { orderDocumentId });
        }
        if (bodyOrderId && order.orderId && bodyOrderId !== order.orderId) {
            console.warn(`[Checkout Session] Request orderId ${bodyOrderId} differs from order ${orderDocumentId} (${order.orderId}), using the order's`);
        }
        const totalRaw = toNumber(order.total);
        return {
            source: 'firestore',
            orderId: String(order.orderId || bodyOrderId),
            orderDocumentId,
            email: (order.customerInfo && order.customerInfo.email) || bodyEmail || '',
            items,
            shippingCost: shippingFrom(order),
            total: Number.isFinite(totalRaw) ? totalRaw : null
        };
    }

    // No order document: charge what the request describes, if it is complete.
    console.warn(`[Checkout Session] Order document not found (orderDocumentId: "${orderDocumentId}", orderId: "${bodyOrderId}"), using the request body`);
    const rawItems = Array.isArray(body.items) ? body.items : [];
    const items = rawItems.map((it) => normalizeItem(it, { allowShortKeys: true }));
    if (items.length === 0) {
        throw new CartError(400, 'Cart is empty', { orderId: bodyOrderId });
    }
    if (items.some((it) => it === null)) {
        // e.g. {n: "+3 more"}: the real cart is unknown, so it cannot be charged.
        throw new CartError(400, 'Incomplete cart: some lines have no price', { orderId: bodyOrderId });
    }
    const totalRaw = toNumber(body.total);
    return {
        source: 'request',
        orderId: bodyOrderId,
        orderDocumentId,
        email: bodyEmail || '',
        items,
        shippingCost: shippingFrom(body),
        total: Number.isFinite(totalRaw) ? totalRaw : null
    };
};

// Stripe line items: one per cart line ("Name - size"), plus "Spedizione" when
// shipping is not free. stripeWebhook recognises the shipping line by that name.
const buildLineItems = (cart) => {
    const lineItems = cart.items.map((it) => {
        const baseName = it.name.slice(0, 180);
        const size = it.size.slice(0, 100);
        const productName = size ? `${baseName} - ${size}` : baseName;
        return {
            price_data: {
                currency: 'eur',
                product_data: { name: productName.slice(0, 200) },
                unit_amount: toCents(it.price)
            },
            quantity: it.quantity
        };
    });

    if (cart.shippingCost > 0) {
        lineItems.push({
            price_data: {
                currency: 'eur',
                product_data: { name: 'Spedizione' },
                unit_amount: toCents(cart.shippingCost)
            },
            quantity: 1
        });
    }
    return lineItems;
};

const lineItemsTotalCents = (lineItems) =>
    lineItems.reduce((sum, li) => sum + li.price_data.unit_amount * li.quantity, 0);

module.exports = {
    CartError,
    loadCheckoutCart,
    buildLineItems,
    lineItemsTotalCents,
    normalizeItem,
    isValidDocumentId
};
