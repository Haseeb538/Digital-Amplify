import {
    AdditiveBlending, CanvasTexture, CatmullRomCurve3, Group, Mesh,
    MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, TubeGeometry, Vector3
} from '../vendor/three.module.js';

const orange = '#ff5a1f';
const clamp = x => Math.max(0, Math.min(1, x));
const ease = (p, a, b) => {
    const x = clamp((p - a) / (b - a));
    return x * x * (3 - 2 * x);
};

function imageTexture(image) {
    const result = new CanvasTexture(image);
    result.colorSpace = SRGBColorSpace;
    return result;
}

function graphics(width, height, draw) {
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    draw(canvas.getContext('2d'), width, height);
    return imageTexture(canvas);
}

function sectionTexture(project, atlas, kind) {
    return graphics(640, 440, (ctx, w, h) => {
        ctx.fillStyle = '#121418';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f5f5f0';
        ctx.font = '700 23px "Poppins", Arial';
        const title = kind === 'social' ? '@vantaform' : kind === 'growth' ? 'Campaign planning' : 'Space in motion';
        ctx.fillText(title, 30, 45);
        ctx.fillStyle = orange;
        ctx.font = '600 14px "Poppins", Arial';
        ctx.fillText(kind === 'social' ? 'INSTAGRAM PROFILE CONCEPT' : kind === 'growth' ? 'VANTA FORM / CONCEPT CAMPAIGN' : 'VANTA FORM / IMMERSIVE INSTALLATION', 30, 73);

        if (kind === 'social') {
            ctx.fillStyle = '#e9e3d8';
            ctx.fillRect(30, 99, 66, 66);
            ctx.fillStyle = '#141414';
            ctx.font = '700 26px "Poppins", Arial';
            ctx.fillText('VF', 45, 141);
            ctx.fillStyle = '#f5f5f0';
            ctx.font = '700 21px "Poppins", Arial';
            ctx.fillText('Vanta Form', 120, 125);
            ctx.font = '500 15px "Poppins", Arial';
            ctx.fillText('Architecture, space and culture', 120, 151);
            for (let i = 0; i < 3; i++) {
                const crop = atlas.width / 2;
                ctx.drawImage(atlas, (i % 2) * crop, (i === 2 ? 1 : 0) * atlas.height / 2,
                    crop, atlas.height / 2, 30 + i * 197, 202, 185, 185);
            }
            return;
        }

        if (kind === 'growth') {
            const points = [[72, 292], [173, 166], [292, 256], [414, 148], [541, 214]];
            ctx.strokeStyle = '#b8552b';
            ctx.lineWidth = 2;
            for (const chain of [[0, 1, 2, 3, 4], [1, 3], [2, 4]]) {
                ctx.beginPath();
                chain.forEach((id, i) => {
                    const [x, y] = points[id];
                    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
                });
                ctx.stroke();
            }
            ctx.font = '500 17px "Poppins", Arial';
            points.forEach(([x, y], i) => {
                ctx.fillStyle = orange;
                ctx.beginPath();
                ctx.arc(x, y, i === 2 ? 10 : 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#f5f5f0';
                ctx.fillText(['Discover', 'Search', 'Audience', 'Social', 'Revisit'][i], x - 21, y + 33);
            });
            ctx.fillStyle = '#a3a6ac';
            ctx.font = '500 15px "Poppins", Arial';
            ctx.fillText('Illustrative audience map', 30, 411);
            return;
        }

        ctx.drawImage(project, 30, 103, w - 60, 286);
        ctx.fillStyle = '#f5f5f0';
        ctx.font = '600 19px "Poppins", Arial';
        ctx.fillText('An architectural study in light and space', 30, 418);
    });
}

function curvedScreen(map, metal) {
    const group = new Group();
    const surface = new PlaneGeometry(3.5, 1.73, 20, 1);
    const vertices = surface.attributes.position;
    for (let i = 0; i < vertices.count; i++) vertices.setZ(i, vertices.getX(i) ** 2 * 0.115);
    surface.computeVertexNormals();
    const screen = new Mesh(surface, new MeshBasicMaterial({ map, toneMapped: false }));
    const backing = new Mesh(surface, metal);
    backing.position.z = -0.045;
    backing.scale.set(1.035, 1.045, 1);
    group.add(backing, screen);
    return group;
}

export function installEcosystem({ scene, stage, sphere, installation, project, atlas, metal, sculptureMetal, rig,
    laptop, phone, boards, sculpture, face, device, ribbon, phaseThreePaths }) {
    const controls = stage.querySelector('.service-worlds');
    const links = [...controls.querySelectorAll('[data-world]')];
    const panel = controls.querySelector('.world-details');
    const label = panel.querySelector('strong');
    const description = panel.querySelector('p');
    let hover = -1;
    let focus = -1;
    let selected = -1;
    let intensity = 0;
    let revision = 0;

    function select() {
        selected = hover >= 0 ? hover : focus;
        revision++;
        const active = links[selected];
        panel.hidden = !active;
        if (active) {
            label.textContent = active.textContent.trim();
            description.textContent = active.dataset.description;
        }
        controls.classList.toggle('has-highlight', Boolean(active));
        links.forEach((link, index) => link.classList.toggle('is-highlighted', index === selected));
    }

    const handlers = links.map((link, index) => {
        const events = {
            pointerenter: event => { if (event.pointerType !== 'touch') { hover = index; select(); } },
            pointerleave: () => { hover = -1; select(); },
            focus: () => { focus = index; select(); },
            blur: () => { focus = -1; select(); }
        };
        Object.entries(events).forEach(([name, listener]) => link.addEventListener(name, listener));
        return events;
    });

    const coreMaterial = new MeshBasicMaterial({
        map: imageTexture(sphere), transparent: true, depthWrite: false, toneMapped: false
    });
    const core = new Mesh(new PlaneGeometry(4.05, 4.05), coreMaterial);
    core.position.set(0, 0.28, -10.75);
    scene.add(core);
    const spill = new Mesh(new PlaneGeometry(5.6, 4.1), new MeshBasicMaterial({
        map: graphics(128, 128, ctx => {
            const glow = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
            glow.addColorStop(0, '#ff652d');
            glow.addColorStop(1, '#ff652d00');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, 128, 128);
        }),
        blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0
    }));
    spill.rotation.x = -Math.PI / 2;
    spill.position.set(0, -2.23, -10.15);
    scene.add(spill);
    const art = sectionTexture(installation, atlas, 'installation');
    const immersive = curvedScreen(art, metal);
    const experimental = device(1.76, 0.98, 0.115, metal, art);
    const social = device(2.26, 1.57, 0.115, metal, sectionTexture(project, atlas, 'social'));
    const campaign = device(2.25, 1.55, 0.115, metal, sectionTexture(project, atlas, 'growth'));
    const accent = face(1.64, 0.96, graphics(520, 310, (ctx, w, h) => {
        ctx.drawImage(project, 0, 0, w, h);
        ctx.fillStyle = '#111315c9';
        ctx.fillRect(0, 0, w * 0.70, h);
        ctx.fillStyle = '#f5f5f0';
        ctx.font = '700 46px "Poppins", Arial';
        ctx.fillText('Form in motion.', 26, 130);
        ctx.fillStyle = orange;
        ctx.font = '600 16px "Poppins", Arial';
        ctx.fillText('VANTA FORM  /  CONCEPT AD', 28, 164);
    }));
    const kinetic = new Mesh(ribbon(), sculptureMetal);
    const kineticSmall = new Mesh(kinetic.geometry, sculptureMetal);
    scene.add(immersive, experimental, social, campaign, accent, kinetic, kineticSmall);

    const positions = [
        new Vector3(-5.65, 2.62, -11.60),
        new Vector3(4.67, 2.80, -11.10),
        new Vector3(-5.25, -0.72, -10.80),
        new Vector3(5.15, -0.66, -10.65),
        new Vector3(0.20, -3.15, -11.30)
    ];
    const markers = positions.map((pos, i) => pos.clone().add(new Vector3(0, i === 4 ? -1.02 : -1.4, 0)));
    const temp = new Vector3();
    const paths = positions.map((pos, i) => {
        const start = core.position.clone();
        const middle = start.clone().lerp(pos, 0.44).add(new Vector3(0, i % 2 ? 0.65 : -0.55, -0.9));
        const curve = new CatmullRomCurve3([start, middle, pos]);
        const geometry = new TubeGeometry(curve, 38, 0.014, 4, false);
        const material = new MeshBasicMaterial({ color: 0xff753a, transparent: true, opacity: 0.44, depthWrite: false });
        const line = new Mesh(geometry, material);
        scene.add(line);
        return line;
    });

    const parts = [
        [immersive, 0, 0, 0.16, 0, 0.24, 1],
        [experimental, 0, 1.12, -0.62, 0.38, 0.46, 0.83],
        [rig, 1, -0.28, 0.13, 0, -0.26, 0.57],
        [laptop, 1, 1.20, -0.53, 0.40, -0.37, 0.54],
        [phone, 1, -1.46, -0.52, 0.53, 0.12, 0.50],
        [boards[0].item, 2, -0.97, 0.72, -0.25, 0.28, 0.76],
        [boards[1].item, 2, -1.05, -0.46, -0.12, 0.22, 0.67],
        [boards[2].item, 2, 1.24, -0.55, 0.46, -0.19, 0.69],
        [social, 2, 0.83, 0.37, 0.34, -0.17, 0.82],
        [sculpture, 3, -0.44, 0.24, 0, -0.22, 1.27],
        [kinetic, 3, 0.80, 0.17, -0.42, -0.59, 0.85],
        [kineticSmall, 3, 0.94, -0.50, 0.42, -0.34, 0.42],
        [campaign, 4, 0.02, 0.29, 0.08, -0.06, 1],
        [boards[3].item, 4, -1.58, 0.18, -0.25, 0.31, 0.73],
        [accent, 4, 1.62, 0.15, -0.32, -0.30, 0.75]
    ];
    const existing = new Set([rig, laptop, phone, sculpture, ...boards.map(({ item }) => item)]);
    const added = [core, spill, immersive, experimental, social, campaign, accent, kinetic, kineticSmall, ...paths];
    added.forEach(item => { item.visible = false; });

    function update(progress, camera) {
        const enabled = progress >= 0.64 && progress <= 0.671;
        if (controls.hidden === enabled) {
            if (!enabled) {
                hover = -1;
                focus = -1;
                intensity = 0;
                select();
            }
            controls.hidden = !enabled;
        }
        if (progress <= 0.50) {
            added.forEach(item => { item.visible = false; });
            return;
        }

        const pullback = ease(progress, 0.50, 0.595);
        const energy = ease(progress, 0.53, 0.56);
        const assemble = ease(progress, 0.55, 0.60);
        const approach = ease(progress, 0.67, 0.70);
        const fadeOthers = ease(progress, 0.671, 0.697);
        intensity += ((enabled && selected >= 0 ? 1 : 0) - intensity) * 0.24;

        camera.position.set(0.24 + pullback * 0.05 + approach * 3.46,
            0.01 + pullback * 0.02 + approach * 2.31, -0.77 + pullback * 5.95 - approach * 10.08);
        camera.rotation.set(0, 0, 0);
        core.visible = energy > 0 && fadeOthers < 0.999;
        core.scale.setScalar(0.76 + energy * 0.24);
        coreMaterial.opacity = energy * (1 - fadeOthers);
        spill.visible = core.visible;
        spill.material.opacity = coreMaterial.opacity * 0.15;
        coreMaterial.color.setScalar(0.85 + energy * 0.15);

        for (const [object, index, x, y, z, yaw, scale] of parts) {
            const destination = positions[index];
            const amount = ease(progress, 0.545 + index * 0.003, 0.589 + index * 0.002);
            const level = selected === index ? 1 + 0.062 * intensity : 1 - 0.085 * intensity;
            if (!existing.has(object)) {
                object.position.set(destination.x + x * 1.45, destination.y + y - 1.1, destination.z + z - 2.2);
                object.rotation.set(0.11, yaw * 0.9, 0.06);
                object.scale.setScalar(0.12);
            }
            const isDisplay = object === rig;
            object.visible = (existing.has(object) || amount > 0) && (isDisplay || fadeOthers < 0.999);
            const spread = isDisplay ? 1 : 1 - fadeOthers * 0.76;
            const finalX = destination.x + x + (isDisplay ? -0.52 * approach : (index < 2 ? 1.5 : -1.0) * fadeOthers);
            const finalY = destination.y + y - (isDisplay ? approach * 0.34 : fadeOthers * 0.56);
            object.position.lerp(temp.set(finalX, finalY, destination.z + z + (isDisplay ? approach * 0.32 : -fadeOthers * 2.1)), amount);
            object.rotation.x += ((isDisplay ? -0.055 : 0.06) - object.rotation.x) * amount;
            object.rotation.y += (yaw - object.rotation.y) * amount;
            object.rotation.z *= 1 - amount;
            object.scale.lerp(temp.setScalar((scale + (isDisplay ? approach * 0.25 : 0)) * level * spread), amount);
        }

        sculpture.rotation.x += assemble * 0.45;
        sculpture.rotation.z -= assemble * 0.48;
        kinetic.rotation.x += assemble * 1.23;
        kineticSmall.rotation.y -= assemble * 1.01;
        kinetic.scale.y *= 0.85 + assemble * 0.27;
        phaseThreePaths.forEach(path => {
            path.material.opacity = 0.5 * (1 - assemble);
            path.visible = assemble < 0.998;
        });
        paths.forEach((path, index) => {
            const reveal = ease(progress, 0.597 + index * 0.003, 0.632 + index * 0.003);
            path.visible = reveal > 0 && fadeOthers < 0.998;
            path.geometry.setDrawRange(0, Math.round(reveal * 38) * 24);
            path.material.opacity = (0.40 + (selected === index ? 0.58 : -0.27) * intensity) * (1 - fadeOthers);
        });

        if (enabled) {
            camera.updateMatrixWorld();
            const aspect = 1672 / 941;
            const width = Math.max(stage.clientWidth, stage.clientHeight * aspect);
            const height = width / aspect;
            markers.forEach((point, i) => {
                temp.copy(point).project(camera);
                const x = (stage.clientWidth - width) / 2 + (temp.x + 1) * width / 2;
                const margin = Math.min(128, stage.clientWidth * 0.18);
                links[i].style.left = Math.max(margin, Math.min(stage.clientWidth - margin, x)) + 'px';
                links[i].style.top = ((stage.clientHeight - height) / 2 + (1 - temp.y) * height / 2) + 'px';
            });
        }
    }

    return {
        update,
        get revision() { return revision; },
        get animating() { return intensity > 0.015 && intensity < 0.985; },
        destroy() {
            controls.hidden = true;
            links.forEach((link, index) => {
                Object.entries(handlers[index]).forEach(([name, listener]) => link.removeEventListener(name, listener));
            });
        }
    };
}
