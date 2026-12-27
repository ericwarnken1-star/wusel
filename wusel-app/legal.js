// Füllt die Rechtstexte mit den Gewerbedaten aus der Verwaltung.
(async()=>{
  const miss='[in der Verwaltung unter „Gewerbe“ eintragen]';
  let c={},contact='',trial=14,live=false;
  try{const sb=window.supabase.createClient(FOKUS_CFG.url,FOKUS_CFG.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});const {data}=await sb.from('fokus_settings').select('*').in('key',['company','contact','trial_days','sales_live']);
    for(const r of data||[]){if(r.key==='company')c=r.value||{};if(r.key==='contact')contact=r.value||'';if(r.key==='trial_days')trial=+r.value;if(r.key==='sales_live')live=r.value===true}}catch{}
  const v=k=>c[k]&&String(c[k]).trim()?String(c[k]):miss;
  const map={name:v('name'),owner:v('owner'),street:v('street'),zipcity:(c.zip||c.city)?`${c.zip||''} ${c.city||''}`.trim():miss,country:c.country||'Deutschland',email:v('email'),phone:c.phone||'',vat:c.vat_id||'',trial:String(trial),contact};
  document.querySelectorAll('[data-c]').forEach(e=>{const k=e.dataset.c;e.textContent=map[k]??''});
  document.querySelectorAll('[data-if]').forEach(e=>{const k=e.dataset.if;e.hidden=k==='small'?c.small_business===false:k==='vat'?!c.vat_id:k==='phone'?!c.phone:k==='trial'?!(live&&trial>0):k==='verkauf'?!live:k==='frei'?live:false});
  // Ausgeblendete Abschnitte sollen keine Lücken in der Nummerierung lassen
  let n=0;document.querySelectorAll('main h2:not([hidden])').forEach(h=>{if(/^\d+\. /.test(h.textContent))h.firstChild.data=h.firstChild.data.replace(/^\d+/,++n)});
})();
