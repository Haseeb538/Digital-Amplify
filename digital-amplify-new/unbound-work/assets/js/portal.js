const W = 1672;
const H = 941;
const plateCenter = [1084, 456];
const clamp = value => Math.max(0, Math.min(1, value));
const range = (value, a, b) => clamp((value - a) / (b - a));
const ease = value => value * value * (3 - 2 * value);

const aperture = new Path2D();
aperture.moveTo(0.1, -1);
aperture.bezierCurveTo(0.57, -1.05, 0.78, -0.56, 0.93, -0.21);
aperture.bezierCurveTo(1.14, 0.33, 0.74, 0.78, 0.49, 0.84);
aperture.bezierCurveTo(0.06, 1.1, -0.47, 1.02, -0.76, 0.61);
aperture.bezierCurveTo(-1.12, 0.15, -0.72, -0.24, -0.84, -0.44);
aperture.bezierCurveTo(-0.69, -0.81, -0.25, -0.93, 0.1, -1);
aperture.closePath();

function apertureMattes() {
    return [32, 64, 128, 256, 512, 1024].map(radius => {
        const surface = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
        const paint = surface.getContext('2d');
        paint.setTransform(80, 0, 0, 80, 128, 128);
        paint.fillStyle = '#fff';
        paint.shadowColor = '#fff';
        paint.shadowBlur = 960 / radius;
        paint.fill(aperture);
        return surface;
    });
}

function decode(url) {
    const image = new Image();
    image.src = url;
    return image.decode().then(() => image);
}

function placeOpening(output, progress) {
    const approach = ease(range(progress, 0.15, 0.21));
    const enter = ease(range(progress, 0.21, 0.27));
    const cover = Math.max(output.width / W, output.height / H);
    const scale = cover * (1.01 + approach * 0.18 + enter * 4.0);
    const startX = (output.width - W * cover) * 0.62 + 1090 * cover;
    const startY = (output.height - H * cover) * 0.5 + 396 * cover;
    const x = startX + (output.width * 0.50 - startX) * ease(range(progress, 0.17, 0.248));
    const y = startY + (output.height * 0.656 - startY) * ease(range(progress, 0.17, 0.248));
    return { x, y, scale, cover, left: x - plateCenter[0] * scale, top: y - plateCenter[1] * scale };
}
export async function preparePortal(stage, openingUrl, tunnelUrl) {
    const image = stage.querySelector('.tunnel-plate');
    const canvas = stage.querySelector('.tunnel-world');
    image.src = tunnelUrl;
    const tunnel = image.decode();
    const [opening] = await Promise.all([decode(openingUrl), tunnel]);
    const feather = Object.assign(document.createElement('canvas'), { width: W / 2, height: Math.ceil(H / 2) });
    const matte = feather.getContext('2d');
    const apertureMasks = apertureMattes();
    let projection;
    let destroyed = false;
    const projectionReady = import('./tunnel.js').then(({ projectTunnel }) => {
        if (destroyed) return false;
        projection = projectTunnel(canvas, image, stage);
        return projection;
    }).catch(() => false);

    return {
        galleryReady: projectionReady.then(renderer => renderer?.galleryReady ?? false),
        ecosystemReady: projectionReady.then(renderer => renderer?.ecosystemReady ?? false),
        covers(output, progress) {
            if (progress < 0.197) return false;
            if (progress >= 0.27) return true;
            const { left, top, scale } = placeOpening(output, progress);
            return left <= 0 && top <= 0 && left + W * scale >= output.width && top + H * scale >= output.height;
        },
        draw(context, output, progress, time) {
            const tunnelVisible = progress >= 0.219;

            if (!tunnelVisible) {
                if (!image.hidden) image.hidden = true;
                canvas.hidden = true;
            } else {
                const travel = range(progress, 0.24, 0.30);
                const projected = projection?.draw(travel, Math.max(output.width, output.height * W / H), progress);
                if (canvas.hidden === Boolean(projected)) canvas.hidden = !projected;
                if (image.hidden !== Boolean(projected)) image.hidden = Boolean(projected);
                image.style.transform = projected ? '' : 'scale(' + (1 + travel * 0.27) + ')';
            }
            if (progress <= 0.15 || progress >= 0.27) return;

            const { x, y, scale, cover, left, top } = placeOpening(output, progress);

            // Reveal the matched opening locally, starting at the luminous seam.
            // During entry the close shell edges leave the frame through perspective scale.
            const reveal = ease(range(progress, 0.156, 0.197));
            if (reveal > 0) {
                context.save();
                context.setTransform(scale, 0, 0, scale, left, top);
                if (reveal < 1) {
                    const radius = 62 + reveal * 790;
                    matte.globalCompositeOperation = 'source-over';
                    matte.clearRect(0, 0, feather.width, feather.height);
                    matte.drawImage(opening, 0, 0, feather.width, feather.height);
                    matte.globalCompositeOperation = 'destination-in';
                    const blend = matte.createRadialGradient(plateCenter[0] / 2, plateCenter[1] / 2, radius * 0.67, plateCenter[0] / 2, plateCenter[1] / 2, radius);
                    blend.addColorStop(0, '#fff');
                    blend.addColorStop(1, '#ffffff00');
                    matte.fillStyle = blend;
                    matte.fillRect(0, 0, feather.width, feather.height);
                    context.globalAlpha = Math.min(1, reveal * 3);
                    context.drawImage(feather, 0, 0, W, H);
                } else {
                    context.drawImage(opening, 0, 0, W, H);
                }
                context.restore();
            }

            const through = ease(range(progress, 0.219, 0.27));
            if (through <= 0) return;
            const radius = (14 + through * 1400) * cover;

            context.save();
            context.setTransform(radius, 0, 0, radius * 0.85, x, y);
            context.strokeStyle = 'rgba(255,113,40,' + (0.13 + Math.sin(time * 2.2) * 0.04) * (1 - through) + ')';
            context.lineWidth = 0.009;
            context.stroke(aperture);
            context.globalCompositeOperation = 'destination-out';
            context.fillStyle = '#fff';
            if (radius < 32) {
                context.shadowColor = '#fff';
                context.shadowBlur = 12;
                context.fill(aperture);
            } else {
                const index = Math.max(0, Math.min(apertureMasks.length - 1, Math.round(Math.log2(radius / 32))));
                context.drawImage(apertureMasks[index], -1.6, -1.6, 3.2, 3.2);
            }
            context.restore();
        },
        destroy() {
            destroyed = true;
            image.hidden = true;
            image.style.removeProperty('transform');
            projection?.destroy();
        }
    };
}