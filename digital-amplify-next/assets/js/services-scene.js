import {
    AmbientLight, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CubeTexture, DirectionalLight,
    ExtrudeGeometry, Group, Line, LineBasicMaterial, Mesh, MeshBasicMaterial, MeshPhongMaterial,
    PerspectiveCamera, PlaneGeometry, Scene, Shape, SRGBColorSpace, Texture,
    TubeGeometry, Vector3, WebGLRenderer
} from '../vendor/three.module.js';

const W = 1672, H = 941, aspect = W / H;
const clamp = x => Math.max(0, Math.min(1, x));
const ease = (p, a, b) => {
    const t = clamp((p - a) / (b - a));
    return t * t * (3 - 2 * t);
};
const silhouettes = [
    [[578,186,273,417], 'M 0 190 Q 4 91 48 43 Q 85 5 153 9 L 213 5 Q 246 5 254 44 L 263 88 L 238 125 L 211 183 L 211 262 L 228 315 L 259 338 Q 258 388 230 409 L 142 411 Q 27 407 4 250 L 0 214 L 111 204 L 111 192 Z'],
    [[781,217,306,363], 'M 0 180 Q 0 73 57 60 L 88 29 Q 112 1 154 2 L 248 7 Q 270 10 285 56 L 303 114 L 303 218 L 281 298 Q 264 345 225 350 L 127 357 Q 49 356 17 292 Q 0 260 0 180 Z'],
    [[1042,222,212,348], 'M 12 48 Q 37 2 76 2 L 117 1 Q 168 7 195 61 Q 210 102 209 180 Q 208 267 180 308 Q 161 340 115 344 Q 51 348 25 300 L 5 261 L 8 234 L 22 204 L 31 163 L 27 105 Z'],
    [[1221,217,204,360], 'M 10 61 Q 30 4 84 3 L 122 3 Q 194 21 200 109 L 200 231 Q 186 318 141 343 L 89 354 Q 38 356 8 298 L 3 272 Q 32 229 35 164 Q 35 111 10 61 Z'],
    [[1391,187,250,411], 'M 1 76 Q 19 6 53 4 L 139 7 Q 202 13 225 75 Q 243 128 247 195 L 156 218 L 246 215 Q 237 312 204 365 Q 181 402 144 407 L 60 407 Q 20 408 2 354 L 13 294 Q 35 258 35 186 Q 35 109 1 76 Z'],
];

function load(url) {
    const image = new Image();
    image.src = url;
    return image.decode().then(() => image);
}

function artTexture(image) {
    const texture = new Texture(image);
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
}

function canvasArt(w, h, paint) {
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
    paint(canvas.getContext('2d'), w, h);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
}

function makeHero(original, clean) {
    const scene = new Scene();
    const camera = new PerspectiveCamera(44, aspect, .1, 40);
    scene.background = artTexture(clean);
    const depth = 7.5;
    const height = depth * Math.tan(22 * Math.PI / 180) * 2;
    const width = height * aspect;
    const axis = new Group();
    scene.add(axis);
    const parts = silhouettes.map(([[x, y, w, h], path], i) => {
        const texture = canvasArt(w, h, ctx => {
            ctx.clip(new Path2D(path));
            ctx.drawImage(original, -x, -y, W, H);
        });
        const d = 1 + i * 0.001;
        const object = new Mesh(new PlaneGeometry(w / W * width * d, h / H * height * d),
            new MeshBasicMaterial({ map: texture, transparent: true, alphaTest: .08, depthWrite: false }));
        const home = new Vector3(((x + w / 2) / W - .5) * width * d, (.5 - (y + h / 2) / H) * height * d, -depth * d);
        object.renderOrder = i === 1 ? 8 : i + 1;
        axis.add(object);
        return { object, home };
    });
    const ends = parts.map(({ home }) => home.clone());
    const wire = new Line(new BufferGeometry().setFromPoints(ends), new LineBasicMaterial({ color: 0xff652e, transparent: true, opacity: 0, depthWrite: false }));
    wire.renderOrder = 0;
    scene.add(wire);
    return { scene, camera, update(p) {
        const pull = ease(p, 0.16, 0.95);
        camera.position.set(pull * 1.54, -pull * 0.05, -pull * 0.84);
        parts.forEach(({ object, home }, i) => {
            object.position.copy(home);
            object.position.x += (i - 2) * pull * .24;
            object.position.y += [0.17, -0.35, 0.28, -0.22, 0.20][i] * pull;
            object.position.z += pull * [0.35, .12, -.05, -.16, -.27][i];
            object.rotation.y = (i - 2) * pull * .047;
            wire.geometry.attributes.position.setXYZ(i, object.position.x, object.position.y, object.position.z - .08);
        });
        wire.geometry.attributes.position.needsUpdate = true;
        wire.material.opacity = .68 * ease(p, .44, .84);
    } };
}

function makeReflector() {
    const faces = ['#bf602b', '#cdd3e0', '#f5eada', '#5e361d', '#9ba5be', '#323138'];
    const images = faces.map(color => {
        const panel = Object.assign(document.createElement('canvas'), { width: 32, height: 32 });
        const ctx = panel.getContext('2d');
        ctx.fillStyle = '#202024';
        ctx.fillRect(0, 0, 32, 32);
        const gradient = ctx.createLinearGradient(0, 0, 26, 30);
        gradient.addColorStop(0, color);
        gradient.addColorStop(.56, color);
        gradient.addColorStop(1, '#303035');
        ctx.fillStyle = gradient;
        ctx.fillRect(3, 4, 24, 19);
        return panel;
    });
    const texture = new CubeTexture(images);
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
}

function setLights(scene) {
    const light = new DirectionalLight(0xffad7a, 1.05);
    light.position.set(4, 2, 5);
    scene.add(light, new AmbientLight(0x9cabc9, .62));
}
function body(w, h, d, material) {
    const r = Math.min(d * .22, .041);
    const shape = new Shape();
    const x = w / 2 - r, y = h / 2 - r;
    shape.moveTo(-x, -y); shape.lineTo(x, -y); shape.lineTo(x, y); shape.lineTo(-x, y); shape.closePath();
    const geometry = new ExtrudeGeometry(shape, { depth: d - 2 * r, bevelThickness: r, bevelSize: r, bevelSegments: 2, steps: 1 });
    geometry.translate(0, 0, -d / 2 + r);
    return new Mesh(geometry, material);
}

function screenImage(image, phone, mode) {
    return canvasArt(phone ? 300 : 640, phone ? 560 : 365, (ctx, w, h) => {
        if (mode !== 'type') {
            ctx.fillStyle = '#17191c'; ctx.fillRect(0, 0, w, h);
            ctx.drawImage(image, 0, h * .17, w, h * .83);
            ctx.fillStyle = '#08080872'; ctx.fillRect(0, 0, w, h);
        }
        if (mode !== 'image') {
            ctx.fillStyle = '#f5f5f0'; ctx.font = '600 20px Poppins, Arial';
            ctx.fillText('F O R M A', 22, 36);
            ctx.font = '700 ' + (phone ? 36 : 49) + 'px Poppins, Arial';
            ctx.fillText('Architecture', 22, h * .55);
            ctx.fillText('in motion.', 22, h * .69);
            ctx.fillStyle = '#ff5a1f'; ctx.fillRect(23, h * .78, 28, 3);
        }
    });
}

function makeDevices(scene, image, metal) {
    const devices = [
        [4.25, 2.36, .15, .12, .47, -.32, -.16],
        [2.76, 1.64, .12, -1.81, -.78, .30, .25],
        [.89, 1.66, .12, 2.03, -.58, .79, -.19]
    ].map(([w, h, d, x, y, z, yaw], i) => {
        const rig = new Group();
        rig.add(body(w, h, d, metal));
        const planes = ['image', 'type'].map(mode => {
            const plane = new Mesh(new PlaneGeometry(w - .13, h - .13),
                new MeshBasicMaterial({ map: screenImage(image, i === 2, mode), transparent: mode === 'type', alphaTest: .035, depthWrite: mode !== 'type' }));
            rig.add(plane);
            return plane;
        });
        if (i === 0) {
            const foot = body(.84, .65, .13, metal); foot.position.set(0, -1.45, -.22); rig.add(foot);
        }
        if (i === 1) {
            const deck = body(w, 1.38, .095, metal); deck.rotation.x = -Math.PI / 2; deck.position.set(0, -h / 2, .62); rig.add(deck);
            const keyMap = canvasArt(320, 154, ctx => {
                ctx.fillStyle = '#1b1b20'; ctx.fillRect(0, 0, 320, 154); ctx.fillStyle = '#45454b';
                for (let j = 0; j < 56; j++) ctx.fillRect(6 + j % 14 * 22, 8 + Math.floor(j / 14) * 28, 17, 21);
            });
            const keys = new Mesh(new PlaneGeometry(2.42, .84), new MeshBasicMaterial({ map: keyMap }));
            keys.rotation.x = -Math.PI / 2; keys.position.set(0, -h / 2 + .053, .54); rig.add(keys);
        }
        scene.add(rig);
        return { rig, planes, x, y, z, yaw, d };
    });
    return p => devices.forEach(({ rig, planes, x, y, z, yaw, d }, i) => {
        const a = ease(p, .08 + i * .08, .74 + i * .05);
        rig.position.set(x * (1.18 - a * .18), y - (1 - a) * .34, z - (1 - a) * (i * .5 + .3));
        rig.rotation.set(-.06, yaw + (1 - a) * .27, 0);
        planes[0].position.set(0, 0, d / 2 + .009 + (1 - a) * .22);
        planes[1].position.set((1 - a) * .34, (1 - a) * .50, d / 2 + .015 + (1 - a) * .68);
    });
}

function makeMotion(scene, metal) {
    const ribbon = new Group();
    for (let i = 0; i < 3; i++) {
        const points = Array.from({ length: 80 }, (_, j) => {
            const t = j * Math.PI * 2 / 80;
            const r = 1.12 + .38 * Math.cos(t * 3 + i * .62);
            return new Vector3(Math.cos(t + i * .20) * r, Math.sin(t) * (.82 + i * .11), .48 * Math.sin(t * 3 + i * .61));
        });
        const geometry = new TubeGeometry(new CatmullRomCurve3(points, true), 80, .073 + i * .019, 8, true);
        const mesh = new Mesh(geometry, metal);
        mesh.rotation.z = i * .31;
        ribbon.add(mesh);
    }
    scene.add(ribbon);
    return p => {
        ribbon.rotation.set(-.36 + p * .55, -.31 + p * 1.44, .13 - .4 * p);
        ribbon.children.forEach((mesh, i) => {
            mesh.scale.set(1.28 + p * i * .068, 1.17 + (1 - p) * i * .078, .86 + p * .62);
            mesh.position.z = (i - 1) * (p * .31 + .08);
        });
    };
}

export async function mountServices(stage) {
    const canvas = stage.querySelector('.services-canvas');
    if (!canvas) return null;
    const original = stage.querySelector('img');
    const base = new URL('../media/', import.meta.url);
    const [clean] = await Promise.all([load(new URL('services-clean.webp', base)), original.decode()]);
    const context = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!context) return null;

    const renderer = new WebGLRenderer({ canvas, context, antialias: false });
    const opening = stage.parentElement;
    const copy = stage.querySelector('.services-hero-copy');
    const hero = makeHero(original, clean);
    const demos = [...document.querySelectorAll('[data-service-demo]')];
    const active = new Map();
    const demoScenes = new Map();
    const metal = new MeshPhongMaterial({ color: 0x65616a, shininess: 44, reflectivity: .51 });
    let env, pending, frame = 0, last = 0, ratio = 1.1, slow = 0, target = stage, disposed = false, rendered = null, progress = 0;

    const tick = now => {
        frame = 0;
        if (disposed || document.hidden || !target) return;
        const heroMode = target === stage;
        const node = heroMode ? opening : target;
        const bounds = node.getBoundingClientRect();
        const p = heroMode
            ? clamp(-bounds.top / Math.max(1, opening.offsetHeight - stage.offsetHeight))
            : clamp((innerHeight - bounds.top) / (innerHeight + bounds.height * .35));
        let world = hero;
        if (!heroMode) {
            world = demoScenes.get(target);
            if (!world) { canvas.hidden = true; return; }
        }
        const previousFrame = last;
        if (last) slow = now - last > 26 ? slow + 1 : Math.max(0, slow - .3);
        if (slow >= 14 && ratio > .8) { ratio = Math.max(.8, Math.min(devicePixelRatio, ratio) - .15); slow = 0; }
        last = now;
        if (canvas.parentElement !== target) target.append(canvas);
        const a = heroMode ? aspect : target.clientWidth / target.clientHeight;
        const w = Math.round((heroMode ? Math.max(target.clientWidth, target.clientHeight * a) : target.clientWidth) * Math.min(ratio, devicePixelRatio));
        const h = Math.round(w / a);
        if (canvas.width !== w || canvas.height !== h) { renderer.setSize(w, h, false); world.camera.aspect = a; world.camera.updateProjectionMatrix(); }
        if (rendered !== target) progress = p;
        const elapsed = previousFrame ? Math.min(50, now - previousFrame) : 17;
        const distance = p - progress;
        progress = Math.abs(distance) < 0.001 ? p : progress + distance * (1 - Math.exp(-elapsed / 42));
        rendered = target;
        world.update(progress);
        renderer.render(world.scene, world.camera);
        canvas.hidden = false;
        if (heroMode) {
            canvas.style.opacity = String(ease(progress, .09, .33));
            copy.style.opacity = String(1 - ease(progress, .27, .72));
            copy.style.translate = '0 ' + (-33 - ease(progress, .27, .72) * 13) + '%';
        } else {
            canvas.style.opacity = String(ease(progress, .12, .33));
        }
        if (progress !== p) refresh();
        else last = 0;
    };

    function refresh() { if (!frame && !disposed && !document.hidden && target) frame = requestAnimationFrame(tick); }
    const watcher = new IntersectionObserver(entries => {
        entries.forEach(entry => active.set(entry.target, entry.isIntersecting));
        const next = [stage, ...demos].find(node => active.get(node)) ?? null;
        if (next !== target) {
            target = next;
            last = 0;
            if (!target) canvas.hidden = true;
        }
        if (target && target !== stage) prepareDemos();
        refresh();
    }, { threshold: .01 });
    function prepareDemos() {
        if (disposed || pending || !demos.length) return;
            pending = load(new URL('services-experience.webp', base)).then(image => {
                if (disposed) return;
                for (const node of demos) {
                    const scene = new Scene();
                    scene.background = new Color(0x121214);
                    if (!env) { env = makeReflector(); metal.envMap = env; }
                    setLights(scene);
                    const camera = new PerspectiveCamera(39, 1.55, .1, 50);
                    camera.position.set(0, .6, node.dataset.serviceDemo === '3d-motion' ? 6 : 7.9);
                    camera.lookAt(0, 0, 0);
                    const update = node.dataset.serviceDemo === '3d-motion' ? makeMotion(scene, metal) : makeDevices(scene, image, metal);
                    demoScenes.set(node, { scene, camera, update });
                }
                refresh();
            }).catch(() => {});
    }
    const idle = 'requestIdleCallback' in window;
    const warm = idle ? requestIdleCallback(prepareDemos, { timeout: 1600 }) : setTimeout(prepareDemos, 500);
    [stage, ...demos].forEach(node => watcher.observe(node));
    opening.classList.add('is-animated');
    window.ScrollTrigger?.refresh();
    window.addEventListener('scroll', refresh, { passive: true });
    window.addEventListener('resize', refresh);
    document.addEventListener('visibilitychange', refresh);
    const lost = () => destroy();
    canvas.addEventListener('webglcontextlost', lost);
    refresh();

    function destroy() {
        if (disposed) return;
        disposed = true;
        cancelAnimationFrame(frame);
        if (idle) cancelIdleCallback(warm); else clearTimeout(warm);
        watcher.disconnect();
        window.removeEventListener('scroll', refresh);
        window.removeEventListener('resize', refresh);
        document.removeEventListener('visibilitychange', refresh);
        canvas.removeEventListener('webglcontextlost', lost);
        opening.classList.remove('is-animated');
        stage.append(canvas);
        canvas.hidden = true;
        copy.style.removeProperty('opacity'); copy.style.removeProperty('translate');
        const resources = new Set([metal]);
        for (const { scene } of [hero, ...demoScenes.values()]) {
            resources.add(scene.background);
            scene.traverse(node => {
                if (!node.geometry) return;
                resources.add(node.geometry); resources.add(node.material);
                if (node.material.map) resources.add(node.material.map);
            });
        }
        resources.forEach(resource => resource?.dispose?.());
        env?.dispose(); renderer.dispose();
        window.ScrollTrigger?.refresh();
    }
    return { destroy };
}