import { installFeature } from './feature.js';
import { installEcosystem } from './ecosystem.js';
import {
    AmbientLight, CanvasTexture, Color, DirectionalLight, ExtrudeGeometry, Group, Line,
    LineBasicMaterial, BufferGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial,
    PlaneGeometry, Scene, Shape, SRGBColorSpace, Texture, Vector3, CatmullRomCurve3, TubeGeometry
} from '../vendor/three.module.js';

const clamp = x => Math.max(0, Math.min(1, x));
const windowed = (p, a, b) => {
    const x = clamp((p - a) / (b - a));
    return x * x * (3 - 2 * x);
};
const orange = '#ff5a1f';
const paper = '#f5f5f0';

function texture(image) {
    const result = new Texture(image);
    result.colorSpace = SRGBColorSpace;
    result.needsUpdate = true;
    return result;
}

function graphic(w, h, paint) {
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
    canvas.hidden = true;
    paint(canvas.getContext('2d'), w, h);
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    return result;
}

function artwork(image, w, h, layer, content) {
    const mobile = w < h;
    const labelX = mobile ? 31 : 54;
    const labelY = mobile ? 0.44 * h : 0.52 * h;
    const show = section => layer === 'all' || layer === section;
    return graphic(w, h, ctx => {
        if (show('structure')) {
            ctx.fillStyle = '#111315';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#262728';
            ctx.fillRect(0, h - 45, w, 1);
        }
        if (show('image')) {
            const y = mobile ? 63 : 55;
            const imageH = h - y - 45;
            const scale = Math.max(w / image.width, imageH / image.height);
            const size = [image.width * scale, image.height * scale];
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, y, w, imageH);
            ctx.clip();
            ctx.drawImage(image, (w - size[0]) * 0.65, y + (imageH - size[1]) / 2, ...size);
            const shade = ctx.createLinearGradient(0, y, mobile ? w * 0.9 : w * 0.75, y + imageH);
            shade.addColorStop(0, '#08090bee');
            shade.addColorStop(0.65, '#08090b35');
            shade.addColorStop(1, '#08090b05');
            ctx.fillStyle = shade;
            ctx.fillRect(0, y, w, imageH);
            ctx.restore();
        }
        if (show('type')) {
            ctx.fillStyle = orange;
            ctx.font = '600 14px "Poppins", Arial';
            ctx.fillText(content.eyebrow, labelX, labelY - 24);
            ctx.fillStyle = paper;
            ctx.font = '700 ' + (mobile ? 48 : 78) + 'px "Poppins", Arial';
            ctx.fillText(content.headline_first, labelX, labelY + 42);
            ctx.fillText(content.headline_second, labelX, labelY + (mobile ? 92 : 118));
        }
        if (show('navigation')) {
            ctx.fillStyle = paper;
            ctx.font = '700 19px "Poppins", Arial';
            ctx.fillText(content.name, labelX, 34);
            ctx.font = '500 14px "Poppins", Arial';
            ctx.textAlign = 'right';
            ctx.fillText(mobile ? 'Menu  +' : content.nav.join('     '), w - labelX, 34);
            ctx.textAlign = 'left';
            ctx.fillText(content.index, labelX, h - 16);
        }
        if (show('component')) {
            const y = labelY + (mobile ? 120 : 153);
            ctx.fillStyle = orange;
            ctx.fillRect(labelX, y, 134, 31);
            ctx.fillStyle = '#14110e';
            ctx.font = '700 13px "Poppins", Arial';
            ctx.fillText(content.action, labelX + 11, y + 20);
        }
    });
}

const quad = new PlaneGeometry(1, 1);

function face(w, h, map, transparent = false) {
    const panel = new Mesh(quad, new MeshBasicMaterial({
        map, transparent, alphaTest: transparent ? 0.03 : 0, toneMapped: false
    }));
    panel.scale.set(w, h, 1);
    return panel;
}

function shell(w, h, d, material, bevel = 0.035) {
    const x = w / 2 - bevel;
    const y = h / 2 - bevel;
    const shape = new Shape();
    shape.moveTo(-x, -y);
    shape.lineTo(x, -y);
    shape.lineTo(x, y);
    shape.lineTo(-x, y);
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, {
        depth: d - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
        bevelSegments: 2, steps: 1, curveSegments: 1
    });
    geometry.translate(0, 0, -d / 2 + bevel);
    return new Mesh(geometry, material);
}

function device(w, h, d, metal, map) {
    const group = new Group();
    group.add(shell(w, h, d, metal, Math.min(0.035, d * 0.24)));
    const image = face(w - 0.12, h - 0.12, map);
    image.position.z = d / 2 + 0.002;
    group.add(image);
    return group;
}

function ribbon() {
    const points = [];
    for (let i = 0; i <= 56; i++) {
        const phase = i / 56 * Math.PI * 2;
        points.push(new Vector3(
            Math.cos(phase) * (0.65 + Math.cos(phase * 3) * 0.22),
            Math.sin(phase) * 0.45,
            Math.sin(phase * 3) * 0.30
        ));
    }
    points.pop();
    return new TubeGeometry(new CatmullRomCurve3(points, true), 72, 0.075, 8, true);
}

function artTexture(atlas, column, row) {
    return graphic(512, 288, ctx => {
        ctx.drawImage(atlas, column * atlas.width / 2, row * atlas.height / 2,
            atlas.width / 2, atlas.height / 2, 0, 0, 512, 288);
    });
}

export function createGallery(chamber, project, atlas, stage) {
    let ecosystem;
    const content = JSON.parse(document.getElementById('feature-project-data').textContent);
    const scene = new Scene();
    scene.background = texture(chamber);
    const key = new DirectionalLight(0xdbe4ef, 3.95);
    key.position.set(-2, 5, 3);
    const rim = new DirectionalLight(0xff712e, 3.1);
    rim.position.set(4, -1, -3);
    scene.add(key, rim, new AmbientLight(0xa6b5c8, 1.1));

    const metal = new MeshStandardMaterial({ color: 0x59616b, roughness: 0.37, metalness: 0.58 });
    const boardMetal = new MeshStandardMaterial({ color: 0x262524, roughness: 0.64, metalness: 0.27 });
    const sculptureMetal = new MeshStandardMaterial({ color: 0x9b9185, roughness: 0.31, metalness: 0.66 });
    const rig = new Group();
    scene.add(rig);
    const desktop = shell(4.75, 2.80, 0.17, metal);
    rig.add(desktop);
    const layers = ['structure', 'image', 'type', 'navigation', 'component'].map((name, index) => {
        const layer = face(4.61, 2.66, artwork(project, 960, 554, name, content), index > 0);
        layer.renderOrder = index + 1;
        rig.add(layer);
        return layer;
    });

    const laptop = device(2.68, 1.72, 0.125, metal, artwork(project, 960, 600, 'all', content));
    const deck = shell(2.72, 1.78, 0.08, metal, 0.018);
    deck.rotation.x = -Math.PI / 2;
    deck.position.set(0, -0.87, 0.83);
    laptop.add(deck);
    const keys = face(2.30, 0.9, graphic(540, 210, ctx => {
        ctx.fillStyle = '#111317';
        ctx.fillRect(0, 0, 540, 210);
        ctx.fillStyle = '#50545a';
        for (let r = 0; r < 5; r++) {
            for (let k = 0; k < 14; k++) ctx.fillRect(12 + k * 37, 10 + r * 40, 29, 28);
        }
    }));
    keys.rotation.x = -Math.PI / 2;
    keys.position.set(0, -0.824, 0.55);
    laptop.add(keys);
    const phone = device(1.03, 1.98, 0.145, metal, artwork(project, 420, 812, 'all', content));
    scene.add(laptop, phone);

    const boards = [
        [0, 0, 1.88, 1.06, 0.11, -2.75, 1.52, -10.7, -0.22],
        [1, 0, 1.94, 1.09, 0.11, -2.18, 0.18, -9.7, 0.20],
        [0, 1, 1.78, 1.00, 0.30, 0.94, -2.00, -9.15, -0.17],
        [1, 1, 1.89, 1.06, 0.11, 4.78, 1.35, -11.0, -0.26]
    ].map(([column, row, w, h, d, x, y, z, yaw]) => {
        const item = device(w, h, d, boardMetal, artTexture(atlas, column, row));
        scene.add(item);
        return { item, x, y, z, yaw };
    });
    const sculpture = new Mesh(ribbon(), sculptureMetal);
    scene.add(sculpture);

    const paths = [
        [[-2.8, 0.8, -10.7], [-1.85, 0.55, -10.2], [-0.25, -0.07, -9.7]],
        [[0.95, -1.88, -9.2], [2.45, -1.60, -10.4], [4.33, 0.8, -11.0]]
    ].map(vertices => {
        const curve = new CatmullRomCurve3(vertices.map(p => new Vector3(...p)));
        const geometry = new BufferGeometry().setFromPoints(curve.getPoints(42));
        const path = new Line(geometry, new LineBasicMaterial({ color: new Color(0xff702f), transparent: true, opacity: 0.5 }));
        scene.add(path);
        return path;
    });

    const feature = installFeature(scene, rig, desktop, layers, stage);
    function update(p, camera) {
        const entrance = windowed(p, 0.323, 0.343);
        const assembly = windowed(p, 0.33, 0.37);
        const pullback = windowed(p, 0.46, 0.50);
        rig.visible = entrance > 0;
        rig.scale.setScalar(0.79 + entrance * 0.21);
        rig.position.set(1.28 + (1 - entrance) * 0.35, 0.65 + entrance * 0.36, -10.2);
        rig.rotation.set(-0.055, -0.20 - (1 - assembly) * 0.17, -0.025);
        desktop.scale.setScalar(0.9 + assembly * 0.1);
        desktop.position.set(0, -0.19 * (1 - assembly), -0.63 * (1 - assembly));
        layers.forEach((plane, index) => {
            const settle = windowed(p, 0.335 + index * 0.0022, 0.362 + index * 0.002);
            const spread = 1 - settle;
            plane.position.set((index - 2) * 0.37 * spread,
                (index % 2 ? 0.32 : -0.19) * index * spread, 0.09 + index * (0.31 * spread + 0.004));
            plane.rotation.y = (index - 2) * 0.065 * spread;
            plane.rotation.z = (index - 2) * 0.027 * spread;
        });

        function enter(item, amount, x, y, z, yaw) {
            item.visible = amount > 0;
            item.scale.setScalar(0.67 + amount * 0.33);
            item.position.set(x + (x < 0 ? -1 : 1) * (1 - amount) * 1.5,
                y - (1 - amount) * 1.5, z - (1 - amount) * 3);
            item.rotation.set(0.04, yaw - (1 - amount) * 0.32, 0.04 * (1 - amount));
        }
        enter(laptop, windowed(p, 0.365, 0.405), 3.50, -0.57, -9.55, -0.36);
        enter(phone, windowed(p, 0.383, 0.415), -0.42, -0.94, -8.8, 0.18);
        boards.forEach(({ item, x, y, z, yaw }, index) => {
            enter(item, windowed(p, 0.408 + index * 0.008, 0.435 + index * 0.008), x, y, z, yaw);
        });
        const sculptureIn = windowed(p, 0.437, 0.463);
        enter(sculpture, sculptureIn, 1.47, -0.87, -8.85, -0.20 + pullback * 0.56);
        sculpture.rotation.x = 0.30 + pullback * 0.24;
        paths.forEach((path, i) => {
            const glow = windowed(p, 0.465 + i * 0.008, 0.497);
            path.material.opacity = 0.5;
            path.visible = glow > 0;
            path.geometry.setDrawRange(0, Math.round(43 * glow));
        });
        camera.position.set(-0.29 * entrance + 0.53 * pullback, -0.16 * entrance + 0.17 * pullback,
            0.98 * assembly - 1.75 * pullback);
        camera.rotation.set(0, 0, 0);
        ecosystem?.update(p, camera);
        feature.update(p, camera);
    }

    return {
        scene,
        update,
        enableEcosystem(sphere, installation) {
            ecosystem = installEcosystem({ scene, stage, sphere, installation, project, atlas, metal, sculptureMetal,
                rig, laptop, phone, boards, sculpture, face, device, ribbon, phaseThreePaths: paths });
        },
        get interactionRevision() { return ecosystem?.revision ?? 0; },
        get interactionAnimating() { return ecosystem?.animating ?? false; },
        destroy() {
            ecosystem?.destroy();
            feature.destroy();
            const resources = new Set([scene.background]);
            scene.traverse(node => {
                if (!node.geometry) return;
                if (node.geometry !== quad) resources.add(node.geometry);
                resources.add(node.material);
                if (node.material.map) resources.add(node.material.map);
            });
            resources.forEach(resource => resource.dispose());
        }
    };
}
