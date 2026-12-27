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
console.log('✓ Kalender-Abo');
