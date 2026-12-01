import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const scene=new T.Scene();scene.background=new T.Color(0xb7d6d4);scene.fog=new T.FogExp2(0xb7d6d4,.014);
const camera=new T.PerspectiveCamera(55,innerWidth/innerHeight,.1,180);const r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(innerWidth,innerHeight);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;document.body.prepend(r.domElement);
scene.add(new T.HemisphereLight(0xffebbf,0x526b47,2));const sun=new T.DirectionalLight(0xffd49a,2);sun.position.set(-12,20,8);scene.add(sun);
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:1,flatShading:true});const grass=mat(0x71994a),bark=mat(0x79513a),leaf=[mat(0x315c3f),mat(0x497c49),mat(0x83a34d)],stone=mat(0x89948d);
function mesh(g,m,x,y,z,p=scene){const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}

// Original procedural artwork, generated once on load.
// Four original seamless painted ground materials.
function groundTexture(kind){const n=512,cv=document.createElement('canvas');cv.width=cv.height=n;const ctx=cv.getContext('2d');let seed=812+kind*991;const q=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const palettes=[['#718b39','#536b30','#a3ad54','#41552b','#849745'],['#756344','#94784a','#536b32','#a78a54','#4b4932'],['#a08057','#b79668','#8b6d4c','#c2a477','#765d43'],['#77796b','#555e4a','#89917b','#637b38','#a19a82']];const p=palettes[kind];ctx.fillStyle=p[0];ctx.fillRect(0,0,n,n);
function dab(x,y,rx,ry,angle,color){ctx.fillStyle=color;for(let dx of [-n,0,n])for(let dy of [-n,0,n]){if(x+dx+rx<0||x+dx-rx>n||y+dy+rx<0||y+dy-rx>n)continue;ctx.beginPath();ctx.ellipse(x+dx,y+dy,rx,ry,angle,0,Math.PI*2);ctx.fill()}}
for(let i=0;i<3500;i++)dab(q()*n,q()*n,3+q()*13,1+q()*7,q()*6,p[i%5]);
for(let i=0;i<3000;i++){let x=q()*n,y=q()*n;dab(x,y,.6+q()*2,.5+q()*1.7,q()*6,p[i%5]);}
if(kind!==2)for(let i=0;i<(kind===0?4200:1300);i++){let x=q()*n,y=q()*n;dab(x,y,2+q()*6,.65+q()*1.2,q()*6,['#526d30','#91a64d','#617e38','#a2ae58'][i%4]);}
if(kind===1)for(let i=0;i<380;i++)dab(q()*n,q()*n,3+q()*5,1+q()*3,q()*6,['#a36d36','#71492d','#c09450'][i%3]);
for(let i=0;i<[55,145,330,530][kind];i++){let x=q()*n,y=q()*n,r=1+q()*(kind===3?10:4);dab(x,y,r,r*.72,.5,'#514f46');dab(x-.6,y-1,r*.83,r*.55,.5,kind===3?'#969989':'#b4a58e');if(kind===3&&i%2===0)dab(x+1,y-1,r*.6,r*.42,.5,'#687e38');}
const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy());return t}
function organicGeometry(radius,detail,kind){const g=new T.IcosahedronGeometry(radius,detail);const p=g.attributes.position;const cols=[];const color=new T.Color();for(let i=0;i<p.count;i++){let x=p.getX(i)/radius,y=p.getY(i)/radius,z=p.getZ(i)/radius;let wave=Math.sin(x*12+y*7)*Math.cos(z*11-y*5);let k=1+wave*(kind==='rock'?.18:.1)+.07*Math.sin((x+y+z)*19);p.setXYZ(i,x*radius*k,y*radius*k,z*radius*k);color.setRGB(1,1,1).multiplyScalar(.77+.23*(y+1)/2+.1*wave);cols.push(color.r,color.g,color.b)}g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();return g}
function trunkGeometry(){const rings=10, sides=12,vertices=[],indices=[],colors=[];for(let j=0;j<=rings;j++){let t=j/rings,rad=.29*Math.pow(1-t,.7)+.045;for(let k=0;k<sides;k++){let a=k/sides*Math.PI*2,rr=rad*(1+.14*Math.sin(k*5+j*.7));if(j===0)rr*=1.6;vertices.push(Math.cos(a)*rr+.055*Math.sin(t*5),t-.5,Math.sin(a)*rr+.07*Math.sin(t*4));let v=.73+.27*(.5+.5*Math.sin(k*4.1));colors.push(v,v,v)}}for(let j=0;j<rings;j++)for(let k=0;k<sides;k++){let a=j*sides+k,b=j*sides+(k+1)%sides;indices.push(a,a+sides,b,b,a+sides,b+sides)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g}

let seed=42;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const height=(x,z)=>.85*Math.sin(x*.11)*Math.cos(z*.095)+.65*Math.sin(z*.13)+.28*Math.cos((x+z)*.24);
const pathX=z=>4*Math.sin(z*.065);
const geo=new T.PlaneGeometry(140,140,100,100);geo.rotateX(-Math.PI/2);
const pos=geo.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,height(pos.getX(i),pos.getZ(i)));geo.computeVertexNormals();
const terrainMaterial=new T.MeshStandardMaterial({roughness:1,map:groundTexture(0)});
const layers=[groundTexture(1),groundTexture(2),groundTexture(3)];
terrainMaterial.onBeforeCompile=shader=>{shader.uniforms.forestMap={value:layers[0]};shader.uniforms.dirtMap={value:layers[1]};shader.uniforms.rockMap={value:layers[2]};
shader.vertexShader='varying vec3 groundPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundPoint = position;');
shader.fragmentShader='varying vec3 groundPoint; uniform sampler2D forestMap; uniform sampler2D dirtMap; uniform sampler2D rockMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
vec2 uvGround=groundPoint.xz/4.0;
float pathDistance=abs(groundPoint.x-4.0*sin(groundPoint.z*.065));
float pathWeight=1.0-smoothstep(1.3,3.0,pathDistance);
float field=sin(groundPoint.x*.12)*cos(groundPoint.z*.10)+.35*sin(groundPoint.z*.29+groundPoint.x*.19);
float forestWeight=smoothstep(-.25,.32,field);
float rockyWeight=smoothstep(.48,.91,sin(groundPoint.x*.15+1.0)*sin(groundPoint.z*.17-2.0));
vec4 groundColor=mix(texture2D(map,uvGround),texture2D(forestMap,uvGround),forestWeight);
groundColor=mix(groundColor,texture2D(rockMap,uvGround),rockyWeight);
groundColor=mix(groundColor,texture2D(dirtMap,uvGround),pathWeight);
diffuseColor*=groundColor;`);};
terrainMaterial.customProgramCacheKey=()=> 'everwild-four-ground-v1';
mesh(geo,terrainMaterial,0,0,0);
const nodes=[];const batches=new Map();const dummy=new T.Object3D();const trunkG=trunkGeometry(),crownG=organicGeometry(1,2,'leaf'),pineG=new T.ConeGeometry(1,1,10),bladeG=new T.ConeGeometry(.12,.65,3);
function inst(g,m,x,y,z,sx,sy,sz,ry=0,rz=0){let key=g.uuid+m.uuid;if(!batches.has(key))batches.set(key,{g,m,a:[]});dummy.position.set(x,y,z);dummy.rotation.set(0,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();batches.get(key).a.push(dummy.matrix.clone())}
bark.vertexColors=true;leaf.forEach(m=>m.vertexColors=true);stone.vertexColors=true;const gold=mat(0xb4a65d),fern=mat(0x477d3a),flower=mat(0xffd6a3),purple=mat(0xb6a1d6);
for(let i=0;i<170;i++){let x=(rand()-.5)*124,z=(rand()-.5)*124;if(Math.abs(x-pathX(z))<3.5||Math.hypot(x,z)<5)continue;let y=height(x,z),h=3+rand()*4, w=.8+rand()*.6;inst(trunkG,bark,x,y+h/2,z,w,h,w);if(i%3===0){for(let j=0;j<4;j++)inst(pineG,leaf[j%3],x,y+h*.52+j*h*.16,z,w*(1.8-j*.3),h*.55,w*(1.8-j*.3),rand()*6)}else{for(let j=0;j<6;j++){let a=j*2.4,rad=j===0?0:w*.95;inst(crownG,leaf[(j+i)%3],x+Math.cos(a)*rad,y+h+Math.sin(j)*.7,z+Math.sin(a)*rad,w*1.35,w*1.1,w*1.3,rand()*6)}for(let j=0;j<3;j++)inst(trunkG,bark,x+Math.cos(j*2.1)*.35,y+h*.72,z+Math.sin(j*2.1)*.35,.5,h*.5,.5,j*2.1,.48)}nodes.push({x,z,type:'wood'});}
for(let i=0;i<95;i++){let x=(rand()-.5)*115,z=(rand()-.5)*115;if(Math.abs(x-pathX(z))<1.8)continue;let o=mesh(organicGeometry(.28+rand()*.7,1,'rock'),stone,x,height(x,z)+.2,z);o.scale.set(1.3,.62,.9);o.rotation.y=rand()*6;nodes.push({x,z,type:'rock',o});}
for(let i=0;i<2700;i++){let x=(rand()-.5)*120,z=(rand()-.5)*120;if(Math.abs(x-pathX(z))<2.1)continue;let y=height(x,z),h=.4+rand()*.9;inst(bladeG,i%5===0?gold:fern,x,y+.25*h,z,.8,h,.8,rand()*6,.2);if(i%19===0)inst(crownG,i%2?flower:purple,x,y+.38*h,z,.065,.065,.065);}
// Original low-poly bush clusters with irregular lobes, twigs and berries.
const bushG=organicGeometry(1,1,'leaf'),twigG=new T.CylinderGeometry(.025,.05,1,5),berryG=new T.SphereGeometry(.065,6,4),berry=mat(0x9c3d36);
for(let i=0;i<150;i++){let x=(rand()-.5)*112,z=(rand()-.5)*112;if(Math.abs(x-pathX(z))<2.6)continue;let y=height(x,z),w=.48+rand()*.65;for(let j=0;j<7;j++){let a=j*2.4,rad=j===0?0:w*.65;let xx=x+Math.cos(a)*rad,zz=z+Math.sin(a)*rad;inst(twigG,bark,xx,y+w*.34,zz,1,w*.7,1,a,.25);inst(bushG,leaf[(i+j)%3],xx,y+w*(j===0?.95:.57),zz,w*.62,w*.65,w*.61,a);if(i%4===0)inst(berryG,berry,xx+w*.3,y+w*.75,zz,1,1,1)}} 
for(const b of batches.values()){const o=new T.InstancedMesh(b.g,b.m,b.a.length);b.a.forEach((m,i)=>o.setMatrixAt(i,m));scene.add(o)}
// Distant layered mountain silhouettes.
for(let i=0;i<18;i++){let a=i/18*Math.PI*2;let o=mesh(new T.ConeGeometry(12+rand()*13,16+rand()*22,7),mat(i%2?0x829b99:0x708d88),Math.cos(a)*83,4,Math.sin(a)*83);o.rotation.y=rand()*6;}
const player=new T.Group();scene.add(player);const skin=mat(0xb98960),cloth=mat(0x5d4033);mesh(new T.CapsuleGeometry(.28,.45,4,8),skin,0,1.18,0,player);mesh(new T.SphereGeometry(.22,12,8),skin,0,1.79,0,player);mesh(new T.CylinderGeometry(.31,.38,.4,8),cloth,0,.8,0,player);mesh(new T.SphereGeometry(.225,12,8,0,Math.PI*2,0,Math.PI*.53),mat(0x392c24),0,1.84,0,player);mesh(new T.CylinderGeometry(.32,.33,.09,12),mat(0x30271c),0,1.02,0,player);mesh(new T.BoxGeometry(.12,.1,.06),mat(0xc8a267),0,1.02,.33,player);const legs=[-.15,.15].map(x=>mesh(new T.CapsuleGeometry(.11,.43,4,6),skin,x,.38,0,player));const arms=[-.4,.4].map(x=>mesh(new T.CapsuleGeometry(.09,.42,4,6),skin,x,1.16,0,player));
const keys=new Set();for(const b of document.querySelectorAll('[data-dir]')){const d=b.dataset.dir;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(d)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(d)}
const map={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',z:'up',s:'down',a:'left',q:'left',d:'right'};onkeydown=e=>{if(map[e.key])keys.add(map[e.key])};onkeyup=e=>keys.delete(map[e.key]);onblur=()=>keys.clear();let wood=0,rock=0;
document.querySelector('#action').onclick=()=>{const n=nodes.filter(n=>Math.hypot(n.x-player.position.x,n.z-player.position.z)<2.8).sort((a,b)=>Math.hypot(a.x-player.position.x,a.z-player.position.z)-Math.hypot(b.x-player.position.x,b.z-player.position.z))[0];if(n){if(n.type==='wood')wood++;else{rock++;scene.remove(n.o);nodes.splice(nodes.indexOf(n),1)}}document.querySelector('#status').textContent='Bois : '+wood+' · Pierre : '+rock+(n?'':' · Approche une ressource');};
let last=performance.now();function frame(now){let dt=Math.min((now-last)/1000,.05);last=now;let x=+keys.has('right')-+keys.has('left'),z=+keys.has('down')-+keys.has('up');let l=Math.hypot(x,z);if(l){player.position.x=T.MathUtils.clamp(player.position.x+x/l*dt*4,-58,58);player.position.z=T.MathUtils.clamp(player.position.z+z/l*dt*4,-58,58);player.rotation.y=Math.atan2(x,z);legs.forEach((o,i)=>o.rotation.x=Math.sin(now*.012+i*Math.PI)*.55);arms.forEach((o,i)=>o.rotation.x=-Math.sin(now*.012+i*Math.PI)*.4)}else [...legs,...arms].forEach(o=>o.rotation.x=0);player.position.y=height(player.position.x,player.position.z);camera.position.lerp(new T.Vector3(player.position.x,player.position.y+5,player.position.z+8),.12);camera.lookAt(player.position.x,player.position.y+1.1,player.position.z-1);r.render(scene,camera);requestAnimationFrame(frame)}camera.position.set(0,5,8);requestAnimationFrame(frame);onresize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();r.setSize(innerWidth,innerHeight)};