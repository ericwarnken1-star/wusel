const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1600,height:1000}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',c=>c.type()=='error'&&console.log('C',c.text()));
await p.route('**/t.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('/tmp/puppe/t.html','utf8')}));await p.goto('http://localhost:8123/t.html');
const jobs=JSON.parse(fs.readFileSync(process.argv[2]));const [w,h,sp]=(process.argv[4]||'300,560,6').split(',').map(Number);
const t=await p.evaluate(async([jobs,w,h,sp])=>{const z=document.getElementById('z');z.width=sp*w;z.height=Math.ceil(jobs.length/sp)*h;const x=z.getContext('2d'),fig={},Z={};
 const lk=s=>{const [ha,sc,un,ob,ja]=(s+',,,,').split(',').map(q=>{const [t,f,f2,m]=(q||'').split('/');return{t:t||'',f:f?'#'+f:'',f2:f2?'#'+f2:'',m:m||''}});return{haut:'',basis:'',haar:ha,gesicht:{auge:'',lippe:'',gr:1,sprossen:0},oben:ob,jacke:ja,unten:un,schuhe:sc,koerper:{}}};let i=0,out=[];
 for(const j of jobs){const L=Object.assign(lk(j.l),j.x||{});let a=fig[j.f];if(!a){const c=document.createElement('canvas');Z[j.f]=c;a=fig[j.f]=await wuselPuppe(c,j.f,L)}else await a.look(L);
 a.P.a=[[0,0,0],[0,0,0]];a.haltung(j.h||'');a.act(j.a||'');a.nah(!!j.n);a.size(w,h,(h-60)/1500*(j.k||1),6);const t0=performance.now();for(let s=0;s<(j.t||1);s+=1/30)a.step(1/30);a.draw();out.push(Math.round(performance.now()-t0));x.drawImage(Z[j.f],i%sp*w,Math.floor(i/sp)*h);i++}
 return out},[jobs,w,h,sp]);console.log(t.join());await (await p.$('#z')).screenshot({path:process.argv[3]});await b.close()})()
