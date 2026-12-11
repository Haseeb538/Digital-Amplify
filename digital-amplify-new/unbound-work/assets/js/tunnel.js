import {
    BufferGeometry, Float32BufferAttribute, LinearFilter, Mesh, MeshBasicMaterial,
    PerspectiveCamera, Scene, SRGBColorSpace, Texture, Vector2, WebGLRenderer, WebGLRenderTarget
} from '../vendor/three.module.js';

// Depth proxies use the authored plate's measured vanishing point at (0.5, 0.656).
// The projection at z=0 is the exact same plate visible through the shell.
const aspect = 1672 / 941;
const tangent = Math.tan(44 * Math.PI / 360);
const axisY = -(0.656 * 2 - 1) * tangent;

function projectionMesh() {
    const columns = 84;
    const rows = 54;
    const points = [];
    const uv = [];
    const index = [];
    for (let row = 0; row <= rows; row++) {
        const v = row / rows;
        const rayY = (1 - v * 2) * tangent;
        for (let column = 0; column <= columns; column++) {
            const u = column / columns;
            const rayX = (u * 2 - 1) * aspect * tangent;
            const ring = Math.hypot(rayX / 1.08, (rayY - axisY) / 0.85);
            const floor = Math.max(0, (v - 0.665) * 3.08);
            const depth = 3.5 / Math.max(0.097, ring, floor);
            points.push(rayX * depth, rayY * depth, -depth);
            uv.push(u, 1 - v);
            if (column === columns || row === rows) continue;
            const vertex = row * (columns + 1) + column;
            const next = vertex + columns + 1;
            index.push(vertex, next, vertex + 1, vertex + 1, next, next + 1);
        }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
    geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    geometry.setIndex(index);
    return geometry;
}

export function projectTunnel(canvas, image, stage) {
    const galleryAssets = [stage.dataset.gallery, stage.dataset.project, stage.dataset.identity];
    const context = canvas.getContext('webgl2', {
        alpha: false, antialias: false, powerPreference: 'low-power'
    });
    if (!context) return null;
    const renderer = new WebGLRenderer({ canvas, context, alpha: false, antialias: false });
    const texture = new Texture(image);
    texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearFilter;
    texture.generateMipmaps = false;
    texture.needsUpdate = true;
    const geometry = projectionMesh();
    const aperture = { value: 0 };
    const viewport = { value: new Vector2(1, 1) };
    const material = new MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true });
    material.onBeforeCompile = shader => {
        shader.uniforms.exitRadius = aperture;
        shader.uniforms.exitViewport = viewport;
        shader.fragmentShader = 'uniform float exitRadius; uniform vec2 exitViewport;\n' + shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', `
            #include <dithering_fragment>
            vec2 pixel = gl_FragCoord.xy / exitViewport;
            vec2 axis = (pixel - vec2(.5, .344)) * vec2(exitViewport.x / exitViewport.y, 1.);
            float coverage = smoothstep(exitRadius - .008, exitRadius + .008, length(axis));
            if (exitRadius > 0. && coverage < .002) discard;
            if (exitRadius > 0.) gl_FragColor.a *= coverage;
        `);
    };
    const scene = new Scene();
    scene.add(new Mesh(geometry, material));
    const camera = new PerspectiveCamera(44, aspect, 0.08, 55);
    let last = -1;
    let interactionRevision = -1;
    let lost = false;
    let disposed = false;
    let gallery;
    const warmCamera = camera.clone();
    const warmTarget = new WebGLRenderTarget(32, 32, { colorSpace: SRGBColorSpace });
    warmTarget.texture.colorSpace = SRGBColorSpace;
    function preflight(targetScene, position) {
        return new Promise(resolve => {
            const warm = () => {
                if (disposed || lost) { resolve(); return; }
                const previous = renderer.getRenderTarget();
                const autoClear = renderer.autoClear;
                try {
                    if (position) gallery.update(position, warmCamera);
                    renderer.autoClear = true;
                    if (canvas.hidden) {
                        const width = Math.round(Math.max(stage.clientWidth, stage.clientHeight * aspect) * Math.min(devicePixelRatio, 1.25));
                        const height = Math.round(width / aspect);
                        if (canvas.width !== width || canvas.height !== height) {
                            renderer.setSize(width, height, false);
                            viewport.value.set(width, height);
                        }
                        renderer.setRenderTarget(null);
                    } else {
                        renderer.setRenderTarget(warmTarget);
                    }
                    renderer.render(targetScene, warmCamera);
                } finally {
                    renderer.setRenderTarget(previous);
                    renderer.autoClear = autoClear;
                    last = -1;
                    resolve();
                }
            };
            if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 450 });
            else window.setTimeout(warm, 30);
        });
    }
    const tunnelReady = preflight(scene);
    const read = async url => {
        const artwork = new Image();
        artwork.src = url;
        await artwork.decode();
        return artwork;
    };
    const galleryReady = galleryAssets.every(Boolean) ? Promise.all([
        import('./gallery.js'),
        document.fonts.ready,
        tunnelReady,
        ...galleryAssets.map(read)
    ]).then(async ([module, , , ...images]) => {
        if (disposed || lost) return false;
        gallery = module.createGallery(...images, stage);
        await preflight(gallery.scene, 0.49);
        last = -1;
        return true;
    }).catch(() => false) : Promise.resolve(false);
    const ecosystemReady = galleryReady.then(async ready => {
        if (!ready || !stage.dataset.sphere || !stage.dataset.installation || stage.clientWidth < 850) return false;
        const [sphere, installation] = await Promise.all([read(stage.dataset.sphere), read(stage.dataset.installation)]);
        if (disposed || lost) return false;
        gallery.enableEcosystem(sphere, installation);
        await preflight(gallery.scene, 0.635);
        await preflight(gallery.scene, 0.90);
        return true;
    }).catch(() => false);
    const lose = () => {
        lost = true;
        canvas.hidden = true;
    };
    canvas.addEventListener('webglcontextlost', lose);

    return {
        galleryReady,
        ecosystemReady,
        draw(progress, size, master) {
            if (lost) return false;
            const width = Math.round(size);
            const height = Math.round(width / aspect);
            if (canvas.width !== width || canvas.height !== height) {
                renderer.setSize(width, height, false);
                viewport.value.set(width, height);
                last = -1;
            }
            if (last !== master || gallery?.interactionRevision !== interactionRevision || gallery?.interactionAnimating) {
                const crossing = gallery && master > 0.30;
                const exit = crossing ? Math.min(1, (master - 0.30) / 0.03) : 0;
                renderer.autoClear = true;
                if (crossing) {
                    gallery.update(master, camera);
                    renderer.render(gallery.scene, camera);
                    renderer.autoClear = false;
                    renderer.clearDepth();
                }
                if (exit < 1) {
                    const advance = progress * 1.84 + exit * 1.10;
                    aperture.value = exit > 0 ? exit * exit * 1.17 + exit * 0.042 : 0;
                    camera.position.set(0, axisY * advance, -advance);
                    camera.rotation.set(0, 0, 0);
                    renderer.render(scene, camera);
                }
                last = master;
                interactionRevision = gallery?.interactionRevision;
            }
            return true;
        },
        destroy() {
            disposed = true;
            gallery?.destroy();
            canvas.hidden = true;
            canvas.removeEventListener('webglcontextlost', lose);
            warmTarget.dispose();
            geometry.dispose();
            material.dispose();
            texture.dispose();
            renderer.dispose();
        }
    };
}