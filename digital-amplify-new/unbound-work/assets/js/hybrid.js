// Coordinates are registered to the approved 1672 × 941 artwork.
const width = 1672;
const height = 941;
const center = [1215, 368];
const outline = 'M 928 343 L 955 351 L 958 327 L 944 313 L 940 299 L 958 254 L 989 212 L 1025 174 L 1073 138 L 1118 113 L 1158 98 L 1212 89 L 1262 90 L 1270 100 L 1310 96 L 1333 108 L 1335 116 L 1370 126 L 1406 149 L 1429 172 L 1451 204 L 1476 239 L 1493 282 L 1500 325 L 1502 366 L 1498 411 L 1486 463 L 1464 508 L 1431 554 L 1395 587 L 1358 612 L 1317 630 L 1263 644 L 1213 649 L 1162 644 L 1114 631 L 1069 609 L 1027 578 L 990 541 L 963 497 L 943 447 L 932 400 Z';
const plates = [
    { path: 'M1176 176 L1227 113 L1267 100 L1311 110 L1345 123 L1381 148 L1397 165 L1368 177 L1294 207 L1231 212 L1197 245 L1161 226 Z', x: 4, y: -8 },
    { path: 'M1293 279 L1350 238 L1402 218 L1451 210 L1466 231 L1480 280 L1481 334 L1461 356 L1429 361 L1385 350 L1354 335 L1323 304 Z', x: 10, y: -3 },
    { path: 'M997 296 L1037 253 L1104 278 L1166 304 L1201 334 L1275 377 L1259 404 L1185 431 L1120 449 L1051 460 L1008 446 L988 405 L984 358 Z', x: -9, y: -2 },
    { path: 'M1207 508 L1269 480 L1334 456 L1390 426 L1411 446 L1406 489 L1376 537 L1338 568 L1294 587 L1250 581 L1214 563 Z', x: 5, y: 9 }
].map(plate => ({ ...plate, path: new Path2D(plate.path) }));

function canvas(w, h) {
    return Object.assign(document.createElement('canvas'), { width: w, height: h });
}

async function load(url) {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
}

function warmPixels(source, box) {
    const [x, y, w, h] = box;
    const texture = canvas(w, h);
    const context = texture.getContext('2d', { willReadFrequently: true });
    context.drawImage(source, x, y, w, h, 0, 0, w, h);
    const data = context.getImageData(0, 0, w, h);
    for (let i = 0; i < data.data.length; i += 4) {
        const r = data.data[i], g = data.data[i + 1], b = data.data[i + 2];
        const alpha = Math.max(0, Math.min(1, (r - b * 1.5 - 54) / 144));
        data.data[i + 3] = alpha * (g > b * 1.25 ? 255 : 0);
    }
    context.putImageData(data, 0, 0);
    return { texture, x, y, w, h };
}

export async function mountHybrid(journey) {
    const stage = journey.querySelector('.stage');
    const output = stage.querySelector('.hybrid-world');
    const poster = stage.querySelector('.stage-art');
    const context = output.getContext('2d');
    if (!context) return null;

    let portal;
    const tunnelImage = stage.querySelector('.tunnel-plate');
    const portalReady = journey.dataset.portal
        ? import('./portal.js').then(({ preparePortal }) => preparePortal(stage, journey.dataset.portal, tunnelImage.dataset.src)).catch(() => null)
        : Promise.resolve(null);
    let master = 0;
    const [original, chamber] = await Promise.all([
        load(poster.querySelector('img').currentSrc),
        load(journey.dataset.chamber)
    ]);
    const matte = new Path2D(outline);
    const core = warmPixels(original, [928, 89, 575, 560]);
    const floor = warmPixels(original, [810, 670, 830, 271]);
    const dust = Array.from({ length: 22 }, (_, i) => ({
        x: 590 + (i * 337 % 1010),
        y: 185 + (i * 153 % 520),
        radius: 0.55 + i % 4 * 0.29
    }));

    let frame, last = 0, elapsed = 0, progress = 0, visible = true, stopped = false;
    let resolution = 1.25, frames = 0, total = 0;
    let targetX = 0, targetY = 0, parallaxX = 0, parallaxY = 0;
    let cameraScale = 1;
    let offsetX = 0, offsetY = 0;

    const resize = () => {
        const ratio = Math.min(devicePixelRatio, resolution);
        output.width = Math.max(1, Math.round(stage.clientWidth * ratio));
        output.height = Math.max(1, Math.round(stage.clientHeight * ratio));
        cameraScale = Math.max(output.width / width, output.height / height);
        offsetX = (output.width - width * cameraScale) * 0.62;
        offsetY = (output.height - height * cameraScale) * 0.5;
    };
    const move = event => {
        if (event.pointerType === 'touch') return;
        targetX = (event.clientX / innerWidth - 0.5) * 2;
        targetY = (event.clientY / innerHeight - 0.5) * 2;
    };
    const reset = () => { targetX = 0; targetY = 0; };
    const dormant = () => {
        cancelAnimationFrame(frame);
        last = 0;
        frame = 0;
        if (!document.hidden && visible && !stopped && !stage.classList.contains('has-live-portfolio')) frame = requestAnimationFrame(render);
    };

    function render(time) {
        frame = 0;
        if (stage.classList.contains('has-live-portfolio')) return;
        const delta = last ? time - last : 16.7;
        last = time;
        elapsed += Math.min(delta, 48) / 1000;
        total += delta;
        if (++frames === 90) {
            if (total / frames > 25 && resolution > 0.8 && devicePixelRatio > 0.8) {
                resolution = Math.max(0.8, Math.min(devicePixelRatio, resolution) - 0.15);
                resize();
            }
            frames = 0;
            total = 0;
        }
        const smoothing = 1 - Math.exp(-Math.min(delta, 48) / 170);
        parallaxX += (targetX - parallaxX) * smoothing;
        parallaxY += (targetY - parallaxY) * smoothing;
        const idle = 1 - progress;
        const levitation = Math.sin(elapsed * 1.03) * 6 * idle;
        const pulse = 0.12 + 0.055 * Math.sin(elapsed * 2.1) * idle + 0.39 * progress;
        const peel = Math.max(0, (progress - 0.29) / 0.71) + Math.max(0, Math.min(0.38, (master - 0.15) * 9));
        const [cx, cy] = center;

        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, output.width, output.height);
        if (portal?.covers(output, master)) {
            if (output.hidden) output.hidden = false;
            portal.draw(context, output, master, elapsed);
            if (!stopped) frame = requestAnimationFrame(render);
            return;
        }
        const approach = Math.max(0, Math.min(1, (master - 0.15) / 0.048));
        const push = 1 + approach * 0.24;
        const anchorX = offsetX + 1085 * cameraScale;
        const anchorY = offsetY + 405 * cameraScale;
        context.setTransform(cameraScale * push, 0, 0, cameraScale * push,
            offsetX * push + anchorX * (1 - push), offsetY * push + anchorY * (1 - push));
        context.save();
        const roomZoom = 1 + progress * 0.13 + (Math.abs(parallaxX) + Math.abs(parallaxY)) * 0.004 * idle;
        context.translate(1150 - progress * 55 + parallaxX * 3 * idle, 425 + parallaxY * 2 * idle);
        context.scale(roomZoom, roomZoom);
        context.translate(-1150, -425);
        context.drawImage(chamber, 0, 0, width, height);
        context.globalCompositeOperation = 'screen';
        context.globalAlpha = pulse * 0.62;
        context.drawImage(floor.texture, floor.x + parallaxX * 2 * idle, floor.y - levitation * 0.19);
        context.globalAlpha = 1;
        const spill = context.createRadialGradient(1220, 610, 12, 1220, 610, 390);
        spill.addColorStop(0, 'rgba(255,85,24,' + pulse * 0.26 + ')');
        spill.addColorStop(1, 'transparent');
        context.fillStyle = spill;
        context.fillRect(810, 220, 820, 720);
        context.restore();

        context.save();
        context.translate(cx - progress * 220 + parallaxX * 10 * idle, cy + progress * 21 + levitation + parallaxY * 7 * idle);
        const sphereZoom = 1 + progress * 0.48 + approach * 0.12;
        context.scale(sphereZoom, sphereZoom);
        context.rotate(Math.sin(elapsed * 0.72) * 0.007 * idle + parallaxX * 0.006 * idle);
        context.translate(-cx, -cy);
        context.save();
        context.clip(matte);
        context.drawImage(original, 0, 0, width, height);
        context.globalCompositeOperation = 'screen';
        context.globalAlpha = pulse;
        context.drawImage(core.texture, core.x, core.y);
        context.globalAlpha = pulse * (0.12 + 0.16 * idle);
        context.drawImage(core.texture, core.x + Math.sin(elapsed * 2.3) * 2 * idle, core.y - 1);
        context.restore();

        for (const plate of plates) {
            if (peel <= 0) break;
            context.save();
            context.clip(plate.path);
            context.globalAlpha = peel * 0.39;
            context.globalCompositeOperation = 'multiply';
            context.fillStyle = '#a55a30';
            context.fillRect(925, 88, 580, 564);
            context.globalCompositeOperation = 'screen';
            context.drawImage(core.texture, core.x - plate.x * 1.2, core.y - plate.y * 1.2);
            context.restore();

            context.save();
            context.globalAlpha = Math.min(1, peel * 4);
            context.translate(plate.x * peel, plate.y * peel);
            context.clip(plate.path);
            context.drawImage(original, 0, 0, width, height);
            context.restore();
        }
        context.restore();

        for (const mote of dust) {
            const y = mote.y - (elapsed * (2 + mote.radius) % 85);
            const x = mote.x + Math.sin(elapsed * 0.34 + mote.y) * 9 + parallaxX * mote.radius * 6;
            context.fillStyle = 'rgba(245,178,116,' + (0.11 + Math.sin(elapsed + mote.x) * 0.075) + ')';
            context.beginPath();
            context.arc(x, y, mote.radius, 0, Math.PI * 2);
            context.fill();
        }
        portal?.draw(context, output, master, elapsed);
        output.hidden = false;
        if (!stopped) frame = requestAnimationFrame(render);
    }

    const sizes = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        dormant();
    });
    resize();
    sizes.observe(stage);
    visibility.observe(stage);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', dormant);
    dormant();

    return {
        ready: portalReady.then(instance => {
            if (stopped) instance?.destroy();
            else portal = instance;
            return Boolean(instance && !stopped);
        }),
        galleryReady: portalReady.then(instance => instance?.galleryReady ?? false),
        ecosystemReady: portalReady.then(instance => instance?.ecosystemReady ?? false),
        seek(value, normalized = value * 0.15) {
            progress = value;
            master = portal ? normalized : Math.min(normalized, 0.15);
            if (!frame && visible && !stopped && !document.hidden && !stage.classList.contains('has-live-portfolio')) frame = requestAnimationFrame(render);
        },
        destroy() {
            stopped = true;
            cancelAnimationFrame(frame);
            sizes.disconnect();
            visibility.disconnect();
            document.removeEventListener('visibilitychange', dormant);
            stage.removeEventListener('pointermove', move);
            stage.removeEventListener('pointerleave', reset);
            portal?.destroy();
            output.hidden = true;
        }
    };
}
