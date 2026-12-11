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
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const namespace='http://www.w3.org/2000/svg';
    const host=root.querySelector('.editorial-route');
    const nodes=[...root.querySelectorAll('[data-rail-node],.process-node')];
    const images=[...root.querySelectorAll('.spread-image img,.process-media img,.studio-image img')];
    const artworks=images.map(img=>({img,box:img.parentElement,top:0,height:0,value:1}));
    let segments=[];
    let top=0;
    let measureNeeded=true;
    let activeNodes=0;

    function measure() {
        const box=root.getBoundingClientRect();
        top=box.top+scrollY;
        const mobile=box.width<720;
        const gutter=Math.min(96,Math.max(22,box.width*.055));
        const slot=root.querySelector('.feature-slot').getBoundingClientRect();
        let firstY=Math.max(0,slot.bottom-box.top);
        const firstX=mobile ? 12 : gutter-12;
        const points=[[firstX,firstY],...nodes.map(node=>{
            const rect=node.getBoundingClientRect();
            const center=node.classList.contains('process-node');
            const y=Math.max(firstY,rect.top-box.top+rect.height/2);
            firstY=y;
            const x=rect.left-box.left+(center?rect.width/2:-12);
            return [mobile?Math.min(x,12):Math.max(12,x),y];
        }),[mobile?12:box.width-gutter*.55,box.height]];
        artworks.forEach(art=>{
            const bounds=art.box.getBoundingClientRect();
            art.top=bounds.top+scrollY;
            art.height=bounds.height;
        });
        const fragment=document.createDocumentFragment();
        segments=points.slice(1).map(([x,y],i)=>{
            const [px,py]=points[i];
            const minX=Math.min(x,px)-2;
            const segmentWidth=Math.abs(x-px)+4;
            const segmentHeight=Math.max(1,y-py);
            const path='M '+[px-minX,1]+' C '+[px-minX,segmentHeight/2+1,x-minX,segmentHeight/2+1,x-minX,segmentHeight+1].join(' ');
            const svg=document.createElementNS(namespace,'svg');
            svg.setAttribute('viewBox','0 0 '+segmentWidth+' '+(segmentHeight+2));
            Object.assign(svg.style,{left:minX+'px',top:(py-1)+'px',width:segmentWidth+'px',height:(segmentHeight+2)+'px'});
            const base=document.createElementNS(namespace,'path');
            const ink=document.createElementNS(namespace,'path');
            base.setAttribute('d',path);
            ink.setAttribute('d',path);
            svg.append(base,ink);
            fragment.append(svg);
            return {ink,top:py,end:y,value:-1,box:svg};
        });
        host.replaceChildren(fragment);
        for(const piece of segments) {
            const length=piece.ink.getTotalLength();
            const samples=49;
            piece.lookup=Array.from({length:samples},(_,index)=>piece.ink.getPointAtLength(length*index/(samples-1)).y-1);
            piece.length=length;
            piece.ink.style.strokeDasharray=String(length);
        }
        measureNeeded=false;
    }

    function paint() {
        if(measureNeeded) measure();
        const scroll=scrollY;
        const view=innerHeight;
        const reduce=media.matches;
        const line=reduce?Infinity:scroll+view*.77-top;
        for(const piece of segments) {
            const y=line-piece.top;
            let fraction=0;
            if(line>=piece.end) fraction=1;
            else if(y>0) {
                const i=piece.lookup.findIndex(sample=>sample>=y);
                const lo=piece.lookup[Math.max(0,i-1)];
                const hi=piece.lookup[i];
                fraction=i>0 ? (i-1+(y-lo)/Math.max(.001,hi-lo))/(piece.lookup.length-1) : 0;
            }
            if(fraction!==piece.value) {
                piece.value=fraction;
                piece.ink.style.strokeDashoffset=String(piece.length*(1-fraction));
            }
        }
        let count=0;
        while (count<nodes.length && line>=segments[count].end) count++;
        while(activeNodes<count) nodes[activeNodes++].classList.add('route-lit');
        while(activeNodes>count) nodes[--activeNodes].classList.remove('route-lit');

        for(const art of artworks) {
            const y=art.top-scroll;
            const fraction=reduce||y<-art.height||y>view*1.1 ? 1 : Math.max(0,Math.min(1,(view*.94-y)/Math.min(180,art.height*.55)));
            if(Math.abs(fraction-art.value)<.006 && fraction!==1) continue;
            if(fraction===art.value) continue;
            art.value=fraction;
            art.img.style.setProperty('--entry-offset',((1-fraction)*5).toFixed(2)+'%');
        }
    }
    new ResizeObserver(()=>{measureNeeded=true;queueFrame(paint);}).observe(root);
    addEventListener('resize',()=>{measureNeeded=true;queueFrame(paint);},{passive:true});
    addEventListener('scroll',()=>queueFrame(paint),{passive:true});
    media.addEventListener('change',()=>queueFrame(paint));
    document.fonts.ready.then(()=>{measureNeeded=true;queueFrame(paint);});
    queueFrame(paint);
}
