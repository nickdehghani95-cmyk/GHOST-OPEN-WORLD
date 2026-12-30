import * as THREE from 'three';
const scene=new THREE.Scene();scene.background=new THREE.Color(0xaab99b);scene.fog=new THREE.Fog(0xaab99b,85,260);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,500);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance',precision:'highp'});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.useLegacyLights=false;document.body.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe8f0df,0x73785a,2));
const sun=new THREE.DirectionalLight(0xfff1d8,2.1);sun.position.set(-35,55,25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.near=1;sun.shadow.camera.far=180;sun.shadow.bias=-0.00015;sun.shadow.normalBias=0.025;scene.add(sun);
const textureLoader=new THREE.TextureLoader();
function loadPhotoTexture(path,rx,ry){const t=textureLoader.load(path);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t}
const grassPhoto=loadPhotoTexture('/textures/grass_path_2_diff_1k.jpg',24,24);
const asphaltPhoto=loadPhotoTexture('/textures/asphalt_floor_diff_1k.jpg',3,42);
const rockPhoto=loadPhotoTexture('/textures/rock_ground_diff_1k.jpg',2,2);
const mat=(color,roughness=1,map=null)=>new THREE.MeshStandardMaterial({color,roughness,map});
const grass=mat(0xffffff,1,grassPhoto),roadMat=mat(0xffffff,1,asphaltPhoto),lineMat=mat(0xe7dfb9),yellow=mat(0xd8b33c),red=mat(0xc82e25),glass=mat(0x687d80),rubber=mat(0x202020),rim=mat(0xb8b8b2),bark=mat(0x58452d),leaf=mat(0x355d2d),rockMat=mat(0xffffff,1,rockPhoto);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(800,800),grass);ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
function roadX(z){return Math.sin(z*.012)*10+Math.sin(z*.031)*2.2}
const verts=[],indices=[];const segments=420,step=1.5;
for(let i=0;i<=segments;i++){let z=-80+i*step,cx=roadX(z);verts.push(cx-7,0,z,cx+7,0,z);if(i<segments){let n=i*2;indices.push(n,n+1,n+2,n+1,n+3,n+2)}}
const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));rg.setIndex(indices);rg.computeVertexNormals();const road=new THREE.Mesh(rg,roadMat);road.receiveShadow=true;scene.add(road);
function strip(xoff,width,color){const g=new THREE.BufferGeometry(),v=[],ix=[];for(let i=0;i<=segments;i++){let z=-80+i*step,x=roadX(z)+xoff;v.push(x-width/2,.025,z,x+width/2,.025,z);if(i<segments){let n=i*2;ix.push(n,n+1,n+2,n+1,n+3,n+2)}}g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();let m=new THREE.Mesh(g,color);scene.add(m)}
strip(-6.55,.18,lineMat);strip(6.55,.18,lineMat);
for(let z=-75;z<550;z+=9){let cx=roadX(z);let dash=new THREE.Mesh(new THREE.BoxGeometry(.16,.035,3.8),lineMat);dash.position.set(cx,.035,z);scene.add(dash)}
function tree(x,z,s=1){let g=new THREE.Group();let trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.2*s,2.8*s,6),bark);trunk.position.y=1.4*s;trunk.castShadow=true;g.add(trunk);for(let i=0;i<3;i++){let crown=new THREE.Mesh(new THREE.DodecahedronGeometry(1.05*s,0),leaf);crown.scale.set(1.2,.42,1);crown.position.set((i-1)*.12*s,2.9*s+i*.48*s,0);crown.castShadow=true;g.add(crown)}g.position.set(x,0,z);scene.add(g)}
function rock(x,z,s=1){let r=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),rockMat);r.scale.set(1.5,.7,1);r.position.set(x,.35*s,z);r.rotation.y=Math.random()*2;r.castShadow=true;scene.add(r)}
for(let z=-65;z<500;z+=22){let cx=roadX(z);tree(cx-13-Math.random()*8,z, .7+Math.random()*.55);if(Math.random()>.25)tree(cx+14+Math.random()*9,z-8,.65+Math.random()*.5);if(Math.random()>.55)rock(cx+(Math.random()>.5?1:-1)*(10+Math.random()*8),z+7,.7+Math.random()*.8)}
function box(parent,w,h,d,material,x,y,z){let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const car=new THREE.Group();scene.add(car);
box(car,2.15,.52,4.1,red,0,.78,0);box(car,1.65,.58,1.9,red,0,1.22,-.15);
let windshield=new THREE.Mesh(new THREE.BoxGeometry(1.52,.48,.12),glass);windshield.position.set(0,1.35,.72);windshield.rotation.x=-.25;car.add(windshield);
box(car,1.55,.12,1.2,mat(0x353b3a),0,1.45,-.75);
for(let x of [-1.12,1.12])for(let z of [-1.28,1.28]){let w=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.22,16),rubber);w.rotation.z=Math.PI/2;w.position.set(x,.48,z);w.castShadow=true;car.add(w);let hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.235,12),rim);hub.rotation.z=Math.PI/2;hub.position.copy(w.position);car.add(hub)}
for(let x of [-.72,.72]){let lamp=new THREE.Mesh(new THREE.BoxGeometry(.38,.13,.06),mat(0xffe6ad));lamp.position.set(x,.82,2.06);car.add(lamp)}
car.position.set(0,0,0);
const state={running:false,paused:false,z:0,speed:0,steer:0,keys:{}};const $=id=>document.getElementById(id);
function start(){state.running=true;state.paused=false;state.z=0;state.speed=0;state.steer=0;car.position.set(0,0,0);$('menu').classList.add('hidden');$('hud').style.display='block';$('controls').style.display='flex';$('pause').style.display='block'}
$('start').onclick=start;$('pause').onclick=()=>{if(!state.running)return;state.paused=!state.paused;$('pause').textContent=state.paused?'▶':'Ⅱ'};
document.querySelectorAll('[data-key]').forEach(b=>{let k=b.dataset.key;const on=e=>{e.preventDefault();state.keys[k]=true},off=e=>{e.preventDefault();state.keys[k]=false};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,off))});
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')state.keys.left=true;if(e.key==='ArrowRight'||e.key==='d')state.keys.right=true;if(e.key==='ArrowUp'||e.key==='w')state.keys.gas=true;if(e.key==='ArrowDown'||e.key==='s')state.keys.brake=true});
addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='a')state.keys.left=false;if(e.key==='ArrowRight'||e.key==='d')state.keys.right=false;if(e.key==='ArrowUp'||e.key==='w')state.keys.gas=false;if(e.key==='ArrowDown'||e.key==='s')state.keys.brake=false});
let last=performance.now();function animate(now){requestAnimationFrame(animate);let dt=Math.min((now-last)/1000,.04);last=now;if(state.running&&!state.paused){state.speed=THREE.MathUtils.clamp(state.speed+(state.keys.gas?38:state.keys.brake?-75:-10)*dt,0,125);let turn=(state.keys.left?1:0)-(state.keys.right?1:0);state.steer=THREE.MathUtils.damp(state.steer,turn,.16,dt);state.z+=state.speed*dt*.22;car.position.z=state.z;car.position.x=roadX(state.z)+state.steer*2.7;car.rotation.y=-state.steer*.12-(roadX(state.z+2)-roadX(state.z-2))*.035;let target=new THREE.Vector3(car.position.x+Math.sin(car.rotation.y)*1.5,4.8,car.position.z-9.5);camera.position.lerp(target,.09);camera.lookAt(car.position.x,1,car.position.z+7);$('speed').textContent=Math.round(state.speed)}renderer.render(scene,camera)}
camera.position.set(0,4.8,-9.5);camera.lookAt(0,1,7);requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
