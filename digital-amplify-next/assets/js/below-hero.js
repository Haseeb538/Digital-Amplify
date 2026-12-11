const rail = document.querySelector('.ref-work .work-exhibition');
const controls = document.querySelector('.ref-work-controls');
if (rail && controls && rail.children.length > 1) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const next = controls.querySelector('[data-next]');
    const previous = controls.querySelector('[data-previous]');
    function update() {
        previous.disabled = rail.scrollLeft < 2;
        next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    }
    controls.addEventListener('click', event => {
        const target = event.target.closest('button');
        if (!target) return;
        const distance = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
        rail.scrollBy({ left: target === next ? distance : -distance, behavior: reduced.matches ? 'instant' : 'smooth' });
    });
    rail.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(rail);
    controls.hidden = false;
    update();
}