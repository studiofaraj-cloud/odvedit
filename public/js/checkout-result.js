// /checkout-success.html: Stripe sends the customer here with ?session_id=… once a card payment is
// done. The checkout empties the cart only for payments completed on its own page, so the cart is
// emptied here; js/site.js (loaded before this module) has already drawn it.
import { secureStorage } from './encryption-utils.js';

if (new URLSearchParams(window.location.search).has('session_id')) {
    secureStorage.removeItem('oliodiValeriaCart');
    const cart = window.shoppingCart;
    if (cart) {
        cart.items = [];
        cart.updateCartDisplay();
    }
}
