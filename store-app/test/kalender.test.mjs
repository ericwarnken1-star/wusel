/* Kalender-Abo: Fristen und Monatliches am richtigen Tag. node test/kalender.test.mjs */
import assert from 'node:assert';import {events} from '../../supabase/functions/fokus-cal/feed.ts';
const jetzt=Date.parse('2027-01-24T09:00:00Z'),A={kind:'task',title:'A',mins:15,steps:[]};
const tage=(d,ohne)=>events([{id:'t_a',data:{...A,...d}}],jetzt,'Europe/Berlin',0,ohne).map(e=>[e.title,e.day,e.min]);
assert.deepEqual(tage({plan:'later',due:'2027-01-31',ab:'2027-01-28',frist:true}),[['Frist: A','2027-01-31',null]]);
assert.deepEqual(tage({plan:'today',due:'2027-01-31',frist:true,dueSlot:'12:00'}),[['Frist: A','2027-01-31',720]]);
assert.deepEqual(tage({plan:'later',due:'2027-02-01',dueSlot:'15:00'}),[['A','2027-02-01',900]]);
assert.deepEqual(tage({plan:'today',due:'2027-01-24',slot:'15:00'}),[['A','2027-01-24',900]]);
assert.deepEqual(tage({plan:'later',repeat:'monthly',repTag:31,slot:'10:00',lastReset:'2027-01-24'}),[['A','2027-01-31',600],['A','2027-02-28',600]]);
assert.deepEqual(tage({plan:'later',done:true,due:'2027-01-31',frist:true}),[]);
// Alle 2 Wochen montags: nur jede zweite Woche, auch wenn der Zähltag in der Zukunft oder Vergangenheit liegt
for(const repStart of ['2027-02-01','2026-12-07','2027-03-01'])assert.deepEqual(tage({plan:'later',repeat:'weekly',repDay:1,repEvery:2,repStart,slot:'07:00',lastReset:'2027-01-24'}).map(x=>x[1]),['2027-02-01','2027-02-15','2027-03-01','2027-03-15'],repStart);
assert.equal(tage({plan:'later',repeat:'weekly',repDay:1,slot:'07:00',lastReset:'2027-01-24'}).length,9);
// Aus dem eigenen Kalender übernommen: steht dort schon
assert.deepEqual(tage({plan:'today',slot:'15:00',kal:'kal|x'}),[]);
console.log('✓ Kalender-Abo');
