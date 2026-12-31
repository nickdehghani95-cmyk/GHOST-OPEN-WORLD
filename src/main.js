import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const root=document.querySelector('#game');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb7a4);scene.fog=new THREE.Fog(0x9bb7a4,55,180);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,260);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;root.appendChild(renderer.domElement);
const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;pmrem.dispose();
scene.add(new THREE.HemisphereLight(0xdcecff,0x61745a,1.35));
const sun=new THREE.DirectionalLight(0xffedcf,2.4);sun.position.set(-35,55,25);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-55;sun.shadow.camera.right=55;sun.shadow.camera.top=55;sun.shadow.camera.bottom=-55;scene.add(sun);
const fill=new THREE.DirectionalLight(0xc5ddff,.65);fill.position.set(25,18,-30);scene.add(fill);
const mat=(c,r=.8,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const grass=mat(0x668d62),road=mat(0x424b4c),sidewalk=mat(0xb8b7a3),wall=mat(0xe4d9c2),roof=mat(0x795b4b),wood=mat(0x805b3d),white=mat(0xe8e5d9),glass=new THREE.MeshPhysicalMaterial({color:0x9dc6cb,roughness:.18,metalness:.2,transparent:true,opacity:.65});
function cube(parent,x,y,z,w,h,d,material){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
const ground=cube(scene,0,-.35,0,180,.6,180,grass);
cube(scene,0,-.02,0,13,.12,170,road);cube(scene,0,-.01,0,170,.12,13,road);
for(let n=-2;n<=2;n++){if(n===0)continue;cube(scene,n*27,-.01,0,10,.12,170,road);cube(scene,0,-.01,n*27,170,.12,10,road)}
for(let x=-78;x<=78;x+=13){cube(scene,x,.015,8.2,11,.16,2,sidewalk);cube(scene,x,.015,-8.2,11,.16,2,sidewalk)}
const buildings=[];
function makeHouse(x,z,interior=false){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 cube(g,0,2.1,0,10,4.2,9,wall);const r=cube(g,0,4.55,0,10.8,.65,9.8,roof);
 cube(g,0,1.35,4.58,1.5,2.7,.12,wood);
 for(const wx of [-3.1,3.1]){cube(g,wx,2.65,4.59,1.7,1.35,.1,glass);cube(g,wx,2.65,4.68,.09,1.45,.08,white);cube(g,wx,2.65,4.68,1.8,.08,.08,white)}
 if(interior){
   const room=new THREE.Group();room.position.set(x,0,z);scene.add(room);
   cube(room,0,.08,0,9.4,.15,8.4,mat(0xc6aa83));
   cube(room,0,2.1,-4.15,9.4,4.2,.15,wall);cube(room,-4.65,2.1,0,.15,4.2,8.4,wall);cube(room,4.65,2.1,0,.15,4.2,8.4,wall);
   const bed=cube(room,-2,.55,-1.7,2.6,.65,3,mat(0x536d8c));cube(room,-2,.94,-2.55,2.5,.18,.7,white);
   const shower=cube(room,3,.8,-2.5,1.4,1.6,1.4,glass);const kitchen=cube(room,2,.55,2.5,3,.9,1.1,mat(0x9a7957));
   const table=cube(room,-1,.5,2.6,1.8,.9,1.2,wood);
   return {group:g,room,bed,shower,kitchen,table};
 }
 return {group:g};
}
const home=makeHouse(-19,-18,true);
makeHouse(19,-18);makeHouse(-19,19);makeHouse(19,19);
function makeShop(x,z,label,color){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cube(g,0,2,0,10,4,8,mat(color));cube(g,0,4.2,0,10.5,.5,8.5,roof);cube(g,0,1.7,4.08,4.8,2.1,.12,glass);cube(g,0,4.7,4.35,7,.35,.15,white);return g}
makeShop(0,-39,'SHOP',0x9eae91);makeShop(39,0,'CAFE',0xc58b6a);
const park=new THREE.Group();park.position.set(38,0,38);scene.add(park);cube(park,0,.02,0,25,.15,25,mat(0x7d9d65));
for(let i=0;i<8;i++){const x=(Math.random()-.5)*18,z=(Math.random()-.5)*18;const trunk=cube(park,x,1.3,z,.45,2.6,.45,mat(0x76513a));const crown=new THREE.Mesh(new THREE.SphereGeometry(1.7,12,10),mat(0x39734c));crown.position.set(x,3.5,z);crown.castShadow=true;park.add(crown)}
cube(park,0,.2,0,5,.3,1.5,wood);
const houseLights=new THREE.PointLight(0xffd69a,3,24);houseLights.position.set(-19,3,-18);scene.add(houseLights);
function person(x,z,shirt,hairColor=0x34251c){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const skin=mat(0xd7a77e),clothes=mat(shirt,.72),pants=mat(0x33404a),hair=mat(hairColor);
 const torso=cube(g,0,1.35,0,.72,.95,.42,clothes);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.31,16,12),skin);head.position.y=2.05;head.castShadow=true;g.add(head);
 const haircap=new THREE.Mesh(new THREE.SphereGeometry(.325,16,8,0,Math.PI*2,0,Math.PI*.52),hair);haircap.position.y=2.13;g.add(haircap);
 const legs=[];for(const x0 of [-.2,.2]){const leg=cube(g,x0,.48,0,.23,.78,.28,pants);legs.push(leg)}
 for(const x0 of [-.48,.48])cube(g,x0,1.35,0,.2,.72,.2,skin);
 const feet=[];for(const x0 of [-.2,.2])feet.push(cube(g,x0,.1,.1,.28,.18,.42,mat(0x292a2b)));
 return {group:g,legs,torso,head,feet,shirt:clothes,hair};
}
const player=person(0,4,0x567c9a,0x35231c);player.group.rotation.y=Math.PI;
const residents=[person(-8,-4,0x9a6652,0x241d19),person(8,9,0x758c58,0x5c3c25),person(26,-2,0x7e6a9c,0x1b1715)];
const npcData=residents.map((p,i)=>({p,home:[-19,19,-19][i],target:new THREE.Vector3([5,-7,30][i],0,[-10,10,25][i]),mood:['خوش‌برخورد','خجالتی','پرانرژی'][i],friendship:0,phase:Math.random()*6}));
const furniture=[];const furnitureRoot=new THREE.Group();scene.add(furnitureRoot);
function addFurniture(type,x,z,rotation=0){
 const g=new THREE.Group();g.position.set(x,.12,z);g.rotation.y=rotation;furnitureRoot.add(g);
 if(type==='sofa'){cube(g,0,.35,0,2.4,.7,1,mat(0x647b80));for(const xx of [-.95,.95])cube(g,xx,.85,-.35,.45,.65,.25,mat(0x647b80))}
 if(type==='table'){cube(g,0,.65,0,1.8,.18,1.1,wood);for(const xx of [-.7,.7])for(const zz of [-.35,.35])cube(g,xx,.3,zz,.12,.65,.12,wood)}
 if(type==='plant'){const pot=new THREE.Mesh(new THREE.CylinderGeometry(.28,.2,.55,12),mat(0x9b6b4d));pot.position.y=.28;g.add(pot);const leaf=new THREE.Mesh(new THREE.SphereGeometry(.58,12,10),mat(0x39784a));leaf.position.y=.95;g.add(leaf)}
 if(type==='lamp'){cube(g,0,.85,0,.12,1.7,.12,mat(0x343b3c));const shade=new THREE.Mesh(new THREE.ConeGeometry(.42,.55,12),mat(0xe9d5a5));shade.position.y=1.85;g.add(shade)}
 furniture.push({type,group:g});return g;
}
addFurniture('sofa',-20,-17);addFurniture('table',-16,-16);addFurniture('plant',-22,-14);
const keys={};addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()});addEventListener('keyup',e=>keys[e.code]=false);
const moveEl=document.querySelector('#move');let movePointer=null,moveX=0,moveY=0;
moveEl.addEventListener('pointerdown',e=>{movePointer=e.pointerId;moveEl.setPointerCapture(e.pointerId);movePad(e)});
moveEl.addEventListener('pointermove',e=>{if(e.pointerId===movePointer)movePad(e)});
function movePad(e){const r=moveEl.getBoundingClientRect();moveX=THREE.MathUtils.clamp((e.clientX-r.left-r.width/2)/(r.width*.38),-1,1);moveY=THREE.MathUtils.clamp((e.clientY-r.top-r.height/2)/(r.height*.38),-1,1)}
function stopPad(e){if(e.pointerId===movePointer){movePointer=null;moveX=0;moveY=0}}
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>moveEl.addEventListener(ev,stopPad));
let started=false,topView=false,buildMode=false,selectedFurniture='sofa',rotation=0,day=1,gameMinutes=8*60,money=1000,jobLevel=0,inside=false,weather='آفتابی',toastTime=0,lookX=0,lookY=0;
const needs={hunger:88,energy:92,hygiene:85,social:70};
function toast(t){const el=document.querySelector('#toast');el.textContent=t;el.style.opacity=1;toastTime=2.4}
function updateHud(){for(const k in needs)document.querySelector('#'+k).style.width=Math.max(0,needs[k])+'%';document.querySelector('#money').textContent='💰 '+money.toLocaleString('fa-IR');document.querySelector('#career').textContent=jobLevel?'💼 کارمند سطح '+jobLevel:'💼 بیکار';document.querySelector('#clock').textContent='روز '+day+' · '+String(Math.floor(gameMinutes/60)%24).padStart(2,'0')+':'+String(Math.floor(gameMinutes%60)).padStart(2,'0');document.querySelector('#weather').textContent=weather==='بارانی'?'🌧️ بارانی':'☀️ '+weather}
function save(){const data={player:{x:player.group.position.x,z:player.group.position.z,rot:player.group.rotation.y},needs,money,jobLevel,day,gameMinutes,inside,topView,furniture:furniture.map(f=>({type:f.type,x:f.group.position.x,z:f.group.position.z,rot:f.group.rotation.y}))};localStorage.setItem('everyday-world-save',JSON.stringify(data));toast('بازی ذخیره شد')}
function load(){try{const d=JSON.parse(localStorage.getItem('everyday-world-save'));if(!d){toast('ذخیره‌ای پیدا نشد');return}player.group.position.set(d.player.x,0,d.player.z);player.group.rotation.y=d.player.rot;Object.assign(needs,d.needs);money=d.money;jobLevel=d.jobLevel;day=d.day;gameMinutes=d.gameMinutes;inside=!!d.inside;topView=!!d.topView;for(const f of [...furniture]){furnitureRoot.remove(f.group)}furniture.length=0;for(const f of d.furniture||[])addFurniture(f.type,f.x,f.z,f.rot);updateHud();document.querySelector('#start').classList.add('hidden');started=true;toast('ذخیره بارگذاری شد')}catch(e){toast('فایل ذخیره قابل خواندن نیست')}}
function nearestAction(){let best=null,dist=999;const p=player.group.position;const candidates=[{name:'درِ خانه',pos:new THREE.Vector3(-19,0,-13),fn:()=>enterHouse()},{name:'تخت',pos:new THREE.Vector3(-21,0,-19),fn:()=>{needs.energy=Math.min(100,needs.energy+55);gameMinutes+=90;toast('استراحت کردی')}},{name:'دوش',pos:new THREE.Vector3(-16,0,-20),fn:()=>{needs.hygiene=100;gameMinutes+=25;toast('نیاز بهداشتی برطرف شد')}},{name:'آشپزخانه',pos:new THREE.Vector3(-17,0,-15),fn:()=>{needs.hunger=100;money=Math.max(0,money-15);gameMinutes+=20;toast('غذا خوردی · هزینه ۱۵')}},{name:'فروشگاه',pos:new THREE.Vector3(0,0,-34),fn:()=>{if(money>=30){money-=30;needs.hunger=Math.min(100,needs.hunger+35);toast('خوراکی خریدی')}else toast('پول کافی نداری')}},{name:'محل کار',pos:new THREE.Vector3(39,0,0),fn:()=>{money+=120+jobLevel*25;jobLevel=Math.min(10,jobLevel+1);needs.energy=Math.max(0,needs.energy-12);gameMinutes+=180;toast('شیفت کاری تمام شد · درآمد دریافت کردی')}}];
 for(const c of candidates){const d=p.distanceTo(c.pos);if(d<dist){dist=d;best=c}}for(const n of npcData){const d=p.distanceTo(n.p.group.position);if(d<dist){dist=d;best={name:'همسایه',fn:()=>{n.friendship=Math.min(100,n.friendship+18);needs.social=Math.min(100,needs.social+22);gameMinutes+=8;toast('با همسایه صحبت کردی · دوستی '+n.friendship+'٪')}}}}if(best&&dist<5){best.fn();updateHud()}else toast('به یک وسیله یا شخصیت نزدیک‌تر شو')}
function enterHouse(){const p=player.group.position;const d=p.distanceTo(new THREE.Vector3(-19,0,-18));if(d<8){inside=!inside;toast(inside?'وارد خانه شدی':'از خانه خارج شدی');if(inside){player.group.position.set(-19,0,-23)}else player.group.position.set(-19,0,-12)}}
function toggleBuild(){buildMode=!buildMode;document.querySelector('#buildPanel').classList.toggle('hidden',!buildMode);toast(buildMode?'حالت ساخت فعال شد':'حالت ساخت بسته شد')}
function placeSelected(){const cost={sofa:120,table:80,plant:45,lamp:65}[selectedFurniture];if(money<cost){toast('پول کافی نیست');return}money-=cost;const p=player.group.position;addFurniture(selectedFurniture,p.x+Math.sin(player.group.rotation.y)*2,p.z+Math.cos(player.group.rotation.y)*2,rotation);updateHud();toast('وسیله خریداری و قرار داده شد')}
document.querySelectorAll('[data-furniture]').forEach(b=>b.addEventListener('click',()=>{selectedFurniture=b.dataset.furniture;placeSelected()}));
document.querySelector('#rotate').onclick=()=>{rotation+=Math.PI/4;toast('زاویه وسیله تغییر کرد')};document.querySelector('#doneBuild').onclick=toggleBuild;
document.querySelector('#camera').onclick=()=>{topView=!topView;document.querySelector('#camera').textContent='دوربین: '+(topView?'از بالا':'سوم‌شخص')};
document.querySelector('#build').onclick=toggleBuild;document.querySelector('#interact').onclick=nearestAction;document.querySelector('#job').onclick=()=>{player.group.position.set(39,0,4);nearestAction()};
document.querySelector('#save').onclick=save;document.querySelector('#custom').onclick=()=>document.querySelector('#customPanel').classList.remove('hidden');
let outfitIndex=0,hairIndex=0;const outfits=[0x567c9a,0x8a5e48,0x536f4e,0x705c91],hairs=[0x35231c,0x8a5831,0x191919,0xb18a54];
document.querySelector('#outfit').onclick=()=>{outfitIndex=(outfitIndex+1)%outfits.length;player.shirt.color.setHex(outfits[outfitIndex]);toast('لباس تغییر کرد')};document.querySelector('#hair').onclick=()=>{hairIndex=(hairIndex+1)%hairs.length;player.hair.color.setHex(hairs[hairIndex]);toast('مدل/رنگ مو تغییر کرد')};document.querySelector('#doneCustom').onclick=()=>document.querySelector('#customPanel').classList.add('hidden');
document.querySelector('#play').onclick=()=>{started=true;document.querySelector('#start').classList.add('hidden');toast('به محله خوش آمدی')};document.querySelector('#load').onclick=load;
function startGame(){started=true;document.querySelector('#start').classList.add('hidden')}
function update(dt){
 if(!started)return;
 const forward=(keys.KeyW||keys.ArrowUp?-1:0)+(keys.KeyS||keys.ArrowDown?1:0)-moveY;
 const side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+moveX;
 const moving=Math.abs(forward)+Math.abs(side)>.08;
 const angle=Math.atan2(side,-forward);
 if(moving){player.group.rotation.y=THREE.MathUtils.damp(player.group.rotation.y,angle,9,dt);const dir=new THREE.Vector3(Math.sin(angle),0,-Math.cos(angle));player.group.position.addScaledVector(dir,dt*5.2*Math.min(1,Math.hypot(forward,side)));player.legs.forEach((l,i)=>l.position.y=.48+Math.sin(performance.now()*.012+i*Math.PI)*.08)}
 gameMinutes+=dt*1.5;if(gameMinutes>=1440){gameMinutes-=1440;day++}
 needs.hunger=Math.max(0,needs.hunger-dt*.17);needs.energy=Math.max(0,needs.energy-dt*.09);needs.hygiene=Math.max(0,needs.hygiene-dt*.055);if(moving)needs.energy=Math.max(0,needs.energy-dt*.025);
 npcData.forEach((n,i)=>{n.phase+=dt;if(n.p.group.position.distanceTo(n.target)<1.2||n.phase>18){n.target.set((Math.sin(n.phase*.31+i)*1)*30,0,(Math.cos(n.phase*.27+i)*1)*30);n.phase=0}const v=n.target.clone().sub(n.p.group.position);if(v.length()>1){v.normalize();n.p.group.position.addScaledVector(v,dt*1.15);n.p.group.rotation.y=Math.atan2(v.x,v.z)}});
 const hour=gameMinutes/60%24;const daylight=THREE.MathUtils.clamp(Math.sin((hour-6)/12*Math.PI),.08,1);sun.intensity=.25+daylight*2.2;scene.background.setHSL(.32,.18,.17+daylight*.32);scene.fog.color.copy(scene.background);houseLights.intensity=hour<6||hour>19?5:1.2;
 if(Math.floor(gameMinutes/60)%6===0&&Math.random()<dt*.018)weather=weather==='آفتابی'?'بارانی':'آفتابی';
 if(topView){const target=new THREE.Vector3(player.group.position.x,24,player.group.position.z+.1);camera.position.lerp(target,1-Math.exp(-4*dt));camera.rotation.set(-Math.PI/2,0,0);camera.lookAt(player.group.position.x,0,player.group.position.z)}
 else{const offset=new THREE.Vector3(0,5.3,9).applyAxisAngle(new THREE.Vector3(0,1,0),player.group.rotation.y);const target=player.group.position.clone().add(offset);camera.position.lerp(target,1-Math.exp(-5*dt));camera.lookAt(player.group.position.x,1.35,player.group.position.z)}
 updateHud();if(toastTime>0&&(toastTime-=dt)<=0)document.querySelector('#toast').style.opacity=0;
}
document.querySelector('#hint').textContent='WASD حرکت · E تعامل · C دوربین · B ساخت · R چرخش';
addEventListener('keydown',e=>{if(e.code==='KeyE')nearestAction();if(e.code==='KeyC')document.querySelector('#camera').click();if(e.code==='KeyB')toggleBuild();if(e.code==='KeyR')rotation+=Math.PI/4});
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);update(dt);renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.35))});
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
updateHud();
