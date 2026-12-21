const B={haut:'',basis:'',haar:{t:'pony',f:'',f2:''},gesicht:{auge:'',lippe:'',gr:1,sprossen:false},oben:{t:'tee',f:'',f2:'',m:''},jacke:{t:'',f:'',f2:'',m:''},unten:{t:'cargo',f:'',f2:'',m:''},schuhe:{t:'sneaker',f:'',f2:''},koerper:{}};
const J=o=>'__api.look('+JSON.stringify({...B,...o})+')';
module.exports=[["","",.5],["jubeln","",1.1],
["",J({oben:{t:'tee',f:'#3767c4',f2:'#f2c84b',m:'streifen'},haar:{t:'bob',f:'#f07fa8',f2:'#3f7fd0'},unten:{t:'rock',f:'#d9443a',f2:'#ffffff',m:'karo'},schuhe:{t:'boots',f:'#ffffff'},haut:'#b57749'}),.5],
["tanzen",J({oben:{t:'pulli',f:'#4f9d5b',f2:'#ffffff',m:'sterne'},haar:{t:'dutt',f:'#f0e3cf',f2:''},unten:{t:'cargo',f:'#f0c09a',f2:'#8a5535',m:'tarn'},schuhe:{t:'sneaker',f:'#3f7fd0'},haut:'#5f3a27',gesicht:{auge:'#3f9f77',lippe:'#d9564f',gr:1.1,sprossen:true}}),1.4],
["winken",J({oben:{t:'tee',f:'#25222b',f2:'#f08a4b',m:'herz'},haar:{t:'pony',f:'#c23b3b',f2:'#f2c84b'},koerper:{brust:1.09,taille:1.08,huefte:1.16,armdick:1.15,beindick:1.14,wade:1.08}}),1.2],
["laufen",J({jacke:{t:'bomber',f:'#ffffff',f2:'#3767c4',m:''},unten:{t:'rock',f:'',f2:'',m:''},koerper:{groesse:.9,beinlang:.82,armlang:.9,kopf:1.16,hals:.7}}),3.9],
["",J({oben:{t:'',f:'',f2:'',m:''},basis:'#d9443a',schuhe:{t:'',f:'',f2:''},koerper:{schultern:1.09,brust:1.14,taille:1.26,huefte:1.18,armdick:1.32,beindick:1.16,wade:1.18}}),.5],
["winken",J({oben:{t:'tee',f:'',f2:'',m:''},koerper:{groesse:1.05,beinlang:1.09,kopf:.95,hals:1.15}}),1.4]]
