/* Fluselo-Globus: Räume als Fotos. Jedes Bild gibt es quer (q) und hoch (h).
   Damit der Helfer im Bild richtig groß steht, kennt jeder Raum seine Kamera: hz = Höhe des Horizonts im Bild (0 oben, 1 unten), auge = Augenhöhe in Metern, fov = Bildwinkel senkrecht.
   st = wo die Schilder hängen, boden = [links, rechts, hinten, vorn] im Bild, dort darf der Helfer laufen, start = wohin er beim Reinkommen geht. */
import {THREE} from './modelle.js';
export const FOTO={
 berlina:{licht:'#fff4e6',
  q:{b:1280,h:720,hz:.193,auge:1.6,fov:46,st:{schreibtisch:[.13,.3],tafel:[.51,.15],sofa:[.81,.37]},boden:[.12,.88,.66,.92],start:[.4,.83]},
  h:{b:912,h:1616,hz:.294,auge:2,fov:62,st:{schreibtisch:[.17,.375],tafel:[.52,.32],sofa:[.79,.375]},boden:[.14,.86,.64,.86],start:[.45,.8]}}
};
const {min,max,tan,PI}=Math,clamp=(v,a,b)=>min(b,max(a,v)),lager=new Map();
const holen=u=>{if(!lager.has(u))lager.set(u,new THREE.TextureLoader().loadAsync(u).then(t=>{t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t}).catch(e=>{lager.delete(u);throw e}));return lager.get(u)};
/* Lädt das Foto und gibt den fertigen Raum zurück, oder null, wenn es keins gibt oder es nicht lädt. */
export async function fotoRaum(id,hoch,ort){
  const R=FOTO[id];if(!R)return null;const F=R[hoch?'h':'q'];let tx;try{tx=await holen(ort(`raum/${id}-${hoch?'h':'q'}.webp`))}catch{return null}
  const s=new THREE.Scene(),f=.5/tan(F.fov*PI/360),ab=F.b/F.h; // f: Brennweite in Bildhöhen
  const T=40,wand=new THREE.Mesh(new THREE.PlaneGeometry(T*ab/f,T/f),new THREE.MeshBasicMaterial({map:tx,depthWrite:false,depthTest:false}));
  wand.position.set(0,F.auge-(.5-F.hz)*T/f,-T);wand.renderOrder=-1;s.add(wand);
  const punkt=(u,v,d)=>new THREE.Vector3((u-.5)*ab*d/f,F.auge-(v-F.hz)*d/f,-d),tief=v=>F.auge*f/max(.02,v-F.hz),auf=(u,v)=>{const p=punkt(u,v,tief(v));return [p.x,p.z]};
  const uv=(x,z)=>[x*f/(-z*ab)+.5,F.hz+F.auge*f/-z],[l,r,h,v]=F.boden;
  return {scene:s,F,licht:R.licht,weg(){tx.dispose();wand.material.dispose()},schild:n=>{const q=F.st[n]||[.5,.4];return punkt(q[0],q[1],6)},auf,start:auf(...F.start),tuer:auf(F.start[0],v),
    /* Antippen: zurück auf den Boden, auf dem gelaufen werden darf */
    klemm(x,z){if(z>-.5)z=-.5;const q=uv(x,z);return auf(clamp(q[0],l,r),clamp(q[1],h,v))},
    /* Bild füllt den Schirm, der Rest lässt sich zur Seite schieben (dreh von -.5 bis .5). unten: so viel verdeckt die Leiste der App */
    kamera(cam,W,H,dreh,nah,unten=0){
      const k=max(W/F.b,H/F.h)*(1.03+nah*.5),bw=F.b*k,bh=F.h*k,m=max(F.hz,1-F.hz),x=(bw-W)*(.5+dreh),y=clamp(.95*bh-H+unten,0,bh-H); // Boden bleibt über der Leiste sichtbar
      cam.up.set(0,1,0);cam.position.set(0,F.auge,0);cam.rotation.set(0,0,0);cam.near=.1;cam.far=100;cam.fov=2*Math.atan(m/f)*180/PI;cam.aspect=bw/(2*m*bh);cam.setViewOffset(bw,2*m*bh,x,(m-F.hz)*bh+y,W,H)}};
}
