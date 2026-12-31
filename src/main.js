import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const root=document.querySelector('#game');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x101b2c);scene.fog=new THREE.FogExp2(0x101b2c,.0085);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,900);camera.position.set(0,7,13);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;root.appendChild(renderer.domElement);
const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;pmrem.dispose();
const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.42,.62,.84));
scene.add(new THREE.HemisphereLight(0x9fc9ff,0x263040,1.35));
const moon=new THREE.DirectionalLight(0xb4d5ff,2.2);moon.position.set(-45,70,30);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);moon.shadow.camera.left=-90;moon.shadow.camera.right=90;moon.shadow.camera.top=90;moon.shadow.camera.bottom=-90;moon.shadow.bias=-.0002;scene.add(moon);
const cyan=new THREE.PointLight(0x00cfff,45,80);cyan.position.set(-20,12,-18);scene.add(cyan);const pink=new THREE.PointLight(0xff286b,40,70);pink.position.set(35,10,20);scene.add(pink);
const mat=(color,rough=.8,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const asphalt=mat(0x202a36,.92),windowMat=new THREE.MeshStandardMaterial({color:0x8bc9e5,emissive:0x1b6380,emissiveIntensity:.75,roughness:.28}),glass=new THREE.MeshPhysicalMaterial({color:0x172b3b,metalness:.65,roughness:.16,transparent:true,opacity:.88});
function box(parent,x,y,z,sx,sy,sz,material){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const ground=box(scene,0,-.55,0,500,1,500,mat(0x18232c,1));
for(let i=-4;i<=4;i++){const p=i*38;box(scene,p,.02,0,12,.12,330,asphalt);box(scene,0,.02,p,330,.12,12,asphalt)}
const buildings=[];
for(let gx=-4;gx<=4;gx++)for(let gz=-4;gz<=4;gz++){if(Math.abs(gx)<=1&&Math.abs(gz)<=1)continue;const x=gx*38+(Math.random()-.5)*8,z=gz*38+(Math.random()-.5)*8,w=12+Math.random()*11,d=12+Math.random()*11,h=12+Math.random()*48;const colors=[0x394653,0x48515d,0x293d4b,0x51515a,0x34404a];const b=box(scene,x,h/2,z,w,h,d,mat(colors[Math.floor(Math.random()*colors.length)],.76,.18));buildings.push(b);for(let y=3;y<h-2;y+=4)for(let xx=-w/2+1.4;xx<w/2-1;xx+=3)if(Math.random()>.3)box(scene,x+xx,y,z+d/2+.065,1.2,1.4,.08,Math.random()>.65?new THREE.MeshBasicMaterial({color:0x00dfff}):windowMat)}
const ocean=new THREE.Mesh(new THREE.PlaneGeometry(500,180,60,30),new THREE.MeshPhysicalMaterial({color:0x07384e,metalness:.45,roughness:.2,transparent:true,opacity:.94,clearcoat:1,clearcoatRoughness:.12}));ocean.rotation.x=-Math.PI/2;ocean.position.set(0,-.12,-210);scene.add(ocean);
box(scene,0,.1,-110,100,.5,20,mat(0x554c43,.9));for(let i=-45;i<=45;i+=9)box(scene,i,1.1,-110,1,2,1,mat(0x32383d));
for(let x=-170;x<=170;x+=38)for(let z=-170;z<=170;z+=38){if(Math.abs(x%76)<10&&Math.abs(z%76)<10)continue;box(scene,x,3,z,.16,6,.16,mat(0x111820,.45,.25));box(scene,x,6,z,.8,.14,.25,mat(0x333d46));const lamp=new THREE.PointLight(0xffc98b,5,16);lamp.position.set(x,5.7,z);scene.add(lamp)}
const car=new THREE.Group();scene.add(car);const body=mat(0x9d153d,.28,.72),rubber=mat(0x090b0f,.9),rim=mat(0x9daab3,.24,.85);
box(car,0,.85,0,2.2,.72,4.2,body);box(car,0,1.43,-.25,1.75,.72,2.15,glass);box(car,0,1.1,2.02,1.8,.12,.08,new THREE.MeshBasicMaterial({color:0xff286b}));
for(const x of [-.78,.78]){box(car,x,.48,1.88,.42,.18,.12,mat(0xffe6bd,.2));box(car,x,.5,-2.05,.42,.2,.1,new THREE.MeshBasicMaterial({color:0xff286b}))}
const wheels=[];for(const x of [-1.12,1.12])for(const z of [-1.35,1.35]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.28,18),rubber);w.rotation.z=Math.PI/2;w.position.set(x,.48,z);w.castShadow=true;car.add(w);wheels.push(w);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.3,14),rim);hub.rotation.z=Math.PI/2;hub.position.copy(w.position);car.add(hub)}
const marker=new THREE.Group();scene.add(marker);const ring=new THREE.Mesh(new THREE.TorusGeometry(3,.16,10,48),new THREE.MeshBasicMaterial({color:0x00dfff}));ring.rotation.x=Math.PI/2;ring.position.y=.2;marker.add(ring);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,9,12,1,true),new THREE.MeshBasicMaterial({color:0x00dfff,transparent:true,opacity:.16}));beam.position.y=4.5;marker.add(beam);marker.position.set(65,0,-70);
const keys={},held={left:false,right:false,gas:false,brake:false};addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=false);
document.querySelectorAll('[data-key]').forEach(el=>{const k=el.dataset.key;const on=e=>{e.preventDefault();held[k]=true;el.classList.add('active')},off=e=>{e.preventDefault();held[k]=false;el.classList.remove('active')};el.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,off))});
let started=false,speed=0,steer=0,missionDone=false,cash=2500,toastTimer=0;const toast=document.querySelector('#toast');function announce(t){toast.textContent=t;toast.style.opacity=1;toastTimer=2.8}
document.querySelector('#play').addEventListener('click',()=>{started=true;document.querySelector('#start').style.display='none';announce('WELCOME TO NEON CITY')});
const clock=new THREE.Clock();
function update(dt){if(!started)return;const gas=held.gas||keys.KeyW||keys.ArrowUp,brake=held.brake||keys.KeyS||keys.ArrowDown,left=held.left||keys.KeyA||keys.ArrowLeft,right=held.right||keys.KeyD||keys.ArrowRight;speed+=((gas?22:0)-(brake?34:0)-(gas||brake?0:8))*dt;speed=THREE.MathUtils.clamp(speed,-8,42);steer=THREE.MathUtils.damp(steer,(left?1:0)-(right?1:0),5,dt);car.rotation.y+=steer*dt*(.65+Math.abs(speed)*.025)*Math.sign(speed||1);const forward=new THREE.Vector3(Math.sin(car.rotation.y),0,Math.cos(car.rotation.y));car.position.addScaledVector(forward,speed*dt);car.position.x=THREE.MathUtils.clamp(car.position.x,-185,185);car.position.z=THREE.MathUtils.clamp(car.position.z,-185,185);
for(const b of buildings){const p=b.geometry.parameters;if(Math.abs(car.position.x-b.position.x)<p.width/2+1.25&&Math.abs(car.position.z-b.position.z)<p.depth/2+2.2){car.position.addScaledVector(forward,-speed*dt*1.25);speed*=.35}}
wheels.forEach(w=>w.rotation.x-=speed*dt*2);const target=car.position.clone().add(new THREE.Vector3(0,5.2,10.5).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y));camera.position.lerp(target,1-Math.exp(-4*dt));camera.lookAt(car.position.x,1.1,car.position.z);ring.rotation.z+=dt*.65;beam.material.opacity=.13+Math.sin(performance.now()*.003)*.05;
if(!missionDone&&car.position.distanceTo(marker.position)<8){missionDone=true;cash+=1500;document.querySelector('#objective').textContent='First run complete — explore the city';document.querySelector('#cash').textContent='$ '+cash.toLocaleString();announce('OBJECTIVE COMPLETE · +$1,500')}
document.querySelector('#speed').innerHTML=String(Math.round(Math.abs(speed)*3.6)).padStart(3,'0')+' <small>KM/H</small>';document.querySelector('#wanted').textContent='WANTED '+(speed>32?'★★☆':'☆☆☆');if(toastTimer>0&&((toastTimer-=dt)<=0))toast.style.opacity=0}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);update(dt);ocean.position.z=-210+Math.sin(performance.now()*.00025)*.35;composer.render()}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))});
document.addEventListener('visibilitychange',()=>{if(document.hidden){speed=0;Object.keys(held).forEach(k=>held[k]=false)}});
