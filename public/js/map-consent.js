// Third-party maps load only when the visitor asks: until then no request goes to Google.
// <div data-map-src="…" data-map-title="…"> … <button type="button">Show the map</button></div>
document.querySelectorAll('[data-map-src]').forEach((box) => {
    const button = box.querySelector('button');
    if (!button) return;
    button.addEventListener('click', () => {
        const frame = document.createElement('iframe');
        frame.src = box.dataset.mapSrc;
        frame.title = box.dataset.mapTitle || '';
        frame.allowFullscreen = true;
        box.replaceChildren(frame);
        box.classList.add('is-loaded');
        // The button is gone: keyboard and screen reader users carry on from the map
        frame.focus();
    });
});
