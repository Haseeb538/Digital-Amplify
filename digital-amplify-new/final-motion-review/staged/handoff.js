// Map the unit square to a perspective-projected quadrilateral.
function projectiveTransform(corners, width, height) {
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = corners;
    const ax=x1-x2, bx=x3-x2, cx=x0-x1+x2-x3;
    const ay=y1-y2, by=y3-y2, cy=y0-y1+y2-y3;
    const det=ax*by-bx*ay;
    if(Math.abs(det)<.001) return '';
    const g=(cx*by-bx*cy)/det;
    const h=(ax*cy-cx*ay)/det;
    const a=(x1-x0+g*x1)/width, b=(x3-x0+h*x3)/height;
    const d=(y1-y0+g*y1)/width, e=(y3-y0+h*y3)/height;
    return 'matrix3d('+[a,d,0,g/width,b,e,0,h/height,0,0,1,0,x0,y0,0,1].join(',')+')';
}

export function createHandoff(T, root, stage, unit, camera, width, height) {
    const slot=document.querySelector('.feature-slot');
    const face=slot.querySelector('.work-feature');
    const desktop=matchMedia('(min-width: 880px)');
    const image=face.querySelector('img');
    const neutral=new T.Quaternion();
    const end=new T.Vector3();
    const vertex=new T.Vector3();
    const corners=[[-width/2,height/2],[width/2,height/2],[width/2,-height/2],[-width/2,-height/2]];
    const projected=corners.map(()=>[0,0]);
    let ready=image.complete && image.naturalWidth>0;
    let active=false;
    let widthPx=0, heightPx=0, left=0, documentTop=0;
    let bounds;
    let actual=null;
    const sync=()=>{
        active=desktop.matches && ready && root.classList.contains('is-live');
        root.classList.toggle('has-handoff',active);
        if(!active) clear();
    };
    const refresh=()=>{
        if(!active) return;
        const rect=slot.getBoundingClientRect();
        widthPx=rect.width;
        heightPx=rect.height;
        left=rect.left;
        documentTop=rect.top+scrollY;
        bounds={width:stage.clientWidth,height:stage.clientHeight,top:parseFloat(getComputedStyle(stage).top)||0,left:stage.getBoundingClientRect().left};
    };
    const clear=()=>{
        face.style.removeProperty('transform');
        face.style.removeProperty('--feature-action-alpha');
        face.inert=false;
        root.classList.remove('is-projecting');
        actual=null;
    };
    image.addEventListener('load',()=>{ready=true;sync();refresh();});
    desktop.addEventListener('change',()=>{sync();refresh();});
    new ResizeObserver(refresh).observe(slot);
    sync();
    refresh();
    return {
        get active(){return active;},
        get alignment(){return actual;},
        resize:refresh,
        clear(){active=false;root.classList.remove('has-handoff');clear();},
        update(p, raw) {
            if(!active || !widthPx || !heightPx) return;
            if(raw>=1) { clear();return; }
            if(p<=.75) {
                face.inert=true;
                actual=null;
                root.classList.remove('is-projecting');
                return;
            }
            const blend=T.MathUtils.smootherstep(p,.77,1);
            unit.rotation.y*=1-blend;
            const tan=Math.tan(T.MathUtils.degToRad(camera.fov*.5));
            const distance=width*bounds.width/(2*tan*camera.aspect*widthPx);
            end.set(unit.position.x,unit.position.y-(1-heightPx/bounds.height)*distance*tan,unit.position.z+.123+distance);
            camera.position.lerp(end,blend);
            camera.quaternion.slerp(neutral,blend);
            camera.updateMatrixWorld();
            unit.updateMatrixWorld();
            const slotTop=documentTop-scrollY;
            const release=T.MathUtils.smoothstep(p,.935,.995);
            const carry=(slotTop-bounds.top)*release;
            for(let i=0;i<corners.length;i++){
                vertex.set(...corners[i],.123).applyMatrix4(unit.matrixWorld).project(camera);
                projected[i][0]=bounds.left+(vertex.x+1)*bounds.width/2-left;
                projected[i][1]=bounds.top+(1-vertex.y)*bounds.height/2-slotTop+carry;
            }
            face.style.transform=projectiveTransform(projected,widthPx,heightPx);
            face.style.setProperty('--feature-action-alpha',String(T.MathUtils.smoothstep(p,.948,.994)));
            face.inert=true;
            root.classList.add('is-projecting');
            actual=projected.map(([x,y])=>[x+left,y+slotTop]);
        }
    };
}
