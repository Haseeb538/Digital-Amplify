(() => {
    const stage = document.querySelector('[data-services-stage]');
    const index = document.querySelector('.services-index');
    if (!stage || !index) return;
    const links = [...index.querySelectorAll('a[href^="#"]')];
    const targets = links.map(link => document.getElementById(link.hash.slice(1)));
    let active;
    let queued = 0;
    const findActive = () => {
        queued = 0;
        const threshold = innerHeight * 0.48;
        let next = targets[0];
        for (const target of targets) if (target.getBoundingClientRect().top <= threshold) next = target;
        if (next === active) return;
        active = next;
        links.forEach((link, i) => {
            if (targets[i] === active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };
    const queue = () => { if (!queued) queued = requestAnimationFrame(findActive); };
    const focusHash = () => {
        const target = targets.find(item => '#' + item.id === location.hash);
        if (target) target.focus({ preventScroll: true });
        queue();
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue, { passive: true });
    addEventListener('hashchange', focusHash);
    focusHash();
    const scope = window.gsap?.matchMedia();
    scope?.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
        let disposed = false;
        let instance;
        import('./services-scene.js').then(({ mountServices }) => !disposed && mountServices(stage)).then(result => {
            if (disposed) result?.destroy();
            else instance = result;
        }).catch(() => {});
        return () => { disposed = true; instance?.destroy(); };
    });
})();