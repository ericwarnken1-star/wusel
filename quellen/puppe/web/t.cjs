const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const [w,h,m]=(process.argv[2]||'1200,860,0').split(',').map(Number);const p=await b.newPage({viewport:{width:w,height:h},hasTouch:!!m});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',c=>c.type()=='error'&&console.log('C',c.text()));
await p.route('**/fonts.g*/**',r=>r.abort());await p.goto('file:///tmp/puppe/web/index.html');await p.waitForFunction('window.__api',{timeout:60000});await p.evaluate('window.__halt=1');
const jobs=process.argv[3]=='looks'?require('./looks.js'):JSON.parse(process.argv[3]);let i=0;
for(const [act,js,t] of jobs){await p.evaluate(([a,j,t])=>{if(j)(0,eval)(j);if(a!==null)__api.act(a);for(let s=0;s<t;s+=1/30)__api.step(1/30);__api.draw()},[act,js,t]);await p.screenshot({path:`/tmp/puppe/web/o${process.argv[4]||''}_${i++}.png`,clip:process.argv[5]?JSON.parse(process.argv[5]):undefined})}
await b.close()})()
