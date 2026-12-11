import { Mesh, MeshBasicMaterial, PlaneGeometry, Vector3 } from '../vendor/three.module.js';

export const HANDOFF = 0.935;
const artWidth = 960;
const artHeight = 554;
const stageRatio = 1672 / 941;
const eye = [3.75, 2.34, -4.90];
const facePosition = [3.87, 2.59, -10.78];
const screenW = 4.61;
const screenH = 2.66;
const unit = 0.82;
const zFace = 0.106;
const eased = (value, a, b) => {
    const x = Math.max(0, Math.min(1, (value - a) / (b - a)));
    return x * x * (3 - 2 * x);
};

function size(stage) {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const viewWidth = Math.max(width, height * stageRatio);
    return { width, height, viewWidth, viewHeight: viewWidth / stageRatio };
}

export function fittedBounds(stage) {
    const { width, height } = size(stage);
    const desiredHeight = Math.min(height, width * screenH / screenW);
    const desiredWidth = desiredHeight * screenW / screenH;
    return {
        left: (width - desiredWidth) / 2, top: (height - desiredHeight) / 2,
        width: desiredWidth, height: desiredHeight
    };
}

export function installFeature(scene, rig, desktop, layers, stage) {
    const overscan = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({
        color: 0x111315, toneMapped: false
    }));
    overscan.position.z = -0.112;
    overscan.visible = false;
    rig.add(overscan);
    const corner = new Vector3();
    const canvas = stage.querySelector('.tunnel-world');
    let cameraLayout = size(stage);
    const resize = new ResizeObserver(() => { cameraLayout = size(stage); });
    resize.observe(stage);

    function update(p, camera) {
        overscan.visible = p > 0.837;
        if (p <= 0.70) {
            if (canvas.dataset.screenCorners) delete canvas.dataset.screenCorners;
            desktop.visible = true;
            for (let i = 1; i < layers.length; i++) layers[i].material.depthWrite = true;
            return;
        }

        const approach = eased(p, 0.70, 0.75) * 0.30 + eased(p, 0.75, 0.82) * 0.38 + eased(p, 0.82, 0.90) * 0.32;
        const straighten = eased(p, 0.75, 0.82);
        const bezel = eased(p, 0.835, 0.896);
        const flatten = eased(p, 0.82, 0.894);
        const { width, height, viewWidth, viewHeight } = cameraLayout;
        const desiredHeight = Math.min(height, width * screenH / screenW);
        const focalLength = viewHeight / (2 * Math.tan(camera.fov * Math.PI / 360));
        const z = facePosition[2] + zFace * unit + screenH * unit * focalLength / desiredHeight;
        camera.position.set(eye[0] + (facePosition[0] - eye[0]) * approach,
            eye[1] + (facePosition[1] - eye[1]) * approach, eye[2] + (z - eye[2]) * approach);
        camera.rotation.set(0, 0, 0);
        rig.position.set(...facePosition);
        rig.scale.setScalar(unit);
        rig.rotation.set(-0.055 * (1 - straighten), -0.26 * (1 - straighten), 0);
        desktop.visible = bezel < 0.999;
        desktop.scale.set(1 - 0.034 * bezel, 1 - 0.055 * bezel, 1);
        const expand = eased(p, 0.837, 0.90);
        overscan.scale.set(screenW * (0.85 + expand * 2.2), screenH * (0.88 + expand * 2.3), 1);
        for (let i = 0; i < layers.length; i++) {
            layers[i].position.z += (zFace - layers[i].position.z) * flatten;
            if (i > 0) layers[i].material.depthWrite = flatten < 0.999;
        }

        if (p < 0.895) return;
        camera.updateMatrixWorld();
        rig.updateWorldMatrix(true, false);
        const corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => {
            corner.set(x * screenW / 2, y * screenH / 2, zFace);
            corner.applyMatrix4(rig.matrixWorld).project(camera);
            return [(width - viewWidth) / 2 + (1 + corner.x) * viewWidth / 2,
                (height - viewHeight) / 2 + (1 - corner.y) * viewHeight / 2];
        });
        canvas.dataset.screenCorners = JSON.stringify(corners);
    }

    return { update, destroy() { resize.disconnect(); } };
}

export async function mountPortfolio(stage) {
    const home = document.querySelector('.portfolio-home');
    const panel = home.querySelector('.portfolio-panel');
    const artboard = panel.querySelector('.portfolio-artboard');
    const canvas = stage.querySelector('.tunnel-world');
    let progress = 0;
    let lastSize = '';
    stage.append(panel);
    panel.inert = true;
    panel.classList.add('portfolio-overlay');
    await document.fonts.ready;

    const measureType = () => {
        for (const element of artboard.querySelectorAll('[data-baseline]')) {
            element.style.top = (Number(element.dataset.baseline) - element.firstElementChild.offsetTop) + 'px';
        }
    };
    measureType();

    function layout(useProjection = true) {
        const { width, height } = size(stage);
        const key = width + '×' + height;
        const projection = useProjection && lastSize === key && canvas.dataset.screenCorners;
        const fitted = fittedBounds(stage);
        let bounds = fitted;
        if (projection) {
            const corners = JSON.parse(projection);
            const [a, b, , d] = corners;
            if (Math.abs(a[0] - fitted.left) < 0.75 && Math.abs(a[1] - fitted.top) < 0.75) {
                bounds = { left: a[0], top: a[1], width: b[0] - a[0], height: d[1] - a[1] };
            }
        }
        lastSize = key;
        artboard.style.transform = 'translate(' + bounds.left + 'px,' + bounds.top + 'px) scale(' +
            bounds.width / artWidth + ',' + bounds.height / artHeight + ')';
    }
    const observer = new ResizeObserver(() => layout(false));
    observer.observe(stage);
    document.fonts.addEventListener('loadingdone', measureType);
    layout(false);

    return {
        sync(value) {
            const wasLive = progress >= HANDOFF;
            progress = value;
            if (progress >= 0.90 && !wasLive) layout();
            const live = progress >= HANDOFF;
            panel.classList.toggle('is-live', live);
            stage.classList.toggle('has-live-portfolio', live);
            panel.inert = progress < 0.96;
        },
        destroy() {
            observer.disconnect();
            document.fonts.removeEventListener('loadingdone', measureType);
            stage.classList.remove('has-live-portfolio');
            panel.classList.remove('portfolio-overlay', 'is-live');
            panel.inert = false;
            artboard.style.removeProperty('transform');
            artboard.querySelectorAll('[data-baseline]').forEach(element => element.style.removeProperty('top'));
            home.append(panel);
        }
    };
}
