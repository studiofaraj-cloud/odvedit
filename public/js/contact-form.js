// Contact and newsletter forms (/contatti.html and its translations). Messages come from the page
// (#contact-messages, in the page language). Both forms post JSON to our Cloud Functions; if a
// function can't be reached, the request is saved straight to Firestore (loaded only then).
// Nothing typed in the forms is written to the console.
import { sanitizeEmail, sanitizeInput, sanitizePhone } from './security-utils.js';

const FUNCTIONS_URL = 'https://us-central1-l-olio-di-valeria.cloudfunctions.net';
const RETRIES = 3;

const messagesEl = document.getElementById('contact-messages');
const MSG = messagesEl ? JSON.parse(messagesEl.textContent) : null;

// ---------- Sending ----------

class RateLimitError extends Error {}
// The function refused the request (4xx): saving it elsewhere would only skip the server's checks
class RejectedError extends Error {}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// POST with a few retries when the network fails; server answers are not retried
async function post(fn, data) {
    for (let attempt = 1; ; attempt++) {
        let response;
        try {
            response = await fetch(`${FUNCTIONS_URL}/${fn}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        } catch (networkError) {
            if (attempt >= RETRIES) throw networkError;
            await wait(1000 * 2 ** (attempt - 1));
            continue;
        }
        if (response.status === 429) throw new RateLimitError('rate limit');
        if (response.status >= 400 && response.status < 500) throw new RejectedError(`${fn}: ${response.status}`);
        if (!response.ok) throw new Error(`${fn}: ${response.status}`);
        return response.json().catch(() => ({ success: true }));
    }
}

// Last resort: the same data saved to Firestore (anonymous sign-in, as the security rules require)
async function saveToFirestore(collectionName, data) {
    const { getFirebaseAuth, getFirebaseFirestore } = await import('./firebase-config.js');
    const { collection, addDoc, serverTimestamp } = await import('https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js');
    const auth = getFirebaseAuth();
    if (!auth.currentUser) {
        const { signInAnonymously } = await import('https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js');
        await signInAnonymously(auth);
    }
    return addDoc(collection(getFirebaseFirestore(), collectionName), {
        ...data,
        timestamp: serverTimestamp(),
        status: 'pending',
        createdVia: 'client-fallback',
        userId: auth.currentUser?.uid || null
    });
}

// Only a network failure or a server error (5xx) falls back to Firestore.
// fallbackExtra: fields only the Firestore copy needs (the functions add them themselves)
async function send(fn, collectionName, data, fallbackExtra = {}) {
    try {
        return await post(fn, data);
    } catch (error) {
        if (error instanceof RateLimitError || error instanceof RejectedError) throw error;
        console.warn(`[Contact] ${fn} unreachable, saving to Firestore instead`);
        return saveToFirestore(collectionName, { ...data, ...fallbackExtra });
    }
}

// ---------- Form helpers ----------

function setError(field, message) {
    const errorEl = document.getElementById(field.getAttribute('aria-describedby'));
    field.toggleAttribute('aria-invalid', Boolean(message));
    if (!errorEl) return;
    errorEl.textContent = message || '';
    errorEl.hidden = !message;
}

function setStatus(form, type, message) {
    const status = form.querySelector('.ui-form__status');
    status.textContent = message || '';
    status.hidden = !message;
    status.dataset.type = type || '';
}

function setBusy(form, busy) {
    const button = form.querySelector('[type="submit"]');
    const label = button.querySelector('span');
    if (busy) button.dataset.label = label.textContent;
    button.disabled = busy;
    label.textContent = busy ? MSG.sending : button.dataset.label;
}

const failureMessage = (error) => (error instanceof RateLimitError ? MSG.errors.rate : MSG.errors.send);

// ---------- Contact form ----------

const RULES = {
    name: (v) => v.trim().length >= 2,
    email: (v) => Boolean(sanitizeEmail(v)),
    phone: (v) => v.replace(/\D/g, '').length >= 6,
    message: (v) => v.trim().length >= 10
};

function validate(form, onlyField) {
    let firstInvalid = null;
    for (const [name, isValid] of Object.entries(RULES)) {
        const field = form.elements[name];
        if (onlyField && field !== onlyField) continue;
        const ok = isValid(field.value);
        setError(field, ok ? '' : MSG.errors[name]);
        if (!ok && !firstInvalid) firstInvalid = field;
    }
    return firstInvalid;
}

const contactForm = document.getElementById('contactForm');
if (contactForm && MSG) {
    // Errors appear when leaving a field and disappear as soon as it is fixed
    contactForm.addEventListener('focusout', (e) => { if (RULES[e.target.name] && e.target.value) validate(contactForm, e.target); });
    contactForm.addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) validate(contactForm, e.target); });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatus(contactForm);
        const invalid = validate(contactForm);
        if (invalid) {
            setStatus(contactForm, 'error', MSG.errors.fix);
            invalid.focus();
            return;
        }
        const f = contactForm.elements;
        const data = {
            name: sanitizeInput(f.name.value.trim()),
            email: sanitizeEmail(f.email.value),
            phone: sanitizePhone(f.phone.value),
            inquiry: sanitizeInput(f.inquiry.value),
            message: sanitizeInput(f.message.value.trim())
        };
        setBusy(contactForm, true);
        try {
            await send('submitContactForm', 'contactMessages', data);
            contactForm.reset();
            setStatus(contactForm, 'success', MSG.sent);
        } catch (error) {
            setStatus(contactForm, 'error', failureMessage(error));
        } finally {
            setBusy(contactForm, false);
        }
    });
}

// ---------- Newsletter ----------

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm && MSG) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatus(newsletterForm);
        const field = newsletterForm.elements.email;
        const email = sanitizeEmail(field.value);
        setError(field, email ? '' : MSG.errors.email);
        if (!email) {
            field.focus();
            return;
        }
        setBusy(newsletterForm, true);
        try {
            await send('submitNewsletterSubscription', 'newsletterSubscriptions', { email }, { subscribed: true });
            newsletterForm.reset();
            setStatus(newsletterForm, 'success', MSG.subscribed);
        } catch (error) {
            setStatus(newsletterForm, 'error', failureMessage(error));
        } finally {
            setBusy(newsletterForm, false);
        }
    });
}
