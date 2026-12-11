(() => {
    const hero = document.querySelector('.about-hero');
    const section = document.querySelector('[data-principles]');
    if (!hero || !section) return;
    const art = section.querySelector('.principle-art');
    const items = [...section.querySelectorAll('[data-principle]')];
    const paths = [...art.querySelectorAll('path')];
    items[0].open = true;
    items.forEach((item, index) => {
        const summary = item.querySelector('summary');
        const highlight = () => { art.dataset.active = String(index); };
        const restore = () => {
            const open = items.findIndex(detail => detail.open);
            if (open < 0) delete art.dataset.active;
            else art.dataset.active = String(open);
        };
        summary.addEventListener('focus', highlight);
        summary.addEventListener('blur', restore);
        summary.addEventListener('pointerenter', highlight);
        summary.addEventListener('pointerleave', restore);
        item.addEventListener('toggle', restore);
    });

    const motion = window.gsap?.matchMedia();
    motion?.add('(prefers-reduced-motion: no-preference)', () => {
        window.gsap.fromTo(paths, { strokeDashoffset: 1 }, {
            strokeDashoffset: 0, stagger: 0.12, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 84%', end: 'center 43%', scrub: true }
        });
    });
    motion?.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
        let disposed = false;
        let world;
        import('./about-scene.js').then(({ mountAboutScene }) => {
            if (!disposed) return mountAboutScene(hero);
        }).then(scene => {
            if (disposed) scene?.destroy();
            else world = scene;
        }).catch(() => {});
        return () => { disposed = true; world?.destroy(); };
    });
})();