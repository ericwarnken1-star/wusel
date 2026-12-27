/* Macht aus einem fertig synchronisierten Bau einen Probe-Bau: node handy-einbauen.mjs <store-app-Ordner> [Version]
   Danach redet die App nur mit dem nachgestellten Server in handy-probe.js und lässt sich von außen steuern. */
import {readFileSync,writeFileSync,copyFileSync,existsSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const hier=dirname(fileURLToPath(import.meta.url)),[ziel,version]=process.argv.slice(2);let n=0;
for(const p of ['android/app/src/main/assets','ios/App/App']){
  const www=join(ziel,p,'public'),cfg=join(ziel,p,'capacitor.config.json');if(!existsSync(www)||!existsSync(cfg))continue;
  copyFileSync(join(hier,'handy-probe.js'),join(www,'probe.js'));
  const h=readFileSync(join(www,'index.html'),'utf8'),neu=h.replace('<script src="capacitor.js"></script>','<script src="probe.js"></script><script src="capacitor.js"></script>');if(neu===h)throw new Error('capacitor.js nicht in index.html gefunden');
  writeFileSync(join(www,'index.html'),neu);
  const c=JSON.parse(readFileSync(cfg,'utf8'));for(const k of ['android','ios'])c[k]={...c[k],webContentsDebuggingEnabled:true};writeFileSync(cfg,JSON.stringify(c));n++;
}
if(!n)throw new Error('Nichts gefunden, erst „npx cap sync“ laufen lassen');
if(version){const f=join(ziel,'package.json'),p=JSON.parse(readFileSync(f,'utf8'));p.version=version;writeFileSync(f,JSON.stringify(p,null,2))}
console.log('Probe-Bau in '+ziel+(version?' als Version '+version:''));
