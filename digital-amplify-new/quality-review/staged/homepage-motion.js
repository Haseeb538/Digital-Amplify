const pending = new Set();
let frame = 0;

export function queueFrame(job) {
    pending.add(job);
    if (!frame) frame = requestAnimationFrame(now => {
        frame = 0;
        const batch = [...pending];
        pending.clear();
        for (const draw of batch) draw(now);
    });
}

const editorial = document.querySelector('[data-editorial-route]');
if (editorial) mountRoute(editorial);

function mountRoute(root) {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const svg = root.querySelector('svg.editorial-route');
    const base = svg.querySelector('path');
    const ink = svg.querySelector('path + path');
    const nodes = [...root.querySelectorAll('[data-rail-node],.process-node')];
    const artworks = [...root.querySelectorAll('[data-rail-media],.process-media,.studio-image')];
    const active = new Set();
    const observer = new IntersectionObserver(entries => {
        for (const {target,isIntersecting} of entries) {
            if (isIntersecting) active.add(target);
            else {
                active.delete(target);
                // Keep a complete image available to keyboard users and static captures.
                target.style.removeProperty('--scene-entry');
            }
        }
        queueFrame(paint);
    },{ rootMargin:'12% 0px' });
    for (const item of artworks) observer.observe(item);
    let top = 0;
    let height = 1;
    let measureNeeded = true;

    function measure() {
        const box = root.getBoundingClientRect();
        top = box.top + scrollY;
        height = box.height;
        const mobile = box.width < 720;
        const gutter = Math.min(96, Math.max(22, box.width * .055));
        const points = [[box.width*.72,0], ...nodes.map(node => {
            const bounds = node.getBoundingClientRect();
            const y = bounds.top-box.top+bounds.height/2;
            const x = node.classList.contains('process-node') ? bounds.left-box.left+bounds.width/2 : bounds.left-box.left-12;
            return [mobile ? Math.min(x,12) : Math.max(12,x),y];
        }),[mobile ? 12 : box.width-gutter*.55,height]];
        let d = 'M '+points[0].join(' ');
        for (let i=1;i<points.length;i++) {
            const [x,y]=points[i-1], [nx,ny]=points[i];
            const mid=(y+ny)/2;
            d+=' C '+[x,mid,nx,mid,nx,ny].join(' ');
        }
        svg.setAttribute('viewBox','0 0 '+box.width+' '+height);
        base.setAttribute('d',d);
        ink.setAttribute('d',d);
        measureNeeded = false;
    }

    function paint() {
        if (measureNeeded) measure();
        const line = scrollY + innerHeight*.77;
        if (line <= top && !media.matches) {
            root.style.setProperty('--rail-cut','100%');
            return;
        }
        const reading = Math.max(0,Math.min(1,(line-top)/height));
        const reveals = [...active].map(item=>{
            const bounds=item.getBoundingClientRect();
            return [item,Math.max(0,Math.min(1,(innerHeight*.87-bounds.top)/Math.min(200,bounds.height*.64)))];
        });
        root.style.setProperty('--rail-cut',media.matches?'0%':100*(1-reading)+'%');
        for (const [item,value] of reveals) item.style.setProperty('--scene-entry',media.matches?1:value.toFixed(3));
    }

    new ResizeObserver(()=>{measureNeeded=true;queueFrame(paint);}).observe(root);
    addEventListener('resize',()=>{measureNeeded=true;queueFrame(paint);},{passive:true});
    addEventListener('scroll',()=>queueFrame(paint),{passive:true});
    media.addEventListener('change',()=>queueFrame(paint));
    document.fonts.ready.then(()=>{measureNeeded=true;queueFrame(paint);});
    queueFrame(paint);
}
