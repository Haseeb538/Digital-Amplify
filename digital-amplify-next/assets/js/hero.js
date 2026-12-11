export function configureHero(root) {
    const sphere = root.getObjectByName('Awakening_Sphere');
    const core = root.getObjectByName('Energy_Core');
    const plates = sphere?.children.filter(node => node.name.startsWith('Shell_'));
    if (!core || !plates?.length) throw new Error('The sphere must contain an energy core and movable shell pieces.');

    const start = sphere.position.clone();
    const yaw = sphere.rotation.y;
    const radius = Number(sphere.userData.levitation ?? 0.025);
    const pieces = plates.map(plate => {
        const position = plate.position.clone();
        return { plate, position, direction: position.clone().normalize() };
    });
    const emission = new Map();
    core.traverse(node => {
        if (!node.isMesh) return;
        for (const material of [node.material].flat()) {
            if (material.emissive) emission.set(material, material.emissiveIntensity);
        }
    });

    return (progress, time) => {
        const idle = 1 - progress;
        sphere.position.y = start.y + Math.sin(time * 0.85) * radius * idle;
        sphere.rotation.y = yaw + Math.sin(time * 0.42) * 0.025 * idle;
        for (const { plate, position, direction } of pieces) {
            plate.position.copy(position).addScaledVector(direction, progress * (plate.userData.separation ?? 0.1));
        }
        const energy = 1 + progress * 0.55 + Math.sin(time * 1.35) * 0.045 * idle;
        emission.forEach((intensity, material) => { material.emissiveIntensity = intensity * energy; });
        return energy;
    };
}

export function configureLighting(root, scene, environment, mapping) {
    environment.mapping = mapping;
    scene.environment = environment;
    scene.environmentIntensity = 0.85;
    const light = root.getObjectByName('Core_Light');
    const intensity = light?.isLight ? light.intensity : 0;
    return (progress, energy) => {
        scene.environmentIntensity = 0.85 - progress * 0.12;
        if (light?.isLight) light.intensity = intensity * energy;
    };
}
