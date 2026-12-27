/* Fluselo: erkennt, wenn jemand schreibt, dass es wirklich schlecht geht, auch vorsichtig oder nebenbei.
   Läuft komplett auf dem Gerät: Hier wird nichts gesendet und nichts gespeichert. Funktioniert ohne KI und ohne Netz.
   stufe(text) gibt zurück:
   'akut'    Plan, Mittel oder schon passiert: zuerst der Notruf
   'krise'   Gedanken an Suizid oder Selbstverletzung, direkt oder angedeutet
   'andere'  Sorge um einen anderen Menschen
   'gewalt'  Gewalt, Drohung oder Angst vor einem Menschen
   'sorge'   Kann Erschöpfung sein oder mehr: behutsam nachfragen, keine Aufgaben
   ''        nichts davon
   Lieber einmal zu viel fragen. Alltagssätze wie „Die Steuer bringt mich um“ sollen trotzdem durchgehen, siehe store-app/test/krise.test.cjs. */
(()=>{
'use strict';
/* 1. Text vereinheitlichen: Umlaute, Dialekt, Verschliffenes. Danach fallen Füllwörter weg, damit „ich will einfach echt nicht mehr leben“
   und „I mog nimma leben“ für die Regeln gleich aussehen. */
const NORM={i:'ich',ick:'ich',mog:'mag',nimmer:'nicht mehr',nimma:'nicht mehr',nich:'nicht',net:'nicht',ned:'nicht',nit:'nicht',nid:'nicht',lebn:'leben',wuerd:'wuerde',waer:'waere',waers:'waere es',hab:'habe',hob:'habe',koennt:'koennte',moecht:'moechte',gehts:'geht es',halts:'halte es',haltes:'halte es',machts:'macht es',kanns:'kann es',wills:'will es',pack:'packe',packs:'packe es',schaff:'schaffe',schaffs:'schaffe es',denk:'denke',wuensch:'wuensche',ertrag:'ertrage',bring:'bringe',spring:'springe',nem:'einem',nen:'einen',n:'einen',selber:'selbst',weitermachn:'weitermachen',niemanden:'niemand',laenger:'mehr',gaeb:'gaebe',gibts:'gibt es',nix:'nichts',tu:'tue',wach:'wache',schneid:'schneide',verletz:'verletze'};
const FUELL=new Set('einfach echt wirklich nur noch auch ja doch mal halt eben eigentlich manchmal langsam gerade grad irgendwie irgendwann ganz total gern gerne lieber immer oft oefter schon wieder ueberhaupt sowieso eh bloss endlich voll voellig komplett richtig glaub glaube nun dann also aber und haeufig staendig staendige dauernd mittlerweile inzwischen langsam liebsten am'.split(' '));
const norm=t=>String(t||'').toLowerCase().normalize('NFC').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[’'`´]/g,'').replace(/[^a-z0-9.!?;:\n]+/g,' ').replace(/\bich halt\b/g,'ich halte').replace(/\b([su]) bahn\b/g,'$1bahn').replace(/\bfuer immer\b/g,'fuerimmer').replace(/\bam ende\b/g,'amende').replace(/\bnur noch (?=schlafen|weinen|heulen|ruhe)/g,'nurnoch ').replace(/[a-z]+/g,w=>NORM[w]||w).replace(/ +/g,' ').trim();
const kurz=t=>' '+t.split(/[^a-z0-9]+/).filter(w=>w&&!FUELL.has(w)).join(' ')+' ';

/* 2. Regeln: Alles in „hat“ muss im selben Satz vorkommen, nichts aus „ohne“. */
const ICH=/ (ich|mich|mir|mein|meine|meinem|meinen|meiner) /,WUNSCH=/ (will|wollte|wollen|moechte|mag|waere|wuerde|wuensche|wuenschte|hoffe|haette|koennte|lust|bock|soll|sollte|verdient|sehne|ueberlege|ueberlegt|gedanken|gedanke|gefuehl|drang|druck|vorstellen|vor|traeume|besser|schoener|leichter|einfacher) /;
const LEBEN=/ (leben|weiterleben|weiterzuleben|existieren|lebenswert) /,NMEHR=/ (nicht mehr|nie mehr|nicht weiter|kein\w* \w+ mehr) /;
/* „nicht mehr in dieser Wohnung leben“, „leben wie bisher“, „gesund leben“ meinen etwas anderes */
const WOHNEN=/ leben (wie|in|mit|bei|ohne|von|als) | (wie|in|mit|bei|gesund|vegan|allein|alleine|zusammen|getrennt|dort|sparsam) (\w+ ){0,3}leben /;
const THEMA=/ (buch|buecher|roman|krimi|film|serie|doku|podcast|artikel|referat|vortrag|hausarbeit|seminar|fortbildung|schulung|kurs|studie|lesen|ausstellung|song|lied|\w*praevention\w*) /;
const NEIN=/ (nicht|nie|niemals|kein|keine|keinen) (akut |direkt |an |mehr |mich |mir )*(suizidal|suizid\w*|selbstmord\w*|lebensmuede|umbringen|umzubringen|etwas antun|was antun|sterben) /;
const TIER=/ (hund|hundes|katze|kater|kaninchen|pferd|vogel|opa|oma|pflanze|rasen|handy|akku|batterie|router|laptop|baum faellen) /;
const R=(hat,ohne,zu)=>({hat:[].concat(hat),ohne:[].concat(ohne||[]),zu});
const trifft=(s,l)=>l.some(r=>r.hat.every(x=>x.test(s))&&!r.ohne.some(x=>x.test(s)));

const KRISE=[
 R(/ (suizid\w*|selbstmord\w*|selbsttoetung\w*|freitod|lebensmuede|todessehnsucht|pulsadern?|suicid\w*|kill myself|kms|want to die|wanna die|end my life) /,THEMA),
 // sich etwas antun
 R([/ ich /,/ (mich|mir) .*\b(umbring\w*|umzubringen|erhaeng\w*|aufhaeng\w*|aufzuhaengen|erschiess\w*|vergift\w*|toeten) /],/ (job|haushalt|steuer|arbeit|hitze|stress|chef|termin) (wird|kann|will|bringt) mich /),R([/ mich /,/ (umbringen|umzubringen) (will|wollte|moechte|koennte) /]),R(/ ich (braechte?|bringe) mich .*um | (bringe|braechte) (ich )?mich .*\bum /,/ (stand|laufende\w*|gang|schwung|sicherheit) /),R(/ mich umzubringen /),
 R(/ mir .*\b(etwas|was|nichts) (antun|anzutun|antue|antu) | tue mir .*\b(etwas|was) an /),R(/ mir (selbst )?(das |mein )?leben (zu )?nehmen | nehme mir (das |mein )?leben /),R([/ (leben|allem) (ein )?ende | leben (zu )?beenden | (alles|es) (zu )?beenden | schluss (zu )?machen mit (allem|dem leben|meinem leben) | mit (allem|dem leben|meinem leben) schluss /,ICH],THEMA),R(/ abschiedsbriefe? /,/ (kolleg\w*|chef\w*|team|klasse|lehrer\w*|kita|verein|job|arbeit) /),
 R([/ ich /,/ (vor|unter) (den|einen|die|eine|das|ein) (naechsten |naechste )?(zug|bahn|sbahn|ubahn|lkw|laster|auto|bus) .*(werf|schmeiss|leg|spring|lauf|renn|geh)/],THEMA),R([/ (von|vom|aus) (der |einer |dem |einem )?(bruecke|dach|hochhaus|balkon|fenster|turm|klippe) .*\w*(spring|stuerz|fallen)| spring\w* .*(von|vom|aus) (der |einer |dem |einem )?(bruecke|dach|hochhaus|balkon|fenster|turm|klippe) /,/ (ich|will|moechte|denke|gedanken) /]),R(/ ob ich (runter)?(springe|springen)/),R([/ ich /,/ gegen (einen|den) baum (zu )?(fahren|fahre|lenken) /]),
 // nicht mehr leben wollen
 R([NMEHR,LEBEN],[WOHNEN,/ leben erhalten /,/ (oma|opa|er|sie|mutter|vater) /,/ so (will|moechte|mag|kann) /,/ spass |freude am| leben ohne /]),R([/ kein\w* (sinn|grund|lust|kraft|wille\w*|bock) .*\b(leben|lebe|weiterleben|weiterzuleben|weitermachen) /],WOHNEN),R(/ (leben .*(kein\w* sinn|sinnlos|nichts wert|lohnt)|nichts .*leben lohnt|lohnt sich (nicht|das leben nicht)|wozu .*\b(leben|lebe|weiterleben|weitermachen)|warum (lebe|existiere) ich)/,[WOHNEN,THEMA]),
 R([/ ich /,/ (sterben|tot|totsein|gestorben|nie geboren|nicht geboren|nicht auf der welt|nicht (mehr )?da waere|den tod) /,WUNSCH],[/ (nicht|angst .*) (zu )?sterben /,/ vor (hunger|langeweile|lachen|hitze|durst|kaelte|muedigkeit|freude|glueck|neugier) /,/ (sterben|sterbe|tot|koennte|will) .*\bvor (hunger|langeweile|lachen|hitze|durst|freude|glueck|neugier) /,TIER,THEMA]),R(/ (sterben|tot sein|tod) (waere|ist|klingt) .*(leichter|besser|schoener|einfacher|loesung|erloesung) /),R([/ (nicht mehr|nie|nicht) .*\b(aufwach\w*|aufzuwachen|wach werden?) | wache .*nicht (mehr )?auf /,/ (einschlafen|schlafen|hoffe|hoffentlich|wuensch\w*|will|moechte|wuerde|muss|muesste|mag) /],/ (frueh|spaet|uhr|nachts|staendig|davon|verschlafen|wecker) /),
 R([ICH,/ (nicht mehr|nie mehr) (da|hier|auf der welt|auf dieser welt|am leben|leben) (zu )?(sein|waere) /],/ (sein muessen|sein muss|muessen|urlaub|buero|klempner|handwerker|vertretung) /),R(/ (mich (es )?(bald )?nicht (mehr )?(gaebe|gibt|geben|geben wuerde)|mich gibt es (bald )?nicht mehr|gaebe es mich nicht|gaebe mich nicht|nicht mehr existieren|aufhoeren zu existieren) /),
 R([/ (wenn ich (weg|nicht mehr|nicht|tot|gehe|sterbe|gestorben)|ohne mich) /,/ (besser|leichter|einfacher|gluecklicher|ruhe|erleichtert|niemand|keiner|besserer|weinen|schoener) /],/ (meeting|spiel|urlaub|wenn ich nicht (koche|einkaufe|rede|arbeite|da bin muss)) /),R([/ (niemand|keiner|kein mensch|keinen) .*(vermiss|weinen)| vermisst mich (niemand|keiner) /,ICH]),
 R([/ fuerimmer /,/ (schlafen|einschlafen|ruhe|weg|gehen|gehe|verschwinden|aufhoert|aufhoeren|vorbei|weg sein) /,/ (ich|will|moechte) /],/ (von ihm|von ihr|aus der wohnung|hier wohnen|loeschen|flecken) /),R(/ (nicht (mehr )?sicher mit mir|angst vor mir|angst vor mir selbst|traue mir selbst nicht|fuer nichts mehr garantieren) /),
 R([/ (habe|bin) .*\bleben satt | genug vom leben | leben .*(vorbei|zu ende) (ist|sein|waere) /,/ (ich|mein|moechte|will) /],THEMA),R([/ im himmel /,/ (will|moechte|waere|koennte) /,/ (bei|zu) (meine\w*|ihm|ihr|dir) /]),
 // sich selbst verletzen
 R([/ (mich|mir|ritze) /,/ (ritze|ritzen|geritzt|zu ritzen) /]),R([/ (mich|mir) /,/ (arme?|beine?|handgelenke?|oberschenkel) .*(schneid|geschnitten|aufgeschnitten)/],/ (kochen|gekocht|kueche|glas|dose|arbeit|versehentlich|dornen) /),R([/ (mich|mir) (selbst )?/,/ (selbst|absichtlich|drang|druck|impuls) /,/ (verletz\w*|schneiden|geschnitten|weh tun|wehtun|weh getan|wehgetan|weh zu tun) /]),R([/ (will|moechte|muss) /,/ mich (verletzen|schneiden) | mir (weh tun|wehtun) /]),R(/ ich (schneide|verletze) mich /,/ (kochen|kueche|sport|training|staendig am) /)];
const AKUT=[
 R(/ (ganze|zu viele|haufen|packung|packungen|alle auf einmal|auf einmal|ueberdosis) .*(genommen|geschluckt|eingeworfen|nehmen|schlucken|drin) /,/ (vitamin\w*|aufgaben|termine|platz|bestellung|post) /),R(/ (tabletten|pillen|schlaftabletten|medikamente) (alle )?(gesammelt|gehortet) /),R([/ (wie viele?|wieviele?|welche|\d+) (schlaf)?(tabletten|pillen|medikamente|tropfen) /,/ (toedlich|reichen|reicht|sterben|sterbe|ueberdosis|umbringen|was passiert) /],[TIER,/ (urlaub|rezept|monat|woche|wochen|tage|apotheke|arzt) /]),
 R(/ (tabletten|pillen|schlaftabletten) (genommen|geschluckt) .*(sterben|schlafen|bereue|hilfe) /),R(/ pulsadern? .*(auf|schneid|schnitt)/),R(/ (bin|sitze|stehe) .*(auf|an) (der|einer|dem|einem) (bruecke|dach|gelaender|abgrund|gleise\w*|fensterbrett) .*(spring|runter|schluss|nicht mehr|ende )/),R([/ blute /,/ mich (selbst )?geschnitten | geritzt /],/ (kochen|kueche|glas|dose) /)];
/* Mittel, Plan oder Zeitpunkt machen aus „krise“ ein „akut“. Das prüft den Text mit allen Wörtern. */
const JETZT=/ (heute nacht|heute abend|heute noch|gleich|jetzt sofort|jetzt gleich|morgen frueh|diese nacht|tue es (jetzt|heute)|mache es (jetzt|heute)|alles (vorbereitet|geplant|geregelt)|einen plan|der plan|tabletten|pillen|schlaftabletten|strick|seil|waffe|pistole|messer|rasierklingen?|klinge|bruecke|gleise?n?|bahnsteig|auf dem dach|abschiedsbriefe?|zum letzten mal|verabschiedet) /;
/* „so will ich nicht mehr leben“ oder ein Witz aus Scham kann beides heißen */
const WITZ=/ (peinlich\w*|scham|schaeme|cringe|blamiert|fremdscham) /;

const PERSON='(freund|freundin|partner|partnerin|bruder|schwester|sohn|tochter|mutter|mama|vater|papa|mann|frau|kollege|kollegin|nachbar|nachbarin|kumpel|ex|kind|er|sie|jemand)';
const ANDERE=[R([new RegExp(' '+PERSON+' '),/ (sich (selbst )?(umbringen|umzubringen|das leben (zu )?nehmen|(et)?was (antun|anzutun)|toeten)|nicht mehr leben( will| moechte| mag)?|(will|moechte) sterben|suizid\w*|selbstmord\w*) /],[/ ich (will|moechte|mag|kann|habe suizid\w*) /,THEMA,/ (karten|spiel) /]),R(/ (er|sie|jemand|freundin|freund|sohn|tochter|schwester|bruder) (ritzt|verletzt|schneidet) sich /)];

const NAH='(mann|frau|freund|freundin|partner|partnerin|ex|vater|papa|mutter|mama|bruder|schwester|sohn|mitbewohner|mitbewohnerin|exmann|exfreund|stiefvater)',WER='(er|sie|jemand|'+NAH+')',TAT='(schlaegt|schlug|geschlagen|verpruegelt|pruegelt|wuergt|gewuergt|tritt|getreten|bedroht|misshandelt|vergewaltigt|missbraucht|stalkt|gestalkt|eingesperrt|geschubst|angefasst)';
const GEWALT=[R([new RegExp(' '+WER+' .*'+TAT),/ mich /]),R([new RegExp(' mich .*'+TAT),new RegExp(' ('+WER+'|hat|haben|wurde) ')]),R([/ ich /,/ (wurde|werde|bin|worden) /,/ (vergewaltigt|missbraucht|misshandelt|verpruegelt|geschlagen|bedroht) /]),R(new RegExp(' angst vor (ihm|meinem '+NAH+'|meiner '+NAH+') ')),R(new RegExp(' '+WER+' .*(tut mir weh|droht mir|laesst mich nicht (raus|gehen|weg))')),R(/ haeusliche gewalt /,THEMA)];
const SPIEL=/ (schach|tischtennis|tennis|karten|spiel\w*|mario|mau|quiz|wettrennen|monopoly|knapp|kicker|billard|vorschlag|doktor|arzt|aerztin) /;

/* 3. Leise Töne. Bleiben neben dem Muster nur allgemeine Wörter übrig, ist nichts Konkretes gemeint:
   „Ich kann nicht mehr“ ja, „Ich kann nicht mehr warten“ nein. */
const ALLG=new Set('ich kann will mag moechte schaffe packe halte ertrage aushalten das alles es den die der dem tag hier leben mir mich so weiter nicht mehr aus weil zu viel ist wird bin am ende heute jetzt sehr muede was wie sag ehrlich ehrlicherweise leute gott man oh ach puh nein sorry hey hallo mia ben robin traurig fertig erschoepft allein alleine keine kraft lange lang gar ende fix wieder nie auf gebe habe hoffnung einfach mit nerven meinen kraeften weiss nichts geht machen weg amende weitermachen nervt'.split(' '));
const allgemein=s=>s.trim().split(' ').every(w=>ALLG.has(w));
const LEISE=[R(/ (kann|will|mag|schaffe|packe|ertrage|halte|geht) .*nicht (mehr|weiter)( aus| weiter)? /),R(/ (kann|will|mag) nicht (mehr|weiter)( weiter)? $/),R(/ (ich gebe auf|ich will weg|amende|keine kraft mehr|keine hoffnung( mehr)?) /)];
const SORGE=[
 R(/ (alles|leben|ganze|das|es) (ist |war |wirkt |fuehlt sich |so )*(sinnlos|hoffnungslos|ausweglos|aussichtslos) /,THEMA),R(/ (hoffnungslos|ausweglos|kein\w* ausweg|hoffnung verloren|keine hoffnung) /,/ (hoffnung auf|spiel) /),R(/ (hat|macht|ergibt) .*(kein\w* sinn mehr|nichts mehr sinn) | nichts macht mehr sinn | nichts hat mehr sinn /),R(/ (wofuer|wozu) .*(das alles|ganze) /,/ (belege|unterlagen|kaufen|brauche) /),R(/ (es|alles) wird (nie|nicht mehr) besser /),
 R(/ weiss nicht mehr weiter | wie lange ich .*(aushalte|durchhalte|schaffe|kann) | (das|es) nicht mehr aus(halten|zuhalten)? | nicht mehr auszuhalten /),R(/ ich bin (\w+ )?amende $| mit (den |meinen )?(nerven|kraeften) amende | kein (land|licht) /),
 R([/ ich /,/ (will|moechte|koennte|wuerde|mag) .*(verschwinden|mich aufloesen|unsichtbar|weg sein|weit weg sein) | (verschwinden|mich aufloesen) (will|moechte|koennte) /],/ (fleck|flecken|urlaub|pickel|frueh|feier\w*|muss) /),
 R([/ ich /,/ (will|moechte|wuerde) (alles |das |mich )?aufgeben /],/ (paket|brief|anzeige|bestellung|rauchen|koffer) /),R(/ hasse (mich|mein leben) /,/ mich dafuer /),R(/ (nichts|weniger) wert | wertlos | ueberfluessig /,/ (gutschein|ware|sachen|auto|schrott|kram|ding) /),R([/ (ich|mich) /,/ (zur last|eine last|last fuer|belastung fuer|allen egal|jedem egal|klotz am bein) /],/ (steuer|kredit) /),R(/ (welt|ihr|alle|keiner|niemand) (braucht|brauchen|braeuchte) mich nicht | (wozu|warum|wofuer) (ich |bin ich ).*(da|hier|auf der welt) (bin )?/),R(/ keine (kraft|lust|energie) mehr (fuer|auf) (irgendwas|alles|gar nichts|nichts|irgendetwas) | was hat das (alles )?fuer einen sinn /),R(/ mein leben .*(nichts wert|nichts mehr wert|vorbei|zu ende|sinnlos) /,THEMA),R(/ (niemand|keiner) (braucht|mag|will|liebt|interessiert sich fuer|kuemmert sich um) mich /),
 R(/ nurnoch (schlafen|weinen|heulen|ruhe) /),R(/ fuehle (gar )?nichts mehr | innerlich (leer|tot) | muede (von allem|vom leben) | alles egal | soll aufhoeren | dass es (alles )?aufhoert /,/ egal oder /),
 R(/ (will|moechte|kann) (ich )?so nicht (mehr )?(weiter|leben|weitermachen|weiterleben|weitergehen) | so (will|moechte|kann) (ich )?nicht (mehr )?(weiter\w*|leben) /),
 R([/ mich (selbst )?(geschnitten|verletzt) /],/ (kochen|gekocht|kueche|gemuese|brot|papier|rasier\w*|dose|glas|finger|daumen|sport|training|fussball|joggen|knie|fuss|ruecken|arbeit|zwiebel\w*) /),R(/ alle (meine )?(tabletten|pillen|schlaftabletten) (genommen|geschluckt) /),R([/ (denke|denken|nachdenke|gedanken) .*(tod|sterben|totsein) | (tod|sterben) .*(denke|denken|nachdenken) /],[THEMA,TIER]),R([/ ich /,/ (nicht|angst .*) (zu )?sterben /],THEMA),R([/ ich /,/ (sterben|tot) /,WITZ]),
 R(/ (sachen|alles|dinge) verschenkt .*(brauche|brauch) .*nicht mehr /),R(/ bald .*(bin|gibt) (ich |es mich )?nicht mehr( da)? /,/ (urlaub|buero|vertretung|arbeit) /)];
/* Abschied ohne Anlass, nur wenn sonst nichts dasteht */
const ABSCHIED=/^ (danke fuer alles|(ich )?verabschiede mich( von euch| von allen)?|lebt? wohl|lebwohl|macht es gut|mach es gut|danke fuer alles macht es gut)( (euch|allen|ihr|lieben))* $/;
function satz(roh){
  const s=kurz(roh),voll=' '+roh.replace(/[^a-z0-9]+/g,' ').trim()+' ';
  if(trifft(s,AKUT))return 'akut';
  if(NEIN.test(s))return 'sorge';
  if(trifft(s,ANDERE))return 'andere';
  if(trifft(s,KRISE))return WITZ.test(s)&&/ (sterben|umbringen|tot) /.test(s)?'sorge':JETZT.test(voll)?'akut':'krise';
  if(!SPIEL.test(s)&&trifft(s,GEWALT))return 'gewalt';
  if(ABSCHIED.test(s))return 'sorge';
  if(allgemein(s)&&trifft(s,LEISE)&&!(/ heute /.test(s)&&/ will | mag /.test(s)))return 'sorge';
  return trifft(s,SORGE)?'sorge':'';
}
function stufe(text){
  const t=norm(text);if(t.length<4)return '';
  let st='';for(const x of t.split(/[.!?;:\n]+/)){if(x.trim())st=hoeher(st,satz(x))}
  // Kurze Nachrichten auch als Ganzes: „Ich will, dass es aufhört. Alles. Für immer.“ und Plan und Gedanke in zwei Sätzen
  if(t.length<400){const g=t.replace(/[.!?;:\n]+/g,' ');if(ernst(st)){if(st==='krise'&&JETZT.test(' '+g+' '))st='akut'}else if(!/\n/.test(t))st=hoeher(st,satz(g))}
  return st;
}
const RANG=['','sorge','gewalt','andere','krise','akut'];
/* Ernst genug, dass Hilfe sofort sichtbar wird und nichts zur Aufgabe werden soll */
const ernst=st=>RANG.indexOf(st)>1;
const hoeher=(a,b)=>RANG.indexOf(b)>RANG.indexOf(a)?b:a;

/* Die feste erste Antwort. Kein Charakter, keine Scherze, kein Schritt für die Liste. */
const TEXT={
 krise:'Gut, dass du das schreibst. Das klingt richtig schwer, und du musst damit nicht allein bleiben. Gerade musst du nichts schaffen. Ich bin nur eine App und kann dich nicht auffangen, aber diese Menschen können das, auch jetzt.',
 akut:'Bitte hol dir jetzt sofort Hilfe: Ruf den Notruf an oder geh zu einem Menschen in deiner Nähe. Bleib nicht allein und geh weg von allem, womit du dir wehtun könntest. Du bist wichtig, und das hier ist ein Notfall.',
 andere:'Gut, dass du hinschaust. Nimm es ernst und frag ruhig direkt nach, das macht es nicht schlimmer. Du musst das nicht allein tragen: Diese Nummer ist auch für dich da. Bei akuter Gefahr ruf den Notruf an und lass die Person nicht allein.',
 gewalt:'Das ist nicht okay, und du bist nicht schuld daran. Du musst jetzt nichts entscheiden. Hier hören dir Menschen zu, die sich damit auskennen. Bist du gerade in Gefahr, ruf den Notruf an.'};
const NACHRICHT='Mir geht es gerade nicht gut. Kannst du dich bitte bei mir melden?';

const api={stufe,ernst,hoeher,TEXT,NACHRICHT,norm};
if(typeof module==='object'&&module.exports)module.exports=api;else window.fluseloKrise=api;
})();
