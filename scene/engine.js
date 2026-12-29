import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {TTFLoader} from 'three/addons/loaders/TTFLoader.js';
import {Font} from 'three/addons/loaders/FontLoader.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
export {THREE,RoundedBoxGeometry,TextGeometry};
export const TAU=Math.PI*2;
const halton=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
export class Studio{
 constructor(w,h,{key=[5,9,7],soft=1.6,span=9,keyI=2.3,domeI=1.9,env=.35,shadow=2048}={}){
  Object.assign(this,{w,h,key:new THREE.Vector3(...key),soft});
  const r=this.r=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  r.setSize(w,h,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.NoToneMapping;document.body.append(r.domElement);
  const s=this.scene=new THREE.Scene();s.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=env;
  this.cam=new THREE.PerspectiveCamera(26,w/h,.1,200);
  const L=i=>{const l=new THREE.DirectionalLight(0xffffff,i);l.castShadow=true;l.shadow.mapSize.set(shadow,shadow);const c=l.shadow.camera;c.left=c.bottom=-span;c.right=c.top=span;c.near=.5;c.far=60;l.shadow.bias=-.0006;l.shadow.normalBias=.025;s.add(l,l.target);return l};
  this.k=L(keyI);this.d=L(domeI);
  this.rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4});
  this.acc=new THREE.WebGLRenderTarget(w,h,{type:THREE.FloatType});
  const quad=(fs,o)=>{const m=new THREE.ShaderMaterial({uniforms:{t:{value:null},g:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fs,depthTest:false,depthWrite:false,...o});const sc=new THREE.Scene();const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;sc.add(q);return{sc,m}};
  this.add=quad('varying vec2 u;uniform sampler2D t;uniform float g;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(4.))*g,1.);}',{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true});
  this.out=quad('varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,u).rgb;vec3 x=max(c-.8,0.);c=min(c,vec3(.8))+.2*(1.-exp(-x/.2));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}',{});
  this.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 }
 render(n){const{r,cam,k,d,key}=this;r.autoClear=true;r.setRenderTarget(this.acc);r.setClearColor(0,1);r.clear();
  const right=new THREE.Vector3().crossVectors(key,new THREE.Vector3(0,1,0)).normalize(),up=new THREE.Vector3().crossVectors(right,key).normalize();
  for(let i=1;i<=n;i++){const a=halton(i,2),b=halton(i,3),c=halton(i,5),e=halton(i,7);
   cam.setViewOffset(this.w,this.h,a-.5,b-.5,this.w,this.h);
   const rr=Math.sqrt(a)*this.soft,th=b*TAU;k.position.copy(key).addScaledVector(right,rr*Math.cos(th)).addScaledVector(up,rr*Math.sin(th)).setLength(22);
   const y=Math.sqrt(1-c*.94),q=Math.sqrt(1-y*y),ph=e*TAU;d.position.set(q*Math.cos(ph),y,q*Math.sin(ph)).multiplyScalar(22);
   r.autoClear=true;r.setRenderTarget(this.rt);r.render(this.scene,cam);
   this.add.m.uniforms.t.value=this.rt.texture;this.add.m.uniforms.g.value=1/n;r.autoClear=false;r.setRenderTarget(this.acc);r.render(this.add.sc,this.qc);}
  this.out.m.uniforms.t.value=this.acc.texture;r.setRenderTarget(null);r.autoClear=true;r.render(this.out.sc,this.qc);}
}
export const mat=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,...o});
export const mesh=(g,m,p=[0,0,0])=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;x.position.set(...p);return x};
export const box=(w,h,d,r,m,p)=>mesh(new RoundedBoxGeometry(w,h,d,5,r),m,p);
export async function tex(u){const t=await new THREE.TextureLoader().loadAsync(u);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return t}
export const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
export function extr(shape,depth,bevel,m,seg=6){const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:seg,curveSegments:24});return mesh(g,m)}
// solid slab with a picture on its face; crop = [x0,y0,x1,y1] in 0..1 from the top left
export function slab(t,w,h,{r=.18,depth=.28,side='#17181c',crop=[0,0,1,1],glow=.8,boost=1}={}){
 const G=new THREE.Group(),b=.05,body=extr(rr(w,h,r),depth,b,mat(side));body.position.z=-depth-b;G.add(body);
 const g=new THREE.ShapeGeometry(rr(w-.03,h-.03,Math.max(r-.015,.01)),24),p=g.attributes.position,uv=g.attributes.uv,[x0,y0,x1,y1]=crop;
 for(let i=0;i<p.count;i++)uv.setXY(i,x0+(x1-x0)*(p.getX(i)/w+.5),1-(y0+(y1-y0)*(.5-p.getY(i)/h)));
 const f=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:new THREE.Color(1-glow,1-glow,1-glow),map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:glow*boost,fog:false,roughness:1,envMapIntensity:0}));f.position.z=.004;f.receiveShadow=true;G.add(f);return G}
export function stage(s,c,{z=-6,r=4,y=0}={}){const sh=new THREE.Shape();sh.moveTo(30,0);sh.lineTo(z+r,0);sh.absarc(z+r,r,r,-Math.PI/2,Math.PI,true);sh.lineTo(z,40);sh.lineTo(z-.2,40);sh.lineTo(z-.2,-.2);sh.lineTo(30,-.2);
 const g=new THREE.ExtrudeGeometry(sh,{depth:90,bevelEnabled:false,curveSegments:48});const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:c,roughness:.95,envMapIntensity:.5,side:2}));m.rotation.y=-Math.PI/2;m.position.set(45,y,0);m.receiveShadow=true;s.add(m);return m}
export const fonts={};
export async function loadFonts(){const d=await new TTFLoader().loadAsync('ArchivoXB.ttf');fonts.wide=new Font(d);const f=new FontFace('JBM','url(JBM.ttf)');document.fonts.add(await f.load())}
export function letters(str,size,depth,m,bevel=.05,track=0){const G=[],f=fonts.wide.data;let x=0;for(const c of str){const g=f.glyphs[c],adv=g.ha*size/f.resolution;if(c!==' '){const geo=new TextGeometry(c,{font:fonts.wide,size,depth,curveSegments:14,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel*.7,bevelOffset:-bevel*.35,bevelSegments:6});geo.computeBoundingBox();const k=mesh(geo,m);k.userData.x=x;G.push(k)}x+=adv+track}G.width=x-track;return G}
export function cursor(label,color,scale=1){const G=new THREE.Group(),s=new THREE.Shape();[[0,0],[9,-31],[15.5,-19],[29,-15.5]].forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x*.03,y*.03));const a=extr(s,.16,.05,mat(color));G.add(a);
 if(label){const cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=512;cv.height=128;c.font='64px JBM';const w=c.measureText(label).width+70;cv.width=w;c.fillStyle=color;c.fillRect(0,0,w,128);c.font='64px JBM';c.fillStyle='#0b0b0d';c.textBaseline='middle';c.fillText(label,35,68);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;const W=w/128*.52,b=slab(t,W,.52,{r:.13,depth:.12,side:color,glow:.55});b.position.set(.78+W/2,-1.12,.2);G.add(b)}G.scale.setScalar(scale);return G}
