import { ACESFilmicToneMapping, EquirectangularReflectionMapping, Scene, Vector2, WebGLRenderer } from '../vendor/three.module.js';
import { loadAssets, disposeModel } from './assets.js';
import { createCamera } from './camera.js';
import { configureHero, configureLighting } from './hero.js';
import { managePerformance } from './performance.js';

export async function mountScene(journey) {
    const stage = journey.querySelector('.stage');
    const canvas = stage.querySelector('.world');
    const quality = stage.querySelector('.quality select');
    const context = canvas.getContext('webgl2', { alpha: false, powerPreference: 'low-power' });
    if (!context) return null;

    const { root, environment } = await loadAssets(journey.dataset);
    let renderer;
    try {
        const scene = new Scene();
        scene.add(root);
        const cameraRig = createCamera(root);
        const poseHero = configureHero(root);
        const light = configureLighting(root, scene, environment, EquirectangularReflectionMapping);
        renderer = new WebGLRenderer({ canvas, context });
        renderer.toneMapping = ACESFilmicToneMapping;
        renderer.render(scene, cameraRig.camera);

        const performance = managePerformance(renderer, stage, quality, aspect => {
            cameraRig.camera.aspect = aspect;
        });
        const pointer = new Vector2();
        const target = new Vector2();
        let frame = 0;
        let last = 0;
        let time = 0;
        let chapter = 0;
        let visible = true;
        let disposed = false;
        const trackPointer = event => {
            target.set((event.clientX / innerWidth - 0.5) * 2, (event.clientY / innerHeight - 0.5) * 2);
        };
        const clearPointer = () => target.set(0, 0);

        const render = timestamp => {
            const delta = last ? Math.min(timestamp - last, 100) : 16.7;
            last = timestamp;
            time += delta / 1000;
            performance.sample(delta);
            pointer.lerp(target, 1 - Math.exp(-delta / 180));
            cameraRig.update(chapter, pointer);
            light(chapter, poseHero(chapter, time));
            renderer.render(scene, cameraRig.camera);
            frame = requestAnimationFrame(render);
        };
        const refresh = () => {
            cancelAnimationFrame(frame);
            last = 0;
            if (visible && !document.hidden && !disposed) frame = requestAnimationFrame(render);
        };
        const visibility = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            refresh();
        });
        const destroy = () => {
            if (disposed) return;
            disposed = true;
            cancelAnimationFrame(frame);
            visibility.disconnect();
            performance.destroy();
            stage.removeEventListener('pointermove', trackPointer);
            stage.removeEventListener('pointerleave', clearPointer);
            document.removeEventListener('visibilitychange', refresh);
            canvas.removeEventListener('webglcontextlost', destroy);
            canvas.hidden = true;
            quality.closest('label').hidden = true;
            disposeModel(root);
            environment.dispose();
            renderer.dispose();
        };

        visibility.observe(stage);
        stage.addEventListener('pointermove', trackPointer);
        stage.addEventListener('pointerleave', clearPointer);
        document.addEventListener('visibilitychange', refresh);
        canvas.addEventListener('webglcontextlost', destroy);
        canvas.hidden = false;
        quality.closest('label').hidden = false;
        refresh();

        return { seek: value => { chapter = value; }, destroy };
    } catch (error) {
        renderer?.dispose();
        disposeModel(root);
        environment.dispose();
        throw error;
    }
}
