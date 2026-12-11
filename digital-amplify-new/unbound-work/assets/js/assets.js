import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { HDRLoader } from '../vendor/HDRLoader.js';

export async function loadAssets({ scene, reflection }) {
    const [model, environment] = await Promise.allSettled([
        new GLTFLoader().loadAsync(scene),
        new HDRLoader().loadAsync(reflection)
    ]);
    if (model.status === 'fulfilled' && environment.status === 'fulfilled') {
        return { root: model.value.scene, environment: environment.value };
    }
    if (model.status === 'fulfilled') disposeModel(model.value.scene);
    if (environment.status === 'fulfilled') environment.value.dispose();
    throw new Error('The Awakening scene or reflection map could not be loaded.');
}

export function disposeModel(root) {
    const resources = new Set();
    root.traverse(node => {
        if (!node.isMesh) return;
        resources.add(node.geometry);
        for (const material of [node.material].flat()) {
            resources.add(material);
            Object.values(material).filter(value => value?.isTexture).forEach(texture => resources.add(texture));
        }
    });
    resources.forEach(resource => resource.dispose());
}
