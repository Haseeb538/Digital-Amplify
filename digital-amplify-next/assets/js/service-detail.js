(() => {
    const process = document.querySelector('[data-ds-process] .ds-process');
    if (!process || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let active = false;
    let frame = 0;
    const update = () => {
        frame = 0;
        if (!active) return;
        const {top, height} = process.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (innerHeight * .88 - top) / Math.max(innerHeight * .48, height)));
        process.style.setProperty('--ds-progress', progress.toFixed(3));
    };
    const queue = () => { if (active && !frame) frame = requestAnimationFrame(update); };
    new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting;
        if (active) queue();
    }, {rootMargin: '0px 0px 10% 0px'}).observe(process);
    addEventListener('scroll', queue, {passive: true});
    addEventListener('resize', queue, {passive: true});
})();
