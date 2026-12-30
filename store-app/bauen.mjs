// Kopiert die Web-App nach www/ und macht daraus die Handy-App. Quelle bleibt immer ../wusel-app.
import {cpSync,rmSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const hier=dirname(fileURLToPath(import.meta.url)),ein=join(hier,'../wusel-app'),aus=join(hier,'www');
// Nicht in die App: Verwaltung, Preise (Store-Regeln), Vorteile (Homepage), Anleitung fürs Installieren, Service Worker
const WEG=['admin.html','preise.html','vorteile.html','installieren.html','sw.js','404.html','manifest.webmanifest','bild/helfer.webp','bild/app-heute.webp','bild/app-fokus.webp','bild/app-belohnung.webp'];
rmSync(aus,{recursive:true,force:true});
cpSync(ein,aus,{recursive:true,filter:p=>!WEG.some(w=>p===join(ein,w))});
copyFileSync(join(hier,'nativ.js'),join(aus,'nativ.js'));
copyFileSync(join(hier,'node_modules/@capacitor/core/dist/capacitor.js'),join(aus,'capacitor.js'));
const ersetze=(f,paare)=>{let s=readFileSync(join(aus,f),'utf8');for(const [a,b] of paare){const n=s.replace(a,b);if(n===s)throw new Error(`${f}: „${a}“ nicht gefunden`);s=n}writeFileSync(join(aus,f),s)};
ersetze('index.html',[
  ['<script src="shim.js"></script>','<script src="capacitor.js"></script><script src="nativ.js"></script><script src="shim.js"></script>'],
  ['<link rel="manifest" href="manifest.webmanifest">',''],
  [/<script>if\('serviceWorker' in navigator[^<]*<\/script>/,''],
]);
// Rechtstexte ohne Navigation, sie öffnen sich in der App als Fenster
for(const f of ['impressum.html','datenschutz.html','agb.html'])ersetze(f,[[/<nav>[\s\S]*?<\/nav>/,'']]);
// In der Handy-App gibt es nichts zu kaufen: Abschnitte zu Verkauf und Probezeit kommen gar nicht erst mit (Apple 3.1.1)
for(const f of ['datenschutz.html','agb.html'])ersetze(f,[[/<(h2|p|div|li|span) data-if="(?:verkauf|trial)" hidden>[\s\S]*?<\/\1>|<div class="box" data-if="verkauf" hidden>[\s\S]*?<\/div>/g,'']]);
for(const f of ['impressum.html','datenschutz.html','agb.html'])if(/data-if="(?:verkauf|trial)"|Stripe|Preis|Paket|Probezeit/.test(readFileSync(join(aus,f),'utf8')))throw new Error(f+': Text zu Verkauf in der Handy-App');
const rest=['index.html','impressum.html','datenschutz.html','agb.html'].filter(f=>f!=='index.html'&&/preise\.html|vorteile\.html|installieren\.html/.test(readFileSync(join(aus,f),'utf8')));
if(rest.length)throw new Error('Noch Links auf entfernte Seiten in '+rest);
// Nur für test/erinnern-emulator.sh: plant beim ersten Start Probe-Erinnerungen
if(process.env.PROBE){copyFileSync(join(hier,'test/erinnern-probe.js'),join(aus,'probe.js'));ersetze('index.html',[['<script src="shim.js"></script>','<script src="shim.js"></script><script src="probe.js"></script>']])}
// iPhone-Kalender: Ohne Leserecht kennt die App die Nummer des neuen Termins nicht. Das Plugin meldet dann bei „Gespeichert“ dasselbe wie bei „Abgebrochen“.
const kal=join(hier,'node_modules/@ebarooni/capacitor-calendar/ios/Plugin/Implementation/CapacitorCalendar.swift');let k=readFileSync(kal,'utf8');
if(!k.includes('"gespeichert"')){for(const [a,b] of [['.saved','identifier ?? "gespeichert"'],['.canceled, .cancelled, .deleted','nil']]){
  const von=`case ${a}:\n            createEventWithPromptContinuation?.resume(returning: CreateEventWithPromptResult(id: `;if(!k.includes(von+'identifier)'))throw new Error('Kalender-Plugin sieht anders aus, bitte „'+a+'“ prüfen');k=k.replace(von+'identifier)',von+b+')')}
  writeFileSync(kal,k)}
console.log('www/ ist fertig');
