// Füllt die Rechtstexte mit den Gewerbedaten aus der Verwaltung.
(async()=>{
  const miss='[in der Verwaltung unter „Gewerbe“ eintragen]';
  let c={},contact='',trial=14,live=false,frei=false,weg=false;
  try{const sb=window.supabase.createClient(FOKUS_CFG.url,FOKUS_CFG.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});const {data,error}=await sb.from('fokus_settings').select('*').in('key',['company','contact','trial_days','sales_live','ki_frei']);
    weg=!!error;for(const r of data||[]){if(r.key==='company')c=r.value||{};if(r.key==='contact')contact=r.value||'';if(r.key==='trial_days')trial=+r.value;if(r.key==='sales_live')live=r.value===true;if(r.key==='ki_frei')frei=r.value===true}}catch{weg=true}
  const v=k=>c[k]&&String(c[k]).trim()?String(c[k]):miss;
  const map={name:v('name'),owner:v('owner'),street:v('street'),zipcity:(c.zip||c.city)?`${c.zip||''} ${c.city||''}`.trim():miss,country:c.country||'Deutschland',email:v('email'),phone:c.phone||'',vat:c.vat_id||'',trial:String(trial),contact};
  // Ohne Verbindung fehlen Name und Anschrift: einmal sagen, statt überall Platzhalter zu zeigen
  if(weg){document.querySelectorAll('[data-c]').forEach(e=>{const p=e.closest('.box')||e.closest('p'),h=p.previousElementSibling;p.hidden=true;if(h&&h.tagName==='H2')h.hidden=true});
    document.querySelector('h1').insertAdjacentHTML('afterend','<p class="box" role="status">Name und Anschrift laden gerade nicht. Bitte lade die Seite gleich noch mal neu.</p>')}
  else document.querySelectorAll('[data-c]').forEach(e=>{const k=e.dataset.c;e.textContent=map[k]??''});
  document.querySelectorAll('[data-if]').forEach(e=>{const k=e.dataset.if;e.hidden=k==='small'?c.small_business===false:k==='vat'?!c.vat_id:k==='phone'?!c.phone:k==='trial'?!(live&&trial>0):k==='verkauf'?!live:k==='frei'?live:k==='ki_frei'?!frei:k==='ki_einzeln'?frei:false});
  // Ausgeblendete Abschnitte sollen keine Lücken in der Nummerierung lassen
  let n=0;document.querySelectorAll('main h2:not([hidden])').forEach(h=>{if(/^\d+\. /.test(h.textContent))h.firstChild.data=h.firstChild.data.replace(/^\d+/,++n)});
})();
