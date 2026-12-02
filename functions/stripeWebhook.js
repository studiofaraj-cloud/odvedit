const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const stripe = require('stripe');
const brevo = require('@getbrevo/brevo');

const db = admin.firestore();

const {
    generateOrderConfirmationEmail,
    generatePaymentReceiptEmail,
    generateAdminOrderNotificationEmail
} = require('./templates/emailTemplates');

let brevoApiInstance = null;

const initializeBrevo = (apiKey) => {
    if (!brevoApiInstance && apiKey) {
        brevoApiInstance = new brevo.TransactionalEmailsApi();
        brevoApiInstance.setApiKey(
            brevo.TransactionalEmailsApiApiKeys.apiKey,
            apiKey
        );
    }
    return brevoApiInstance;
};

const sendBrevoEmail = async (to, from, subject, htmlContent) => {
    if (!brevoApiInstance) {
        throw new Error('Brevo client not initialized');
    }
    
    const sendSmtpEmail = new brevo.SendSmtpEmail();
    sendSmtpEmail.sender = { name: "L'Olio di Valeria", email: from };
    sendSmtpEmail.to = [{ email: to }];
    sendSmtpEmail.subject = subject;
    sendSmtpEmail.htmlContent = htmlContent;
    
    await brevoApiInstance.sendTransacEmail(sendSmtpEmail);
};

const formatAddress = (customerInfo) => {
    const parts = [];
    if (customerInfo.address) parts.push(customerInfo.address);
    if (customerInfo.houseNumber) parts.push(customerInfo.houseNumber);
    if (customerInfo.city) parts.push(customerInfo.city);
    if (customerInfo.province) parts.push(`(${customerInfo.province})`);
    if (customerInfo.postalCode) parts.push(customerInfo.postalCode);
    if (customerInfo.country && customerInfo.country !== 'IT') {
        parts.push(customerInfo.country);
    }
    return parts.filter(p => p).join(', ') || 'N/A';
};

// Cart items as stored on the order (or the short {n, s, q, p} form some
// checkouts sent) in the shape the email templates expect.
const normalizeItems = (items) => (Array.isArray(items) ? items : []).map(item => {
    const normalized = {
        name: item.name || item.n || 'Prodotto',
        quantity: Number(item.quantity || item.q) || 1,
        price: Number(item.price || item.unitPrice || item.pricePerUnit || item.p) || 0
    };
    if (normalized.price === 0 && item.total) {
        normalized.price = item.total / normalized.quantity;
    }
    const size = item.size || item.s;
    if (size) normalized.size = size;
    if (item.volume) normalized.volume = item.volume;
    if (item.id) normalized.id = item.id;
    if (item.image) normalized.image = item.image;
    return normalized;
});

/**
 * Emails for a paid Stripe order. Each one goes out at most once, tracked by a
 * flag on the order document:
 *   - emailSent: the order confirmation. Normally the sendOrderConfirmationEmail
 *     trigger already sent it when the checkout created the order, so it is only
 *     sent here for an order that never got one;
 *   - paymentReceiptSent: the customer's payment receipt (the payment confirmation);
 *   - adminNotificationSent: the "payment received" notice to the shop.
 */
const sendStripeOrderEmails = async ({ orderId, documentId, order, sendConfirmation = true, brevoApiKey, fromEmail, adminEmail }) => {
    if (!brevoApiKey) {
        console.warn('[Webhook] BREVO_API_KEY not provided, skipping email sending');
        return;
    }
    fromEmail = fromEmail || 'info@oliodivaleria.it';
    adminEmail = adminEmail || 'oliodivaleria@gmail.com';
    initializeBrevo(brevoApiKey);

    const customerInfo = order.customerInfo || {};
    const customerEmail = customerInfo.email;
    const customerName = customerInfo.name || 'Cliente';
    const items = normalizeItems(order.items);
    const subtotal = Number(order.subtotal) || 0;
    const shipping = Number(order.shippingCost != null ? order.shippingCost : order.shipping) || 0;
    const total = Number(order.total) || subtotal + shipping;
    const details = { items, subtotal, shipping, total, paymentMethod: 'card', paymentStatus: 'paid' };

    const sent = [];
    const trySend = async (flag, label, to, subject, buildHtml) => {
        if (order[flag]) {
            console.log(`[Webhook] ${label} already sent for order ${orderId}, skipping`);
            return;
        }
        if (!to) {
            console.warn(`[Webhook] No recipient for ${label} (order ${orderId}), skipping`);
            return;
        }
        try {
            await sendBrevoEmail(to, fromEmail, subject, buildHtml());
            sent.push(flag);
            console.log(`[Webhook] ✅ ${label} sent to: ${to}`);
        } catch (error) {
            console.error(`[Webhook] ❌ Failed to send ${label} for order ${orderId}:`, error.message);
            if (error.response) {
                console.error('[Webhook] Brevo response:', JSON.stringify(error.response.body || error.response.data || {}));
            }
        }
    };

    if (sendConfirmation) {
        await trySend('emailSent', 'order confirmation', customerEmail,
            `Conferma Ordine #${orderId} - l'Olio di Valeria`,
            () => generateOrderConfirmationEmail({
                orderId,
                customerName,
                orderDetails: { ...details, shippingAddress: formatAddress(customerInfo) }
            }));
    }

    await trySend('paymentReceiptSent', 'payment receipt', customerEmail,
        `Ricevuta Pagamento #${orderId} - l'Olio di Valeria`,
        () => generatePaymentReceiptEmail({
            orderId,
            customerName,
            orderDetails: { ...details, paymentTimestamp: admin.firestore.Timestamp.now() }
        }));

    await trySend('adminNotificationSent', 'admin payment notice', adminEmail,
        `Pagamento ricevuto €${total.toFixed(2)} - Ordine #${orderId}`,
        () => generateAdminOrderNotificationEmail({
            orderId,
            documentId,
            orderDetails: { ...details, customerInfo }
        }));

    if (sent.length > 0) {
        const flags = {};
        for (const flag of sent) {
            flags[flag] = true;
            flags[`${flag}At`] = admin.firestore.FieldValue.serverTimestamp();
        }
        await db.collection('orders').doc(documentId).update(flags);
    }
    console.log(`[Webhook] Emails for order ${orderId}: ${sent.length ? sent.join(', ') : 'none'} sent`);
};

const logWebhookEvent = async (event, status, error = null, metadata = {}) => {
    try {
        await db.collection('webhookEvents').add({
            eventId: event.id,
            eventType: event.type,
            status,
            error: error ? error.message : null,
            metadata,
            rawEvent: {
                id: event.id,
                type: event.type,
                created: event.created,
                livemode: event.livemode
            },
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
            createdAt: admin.firestore.Timestamp.fromMillis(event.created * 1000)
        });
        console.log(`[Webhook] Event logged: ${event.id} (${event.type}) - Status: ${status}`);
    } catch (logError) {
        console.error('[Webhook] Failed to log event:', logError);
    }
};

const updateOrderStatus = async (paymentIntentId, updates, eventType, checkoutSessionId = null) => {
    try {
        const ordersRef = db.collection('orders');
        let querySnapshot;

        console.log(`[Webhook] updateOrderStatus called with:`, {
            paymentIntentId,
            checkoutSessionId,
            eventType,
            updateKeys: Object.keys(updates || {})
        });

        // Try to match by paymentIntentId first (most common)
        if (paymentIntentId) {
            try {
                querySnapshot = await ordersRef
                    .where('stripePaymentIntentId', '==', paymentIntentId)
                    .limit(1)
                    .get();
                console.log(`[Webhook] Query by stripePaymentIntentId: ${querySnapshot.size} results`);
            } catch (queryError) {
                console.error(`[Webhook] Error querying by stripePaymentIntentId:`, queryError);
                throw queryError;
            }
        }

        // If not found and checkoutSessionId provided, try matching by checkoutSessionId
        if ((!querySnapshot || querySnapshot.empty) && checkoutSessionId) {
            try {
                querySnapshot = await ordersRef
                    .where('stripeCheckoutSessionId', '==', checkoutSessionId)
                    .limit(1)
                    .get();
                console.log(`[Webhook] Query by stripeCheckoutSessionId: ${querySnapshot.size} results`);
            } catch (queryError) {
                console.error(`[Webhook] Error querying by stripeCheckoutSessionId:`, queryError);
                throw queryError;
            }
        }

        // Fallback: try matching by paymentIntentId field (legacy support)
        if ((!querySnapshot || querySnapshot.empty) && paymentIntentId) {
            try {
                querySnapshot = await ordersRef
                    .where('paymentIntentId', '==', paymentIntentId)
                    .limit(1)
                    .get();
                console.log(`[Webhook] Query by paymentIntentId (legacy): ${querySnapshot.size} results`);
            } catch (queryError) {
                console.error(`[Webhook] Error querying by paymentIntentId (legacy):`, queryError);
                throw queryError;
            }
        }

        if (!querySnapshot || querySnapshot.empty) {
            const identifier = checkoutSessionId || paymentIntentId;
            console.warn(`[Webhook] No order found for ${checkoutSessionId ? 'checkoutSession' : 'paymentIntent'}: ${identifier}`);
            return { found: false };
        }

        const orderDoc = querySnapshot.docs[0];
        const orderId = orderDoc.id;
        const currentData = orderDoc.data();

        console.log(`[Webhook] Found order ${orderId}, updating with:`, Object.keys(updates || {}));

        const updateData = {
            ...updates,
            lastWebhookEvent: eventType,
            lastWebhookTimestamp: admin.firestore.FieldValue.serverTimestamp()
        };

        await orderDoc.ref.update(updateData);

        console.log(`[Webhook] Order ${orderId} updated successfully`);

        return {
            found: true,
            orderId,
            previousStatus: currentData.paymentStatus,
            newStatus: updates.paymentStatus
        };
    } catch (error) {
        console.error('[Webhook] Error updating order:', error);
        console.error('[Webhook] Error details:', {
            message: error.message,
            stack: error.stack,
            paymentIntentId,
            checkoutSessionId,
            eventType
        });
        throw error;
    }
};

const handlePaymentIntentSucceeded = async (paymentIntent) => {
    console.log(`[Webhook] Processing payment_intent.succeeded: ${paymentIntent.id}`);

    const updates = {
        paymentStatus: 'paid',
        status: 'processing',
        paymentTimestamp: admin.firestore.FieldValue.serverTimestamp(),
        stripePaymentIntentStatus: paymentIntent.status,
        stripeAmount: paymentIntent.amount,
        stripeCurrency: paymentIntent.currency,
        stripePaymentMethod: paymentIntent.payment_method
    };

    const result = await updateOrderStatus(paymentIntent.id, updates, 'payment_intent.succeeded');

    if (!result.found) {
        // For Stripe Checkout, orders are created by checkout.session.completed
        // This event might arrive before the order exists, or the order might not have paymentIntentId stored
        // Log a warning but don't throw - this is expected for Checkout flow
        console.warn(`[Webhook] Order not found for payment intent: ${paymentIntent.id}. This is normal for Stripe Checkout - order will be created by checkout.session.completed event.`);
        return { found: false, skipped: true, reason: 'order_not_found_checkout_flow' };
    }

    return result;
};

const handlePaymentIntentPaymentFailed = async (paymentIntent) => {
    console.log(`[Webhook] Processing payment_intent.payment_failed: ${paymentIntent.id}`);

    const updates = {
        paymentStatus: 'failed',
        status: 'payment_failed',
        paymentFailedTimestamp: admin.firestore.FieldValue.serverTimestamp(),
        stripePaymentIntentStatus: paymentIntent.status,
        stripeLastPaymentError: paymentIntent.last_payment_error?.message || 'Payment failed'
    };

    const result = await updateOrderStatus(paymentIntent.id, updates, 'payment_intent.payment_failed');

    if (!result.found) {
        console.warn(`[Webhook] Order not found for payment intent: ${paymentIntent.id}. This might be a duplicate event or an order handled by checkout.session.completed.`);
        return { found: false, message: `Order not found for payment intent: ${paymentIntent.id}` };
    }

    return result;
};

const handleChargeRefunded = async (charge) => {
    console.log(`[Webhook] Processing charge.refunded: ${charge.id}`);

    const paymentIntentId = charge.payment_intent;

    if (!paymentIntentId) {
        console.warn('[Webhook] No payment_intent associated with refunded charge');
        return { found: false };
    }

    const updates = {
        paymentStatus: 'refunded',
        status: 'refunded',
        refundedTimestamp: admin.firestore.FieldValue.serverTimestamp(),
        stripeChargeId: charge.id,
        stripeRefundAmount: charge.amount_refunded,
        stripeRefunded: charge.refunded
    };

    const result = await updateOrderStatus(paymentIntentId, updates, 'charge.refunded');

    if (!result.found) {
        // Order might not exist if it was created via Checkout (uses checkout session, not payment intent)
        console.warn(`[Webhook] Order not found for charge: ${charge.id}. This is normal for Stripe Checkout orders - refunds are tracked via checkout session.`);
        return { found: false, skipped: true, reason: 'order_not_found_checkout_flow' };
    }

    return result;
};

const handleChargeDisputed = async (charge) => {
    console.log(`[Webhook] Processing charge.disputed: ${charge.id}`);

    const paymentIntentId = charge.payment_intent;

    if (!paymentIntentId) {
        console.warn('[Webhook] No payment_intent associated with disputed charge');
        return { found: false };
    }

    const updates = {
        paymentStatus: 'disputed',
        status: 'disputed',
        disputedTimestamp: admin.firestore.FieldValue.serverTimestamp(),
        stripeChargeId: charge.id,
        stripeDisputed: true,
        disputeReason: charge.dispute?.reason || 'unknown'
    };

    const result = await updateOrderStatus(paymentIntentId, updates, 'charge.disputed');

    if (!result.found) {
        console.warn(`[Webhook] Order not found for disputed charge: ${charge.id}. This might be a duplicate event or an order handled by checkout.session.completed.`);
        return { found: false, message: `Order not found for disputed charge: ${charge.id}` };
    }

    return result;
};

const parseJsonMetadata = (value, fallback) => {
    if (!value) return fallback;
    try {
        return JSON.parse(value);
    } catch (e) {
        return fallback;
    }
};

// The checkout saves the order in Firestore before redirecting to Stripe and
// puts its document id (orderDocumentId) and number (orderId) in the session
// metadata. The cart and the customer details are read from that document.
const findOrderForSession = async (session, metadata) => {
    const ordersRef = db.collection('orders');
    if (metadata.orderDocumentId) {
        const snap = await ordersRef.doc(metadata.orderDocumentId).get();
        if (snap.exists) return snap;
    }
    if (metadata.orderId) {
        const byOrderId = await ordersRef.where('orderId', '==', metadata.orderId).limit(1).get();
        if (!byOrderId.empty) return byOrderId.docs[0];
    }
    const bySession = await ordersRef.where('stripeCheckoutSessionId', '==', session.id).limit(1).get();
    return bySession.empty ? null : bySession.docs[0];
};

// Last resort when the order document is missing: rebuild the order from the
// session so a paid order is never lost. Old sessions carried the cart and the
// customer as JSON metadata; current ones don't, so the lines come from Stripe.
const buildOrderFromSession = async (session, metadata, stripeClient) => {
    const details = session.customer_details || {};
    const address = details.address || (session.shipping_details && session.shipping_details.address) || {};
    const legacyCustomer = parseJsonMetadata(metadata.customerInfo, {});
    let items = parseJsonMetadata(metadata.items, []);
    let shippingCost = parseFloat(metadata.shippingCost || '0') || 0;

    if ((!Array.isArray(items) || items.length === 0) && stripeClient) {
        const lineItems = await stripeClient.checkout.sessions.listLineItems(session.id, { limit: 100 });
        items = [];
        shippingCost = 0;
        for (const line of lineItems.data) {
            const amount = (line.amount_total || 0) / 100;
            if (line.description === 'Spedizione') {
                shippingCost += amount;
                continue;
            }
            const quantity = line.quantity || 1;
            items.push({ name: line.description || 'Prodotto', quantity, price: amount / quantity });
        }
    }

    const total = (session.amount_total || 0) / 100;
    return {
        orderId: metadata.orderId || session.id,
        customerInfo: {
            name: legacyCustomer.name || details.name || '',
            email: legacyCustomer.email || details.email || session.customer_email || '',
            phone: legacyCustomer.phone || details.phone || '',
            address: legacyCustomer.address || address.line1 || '',
            houseNumber: legacyCustomer.houseNumber || address.line2 || '',
            city: legacyCustomer.city || address.city || '',
            province: legacyCustomer.province || address.state || '',
            postalCode: legacyCustomer.postalCode || address.postal_code || '',
            country: legacyCustomer.country || address.country || 'IT',
            notes: legacyCustomer.notes || ''
        },
        items: Array.isArray(items) ? items : [],
        subtotal: Math.round((total - shippingCost) * 100) / 100,
        shippingCost,
        shipping: shippingCost,
        total,
        paymentMethod: 'card',
        source: 'stripe_webhook_rebuild'
    };
};

const handleCheckoutSessionCompleted = async (session, { stripeClient, brevoApiKey, fromEmail, adminEmail } = {}) => {
    const metadata = session.metadata || {};
    console.log(`[Webhook] Processing checkout.session.completed: ${session.id} (livemode: ${session.livemode}, payment_status: ${session.payment_status})`);
    console.log('[Webhook] Session metadata:', JSON.stringify(metadata));

    if (!metadata.orderId && !metadata.orderDocumentId) {
        // Not started by the shop's checkout (a Stripe CLI test event, a Payment Link...).
        console.warn(`[Webhook] Session ${session.id} has no order reference in its metadata, skipping`);
        return { skipped: true, reason: 'no_order_reference' };
    }

    const paid = session.payment_status === 'paid';
    const now = admin.firestore.FieldValue.serverTimestamp();
    const updates = {
        stripeCheckoutSessionId: session.id,
        transactionId: session.id,
        stripePaymentIntentId: session.payment_intent || null,
        stripeAmount: session.amount_total != null ? session.amount_total : null,
        stripeCurrency: session.currency || null,
        paymentProvider: 'Stripe',
        paymentMetadata: {
            checkoutSessionId: session.id,
            paymentIntentId: session.payment_intent || null,
            paymentStatus: session.payment_status
        },
        lastWebhookEvent: 'checkout.session.completed',
        lastWebhookTimestamp: now,
        updatedAt: now
    };

    const orderSnap = await findOrderForSession(session, metadata);
    let order;
    let documentId;
    let rebuilt = false;

    if (orderSnap) {
        order = orderSnap.data();
        documentId = orderSnap.id;
        if (paid) {
            updates.paymentStatus = 'paid';
            updates.paymentTimestamp = now;
            // Move a waiting order forward, but never pull back one the shop has
            // already moved on (e.g. shipped) when Stripe re-delivers the event.
            if (!order.status || order.status === 'pending' || order.status === 'awaiting_payment') {
                updates.status = 'processing';
            }
        }
        await orderSnap.ref.update(updates);
        console.log(`[Webhook] Order ${documentId} (${order.orderId}) updated, paymentStatus: ${updates.paymentStatus || order.paymentStatus}`);
    } else {
        console.warn(`[Webhook] No order found for session ${session.id} (orderId: ${metadata.orderId}, orderDocumentId: ${metadata.orderDocumentId}), rebuilding it from Stripe`);
        order = await buildOrderFromSession(session, metadata, stripeClient);
        Object.assign(order, updates, {
            paymentStatus: paid ? 'paid' : 'pending',
            status: paid ? 'processing' : 'pending',
            paymentTimestamp: paid ? now : null,
            timestamp: now,
            createdAt: admin.firestore.Timestamp.now()
        });
        const ref = await db.collection('orders').add(order);
        documentId = ref.id;
        rebuilt = true;
        console.log(`[Webhook] Order ${documentId} rebuilt from session ${session.id}`);
    }

    if (paid) {
        await sendStripeOrderEmails({
            orderId: order.orderId || metadata.orderId,
            documentId,
            order,
            // A rebuilt order gets its confirmation from the onCreate trigger.
            sendConfirmation: !rebuilt,
            brevoApiKey,
            fromEmail,
            adminEmail
        });
    } else {
        console.log(`[Webhook] Session ${session.id} is not paid yet (${session.payment_status}), no emails sent`);
    }

    return { orderId: order.orderId || metadata.orderId, documentId, paid, rebuilt };
};

// ctx: { stripeClient, brevoApiKey, fromEmail, adminEmail }
const processWebhookEvent = async (event, ctx = {}) => {
    const eventType = event.type;

    console.log(`[Webhook] Processing event: ${eventType} (${event.id})`);

    let result;
    let retryCount = 0;
    const maxRetries = 2; // Reduced from 3 to prevent long latencies

    while (retryCount <= maxRetries) {
        try {
            switch (eventType) {
                case 'payment_intent.succeeded':
                    result = await handlePaymentIntentSucceeded(event.data.object);
                    break;

                case 'payment_intent.payment_failed':
                    result = await handlePaymentIntentPaymentFailed(event.data.object);
                    break;

                case 'charge.refunded':
                    result = await handleChargeRefunded(event.data.object);
                    break;

                case 'charge.disputed':
                    result = await handleChargeDisputed(event.data.object);
                    break;

                case 'checkout.session.completed':
                    result = await handleCheckoutSessionCompleted(event.data.object, ctx);
                    break;

                default:
                    console.log(`[Webhook] Unhandled event type: ${eventType}`);
                    return { handled: false, eventType };
            }

            // Log successful processing (even if result indicates order not found - that's OK for some events)
            await logWebhookEvent(event, result && result.skipped ? 'skipped' : 'success', null, result);
            console.log(`[Webhook] Successfully processed event: ${event.id}`, result);
            
            return {
                handled: true,
                eventType,
                result,
                retries: retryCount
            };

        } catch (error) {
            retryCount++;
            console.error(`[Webhook] Error processing event (attempt ${retryCount}/${maxRetries + 1}):`, error);

            if (retryCount > maxRetries) {
                await logWebhookEvent(event, 'failed', error, { retries: retryCount });
                throw error;
            }

            const backoffDelay = Math.min(1000 * Math.pow(2, retryCount), 10000);
            console.log(`[Webhook] Retrying in ${backoffDelay}ms...`);
            await new Promise(resolve => setTimeout(resolve, backoffDelay));
        }
    }
};

const handleStripeWebhook = async (req, res, stripeSecretKey, webhookSecret, brevoApiKey, fromEmail, adminEmail) => {
    const sig = req.headers['stripe-signature'];

    if (!webhookSecret) {
        console.error('[Webhook] Webhook secret not configured');
        res.status(500).json({
            success: false,
            error: 'Webhook secret not configured. Please set STRIPE_WEBHOOK_SECRET secret'
        });
        return;
    }

    if (!sig) {
        console.error('[Webhook] No Stripe signature header found');
        res.status(400).json({
            success: false,
            error: 'No Stripe signature header found'
        });
        return;
    }

    if (!req.rawBody) {
        console.error('[Webhook] No request body found');
        res.status(400).json({
            success: false,
            error: 'No webhook payload was provided.'
        });
        return;
    }

    let event;
    const stripeInstance = stripe(stripeSecretKey);

    try {
        event = stripeInstance.webhooks.constructEvent(
            req.rawBody,
            sig,
            webhookSecret
        );
        
        console.log('[Webhook] Webhook signature verified successfully');
    } catch (err) {
        console.error('[Webhook] Webhook signature verification failed:', err.message);
        console.error('[Webhook] Error details:', {
            hasRawBody: !!req.rawBody,
            hasSignature: !!sig,
            signatureLength: sig?.length
        });
        res.status(400).json({
            success: false,
            error: 'Webhook signature verification failed',
            message: err.message
        });
        return;
    }

    try {
        const processResult = await processWebhookEvent(event, {
            stripeClient: stripeInstance,
            brevoApiKey,
            fromEmail,
            adminEmail
        });

        if (!res.headersSent) {
            res.status(200).json({
                success: true,
                received: true,
                eventId: event.id,
                eventType: event.type,
                ...processResult
            });
        }
    } catch (error) {
        console.error('[Webhook] Fatal error processing webhook:', error);
        console.error('[Webhook] Error stack:', error.stack);
        console.error('[Webhook] Event details:', {
            id: event?.id,
            type: event?.type,
            livemode: event?.livemode
        });
        
        // Log the error to Firestore for debugging (don't let this fail the response)
        try {
            await logWebhookEvent(event, 'error', error, {
                errorMessage: error.message,
                errorStack: error.stack
            });
        } catch (logError) {
            console.error('[Webhook] Failed to log error event:', logError);
        }
        
        // Answer with an error so Stripe retries the event (for up to 3 days) and
        // shows the failed delivery in its dashboard. Handlers are idempotent:
        // each email is flagged on the order once sent, so a retry never repeats it.
        if (!res.headersSent) {
            res.status(500).json({
                success: false,
                received: true,
                error: 'Error processing webhook event (logged internally)',
                eventId: event?.id,
                eventType: event?.type
            });
        } else {
            // If headers already sent, log a warning
            console.warn('[Webhook] Response already sent, cannot send error response');
        }
    }
};

module.exports = {
    handleStripeWebhook,
    processWebhookEvent,
    handlePaymentIntentSucceeded,
    handlePaymentIntentPaymentFailed,
    handleChargeRefunded,
    handleChargeDisputed,
    handleCheckoutSessionCompleted,
    updateOrderStatus,
    logWebhookEvent
};
