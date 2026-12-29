/* Zusammen auf dem Globus: Wer mitmacht, trifft als Tier mit Spitznamen andere in einer Stadt auf dem Globus.
   Es gibt keinen freien Text. Spitznamen und Grüße sind Nummern, die Wörter dazu stehen hier. Die Regeln stehen in supabase/fokus_treff.sql.
   Reihenfolge von WIE, TIERE und GRUSS nie ändern, nur hinten anfügen (und dann die Grenzen im SQL mitziehen).
   index.html ruft wuselTreff(api) einmal auf und bekommt die Anknüpfpunkte zurück. */
(()=>{
'use strict';
const WIE=['Mutig','Sanft','Flink','Sonnig','Fröhlich','Gemütlich','Neugierig','Verträumt','Munter','Pfiffig','Gelassen','Kuschelig','Geduldig','Freundlich','Lustig','Tapfer'];
const TIERE=[['Otter','er'],['Fuchs','er'],['Igel','er'],['Eule','e'],['Katze','e'],['Panda','er'],['Faultier','es'],['Waschbär','er'],['Pinguin','er'],['Frosch','er'],['Koala','er'],['Hase','er']];
const GRUSS=['Du schaffst das!','Schön, dass du da bist.','Ich fang jetzt auch an.','Kleine Schritte zählen.','Mach ruhig mal Pause.','Geschafft!'];
const ORT={berlin:'Berlin',paris:'Paris',newyork:'New York',rio:'Rio',kairo:'Kairo',tokio:'Tokio',sydney:'Sydney'};
const name=(w,t)=>{const x=TIERE[t]||TIERE[0];return (WIE[w]||WIE[0])+x[1]+' '+x[0]};

/* ---------- Tiere, gezeichnet aus einfachen Formen ----------
   Kopf in 100 x 100, ganzes Tier in 100 x 150. f = Kopfhörer auf: Der Timer läuft. */
const F=[ // Fell, dunkel, hell, Hintergrund, Pulli
 ['#9b6a47','#6f4830','#f0d9bf','#bfe3f2','#ff8a5c'],['#f08a3c','#b9571d','#fff3e4','#ffe0b8','#3f7fd6'],['#8a6a55','#5b4336','#f4dfc8','#d5ecc2','#e8574a'],['#b98a5e','#7d5738','#f7e6cc','#d9d2f5','#6d5bd0'],
 ['#f2b66a','#c47f34','#fff2dd','#ffd3d8','#2fa58a'],['#ffffff','#2c2d3a','#ffffff','#cdeccf','#f2b430'],['#b79a78','#7a5f45','#f1e2c9','#cfe9d9','#d9628f'],['#8f95a3','#474b59','#eef0f5','#cfdcf7','#f2b430'],
 ['#38425c','#232a3d','#ffffff','#c9ecf7','#ff6a55'],['#77c25a','#4a8f36','#d9f2c4','#f7efb5','#5a78e0'],['#a7aebd','#6d7487','#f1f3f7','#ffdfc7','#2fa58a'],['#f3e3d6','#cfae98','#ffffff','#f7cfe0','#6d5bd0']];
const el=(x,y,a,b,c,m='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${m}/>`,zwei=(x,y,a,b,c,m='')=>el(50-x,y,a,b,c,m)+el(50+x,y,a,b,c,m);
const pfad=(d,c,m='')=>`<path d="${d}" fill="${c}" ${m}/>`,spie=(h)=>h+`<g transform="matrix(-1 0 0 1 100 0)">${h}</g>`;
function kopf(t,f){
  const [a,d,h]=F[t],auge=(x,y,r=4.6)=>zwei(x,y,r,r*1.12,'#20212c')+el(50-x+1.5,y-1.8,1.5,1.5,'#fff')+el(50+x+1.5,y-1.8,1.5,1.5,'#fff');
  const nase=(y,c='#2a2230',b=4.6)=>pfad(`M${50-b} ${y}q${b} -3.4 ${b*2} 0q-1.2 5.4 -${b} 5.8q-3.8 -.4 -${b} -5.8z`,c),mund=y=>`<path d="M43.5 ${y}q3.2 4.2 6.5 0q3.3 4.2 6.5 0" fill="none" stroke="#3a2a2a" stroke-width="2" stroke-linecap="round"/>`,wange=(x=25,y=62)=>zwei(x,y,5.4,3.6,'#ff8f8f','opacity=".45"');
  const spitz=(c,i)=>spie(pfad('M19 45Q15 14 22 10Q30 9 46 26Z',c)+pfad('M23 36Q20 19 24 16Q30 17 38 27Z',i)),rund=(c,i,x=30,y=25,r=13)=>zwei(x,y,r,r,c)+zwei(x,y+1,r*.58,r*.58,i);
  const K=(c=a,x=36,y=32,cy=55)=>el(50,cy,x,y,c);
  const T=[
   ()=>rund(a,d,30,29,8)+K()+el(50,65,22,17,h)+auge(15,50)+nase(57,'#3a2a2a',6)+mund(66)+`<g stroke="${d}" stroke-width="1.4" stroke-linecap="round" opacity=".6">${spie('<path d="M31 63L17 60M31 67L18 69"/>')}</g>`+wange(27,60),
   ()=>spitz(a,'#5b2f1c')+K()+spie(pfad('M50 66Q38 46 15 52Q15 78 50 87Z',h))+auge(16,51)+nase(64)+mund(73)+wange(27,64),
   ()=>pfad('M50 8L58 17L68 11L72 22L84 20L84 32L95 35L90 46L98 54L90 62L94 73L83 76L50 88L17 76L6 73L10 62L2 54L10 46L5 35L16 32L16 20L28 22L32 11L42 17Z',d)+zwei(29,40,7,7,a)+el(50,59,32,27,h)+auge(13,55)+el(50,64,5.4,4.6,'#2a2230')+mund(71)+wange(23,66),
   ()=>spie(pfad('M16 44Q12 16 18 12Q28 22 44 24Z',d))+K(a,37,34,54)+zwei(16,50,17,17,h)+auge(16,51,7.6)+pfad('M44 60Q50 55 56 60Q54 71 50 73Q46 71 44 60Z','#f2a52e')+spie(pfad('M50 30Q38 26 24 31Q36 36 50 42Z',d))+wange(29,70),
   ()=>spitz(a,'#ffb9b0')+K()+el(50,68,15,11,h)+`<g stroke="${d}" stroke-width="3.6" stroke-linecap="round"><path d="M50 25v10M41 27l2 7M59 27l-2 7"/></g>`+auge(16,53)+nase(61,'#e07a7a',4)+mund(69)+`<g stroke="${d}" stroke-width="1.4" stroke-linecap="round" opacity=".7">${spie('<path d="M30 65L14 62M30 69L15 72"/>')}</g>`+wange(27,63),
   ()=>zwei(30,26,12,12,d)+K('#fff',37,33)+spie(pfad('M25 50Q28 38 39 42Q45 49 40 58Q32 66 26 61Q23 57 25 50Z',d))+zwei(15.5,51,4.6,5.1,'#fff')+zwei(15.5,51.5,3.2,3.6,'#20212c')+nase(62,'#20212c',5)+mund(71)+wange(28,68),
   ()=>K(a,37,33)+el(50,57,29,25,h)+spie(pfad('M50 50Q38 44 22 58Q32 64 41 57Z',d))+auge(14,53,4)+el(50,62,6,4.6,'#3a2a2a')+`<path d="M38 69Q50 79 62 69" fill="none" stroke="#3a2a2a" stroke-width="2.2" stroke-linecap="round"/>`+pfad('M36 25Q44 12 50 22Q57 11 64 25Q50 20 36 25Z',d)+wange(23,68),
   ()=>rund(a,h,30,26,12)+K(a,38,32)+spie(pfad('M50 42Q34 34 14 54Q22 68 40 62Q48 56 50 42Z',h)+pfad('M46 50Q34 41 19 55Q26 65 38 60Q45 56 46 50Z',d))+el(50,70,14,11,h)+auge(15,53,4.2).replace(/#20212c/g,'#0f1018')+nase(63)+mund(72),
   ()=>K(a,36,36,54)+spie(pfad('M50 36Q38 24 23 38Q16 60 28 76Q40 86 50 86Z',h))+auge(14,51)+pfad('M41 58Q50 53 59 58Q54 68 50 68Q46 68 41 58Z','#f7a62b')+wange(23,63),
   ()=>zwei(20,28,14,14,a)+K(a,39,30,57)+zwei(20,28,9.5,9.5,'#fff')+zwei(20,29,5.4,6,'#20212c')+zwei(18.4,27,1.8,1.8,'#fff')+el(50,70,27,14,h)+`<path d="M27 63Q50 82 73 63" fill="none" stroke="#2f5c25" stroke-width="2.6" stroke-linecap="round"/>`+zwei(4,55,1.4,1.8,d)+wange(30,64),
   ()=>zwei(35,38,17,17,a)+zwei(35,39,10,10.5,'#f6c9cf')+K(a,34,32)+auge(16,50)+el(50,59,7.6,10.5,'#343746')+el(48,54,2,3,'#fff','opacity=".35"')+mund(73)+wange(25,65),
   ()=>spie(`<g transform="rotate(-9 36 20)">${el(36,24,8.6,21,a)+el(36,25,4.4,15,'#f7b7c0')}</g>`)+K(a,33,29,60)+auge(14,56)+nase(64,'#e58a94',4)+mund(71)+`<rect x="46.6" y="73.4" width="6.8" height="6.4" rx="1.8" fill="#fff" stroke="#d9c4b6" stroke-width=".8"/>`+wange(23,67)];
  const o=t===11?6:0;
  const buegel=f?`<path d="M13 ${54+o}C11 ${10+o} 89 ${10+o} 87 ${54+o}" fill="none" stroke="#2b2f45" stroke-width="5" stroke-linecap="round"/>`:'';
  return (t===9?buegel:'')+T[t]()+(t===9?'':buegel)+(f?`<g fill="#ff6045" stroke="#2b2f45" stroke-width="2.4"><rect x="5" y="${45+o}" width="14" height="24" rx="7"/><rect x="81" y="${45+o}" width="14" height="24" rx="7"/></g>`:'');
}
const T0=t=>TIERE[t]?t:0;
const svg=(vb,h,m='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${m}>${h}</svg>`;
/* rundes Bild für Listen */
const rundBild=(t,f)=>{t=T0(t);return svg('0 0 100 100',el(50,50,50,50,F[t][3])+`<g transform="translate(9 10) scale(.82)">${kopf(t,f)}</g>`,'aria-hidden="true"')};
/* ganzes Tier, steht mit den Füßen auf der Unterkante */
const ganz=(t,f,m='aria-hidden="true"')=>{t=T0(t);const [a,d,h,,p]=F[t],fuss=t===8||t===3?'#f7a62b':d;
  return svg('0 0 100 150',zwei(13,143,12,6.5,fuss)+(t===1||t===4||t===7?pfad('M70 128Q98 130 90 100Q88 92 82 98Q84 114 66 114Z',a):'')+zwei(27,109,8,16,a,'')+pfad('M27 92Q50 78 73 92Q82 122 71 140Q50 148 29 140Q18 122 27 92Z',a)+pfad('M27 92Q50 78 73 92Q80 110 76 126Q50 134 24 126Q20 110 27 92Z',p)+`<path d="M36 126.500Q50 129 64 126.500" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/>`+el(50,104,8,7.5,'#fff','opacity=".9"')+pfad('M50 108.500C44 104 45.500 99.500 50 102.300C54.500 99.500 56 104 50 108.500Z','#ff6045')+kopf(t,f),m)};

/* ---------- Aussehen ---------- */
const CSS=`
.tr-h{position:relative;height:262px;margin:-22px -20px 18px;overflow:hidden;color:#fff;border-radius:26px 26px 0 0;background:radial-gradient(120% 90% at 50% 118%,#5a63d8 0,#2c2f7a 38%,#12142f 74%,#0b0d1f 100%);isolation:isolate}
.tr-h::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(1.6px 1.6px at 12% 24%,#fff,transparent),radial-gradient(1.2px 1.2px at 27% 48%,#cfd6ff,transparent),radial-gradient(1.8px 1.8px at 41% 15%,#ffe9b0,transparent),radial-gradient(1.2px 1.2px at 58% 34%,#fff,transparent),radial-gradient(1.6px 1.6px at 72% 18%,#fff,transparent),radial-gradient(1.2px 1.2px at 86% 42%,#cfd6ff,transparent),radial-gradient(1.4px 1.4px at 93% 12%,#ffe9b0,transparent),radial-gradient(1.2px 1.2px at 6% 58%,#fff,transparent)}
.tr-erde{position:absolute;left:50%;top:196px;width:720px;height:720px;margin-left:-360px;border-radius:50%;background:radial-gradient(circle at 50% 6%,#a8e8a4 0,#5fc48d 15%,#2f9d93 34%,#1d6a8d 60%);box-shadow:0 0 44px 6px rgba(140,190,255,.5),inset 0 10px 22px rgba(255,255,255,.35)}
.tr-kopf{padding:20px 64px 0 22px;position:relative;text-shadow:0 1px 10px rgba(8,10,30,.7)}.sheet .tr-kopf h2{font-size:27px;margin:0;color:#fff;line-height:1.1}.tr-kopf p{font-size:14px;font-weight:600;opacity:.92;margin-top:5px;color:#fff}
.tr-x{position:absolute;right:14px;top:14px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;display:grid;place-items:center;z-index:3}
.tr-w{position:absolute;left:50%;top:556px;width:0;height:0;transform:rotate(calc(var(--g)*1deg))}
.tr-w>span{position:absolute;left:-29px;bottom:356px;width:58px;height:87px;transform-origin:50% 100%;animation:tr-hop 3.4s ease-in-out infinite;animation-delay:calc(var(--g)*-.19s)}.tr-w svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 5px 5px rgba(8,20,40,.35))}
.tr-w.du>span::before{content:"";position:absolute;left:4px;right:4px;bottom:-7px;height:14px;border-radius:50%;background:radial-gradient(closest-side,#fff3b0,rgba(255,211,77,.55) 60%,transparent)}
.tr-w b{position:absolute;left:50%;bottom:calc(100% + 5px);transform:translateX(calc(-50% + var(--s,0)*1px)) rotate(calc(var(--g)*-1deg));background:#fff;color:#14162a;font-size:12.5px;line-height:1.25;font-weight:700;padding:6px 10px;border-radius:13px;width:max-content;max-width:150px;text-align:center;box-shadow:0 4px 12px rgba(5,8,20,.35);animation:tr-auf .35s cubic-bezier(.2,1.5,.4,1)}.tr-w:has(b){z-index:2}
@keyframes tr-hop{0%,86%,100%{transform:none}90%{transform:scale(1.05,.94)}94%{transform:translateY(-6px) scale(.97,1.04)}}
@keyframes tr-auf{from{opacity:0;scale:.6}}
.tr-du{display:flex;align-items:center;gap:12px}.tr-du svg,.tr-l svg{flex:none;border-radius:50%}.tr-du svg{width:56px;height:56px}.tr-du b{display:block;font-family:var(--f-display);font-size:18px;line-height:1.2}.tr-du small{color:var(--mute);font-size:13px}
.tr-l{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.tr-l li{display:flex;align-items:center;gap:8px;background:var(--surface2);border-radius:999px;padding:4px 13px 4px 4px;font-size:13px;font-weight:600}.tr-l svg{width:30px;height:30px}.tr-l li.du{box-shadow:inset 0 0 0 2px var(--sun)}
.tr-t{font-size:18px;margin:24px 0 10px}
.tr-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tr-g button{min-height:52px;padding:8px 12px;border-radius:16px;font-weight:700;font-size:14px;line-height:1.25;color:var(--ink);background:color-mix(in srgb,var(--k) 20%,var(--surface));transition:transform .12s,opacity .2s}.tr-g button:active{transform:scale(.95)}.tr-g button[disabled]{opacity:.5}
.tr-f{list-style:none;padding:0;margin-top:12px;display:grid;gap:9px;font-size:14px}.tr-f li{display:flex;gap:10px;align-items:center}.tr-f svg{width:34px;height:34px;flex:none}.tr-f p{background:var(--surface2);border-radius:4px 15px 15px 15px;padding:7px 12px;line-height:1.35}.tr-f small{display:block;color:var(--mute);font-size:12px}
.tr-z{border-radius:20px;padding:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--sun) 30%,var(--surface)),color-mix(in srgb,var(--red) 15%,var(--surface)))}.tr-z>b{font-family:var(--f-display);font-size:34px;line-height:1;letter-spacing:-.02em}.tr-z .bar{height:14px;border-radius:9px;margin:12px 0 9px;background:color-mix(in srgb,var(--ink) 11%,transparent)}.tr-z .bar i{border-radius:9px;background:linear-gradient(90deg,var(--sun),var(--red));transition:width .7s}.tr-z p{font-size:14px;margin:0}
.tr-s{list-style:none;padding:0;margin-top:14px;display:grid;gap:11px}.tr-s li{display:grid;grid-template-columns:24px 78px 1fr auto;gap:10px;align-items:center;font-size:14px;font-weight:600}.tr-s i{height:10px;border-radius:6px;background:color-mix(in srgb,var(--blue) 55%,var(--surface2));width:max(10px,calc(var(--b)*1%));display:block}.tr-s li.du i{background:var(--red)}.tr-s em{font-style:normal;color:var(--mute);text-align:center}.tr-s li:first-child em{background:var(--sun);color:#14162a;border-radius:50%;width:24px;height:24px;line-height:24px}
.tr-p{display:grid;gap:10px;margin:14px 0;font-size:14.5px;padding:0;list-style:none}.tr-p li{display:flex;gap:10px}.tr-p .ico{margin-top:2px;color:var(--mint)}.tr-p li.nein .ico{color:var(--red-f)}
.tr-c{display:flex;align-items:center;gap:9px;max-width:100%;min-height:44px;padding:5px 15px 5px 7px;border-radius:999px;background:var(--surface);font-weight:600;font-size:14px;text-align:left;line-height:1.25}.tr-c span.v{display:flex;flex:none}.tr-c svg{width:32px;height:32px;margin-left:-11px;border-radius:50%;box-shadow:0 0 0 2px var(--surface)}.tr-c svg:first-child{margin-left:0}
.tr-lad{height:120px}
@media (max-width:380px){.tr-g{grid-template-columns:1fr}}
@media (max-width:369px){.tr-h{height:290px}.tr-erde{top:220px}.tr-w{top:584px}}
@media (min-width:700px){.tr-h{height:276px}.tr-erde{top:206px}.tr-w{top:566px}}
@media (prefers-reduced-motion:reduce){.tr-w>span,.tr-w b{animation:none}}html.v-still .tr-w>span,html.v-still .tr-w b{animation:none}`;

/* ---------- Ablauf ---------- */
const ZIELE=[25,50,100,250,500,1000,2500,5000,10000,25000,50000,100000,250000,500000,1000000];
const PULS=45e3,DA_MIN=2;
window.wuselTreff=A=>{ // A: G, $, esc, ico, sheet, close, toast, an, setze, tag, schritte, still, neu, focus, rpc
  const {G,$,esc,ico}=A,TR={};let S=null,fehl=false,uhr=0,wahl=null,sperre=0,tagSig='',tagT=0,gesehen=0,sig='',stufe=0,kette=Promise.resolve();
  const an=()=>A.an()&&!!A.rpc(),dabei=()=>!!(S&&S.ich),offen=()=>!!$('#treff'),sichtbar=()=>document.visibilityState==='visible';
  const css=()=>{if(!$('#tr-css')){const s=document.createElement('style');s.id='tr-css';s.textContent=CSS;document.head.append(s)}};
  // Eins nach dem anderen: Sonst überholt eine schnelle Pause den langsamen Start, und andere sehen „fokussiert“, obwohl der Timer steht.
  // stufe: Wer inzwischen ausgestiegen ist, bekommt keine alte Antwort mehr angezeigt.
  function ruf(f,a){const st=stufe,p=kette.then(async()=>{let u;const r=await Promise.race([A.rpc()(f,a||{}),new Promise((_,x)=>{u=setTimeout(()=>x(Error('zeit')),1e4)})]).finally(()=>clearTimeout(u));
    if(r&&typeof r==='object'&&'ich' in r&&st===stufe){S=r;fehl=false;neu()}return r});kette=p.catch(()=>{});return p}
  const da=(fokus,min)=>ruf('fokus_treff_da',{p_fokus:fokus,p_min:min});
  function neu(){zeig();chip();A.globus()}
  const timer=()=>{const f=A.focus();return f&&f.running&&f.phase==='work'?Math.max(1,Math.ceil((f.bis-Date.now())/6e4)):0};

  /* Alle 45 Sekunden nachsehen, aber nur, wenn man gerade etwas davon sieht */
  const braucht=()=>an()&&sichtbar()&&(offen()||(!!S&&!dabei()?false:!!timer()||G.globe));
  const selbst=()=>(S.hier||[]).find(x=>x.du);
  async function puls(){clearTimeout(uhr);if(!braucht())return;
    // Läuft der Timer, ohne dass es angekommen ist (kein Netz, neu geladen, sehr lange Zeit), holt der Puls das nach
    try{const m=timer(),i=dabei()&&!S.ich.still;if(i&&m&&!(selbst()||{}).f)await da(true,m+1);else if(i&&!m&&offen())await da(false,DA_MIN);else await ruf('fokus_treff_stand')}catch{if(!S&&offen()){fehl=true;zeig()}}
    clearTimeout(uhr);if(braucht())uhr=setTimeout(puls,PULS)}
  document.addEventListener('visibilitychange',()=>{if(!sichtbar())return;TR.fokus();if(braucht())puls()});

  /* Der Timer meldet sich hier bei Start, Pause, Ende und Schließen */
  let fZuletzt='',meldet=false;
  TR.fokus=async()=>{
    if(meldet)return;meldet=true;let neues=false;
    // Ändert sich unterwegs noch etwas, gilt am Ende der letzte Stand
    try{for(;;){if(!an())break;const m=timer(),k=m?'an'+Math.round((Date.now()/6e4+m)/2):'';if(k===fZuletzt)break;neues=true;
      if(!S)await ruf('fokus_treff_stand');if(dabei()&&!S.ich.still)await frei(m);fZuletzt=k}}catch{}finally{meldet=false}
    if(neues)puls()};
  // m Minuten Timer, sonst nur noch da, solange der Treffpunkt offen ist
  const frei=async m=>{await da(true,m?m+1:0);if(!m&&offen())await da(false,DA_MIN)};
  /* Vor dem Abmelden: Läuft hier noch ein Timer, sehen einen die anderen sonst bis zu seinem Ende */
  TR.weg=()=>an()&&dabei()&&(timer()||offen())?Promise.race([da(true,0).catch(()=>{}),new Promise(f=>setTimeout(f,1500))]):Promise.resolve();
  /* Geschaffte Schritte von heute, nur mit Wochenziel */
  TR.tag=()=>{if(!an())return;clearTimeout(tagT);tagT=setTimeout(async()=>{try{
    if(!S)await ruf('fokus_treff_stand');if(!dabei()||!S.ich.liga)return;const n=Math.min(40,A.schritte()),k=A.tag()+n;if(k===tagSig)return;
    await ruf('fokus_treff_tag',{p_tag:A.tag(),p_n:n});tagSig=k;if(offen())ruf('fokus_treff_stand').catch(()=>{})}catch{}},4000)};
  /* Schalter unter „Was Fluselo zeigt“: aus heißt sofort unsichtbar, die Mitgliedschaft bleibt */
  TR.teil=v=>{if(v)return;clearTimeout(uhr);fZuletzt='';stufe++;if(A.rpc())da(true,0).catch(()=>{});stufe++;S=null;neu()};

  /* ---------- Bilder ---------- */
  const w=(t,g,o={})=>`<div class="tr-w${o.du?' du':''}" style="--g:${g};--s:${o.s||0}"><span>${o.b?`<b>${esc(o.b)}</b>`:''}${ganz(t,o.f)}</span></div>`;
  const buehne=(titel,unter,leute)=>{const eng=innerWidth<370,n=Math.min(eng?5:6,leute.length),l=leute.slice(0,n),i=l.findIndex(x=>x.du);if(i>=0){const [d]=l.splice(i,1);l.splice(n>>1,0,d)}
    const g=j=>(j-(n-1)/2)*(eng?8.4:n>5?9.6:10.6),rand=Math.min(innerWidth,520)/2-82;
    // Zu nah nebeneinander verdecken sich zwei Sprechblasen, dann bleibt die neuere. Alle Grüße stehen auch in der Liste darunter.
    const da=[];l.map((x,j)=>[x,j]).filter(([x])=>x.b).sort(([a],[b])=>(a.vor|0)-(b.vor|0)).forEach(([x,j])=>{if(da.some(k=>Math.abs(k-j)<(eng?4:3))){x.b='';return}
      da.push(j);const kopf=458*Math.sin(g(j)*Math.PI/180);x.s=Math.round(Math.max(-rand,Math.min(rand,kopf))-kopf)});
    return `<div class="tr-h"><div class="tr-kopf"><h2>${titel}</h2><p>${unter}</p></div><button class="tr-x" data-act="close" aria-label="Schließen">${ico('x','s')}</button><div class="tr-erde"></div>${l.map((x,j)=>w(x.t,g(j),x)).join('')}</div>`};
  const wer=h=>{const f=h.filter(x=>x.f).length,r=h.length-f,a=h.filter(x=>!x.du).length;
    if(!a)return 'Gerade ist es ruhig hier. Du hältst den Platz warm.';
    return [f?`${f} ${f===1?'fokussiert':'fokussieren'} gerade`:'',r?`${r} ${r===1?'schaut':'schauen'} vorbei`:''].filter(Boolean).join(', ')+'.'};
  const vor=s=>s<60?'gerade eben':`vor ${Math.floor(s/60)} Min.`;

  /* ---------- Ansichten ---------- */
  function staedte(cur){return `<div class="chips">${Object.keys(ORT).map(k=>{const n=S&&S.orte&&S.orte[k]?S.orte[k].n:0;return `<button class="chip" data-act="trort" data-v="${k}" aria-pressed="${k===cur}">${ORT[k]}${n?` · ${n} da`:''}</button>`}).join('')}</div>`}
  const wuerfel=()=>({w:Math.random()*WIE.length|0,t:Math.random()*TIERE.length|0});
  function beitritt(){
    wahl=wahl||{...wuerfel(),ort:'tokio',liga:false};
    const freunde=[1,3,6,8].filter(t=>t!==wahl.t).slice(0,3).map((t,i)=>({t,f:i!==1}));
    return `${buehne('Zusammen dranbleiben','Triff andere auf dem Globus.',[...freunde.slice(0,2),{t:wahl.t,du:1,b:'Das bist du'},...freunde.slice(2)])}
     <div class="tr-du">${rundBild(wahl.t)}<div class="grow"><b>${name(wahl.w,wahl.t)}</b><small>So sehen dich die anderen</small></div><button class="btn sm" data-act="trname">Anderer Name</button></div>
     <h3 class="tr-t">Wo möchtest du sein?</h3>${staedte(wahl.ort)}<small style="color:var(--mute);display:block;margin-top:8px">Nur ein Treffpunkt auf dem Globus. Wo du wirklich bist, weiß Fluselo nicht.</small>
     <ul class="tr-p"><li>${ico('check','s')}<span><b>Andere sehen:</b> dein Tier, deinen Spitznamen, die Stadt, deine fertigen Grüße und ob dein Timer läuft.</span></li><li class="nein">${ico('x','s')}<span><b>Nie zu sehen:</b> dein echter Name, deine Aufgaben, dein Akku und deine Stimmung.</span></li></ul>
     <label class="tz" style="border:0"><span class="grow"><b>Beim Wochenziel mitzählen</b><small>Deine geschafften Schritte zählen zur Summe deiner Stadt. Freiwillig, geht auch später.</small></span><input type="checkbox" role="switch" id="tr-liga"${wahl.liga?' checked':''}></label>
     <p style="font-size:13px;color:var(--mute);margin-top:8px">Wer hier mitmacht, nutzt Fluselo. Das wissen die anderen dann über dein Tier, und das kann etwas über deine Gesundheit verraten. Mit „Mitmachen“ stimmst du dem zu. Aussteigen geht jederzeit, dann wird alles davon gelöscht. <a href="datenschutz.html" target="_blank">Datenschutz</a></p>
     <div class="row" style="margin-top:18px"><button class="btn" data-act="close">Nicht jetzt</button><button class="btn pri grow" data-act="trmit">Mitmachen</button></div>`}
  function ziel(){
    const z=S.woche;
    if(!z)return `<h3 class="tr-t">Zusammen diese Woche</h3><div class="tr-z"><p>Alle, die mögen, sammeln geschaffte Schritte für ihre Stadt. Es gibt nur Summen, niemand sieht, wie viel von dir kommt.</p><button class="btn pri sm" style="margin-top:12px" data-act="trset" data-k="liga" data-v="1">Mitzählen</button></div>`;
    const o=Object.entries(z.orte).filter(([k])=>ORT[k]).map(([k,n])=>[k,+n||0]).sort((a,b)=>b[1]-a[1]),sum=o.reduce((a,x)=>a+x[1],0),zi=ZIELE.find(x=>x>sum)||sum+1,vz=[...ZIELE].reverse().find(x=>x<=sum),nf=x=>x.toLocaleString('de-DE');
    return `<h3 class="tr-t">Zusammen diese Woche</h3><div class="tr-z"><b>${nf(sum)}</b> <span style="font-weight:700">${sum===1?'Schritt':'Schritte'} geschafft</span><div class="bar" style="--p:${(sum/zi*100).toFixed(1)}" role="img" aria-label="${nf(sum)} von ${nf(zi)}"><i></i></div><p>${vz?`${nf(vz)} habt ihr schon. `:''}Noch ${nf(zi-sum)} bis ${nf(zi)}. Montag geht es frisch los.</p></div>
     ${o.length?`<ol class="tr-s" aria-label="Städte diese Woche">${o.map(([k,n],i)=>`<li class="${k===S.ich.ort?'du':''}"><em>${i+1}</em><span>${ORT[k]}</span><i style="--b:${Math.round(n/o[0][1]*100)}"></i><span class="mono">${nf(n)}</span></li>`).join('')}</ol>`:''}
     <small style="color:var(--mute);display:block;margin-top:12px">Von dir: ${nf(+z.dein||0)}. Das siehst nur du. Eine ruhige Woche ist völlig okay.</small>`}
  function raum(){
    const i=S.ich,h=S.hier||[],g=S.gruesse||[],neust={};g.filter(x=>x.vor<120).forEach(x=>{const k=x.w+'_'+x.t;neust[k]=neust[k]||x});
    const leute=(h.some(x=>x.du)?h:[{w:i.w,t:i.t,du:true},...h]).map(x=>{const g=neust[x.w+'_'+x.t];return {...x,vor:g?g.vor:0,b:g?GRUSS[g.nr]:''}}),zu=Date.now()<sperre,seg=(k,l,c)=>`<div class="seg">${l.map(([v,n])=>`<button data-act="trset" data-k="${k}" data-v="${v}" aria-pressed="${c===!!+v}">${n}</button>`).join('')}</div>`,mehr=Object.entries(S.orte||{}).reduce((a,[k,o])=>a+(k===i.ort?0:o.n),0);
    return `${buehne(`Treffpunkt ${ORT[i.ort]}`,i.still?'Du bist gerade unsichtbar und schaust nur zu.':wer(h),leute)}
     ${h.length>1?`<ul class="tr-l" aria-label="Wer da ist">${h.map(x=>`<li class="${x.du?'du':''}">${rundBild(x.t,x.f)}${x.du?'Du':name(x.w,x.t)}</li>`).join('')}</ul>`:`<div class="tr-du">${rundBild(i.t)}<div class="grow"><b>${name(i.w,i.t)}</b><small>${mehr>0?`In anderen Städten ${mehr===1?'ist gerade jemand':'sind gerade '+mehr}. Wechseln kannst du unten.`:'Das bist du. Starte einen Timer, dann sehen andere, dass jemand dranbleibt.'}</small></div></div>`}
     <h3 class="tr-t">Gruß an alle hier</h3>${i.still?'<p style="color:var(--mute);font-size:14px">Grüßen geht, sobald du wieder sichtbar bist.</p>':`<div class="tr-g">${GRUSS.map((x,n)=>`<button data-act="trgruss" data-id="${n}" style="--k:var(--${['red','sun','blue','mint','lilac','sun'][n]})"${zu?' disabled':''}>${x}</button>`).join('')}</div>`}
     ${g.length?`<ul class="tr-f" aria-label="Letzte Grüße">${g.map(x=>`<li>${rundBild(x.t)}<p><small>${x.du?'Du':name(x.w,x.t)}, ${vor(x.vor)}</small>${GRUSS[x.nr]||''}</p></li>`).join('')}</ul>`:''}
     ${ziel()}
     <details class="so" data-so="treff"${A.soAuf.treff?' open':''} style="margin-top:22px"><summary>Stadt, Name und Sichtbarkeit</summary><span class="lbl" style="margin-top:0">Deine Stadt</span>${staedte(i.ort)}
      <span class="lbl">Du heißt ${name(i.w,i.t)}</span><button class="btn sm" data-act="trname">Anderer Name</button>
      <span class="lbl">Für andere</span>${seg('still',[['0','Sichtbar'],['1','Unsichtbar']],i.still)}
      <span class="lbl">Wochenziel</span>${seg('liga',[['1','Mitzählen'],['0','Nicht mitzählen']],i.liga)}
      <div style="padding:16px 0 14px"><button class="btn sm" data-act="traus">Aussteigen und alles davon löschen</button></div></details>
     <div class="row" style="margin-top:18px"><button class="btn grow" data-act="close">Schließen</button></div>`}
  /* Zeichnet nur neu, wenn sich etwas geändert hat, und lässt Stelle und Tastatur-Fokus stehen */
  function zeig(zwang){
    const b=$('#treff');if(!b)return;const h=S?S.ich?raum():beitritt():fehl?`<h2>Zusammen auf dem Globus</h2><p>Das braucht Internet. Gerade komme ich nicht durch, dein Fluselo läuft aber ganz normal weiter.</p><div class="row" style="margin-top:18px"><button class="btn" data-act="close">Schließen</button><button class="btn pri grow" data-act="treff">Noch mal versuchen</button></div>`:'<h2>Zusammen auf dem Globus</h2><div class="skel tr-lad" aria-label="Lädt"></div>';
    if(!zwang&&h===sig)return;sig=h;const e=document.activeElement,k=e&&b.contains(e)&&e.dataset.act?`[data-act="${e.dataset.act}"]`+['v','k','id'].map(x=>e.dataset[x]!=null?`[data-${x}="${e.dataset[x]}"]`:'').join(''):'';
    b.innerHTML=h;const t=b.querySelector('h2');if(t){t.id='sheet-h';const s=b.closest('.sheet');s.setAttribute('aria-labelledby','sheet-h');if(k){const n=b.querySelector(k);(n&&!n.disabled?n:s).focus({preventScroll:true})}}}
  TR.auf=()=>{if(!A.rpc()){A.toast('Dafür brauchst du ein Konto und Internet.');return}
    css();sig='';fehl=false;A.sheet('<div id="treff"></div>');zeig(true);
    ruf('fokus_treff_stand').then(()=>{if(dabei()&&!A.an())A.setze(true);puls()}).catch(()=>{if(!S||!dabei()){fehl=true;zeig()}clearTimeout(uhr);uhr=setTimeout(puls,PULS)})};
  // Fenster zu: Wer nur geschaut hat, ist damit wieder weg
  new MutationObserver(()=>{if(!offen()&&TR.war){TR.war=false;if(dabei()&&!timer()&&!S.ich.still&&A.rpc())da(false,0).catch(()=>{});if(!braucht())clearTimeout(uhr)}else if(offen())TR.war=true}).observe($('#layer'),{childList:true,subtree:true});

  const setze=async o=>{const i={...S.ich,...o};await ruf('fokus_treff_an',{p_wie:i.w,p_tier:i.t,p_ort:i.ort,p_liga:!!i.liga,p_still:!!i.still});
    if('still' in o){const m=timer();await da(!!i.still||!!m,i.still?0:m?m+1:DA_MIN)}if(o.liga){tagSig='';TR.tag()}};
  let laeuft=false;
  TR.klick=async(a,e)=>{
    const d=e.dataset;if(a==='treff')return TR.auf();
    if(laeuft)return;
    const L=$('#tr-liga');if(wahl&&L)wahl.liga=L.checked;
    if(!dabei()&&(a==='trname'||a==='trort')){if(a==='trname')Object.assign(wahl,wuerfel());else wahl.ort=d.v;return zeig(true)}
    laeuft=true;
    try{
      if(a==='trmit'){e.disabled=true;await ruf('fokus_treff_an',{p_wie:wahl.w,p_tier:wahl.t,p_ort:wahl.ort,p_liga:!!wahl.liga,p_still:false});wahl=null;A.setze(true);const m=timer();await da(!!m,m?m+1:DA_MIN);const s=$('#layer .sheet');if(s)s.scrollTop=0;puls();if(S.ich.liga)TR.tag();A.toast('Schön, dass du dabei bist.')}
      else if(a==='trname')await setze(wuerfel());
      else if(a==='trort')await setze({ort:d.v});
      else if(a==='trset')await setze({[d.k]:d.v==='1'});
      else if(a==='trgruss'){const r=await ruf('fokus_treff_gruss',{p_nr:+d.id});
        if(r==='langsam'){A.toast('Dein letzter Gruß ist gerade erst raus. Gleich geht es wieder.')}
        else if(r==='nicht_da'){const m=timer();await da(!!m,m?m+1:DA_MIN);A.toast('Tipp noch mal, jetzt bist du da.')}
        else{sperre=Date.now()+15e3;setTimeout(()=>zeig(true),15100);await ruf('fokus_treff_stand').catch(()=>zeig(true))}}
      else if(a==='traus'){if(!d.ok){d.ok='1';e.textContent='Wirklich aussteigen? Noch mal tippen';return}
        await ruf('fokus_treff_aus');stufe++;S=null;tagSig='';fZuletzt='';A.setze(false);A.close();neu();A.toast('Du bist raus, und alles davon ist gelöscht.')}
    }catch{e.disabled=false;A.toast('Das hat gerade nicht geklappt. Versuch es gleich noch mal.')}finally{laeuft=false}};

  /* Zeile im Fokus-Timer: wer mitmacht. Ein neuer Gruß steht dort kurz, ganz ohne Ton. */
  const chipIn=()=>{const h=(S.hier||[]).filter(x=>!x.du),f=h.filter(x=>x.f),g=(S.gruesse||[]).find(x=>!x.du&&x.vor<90&&x.id>=gesehen);if(g)gesehen=g.id;
    const l=g?[g]:(f.length?f:h).slice(0,3),t=g?`${name(g.w,g.t)}: ${GRUSS[g.nr]||''}`:S.ich.still?'Du bist gerade unsichtbar':f.length?`${f.length===1?name(f[0].w,f[0].t)+' fokussiert':f.length+' fokussieren'} mit dir in ${ORT[S.ich.ort]}`:h.length?`${h.length===1?'Jemand ist':h.length+' sind'} in ${ORT[S.ich.ort]}`:`Dein Platz in ${ORT[S.ich.ort]}`;
    return `<span class="v">${(l.length?l:[S.ich]).map(x=>rundBild(x.t,x.f)).join('')}</span><span>${esc(t)}</span>`};
  TR.chip=()=>{if(!an()||!dabei())return '<span id="tr-c" hidden></span>';css();return `<button class="tr-c" id="tr-c" data-act="treff">${chipIn()}</button>`};
  function chip(){const c=$('#tr-c');if(!c)return;if(c.tagName==='BUTTON'&&dabei())c.innerHTML=chipIn();else c.outerHTML=TR.chip()}

  /* Für den Globus: wer wo ist. null heißt, man macht nicht mit. */
  TR.stand=()=>an()&&dabei()?{ort:S.ich.ort,da:!!selbst(),orte:S.orte||{},hier:(S.hier||[]).filter(x=>!x.du).map(x=>({...x,name:name(x.w,x.t)}))}:null;
  TR.globus=()=>{if(an())puls()};
  TR.ganz=ganz;TR.rund=rundBild;TR.name=name;TR.ORT=ORT;
  return TR};
window.wuselTreff.TIERE=TIERE;window.wuselTreff.ganz=ganz;window.wuselTreff.rund=rundBild;
})();
