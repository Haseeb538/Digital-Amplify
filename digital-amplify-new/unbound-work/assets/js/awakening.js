(() => {
    const journey = document.querySelector('.journey');
    if (!journey || !window.gsap || !window.ScrollTrigger) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const stage = journey.querySelector('.stage');
        const poster = stage.querySelector('.stage-art');
        const track = stage.querySelector('.track i');
        const introMark = stage.querySelector('.intro-mark');
        const state = { departure: 0 };
        const portalCopy = stage.querySelector('.portal-copy');
        const creativeCopy = stage.querySelector('.creative-copy');
        const thirdChapter = stage.querySelector('.chapter-three');
        const fourthChapter = stage.querySelector('.chapter-four');
        const fifthChapter = stage.querySelector('.chapter-five');
        const impactCopy = stage.querySelector('.impact-copy');
        const universeCopy = stage.querySelector('.universe-copy');
        const firstChapter = stage.querySelector('.chapter-one');
        const secondChapter = stage.querySelector('.chapter-two');
        const explore = stage.querySelector('.explore');
        let portalEnabled = false;
        let galleryEnabled = false;
        let ecosystemEnabled = false;
        let portfolio;
        let world;
        let stopped = false;
        let timeout;
        let entrance;
        let completeEntrance;
        const introDone = new Promise(resolve => { completeEntrance = resolve; });

        // Keep all future chapter ranges in master progress space.
        const awakeningEnd = 0.15;
        const master = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
        master.to(state, { departure: 1, duration: awakeningEnd }, 0)
            .to('.hero-copy', { y: -56, opacity: 0, duration: awakeningEnd * 0.72 }, 0)
            .to(track, { scaleX: 1, duration: awakeningEnd }, 0)
            .set(portalCopy, { visibility: 'visible' }, 0.268)
            .fromTo('.portal-copy:not(.creative-copy) b', { yPercent: 106 }, {
                yPercent: 0, duration: 0.019, stagger: 0.003, ease: 'power2.out'
            }, 0.269)
            .to(portalCopy, { y: -28, opacity: 0, duration: 0.022 }, 0.301)
            .set(portalCopy, { visibility: 'hidden' }, 0.323)
            .set(creativeCopy, { visibility: 'visible' }, 0.334)
            .fromTo('.creative-copy b', { yPercent: 112 }, {
                yPercent: 0, duration: 0.025, stagger: 0.004, ease: 'power2.out'
            }, 0.335)
            .to(creativeCopy, { y: -24, opacity: 0, duration: 0.022 }, 0.501)
            .set(creativeCopy, { visibility: 'hidden' }, 0.523)
            .set(universeCopy, { visibility: 'visible' }, 0.559)
            .fromTo('.universe-copy b', { yPercent: 111 }, {
                yPercent: 0, duration: 0.026, stagger: 0.005, ease: 'power2.out'
            }, 0.56)
            .to(universeCopy, { y: -16, opacity: 0, duration: 0.023 }, 0.672)
            .set(universeCopy, { visibility: 'hidden' }, 0.695)
            .set(impactCopy, { visibility: 'visible' }, 0.713)
            .fromTo('.impact-copy b', { yPercent: 110 }, {
                yPercent: 0, duration: 0.027, stagger: 0.008, ease: 'power2.out'
            }, 0.714)
            .to(impactCopy, { y: -20, opacity: 0, duration: 0.036 }, 0.798)
            .set(impactCopy, { visibility: 'hidden' }, 0.834)
            .to('.stage-shade', { opacity: 0, duration: 0.06 }, 0.839)
            .to('.stage-controls', { autoAlpha: 0, duration: 0.04 }, 0.876)
            .set({}, {}, 1);

        const seek = progress => {
            const end = portfolio ? 1 : ecosystemEnabled ? 0.70 : galleryEnabled ? 0.50 : portalEnabled ? 0.30 : awakeningEnd;
            const position = progress * end;
            const chapterFive = position >= 0.7001;
            const chapterFour = position >= 0.5001 && !chapterFive;
            const chapterThree = position >= 0.3001 && !chapterFour && !chapterFive;
            const chapterTwo = position >= awakeningEnd + 0.0001 && !chapterThree && !chapterFour && !chapterFive;
            master.progress(position);
            firstChapter.hidden = chapterTwo || chapterThree || chapterFour || chapterFive;
            secondChapter.hidden = !chapterTwo;
            thirdChapter.hidden = !chapterThree;
            fourthChapter.hidden = !chapterFour;
            fifthChapter.hidden = !chapterFive;
            stage.classList.toggle('has-started-cinema', position > 0.035);
            impactCopy.setAttribute('aria-hidden', String(position < 0.714 || position >= 0.834));
            portalCopy.setAttribute('aria-hidden', String(position < 0.269 || position >= 0.323));
            creativeCopy.setAttribute('aria-hidden', String(position < 0.335 || position >= 0.523));
            universeCopy.setAttribute('aria-hidden', String(position < 0.56 || position >= 0.695));
            const chapterProgress = chapterFive ? (position - 0.70) / 0.30 : chapterFour ? (position - 0.50) / 0.20 : chapterThree ? (position - 0.30) / 0.20 :
                chapterTwo ? (position - awakeningEnd) / awakeningEnd : position / awakeningEnd;
            track.style.transform = 'scaleX(' + (0.15 + chapterProgress * 0.85) + ')';
            poster.style.transform = 'scale(' + (1 + state.departure * 0.19) + ')';
            portfolio?.sync(position);
            world?.seek(state.departure, position);
        };
        const exploreChapter = event => {
            if (!portalEnabled || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * (portfolio ? 0.15 : ecosystemEnabled ? 0.15 / 0.70 : galleryEnabled ? 0.30 : 0.50), behavior: 'smooth' });
        };
        explore.addEventListener('click', exploreChapter);
        journey.classList.add('has-scroll');
        const trigger = ScrollTrigger.create({
            trigger: journey,
            start: () => 'top ' + getComputedStyle(stage).top,
            end: () => '+=' + (journey.offsetHeight - stage.offsetHeight),
            onUpdate: self => seek(self.progress),
            onRefresh: self => seek(self.progress)
        });
        seek(trigger.progress);

        if (trigger.progress < 0.025) {
            journey.classList.add('introducing');
            const image = poster.querySelector('img');
            const ready = image.decode ? image.decode().catch(() => {}) : Promise.resolve();
            const deadline = new Promise(resolve => { timeout = setTimeout(resolve, 480); });
            Promise.race([ready, deadline]).then(() => {
                clearTimeout(timeout);
                if (stopped) return;
                entrance = gsap.timeline({
                    onComplete: () => {
                        journey.classList.remove('introducing');
                        completeEntrance();
                    }
                });
                entrance.to(introMark, { opacity: 0, duration: 0.32, ease: 'power2.out' })
                    .fromTo(poster, { filter: 'brightness(.55)' }, { filter: 'brightness(1)', duration: 0.72 }, 0.08)
                    .from('.eyebrow', { opacity: 0, y: 12, duration: 0.35 }, 0.24)
                    .from('.hero-copy h1 b', { yPercent: 115, duration: 0.58, stagger: 0.075, ease: 'power3.out' }, 0.31)
                    .from('.support,.reel,.stage-controls', { opacity: 0, y: 10, duration: 0.38, stagger: 0.07 }, 0.62);
            });
        } else {
            completeEntrance();
        }

        const desktop = matchMedia('(min-width: 651px)');
        if (desktop.matches) {
            const mount = async () => {
                if (journey.dataset.scene && journey.dataset.reflection) {
                    try {
                        const { mountScene } = await import('./scene.js');
                        const scene = !stopped && await mountScene(journey);
                        if (scene) return scene;
                    } catch {
                        // The registered artwork remains available if a live asset fails.
                    }
                }
                if (!journey.dataset.chamber || stopped) return null;
                const { mountHybrid } = await import('./hybrid.js');
                return stopped ? null : mountHybrid(journey);
            };
            introDone.then(mount).then(instance => {
                if (!instance) return;
                if (stopped || motion.matches) instance.destroy();
                else {
                    world = instance;
                    seek(trigger.progress);
                    instance.ready?.then(ready => {
                        if (!ready || stopped || motion.matches) return;
                        portalEnabled = true;
                        journey.classList.add('has-portal');
                        ScrollTrigger.refresh();
                        seek(trigger.progress);
                        instance.galleryReady?.then(ready => {
                            if (!ready || stopped || motion.matches) return;
                            galleryEnabled = true;
                            journey.classList.add('has-gallery');
                            ScrollTrigger.refresh();
                            seek(trigger.progress);
                            instance.ecosystemReady?.then(async ready => {
                                if (!ready || stopped || motion.matches) return;
                                ecosystemEnabled = true;
                                journey.classList.add('has-ecosystem');
                                ScrollTrigger.refresh();
                                seek(trigger.progress);
                                try {
                                    const { mountPortfolio } = await import('./feature.js');
                                    if (stopped || motion.matches) return;
                                    const panel = await mountPortfolio(stage);
                                    if (stopped || motion.matches) {
                                        panel.destroy();
                                        return;
                                    }
                                    portfolio = panel;
                                    journey.classList.add('has-feature');
                                    ScrollTrigger.refresh();
                                    seek(trigger.progress);
                                } catch {
                                    // Keep the live portfolio in normal document flow.
                                }
                            });
                        });
                    });
                }
            }).catch(() => {});
        }

        return () => {
            stopped = true;
            clearTimeout(timeout);
            completeEntrance();
            entrance?.revert();
            trigger.kill();
            master.revert();
            poster.style.removeProperty('transform');
            explore.removeEventListener('click', exploreChapter);
            firstChapter.hidden = false;
            secondChapter.hidden = true;
            portalCopy.setAttribute('aria-hidden', 'true');
            thirdChapter.hidden = true;
            fourthChapter.hidden = true;
            fifthChapter.hidden = true;
            impactCopy.setAttribute('aria-hidden', 'true');
            stage.classList.remove('has-started-cinema');
            portfolio?.destroy();
            universeCopy.setAttribute('aria-hidden', 'true');
            creativeCopy.setAttribute('aria-hidden', 'true');
            journey.classList.remove('has-scroll', 'has-portal', 'has-gallery', 'has-ecosystem', 'has-feature', 'introducing');
            world?.destroy();
        };
    });
})();
