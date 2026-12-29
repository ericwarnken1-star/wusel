/* Macht die Bilder für die Stores aus www/ mit Beispieldaten: node bilder/store-fotos.cjs <Ordner>
   Vorher node bauen.mjs. Es entstehen roh/ (nur die App), dazu fertige Bilder mit Überschrift in 1206 x 2622 (6,3 Zoll) und iphone-1284x2778/ (6,5 Zoll). */
const {seite,start,ende,OK}=require('../test/nativ.test.cjs'),path=require('path'),fs=require('fs');
const W=path.join(__dirname,'../../wusel-app'),daten=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
// [Datei, Überschrift, Hintergrund, Schriftfarbe, Bild daneben]
const TEXT=[['1-heute','Eine Sache.<br>Ein kleiner Schritt.','#DFE3FF','#12141F','stufen'],['2-aufgaben','Große Aufgaben<br>werden klein.','#FFE3DD','#12141F','notiz'],['3-fokus','Sieh, wie viel Zeit<br>noch bleibt.','#3552FF','#fff','timer'],
  ['4-belohnung','Jeder Schritt<br>bringt dir etwas.','#FFE9AE','#12141F','geschenk'],['5-buddy','Du musst nicht<br>allein anfangen.','#E6DAFA','#12141F','']];
(async()=>{
  const aus=process.argv[2],roh=path.join(aus,'roh'),gross=path.join(aus,'iphone-1284x2778');for(const d of [roh,gross])fs.mkdirSync(d,{recursive:true});
  // Auf den Bildern ist es immer später Vormittag, egal wann sie entstehen: passende Zeitzone wählen
  let v=10-new Date().getUTCHours();if(v<-12)v+=24;if(v>12)v-=24;const tz=v?`Etc/GMT${v>0?'-':'+'}${Math.abs(v)}`:'UTC';
  const heute=new Date().toLocaleDateString('sv-SE',{timeZone:tz}),jetzt=Date.now();
  const T=(id,title,mins,prio,slot,color,steps=[],done=false)=>({id:'t_'+id,kind:'task',title,mins,prio,slot,color,plan:'today',day:heute,steps:steps.map(([t,d])=>({t,d})),done,created:jetzt-color,...(done?{doneAt:jetzt}:{})});
  const items=[{id:'profile',kind:'profile',name:'Alex',xp:340,spent:120,goal:100,hue:0,calm:false,play:'full',lastOpen:heute,einst:true,kalFrage:1,teile:{},buddy:{on:true,met:true,tourDone:true,name:'Mia',who:'f',vibe:'warm'},streakBest:5,stats:{done:23,focusMin:310,parked:2,cheers:1,early:3},share:true,
      energy:{day:heute,lvl:3},rewards:[{id:'r1',name:'Kaffee in Ruhe',cost:40},{id:'r2',name:'Eine Folge Lieblingsserie',cost:120},{id:'r3',name:'30 Minuten Zocken',cost:200},{id:'r4',name:'Etwas Schönes bestellen',cost:600}],redeemed:2},
    {id:'d_'+heute,kind:'day',xp:45,done:1,focus:25},
    T(1,'Arzttermin bestätigen',5,'high','',0,[],true),
    T(2,'Projektbericht schreiben',45,'high','',1,[['Alte Version öffnen',false],['Drei Stichpunkte tippen',false],['Ersten Punkt ausformulieren',false]]),
    T(3,'Wäsche aufhängen',15,'mid','14:00',2,[['Maschine ausräumen',false],['Ständer aufstellen',false]]),
    T(4,'Mama zurückrufen',15,'mid','18:30',3)];
  const br=await start(),s=await seite(br,{plat:'ios',acc:OK,items,gross:true,tz}),{p}=s;
  await p.waitForSelector('#nav');await p.waitForTimeout(2500);
  const foto=n=>p.screenshot({path:path.join(roh,n+'.png')}),tippe=(a,id)=>p.evaluate(([a,id])=>{const b=document.createElement('button');b.dataset.act=a;if(id)b.dataset.id=id;document.body.append(b);b.click();b.remove()},[a,id]);
  await foto('1-heute');
  // Mini-Schritte: die Aufgabe im Tagesplan aufklappen
  await p.locator('.tl .task:has-text("Projektbericht") .open-btn').click();await p.waitForTimeout(500);
  await p.locator('.h-sec:has-text("Dein Tag")').first().evaluate(e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-70));await p.waitForTimeout(500);await foto('2-aufgaben');
  await p.evaluate(()=>scrollTo(0,0));await tippe('tab','rewards');await p.waitForTimeout(700);await foto('4-belohnung');
  await tippe('buddy');await p.waitForTimeout(900);await foto('5-buddy');await p.keyboard.press('Escape');await p.waitForTimeout(400);
  await tippe('focus','t_2');await p.waitForTimeout(1500);await foto('3-fokus');
  if(s.fehler.length)console.log(s.fehler);await s.c.close();
  // Überschrift und Handy-Rahmen
  const schrift=daten(path.join(W,'fonts/bricolage-grotesque-latin-opsz-normal.woff2'),'font/woff2');
  await Promise.all([[402,874,3,aus,''],[428,926,3,gross,'-1284x2778']].map(async([w,h,f,ziel,zusatz])=>{
    const q=await br.newPage({viewport:{width:w,height:h},deviceScaleFactor:f});
    for(const [n,t,bg,c,b] of TEXT){
      await q.setContent(`<style>@font-face{font-family:B;src:url(${schrift});font-weight:200 800}*{box-sizing:border-box;margin:0}body{height:${h}px;overflow:hidden;background:${bg};position:relative}
        h1{font:800 ${w*.095}px/1.05 B;letter-spacing:-.03em;color:${c};padding:${h*.07}px ${w*.075}px 0;position:relative;z-index:1}
        .h{position:absolute;left:11%;width:78%;top:${h*.235}px;border-radius:${w*.115}px;border:${w*.02}px solid #12141F;overflow:hidden;box-shadow:0 24px 60px #12141f38}.h img{display:block;width:100%}
        .b{position:absolute;right:${w*.025}px;top:${h*.155}px;width:${w*.27}px;z-index:2}.t{position:absolute;left:10%;width:80%;top:${h*.175}px}${b?'':`.h{top:${h*.42}px}.h img{margin-top:-78%}`}</style>
        <h1>${t}</h1>${b?'':`<img class="t" src="${daten(path.join(W,'bild/helfer.webp'),'image/webp')}">`}<div class="h"><img src="${daten(path.join(roh,n+'.png'),'image/png')}"></div>${b?`<img class="b" src="${daten(path.join(W,'bild',b+'.webp'),'image/webp')}">`:''}`);
      await q.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
      await q.screenshot({path:path.join(ziel,n+zusatz+'.png')})}
    await q.close()}));
  await ende(br);
})();
