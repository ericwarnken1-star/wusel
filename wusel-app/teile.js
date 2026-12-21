/* Zuschaltbare Teile von Fluselo. Alles hier ist aus, bis man es im Profil unter „Was Fluselo zeigt“ einschaltet.
   Neues Extra anmelden:  wuselTeile.add({id:'welt',name:'Globus',text:'Kurz, was es ist'})   helfer:true = nur mit KI-Helfer
   Abfragen: wuselTeile.an('welt')   Umschalten: wuselTeile.setze('welt',true)   Mithören: wuselTeile.bei(()=>…)
   Gespeichert wird im Profil (index.html verbindet das mit bind). */
(function(){
'use strict';
const ID=/^[a-z0-9]{2,16}$/,T=new Map(),L=new Set();
let S=null,sig='';
const an=id=>{const t=T.get(id);return !!(S&&t&&(!t.helfer||S.helfer())&&S.get(id))};
window.wuselTeile={
  ID,an,
  add(t){if(!t||!ID.test(t.id))return;T.set(t.id,{id:t.id,name:String(t.name||t.id),text:String(t.text||''),helfer:!!t.helfer});if(S)S.neu()},
  alle:()=>[...T.values()],
  gewaehlt:id=>!!(S&&S.get(id)),
  setze(id,v){if(S&&T.has(id))S.set(id,!!v)},
  bei(fn){L.add(fn);return ()=>L.delete(fn)},
  bind(s){S=s},
  /* nach jedem Zeichnen: meldet sich nur, wenn sich wirklich etwas geändert hat */
  pruefe(){const n=[...T.keys()].filter(an).join();if(n===sig)return;sig=n;L.forEach(f=>{try{f()}catch{}})}
};
})();
