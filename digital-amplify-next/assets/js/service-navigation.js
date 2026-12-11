(() => {
    const root = document.querySelector('.dan-mega');
    if (!root) return;
    const trigger = root.querySelector('.dan-mega-trigger');
    const panel = root.querySelector('.dan-mega-panel');
    const rows = Array.from(root.querySelectorAll('[data-mega-row]'));
    const previews = Array.from(root.querySelectorAll('[data-mega-preview]'));
    const hover = matchMedia('(min-width: 851px) and (hover: hover)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const outer = document.querySelector('.nav-toggle');
    let intent = 0;
    let removal = 0;
    let frame = 0;
    const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';
    function warm() {
        if (hover.matches) panel.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    }
    function setOpen(open, restoreFocus = false) {
        clearTimeout(intent);
        clearTimeout(removal);
        cancelAnimationFrame(frame);
        trigger.setAttribute('aria-expanded', String(open));
        panel.inert = !open;
        if (open) {
            panel.hidden = false;
            warm();
            frame = requestAnimationFrame(() => {
                frame = requestAnimationFrame(() => { if (isOpen()) panel.classList.add('is-open'); });
            });
        } else {
            panel.classList.remove('is-open');
            removal = setTimeout(() => { if (!isOpen()) panel.hidden = true; }, reduced.matches ? 0 : 250);
            if (restoreFocus) trigger.focus();
        }
    }
    function select(row) {
        const slug = row.dataset.megaRow;
        rows.forEach(item => item.classList.toggle('is-previewed', item === row));
        previews.forEach(item => { item.hidden = item.dataset.megaPreview !== slug; });
    }
    function delay(open, delayMs) {
        clearTimeout(intent);
        if (isOpen() !== open) intent = setTimeout(() => setOpen(open), delayMs);
    }
    trigger.addEventListener('click', () => setOpen(!isOpen()));
    root.addEventListener('pointerenter', event => { if (hover.matches && event.pointerType !== 'touch') delay(true, 75); });
    root.addEventListener('pointerleave', event => {
        if (hover.matches && event.pointerType !== 'touch' && !panel.contains(document.activeElement)) delay(false, 220);
    });
    rows.forEach(row => {
        row.addEventListener('pointerenter', () => { if (hover.matches) select(row); });
        row.addEventListener('focus', () => select(row));
    });
    trigger.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        if (!isOpen()) setOpen(true);
        rows[0]?.focus();
    });
    root.addEventListener('focusout', event => {
        if (event.relatedTarget && !root.contains(event.relatedTarget) && isOpen()) setOpen(false);
    });
    document.addEventListener('pointerdown', event => {
        if (!root.contains(event.target) && isOpen()) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !isOpen()) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        setOpen(false, root.contains(document.activeElement));
    }, true);
    outer?.addEventListener('click', () => {
        if (outer.getAttribute('aria-expanded') !== 'true' && isOpen()) setOpen(false);
    });
    hover.addEventListener('change', () => { setOpen(false); warm(); });
    if (document.readyState === 'complete') setTimeout(warm, 0);
    else addEventListener('load', () => setTimeout(warm, 0), {once: true});
})();

