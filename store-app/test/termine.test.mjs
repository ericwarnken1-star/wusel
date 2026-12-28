/* Eigene Kalender lesen: Zeitzonen, Serien, Ausnahmen, Ganztägiges und die Prüfung der Adresse. node test/termine.test.mjs */
import assert from 'node:assert/strict';import ICAL from 'ical.js';
import {termine,kalenderName} from '../../supabase/functions/fokus-termine/leser.ts';
const {sauber,privat,hole}=await import('../../supabase/functions/fokus-termine/holen.ts');
const VON=Date.parse('2027-03-22T00:00:00+01:00'),BIS=Date.parse('2027-04-05T00:00:00+02:00');
const kal=(...e)=>['BEGIN:VCALENDAR','VERSION:2.0','X-WR-CALNAME:Privat\\, Eric',...e,'END:VCALENDAR'].join('\r\n');
const ev=(uid,...z)=>['BEGIN:VEVENT','UID:'+uid,'SUMMARY:'+uid,...z,'END:VEVENT'].join('\r\n');
const z=ms=>new Date(ms).toLocaleString('sv',{timeZone:'Europe/Berlin'}).slice(5,16);
const les=(...e)=>termine(ICAL,kal(...e),VON,BIS,'Europe/Berlin').map(t=>t.tag?[t.titel,t.tag,t.bis]:[t.titel,z(t.start),z(t.ende)]);
const B=';TZID=Europe/Berlin:';
let n=0;const t=(name,f)=>{f();n++;console.log('✓',name)};

t('Uhrzeit, UTC, ohne Zeitzone, mit Dauer, langer Titel über mehrere Zeilen',()=>{
  assert.deepEqual(les(ev('A','DTSTART'+B+'20270323T150000','DTEND'+B+'20270323T160000')),[['A','03-23 15:00','03-23 16:00']]);
  assert.deepEqual(les(ev('A','DTSTART:20270330T130000Z','DTEND:20270330T140000Z')),[['A','03-30 15:00','03-30 16:00']]);
  assert.deepEqual(les(ev('A','DTSTART:20270323T150000','DURATION:PT45M')),[['A','03-23 15:00','03-23 15:45']]);
  assert.equal(les(['BEGIN:VEVENT','UID:x','SUMMARY:Zahnarzt\\, Dr. ','  Müller','DTSTART:20270323T150000Z','END:VEVENT'].join('\r\n'))[0][0],'Zahnarzt, Dr. Müller');
  assert.equal(kalenderName(kal()),'Privat, Eric')});
t('Ganztägig und mehrtägig, auch wenn es vorher begann',()=>{
  assert.deepEqual(les(ev('A','DTSTART;VALUE=DATE:20270324')),[['A','2027-03-24','2027-03-25']]);
  assert.deepEqual(les(ev('Urlaub','DTSTART;VALUE=DATE:20270315','DTEND;VALUE=DATE:20270327')),[['Urlaub','2027-03-15','2027-03-27']]);
  assert.deepEqual(les(ev('Alt','DTSTART;VALUE=DATE:20270301','DTEND;VALUE=DATE:20270303')),[])});
t('Serie bleibt über die Sommerzeit bei ihrer Uhrzeit',()=>{
  assert.deepEqual(les(ev('Team','DTSTART'+B+'20150105T090000','DTEND'+B+'20150105T093000','RRULE:FREQ=WEEKLY;BYDAY=MO')).map(x=>x[1]),['03-22 09:00','03-29 09:00']);
  assert.equal(les(ev('Pille','DTSTART'+B+'20120101T080000','DURATION:PT5M','RRULE:FREQ=DAILY')).length,14)});
t('Alle zwei Wochen trifft nach dem Sprung noch die richtige Woche',()=>{
  // 5.1.2026 ist ein Montag, der 29.3.2027 liegt 64 Wochen danach
  assert.deepEqual(les(ev('Tonne','DTSTART'+B+'20260105T070000','RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,WE')).map(x=>x[1]),['03-29 07:00','03-31 07:00']);
  assert.deepEqual(les(ev('Tonne','DTSTART'+B+'20260112T070000','RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=MO')).map(x=>x[1]),['03-22 07:00'])});
t('Ausgefallene, verschobene und abgesagte Termine einer Serie',()=>{
  const s=ev('Yoga','DTSTART'+B+'20270101T180000','DURATION:PT1H','RRULE:FREQ=DAILY;UNTIL=20270325T170000Z','EXDATE'+B+'20270323T180000');
  assert.deepEqual(les(s).map(x=>x[1]),['03-22 18:00','03-24 18:00','03-25 18:00']);
  assert.deepEqual(les(s,ev('Yoga','RECURRENCE-ID'+B+'20270324T180000','DTSTART'+B+'20270324T200000','DURATION:PT1H')).map(x=>x[1]),['03-22 18:00','03-24 20:00','03-25 18:00']);
  assert.deepEqual(les(s,ev('Yoga','RECURRENCE-ID'+B+'20270324T180000','DTSTART'+B+'20270324T180000','STATUS:CANCELLED')).map(x=>x[1]),['03-22 18:00','03-25 18:00'])});
t('Monatlich, jährlich, letzter Freitag, begrenzte Anzahl',()=>{
  assert.deepEqual(les(ev('Oma','DTSTART;VALUE=DATE:19500401','RRULE:FREQ=YEARLY')),[['Oma','2027-04-01','2027-04-02']]);
  assert.deepEqual(les(ev('Stammtisch','DTSTART'+B+'20200131T190000','RRULE:FREQ=MONTHLY;BYDAY=-1FR')).map(x=>x[1]),['03-26 19:00']);
  assert.deepEqual(les(ev('Kurs','DTSTART'+B+'20270320T100000','RRULE:FREQ=DAILY;COUNT=4')).map(x=>x[1]),['03-22 10:00','03-23 10:00'])});
t('Outlook: Windows-Zeitzone, eigene Zeitzone aus der Datei',()=>{
  assert.deepEqual(les(ev('A','DTSTART;TZID=W. Europe Standard Time:20270330T150000','DTEND;TZID=W. Europe Standard Time:20270330T153000')),[['A','03-30 15:00','03-30 15:30']]);
  const vtz=['BEGIN:VTIMEZONE','TZID:Customized Time Zone','BEGIN:STANDARD','DTSTART:16010101T030000','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=-1SU;BYMONTH=10','END:STANDARD','BEGIN:DAYLIGHT','DTSTART:16010101T020000','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=-1SU;BYMONTH=3','END:DAYLIGHT','END:VTIMEZONE'].join('\r\n');
  assert.deepEqual(les(vtz,ev('A','DTSTART;TZID=Customized Time Zone:20270324T150000','DURATION:PT1H'),ev('B','DTSTART;TZID=Customized Time Zone:20270330T150000','DURATION:PT1H')).map(x=>x[1]),['03-24 15:00','03-30 15:00'])});
t('Kaputtes stört den Rest nicht, eigene Fluselo-Einträge bleiben draußen',()=>{
  assert.deepEqual(les(ev('X','DTSTART:quatsch','RRULE:FREQ=NIE'),ev('Y'),ev('t_1@wusel','DTSTART:20270323T100000Z'),ev('A','DTSTART:20270323T140000Z')).map(x=>x[0]),['A'])});
t('Großer alter Kalender bleibt schnell',()=>{
  const e=[];for(let i=0;i<12000;i++)e.push(ev('alt'+i,'DESCRIPTION:'+'x'.repeat(300),`DTSTART:20${10+i%15}0${1+i%9}15T100000Z`,'DURATION:PT1H'));for(let i=0;i<150;i++)e.push(ev('s'+i,'DTSTART'+B+'20120102T100000','DURATION:PT1H','RRULE:FREQ='+(i%2?'DAILY':'WEEKLY')));
  const s=kal(...e),a=performance.now(),l=termine(ICAL,s,VON,BIS,'Europe/Berlin').length,ms=performance.now()-a;console.log(`  ${(s.length/1e6).toFixed(1)} MB, ${l} Termine, ${Math.round(ms)} ms`);assert.equal(l,400);assert(ms<1500)});

t('Adressen aufräumen und Falsches erkennen',()=>{
  const f=(u,h)=>{try{return sauber(u,h)}catch(e){return e.code}};
  assert.equal(f(' webcal://p1-caldav.icloud.com/published/2/abc '),'https://p1-caldav.icloud.com/published/2/abc');
  assert.equal(f('https://outlook.live.com/owa/calendar/a/b/calendar.html'),'https://outlook.live.com/owa/calendar/a/b/calendar.ics');
  assert.equal(f('https://calendar.google.com/calendar/ical/a%40gmail.com/private-1/basic.ics'),'https://calendar.google.com/calendar/ical/a%40gmail.com/private-1/basic.ics');
  assert.equal(f('https://calendar.google.com/calendar/embed?src=a'),'google');assert.equal(f('https://x.supabase.co/functions/v1/fokus-cal/a.ics','x.supabase.co'),'eigen');
  for(const u of ['','hallo','ftp://a.de/x','https://127.0.0.1/x','https://2130706433/','https://[::1]/x','https://localhost/x','https://db.internal/x','https://a:b@c.de/x','https://a.de:8080/x','file:///etc/passwd'])assert.equal(f(u),'adresse',u);
  for(const i of ['10.0.0.1','127.0.0.1','169.254.169.254','172.20.1.1','192.168.1.1','100.64.0.1','::1','fe80::1','fd00::1','::ffff:10.0.0.1','0.0.0.0'])assert(privat(i),i);
  for(const i of ['142.250.1.1','172.32.0.1','2a00:1450::1'])assert(!privat(i),i)});
{const netz=(antw,ips={})=>({dns:async h=>ips[h]||['142.250.1.1'],fetch:async u=>antw[u]()}),f=async(u,n)=>{try{return await hole(u,n)}catch(e){return e.code}},r=(b,s=200,h={})=>()=>new Response(b,{status:s,headers:h}),A='https://a.de/x';
  assert.match(await f(A,netz({[A]:r('',302,{location:'/y'}),'https://a.de/y':r(kal())})),/VCALENDAR/);
  assert.equal(await f(A,netz({[A]:r('',302,{location:'http://169.254.169.254/'})})),'adresse');assert.equal(await f(A,netz({[A]:r('',302,{location:'https://b.de/'}),'https://b.de/':r(kal())},{'b.de':['10.0.0.5']})),'adresse');
  assert.equal(await f(A,netz({[A]:r('',302,{location:A})})),'erreichbar');assert.equal(await f(A,netz({[A]:r('<html>')})),'kein_kalender');assert.equal(await f(A,netz({[A]:r('',404)})),'zu');assert.equal(await f(A,netz({[A]:r('x'.repeat(8.1e6))})),'gross');
  assert.equal(await f(A,netz({[A]:()=>{throw new Error('weg')}})),'erreichbar');n++;console.log('✓ Abholen: Weiterleitungen, private Rechner, falsche Antworten')}
console.log(n+' Tests bestanden');
