// Light motion for every page: Motion's mini animate() (on the browser's Web Animations API) and
// inView (on IntersectionObserver), about 4 KB in all. `npm run build` bundles this file into
// public/js/animations.js.
//
// In the templates:
//   data-animate="rise"     the element rises into place when it scrolls into view
//   data-animate="stagger"  its children rise one after another (grids, lists, table rows)
//   data-animate="photo"    a photo uncovers from the bottom and settles
//   data-count              a number ("35+", "100%") counts up the first time it is seen
//
// Nothing moves for people who asked the system to reduce motion, and without this script everything
// is simply there. Elements already on screen when it starts are left as they are, so nothing the
// visitor is looking at disappears or flickers; css/site.css hides only what waits below the fold
// (.is-pending).

import { animate } from 'motion/mini';
import { inView, stagger } from 'motion';

const EASE_OUT = [0.16, 1, 0.3, 1];

const EFFECTS = {
    rise: (el) => animate(el,
        { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0)'] },
        { duration: 0.8, ease: EASE_OUT }),

    stagger: (el) => animate([...el.children],
        { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] },
        { duration: 0.65, ease: EASE_OUT, delay: stagger(0.08) }),

    photo: (el) => {
        // The uncovering edge keeps the photo's own rounded corners (no square corner, even mid-way)
        const round = getComputedStyle(el).borderRadius || '0px';
        animate(el, { clipPath: [`inset(14% 0% 0% 0% round ${round})`, `inset(0% 0% 0% 0% round ${round})`], opacity: [0, 1] }, { duration: 0.9, ease: EASE_OUT });
        const img = el.querySelector('img');
        if (img) animate(img, { transform: ['scale(1.08)', 'scale(1)'] }, { duration: 1.4, ease: EASE_OUT });
    }
};

const onScreen = (el) => {
    const box = el.getBoundingClientRect();
    return box.top < window.innerHeight && box.bottom > 0;
};

// "35+": shows 0+ until it scrolls into view, then counts up (eased out) and ends on the real text
function countUpWhenSeen(el) {
    const match = el.textContent.trim().match(/^(\D*)(\d+)(\D*)$/);
    if (!match) return;
    const [text, before, digits, after] = match;
    const target = Number(digits);
    el.textContent = `${before}0${after}`;
    inView(el, () => {
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min(1, (now - start) / 1400);
            el.textContent = progress < 1 ? `${before}${Math.round(target * (1 - (1 - progress) ** 3))}${after}` : text;
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, { amount: 0.6 });
}

function start() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('[data-animate]').forEach((el) => {
        const effect = EFFECTS[el.dataset.animate];
        if (!effect || onScreen(el)) return;
        el.classList.add('is-pending');
        inView(el, () => {
            el.classList.remove('is-pending');
            effect(el);
        }, { amount: 0.15, margin: '0px 0px -8% 0px' });
    });

    document.querySelectorAll('[data-count]').forEach((el) => {
        if (!onScreen(el)) countUpWhenSeen(el);
    });
}

start();
