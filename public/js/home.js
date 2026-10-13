// Home page behaviour (index.html, en/, de/, fr/). The slider, particles and other effects of the
// old home are gone; the header, cart, quick add and cookie banner keep using their shared scripts.
(function () {
    // White header gets its shadow once the page scrolls
    const header = document.getElementById('header');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Hero slider. Timing lives in CSS: the progress bar fills in 7 s and its animationend moves
    // to the next photo, so pausing (hover, focus, pause button) just pauses that animation.
    const hero = document.querySelector('.h-hero[data-slider]');
    if (hero) {
        const slides = hero.querySelectorAll('.h-hero__slide');
        const texts = hero.querySelectorAll('.h-hero__text');
        const dots = hero.querySelectorAll('.h-hero__dot');
        const bar = hero.querySelector('.h-hero__progress span');
        const pauseButton = hero.querySelector('[data-pause]');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let current = 0;
        let pausedByUser = false;
        const leaveTimers = new Map();

        // Autoplay only when motion is welcome and the visitor hasn't paused it
        const updateRunning = () => hero.classList.toggle('is-running', !reduceMotion.matches && !pausedByUser);

        // Restart the 7 s progress for the current photo
        const restartProgress = () => {
            if (!bar) return;
            bar.classList.remove('is-filling');
            if (!hero.classList.contains('is-running')) return;
            void bar.offsetWidth; // let the animation start again from zero
            bar.classList.add('is-filling');
        };

        // Photos 2–4 ship without src (data-src / data-srcset): each is loaded one slide ahead
        const hydrate = (slide) => {
            if (!slide) return;
            slide.querySelectorAll('source[data-srcset]').forEach((source) => {
                source.srcset = source.dataset.srcset;
                source.removeAttribute('data-srcset');
            });
            slide.querySelectorAll('img[data-src]').forEach((img) => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        };

        // The outgoing photo and slogan keep a "leaving" state while their exit plays
        const markLeaving = (element, ms) => {
            clearTimeout(leaveTimers.get(element));
            element.classList.add('is-leaving');
            leaveTimers.set(element, setTimeout(() => element.classList.remove('is-leaving'), ms));
        };

        const show = (index) => {
            const next = (index + slides.length) % slides.length;
            if (next === current) return restartProgress();
            const previous = current;
            current = next;

            markLeaving(slides[previous], 950);
            markLeaving(texts[previous], 380);
            slides[previous].classList.remove('is-active');
            texts[previous].classList.remove('is-active');

            const slide = slides[current];
            hydrate(slide);
            hydrate(slides[(current + 1) % slides.length]);
            slide.classList.remove('is-leaving', 'is-entering');
            void slide.offsetWidth; // replay the focus-in even when coming back quickly
            slide.classList.add('is-active', 'is-entering');
            setTimeout(() => slide.classList.remove('is-entering'), 1250);

            texts[current].classList.remove('is-leaving');
            texts[current].classList.add('is-active');
            texts.forEach((text, i) => text.setAttribute('aria-hidden', String(i !== current)));
            dots.forEach((dot, i) => {
                dot.classList.toggle('is-active', i === current);
                if (i === current) dot.setAttribute('aria-current', 'true');
                else dot.removeAttribute('aria-current');
            });
            restartProgress();
        };

        bar && bar.addEventListener('animationend', (e) => { if (e.target === bar) show(current + 1); });
        hero.querySelector('[data-next]')?.addEventListener('click', () => show(current + 1));
        hero.querySelector('[data-prev]')?.addEventListener('click', () => show(current - 1));
        dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

        const setHoverPause = (on) => hero.classList.toggle('is-paused', on || pausedByUser);
        hero.addEventListener('mouseenter', () => setHoverPause(true));
        hero.addEventListener('mouseleave', () => setHoverPause(false));
        hero.addEventListener('focusin', () => setHoverPause(true));
        hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) setHoverPause(false); });

        pauseButton && pauseButton.addEventListener('click', () => {
            pausedByUser = !pausedByUser;
            pauseButton.setAttribute('aria-pressed', String(pausedByUser));
            pauseButton.setAttribute('aria-label', pausedByUser ? pauseButton.dataset.labelPlay : pauseButton.dataset.labelPause);
            pauseButton.querySelector('i').className = pausedByUser ? 'fas fa-play' : 'fas fa-pause';
            const wasRunning = hero.classList.contains('is-running');
            updateRunning();
            if (!wasRunning && hero.classList.contains('is-running')) restartProgress();
            hero.classList.toggle('is-paused', pausedByUser || hero.matches(':hover'));
        });

        // Nothing loops while the slider is off screen or the tab is hidden
        const setOffscreen = (off) => hero.classList.toggle('is-offscreen', off);
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting || document.hidden)).observe(hero);
        }
        document.addEventListener('visibilitychange', () => setOffscreen(document.hidden));

        // Swipe on touch screens
        let touchX = null;
        hero.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
        hero.addEventListener('touchend', (e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
        }, { passive: true });

        // Arrow keys while the slider has focus
        hero.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') show(current + 1);
            if (e.key === 'ArrowLeft') show(current - 1);
        });

        // No automatic movement for people who asked the system to reduce motion
        reduceMotion.addEventListener?.('change', () => { updateRunning(); restartProgress(); });
        updateRunning();
        restartProgress();
        // The first photo's focus-in runs from the HTML on load; clear it so a later return replays it
        setTimeout(() => slides[current].classList.remove('is-entering'), 1300);
        // Second photo once the page has finished loading, well before its turn
        if (document.readyState === 'complete') hydrate(slides[1]);
        else window.addEventListener('load', () => hydrate(slides[1]), { once: true });
    }

    // Size pills on product images, from the quick-add data (same as the shop page)
    document.querySelectorAll('.quick-add-trigger[data-variants]').forEach((button) => {
        const media = button.closest('.product-image');
        if (!media || media.querySelector('.size-badges')) return;
        try {
            const variants = JSON.parse(button.dataset.variants);
            const badges = document.createElement('div');
            badges.className = 'size-badges';
            badges.setAttribute('aria-hidden', 'true');
            variants.forEach((variant) => {
                const badge = document.createElement('span');
                badge.className = 'size-badge';
                badge.textContent = variant.size;
                badges.appendChild(badge);
            });
            media.appendChild(badges);
        } catch (e) {
            // Malformed data-variants: no badges, quick add still works
        }
    });

    // Mobile menu button reflects its state for screen readers
    const menuButton = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (menuButton && menu && 'MutationObserver' in window) {
        new MutationObserver(() => {
            menuButton.setAttribute('aria-expanded', String(menu.classList.contains('active')));
        }).observe(menu, { attributes: true, attributeFilter: ['class'] });
    }

    // Saved user preferences (cookie-utils.js), as on the other pages
    try {
        if (typeof UserPreferences !== 'undefined') window.userPreferences = new UserPreferences();
    } catch (error) {
        console.error('Error initializing cookie systems:', error);
    }
})();
