import { createHandoff } from './handoff.js';
import { queueFrame } from './homepage-motion.js';
import * as T from '../vendor/three.module.js';

const root = document.querySelector('[data-unbound]');
const visual = root.querySelector('.unbound-visual');
const stage = document.querySelector('.unbound-stage');
const media = matchMedia('(prefers-reduced-motion: reduce)');
const quality = root.querySelector('select');
const button = root.querySelector('[data-unbound-sound]');
const progress = root.querySelector('progress');
const copy = document.querySelector('.unbound-copy');
let renderer;
try {
    if (!media.matches) renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'default' });
} catch {}
if (renderer) setup(renderer);

function setup(renderer) {
    const world = new T.Scene();
    world.background = new T.Color(0x10283e);
    world.fog = new T.FogExp2(0x123e64, .027);
    const camera = new T.PerspectiveCamera(47, 1, .045, 80);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.23;
    visual.append(renderer.domElement);
    root.classList.add('is-live');

    // Original procedural reflection map with broad studio strips.
    const atlas = document.createElement('canvas');
    atlas.width = 256;
    atlas.height = 128;
    const ctx = atlas.getContext('2d');
    ctx.fillStyle = '#292425';
    ctx.fillRect(0, 0, 256, 128);
    for (const [x,y,w,h,color] of [[18,21,24,58,'#ded3c7'],[95,7,12,81,'#8f9aa5'],[167,21,35,23,'#ff8055'],[222,40,18,65,'#b8bac1']]) {
        ctx.shadowBlur = 14;
        ctx.shadowColor = color;
        ctx.fillStyle = color;
        ctx.fillRect(x,y,w,h);
    }
    const environment = new T.CanvasTexture(atlas);
    environment.mapping = T.EquirectangularReflectionMapping;
    environment.colorSpace = T.SRGBColorSpace;
    const pmrem = new T.PMREMGenerator(renderer);
    world.environment = pmrem.fromEquirectangular(environment).texture;
    world.environmentIntensity = .75;

    const metal = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, metalness, roughness });
    const graphite = metal(0x242629,.69,.38);
    const titanium = metal(0x777a7e,.83,.28);
    const concrete = metal(0x252221,.15,.77);
    const floor = metal(0x252225,.55,.29);
    const wire = new T.MeshBasicMaterial({ color:0xf46b20 });
    const warm = new T.MeshStandardMaterial({ color:0xff913c, emissive:0xf46b20, emissiveIntensity:2.1 });
    // Seeded surface grain modulates roughness only. No per-frame texture work.
    const grain = document.createElement('canvas');
    grain.width = grain.height = 128;
    const grainCtx = grain.getContext('2d');
    const pixels = grainCtx.createImageData(128,128);
    let seed = 19;
    for (let y=0;y<128;y++) for (let x=0;x<128;x++) {
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const value=110+((seed>>>24)%97)+Math.round(25*Math.sin(y*.9));
        const offset=(y*128+x)*4;
        pixels.data.set([value,value,value,255],offset);
    }
    grainCtx.putImageData(pixels,0,0);
    const grainMap=new T.CanvasTexture(grain);
    grainMap.wrapS=grainMap.wrapT=T.RepeatWrapping;
    grainMap.repeat.set(1.5,1.5);
    for (const material of [graphite,titanium,concrete,floor]) material.roughnessMap=grainMap;
    const ambient = new T.HemisphereLight(0xc7d6ef,0x47211a,2.15);
    world.add(ambient);
    const key = new T.DirectionalLight(0xffdec8, 2.3);
    key.position.set(-4,8,5);
    world.add(key);
    const rim = new T.DirectionalLight(0x94b5e8,1.8);
    rim.position.set(7,4,-2);
    world.add(rim);
    const gateLight = new T.PointLight(0xf46b20,87,17,2);
    gateLight.position.set(1.4,2.9,-4);
    world.add(gateLight);
    const box = new T.BoxGeometry(1,1,1);
    const architecture = new Map();
    function block(parent, material, x,y,z,w,h,d) {
        const mesh = new T.Mesh(box,material);
        mesh.scale.set(w,h,d);
        mesh.position.set(x,y,z);
        if (parent === world) {
            const zone = Math.floor(z / 12);
            const id = material.id + ':' + zone;
            if (!architecture.has(id)) architecture.set(id, []);
            architecture.get(id).push(mesh);
        } else parent.add(mesh);
        return mesh;
    }
    block(world,floor,1,-.22,-20,28,.42,75);
    block(world,concrete,-12,3,-4,.6,11,32);
    block(world,concrete,12,3,-4,.6,11,32);
    for (let z=12;z>=-49;z-=4) {
        const corridor = z < -5 && z > -29;
        const width = corridor ? 4.3 : 9.8;
        const height = corridor ? 5.8 : 9.3;
        for (const sign of [-1,1]) {
            block(world,concrete,1.4 + sign*width,height/2,z,.8,height,1.1);
            block(world,graphite,1.4 + sign*(width-.46),height/2,z,.17,height,1.28);
            block(world,warm,1.4 + sign*(width-.58),.09,z,.07,.045,2.7);
            if (corridor) {
                const haunch = block(world,graphite,1.4 + sign*(width-.69),height-.48,z,.31,2,1.3);
                haunch.rotation.z = sign*.66;
            }
        }
        block(world,graphite,1.4,height,z,width*2,.65,1.03);
        block(world,warm,1.4,height-.34,z,1.4,.045,.16);
        if (corridor) {
            block(world,concrete,1.4-width-.3,height/2,z,.32,height,4.2);
            block(world,concrete,1.4+width+.3,height/2,z,.32,height,4.2);
        }
    }
    for (const group of architecture.values()) {
        const batch = new T.InstancedMesh(box, group[0].material, group.length);
        group.forEach((mesh, index) => {
            mesh.updateMatrix();
            batch.setMatrixAt(index, mesh.matrix);
        });
        batch.computeBoundingSphere();
        world.add(batch);
    }
    architecture.clear();
    const gate = new T.Group();
    gate.position.set(1.4,2.85,-4.7);
    world.add(gate);
    const plates = [];
    const count = 7;
    function segment(inner, outer, start, span, bevel, depth, swept = false) {
        const shape = new T.Shape();
        const end = start+span;
        shape.moveTo(Math.cos(start)*inner, Math.sin(start)*inner);
        for (let i=0;i<=18;i++) {
            const t=i/18;
            const r=outer+(swept ? .17*Math.sin(t*Math.PI)-.13*t : 0);
            shape.lineTo(r*Math.cos(start+t*span),r*Math.sin(start+t*span));
        }
        shape.lineTo(Math.cos(end)*inner,Math.sin(end)*inner);
        shape.absarc(0,0,inner,end,start,true);
        shape.closePath();
        return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:14});
    }
    const blade = segment(.39,2.02,-.38,.73,.055,.38,true);
    // Form the cut blade faces as shallow, curved metal sections.
    const bladeVertices=blade.attributes.position;
    for(let i=0;i<bladeVertices.count;i++) {
        const x=bladeVertices.getX(i),y=bladeVertices.getY(i);
        bladeVertices.setZ(i,bladeVertices.getZ(i)+.10*Math.sin(Math.PI*Math.min(1,x/2.2))-.09*y);
    }
    blade.computeVertexNormals();
    const actuator=new T.CylinderGeometry(.083,.098,.64,12);
    actuator.rotateZ(-Math.PI/2);
    const pin=new T.CylinderGeometry(.038,.038,.49,10);
    pin.rotateZ(-Math.PI/2);
    const backBlade = segment(.48,1.86,-.46,.68,.032,.33,true);
    const ridge = segment(1.38,1.96,-.34,.55,.018,.09,true);
    const conductor = segment(.42,.51,-.34,.56,0,.065);
    const edge = segment(1.76,1.79,-.26,.45,0,.009);
    const fastener = new T.CylinderGeometry(.07,.07,.035,6);
    fastener.rotateX(Math.PI/2);
    for(let i=0;i<count;i++) {
        const azimuth = (i/count)*Math.PI*2;
        const housing = new T.Group();
        const joint = new T.Group();
        housing.rotation.z = azimuth;
        housing.add(joint);
        for (const [geo, material, z] of [[blade,graphite,0],[backBlade,titanium,-.52],[ridge,titanium,.42],[conductor,warm,.11],[edge,warm,.54]]) {
            const part = new T.Mesh(geo,material);
            part.position.z = z;
            joint.add(part);
        }
        const jack=new T.Mesh(actuator,graphite);
        jack.position.set(1.28,0,-.57);
        joint.add(jack);
        const stem=new T.Mesh(pin,titanium);
        stem.position.set(1.65,0,-.57);
        joint.add(stem);
        for (const y of [-.22,.22]) {
            const bolt = new T.Mesh(fastener,graphite);
            bolt.position.set(1.57,y,.54);
            joint.add(bolt);
        }
        gate.add(housing);
        plates.push(joint);
    }

    const energy = new T.CatmullRomCurve3([
        [2.6,.06,-4],[3.7,.06,-8],[3.8,.06,-16],[3.77,.06,-23],
        [3.15,.06,-29],[2.5,.06,-34],[3.8,.06,-41],[6,.06,-49]
    ].map(p=>new T.Vector3(...p)));
    world.add(new T.Mesh(new T.TubeGeometry(energy,65,.018,5,false),wire));
    const artwork = new T.TextureLoader().load(root.dataset.projectImage,()=>paintDisplays());
    artwork.colorSpace=T.SRGBColorSpace;
    const displayMaterials = [2.25,1.75,.55].map(aspect=>{
        const face=document.createElement('canvas');
        face.width=512;
        face.height=Math.round(face.width/aspect);
        const map=new T.CanvasTexture(face);
        map.colorSpace=T.SRGBColorSpace;
        const paint=()=>{
            const context=face.getContext('2d');
            const height=face.height;
            context.fillStyle='#121414';
            context.fillRect(0,0,512,height);
            if(artwork.image) {
                const w=artwork.image.width,h=artwork.image.height;
                const crop=Math.min(w,h*aspect);
                const cropHeight=Math.min(h,w/aspect);
                context.drawImage(artwork.image,(w-crop)/2,(h-cropHeight)/2,crop,cropHeight,0,0,512,height);
            }
            const captionHeight=Math.min(height,94);
            context.fillStyle='#123e64';
            context.fillRect(0,height-captionHeight,512,captionHeight);
            context.fillStyle='#e7eef7';
            context.font='600 15px Poppins, sans-serif';
            context.fillText('CONCEPT STUDY / ARCHITECTURE',23,height-67);
            context.fillStyle='#ffffff';
            context.font='600 41px Poppins, sans-serif';
            context.fillText(root.dataset.projectName.toUpperCase(),23,height-23,466);
            map.needsUpdate=true;
        };
        paint();

        return { material:new T.MeshBasicMaterial({map,toneMapped:false}),paint };
    });
    const paintDisplays=()=>{ displayMaterials.forEach(({paint})=>paint()); schedule(); };
    const lab = [];
    const bezel = segment(.12,.23,0,.8,.01,.12);
    for (const [x,y,z,w,h,angle] of [[2.4,2.8,-40,6.3,2.8,-.17],[-4,2.3,-39,4,2.5,.35],[6.4,1.75,-37,1.02,1.87,-.28],[-3.8,3.8,-43,2.25,1.35,.22]]) {
        const unit = new T.Group();
        block(unit,titanium,0,0,0,w+.19,h+.19,.17);
        block(unit,graphite,0,0,.093,w+.1,h+.1,.04);
        block(unit,displayMaterials[lab.length===0?0:w/h<1?2:1].material,0,0,.119,w,h,.008);
        block(unit,warm,0,-h/2-.07,.1,w*.53,.018,.016);
        block(unit,graphite,0,-h/2-.52,-.025,.18,.88,.23);
        unit.rotation.y=angle;
        unit.position.set(x,y,z);
        world.add(unit);
        lab.push({ unit,y,angle });
    }
    const sculpture = new T.Group();
    sculpture.position.set(-3.1,1.25,-34);
    world.add(sculpture);
    for(let i=0;i<11;i++) {
        const ribbon = new T.Mesh(bezel,i%3===0?titanium:graphite);
        ribbon.scale.setScalar(3.7);
        ribbon.rotation.set(.6*i,.28*i,.83*i);
        ribbon.position.y = i*.12;
        sculpture.add(ribbon);
    }

    const spline = new T.CatmullRomCurve3([
        [-2.35,2.9,7],[.25,2.85,2.2],[1.18,2.84,-1.65],[1.4,2.85,-4.7],
        [1.43,2.83,-10],[1.42,2.7,-17],[1.34,2.68,-25],[.65,2.85,-30.5],
        [-.4,3.03,-34.8]
    ].map(p=>new T.Vector3(...p)));
    spline.arcLengthDivisions = 500;
    const movement = new T.CubicBezierCurve(new T.Vector2(0,0),new T.Vector2(.48,.06),new T.Vector2(.71,.78),new T.Vector2(1,1));
    const pos = new T.Vector3();
    const look = new T.Vector3();
    const labTarget = new T.Vector3(1.8,2.92,-42.5);
    const heroTarget = new T.Vector3(.34,2.85,-4.7);
    const pointer = new T.Vector2();
    const mix = T.MathUtils.lerp;
    const smooth = T.MathUtils.smoothstep;
    const journey = document.querySelector('.unbound-journey');
    const slots = [
        ['01 / THE AWAKENING',copy.querySelector('h1').innerHTML,copy.querySelector('.unbound-summary').textContent],
        ['02 / THROUGH THE UNKNOWN','THROUGH THE<br><em>UNKNOWN.</em>','An opening becomes a passage.'],
        ['03 / THE CREATIVE LABORATORY','IMAGINATION<br><em>TAKES SHAPE.</em>','A spatial exhibition of creative work.']
    ];
    const pointerWeightMobile = p => 1-smooth(p,.04,.28);
    let desired=0, current=0, last=0, frame=0, slot=-1, visible=true, dirty=true;
    let limit=1.1, adaptive=1, slow=0, resizeNeeded=true;
    let audio;
    const handoff=createHandoff(T,root,stage,lab[0].unit,camera,6.3,2.8);
    document.fonts.ready.then(paintDisplays);
    const intervals=[];
    const stats = { intervals, renderer, camera, get progress(){return current;}, get alignment(){return handoff.alignment;} };
    window.unboundReview = stats;

    const route=document.querySelector('.editorial-route');
    let distance=0, journeyTop=0, parked=false;
    function measureScroll() {
        distance=journey.offsetHeight-stage.offsetHeight;
        journeyTop=journey.getBoundingClientRect().top+scrollY;
    }
    function scroll() {
        const beyond=scrollY-journeyTop-distance;
        desired=T.MathUtils.clamp(distance ? (scrollY-journeyTop)/distance : 0,0,1);
        if(handoff.active && beyond>innerHeight*1.5 && !parked && !visible) {
            parked=true;
            renderer.setSize(2,2,false);
            renderer.domElement.style.visibility='hidden';
        } else if(parked && beyond<innerHeight) {
            parked=false;
            resizeNeeded=true;
            renderer.domElement.style.removeProperty('visibility');
        }
        dirty=true;
        schedule();
    }
    function schedule() {
        if (!frame && visible && !document.hidden && !media.matches) {
            frame=1;
            queueFrame(render);
        }
    }
    function resize() {
        const w=visual.clientWidth,h=visual.clientHeight;
        renderer.setPixelRatio(Math.min(devicePixelRatio,limit*adaptive));
        renderer.setSize(w,h,false);
        camera.aspect=w/h;
        camera.updateProjectionMatrix();
        handoff.resize();
        measureScroll();
        resizeNeeded=false;
    }
    function render(now) {
        frame=0;
        if (!visible || document.hidden || media.matches || !root.classList.contains('is-live')) return;
        const elapsed=last ? now-last : 16.7;
        last=now;
        if(Math.abs(desired-current)>.001 && elapsed<500) {
            intervals.push(elapsed);
            if(intervals.length>4000) intervals.shift();
            slow=elapsed>27 ? slow+1 : Math.max(0,slow-1);
            if(slow===12 && adaptive>.64) { adaptive*=.8;resizeNeeded=true;slow=0; }
        }
        if(resizeNeeded) resize();
        current=mix(current,desired,1-Math.exp(-Math.min(elapsed,85)/51));
        if(Math.abs(current-desired)<.0002) current=desired;
        const p=handoff.active ? mix(current,desired,smooth(desired,.83,.94)) : current;
        const t=movement.getPoint(p).y;
        spline.getPointAt(t,pos);
        spline.getPointAt(Math.min(1,t+.058),look);
        if(t>.86) look.lerp(labTarget,smooth(t,.86,.99));
        look.lerp(heroTarget,1-smooth(p,0,.35));
        if(camera.aspect<.8) {
            look.x+=.65*pointerWeightMobile(p);
            look.y-=.64*pointerWeightMobile(p);
        }
        const pointerWeight=1-smooth(p,.08,.3);
        camera.position.copy(pos);
        camera.position.x+=pointer.x*.17*pointerWeight;
        camera.position.y+=pointer.y*.11*pointerWeight;
        camera.lookAt(look);
        const open=smooth(p,.23,.51);
        const time=now*.001;
        gate.position.y=2.85+Math.sin(time*1.1)*.07*pointerWeight;
        gate.rotation.y=.14*pointerWeight+Math.sin(time*.57)*.052*pointerWeight;
        for(const [i,joint] of plates.entries()) {
            joint.position.x=(1.13+(i%3)*.16)*open;
            joint.position.z=-.3*open;
            joint.rotation.y=-.39*open;
            joint.rotation.z=-.23*open;
        }
        gateLight.intensity=76+32*open+7*Math.sin(time*1.36)*pointerWeight;
        for(const [i,{unit,y,angle}] of lab.entries()) {
            const fit=smooth(p,.72+i*.015,.93+i*.014);
            unit.position.y=y-(1-fit)*.72;
            unit.rotation.y=angle+(1-fit)*.33;
        }
        sculpture.rotation.y=p*1.8;
        handoff.update(p,desired);
        const matte=handoff.active ? smooth(p,.90,1) : 0;
        stage.style.setProperty('--matte-alpha',String(matte));
        stage.style.setProperty('--stage-shade',String(handoff.active ? 1-smooth(p,.64,.75) : 1));
        stage.style.setProperty('--controls-alpha',String(1-smooth(p,.82,.96)));
        route.style.setProperty('--editorial-ink',String(handoff.active ? smooth(p,.93,.995) : 1));
        const next=p<.39?0:p<.69?1:2;
        if(slot!==next) {
            slot=next;
            copy.querySelector('.unbound-chapter').textContent=slots[slot][0];
            copy.querySelector('h1').innerHTML=slots[slot][1];
            copy.querySelector('.unbound-summary').textContent=slots[slot][2];
        }
        copy.style.opacity=String(next===0 ? 1-smooth(p,.12,.31) : next===1 ? smooth(p,.45,.49)*(1-smooth(p,.58,.67)) : smooth(p,.69,.75)*(1-smooth(p,.775,.86)));
        const reel = copy.querySelector('[data-showreel]');
        if(reel) reel.hidden=next!==0 || p>=.3;
        progress.value=p;
        if(!handoff.active || desired<1) renderer.render(world,camera);
        dirty=Math.abs(desired-current)>.0002;
        if(dirty || p<.22) schedule();
    }
    quality.addEventListener('change',()=>{
        limit={High:1.6,Balanced:1.1,Performance:.75}[quality.value];
        adaptive=1;
        resizeNeeded=true;
        schedule();
    });
    stage.addEventListener('pointermove',event=>{
        if(event.pointerType!=='mouse') return;
        pointer.set(event.clientX/innerWidth-.5,.5-event.clientY/innerHeight);
        schedule();
    });
    stage.addEventListener('pointerleave',()=>pointer.set(0,0));
    stage.addEventListener('webglcontextlost', fallback, true);
    media.addEventListener('change',fallback);
    function fallback() {
        frame=0;
        visual.querySelector('canvas').hidden=true;
        visual.querySelector('canvas').style.display='none';
        root.classList.remove('is-live');
        handoff.clear();
        stage.style.removeProperty('--matte-alpha');
        route.style.removeProperty('--editorial-ink');
        copy.style.opacity='';
        copy.querySelector('.unbound-chapter').textContent=slots[0][0];
        copy.querySelector('h1').innerHTML=slots[0][1];
        copy.querySelector('.unbound-summary').textContent=slots[0][2];
        const reel = copy.querySelector('[data-showreel]');
        if(reel) reel.hidden=false;
        if(audio) void audio.context.suspend();
    }
    button.addEventListener('click', async ()=>{
        try {
            if(!audio) {
                const context=new AudioContext();
                const level=context.createGain();
                const tones = [
                    [130.81, .24], [196, .18], [261.63, .14], [329.63, .10], [587.33, .036]
                ];
                for (const [frequency, volume] of tones) {
                    const voice = context.createOscillator();
                    const balance = context.createGain();
                    voice.type = 'sine';
                    voice.frequency.value = frequency;
                    balance.gain.value = volume;
                    voice.connect(balance).connect(level);
                    voice.start();
                }
                level.connect(context.destination);
                level.gain.value = 0;
                level.gain.setTargetAtTime(.075, context.currentTime, .65);
                audio={context,level};
                await context.resume();
            } else if(audio.context.state==='running') await audio.context.suspend();
            else await audio.context.resume();
            const playing=audio.context.state==='running';
            button.setAttribute('aria-pressed',String(playing));
            button.textContent=playing?'Sound on':'Sound off';
        } catch { button.hidden=true; }
    });
    new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting;
        if(visible) { last=0;scroll(); }
        else if(audio && audio.context.state==='running') {
            void audio.context.suspend();
            button.setAttribute('aria-pressed','false');
            button.textContent='Sound off';
        }
    }).observe(stage);
    document.addEventListener('visibilitychange',()=>{last=0;schedule();});
    window.addEventListener('resize',()=>{resizeNeeded=true;measureScroll();scroll();},{passive:true});
    window.addEventListener('scroll',scroll,{passive:true});
    if(innerWidth<680) { quality.value='Performance';limit=.75; }
    resize();
    new ResizeObserver(()=>{measureScroll();scroll();}).observe(journey);
    camera.position.copy(spline.getPointAt(0));
    camera.lookAt(heroTarget);
    renderer.compile(world,camera);
    scroll();
}