(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 801px)');
    const clamp = (value, lo = 0, hi = 1) => Math.max(lo, Math.min(value, hi));
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    function mountProcess(list, animated) {
        const wrap = list.parentElement;
        const namespace = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(namespace, 'svg');
        const base = document.createElementNS(namespace, 'path');
        const ink = document.createElementNS(namespace, 'path');
        svg.setAttribute('class', 'process-line');
        svg.setAttribute('aria-hidden', 'true');
        base.setAttribute('class', 'process-line-base');
        svg.append(base, ink);
        wrap.prepend(svg);
        const stages = [...list.querySelectorAll('.process-stage')].map(stage => ({
            stage, node: stage.querySelector('.process-node'), distance: 0, value: -1, lit: false
        }));
        let length = 0;
        let progress = 0;
        let frame = 0;

        function paint(value) {
            progress = value;
            if (!length) return;
            const drawn = length * value;
            ink.style.strokeDashoffset = String(length - drawn);
            for (const item of stages) {
                const reveal = animated ? clamp((drawn - item.distance + 12) / Math.min(175, length * 0.085)) : 1;
                const step = Math.round(reveal * 1000);
                if (step !== item.value) {
                    item.stage.style.setProperty('--process-reveal', String(step / 1000));
                    item.value = step;
                }
                const lit = drawn >= item.distance;
                if (lit !== item.lit) {
                    item.node.classList.toggle('is-lit', lit);
                    item.lit = lit;
                }
            }
        }

        function measure() {
            frame = 0;
            const bounds = wrap.getBoundingClientRect();
            if (bounds.width === 0 || bounds.height === 0) return;
            const points = stages.map(({ node }) => {
                const rect = node.getBoundingClientRect();
                return [rect.left - bounds.left + rect.width / 2, rect.top - bounds.top + rect.height / 2];
            });
            const first = points[0];
            const last = points[points.length - 1];
            let shape = 'M ' + first[0] + ' 0 L ' + first.join(' ');
            for (let i = 1; i < points.length; i++) {
                const [ax, ay] = points[i - 1];
                const [bx, by] = points[i];
                const half = (ay + by) / 2;
                shape += ' C ' + [ax, half, bx, half, bx, by].join(' ');
            }
            shape += ' L ' + last[0] + ' ' + bounds.height;
            svg.setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height);
            base.setAttribute('d', shape);
            ink.setAttribute('d', shape);
            length = ink.getTotalLength();
            ink.style.strokeDasharray = String(length);
            stages.forEach((item, i) => {
                const y = points[i][1];
                let low = 0;
                let high = length;
                for (let step = 0; step < 17; step++) {
                    const middle = (low + high) / 2;
                    if (ink.getPointAtLength(middle).y < y) low = middle;
                    else high = middle;
                }
                item.distance = (low + high) / 2;
            });
            paint(animated ? progress : 1);
        }

        const resize = new ResizeObserver(() => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        });
        measure();
        resize.observe(wrap);
        const state = { progress: 0 };
        const scroll = animated ? gsap.to(state, {
            progress: 1, ease: 'none', onUpdate: () => paint(state.progress), scrollTrigger: {
            trigger: wrap,
            start: 'top 76%',
            end: 'bottom 71%',
            scrub: 0.18
            }
        }) : null;
        if (scroll) {
            list.classList.add('process-enhanced');
            paint(scroll.scrollTrigger.progress);
        }

        return () => {
            scroll?.scrollTrigger.kill();
            scroll?.kill();
            resize.disconnect();
            cancelAnimationFrame(frame);
            list.classList.remove('process-enhanced');
            stages.forEach(({ stage, node }) => {
                stage.style.removeProperty('--process-reveal');
                node.classList.remove('is-lit');
            });
            svg.remove();
        };
    }

    function mountEditorialMotion() {
        const process = document.querySelector('[data-process]');
        const reveal = gsap && ScrollTrigger ? gsap.matchMedia() : null;
        if (!reveal) {
            if (process) mountProcess(process, false);
            return;
        }
        reveal.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.utils.toArray('.ed-mask').forEach(heading => {
                gsap.from(heading.querySelectorAll('b'), {
                    yPercent: 110, duration: 0.75, ease: 'power3.out', stagger: 0.08,
                    scrollTrigger: { trigger: heading, start: 'top 87%', toggleActions: 'play none none reverse' }
                });
            });
            gsap.utils.toArray('.ed-reveal').forEach(figure => {
                gsap.from(figure, {
                    clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power3.out',
                    scrollTrigger: { trigger: figure, start: 'top 92%', toggleActions: 'play none none reverse' }
                });
            });
            gsap.utils.toArray('.spread-number b').forEach(number => {
                gsap.from(number, {
                    yPercent: 100, duration: 0.5, ease: 'power2.out',
                    scrollTrigger: { trigger: number.parentElement, start: 'top 94%', toggleActions: 'play none none reverse' }
                });
            });
            const studio = document.querySelector('[data-parallax]');
            if (studio) {
                gsap.fromTo(studio.querySelector('img'), { yPercent: -3.5 }, {
                    yPercent: 3.5, ease: 'none',
                    scrollTrigger: { trigger: studio, start: 'top bottom', end: 'bottom top', scrub: true }
                });
            }
            if (process) return mountProcess(process, true);
        });
        if (process) reveal.add('(prefers-reduced-motion: reduce)', () => mountProcess(process, false));
    }

    document.querySelectorAll('[data-project-image]').forEach(anchor => {
        const video = anchor.querySelector('video');
        let box;
        let frame;
        let x = 0;
        let y = 0;

        function renderPointer() {
            frame = 0;
            anchor.style.setProperty('--pointer-x', clamp(x, 60, box.width - 60) + 'px');
            anchor.style.setProperty('--pointer-y', clamp(y, 25, box.height - 25) + 'px');
            anchor.style.setProperty('--art-skew', ((x / box.width - 0.5) * 1.35) + 'deg');
        }
        function preview() {
            if (!video || motion.matches) return;
            video.play().then(() => {
                if (anchor.matches(':hover,:focus-visible')) anchor.classList.add('is-previewing');
                else video.pause();
            }).catch(() => {});
        }
        function stopPreview() {
            if (!video) return;
            video.pause();
            anchor.classList.remove('is-previewing');
        }

        anchor.addEventListener('pointerenter', () => {
            if (!fine.matches || motion.matches) return;
            box = anchor.getBoundingClientRect();
            anchor.classList.add('is-pointer');
            anchor.style.setProperty('--art-scale', '1.045');
            preview();
        });
        anchor.addEventListener('pointermove', event => {
            if (!box) return;
            x = event.clientX - box.left;
            y = event.clientY - box.top;
            if (!frame) frame = requestAnimationFrame(renderPointer);
        });
        anchor.addEventListener('pointerleave', () => {
            cancelAnimationFrame(frame);
            frame = 0;
            box = null;
            anchor.classList.remove('is-pointer');
            anchor.style.removeProperty('--art-skew');
            anchor.style.removeProperty('--art-scale');
            if (!anchor.matches(':focus-visible')) stopPreview();
        });
        anchor.addEventListener('focus', preview);
        anchor.addEventListener('blur', stopPreview);
    });

    const list = document.querySelector('[data-expertise]');
    if (list) {
        const preview = list.querySelector('.expert-preview');
        const image = preview.querySelector('img');
        const description = preview.querySelector('p');
        for (const row of list.querySelectorAll('[data-expert]')) {
            const summary = row.querySelector('summary');
            const show = () => {
                if (!fine.matches || motion.matches || row.open) return;
                const source = row.querySelector('.expert-image');
                const bounds = list.getBoundingClientRect();
                const rowBounds = summary.getBoundingClientRect();
                const top = rowBounds.top - bounds.top;
                const isLast = row === list.querySelector('.expert-row:last-of-type');
                const previewTop = isLast ? top - 235 : top + rowBounds.height - 6;
                const width = Math.min(345, innerWidth * 0.27);
                image.src = source.currentSrc || source.src;
                description.textContent = row.querySelector('.expert-body p').textContent;
                preview.hidden = false;
                preview.style.setProperty('--preview-x', Math.max(0, bounds.width - width - 75) + 'px');
                preview.style.setProperty('--preview-y', Math.max(-70, previewTop) + 'px');
                preview.classList.remove('is-revealing');
                requestAnimationFrame(() => { if (!preview.hidden) preview.classList.add('is-revealing'); });
            };
            const hide = () => { preview.hidden = true; };
            row.addEventListener('pointerenter', show);
            row.addEventListener('pointerleave', () => { if (!summary.matches(':focus-visible')) hide(); });
            summary.addEventListener('focus', show);
            summary.addEventListener('blur', hide);
            row.addEventListener('toggle', () => { if (row.open) hide(); });
        }
        const openHash = () => {
            if (!location.hash.startsWith('#service-')) return;
            const row = document.getElementById(location.hash.slice(1));
            if (row?.matches('[data-expert]')) row.open = true;
        };
        addEventListener('hashchange', openHash);
        openHash();
    }

    const storySection = document.querySelector('[data-stories]');
    const storyNav = storySection?.querySelector('.story-navigation');
    if (storyNav) {
        const quotes = [...storySection.querySelectorAll('.story')];
        const count = storyNav.querySelector('[data-story-count]');
        let current = 0;
        const show = index => {
            current = (index + quotes.length) % quotes.length;
            for (const [position, quote] of quotes.entries()) {
                quote.hidden = position !== current;
                quote.classList.toggle('story-entering', position === current && !motion.matches);
            }
            count.textContent = (current + 1) + ' / ' + quotes.length;
        };
        storyNav.querySelector('[data-story-prev]').addEventListener('click', () => show(current - 1));
        storyNav.querySelector('[data-story-next]').addEventListener('click', () => show(current + 1));
        storyNav.hidden = false;
        show(0);
    }

    const contact = document.querySelector('[data-contact]');
    const button = contact?.querySelector('[data-magnetic]');
    if (button) {
        let bounds;
        button.addEventListener('pointerenter', () => {
            if (!fine.matches || motion.matches) return;
            bounds = button.getBoundingClientRect();
        });
        button.addEventListener('pointermove', event => {
            if (!bounds) return;
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            button.style.setProperty('--magnetic-x', x * 19 + 'px');
            button.style.setProperty('--magnetic-y', y * 19 + 'px');
            contact.style.setProperty('--contact-x', 84 + x * 8 + '%');
            contact.style.setProperty('--contact-y', 24 + y * 8 + '%');
        });
        button.addEventListener('pointerleave', () => {
            bounds = null;
            button.style.removeProperty('--magnetic-x');
            button.style.removeProperty('--magnetic-y');
            contact.style.removeProperty('--contact-x');
            contact.style.removeProperty('--contact-y');
        });
    }

    if (location.hash === '#inquiry-status') document.getElementById('inquiry-status')?.focus({ preventScroll: true });
    if (!document.querySelector('[data-editorial-route]')) mountEditorialMotion();
})();
