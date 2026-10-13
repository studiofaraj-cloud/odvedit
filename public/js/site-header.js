// Site header behaviour (markup: src/partials/site-header.html). Loaded with defer on every page.
// The language switcher keeps using translator.js; the cart button keeps using cart.js.
(function () {
    const shell = document.querySelector('[data-sh]');
    if (!shell) return;

    // Shadow once the page scrolls; on the home page also the transparent → black switch
    const onScroll = () => shell.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // "L'Olio di Valeria" menu: opens on hover (CSS) and on click/tap/Enter (here)
    shell.querySelectorAll('[data-sh-menu]').forEach((item) => {
        const toggle = item.querySelector('.sh__toggle');
        const setOpen = (open) => {
            item.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
        };
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(!item.classList.contains('is-open'));
        });
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && item.classList.contains('is-open')) {
                setOpen(false);
                toggle.focus();
            }
        });
        item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) setOpen(false); });
        document.addEventListener('click', (e) => { if (!item.contains(e.target)) setOpen(false); });
    });

    // Mobile drawer
    const drawer = document.querySelector('[data-sh-drawer]');
    const opener = shell.querySelector('[data-sh-open]');
    if (!drawer || !opener) return;
    const panel = drawer.querySelector('.sh-drawer__panel');
    let closeTimer = null;

    const focusables = () => Array.from(panel.querySelectorAll('a[href], button:not([disabled])'));

    const open = () => {
        clearTimeout(closeTimer);
        drawer.hidden = false;
        document.documentElement.classList.add('sh-locked');
        opener.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => {
            drawer.classList.add('is-open');
            (panel.querySelector('[aria-current="page"]') || focusables()[0]).focus({ preventScroll: true });
        });
    };

    const close = () => {
        if (drawer.hidden) return;
        drawer.classList.remove('is-open');
        document.documentElement.classList.remove('sh-locked');
        opener.setAttribute('aria-expanded', 'false');
        opener.focus({ preventScroll: true });
        closeTimer = setTimeout(() => { drawer.hidden = true; }, 400);   // after the slide-out
    };

    opener.addEventListener('click', open);
    drawer.querySelectorAll('[data-sh-close]').forEach(el => el.addEventListener('click', close));
    // Following a link (also #anchors on the same page) closes the menu
    panel.querySelectorAll('a[href]').forEach(link => link.addEventListener('click', close));

    drawer.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') return close();
        if (e.key !== 'Tab') return;
        // Keep keyboard focus inside the open panel
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Back to desktop width with the drawer open
    window.matchMedia('(min-width: 1100px)').addEventListener?.('change', (e) => { if (e.matches) close(); });
})();
