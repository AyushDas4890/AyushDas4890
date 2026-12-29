import {THREE,mat,mesh,box,tex,slab,letters,cursor,loadFonts,RoundedBoxGeometry} from './engine.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const $=q=>document.querySelector(q),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[
 {id:'home',name:'Ayush Das',text:'I build AI agents, ML models and the apps around them.',links:[['Portfolio','https://portfolio-website-zeta-topaz-84.vercel.app/'],['GitHub','https://github.com/AyushDas4890']]},
 {id:'relay',name:'Relay',text:'Team chat, docs, tasks and a calendar in one place, with a bot that runs reminders and recaps.',links:[['Open Relay','https://relayhq.pages.dev'],['Code','https://github.com/AyushDas4890/R-E-L-A-Y']]},
 {id:'island',name:'Dynamic Island',text:'A small pill at the top of your Windows screen for music, timers, notifications and Claude Code.',links:[['Download','https://github.com/AyushDas4890/Dynamic_Island_for_Windows/releases/latest'],['Code','https://github.com/AyushDas4890/Dynamic_Island_for_Windows']]},
 {id:'book',name:'PocketForge',text:'Coding agents that research, write and illustrate a finished ebook, with a saved source behind every statistic.',links:[['Example and code','https://github.com/AyushDas4890/PocketForge']]},
 {id:'metro',name:'MetroSched',text:'Decides which metro trains run tomorrow and gives a plain reason for each one.',links:[['Code','https://github.com/AyushDas4890/metrosched']]},
 {id:'agents',name:'Research Assistant',text:'Five agents plan, search, read, critique and write a sourced report.',links:[['Try it','https://ayushdas4890-ai-research-assistant-pipeline-app-1sjuvf.streamlit.app/'],['Code','https://github.com/AyushDas4890/AI-Research-Assistant-Pipeline']]}];
async function main(){
 await loadFonts();
 const dark=matchMedia('(prefers-color-scheme:dark)').matches,bg=dark?'#15161b':'#e4e1d9';
 const r=new THREE.WebGLRenderer({canvas:$('canvas'),antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 const s=new THREE.Scene();s.background=new THREE.Color(bg);s.fog=new THREE.Fog(bg,22,36);s.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=dark?.55:.38;
 const cam=new THREE.PerspectiveCamera(26,1,.1,200),L=new THREE.DirectionalLight('#fff',dark?2.4:1.35);L.position.set(-7,13,10);L.castShadow=true;L.shadow.mapSize.set(2048,2048);Object.assign(L.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:45});L.shadow.bias=-.0005;L.shadow.normalBias=.03;L.shadow.radius=6;s.add(L,new THREE.HemisphereLight('#fff',dark?'#2a2c35':'#c9c3b6',dark?.6:.5));
 // floor
 const nx=47,nz=46,st=.72,z0=18.2,N=nx*nz,F=new THREE.InstancedMesh(new RoundedBoxGeometry(st*.93,3.4,st*.93,3,.09),mat('#fff',{roughness:.38}),N);F.castShadow=F.receiveShadow=true;F.frustumCulled=false;s.add(F);
 const rnd=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5;return v-Math.floor(v)},a=new THREE.Color(dark?'#22242b':'#f1eee6'),b=new THREE.Color(dark?'#363944':'#d8d4c9'),c=new THREE.Color(),B=[];
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const n=i*nz+j,x=(i-(nx-1)/2)*st,z=z0-j*st,q=rnd(i,j);c.lerpColors(a,b,q*.8);if(rnd(j+3,i+7)<.05)c.set(['#ff5a36','#1fae69','#f2a900','#5b8cff'][(i+j)%4]);F.setColorAt(n,c);const k=Math.max(0,-z-1.4);B.push({x,z,h:q*.16+Math.min(k*.19,2.1)*(.35+q),y:0,v:0})}
 const base=mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshStandardMaterial({color:a.clone().multiplyScalar(.45)}),[0,-2.3,-12.6]);base.rotation.x=-Math.PI/2;s.add(base);
 // exhibits
 const E=P.map(()=>{const g=new THREE.Group();g.position.y=-9;g.visible=false;s.add(g);return g}),home=letters('AYUSH DAS',2.08,.95,mat('#ff4a22',{roughness:.34,clearcoat:.5}),.08,.05);
 home.forEach(l=>{l.geometry.computeBoundingBox();const q=l.geometry.boundingBox,cx=(q.min.x+q.max.x)/2;l.geometry.translate(-cx,0,0);l.userData={x:l.userData.x+cx-home.width/2,y:0,v:0,a:0,w:0};E[0].add(l)});
 Promise.all(['relay','island1','island2','book','pages','metro','agents'].map(n=>tex(n+'.webp'))).then(([re,i1,i2,bk,pg,me,ag])=>{
  const add=(g,m,p,ry=0)=>{m.position.set(...p);m.rotation.y=ry;E[g].add(m)};
  add(1,slab(re,10,10*733/1678,{r:.24,depth:.34,side:'#fff3e8',glow:.82}),[0,2.1,0]);
  add(2,slab(i1,6.4,6.4*416/1076,{r:.9,depth:.5,side:'#0c0c10',glow:.92}),[-2.1,3.4,0],.12);add(2,slab(i2,7,7*252/884,{r:.36,depth:.4,side:'#050507',glow:.92}),[1.6,.85,1.3],-.1);
  const K=new THREE.Group(),w=3.3,h=4.95,d=.7,nav=mat('#1d2b45'),cv=slab(bk,w,h,{r:.05,depth:.03,side:'#1d2b45',glow:.7});cv.position.z=d/2;K.add(cv,box(w,h,.1,.04,nav,[0,0,-d/2]),box(.12,h,d+.02,.05,nav,[-w/2+.05,0,-.03]),box(w-.18,h-.2,d-.08,.02,mat('#fbf6ea',{roughness:.8,clearcoat:0}),[.03,0,-.03]));add(3,K,[-3.2,2.2,.4],.35);
  add(3,slab(pg,7.2,7.2*630/794,{r:.04,depth:.04,side:'#fffdf7',glow:.74}),[2.6,2.4,-.6],-.16);
  add(4,slab(me,8.4,8.4*905/1560,{r:.2,depth:.35,side:'#0d2430',glow:.95,boost:1.4}),[0,2.25,0]);
  add(5,slab(ag,10.4,10.4*504/1440,{r:.12,depth:.08,side:'#fff',glow:.78}),[0,2.1,0]);$('nav').dataset.ready='1'});
 const C=[['PLANNER','#ff6a3c',-6.6,4.35],['SEARCHER','#1fae69',-2.5,4.6],['CRITIC','#f2a900',1.5,4.45],['WRITER','#5b8cff',5,4.5]].map(([n,k,x,y],i)=>{const g=cursor(n,k,1);g.userData={x,y,i,p:new THREE.Vector3(x,y,1),v:new THREE.Vector3()};s.add(g);return g});
 // input
 let cur=0,yaw=0,tilt=0,ty=0,tt=0,down=null,moved=0,seen=-9;const m=new THREE.Vector2(9,9),ray=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),1),face=new THREE.Plane(new THREE.Vector3(0,0,1),-1.6),hit=new THREE.Vector3(),at=new THREE.Vector3(0,0,99),fly=new THREE.Vector3(),waves=[];let onFloor=false;
 const cv=$('canvas'),aim=e=>{m.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(m,cam);onFloor=!!ray.ray.intersectPlane(floor,hit)&&hit.z>-9;if(onFloor)at.copy(hit);if(ray.ray.intersectPlane(face,hit)){fly.copy(hit);seen=now}};
 let now=0;
 cv.onpointerdown=e=>{down=[e.clientX,e.clientY,ty,tt];moved=0;cv.setPointerCapture(e.pointerId);aim(e)};
 cv.onpointermove=e=>{aim(e);if(down){const dx=e.clientX-down[0],dy=e.clientY-down[1];moved=Math.max(moved,Math.hypot(dx,dy));ty=Math.max(-.75,Math.min(.75,down[2]-dx*.0035));tt=Math.max(-.12,Math.min(.4,down[3]+dy*.0022))}};
 cv.onpointerleave=()=>{onFloor=false;seen=-9};
 cv.onpointerup=e=>{aim(e);if(moved<6){const h=cur===0&&ray.intersectObjects(home)[0];if(h){const u=h.object.userData;u.v=9;u.w=(m.x<0?-1:1)*Math.PI*2;waves.push({x:u.x,z:0,t:now,p:1})}else if(onFloor)waves.push({x:at.x,z:at.z,t:now,p:1.5})}down=null;if(e.pointerType!=='mouse'){onFloor=false;seen=now-1.5}};cv.onpointercancel=()=>{down=null};
 const show=i=>{cur=i;ty=tt=0;seen=-9;const p=P[i];document.querySelectorAll('nav button').forEach((q,k)=>q.setAttribute('aria-pressed',k===i));$('#n').textContent=p.name;$('#d').textContent=p.text;$('#l').replaceChildren(...p.links.map(([t,h])=>Object.assign(document.createElement('a'),{textContent:t,href:h})));waves.push({x:0,z:0,t:now,p:1.8})};
 P.forEach((p,i)=>{const q=document.createElement('button');q.textContent=i?p.name:'Start';q.onclick=()=>show(i);$('nav').append(q)});
 addEventListener('keydown',e=>{if(e.key==='ArrowRight')show((cur+1)%P.length);if(e.key==='ArrowLeft')show((cur+P.length-1)%P.length)});
 let dist=20;const size=()=>{const w=innerWidth,h=innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dist=Math.max(23,10.9/(Math.tan(13*Math.PI/180)*cam.aspect));s.fog.near=dist+2;s.fog.far=dist+16};addEventListener('resize',size);size();show(0);waves.length=0;
 const M=new THREE.Matrix4(),clock=new THREE.Clock(),v3=new THREE.Vector3();
 r.setAnimationLoop(()=>{const real=Math.min(clock.getDelta(),1),dt=Math.min(real,.033);now+=dt;const T=calm?0:now;
  while(waves[0]&&now-waves[0].t>3)waves.shift();
  for(let n=0;n<N;n++){const o=B[n];let y=.17*Math.sin(T*1.3+o.x*.55+o.z*.5);if(onFloor&&!down){const d=(o.x-at.x)**2+(o.z-at.z)**2;if(d<9)y+=1.05*Math.exp(-d/1.5)}
   for(const w of waves){const u=now-w.t,q=Math.hypot(o.x-w.x,o.z-w.z)-u*8;y+=w.p*Math.exp(-q*q*.7-u*1.3)}
   o.v+=((y-o.y)*130-o.v*15)*dt;o.y+=o.v*dt;M.makeTranslation(o.x,-2.8+o.h+o.y,o.z);F.setMatrixAt(n,M)}F.instanceMatrix.needsUpdate=true;
  E.forEach((g,i)=>{const t=i===cur?0:-9.5;g.position.y+=(t-g.position.y)*(1-Math.exp(-real*(i===cur?5:7)));g.visible=g.position.y>-8.5;if(i&&i===cur){g.rotation.y=calm?0:.14*Math.sin(T*.8)+m.x*(Math.abs(m.x)>1?0:.12);g.rotation.x=calm?0:.03*Math.sin(T*.9+1)}});
  home.forEach((l,i)=>{const u=l.userData;u.v+=(-u.y*60-u.v*5)*dt;u.y+=u.v*dt;u.a+=(u.w-u.a)*(1-Math.exp(-dt*4));if(Math.abs(u.w-u.a)<.01&&u.w){u.a=u.w=0}l.position.set(u.x,.12+.12*Math.sin(T*1.3-i*.7)+Math.max(u.y,-.3),0);l.rotation.y=u.a});
  const chase=now-seen<2.5&&!down;C.forEach(g=>{const u=g.userData,k=u.i;if(chase){const w=T*1.1+k*1.57;v3.set(fly.x+1.7*Math.cos(w),fly.y+.6+.9*Math.sin(w),1.6+k*.12)}else{const e=cur>0;v3.set((e?[-7.6,-7.2,6.2,6.6][k]:u.x)+.35*Math.sin(T*.9+k*1.7),(e?[1.5,3.5,4.4,1.9][k]:u.y)+.18*Math.sin(T*1.2+k),1)};u.v.addScaledVector(v3.sub(u.p),dt*(26-k*4)).multiplyScalar(Math.exp(-dt*6.5));u.p.addScaledVector(u.v,dt);g.position.copy(u.p);g.rotation.set(-u.v.y*.02,u.v.x*.04,-u.v.x*.025)});
  yaw+=(ty-yaw)*(1-Math.exp(-dt*8));tilt+=(tt-tilt)*(1-Math.exp(-dt*8));const e=.2+tilt,q=yaw+(calm?0:.05*Math.sin(T*.4));cam.position.set(Math.sin(q)*Math.cos(e)*dist,1.4+Math.sin(e)*dist,Math.cos(q)*Math.cos(e)*dist);cam.lookAt(0,innerWidth<innerHeight?.4:1.1,0);r.render(s,cam)});
 document.body.dataset.ready='1';
}
main().catch(e=>{console.error(e);document.body.dataset.failed='1'});
