/* Regler für den Körper, 0..1, Mitte .5 */
export const SLIDERS=[
 ['koerper','Körper',[['groesse','Körpergröße'],['breite','Statur'],['muskel','Muskeln'],['schulter','Schulterbreite'],['brustkorb','Brustkorb'],['brust','Brust'],['taille','Taille'],['bauch','Bauch'],['huefte','Hüfte'],['rumpf','Oberkörperlänge']]],
 ['kopf','Kopf und Hals',[['kopf','Kopfgröße'],['halsL','Halslänge'],['halsD','Halsdicke']]],
 ['gesicht','Gesicht',[['gesichtB','Gesichtsbreite'],['kiefer','Kiefer'],['kinn','Kinnlänge'],['wangen','Wangen'],['nase','Nase'],['mundB','Mundbreite'],['mundY','Mundhöhe'],['ohr','Ohrgröße'],['ohrS','Spitze Ohren']]],
 ['augen','Augen',[['augeG','Augengröße'],['augeH','Augenöffnung'],['augeA','Augenabstand'],['augeY','Augenhöhe'],['augeN','Augenneigung'],['braueY','Brauenhöhe'],['braueD','Brauendicke'],['braueN','Brauenneigung']]],
 ['arme','Arme und Hände',[['armO','Oberarmlänge'],['armU','Unterarmlänge'],['armD','Oberarmdicke'],['armUD','Unterarmdicke'],['hand','Handgröße'],['finger','Fingerlänge'],['fingerD','Fingerdicke']]],
 ['beine','Beine und Füße',[['beinO','Oberschenkellänge'],['beinU','Unterschenkellänge'],['beinD','Oberschenkeldicke'],['wade','Wadendicke'],['fussL','Fußlänge'],['fussB','Fußbreite'],['zeh','Zehenlänge'],['zehB','Zehenbreite']]]
];
export function scales(b){
  const v=(k,a)=>1+((b[k]??.5)*2-1)*a,own={},len={},off={},kid={},br=v('breite',.16),mu=v('muskel',.13);
  const g=v('groesse',.13),leg=1.12,lo=leg*v('beinO',.16),lu=leg*v('beinU',.16),ru=v('rumpf',.1);
  const torso=br*v('brustkorb',.13)*Math.sqrt(mu),hu=br*v('huefte',.17),ta=br*v('taille',.18),ba=v('bauch',.24);
  own.C_Hips=[hu,1,1+(hu-1)*.8];own.C_Spine=[ta,1,(1+(ta-1)*.8)*(1+(ba-1)*.9)];own.C_Chest=[(ta+torso)/2,1,(1+((ta+torso)/2-1)*.8)*(1+(ba-1)*.25)];own.C_UpperChest=[torso,1,1+(torso-1)*.85];
  const bu=.72+((b.brust??.5))*.66;own.L_Bust1=own.R_Bust1=[Math.sqrt(bu),bu>1?1+(bu-1)*.5:1,bu];off.L_Bust1=[(torso-1)*.045,0,-(1-bu)*.03];off.R_Bust1=[-(torso-1)*.045,0,-(1-bu)*.03];
  const sh=1.05*v('schulter',.42)*br;len.L_UpperArm=len.R_UpperArm=[sh,1,1];len.L_Shoulder=len.R_Shoulder=[1+(sh-1)*.5,1,1];own.L_Shoulder=own.R_Shoulder=[1+(sh-1)*.6,1,1+(torso-1)*.6];
  for(const s of ['C_Spine','C_Chest','C_UpperChest'])len[s]=[1,ru,1];len.C_Neck=[1,1+(ru-1)*.5,1];
  const hl=v('halsL',.3),hd=v('halsD',.25)*Math.sqrt(mu),ko=v('kopf',.17)*.865;own.C_Neck=[hd,hl,hd];len.C_Head=[1,hl,1];own.C_Head=[ko,ko,ko];len.L_FaceEye=len.R_FaceEye=[ko,ko,ko];own.L_FaceEye=own.R_FaceEye=[ko,ko,ko];
  const ao=v('armO',.18),au=v('armU',.18),ad=v('armD',.28)*br*mu,aud=v('armUD',.25)*Math.sqrt(br)*mu,ha=v('hand',.24),fi=v('finger',.28),fd=v('fingerD',.3);
  const ll=v('fussL',.22),fb=v('fussB',.24),ze=v('zeh',.7),zb=v('zehB',.22);
  const bd=v('beinD',.24)*br*Math.sqrt(mu),wd=v('wade',.24)*Math.sqrt(br)*Math.sqrt(mu);
  for(const s of ['L_','R_']){
    own[s+'UpperArm']=[ao,ad,ad];own[s+'LowerArm']=[au,aud,aud];len[s+'LowerArm']=[ao,1,1];len[s+'Hand']=[au,1,1];own[s+'Hand']=[ha,ha,ha];
    for(const f of ['Thumb','Index','Middle','Ring','Little'])for(const i of [1,2,3]){own[s+f+i]=[ha*(i<4?fi:1),ha*fd,ha*fd];len[s+f+i]=i===1?[ha,ha,ha]:[ha*fi,ha,ha]}
    own[s+'UpperLeg']=[bd,lo,bd];own[s+'LowerLeg']=[wd,lu,wd];len[s+'LowerLeg']=[1,lo,lo];len[s+'Foot']=[1,lu,lu];len[s+'UpperLeg']=[1+(hu-1)*.8,1,1];
    own[s+'Foot']=[fb,1,ll];len[s+'ToeBase']=[fb,1,ll];own[s+'ToeBase']=[fb*zb,1,ze];
  }
  const hip=.036+.85935-.49457+0;const H=.08612+(.49457-.08612)*lu+(.85935-.49457)*lo+(.89538-.85935);
  const top=H+(1.27985-.89538)*ru+.0712*hl+.2*ko;
  return {own,len,off,kid,hip:H,h:top*g,g};
}
