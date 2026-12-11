export function managePerformance(renderer, stage, quality, onResize) {
    let scale = 1.25;
    let frames = 0;
    let duration = 0;
    const resize = () => {
        const limit = { auto: scale, low: 0.85, high: 1.65 }[quality.value] ?? scale;
        renderer.setPixelRatio(Math.min(devicePixelRatio, limit));
        renderer.setSize(stage.clientWidth, stage.clientHeight, false);
        onResize(stage.clientWidth / stage.clientHeight);
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(stage);
    quality.addEventListener('change', resize);
    resize();

    return {
        sample(ms) {
            if (quality.value !== 'auto' || ms > 120) return;
            duration += ms;
            if (++frames < 90) return;
            if (duration / frames > 23 && scale > 0.8) {
                scale = Math.max(0.8, scale - 0.15);
                resize();
            }
            frames = 0;
            duration = 0;
        },
        destroy() {
            sizes.disconnect();
            quality.removeEventListener('change', resize);
        }
    };
}
