/* Fluselo: mit Mia, Ben oder Robin reden, ganz ohne KI.
   Man tippt an, was los ist. Der Helfer antwortet in seinem Charakter und zeigt genau einen kleinen ersten Schritt aus den eigenen Aufgaben.
   Alles läuft auf dem Gerät, der Verlauf ist nach dem Schließen weg. Was die App dafür kann, kommt über init() aus index.html.
   Dieselben Sätze zeigen der KI, wie der Charakter klingt (stimme). */
(()=>{
'use strict';
/* {n} = „, Name“. Je Charakter ein oder zwei Fassungen, sie wechseln mit dem Tag. */
const SATZ={
 start:{
  warm:['Hey{n}, schön, dass du kurz reinschaust. Was ist gerade los?','Hallo{n}. Ich bin da. Was passt gerade am ehesten?'],
  cheeky:['Na{n}, wo hakt’s? Tipp drauf, ich verrate es keinem.','Da bist du ja{n}. Womit ärgert dich der Tag?'],
  calm:['Ich bin da{n}. Such dir aus, was am ehesten passt.','Hallo{n}. Kein Stress. Was ist gerade?'],
  hype:['Hey{n}! Sag an, wo klemmt’s? Das kriegen wir klein!','Da bist du{n}! Was knacken wir zusammen?'],
  dry:['Hallo{n}. Wo klemmt es?','Lagebericht{n}? Eine Auswahl genügt.'],
  flirty:['Na du{n}. Was hält dich auf? Ich bin ganz bei dir.']},
 gang:{
  warm:['Anfangen ist oft das Schwerste, das liegt nicht an dir. Wir nehmen nur dieses kleine Stück:','Kein Wunder, dass es klemmt, der Anfang ist immer zäh. Nur das hier, der Rest darf warten:'],
  cheeky:['Dein Gehirn streikt? Dann verhandeln wir. Es muss nur das hier machen:','Okay, wir tricksen. Wir tun so, als wäre das hier schon die ganze Aufgabe:'],
  calm:['Du musst nicht gleich in Gang kommen. Das hier reicht:','Ganz langsam. Nur das hier:'],
  hype:['Großer Anlauf? Brauchen wir nicht! Nur dieser Mini-Hüpfer:','Zwei Minuten, mehr will ich gar nicht! Und zwar nur das:'],
  dry:['Anfangen kostet am meisten. Also nehmen wir das kleinste Stück:','Normaler Startwiderstand. Lösung: kleinerer Schritt. Nämlich dieser:'],
  flirty:['Komm, ich mach es dir leicht. Nur das hier, dann darfst du mich beeindrucken:']},
 womit:{
  warm:['Du musst nicht alles abwägen. Ich habe für dich ausgesucht, und das ist gut genug:','Eine Sache reicht. Ich würde hiermit anfangen:'],
  cheeky:['Entscheiden nervt, also hab ich das erledigt. Bitte sehr:','Ich hab gewürfelt. Na gut, ich hab nachgedacht. Das hier:'],
  calm:['Eine Sache genügt. Ich schlage diese vor:','Der Rest darf leise werden. Nur das hier:'],
  hype:['Trommelwirbel! Die Eine für jetzt ist:','Ich hab die perfekte Startrampe für dich:'],
  dry:['Auswahl entfällt. Das hier zuerst:','Reihenfolge geklärt. Nummer eins:'],
  flirty:['Lass mich für dich wählen, ich hab Geschmack:']},
 kleiner:{
  warm:['Gern. Dann nur das:'],cheeky:['Noch kleiner? Kann ich:'],calm:['Dann noch weniger:'],hype:['Kleiner geht immer! Und zwar:'],dry:['Halbiert:'],flirty:['Für dich mach ich es noch kleiner:']},
 anders:{
  warm:['Na klar, dann eben etwas anderes. Wie wäre es damit:'],cheeky:['Mag ich nicht, zählt als Grund. Nächster Vorschlag:'],calm:['Gut. Dann das hier:'],hype:['Kein Ding, neue Runde! Wie wär’s damit:'],dry:['Abgelehnt, notiert. Alternative:'],flirty:['Wählerisch, das mag ich. Dann vielleicht das:']},
 genug:{
  warm:['Dann ist gerade nicht der Moment, und das ist in Ordnung. Eine Pause ist auch ein Schritt.'],cheeky:['Okay, dein Akku hat gewonnen. Offizielle Pause, von mir genehmigt.'],calm:['Dann ist jetzt Pause dran. Mehr nicht.'],hype:['Dann wird jetzt aufgetankt! Pause zählt voll mit!'],dry:['Kleiner geht nicht. Ergebnis: Pause.'],flirty:['Dann ruh dich aus. Du musst mir nichts beweisen.']},
 leer:{
  warm:['Auf deiner Liste steht für heute nichts Offenes. Schwirrt dir trotzdem etwas im Kopf? Schreib es kurz auf, dann ist es sicher.'],cheeky:['Deine Liste ist leer. Entweder bist du fertig, oder alles steckt noch im Kopf. Raus damit?'],calm:['Für heute ist nichts offen. Du darfst einfach da sein, oder du schreibst auf, was dich beschäftigt.'],hype:['Nichts offen! Freie Bahn! Kreist noch was im Kopf? Dann raus damit!'],dry:['Keine offenen Aufgaben. Option: Kopf ausleeren. Oder Feierabend.'],flirty:['Nichts offen? Dann hast du Zeit für dich. Oder du schreibst auf, was dir im Kopf herumgeht.']},
 viel:{
  warm:['Das ist wirklich viel. Gerade muss nichts davon fertig werden. Atme einmal lang aus, ich bin hier.','Kein Wunder, dass dein Kopf voll ist. Wir müssen nicht alles tragen, nur den nächsten Moment. Einmal lang ausatmen.'],
  cheeky:['Zu viel auf einmal, klarer Fall. Die Liste kann kurz draußen warten. Einmal lang ausatmen, sie läuft leider nicht weg.'],
  calm:['Dann legen wir alles kurz hin. Einmal lang ausatmen. Mehr ist gerade nicht dran.'],
  hype:['Stopp, Pausentaste! Alles darf kurz warten. Einmal lang ausatmen, das ist schon der erste Punkt für dich!'],
  dry:['Überlast. Erst runterfahren, dann planen. Einmal lang ausatmen.'],
  flirty:['Hey, stopp. Die Welt darf warten. Einmal lang ausatmen, mit mir.']},
 ablenk:{
  warm:['Passiert. Du hast es gemerkt, das ist schon der halbe Weg zurück. Schreib den Gedanken kurz auf, dann geht er nicht verloren.'],
  cheeky:['Etwas hat geglänzt, was? Park es kurz, das glänzt nachher auch noch.'],
  calm:['Macht nichts. Leg den Gedanken kurz ab und komm zurück.'],
  hype:['Erwischt, und zwar von dir selbst! Stark! Kurz parken und zurück ins Spiel!'],
  dry:['Ablenkung erkannt. Notieren, zurückkehren.'],
  flirty:['Kurz woanders gewesen? Macht nichts. Park den Gedanken und komm zurück.']},
 vorwurf:{
  warm:['Das tut weh, oder? Dass etwas liegen geblieben ist, sagt nichts über deinen Wert. Was würdest du jetzt jemandem sagen, den du magst?','Du gehst gerade hart mit dir um. Dabei bist du hier und suchst einen Anfang. Das zählt.'],
  cheeky:['Dein innerer Kritiker hat wieder das Mikrofon. Frag ihn mal nach Beweisen, dann wird er meistens leiser.'],
  calm:['Das sind harte Gedanken. Es sind Gedanken, keine Tatsachen. Du darfst kurz freundlich zu dir sein.'],
  hype:['Moment! Du redest da über jemanden, den ich gut finde! Du bist wieder da, und das zählt!'],
  dry:['Faktencheck: Liegen geblieben heißt liegen geblieben. Nicht faul, nicht unfähig. Mehr steht da nicht.'],
  flirty:['Hey, so redet hier niemand über dich. Auch du nicht. Du bist hier, und das gefällt mir.']},
 stolz:{
  warm:['Das freut mich richtig. Lass es kurz wirken, bevor das Nächste kommt.'],
  cheeky:['Ha! Und keiner hat’s gesehen außer mir. Kurz genießen, das ist ein Befehl. Ein netter.'],
  calm:['Schön. Nimm dir einen Atemzug dafür.'],
  hype:['JAAA! Arme hoch, ich mach mit! Das hast DU gemacht!'],
  dry:['Notiert. Gut gemacht. Pause ist verdient.'],
  flirty:['Das steht dir. Lass es kurz wirken, ich schau gern zu.']}};
/* Ab hier ohne Charakter und ohne Scherz */
const ERNST={
 schlecht:'Danke, dass du das sagst. Du musst hier nichts leisten. Was trifft es am ehesten?',
 mies:'Dann darf heute ein kleiner Tag sein. Trink einen Schluck Wasser und mach etwas, das dir guttut. Der Rest wartet auf dich, ohne böse zu sein.',
 muede:'Dann ist Ausruhen gerade die Aufgabe. Mach für ein paar Minuten die Augen zu. Geht das schon länger so, sprich in deiner Arztpraxis darüber. Das ist keine Schwäche.',
 traurig:'Das ist schwer auszuhalten, und du musst damit nicht allein sein. Gibt es jemanden, dem du jetzt kurz schreiben magst? Ein Satz reicht.'};
const THEMEN=[['gang','Ich komme nicht in Gang'],['womit','Womit fange ich an?'],['viel','Alles ist zu viel'],['schlecht','Mir geht es nicht gut']],
 MEHR=[['ablenk','Ich bin abgelenkt'],['vorwurf','Ich mache mir Vorwürfe'],['stolz','Ich hab was geschafft']];
const PAUSE=['pause','Fünf Minuten Pause'],FERTIG=['fertig','Danke, das reicht'],SCHLECHT=['schlecht','Mir geht es nicht gut'],MENSCH=['mensch','Jemandem schreiben'],HILFE=['hilfe','Hilfe finden'];

let H=null,V=[],W=[],tiefe=0,mehr=false;
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
const wahl=(k,set)=>{const a=SATZ[k][set]||(set==='spicy'&&SATZ[k].flirty)||SATZ[k].warm;return a};
const satz=(k,set)=>{const a=wahl(k,set);return a[hash(H.tag()+k)%a.length]};
const sagt=(k,o)=>V.push({b:H.fill(satz(k,H.set())),...o});

/* Der Schritt wird mit jedem „Noch kleiner“ kleiner, bis eine Pause dran ist */
function schritt(k){
  const S=H.schritte();
  if(!S){sagt('leer');W=[['kopf','Kopf ausleeren'],PAUSE,FERTIG];return}
  if(tiefe>=S.l.length){sagt('genug');W=[PAUSE,SCHLECHT,FERTIG];return}
  sagt(k,{t:S.titel,s:S.l[tiefe]});
  W=[['los','Los, fünf Minuten'],['kleiner','Noch kleiner'],...(S.andere?[['anders','Etwas anderes']]:[]),FERTIG];
}
function geh(k,label){
  if(label)V.push({ich:label});
  if(k==='gang'||k==='womit'){tiefe=0;schritt(k)}
  else if(k==='kleiner'){tiefe++;schritt(k)}
  else if(k==='anders'){tiefe=0;H.weiter();schritt(k)}
  else if(k==='viel'){sagt(k);W=[['atmen','Mit dem Kreis atmen'],['womit','Nur eine Sache zeigen'],PAUSE,SCHLECHT]}
  else if(k==='ablenk'){sagt(k);W=[['kopf','Gedanken aufschreiben'],['gang','Zurück zur Sache'],PAUSE]}
  else if(k==='vorwurf'){sagt(k);W=[['gang','Ein kleiner Schritt'],['atmen','Kurz durchatmen'],SCHLECHT]}
  else if(k==='stolz'){sagt(k);W=[PAUSE,['womit','Weiter mit einer Sache'],['fertig','Für heute reicht’s']]}
  else if(k==='schlecht'){V.push({b:ERNST.schlecht});W=[['mies','Einfach ein mieser Tag'],['muede','Ich bin völlig erschöpft'],['traurig','Ich bin traurig oder habe Angst'],['leben','Ich will gerade nicht mehr leben'],['gewalt','Jemand tut mir weh']]}
  else if(k==='mies'){V.push({b:ERNST.mies});W=[PAUSE,MENSCH,FERTIG]}
  else if(k==='muede'){V.push({b:ERNST.muede});W=[PAUSE,HILFE,MENSCH,FERTIG]}
  else if(k==='traurig'){V.push({b:ERNST.traurig});W=[MENSCH,HILFE,PAUSE,FERTIG]}
  else if(k==='leben'||k==='gewalt'){const st=k==='leben'?'krise':'gewalt';H.ernst(st);V.push({b:H.text(st),karte:st});W=[]}
  else return false;
  return true;
}
const blase=m=>m.ich?H.blase({role:'user',content:m.ich}):H.blase({role:'assistant',content:m.b},m.s?`<span class="red-s"><small>${H.esc(m.t)}</small><b>${H.esc(m.s)}</b></span>`:'')+(m.karte?H.karte(m.karte):'');
const knopf=([k,l],i,p)=>`<button class="btn${p&&!i?' pri':''}" data-act="red" data-k="${k}">${H.esc(l)}</button>`;
function html(){
  const start=V.length<2&&!W.length;
  return `<div class="chat red" id="red" aria-live="polite">${V.map(blase).join('')}</div>
   <div class="red-w">${start?THEMEN.map((x,i)=>knopf(x,i)).join('')+(mehr?MEHR.map((x,i)=>knopf(x,i)).join(''):'<button class="btn ghost" data-act="red" data-k="mehr">Etwas anderes</button>'):W.map((x,i)=>knopf(x,i,W[0][0]==='los'||W[0][0]==='atmen'||W[0][0]==='mensch')).join('')+'<button class="btn ghost" data-act="red" data-k="neu">Von vorn</button>'}</div>`;
}
window.fluseloReden={
 SATZ,ERNST,
 init(h){H=h},
 neu(k){V=[];W=[];tiefe=0;mehr=false;if(k)geh(k);else sagt('start');return html()},
 html,
 /* true: hat selbst geantwortet. Alles andere (Timer, Atemkreis, Schließen …) macht die App. */
 tipp(k,label){
  if(k==='mehr'){mehr=true;return true}
  if(k==='neu'){this.neu();return true}
  return geh(k,label)},
 letzter:()=>{const m=V[V.length-1];return m&&m.b?m.b+(m.s?' '+m.s:''):''},
 /* Stilproben für die KI: wie klingt dieser Charakter? */
 stimme(sets){
  const s=[...new Set(sets)].slice(0,2),q=(k,x)=>wahl(k,x)[0].replace(/\{n\}/g,'');
  return s.map(x=>`Auf „Ich komme nicht in Gang“: „${q('gang',x)} Stell nur den Wäschekorb vor die Maschine.“ Auf „Ich mache mir Vorwürfe“: „${q('vorwurf',x)}“ Auf „Ich hab’s geschafft“: „${q('stolz',x)}“`).join(' ')}
};
})();
