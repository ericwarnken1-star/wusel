/* Fluselo-Globus: Räume als Fotos. Jedes Bild gibt es quer (q) und hoch (h).
   Damit der Helfer im Bild richtig groß steht, kennt jeder Raum seine Kamera: hz = Höhe des Horizonts im Bild (0 oben, 1 unten), auge = Augenhöhe in Metern, fov = Bildwinkel senkrecht.
   st = wo die Schilder hängen, boden = [links, rechts, hinten, vorn] im Bild, dort darf der Helfer laufen, start = wohin er beim Reinkommen geht. */
import {THREE} from './modelle.js';
export const MASS={q:{b:1280,h:720,fov:46},h:{b:912,h:1616,fov:62}};
export const FOTO={
 berlina:{licht:'#fff4e6', // Fernsehturm
  q:{hz:.193,auge:1.6,st:{schreibtisch:[.13,.3],tafel:[.51,.15],sofa:[.81,.37]},boden:[.12,.88,.66,.92],start:[.4,.83]},
  h:{hz:.294,auge:2,st:{schreibtisch:[.17,.375],tafel:[.52,.32],sofa:[.79,.375]},boden:[.14,.86,.64,.86],start:[.45,.8]}},
 berlinb:{licht:'#f6e8d8', // Rotes Rathaus
  q:{hz:.22,auge:1.7,st:{pult:[.13,.35],technik:[.465,.26],tafel:[.845,.1]},boden:[.25,.9,.65,.92],start:[.34,.84]},
  h:{hz:.37,auge:1.95,st:{pult:[.13,.43],technik:[.49,.385],tafel:[.87,.34]},boden:[.14,.86,.62,.86],start:[.45,.8]}},
 parisa:{licht:'#ffe2c6', // Eiffelturm
  q:{hz:.155,auge:1.65,st:{tischzwei:[.155,.34],sofa:[.48,.32],tafel:[.68,.18],pult:[.9,.3]},boden:[.15,.85,.64,.92],start:[.31,.82]},
  h:{hz:.333,auge:2,st:{tischzwei:[.13,.455],sofa:[.42,.385],tafel:[.72,.345],pult:[.88,.43]},boden:[.14,.86,.64,.86],start:[.48,.81]}},
 newyorka:{licht:'#f3f3f3', // Empire State Building
  q:{hz:.27,auge:1.55,st:{schreibtisch:[.13,.36],schreibtisch2:[.44,.37],tafel:[.73,.1],sofa:[.92,.38]},boden:[.1,.82,.64,.92],start:[.59,.84]},
  h:{hz:.41,auge:1.7,st:{schreibtisch:[.15,.49],schreibtisch2:[.4,.42],tafel:[.72,.39],sofa:[.9,.495]},boden:[.14,.86,.66,.87],start:[.48,.82]}},
 newyorkb:{licht:'#fff6ea', // Kaufhaus
  q:{hz:.31,auge:1.6,st:{kleidung:[.13,.26],moebel:[.34,.36],technik:[.63,.4],spielzeug:[.89,.25]},boden:[.1,.9,.68,.92],start:[.47,.84]},
  h:{hz:.39,auge:1.6,st:{kleidung:[.12,.36],moebel:[.34,.415],technik:[.67,.44],spielzeug:[.88,.345]},boden:[.14,.86,.6,.86],start:[.5,.8]}},
 newyorkc:{licht:'#f3dcbe', // Bibliothek
  q:{hz:.33,auge:1.6,st:{buecher:[.12,.2],sessel:[.81,.43]},boden:[.25,.9,.7,.92],start:[.45,.84]},
  h:{hz:.37,auge:1.65,st:{buecher:[.13,.24],sessel:[.84,.395]},boden:[.14,.86,.62,.86],start:[.45,.8]}},
 rioa:{licht:'#fff2da', // Stadion
  q:{hz:.46,auge:.8,st:{podest:[.29,.25],geschenk:[.505,.34],tafel:[.68,.25]},boden:[.1,.9,.64,.84],start:[.4,.77]},
  h:{hz:.485,auge:1.35,st:{podest:[.25,.455],geschenk:[.5,.4],tafel:[.76,.445]},boden:[.14,.86,.61,.86],start:[.45,.8]}},
 riob:{licht:'#ffffff', // Schwimmbad
  q:{hz:.31,auge:1.5,st:{sprungbrett:[.437,.34],liege:[.9,.3],schwimmring:[.83,.47]},boden:[.06,.94,.43,.93],start:[.42,.62],bad:{hinten:[.27,.744,.405],vorn:[-.43,1.41,.755],brett:[[.437,.392],[.437,.405],[.437,.46]],bh:.55,rand:[[.47,.42],[.47,.39]]}},
  h:{hz:.345,auge:1.5,st:{sprungbrett:[.31,.38],liege:[.88,.355],schwimmring:[.82,.475]},boden:[.08,.92,.44,.86],start:[.42,.58],bad:{hinten:[.19,.83,.415],vorn:[-1.04,1.93,.694],brett:[[.31,.405],[.31,.42],[.31,.48]],bh:.43,rand:[[.4,.43],[.37,.408]]}}},
 kairoa:{licht:'#f5d9b0', // Pyramide
  q:{hz:.37,auge:1.3,st:{steine:[.18,.14],tafel:[.7,.21],laterne:[.88,.26]},boden:[.1,.9,.62,.92],start:[.42,.83]},
  h:{hz:.47,auge:1.55,st:{steine:[.17,.455],tafel:[.7,.485],laterne:[.88,.435]},boden:[.14,.86,.64,.86],start:[.45,.8]}},
 tokioa:{licht:'#d3c6cb', // Tokyo Tower
  q:{hz:.267,auge:1.35,st:{uhr:[.24,.28],uhr2:[.5,.28],uhr3:[.76,.28]},boden:[.1,.9,.69,.92],start:[.38,.81]},
  h:{hz:.35,auge:1.75,st:{uhr:[.19,.4],uhr2:[.5,.37],uhr3:[.8,.4]},boden:[.14,.86,.6,.86],start:[.45,.8]}},
 tokiob:{licht:'#eee8de', // Tempel
  q:{hz:.26,auge:1.35,st:{kissen:[.1,.47],laterne:[.84,.26]},boden:[.2,.82,.62,.92],start:[.45,.82]},
  h:{hz:.38,auge:1.5,st:{kissen:[.12,.49],laterne:[.84,.4]},boden:[.14,.86,.58,.86],start:[.45,.8]}},
 sydneya:{licht:'#ffe3c2', // Oper
  q:{hz:.29,auge:1.25,st:{mikro:[.11,.17],spiegel:[.92,.12]},boden:[.15,.88,.64,.92],start:[.45,.81]},
  h:{hz:.4,auge:1.3,st:{mikro:[.12,.355],spiegel:[.88,.32]},boden:[.14,.86,.61,.86],start:[.45,.79]}},
 sydneyb:{licht:'#fff2e0', // Cottage
  q:{hz:.28,auge:1.45,st:{bett:[.2,.36],sofa:[.6,.38],kleidung:[.86,.11]},boden:[.32,.88,.64,.92],start:[.52,.83]},
  h:{hz:.395,auge:1.45,st:{bett:[.16,.41],sofa:[.74,.44],kleidung:[.88,.32]},boden:[.14,.86,.62,.86],start:[.5,.8]}},
};
const {min,max,tan,PI}=Math,clamp=(v,a,b)=>min(b,max(a,v)),lager=new Map();
const holen=u=>{if(!lager.has(u))lager.set(u,new THREE.TextureLoader().loadAsync(u).then(t=>{t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t}).catch(e=>{lager.delete(u);throw e}));return lager.get(u)};
/* Lädt das Foto und gibt den fertigen Raum zurück, oder null, wenn es keins gibt oder es nicht lädt. */
export async function fotoRaum(id,hoch,ort){
  const R=FOTO[id];if(!R)return null;const art=hoch?'h':'q',F={...R[art],...MASS[art]};let tx;try{tx=await holen(ort(`raum/${id}-${art}.webp`))}catch{return null}
  const s=new THREE.Scene(),f=.5/tan(F.fov*PI/360),ab=F.b/F.h; // f: Brennweite in Bildhöhen
  const T=40,wand=new THREE.Mesh(new THREE.PlaneGeometry(T*ab/f,T/f),new THREE.MeshBasicMaterial({map:tx,depthWrite:false,depthTest:false}));
  wand.position.set(0,F.auge-(.5-F.hz)*T/f,-T);wand.renderOrder=-1;s.add(wand);
  const sonne=new THREE.DirectionalLight('#fff0d8',1.7);sonne.position.set(-4,7,6);s.add(new THREE.HemisphereLight('#ffffff','#a89a88',2),sonne); // nur für die einfache 3D-Figur, das Foto braucht kein Licht
  const punkt=(u,v,d)=>new THREE.Vector3((u-.5)*ab*d/f,F.auge-(v-F.hz)*d/f,-d),tief=v=>F.auge*f/max(.02,v-F.hz),auf=(u,v)=>{const p=punkt(u,v,tief(v));return [p.x,p.z]};
  const uv=(x,z)=>[x*f/(-z*ab)+.5,F.hz+F.auge*f/-z],[l,r,h,v]=F.boden;
  return {scene:s,F,licht:R.licht,weg(){tx.dispose();wand.material.dispose()},bad:F.bad||null,schild:n=>{const q=F.st[n]||[.5,.4];return punkt(q[0],q[1],6)},auf,uv,start:auf(...F.start),tuer:auf(F.start[0],v),
    /* Antippen: zurück auf den Boden, auf dem gelaufen werden darf */
    klemm(x,z){if(z>-.5)z=-.5;const q=uv(x,z);return auf(clamp(q[0],l,r),clamp(q[1],h,v))},
    /* Bild füllt den Schirm, der Rest lässt sich zur Seite schieben (dreh von -.5 bis .5). unten: so viel verdeckt die Leiste der App */
    kamera(cam,W,H,dreh,nah,unten=0){
      const k=max(W/F.b,H/F.h)*(1.03+nah*.5),bw=F.b*k,bh=F.h*k,m=max(F.hz,1-F.hz),x=(bw-W)*(.5+dreh),y=clamp(.95*bh-H+unten,0,bh-H); // Boden bleibt über der Leiste sichtbar
      cam.up.set(0,1,0);cam.position.set(0,F.auge,0);cam.rotation.set(0,0,0);cam.near=.1;cam.far=100;cam.fov=2*Math.atan(m/f)*180/PI;cam.aspect=bw/(2*m*bh);cam.setViewOffset(bw,2*m*bh,x,(m-F.hz)*bh+y,W,H)}};
}
