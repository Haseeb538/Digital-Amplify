import * as THREE from '../vendor/three.module.js';

export function mountSculpture(root) {
    const canvas = root.querySelector('canvas');
    const stage = canvas.parentElement;
    const renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#e7eef7');
    const camera = new THREE.PerspectiveCamera(33, 1, .1, 30);
    camera.position.set(.18, .15, 7.6);
    const studio = new THREE.Scene();
    studio.background = new THREE.Color('#becfe2');
    const panels = [[2,3,2,2.7,1.4,0xffffff],[-3,1,2,2,2,0xffffff],[1,-2,-2,2.5,2.5,0x718eb3]];
    for (const [x,y,z,w,h,color] of panels) {
        const card = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide,toneMapped:false}));
        card.position.set(x,y,z); card.lookAt(0,0,0); studio.add(card);
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(studio, .03);
    pmrem.dispose();
    studio.traverse(item => { if(item.isMesh){item.geometry.dispose();item.material.dispose();} });
    scene.environment = environment.texture;
    const finishes = {
        chrome:{color:'#b8c8d7',metalness:.96,roughness:.15},
        copper:{color:'#d58355',metalness:.9,roughness:.24},
        navy:{color:'#143e64',metalness:.24,roughness:.19},
    };
    const material = new THREE.MeshStandardMaterial(finishes.chrome);
    const sculpture = new THREE.Mesh(new THREE.TorusKnotGeometry(1.03,.29,96,14,2,3),material);
    scene.add(sculpture);
    const angle = root.querySelector('[data-rotate]');
    const surface = root.querySelector('[data-material]');
    function render() {
        if (!stage.clientWidth || !stage.clientHeight) return;
        renderer.setSize(stage.clientWidth,stage.clientHeight,false);
        camera.aspect = stage.clientWidth / stage.clientHeight;
        camera.updateProjectionMatrix();
        sculpture.rotation.set(.32,Number(angle.value) * Math.PI/180,.23);
        renderer.render(scene,camera);
    }
    canvas.hidden = false;
    stage.querySelector('img').hidden = true;
    angle.disabled = surface.disabled = false;
    angle.addEventListener('input',render);
    surface.addEventListener('change',() => {
        const finish = finishes[surface.value];
        material.color.set(finish.color);
        material.roughness = finish.roughness;
        material.metalness = finish.metalness;
        render();
    });
    new ResizeObserver(render).observe(stage);
    render();
}

