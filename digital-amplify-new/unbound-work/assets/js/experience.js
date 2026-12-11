(() => {
    const page = document.querySelector('[data-experience]');
    if (!page) return;
    const hero = page.querySelector('.exp-hero');
    const art = hero.querySelector('.exp-hero-image');
    window.gsap?.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const motion = window.gsap.fromTo(art, { '--exp-scale': 1 }, { '--exp-scale': 1.22, ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 28%', scrub: .22 }
        });
        const move = event => {
            if (event.pointerType === 'touch') return;
            art.style.setProperty('--exp-x', ((event.clientX / innerWidth - .5) * 9) + 'px');
            art.style.setProperty('--exp-y', ((event.clientY / innerHeight - .5) * 7) + 'px');
        };
        const reset = () => { art.style.removeProperty('--exp-x'); art.style.removeProperty('--exp-y'); };
        hero.addEventListener('pointermove', move);
        hero.addEventListener('pointerleave', reset);
        return () => { motion.kill(); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', reset); reset(); };
    });

    const start = () => import('./experience-lab.js').then(({ mountExperience }) => mountExperience(page)).catch(() => {});
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 850 });
    else setTimeout(start, 100);
})();