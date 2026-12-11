import {
    AmbientLight, BufferGeometry, CanvasTexture, Color, DirectionalLight, EquirectangularReflectionMapping,
    Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera,
    Points, PointsMaterial, Scene, SphereGeometry, SRGBColorSpace, Vector3, WebGLRenderer
} from '../vendor/three.module.js';

const clamp = (value, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, value));
const TAU = Math.PI * 2;

function braid() {
    const positions = [], indices = [];
    for (let ribbon = 0; ribbon < 3; ribbon++) {
        const offset = positions.length / 3;
        const phase = ribbon * TAU / 3;
        const center = t => {
            const r = 1.26 + Math.cos(t * 3 + phase) * .32;
            return new Vector3(Math.cos(t + phase) * r, Math.sin(t + phase) * r, Math.sin(t * 3 + phase) * .52);
        };
        for (let row = 0; row <= 96; row++) {
            const t = row * TAU / 96;
            const origin = center(t);
            const tangent = center(t + .01).sub(center(t - .01)).normalize();
            const normal = new Vector3(0, 0, 1).cross(tangent).normalize();
            const binormal = tangent.clone().cross(normal);
            const turn = t * 1.5 + phase;
            const broad = normal.clone().multiplyScalar(Math.cos(turn)).addScaledVector(binormal, Math.sin(turn));
            const narrow = tangent.clone().cross(broad);
            for (let col = 0; col <= 8; col++) {
                const theta = col * TAU / 8;
                const point = origin.clone().addScaledVector(broad, Math.cos(theta) * .24).addScaledVector(narrow, Math.sin(theta) * .084);
                positions.push(point.x, point.y, point.z);
                if (row < 96 && col < 8) {
                    const i = offset + row * 9 + col;
                    indices.push(i, i + 1, i + 9, i + 1, i + 10, i + 9);
                }
            }
        }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
}

function reflection() {
    const sheet = Object.assign(document.createElement('canvas'), { width: 128, height: 64 });
    const ctx = sheet.getContext('2d');
    ctx.fillStyle = '#40424c'; ctx.fillRect(0, 0, 128, 64);
    for (const [x, y, w, h, color] of [[6, 9, 28, 7, '#ffffff'], [47, 26, 24, 11, '#e3e9ff'], [88, 12, 24, 22, '#8a94a7'], [103, 43, 25, 7, '#e6b48f']]) {
        ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
    }
    const texture = new CanvasTexture(sheet);
    texture.mapping = EquirectangularReflectionMapping;
    texture.colorSpace = SRGBColorSpace;
    return texture;
}

export function mountExperience(page) {
    const view = page.querySelector('[data-lab-view]');
    const canvas = view.querySelector('canvas');
    const controls = page.querySelector('[data-lab-controls]');
    const fallback = page.querySelector('[data-lab-fallback]');
    const stages = [...page.querySelectorAll('[data-experience-stage]')];
    const context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!context) return;

    const renderer = new WebGLRenderer({ canvas, context, antialias: false });
    const scene = new Scene();
    scene.background = new Color(0x111113);
    scene.environment = reflection();
    const camera = new PerspectiveCamera(39, 1.6, .1, 36);
    const group = new Group();
    scene.add(group, new AmbientLight(0x7c879b, .48));
    const key = new DirectionalLight(0xff7137, 4.1);
    key.position.set(3, -1, 4);
    const rim = new DirectionalLight(0xc2d3ff, 2.4);
    rim.position.set(-4, 3, -2);
    scene.add(key, rim);

    const geometry = braid();
    const orbGeometry = new SphereGeometry(1.18, 42, 28);
    const base = geometry.attributes.position;
    const mobile = matchMedia('(max-width: 740px)').matches;
    const count = mobile ? 720 : 1350;
    const spread = new Float32Array(count * 3);
    const start = new Float32Array(count * 3);
    const buffer = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const j = (i * 61) % base.count;
        const k = i * 3;
        start[k] = base.getX(j); start[k + 1] = base.getY(j); start[k + 2] = base.getZ(j);
        const y = 1 - 2 * (i + .5) / count;
        const r = (1.25 + .43 * ((i * 53) % 91) / 91);
        const ring = Math.sqrt(1 - y * y);
        const a = i * 2.399963;
        spread[k] = r * ring * Math.cos(a); spread[k + 1] = r * y; spread[k + 2] = r * ring * Math.sin(a);
    }
    buffer.set(start);
    const particlesGeometry = new BufferGeometry();
    particlesGeometry.setAttribute('position', new Float32BufferAttribute(buffer, 3));
    particlesGeometry.boundingSphere = null;

    const common = { metalness: .97, roughness: .17, color: 0xc9cbd4, transparent: true };
    const metal = new MeshStandardMaterial(common);
    const orbMetal = new MeshStandardMaterial(common);
    const wireMaterial = new MeshBasicMaterial({ color: 0xff7841, wireframe: true, transparent: true, depthWrite: false });
    const pointMaterial = new PointsMaterial({ color: 0xffa17e, size: .025, transparent: true, depthWrite: false });
    const sculpture = new Mesh(geometry, metal), orb = new Mesh(orbGeometry, orbMetal);
    const wire = new Mesh(geometry, wireMaterial), particles = new Points(particlesGeometry, pointMaterial);
    particles.frustumCulled = false;
    group.add(sculpture, orb, wire, particles);

    const form = controls.querySelector('[data-lab-form]'), material = controls.querySelector('[data-lab-material]');
    const lighting = controls.querySelector('[data-lab-light]'), zoom = controls.querySelector('[data-lab-zoom]');
    const speed = controls.querySelector('[data-lab-speed]'), play = controls.querySelector('[data-lab-play]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const fabric = { chrome: [0xc9cbd4, .17], titanium: [0xa7a7ae, .4], orange: [0xff5a1f, .25] };
    const lamps = { warm: [0xff7137, 0xc2d3ff], blue: [0x679aff, 0xabc9ff], neutral: [0xf5f5f0, 0xf2e8dc] };
    let playing = !motion.matches, spin = 0, rx = .21, ry = -.31, drag;
    let frame = 0, last = 0, target = null, disposed = false, resolution = mobile ? .9 : 1.13;
    let from = 0, orbMix = 0, particleMix = 0, size = '', slow = 0;
    const visibility = new Map();
    const targets = [view, ...stages];

    function update(fromFrame, storytelling) {
        const config = fabric[storytelling ? 'chrome' : material.value];
        const colors = lamps[storytelling ? 'warm' : lighting.value];
        for (const surface of [metal, orbMetal]) {
            surface.color.setHex(config[0]); surface.roughness = config[1];
        }
        key.color.setHex(colors[0]); rim.color.setHex(colors[1]);
        pointMaterial.color.setHex(lighting.value === 'blue' && !storytelling ? 0x8eb6ff : 0xffa17e);

        let wireMix = 0;
        if (storytelling) {
            const index = Number(target.dataset.experienceStage);
            const relative = clamp((innerHeight * .78 - target.getBoundingClientRect().top) / (innerHeight * .48));
            const chapter = index + relative;
            wireMix = 1 - clamp((chapter - .7) / 1.15);
            orbMix = particleMix = 0;
            group.rotation.set(.10 + chapter * .11, -.37 + chapter * .38, -.18);
            camera.position.set(0, .08, 6.3 - chapter * .20);
        } else {
            const blend = motion.matches ? 1 : 1 - Math.exp(-fromFrame / 95);
            orbMix += ((form.value === 'orb' ? 1 : 0) - orbMix) * blend;
            particleMix += ((form.value === 'particles' ? 1 : 0) - particleMix) * blend;
            if (playing) spin += fromFrame * .00026 * Number(speed.value);
            group.rotation.set(rx, ry + spin, -.18);
            camera.position.set(0, .08, 5.85 / Number(zoom.value));
        }
        const metalOpacity = Math.max(0, 1 - Math.max(wireMix, orbMix, particleMix));
        const show = (object, amount) => {
            object.visible = amount > .012;
            object.material.opacity = amount;
        };
        show(sculpture, metalOpacity);
        show(orb, orbMix);
        show(wire, wireMix);
        show(particles, particleMix);
        orb.scale.setScalar(.8 + orbMix * .2);
        if (particles.visible && Math.abs(from - particleMix) > .001) {
            from = particleMix;
            const points = particlesGeometry.attributes.position.array;
            for (let i = 0; i < points.length; i++) points[i] = start[i] + (spread[i] - start[i]) * from;
            particlesGeometry.attributes.position.needsUpdate = true;
        }
    }

    function refresh() {
        if (!frame && !disposed && target && !document.hidden) frame = requestAnimationFrame(render);
    }

    function render(now) {
        frame = 0;
        if (!target || disposed || document.hidden) return;
        const dt = last ? clamp(now - last, 0, 45) : 16.7;
        const storytelling = target !== view;
        if (last) slow = now - last > 26 ? slow + 1 : Math.max(0, slow - .25);
        last = now;
        if (slow >= 13 && resolution > .75) { resolution = Math.max(.75, Math.min(devicePixelRatio, resolution) - .14); slow = 0; }
        if (canvas.parentElement !== target) target.append(canvas);
        const w = Math.round(target.clientWidth * Math.min(devicePixelRatio, resolution));
        const h = Math.round(target.clientHeight * Math.min(devicePixelRatio, resolution));
        if (!(w && h)) return;
        const keySize = w + 'x' + h;
        if (size !== keySize) { size = keySize; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
        update(dt, storytelling);
        renderer.render(scene, camera);
        canvas.hidden = false;
        if (!storytelling && (playing || Math.abs(orbMix - Number(form.value === 'orb')) > .012
            || Math.abs(particleMix - Number(form.value === 'particles')) > .012)) refresh();
        else last = 0;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => visibility.set(entry.target, entry.intersectionRatio));
        const next = (visibility.get(view) ?? 0) > .17 ? view :
            !motion.matches && stages.find(stage => (visibility.get(stage) ?? 0) > .29);
        if (next !== target) { target = next; last = 0; if (!target) canvas.hidden = true; }
        refresh();
    }, { threshold: [0, .18, .3, .6] });

    function toggle(value) {
        playing = value;
        play.textContent = value ? 'Pause rotation' : 'Play rotation';
        refresh();
    }
    controls.addEventListener('input', refresh);
    play.addEventListener('click', () => toggle(!playing));
    controls.querySelector('[data-lab-reset]').addEventListener('click', () => {
        form.value = 'sculpture'; material.value = 'chrome'; lighting.value = 'warm';
        zoom.value = 1; speed.value = 1; spin = 0; rx = .21; ry = -.31;
        toggle(!motion.matches);
    });
    view.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
        view.setPointerCapture(event.pointerId);
    });
    view.addEventListener('pointermove', event => {
        if (drag?.id !== event.pointerId) return;
        ry += (event.clientX - drag.x) * .012;
        if (event.pointerType !== 'touch') rx = clamp(rx + (event.clientY - drag.y) * .009, -1.4, 1.4);
        drag.x = event.clientX; drag.y = event.clientY;
        refresh();
    });
    const release = event => { if (event.pointerId === drag?.id) drag = null; };
    view.addEventListener('pointerup', release);
    view.addEventListener('pointercancel', release);
    view.addEventListener('keydown', event => {
        const delta = { ArrowLeft: [0, -.12], ArrowRight: [0, .12], ArrowUp: [-.12, 0], ArrowDown: [.12, 0] }[event.key];
        if (!delta || disposed) return;
        event.preventDefault();
        rx = clamp(rx + delta[0], -1.4, 1.4); ry += delta[1]; refresh();
    });
    const resize = new ResizeObserver(refresh);
    for (const item of targets) { observer.observe(item); resize.observe(item); }
    window.addEventListener('scroll', refresh, { passive: true });
    document.addEventListener('visibilitychange', refresh);
    motion.addEventListener('change', () => toggle(!motion.matches));
    canvas.addEventListener('webglcontextlost', () => {
        disposed = true;
        cancelAnimationFrame(frame);
        observer.disconnect(); resize.disconnect();
        window.removeEventListener('scroll', refresh);
        document.removeEventListener('visibilitychange', refresh);
        canvas.hidden = true; controls.hidden = true; fallback.hidden = false;
        view.classList.remove('exp-live');
    }, { once: true });

    // Upload the small geometry and compile all material variants before section entry.
    camera.position.z = 6;
    renderer.setSize(32, 32, false);
    orb.visible = wire.visible = particles.visible = true;
    renderer.render(scene, camera);
    controls.hidden = false;
    fallback.hidden = true;
    view.classList.add('exp-live');
    toggle(!motion.matches);
}