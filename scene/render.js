// node render.js scene out frames samples [arg] [still t]
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path');
const [,,name,out,N,SS,arg,still]=process.argv;const root=path.resolve('..');
const T={'.js':'text/javascript','.html':'text/html','.png':'image/png','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1',async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--force_high_performance_gpu']});const p=await b.newPage();
p.on('console',m=>['error','warning'].includes(m.type())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://127.0.0.1:${srv.address().port}/tools/r3.html`);await p.waitForFunction('window.ready',null,{timeout:20000});
console.log(await p.evaluate(([n,a])=>go(n,a),[name,arg==='1']));const t0=Date.now();
const dir=`../src/fr-${out}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
for(let i=0;i<+N;i++)fs.writeFileSync(`${dir}/${String(i).padStart(3,'0')}.png`,Buffer.from(await p.evaluate(([t,n])=>frame(t,n),[still!==undefined?+still:i/+N,+SS]),'base64'));
console.log(out,N,'frames',((Date.now()-t0)/1000).toFixed(1)+'s');await b.close();srv.close()});
