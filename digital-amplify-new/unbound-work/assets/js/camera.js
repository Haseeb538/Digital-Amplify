import { PerspectiveCamera, Quaternion } from '../vendor/three.module.js';

export function createCamera(root) {
    const opening = root.getObjectByName('Camera_Opening');
    const departure = root.getObjectByName('Camera_Departure');
    if (!opening?.isPerspectiveCamera || !departure?.isPerspectiveCamera) {
        throw new Error('Two perspective camera poses are required.');
    }
    const camera = new PerspectiveCamera(opening.fov, 1, opening.near, opening.far);
    const from = opening.getWorldPosition(camera.position.clone());
    const to = departure.getWorldPosition(camera.position.clone());
    const first = opening.getWorldQuaternion(new Quaternion());
    const last = departure.getWorldQuaternion(new Quaternion());

    return {
        camera,
        update(progress, pointer) {
            camera.position.lerpVectors(from, to, progress);
            camera.quaternion.slerpQuaternions(first, last, progress);
            camera.rotateY(pointer.x * 0.018 * (1 - progress));
            camera.rotateX(pointer.y * 0.012 * (1 - progress));
            camera.fov = opening.fov + (departure.fov - opening.fov) * progress;
            camera.updateProjectionMatrix();
        }
    };
}
