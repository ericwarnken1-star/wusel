/* Wusel: der Helfer läuft ab und zu durchs Bild, winkt und sagt etwas.
   Bekommt alles Nötige über init(), damit index.html nur wenige Haken braucht.
   Echte Figuren liegen als Clips unter helfer/<name>-<bewegung>.webp (mit durchsichtigem Hintergrund). */
(()=>{
'use strict';
/* Je Figur: Bildgröße der Clips, Körperhöhe im Bild, Kopfausschnitt (x, y, Breite) im Standbild, Schrittweite in Körperhöhen pro Sekunde */
const REAL={};
const has=who=>!!REAL[who];
const src=(who,m)=>`helfer/${REAL[who].n}${m==='still'?'':'-'+m}.webp`;

const EVERY={oft:2,mittel:6,selten:15};
const FREQ=[['oft','Oft'],['mittel','Ab und zu'],['selten','Selten'],['aus','Aus']];
const freqOf=(b,calm)=>b&&(b.walk==='aus'||EVERY[b.walk])?b.walk:calm?'aus':'mittel';
const QUIET='wusel.helfer.ruhe';

/* Kurze Sätze ohne Druck, je Charakter */
const LINES={
 warm:['Hey{n}, ich wollte nur kurz winken.','Hast du heute schon was getrunken? Ein Schluck reicht.','Alles in deinem Tempo. Ich bin in der Nähe.','Schultern locker lassen. Tut gut, oder?'],
 cheeky:['Bin nur auf der Durchreise{n}. Tu so, als wär ich nicht da.','Wasser. Trinken. Du. Ich frag nur für einen Freund.','Ich vertrete mir die Beine. Du dir auch mal?','Falls du gerade etwas suchst: Es liegt bestimmt da, wo du schon geguckt hast.'],
 calm:['Ich geh hier nur langsam vorbei.','Einmal tief einatmen. Und aus.','Kein Stress. Nur ein kleines Hallo.','Ein Schluck Wasser. Mehr nicht.'],
 hype:['Huhu{n}! Ich wollte dir nur zuwinken!','Kurz strecken! Arme hoch! Super!','Ich hab gute Laune mitgebracht, bitte schön!','Wasserpause! Prost!'],
 dry:['Kontrollgang. Alles in Ordnung.','Hinweis: Trinken nicht vergessen.','Kurzes Hallo. Das war’s schon.','Empfehlung: einmal aufstehen und strecken.'],
 flirty:['Ich musste einfach kurz bei dir vorbeischauen{n}.','Na du? Trink mal einen Schluck, dann strahlst du noch mehr.','Nur ein Winken. Na gut, und ein Lächeln.','Kurz strecken? Ich mach mit.']};
LINES.spicy=LINES.flirty;

let H=null,root=null,cur=null,next=0,last='',lastEnd=0,seen=0;
const wait=(ms,run)=>new Promise(r=>setTimeout(()=>r(cur===run),ms));

function css(){
  const s=document.createElement('style');
  s.textContent=`
.hf{position:fixed;inset:0;z-index:24;overflow:hidden;pointer-events:none;--hh:min(34vh,230px);--floor:calc(74px + env(safe-area-inset-bottom,0px))}
.hf[hidden]{display:none}
.hf-m{position:absolute;left:0;bottom:var(--floor);height:var(--hh);width:0;will-change:transform}
.hf-b{position:absolute;bottom:0;left:0;height:100%;width:calc(var(--hh)*.4);transform:translateX(-50%);pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hf-t{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 6px 6px rgba(10,12,20,.28))}
.hf-t img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.hf-t .hf-b{inset:15%;width:auto;height:auto;transform:none}
.hf-f{position:absolute;inset:0;pointer-events:none}
.hf-f>*{position:absolute;bottom:0;left:50%;transform:translateX(-50%);max-width:none;display:block}
.hf-f>svg{height:100%;width:auto;overflow:visible}
.hf-m.left .hf-f{transform:scaleX(-1)}
.hf-sh{position:absolute;left:50%;bottom:-5px;width:calc(var(--hh)*.34);height:10px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(10,12,20,.3),transparent)}
.hf-walk.draw{animation:hfhop .52s ease-in-out infinite}
.hf-walk.draw>svg:nth-child(1){animation:hfa .52s steps(1) infinite}
.hf-walk.draw>svg:nth-child(2){animation:hfb .52s steps(1) infinite}
@keyframes hfhop{0%,50%,100%{margin-bottom:0}25%,75%{margin-bottom:4px}}
@keyframes hfa{0%{opacity:1}50%{opacity:0}}
@keyframes hfb{0%{opacity:0}50%{opacity:1}}
.b-fore{transform-box:view-box}
.hf-wave .b-fore,.hf-cheer .b-fore{animation:hfwave .5s ease-in-out infinite alternate}
@keyframes hfwave{from{transform:rotate(-14deg)}to{transform:rotate(20deg)}}
.hf-talk.draw{animation:bob .35s ease-in-out infinite alternate}
.hf .hf-bub{position:absolute;bottom:calc(var(--floor) + var(--hh) + 12px);width:max-content;max-width:min(270px,calc(100vw - 24px));pointer-events:auto;animation:hfpop .22s ease-out;box-shadow:3px 3px 0 var(--ink)}
.hf .hf-bub.bub::before{left:var(--tip,30px);top:auto;bottom:-9px;transform:rotate(-45deg)}
.hf-bub p{padding-right:26px}
.hf-x{position:absolute;right:2px;top:2px;width:40px;height:40px;display:grid;place-items:center;color:var(--mute)}
.hf-go{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hf-go .btn{min-height:40px;padding:0 12px;font-size:14px}
@keyframes hfpop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (min-width:860px){.hf{--hh:min(38vh,300px);--floor:8px}}
@media (prefers-reduced-motion:reduce){.hf *{animation:none!important}}`;
  document.head.append(s);
}

/* Zeichnet eine Bewegung: walk, wave, talk, cheer, idle */
function pose(m){
  if(!cur)return;const b=cur.b,f=cur.fig,who=b.who,real=H.isReal(b);
  if(real){
    const R=REAL[who],k=m==='walk'||m==='wave'||m==='talk'?m:m==='cheer'?'wave':'still',c=R.clips[k],i=new Image();
    i.alt='';i.style.height=(100*c[1]/c[2])+'%';i.style.marginBottom=`calc(var(--hh)*${-c[3]/c[2]})`;
    const put=()=>{if(cur&&cur.fig===f&&cur.pose===m){f.className='hf-f hf-'+m;f.replaceChildren(i)}};
    cur.pose=m;i.onload=put;i.src=src(who,k);
  }else{
    cur.pose=m;f.className='hf-f draw hf-'+m;
    f.innerHTML=m==='walk'?H.full(b,{stride:1})+H.full(b,{stride:-1}):H.full(b,{wave:m==='wave'||m==='cheer',mood:m==='cheer'?4:null,cls:m==='idle'?'b-idle':''});
  }
}

const still=()=>document.documentElement.classList.contains('v-still');
const noMove=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||still();
function busy(){
  const a=document.activeElement;
  return document.hidden||H.busy()||!!document.querySelector('#layer > *,.lvlup,.tour.on')||!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
}
const quiet=()=>{try{return localStorage.getItem(QUIET)===H.day()}catch{return false}};

function move(to,run){
  const from=cur.x,d=Math.abs(to-from);cur.m.classList.toggle('left',to<from);
  const hh=cur.m.offsetHeight,R=H.isReal(cur.b)&&REAL[cur.b.who],v=hh*(R?R.speed:.55);
  pose('walk');cur.x=to;
  const a=cur.m.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],{duration:d/v*1000,easing:'linear',fill:'forwards'});
  cur.anim=a;
  return a.finished.then(()=>cur===run,()=>false);
}
function gone(){
  if(!cur)return;const r=cur;cur=null;if(r.anim)try{r.anim.cancel()}catch{}
  root.hidden=true;root.innerHTML='';lastEnd=Date.now();plan();H.shown(false);
}
function plan(first){
  const f=freqOf(H.bud(),H.calm());if(f==='aus'){next=0;return}
  next=Date.now()+(first?(f==='selten'?90e3:9e3):EVERY[f]*6e4*(.75+Math.random()*.5));
}

function text(){
  const b=H.bud(),cat=H.cat(),set=H.set(b),L=LINES[set]||LINES.warm;
  if(cat==='night')return {t:H.line('night'),k:'night'};
  /* auf „Heute“ steht der Satz zur Lage schon auf der Buddy-Karte */
  if(cat!=='start'&&!H.today()){if(Math.random()<.6){const t=H.line(cat);if(t&&t!==last)return {t,k:cat}}}
  const pool=L.filter(x=>x!==last);return {t:pool[Math.floor(Math.random()*pool.length)],k:'hi'};
}
function bubble(o){
  const old=root.querySelector('.hf-bub');if(old)old.remove();
  const e=document.createElement('div');e.className='bub hf-bub';e.setAttribute('role','group');e.setAttribute('aria-label',H.bud().name);
  const p=document.createElement('p');p.textContent=H.fill(o.t);e.append(p);
  const x=document.createElement('button');x.className='hf-x';x.setAttribute('aria-label','Schließen');x.textContent='✕';x.onclick=()=>leave();e.append(x);
  const g=document.createElement('div');g.className='hf-go';
  (o.btn||[['Reden',()=>{gone();H.talk()}],['Heute Ruhe',()=>{try{localStorage.setItem(QUIET,H.day())}catch{}leave();H.toast('Alles klar, heute komme ich nicht mehr von allein vorbei.')}]]).forEach(([l,fn],i)=>{
    const k=document.createElement('button');k.className='btn sm'+(i||!o.btn?'':' pri');k.textContent=l;k.onclick=fn;g.append(k)});
  e.append(g);root.append(e);
  const w=e.offsetWidth,l=Math.max(12,Math.min(innerWidth-w-15,cur.x-w*.5));
  e.style.left=l+'px';e.style.setProperty('--tip',Math.max(14,Math.min(w-30,cur.x-l-7))+'px');
}

/* Spaziergang von oben gesehen: der Bildschirm ist der Boden. Tippst du ins Leere, läuft sie dorthin,
   tippst du sie an, bleibt sie stehen, schaut hoch und redet. Braucht den Clip „top“. */
async function stroll(){
  const b=H.bud();if(cur||!b||!H.on()||!H.isReal(b)||!REAL[b.who].clips.top)return;
  mount();const R=REAL[b.who],c=R.clips.top,W=innerWidth,HH=innerHeight,size=Math.min(150,W*.34);
  root.innerHTML='<div class="hf-t"><img alt=""><div class="hf-b"></div></div>';
  const m=root.firstChild,run=cur={b,m,top:true,pose:'top',leaving:false,x:0,y:0,to:null},img=m.firstChild;
  m.style.width=m.style.height=size+'px';img.src=src(b.who,'top');H.shown(true);
  await preload(b.who);if(cur!==run)return;
  const rnd=(lo,hi)=>lo+Math.random()*(hi-lo),left=Math.random()<.5,pts=[];
  run.x=left?-size:W+size;run.y=rnd(HH*.25,HH*.6);
  const n=W<700?3:4;for(let i=1;i<=n;i++)pts.push([left?W*i/(n+1):W-W*i/(n+1),rnd(HH*.18,HH*.78)]);
  const out=[left?W+size:-size,rnd(HH*.25,HH*.7)];
  let ang=left?90:-90,last=performance.now(),goal=pts.shift(),calls=0;
  const put=()=>{m.style.transform=`translate(${run.x-size/2}px,${run.y-size/2}px) rotate(${ang}deg)`};put();
  m.lastChild.onclick=()=>{
    if(cur!==run)return;const x=run.x;off();cur=null;root.innerHTML='';
    visit({at:Math.max(70,Math.min(W-70,x)),say:{t:H.line('chat'),k:'hi'}})};
  const tap=e=>{if(cur!==run||calls>=5||e.target.closest('button,a,input,textarea,select,summary,label,[data-act],.hf'))return;calls++;goal=[e.clientX,e.clientY]};
  const off=()=>document.removeEventListener('pointerup',tap);document.addEventListener('pointerup',tap);
  /* läuft in weichen Kurven von Punkt zu Punkt */
  const step=t=>{
    if(cur!==run){off();return}
    const dt=Math.min(.05,(t-last)/1000);last=t;
    const dx=goal[0]-run.x,dy=goal[1]-run.y,d=Math.hypot(dx,dy),want=Math.atan2(dx,-dy)*180/Math.PI,diff=((want-ang+540)%360)-180;
    ang+=Math.max(-200*dt,Math.min(200*dt,diff));
    const v=size*R.topSpeed*dt*Math.max(.25,1-Math.abs(diff)/120),a=ang*Math.PI/180;
    run.x+=Math.sin(a)*v;run.y-=Math.cos(a)*v;put();
    if(d<size*.35){if(goal===out){off();gone();return}goal=pts.shift()||out}
    requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function mount(){
  if(!root){css();root=document.createElement('div');root.className='hf';document.body.append(root)}
  root.hidden=false;
}

async function leave(){
  if(!cur)return;const run=cur;if(run.leaving)return;run.leaving=true;
  const old=root.querySelector('.hf-bub');if(old)old.remove();
  if(!noMove()){const w=run.m.offsetHeight*.4;if(!await move(run.dir>0?innerWidth+w:-w,run))return}
  if(cur===run)gone();
}
/* Bleibt stehen, solange jemand liest, zeigt oder die Knöpfe benutzt */
async function linger(run,ms){
  let left=ms;
  while(left>0){if(!await wait(250,run)||run.leaving)return;if(!root.matches(':hover')&&!root.contains(document.activeElement)&&!run.hold)left-=250}
  if(cur===run)leave();
}
async function visit(o){
  o=o||{};const b=H.bud();if(cur||!b||!H.on())return;
  mount();root.innerHTML='<div class="hf-m"><div class="hf-sh"></div><div class="hf-f"></div><div class="hf-b"></div></div>';
  const m=root.firstChild,run=cur={b,m,fig:m.children[1],dir:Math.random()<.5?1:-1,x:0,pose:'',leaving:false};
  H.shown(true);
  m.children[2].onclick=()=>hello(run);
  const w=m.offsetHeight*.4,W=innerWidth,stop=W<700?W*(.4+Math.random()*.25):W*(.25+Math.random()*.5);
  const say=o.say||text();last=say.t;seen++;
  if(o.at){run.x=o.at;m.style.transform=`translateX(${o.at}px)`}
  else if(noMove()){run.x=stop;m.style.transform=`translateX(${stop}px)`}
  else{run.x=run.dir>0?-w:W+w;m.style.transform=`translateX(${run.x}px)`;if(H.isReal(b))await preload(b.who);if(cur!==run)return;if(!await move(stop,run))return}
  m.classList.remove('left');
  bubble(say);pose(say.k==='yay'?'cheer':'wave');
  if(!await wait(2600,run)||run.leaving)return;
  pose('talk');if(!await wait(Math.min(5000,1200+say.t.length*35),run)||run.leaving)return;
  pose('idle');linger(run,say.btn?14000:7000);
}
const loaded={};
function preload(who){
  return loaded[who]||(loaded[who]=Promise.race([Promise.all(Object.keys(REAL[who].clips).map(k=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=src(who,k)}))),new Promise(r=>setTimeout(r,8000))]));
}
/* Antippen: winkt zurück */
async function hello(run){
  if(cur!==run||run.leaving||run.hold)return;
  if(run.anim&&run.anim.playState==='running')return;
  run.hold=true;pose('wave');await wait(2200,run);run.hold=false;if(cur===run&&!run.leaving)pose('idle');
}

function tick(){
  if(!H)return;
  if(cur){if(busy()||!H.on())gone();return}
  if(!next||Date.now()<next||!H.on()||quiet()||still())return;
  if(busy()){next=Date.now()+20e3;return}
  const offer=H.offer();
  if(!offer&&!noMove()&&H.isReal(H.bud())&&REAL[H.bud().who].clips.top&&Math.random()<.4)stroll();else visit(offer?{say:offer}:null);
}
window.wuselHelfer={
  REAL,FREQ,has,src,freqOf,
  init(h){H=h;plan(true);setInterval(tick,700)},
  /* neu planen, wenn die Einstellung geändert wurde */
  plan(){if(H){if(cur&&freqOf(H.bud(),H.calm())==='aus')gone();plan()}},
  /* „Jetzt vorbeikommen“ in den Einstellungen */
  come(say){if(H&&!cur)setTimeout(()=>visit(say?{say}:null),350)},
  stroll(){if(H&&!cur)setTimeout(stroll,350)},
  hide(){gone()},
  /* nach einem Haken: kurz mitfreuen, höchstens alle drei Minuten */
  yay(){
    if(!H||!H.on()||still()||quiet()||freqOf(H.bud(),H.calm())==='aus')return;
    if(cur){if(!cur.leaving&&!cur.top&&cur.pose!=='walk')pose('cheer');return}
    if(Date.now()-lastEnd<18e4)return;
    setTimeout(()=>{if(!cur&&!busy())visit({say:{t:H.line('yay'),k:'yay'}})},1200);
  }};
})();
