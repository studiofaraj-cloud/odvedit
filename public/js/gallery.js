// Gallery (/galleria.html and its translations): category filters and an enlarged view in a <dialog>.
// Each thumbnail is a link to the large photo or the video, so the page works without this script.
(function () {
    const grid = document.querySelector('.gl-grid');
    const dialog = document.querySelector('.gl-dialog');
    if (!grid || !dialog || typeof dialog.showModal !== 'function') return;

    const links = [...grid.querySelectorAll('.gl-item__link')];
    const stage = dialog.querySelector('.gl-dialog__stage');
    const caption = dialog.querySelector('.gl-dialog__caption');
    const count = dialog.querySelector('.gl-dialog__count');
    let current = -1;
    let opener = null;

    // ---- Filters ----
    const filters = document.querySelectorAll('.gl-filters [data-filter]');
    filters.forEach((button) => button.addEventListener('click', () => {
        const cat = button.dataset.filter;
        filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        grid.querySelectorAll('.gl-item').forEach((item) => { item.hidden = cat !== 'all' && item.dataset.cat !== cat; });
    }));

    // Only what the filter shows can be browsed
    const visible = () => links.filter((link) => !link.closest('.gl-item').hidden);

    // ---- Enlarged view ----
    function show(link) {
        const list = visible();
        current = list.indexOf(link);
        const text = link.closest('.gl-item').querySelector('.gl-item__caption').textContent;
        let media;
        if (link.hasAttribute('data-video')) {
            media = document.createElement('video');
            media.src = link.href;
            media.controls = true;
            media.autoplay = true;
            media.playsInline = true;
            media.setAttribute('aria-label', text);
        } else {
            media = document.createElement('img');
            media.src = link.href;
            media.alt = text;
            media.decoding = 'async';
        }
        stage.replaceChildren(media);
        caption.textContent = text;
        count.textContent = dialog.dataset.counter.replace('{n}', current + 1).replace('{total}', list.length);
    }

    function step(delta) {
        const list = visible();
        if (!list.length) return;
        show(list[(current + delta + list.length) % list.length]);
    }

    grid.addEventListener('click', (e) => {
        const link = e.target.closest('.gl-item__link');
        if (!link) return;
        e.preventDefault();
        opener = link;
        show(link);
        dialog.showModal();
    });

    // Closing stops a playing video and gives focus back to the thumbnail that opened the view
    function cleanUp() {
        stage.querySelector('video')?.pause();
        stage.replaceChildren();
        opener?.focus();
    }
    function closeView() {
        if (dialog.open) dialog.close();
        cleanUp();
    }

    dialog.querySelector('.gl-dialog__close').addEventListener('click', closeView);
    dialog.querySelector('.gl-dialog__prev').addEventListener('click', () => step(-1));
    dialog.querySelector('.gl-dialog__next').addEventListener('click', () => step(1));
    dialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    });
    // A click on the dark backdrop (the dialog itself, outside its content) closes it
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeView(); });
    // Esc closes the dialog natively
    dialog.addEventListener('cancel', cleanUp);
    dialog.addEventListener('close', cleanUp);
})();
