/* Fluselo-Globus: der gemalte Helfer als Aufsteller. Gezeichnet wird er von puppe/puppe.js auf eine eigene Leinwand, hier wird daraus eine Fläche in der 3D-Welt.
   Füße bei y=0, Höhe 1. Die Fläche dreht sich immer zur Kamera, der Schatten bleibt am Boden liegen. */
import {THREE} from './modelle.js';
const V=()=>new THREE.Vector3(),BW=600,BH=780,FIG=640,FUSS=26;
let schattenBild=null;
export function schatten(){
  if(!schattenBild){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,62);q.addColorStop(0,'rgba(20,14,10,.62)');q.addColorStop(.35,'rgba(20,14,10,.34)');q.addColorStop(1,'rgba(20,14,10,0)');g.fillStyle=q;g.fillRect(0,0,128,128);schattenBild=new THREE.CanvasTexture(c)}
  // ein weiter weicher Schatten und ein kleiner dunkler direkt unter den Schuhen
  const g=new THREE.Group();[[.56,.3,.7],[.3,.13,1]].forEach(([b,t,o])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(b,t),new THREE.MeshBasicMaterial({map:schattenBild,transparent:true,opacity:o,depthWrite:false}));m.position.y=.004;m.rotation.x=-Math.PI/2;m.renderOrder=4;g.add(m)});return g;
}
/* gemalt: window.wuselGemalt, b: Buddy. Gibt null zurück, wenn das Gerät die Figur nicht zeichnen kann. */
export async function malFigur(gemalt,b){
  await gemalt.lade();
  const cv=document.createElement('canvas'),api=await window.wuselPuppe(cv,gemalt.FIG[b.who]||'robin',gemalt.aussehen(b));if(!api)return null;
  const mass=FIG/api.hoehe();api.size(BW,BH,mass,FUSS);api.wach();api.step(.02);api.draw();
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.premultiplyAlpha=true;tx.generateMipmaps=true;tx.minFilter=THREE.LinearMipmapLinearFilter;tx.anisotropy=4;
  const mt=new THREE.MeshBasicMaterial({map:tx,transparent:true,premultipliedAlpha:true,alphaTest:.02,depthWrite:false,side:2});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(BW/FIG,BH/FIG),mt);pl.renderOrder=5;pl.position.y=BH/FIG/2-FUSS/FIG-.028; // Zehen stehen etwas vor der Mitte des Schattens
  const dreh=new THREE.Group(),neig=new THREE.Group(),sch=schatten(),o=new THREE.Group();neig.add(pl);dreh.add(neig,sch);o.add(dreh);
  const alt=V(),wo=V(),rauf=V(),vor=V(),seit=V(),qe=new THREE.Quaternion(),qw=new THREE.Quaternion(),mx=new THREE.Matrix4();const ebene=new THREE.Plane(V().set(0,1,0),0);let war='',rest=0,neu=true,geh=0;
  return {object:o,gemalt:true,api,schatten:sch,licht:c=>mt.color.set(c),
    /* y: Wasserlinie. Was darunter liegt, wird nicht gezeichnet. null: an Land */
    nass(y){const an=y!==null;if(an)ebene.constant=-y;if(an!==!!mt.clippingPlanes){mt.clippingPlanes=an?[ebene]:null;mt.needsUpdate=true}sch.visible=!an},
    rede:s=>api.talk(s),
    weg(){api.weg();tx.dispose();mt.dispose();pl.geometry.dispose()},
    /* z: idle, walk, wave, cheer, swim. frei: ohne Neigung zur Kamera (Räume mit waagerechtem Blick) */
    update(dt,z,cam,frei){
      o.updateWorldMatrix(true,false);o.getWorldPosition(wo);o.getWorldQuaternion(qe);rauf.set(0,1,0).applyQuaternion(qe);
      vor.setFromMatrixPosition(cam.matrixWorld).sub(wo).normalize();const steil=Math.asin(Math.max(-1,Math.min(1,vor.dot(rauf))));
      vor.addScaledVector(rauf,-vor.dot(rauf)).normalize();seit.crossVectors(rauf,vor);qw.setFromRotationMatrix(mx.makeBasis(seit,rauf,vor));dreh.quaternion.copy(qe.invert().multiply(qw));
      neig.rotation.x=frei?0:-Math.max(0,steil)*.6;
      const geht=z==='walk'||z==='swim';
      if(geht&&!neu){const q=wo.clone().sub(alt).dot(seit),l=wo.distanceTo(alt);if(l>1e-7)geh+=(Math.max(-1,Math.min(1,q/l*1.15))-geh)*.25}
      alt.copy(wo);
      if(z!==war){if(z==='wave')api.act('winken');else if(z==='cheer')api.act('jubeln');if(!geht)api.gang(null);war=z}
      if(geht)api.gang(geh);
      rest+=dt;if(!neu&&rest<.03&&dt>0)return;api.calm(dt===0);api.step(Math.min(.06,neu?.02:rest||.02));api.draw();tx.needsUpdate=true;rest=0;neu=false;
    }};
}
