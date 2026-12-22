/* Macht die Bilder für den App Store (6,9 Zoll, 1320 x 2868) aus www/ mit Beispieldaten: node bilder/store-fotos.cjs <Ordner> */
const {seite,start,ende,OK}=require('../test/nativ.test.cjs'),path=require('path');
(async()=>{
  const aus=process.argv[2],heute=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'}),jetzt=Date.now();
  const T=(id,title,mins,prio,slot,color,steps=[],done=false)=>({id:'t_'+id,kind:'task',title,mins,prio,slot,color,plan:'today',day:heute,steps:steps.map(([t,d])=>({t,d})),done,created:jetzt-color,...(done?{doneAt:jetzt}:{})});
  const items=[{id:'profile',kind:'profile',name:'Alex',xp:340,spent:120,goal:100,hue:0,calm:false,play:'full',lastOpen:heute,einst:true,teile:{},buddy:{on:true,met:true,tourDone:true,name:'Mia',who:'f',vibe:'warm'},streakBest:5,stats:{done:23,focusMin:310,parked:2,cheers:1,early:3},share:true,
      energy:{d:heute,v:3},rewards:[{id:'r1',name:'Kaffee in Ruhe',cost:40},{id:'r2',name:'Eine Folge Lieblingsserie',cost:120},{id:'r3',name:'30 Minuten Zocken',cost:200},{id:'r4',name:'Etwas Schönes bestellen',cost:600}],redeemed:2},
    {id:'d_'+heute,kind:'day',xp:45,done:2,focus:25},
    T(1,'Arzttermin bestätigen',5,'high','09:30',0,[['Nummer raussuchen',true],['Anrufen oder online bestätigen',false]]),
    T(2,'Projektbericht schreiben',45,'high','11:00',1,[['Alte Version öffnen',false],['Gliederung mit drei Punkten tippen',false],['Den ersten Punkt ausformulieren',false]]),
    T(3,'Wäsche aufhängen',15,'mid','14:00',2,[['Maschine ausräumen',false],['Ständer aufstellen',false]]),
    T(4,'Mama zurückrufen',15,'mid','18:30',3),T(5,'Einkaufsliste schreiben',5,'low','',4)];
  const br=await start(),s=await seite(br,{plat:'ios',acc:OK,items,gross:true}),{p}=s;
  await p.waitForSelector('#nav');await p.waitForTimeout(2500);
  const foto=n=>p.screenshot({path:path.join(aus,n+'.png')}),tippe=(a,id)=>p.evaluate(([a,id])=>{const b=document.createElement('button');b.dataset.act=a;if(id)b.dataset.id=id;document.body.append(b);b.click();b.remove()},[a,id]);
  await foto('1-heute');await tippe('tab','tasks');await p.waitForTimeout(700);await foto('2-aufgaben');
  await tippe('focus','t_2');await p.waitForTimeout(1500);await foto('3-fokus');await p.keyboard.press('Escape');
  await p.reload();await p.waitForTimeout(2500);await tippe('tab','rewards');await p.waitForTimeout(700);await foto('4-belohnung');
  await tippe('coach');await p.waitForSelector('#coach-in');await p.fill('#coach-in','Ich komme heute nicht in Gang');await p.press('#coach-in','Enter');await p.waitForSelector('[data-act=aimeld]');await p.waitForTimeout(600);await foto('5-buddy');
  await ende(br);if(s.fehler.length)console.log(s.fehler);
})();
