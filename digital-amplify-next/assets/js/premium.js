(() => {
    const revealCapability = () => {
        const slug = location.hash.slice(1);
        if (!/^[a-z0-9-]+$/.test(slug)) return;
        const target = document.getElementById(slug);
        if (target?.matches('.ps-capabilities details')) target.open = true;
    };
    revealCapability();
    addEventListener('hashchange', revealCapability);
    const set = (buttons, active) => buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
    const device = document.querySelector('[data-device-demo]');
    if (device) {
        const buttons = [...device.querySelectorAll('[data-device]')];
        buttons.forEach(button => button.addEventListener('click', () => {
            set(buttons, button);
            device.querySelector('.ps-device').dataset.viewport = button.dataset.device;
        }));
    }
    const creative = document.querySelector('[data-creative-demo]');
    if (creative) {
        const buttons = [...creative.querySelectorAll('[data-scene]')];
        buttons.forEach(button => button.addEventListener('click', () => {
            set(buttons, button);
            creative.querySelectorAll('[data-scene-panel]').forEach(panel => { panel.hidden = panel.dataset.scenePanel !== button.dataset.scene; });
        }));
    }
    const motion = document.querySelector('[data-motion-demo]');
    if (motion) {
        const button = motion.querySelector('[data-load-object]');
        button.addEventListener('click', async () => {
            const status = motion.querySelector('[data-motion-status]');
            button.disabled = true;
            status.textContent = 'Loading the real-time sculpture.';
            try {
                const {mountSculpture} = await import('./premium-sculpture.js');
                mountSculpture(motion);
                button.hidden = true;
                status.textContent = 'Real-time Three.js geometry. Rotate it or change the surface material.';
            } catch {
                status.textContent = 'The interactive sculpture is unavailable on this device. The static render is shown.';
            }
        });
    }
    const gallery = document.querySelector('[data-project-gallery]');
    if (gallery) {
        const buttons = [...gallery.querySelectorAll('[data-project-filter]')];
        buttons.forEach(button => button.addEventListener('click', () => {
            set(buttons, button);
            const value = button.dataset.projectFilter;
            gallery.querySelectorAll('[data-project-group]').forEach(project => {
                project.hidden = value !== 'all' && project.dataset.projectGroup !== value;
                if (project.hidden) project.querySelector('video')?.pause();
            });
        }));
    }
})();

