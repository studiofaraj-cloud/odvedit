// Start-up shared by every page with the shop header: the cart (js/cart.js) and the saved
// user preferences (js/cookie-utils.js, a classic script loaded before this module).
import { ShoppingCart } from './cart.js';

window.shoppingCart ||= new ShoppingCart();

try {
    if (typeof UserPreferences !== 'undefined' && !window.userPreferences) window.userPreferences = new UserPreferences();
} catch (error) {
    console.error('Error initializing user preferences:', error);
}
