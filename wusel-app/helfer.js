/* Fluselo: der Helfer läuft ab und zu durchs Bild, winkt und sagt etwas.
   Bekommt alles Nötige über init(), damit index.html nur wenige Haken braucht.
   Gemalte Figuren kommen lebendig aus gemalt.js (H.gm), gezeichnete als einfache Bilder über full(). */
(()=>{
'use strict';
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
.hf{position:fixed;inset:0;z-index:24;overflow:hidden;pointer-events:none;--hh:min(26vh,200px);--floor:calc(74px + env(safe-area-inset-bottom,0px))}
.hf[hidden]{display:none}
.hf-m{position:absolute;left:0;bottom:var(--floor);height:var(--hh);width:0;will-change:transform}
.hf-b{position:absolute;bottom:0;left:0;height:100%;width:calc(var(--hh)*.4);transform:translateX(-50%);pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hf-gm .hf-f{width:calc(var(--hh)*1.15);height:calc(var(--hh)*1.25);left:0;bottom:0;inset:auto auto 0 calc(var(--hh)*-.575)}
.hf-gm .hf-f>canvas{position:static;transform:none;width:100%;height:100%}
.hf-gm.left .hf-f{transform:none}
.hf-frei{bottom:auto;top:0;height:0}.hf-frei>*{position:absolute}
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
.hf .hf-bub{position:absolute;bottom:calc(var(--floor) + var(--hh) + 12px);width:max-content;max-width:min(270px,calc(100vw - 24px));pointer-events:auto;animation:hfpop .22s ease-out;background:var(--surface);box-shadow:0 0 0 1px var(--line),0 2px 6px rgba(18,20,31,.10),0 10px 30px rgba(18,20,31,.20);--btn:var(--surface2);font-size:calc(15px*var(--z,1))}
.hf .hf-bub.bub::before{left:var(--tip,30px);top:auto;bottom:-5px}
.hf-bub p{padding-right:26px}
.hf-x{position:absolute;right:2px;top:2px;width:40px;height:40px;display:grid;place-items:center;color:var(--mute)}
.hf-go{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hf-go .btn{min-height:40px;padding:0 12px;font-size:calc(14px*var(--z,1))}
@keyframes hfpop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.hf.gem{--hh:min(28vh,240px)}.hf.frei{--hh:min(40vh,320px)}
/* Schmal: die Blase steht neben der Figur statt darüber, dann bleibt die Karte „Jetzt dran“ frei */
.hf .hf-bub.seit.bub::before{left:auto;right:-5px;bottom:24px}
.hf-m.geht .hf-b{pointer-events:none}
@media (min-width:860px){.hf{--hh:min(38vh,300px);--floor:8px}.hf.gem{--hh:min(38vh,340px)}.hf.frei{--hh:min(46vh,430px)}}
@media (prefers-reduced-motion:reduce){.hf *{animation:none!important}}`;
  document.head.append(s);
}

/* Zeichnet eine Bewegung: walk, wave, talk, cheer, idle */
function pose(m){
  if(!cur)return;const b=cur.b,f=cur.fig,A=cur.api;cur.pose=m;
  if(cur.gm){
    if(!A)return;
    if(m==='walk'){A.act('');A.gang(cur.richtung||1);return}
    A.gang(null);if(m==='wave')A.act('winken');else if(m==='cheer')A.act('jubeln');else if(m==='talk')A.talk(cur.rede||2.5);
    return;
  }
  f.className='hf-f draw hf-'+m;
  f.innerHTML=m==='walk'?H.full(b,{stride:1})+H.full(b,{stride:-1}):H.full(b,{wave:m==='wave'||m==='cheer',mood:m==='cheer'?4:null,cls:m==='idle'?'b-idle':''});
}

const still=()=>document.documentElement.classList.contains('v-still');
const noMove=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||still();
function busy(){
  const a=document.activeElement;
  return document.hidden||H.busy()||!!document.querySelector('#layer > *,.lvlup,.tour.on')||!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
}
const quiet=()=>{try{return localStorage.getItem(QUIET)===H.day()}catch{return false}};

function move(to,run){
  const from=cur.x,d=Math.abs(to-from);cur.m.classList.toggle('left',to<from);cur.m.classList.add('geht');
  const hh=cur.m.offsetHeight,v=hh*(cur.gm?.4:.55);cur.richtung=Math.sign(to-from)||1;
  pose('walk');cur.x=to;
  const a=cur.m.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],{duration:d/v*1000,easing:'linear',fill:'forwards'});
  cur.anim=a;
  return a.finished.then(()=>{run.m.classList.remove('geht');return cur===run},()=>false);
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
  const sp=cat!=='night'&&H.spruch();if(sp&&sp!==last)return {t:sp,k:'hi'};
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
  (o.btn||[[H.ki()?'Reden':'Hilf mir',()=>{gone();H.talk()}],['Heute Ruhe',()=>{try{localStorage.setItem(QUIET,H.day())}catch{}leave();H.toast('Alles klar, heute komme ich nicht mehr von allein vorbei.')}]]).forEach(([l,fn],i)=>{
    const k=document.createElement('button');k.className='btn sm'+(i||!o.btn?'':' pri');k.textContent=l;k.onclick=fn;g.append(k)});
  e.append(g);root.append(e);
  if(cur.seit){const hh=cur.m.offsetHeight,re=innerWidth-cur.x+hh*.2+8;e.classList.add('seit');e.style.maxWidth=Math.min(270,innerWidth-re-12)+'px';e.style.right=re+'px';e.style.bottom=`calc(var(--floor) + ${Math.round(hh*.42)}px)`;
    const k=document.querySelector('.now .btn.pri'),kb=k&&k.getBoundingClientRect(),r=e.getBoundingClientRect(); // auf kleinen Handys tiefer, damit „Los geht’s“ frei bleibt
    if(kb&&r.top<kb.bottom+6&&r.bottom>kb.top)e.style.bottom=`calc(var(--floor) + ${Math.max(4,Math.round(hh*.42-(kb.bottom+6-r.top)))}px)`;
    return}
  const w=e.offsetWidth,l=Math.max(12,Math.min(innerWidth-w-15,cur.x-w*.5));
  if(cur.oben)e.style.bottom=Math.min(innerHeight-e.offsetHeight-12,innerHeight-cur.oben+10)+'px';
  e.style.left=l+'px';e.style.setProperty('--tip',Math.max(14,Math.min(w-30,cur.x-l-7))+'px');
}

/* Spaziergang: der ganze Bildschirm ist der Boden. Oben ist weit weg und klein, unten nah und groß.
   Tippst du ins Leere, läuft die Figur dorthin. Tippst du sie an, bleibt sie stehen und reagiert. */
async function stroll(){
  const b=H.bud();if(cur||!b||!H.on()||!H.isReal(b))return;
  mount(true,true);root.innerHTML='<div class="hf-m hf-gm hf-frei"><div class="hf-sh"></div><div class="hf-f"></div><div class="hf-b"></div></div>';
  const m=root.firstChild,run=cur={b,m,fig:m.children[1],gm:true,top:true,pose:'walk',leaving:false,x:0,y:0,dir:1},W=innerWidth,HH=innerHeight;
  H.shown(true);const hh=parseFloat(getComputedStyle(run.fig).height)/1.25;m.children[2].style.cssText=`height:${hh}px;width:${hh*.4}px;left:0`;
  const api=await H.gm.buehne(run.fig,b,{hoehe:hh*.96,fuss:hh*.012,still:true});if(cur!==run)return;if(!api){gone();return}run.api=api;
  const rnd=(lo,hi)=>lo+Math.random()*(hi-lo),left=Math.random()<.5,rand=hh*.5,tief=y=>.5+.55*Math.max(0,Math.min(1,(y-HH*.2)/(HH*.75))),n=W<700?3:4,pts=[];
  for(let i=1;i<=n;i++)pts.push([left?W*i/(n+1):W-W*i/(n+1),rnd(HH*.42,HH*.9)]);
  const out=[left?W+rand:-rand,rnd(HH*.5,HH*.85)];run.x=left?-rand:W+rand;run.y=rnd(HH*.5,HH*.8);
  let goal=pts.shift(),zuletzt=performance.now(),rufe=0,halt=0;
  const put=()=>{const s=tief(run.y);m.style.transform=`translate(${run.x}px,${run.y}px) scale(${s})`;run.oben=run.y-hh*s*1.02};put();
  const off=()=>document.removeEventListener('pointerup',tap);
  function tap(e){if(cur!==run||rufe>=8||e.target.closest('button,a,input,textarea,select,summary,label,[data-act],.hf'))return;rufe++;halt=0;const o=root.querySelector('.hf-bub');if(o)o.remove();goal=[e.clientX,Math.max(HH*.3,Math.min(HH-6,e.clientY))]}
  document.addEventListener('pointerup',tap);
  m.children[2].onclick=e=>{if(cur!==run)return;halt=performance.now()+6500;api.gang(null);const t=beruehrt(run,e);bubble({t:t||H.line('chat')})};
  const step=t=>{
    if(cur!==run){off();return}requestAnimationFrame(step);
    const dt=Math.min(.05,(t-zuletzt)/1000);zuletzt=t;
    if(halt){if(t<halt||root.contains(document.activeElement)||root.matches(':hover')&&t<halt+8000)return;halt=0;const o=root.querySelector('.hf-bub');if(o)o.remove()}
    const dx=goal[0]-run.x,dy=goal[1]-run.y,d=Math.hypot(dx,dy*1.6),v=hh*.42*tief(run.y)*dt;
    if(d<=v*1.5){if(goal===out){off();gone();return}api.gang(null);if(rufe){api.act('winken')}goal=pts.shift()||out;halt=t+(rufe?2600:900);return}
    api.gang(Math.abs(dx)<Math.abs(dy)*.5?dx/Math.abs(dy||1):Math.sign(dx));run.x+=dx/d*v;run.y+=dy/d*v;put()};
  requestAnimationFrame(step);
}
/* Berührung an einer gemalten Figur: liefert den passenden Satz */
function beruehrt(run,e){const c=run.fig.querySelector('canvas');if(!c||!run.api)return '';const r=c.getBoundingClientRect();return H.gm.fass(run.api,run.api.treffer((e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height),run.b)}
function mount(gm,frei){
  if(!root){css();root=document.createElement('div');root.className='hf';document.body.append(root)}
  root.hidden=false;root.classList.toggle('gem',!!gm);root.classList.toggle('frei',!!frei);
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
  const gm=H.isReal(b);mount(gm);root.innerHTML='<div class="hf-m'+(gm?' hf-gm':'')+'"><div class="hf-sh"></div><div class="hf-f"></div><div class="hf-b"></div></div>';
  const m=root.firstChild,run=cur={b,m,fig:m.children[1],dir:Math.random()<.5?1:-1,x:0,pose:'',leaving:false,gm};
  H.shown(true);
  m.children[2].onclick=e=>hello(run,e);
  if(gm){m.style.transform='translateX(-999px)';const hh=m.offsetHeight;run.api=await H.gm.buehne(run.fig,b,{hoehe:hh*.96,fuss:hh*.012,still:true});if(cur!==run)return;if(!run.api){gone();return}}
  const w=m.offsetHeight*.4,W=innerWidth,eng=W<700,
    rand=(document.querySelector('.main')||document.body).getBoundingClientRect().right,stop=eng?W-w*.75:W-rand>w*1.2?rand+(W-rand)/2:W-w*.9; // neben dem Inhalt, nicht darauf
  run.seit=eng;
  const say=o.say||text();last=say.t;seen++;
  if(o.at){run.x=o.at;m.style.transform=`translateX(${o.at}px)`}
  else if(noMove()){run.x=stop;m.style.transform=`translateX(${stop}px)`}
  else{run.x=run.dir>0?-w:W+w;m.style.transform=`translateX(${run.x}px)`;if(!await move(stop,run))return}
  m.classList.remove('left');
  bubble(say);pose(say.k==='yay'?'cheer':'wave');
  if(!await wait(2600,run)||run.leaving)return;
  run.rede=Math.min(4,.8+say.t.length*.05);pose('talk');if(!await wait(Math.min(5000,1200+say.t.length*35),run)||run.leaving)return;
  pose('idle');linger(run,say.btn?14000:7000);
}
/* Antippen: winkt zurück */
async function hello(run,e){
  if(cur!==run||run.leaving||run.hold)return;
  if(run.anim&&run.anim.playState==='running')return;
  if(run.gm){const t=e&&beruehrt(run,e);if(t){const p=root.querySelector('.hf-bub p');if(p&&!root.querySelector('.hf-go .pri'))p.textContent=t;run.hold=true;await wait(2600,run);run.hold=false;return}}
  run.hold=true;pose('wave');await wait(2200,run);run.hold=false;if(cur===run&&!run.leaving)pose('idle');
}

function tick(){
  if(!H)return;
  if(cur){if(busy()||!H.on())gone();return}
  if(!next||Date.now()<next||!H.on()||quiet()||still())return;
  if(busy()){next=Date.now()+20e3;return}
  const offer=H.offer();
  if(!offer&&!noMove()&&H.isReal(H.bud())&&Math.random()<.4)stroll();else visit(offer?{say:offer}:null);
}
window.wuselHelfer={
  FREQ,freqOf,
  init(h){H=h;plan(true);setInterval(tick,700)},
  /* neu planen, wenn die Einstellung geändert wurde */
  plan(){if(H){if(cur&&freqOf(H.bud(),H.calm())==='aus')gone();plan()}},
  /* „Jetzt vorbeikommen“ in den Einstellungen */
  come(say){if(H&&!cur)setTimeout(()=>visit(say?{say}:null),350)},
  stroll(){if(H&&!cur)setTimeout(stroll,350)},
  hide(){gone()},
  /* kurzer Dank nach einem Knopf in der Sprechblase */
  freu(t){if(!cur||cur.leaving)return;const run=cur;bubble({t,btn:[]});pose('cheer');run.hold=true;setTimeout(()=>{run.hold=false},2600)},
  /* nach einem Haken: kurz mitfreuen, höchstens alle drei Minuten */
  yay(){
    if(!H||!H.on()||still()||quiet()||freqOf(H.bud(),H.calm())==='aus')return;
    if(cur){if(!cur.leaving&&!cur.top&&cur.pose!=='walk')pose('cheer');return}
    if(Date.now()-lastEnd<18e4)return;
    setTimeout(()=>{if(!cur&&!busy())visit({say:{t:H.line('yay'),k:'yay'}})},1200);
  }};
})();
