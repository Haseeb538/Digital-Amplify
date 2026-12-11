import {
    Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, Texture, WebGLRenderer
} from '../vendor/three.module.js';

export async function mountAboutScene(hero) {
    const image = hero.querySelector('img');
    await image.decode();
    const aspect = image.naturalWidth / image.naturalHeight;
    if (!aspect) return null;

    const canvas = document.createElement('canvas');
    canvas.className = 'about-hero-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const context = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!context) return null;

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, aspect, 0.1, 30);
    const renderer = new WebGLRenderer({ canvas, context, antialias: false });
    const texture = new Texture(image);
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    const material = new MeshBasicMaterial({ map: texture, toneMapped: false });
    const geometry = new PlaneGeometry(1, 1, 44, 26);
    const position = geometry.getAttribute('position');
    const uv = geometry.getAttribute('uv');
    const tangent = Math.tan(Math.PI / 8);
    for (let index = 0; index < position.count; index++) {
        const u = uv.getX(index), v = uv.getY(index);
        const focal = Math.exp(-((u - 0.71) ** 2 * 25 + (v - 0.62) ** 2 * 19));
        const depth = 7.9 - focal * 2.15 - Math.max(0, 0.24 - v) * 6.4;
        position.setXYZ(index, (u * 2 - 1) * tangent * aspect * depth, (v * 2 - 1) * tangent * depth, -depth);
    }
    geometry.computeBoundingSphere();
    scene.add(new Mesh(geometry, material));
    canvas.hidden = true;
    hero.append(canvas);

    let frame = 0, visible = false, disposed = false, quality = 1.15;
    let x = 0, y = 0, px = 0, py = 0, previous = 0, samples = 0, total = 0;
    let drawWidth = 0, drawHeight = 0, scroll = 0;
    const move = event => {
        if (event.pointerType === 'touch') return;
        x = (event.clientX / innerWidth - 0.5) * 2;
        y = (event.clientY / innerHeight - 0.5) * 2;
    };
    const reset = () => { x = 0; y = 0; };
    const seek = () => { scroll = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.clientHeight)); };
    const size = () => {
        const ratio = Math.min(devicePixelRatio, quality);
        const width = Math.round(Math.max(hero.clientWidth, hero.clientHeight * aspect) * ratio);
        const height = Math.round(width / aspect);
        if (width === drawWidth && height === drawHeight) return;
        drawWidth = width;
        drawHeight = height;
        renderer.setSize(width, height, false);
    };
    const render = now => {
        if (previous) { total += now - previous; samples++; }
        previous = now;
        if (samples >= 90) {
            if (total / samples > 24 && quality > 0.8) {
                quality = Math.max(0.8, Math.min(devicePixelRatio, quality) - 0.15);
                size();
            }
            samples = total = 0;
        }
        px += (x - px) * 0.08;
        py += (y - py) * 0.08;
        camera.position.set(px * 0.055 + scroll * 0.17, -py * 0.045 + Math.sin(now / 1500) * 0.016, -0.34 - scroll * 0.43);
        renderer.render(scene, camera);
        if (canvas.hidden) canvas.hidden = false;
        frame = requestAnimationFrame(render);
    };
    const refresh = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        if (visible && !document.hidden && !disposed) frame = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    const resize = new ResizeObserver(() => { size(); seek(); });
    const lost = () => destroy();
    function destroy() {
        if (disposed) return;
        disposed = true;
        cancelAnimationFrame(frame);
        observer.disconnect();
        resize.disconnect();
        window.removeEventListener('scroll', seek);
        document.removeEventListener('visibilitychange', refresh);
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', reset);
        canvas.removeEventListener('webglcontextlost', lost);
        canvas.remove();
        geometry.dispose();
        texture.dispose();
        material.dispose();
        renderer.dispose();
    }

    size();
    seek();
    observer.observe(hero);
    resize.observe(hero);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', seek, { passive: true });
    document.addEventListener('visibilitychange', refresh);
    canvas.addEventListener('webglcontextlost', lost);
    return { destroy };
}