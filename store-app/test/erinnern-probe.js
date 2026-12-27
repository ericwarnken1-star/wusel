/* Nur im Probe-Bau (PROBE=1 node bauen.mjs): plant beim ersten Start echte Erinnerungen und schreibt ins Protokoll, wann sie kommen sollen. */
(async()=>{
  const P=window.FLUSELO_NATIV.push,sag=(w,x)=>console.log('PROBE '+w+' '+JSON.stringify(x));
  // Knopf gedrückt, während die App zu war: Die App bekommt es direkt (fluseloErinnerung) oder findet es beim Start in „offen“
  let f;Object.defineProperty(window,'fluseloErinnerung',{configurable:true,get:()=>f,set:g=>{f=(...a)=>{sag('knopf',a);return g(...a)}}});
  let n=0;const t=setInterval(()=>{if(window.FLUSELO_NATIV.offen){sag('knopf',window.FLUSELO_NATIV.offen);clearInterval(t)}else if(++n>60)clearInterval(t)},500);
  if(localStorage.getItem('probe'))return;localStorage.setItem('probe','1');
  try{
    await P.enable();const J=Date.now(),l=[['t_probea_2027-01-01',100,'Probe A'],['t_probea_2027-01-01_n1',160,'Probe B'],['t_probec_2027-01-01',220,'Probe C'],['t_probed_2027-01-01',520,'Probe D']]
      .map(([key,s,title])=>({key,at:J+s*1000,title,body:'Ein längerer Text, der in einer Zeile keinen Platz hat. Erster Schritt: Glas Wasser hinstellen'}));
    await P.sync(l);sag('stand',await P.state());sag('geplant',Object.fromEntries(l.map(x=>[x.title,x.at])));
  }catch(e){sag('fehler',String(e&&e.message||e&&e.code||e))}
})();
