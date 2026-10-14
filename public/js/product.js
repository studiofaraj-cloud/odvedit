// Product page: choosing a size updates the price. Adding to the cart is js/cart.js's job: it reads
// the selected .size-option (data-size, data-price) and the photo in .product-hero-image.
(function () {
    const sizes = document.querySelector('.product-page-sizes');
    const price = document.querySelector('.product-page-price');
    if (!sizes || !price) return;

    const LOCALES = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };
    const money = (amount) => new Intl.NumberFormat(LOCALES[document.documentElement.lang] || 'it-IT', { style: 'currency', currency: 'EUR' }).format(amount);
    const current = price.querySelector('.current-price');
    const was = price.querySelector('.old-price');
    const wasValue = price.querySelector('.old-price__value');

    sizes.addEventListener('change', (e) => {
        const option = e.target.closest('.size-option');
        if (!option) return;
        sizes.querySelectorAll('.size-option').forEach((el) => el.classList.toggle('selected', el === option));
        current.textContent = money(Number(option.dataset.price));
        if (was && wasValue) {
            was.hidden = !option.dataset.was;
            if (option.dataset.was) wasValue.textContent = money(Number(option.dataset.was));
        }
        price.classList.remove('is-updated');
        void price.offsetWidth;   // restart the little highlight
        price.classList.add('is-updated');
    });
})();
