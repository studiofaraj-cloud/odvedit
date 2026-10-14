// Gift box builder (/prodotto-confezione-regalo.html and its translations). Bottles, rules and labels
// come from the page's #gift-data, written by the build from src/content/products.mjs (GIFT_BOX).
// The finished box goes into the cart (js/cart.js) as one item; its contents and rule are written in
// Italian, as the order needs them.
(function () {
    const source = document.getElementById('gift-data');
    const summary = document.querySelector('.gb-summary');
    const grid = document.querySelector('.gb-bottles');
    if (!source || !summary || !grid) return;

    const { lang, rules, bottles, labels } = JSON.parse(source.textContent);
    const LOCALES = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };
    const money = (amount) => new Intl.NumberFormat(LOCALES[lang] || 'it-IT', { style: 'currency', currency: 'EUR' }).format(amount);
    const cents = (amount) => Math.round(amount * 100);
    const fill = (text, values) => Object.entries(values).reduce((out, [name, value]) => out.replace(`{${name}}`, value), text);
    const byId = new Map(bottles.map(b => [b.id, b]));

    // The rule names the order keeps (Italian, as before)
    const RULE_ORDER_NAMES = { standard: 'Standard Box', couple: 'Coppia Testa di Moro', custom: 'Box Personalizzata' };
    const RULE_LABELS = { standard: labels.ruleStandard, couple: labels.ruleCouple, custom: labels.ruleCustom, empty: labels.ruleEmpty };

    const slotsEl = summary.querySelector('.gb-slots');
    const statusEl = summary.querySelector('.gb-status');
    const ruleEl = summary.querySelector('.gb-rule');
    const linesEl = summary.querySelector('.gb-lines');
    const totalEls = document.querySelectorAll('.gb-total__price');
    const bar = document.querySelector('.gb-bar');

    const bottleItem = (id, size) => {
        const bottle = byId.get(id);
        const choice = bottle && bottle.sizes.find(s => s.size === size);
        return choice && { id, size, name: bottle.name, label: choice.label, price: choice.price, image: bottle.image };
    };

    // The page opens with the Standard Box
    let chosen = rules.standardPair.map(([id, size]) => bottleItem(id, size)).filter(Boolean);

    const isStandard = () => chosen.length === 2 && rules.standardPair.every(([id, size]) => chosen.some(c => c.id === id && c.size === size));
    const isCouple = () => chosen.length === 2 && rules.couple.every(id => chosen.some(c => c.id === id));

    // Price and breakdown of the current choice
    function quote() {
        if (!chosen.length) return { rule: 'empty', total: 0, lines: [] };
        const subtotal = chosen.reduce((sum, c) => sum + c.price, 0);
        if (isStandard()) {
            return { rule: 'standard', total: rules.standardPrice, boxFree: true, lines: [[chosen.map(c => `${c.name} ${c.label}`).join(' + '), rules.standardPrice]] };
        }
        const groups = new Map();
        for (const c of chosen) {
            const key = `${c.id}|${c.size}`;
            groups.set(key, { ...c, qty: (groups.get(key)?.qty || 0) + 1 });
        }
        const boxFree = isCouple() || cents(subtotal) >= cents(rules.freeBoxFrom);
        return {
            rule: isCouple() ? 'couple' : 'custom',
            total: subtotal + (boxFree ? 0 : rules.customBoxFee),
            boxFree,
            missing: boxFree ? 0 : (cents(rules.freeBoxFrom) - cents(subtotal)) / 100,
            lines: [...groups.values()].map(g => [`${g.qty}× ${g.name} ${g.label}`, g.price * g.qty])
        };
    }

    function line(text, amount, className = '') {
        const p = document.createElement('p');
        p.className = `gb-line ${className}`.trim();
        const label = document.createElement('span');
        label.textContent = text;
        const value = document.createElement('span');
        value.textContent = typeof amount === 'number' ? money(amount) : amount;
        p.append(label, value);
        return p;
    }

    function render() {
        const locked = isStandard();
        const free = rules.maxBottles - chosen.length;

        // The four places in the box
        slotsEl.replaceChildren(...Array.from({ length: rules.maxBottles }, (_, i) => {
            const c = chosen[i];
            const li = document.createElement('li');
            li.className = c ? 'gb-slot is-filled' : 'gb-slot';
            if (c) {
                const img = document.createElement('img');
                img.src = c.image;
                img.alt = '';
                img.width = 56;
                img.height = 56;
                const name = document.createElement('span');
                name.textContent = `${c.name} ${c.label}`;
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.className = 'gb-slot__remove';
                remove.dataset.index = String(i);
                remove.setAttribute('aria-label', fill(labels.remove, { name: `${c.name} ${c.label}` }));
                remove.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
                li.append(img, name, remove);
            } else {
                li.innerHTML = '<span class="gb-slot__plus" aria-hidden="true">+</span>';
                const empty = document.createElement('span');
                empty.textContent = labels.empty;
                li.append(empty);
            }
            return li;
        }));

        statusEl.textContent = locked ? labels.locked : free === 0 ? labels.full : free === 1 ? labels.free1 : fill(labels.freeN, { n: free });
        statusEl.classList.toggle('is-locked', locked);

        // Bottles can't be added to a full box, nor to the Standard Box (remove one first)
        grid.querySelectorAll('button, select').forEach(el => { el.disabled = locked || free === 0; });

        const q = quote();
        ruleEl.textContent = RULE_LABELS[q.rule];
        ruleEl.dataset.rule = q.rule;
        const lines = q.lines.map(([text, amount]) => line(text, amount));
        if (q.rule === 'empty') lines.push(line(labels.emptyBox, 0, 'is-muted'));
        else lines.push(line(labels.box, q.boxFree ? labels.boxFree : rules.customBoxFee, q.boxFree ? 'is-free' : 'is-box'));
        if (q.missing > 0) {
            const nudge = document.createElement('p');
            nudge.className = 'gb-nudge';
            nudge.innerHTML = '<i class="fas fa-gift" aria-hidden="true"></i> ';
            nudge.append(fill(labels.nudge, { amount: money(q.missing) }));
            lines.push(nudge);
        }
        linesEl.replaceChildren(...lines);
        totalEls.forEach(el => { el.textContent = money(q.total); });
    }

    grid.addEventListener('click', (e) => {
        const button = e.target.closest('.gb-bottle__add');
        if (!button) return;
        const card = button.closest('.gb-bottle');
        const bottle = byId.get(card.dataset.bottle);
        const select = card.querySelector('select');
        const item = bottleItem(bottle.id, select ? select.value : bottle.sizes[0].size);
        if (!item || chosen.length >= rules.maxBottles || isStandard()) return;
        chosen.push(item);
        render();
    });

    slotsEl.addEventListener('click', (e) => {
        const remove = e.target.closest('.gb-slot__remove');
        if (!remove) return;
        chosen.splice(Number(remove.dataset.index), 1);
        render();
        statusEl.focus?.();
    });

    async function addToCart(e) {
        const button = e.currentTarget;
        const cart = window.shoppingCart;
        if (!cart) return;
        if (!chosen.length) {
            cart.showNotification(labels.chooseOne, 'warning');
            return;
        }
        const q = quote();
        const counts = new Map();
        for (const c of chosen) {
            const name = `${c.name} ${c.size}`;
            counts.set(name, (counts.get(name) || 0) + 1);
        }
        const contents = [...counts].map(([name, qty]) => `${qty}x ${name}`).join(', ');
        const ruleName = RULE_ORDER_NAMES[q.rule];
        await cart.addItem({
            id: `GIFTBOX-${ruleName.replace(/\s+/g, '')}-${chosen.map(c => `${c.id}-${c.size}`).sort().join('-')}`,
            name: 'Confezione Regalo Personalizzata',
            size: `${contents} [${ruleName}]`,
            price: Math.round(q.total * 100) / 100,
            quantity: 1,
            image: chosen[0].image
        });
        cart.showAddedToCartAnimation(button);
    }
    document.querySelectorAll('.gb-add, .gb-bar__add').forEach(button => button.addEventListener('click', addToCart));

    // Phones: the bar with total and button shows while the box summary's own button is out of sight
    if (bar && 'IntersectionObserver' in window) {
        let inBuilder = false;
        let buttonVisible = true;
        const update = () => { bar.hidden = !(inBuilder && !buttonVisible); };
        new IntersectionObserver(([entry]) => { inBuilder = entry.isIntersecting; update(); }).observe(document.querySelector('.gb-builder'));
        new IntersectionObserver(([entry]) => { buttonVisible = entry.isIntersecting; update(); }).observe(summary.querySelector('.gb-add'));
    }

    statusEl.tabIndex = -1;
    render();
})();
