/* Prüft die Apple-Watch-App im Simulator: node test/uhr.mjs <App.app aus einem Probe-Bau (handy-einbauen.mjs)>
   1. iPhone und Uhr gekoppelt: Kommt der Tag an, kommen Haken und Timer zurück? 2. Fotos der Ansichten mit festen Beispielen. */
import {execFileSync,spawnSync} from 'node:child_process';import {createServer} from 'node:http';import {readFileSync,mkdirSync,existsSync,rmSync} from 'node:fs';import assert from 'node:assert/strict';
const APP=process.argv[2],UHR=APP+'/Watch/FluseloUhr.app',IPH='de.fluselo.app',WID=IPH+'.watchkitapp';assert(existsSync(UHR),'Die Uhr-App steckt nicht in der iPhone-App');mkdirSync('fotos',{recursive:true});
const warte=ms=>new Promise(r=>setTimeout(r,ms)),sim=(a,env={})=>execFileSync('xcrun',['simctl',...a],{encoding:'utf8',timeout:600e3,env:{...process.env,...env}});
const bis=async(was,f,ms)=>{const E=Date.now()+ms;for(;;){const v=await f().catch(()=>null);if(v)return v;if(Date.now()>E)throw new Error('Nicht eingetreten: '+was);await warte(2000)}};
const alle=Object.entries(JSON.parse(sim(['list','devices','available','-j'])).devices).sort().flatMap(([k,v])=>v.map(d=>({...d,k})));
const find=(os,re)=>{const d=alle.filter(d=>d.k.includes(os)&&re.test(d.name)).at(-1);assert(d,'Kein Simulator für '+re);console.log(d.name,d.k.split('.').pop());return d.udid};
const foto=(id,n)=>{const f='fotos/'+n+'.png';spawnSync('xcrun',['simctl','io',id,'screenshot',f],{timeout:90e3});spawnSync('sips',['-Z','500','-s','format','jpeg','-s','formatOptions','60',f,'--out','klein.jpg']);
  if(existsSync('klein.jpg')){console.log('FOTO '+n+'\n'+readFileSync('klein.jpg').toString('base64').replace(/.{200}/g,'$&\n')+'\nFOTO-ENDE');rmSync('klein.jpg')}};
const an=id=>{const t=Date.now();spawnSync('xcrun',['simctl','boot',id]);sim(['bootstatus',id,'-b']);spawnSync('xcrun',['simctl','spawn',id,'launchctl','bootout','system/com.apple.diagnosticd'],{timeout:60e3});console.log('  gestartet in '+Math.round((Date.now()-t)/1000)+' s')};
// Nach dem Einschalten richtet sich ein Simulator noch minutenlang ein, zwei auf einmal legen den Mac lahm. Weiter, wenn zweimal die Hälfte frei ist.
// Foto-Analyse und Suche brauchen dabei am meisten und haben hier nichts zu tun. Beendet kämen sie wieder, deshalb werden sie angehalten.
const stopp=()=>{for(const n of ['mediaanalysisd','photoanalysisd','spotlightknowledged','knowledgeconstructiond','generativeexperiencesd','mlhostd','triald'])spawnSync('sudo',['pkill','-STOP','-x',n])};
const last=()=>console.log(spawnSync('bash',['-c',"ps -Ao %cpu,time,comm -r | head -9 | sed -E 's#/.*/##;s/^/    /' | cut -c1-90"],{encoding:'utf8',timeout:30e3}).stdout);
const ruhe=async max=>{const t=Date.now();let r=0,f=0;while(r<2&&Date.now()-t<max){stopp();f=+(/([\d.]+)% idle/.exec((spawnSync('top',['-l','2','-n','0','-s','3'],{encoding:'utf8',timeout:60e3}).stdout||'').split('CPU usage').at(-1))||[])[1]||0;r=f>=50?r+1:0;await warte(5000)}console.log('  Mac zu '+Math.round(f)+' % frei nach '+Math.round((Date.now()-t)/1000)+' s');last()};
// Deutsch, damit Datum und Knöpfe so aussehen wie bei uns
const start=(id,app,env={})=>sim(['launch','--terminate-running-process',id,app,'-AppleLanguages','(de)','-AppleLocale','de_DE'],Object.fromEntries(Object.entries(env).map(([k,v])=>['SIMCTL_CHILD_'+k,v])));

/* JavaScript in der iPhone-App, siehe Ende von handy-probe.js */
let nr=0;const offen=new Map();
createServer((q,r)=>{r.setHeader('access-control-allow-origin','*');r.setHeader('access-control-allow-headers','*');
  if(q.method==='GET'){const e=[...offen][0];return r.end(JSON.stringify(e?{id:e[0],x:e[1].x}:{}))}
  let t='';q.on('data',d=>t+=d);q.on('end',()=>{r.end('{}');const id=q.url.split('/').pop(),o=offen.get(id);if(!o||!t)return;offen.delete(id);const a=JSON.parse(t);a.f?o.no(new Error(a.f)):o.ok(a.v)})}).listen(9334,'127.0.0.1');
const js=x=>new Promise((ok,no)=>{const id=String(++nr);offen.set(id,{x,ok,no});setTimeout(()=>{if(offen.delete(id))no(new Error('Keine Antwort aus der App'))},30e3)});

const uhr=find('watchOS',/Series.*46mm/),klein=find('watchOS',/SE.*40mm/);
// Eine Uhr gehört zu genau einem iPhone. Auf den Macs von GitHub ist sie meist schon gekoppelt, dann gilt dieses.
const paar=Object.values(JSON.parse(sim(['list','pairs','-j'])).pairs).find(p=>p.watch.udid===uhr&&alle.some(d=>d.udid===p.phone.udid));
const iph=paar?paar.phone.udid:find('iOS',/^iPhone.*Pro$/);if(paar)console.log('Gekoppelt mit '+paar.phone.name);else sim(['pair',uhr,iph]);
an(iph);sim(['install',iph,APP]);await ruhe(300e3);an(uhr);sim(['install',uhr,UHR]);await ruhe(300e3);start(iph,IPH);
console.log('  iPhone installiert, '+sim(['list','pairs']).match(/\(active, connected\)|$/)[0]);
let fehler;const db=()=>js(`JSON.parse(localStorage['probe.db'])`);
try{
  await bis('iPhone-App läuft',()=>js(`!!document.querySelector('#nav')&&!document.querySelector('#gate')`),600e3);console.log('✓ iPhone-App läuft');foto(iph,'iphone-start');
  start(uhr,WID,{PROBE_TIPPEN:'1'});
  await bis('Haken von der Uhr',async()=>(await db()).t_bericht.steps[1].d,300e3);console.log('✓ Der Tag kommt an der Uhr an, der abgehakte Schritt kommt zurück');
  await bis('Timer von der Uhr',()=>js(`!!document.querySelector('#focus.on .f-run')`),180e3);console.log('✓ An der Uhr gestarteter Timer läuft auch am iPhone');
  await warte(4000);foto(uhr,'paar-uhr');foto(iph,'paar-iphone');
  // Zurück zur Uhr: Pause und Ende vom iPhone müssen dort ankommen. Den Stand schreibt Probe.merke in eine Datei.
  const ordner=sim(['get_app_container',uhr,WID,'data']).trim(),drueben=async()=>JSON.parse(readFileSync(ordner+'/Documents/stand.json','utf8'));
  const dort=async(was,f)=>{const t=Date.now();await bis(was,async()=>f(await drueben()),90e3);console.log(`✓ ${was} nach ${Math.round((Date.now()-t)/1000)} s`)};
  await js(`document.querySelector('#focus [data-act=fpause]').click()`);await dort('Pause vom iPhone kommt an der Uhr an',s=>s.timer&&!s.timer.an);await warte(4000);foto(uhr,'paar-uhr-angehalten');
  await js(`document.querySelector('#focus [data-act=fclose]').click()`);await dort('Ende vom iPhone kommt an der Uhr an',s=>!s.timer);await warte(4000);foto(uhr,'paar-uhr-danach');
}catch(e){last();foto(uhr,'fehler-uhr');foto(iph,'fehler-iphone');console.log(await js(`JSON.stringify([localStorage['fluselo.uhr.ok'],PROBE_FEHLER])`).catch(String));
  for(const id of [uhr,iph])console.log(spawnSync('xcrun',['simctl','spawn',id,'log','show','--last','5m','--style','compact','--predicate','process CONTAINS "Fluselo" OR process == "App" OR process == "wcd"'],{encoding:'utf8',maxBuffer:1e8}).stdout.split('\n').filter(l=>/WC|Uhr|error|watch/i.test(l)).slice(-40).join('\n').slice(0,9000));fehler=e}

sim(['shutdown',iph]);
for(const p of ['heute','kauf','fokus','um','fertig','leer']){start(uhr,WID,{PROBE:p});await warte(p==='heute'?20e3:7e3);foto(uhr,'uhr-'+p)}
sim(['shutdown',uhr]);an(klein);sim(['install',klein,UHR]);for(const p of ['heute','fokus','um']){start(klein,WID,{PROBE:p});await warte(p==='heute'?20e3:7e3);foto(klein,'klein-'+p)}sim(['shutdown',klein]);
if(fehler){console.error(fehler);process.exit(1)}
console.log('Alles gut');process.exit(0);
