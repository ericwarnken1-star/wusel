import cv2,numpy as np,pickle,json,os
from scipy import ndimage as nd
I,A,L=pickle.load(open('seg.pkl','rb'));H,W=2720,1536;S=.75
Y,X=np.mgrid[:H,:W];K=lambda a,b=None:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(a,b or a))
u=lambda m:m.astype('uint8')
def clean(m,o=7,c=9,minA=900):
  m=cv2.morphologyEx(u(m),cv2.MORPH_OPEN,K(o)) if o else u(m)
  m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,K(c)) if c else m
  l,n=nd.label(m);sz=nd.sum(m,l,range(1,n+1));return np.isin(l,[i+1 for i,s in enumerate(sz) if s>minA])
def rgba(k,m,col=None):
  al,c=A[k];c=(col if col is not None else c);soft=cv2.GaussianBlur(m.astype('float32'),(3,3),0);soft=np.where(m,np.maximum(soft,.9),soft*.6)
  return np.dstack([np.clip(c,0,255),255*np.clip(al,0,1)*soft]).astype('float32')
def fill(k,m,extra): # verdeckte Stellen aus der Umgebung ergänzen
  g=cv2.dilate(u(extra),K(9))>0;c=np.clip(A[k][1],0,255).astype('uint8');hole=g&(m|extra)
  ys,xs=np.where(cv2.dilate(u(hole),K(41))>0);y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max();o=c.copy()
  sub=c[y0:y1,x0:x1].copy();bad=u(~(m)[y0:y1,x0:x1]|hole[y0:y1,x0:x1]);need=hole[y0:y1,x0:x1]
  # nur Löcher füllen, Umgebung ausserhalb des Kleidungsstücks nicht benutzen
  idx=nd.distance_transform_edt(bad>0,return_distances=False,return_indices=True);pre=sub[tuple(idx)];r=cv2.inpaint(pre,u(need)*255,7,cv2.INPAINT_TELEA)
  sub[need]=r[need];o[y0:y1,x0:x1]=sub;return o.astype('float32')
out={}
# Körper: Grundfigur + nackte Taille
al,c=A['base'];body=np.dstack([c,al*255]).copy()
la,lb,lc=L['a'],L['b'],L['c']
wai=clean((la==2)&(Y>900)&(Y<1015)&(abs(X-770)<230),0,5)
tight=(Y>860)&(Y<1015)&(abs(X-770)<240)&(al>.5)
idx=nd.distance_transform_edt(~(cv2.erode(u(wai),K(15))>0),return_distances=False,return_indices=True)
skin=A['a'][1][tuple(idx)];b2=body.copy();reg=(Y>925)&(Y<1015)&(al>.05);rl_,_=nd.label(reg);reg=rl_==rl_[970,770]
skin=cv2.GaussianBlur(cv2.medianBlur(np.clip(skin,0,255).astype('uint8'),9),(0,0),4).astype('float32')
b2[...,:3]=np.where(reg[...,None],skin,body[...,:3])
wf=cv2.GaussianBlur(cv2.erode(u(wai),np.ones((13,3),'uint8')).astype('float32'),(0,0),2.5)[...,None]*(A['a'][0]>.9)[...,None]
b2[...,:3]=b2[...,:3]*(1-wf)+A['a'][1]*wf
ed=reg&(Y>936)&~(cv2.erode(u(al>.6),np.ones((1,7),'uint8'))>0);ef=cv2.GaussianBlur(ed.astype('float32'),(3,3),0)[...,None];b2[...,:3]=b2[...,:3]*(1-ef)+np.array([84,70,120])*ef
out['body']=b2
# Haare
def hair(k,l,name):
  m=(l==3);c=A[k][1];eyes=(((X-727)/50.)**2+((Y-362)/27.)**2<1)|(((X-829)/47.)**2+((Y-354)/27.)**2<1)
  eyes|=(Y>292)&(Y<330)&(abs(X-775)<110)&False
  core=m&~eyes;lab,n=nd.label(core);sz=nd.sum(core,lab,range(1,n+1));core=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>2600 or (s>60 and False)])
  # feine freie Haare ausserhalb des Kopfes behalten
  brow=(Y>300)&(Y<345)&(X>690)&(X<880);core|=m&(cv2.dilate(u(core),K(25))>0)&~eyes&((abs(X-775)>150)|(Y<250))
  return core
ha,hb,hc=hair('a',la,''),hair('b',lb,'')&(Y<606),hair('c',lc,'')
line=np.interp(Y,[60,240,330,560,2720],[600,640,628,640,640]);tail=ha&(X<line)&(Y>150)|ha&(Y>620)&(X<640)
out['pony_v']=rgba('a',ha&~tail);
vf=lambda p:np.array([((x/1.4+321)/.75,(y/1.4+162)/.75) for x,y in p])
pg=np.zeros((H,W),'uint8');cv2.fillPoly(pg,[np.round(vf([(217,60),(224,335),(222,470),(214,600),(203,640),(170,712),(150,700),(118,676),(92,664),(60,560),(62,520),(110,410),(150,300)])).astype(int)],1)
tl=cv2.dilate(u(tail),K(7)).astype(bool)&ha;solid=cv2.erode(u(tl),K(11))>0;hole=(pg>0)&~solid
c_=np.clip(A['a'][1],0,255).astype('uint8');idx=nd.distance_transform_edt(~solid,return_distances=False,return_indices=True);cf=c_[tuple(idx)]
# Strähnen entlang der Fallrichtung verziehen
ker=np.zeros((91,91),'float32');cv2.line(ker,(62,0),(28,90),1,2);ker/=ker.sum();cf=cv2.filter2D(cf,-1,ker).astype('float32')*.9
th=rgba('a',tl);hf=cv2.GaussianBlur(hole.astype('float32'),(5,5),0)[...,None]
w_=np.maximum(hf,0);ph=th.copy();inn=(pg>0)[...,None];ph[...,:3]=np.where(inn,th[...,:3]*(1-w_)+cf*w_,th[...,:3]);ph[...,3]=np.maximum(th[...,3],255*cv2.GaussianBlur(pg.astype('float32'),(3,3),0))
out['pony_h']=ph
out['dutt_v']=rgba('b',hb);
bob=hc;out['bob_v']=rgba('c',bob)
# Oberteile
tee=clean(la==4);str_=ha&~tail&(Y>520)&(cv2.morphologyEx(u(tee),cv2.MORPH_CLOSE,K(81))>0);out['tee']=rgba('a',tee|(cv2.dilate(u(str_),K(7))>0)&(cv2.morphologyEx(u(tee),cv2.MORPH_CLOSE,K(61))>0),fill('a',tee,str_))
sw=clean(lc==4);out['pulli']=rgba('c',sw)
ja=clean(lb==6,13,15,20000);
gl=np.interp(Y/.6*0+Y*.6,[380,470,560,578,582,664,715],[444,437,418,414,405,391,386])/.6;gr=np.interp(Y*.6,[375,500,600,667,673,722],[494,510,520,526,540,543])/.6
ja&=~((Y*.6>385)&(X>gl)&(X<gr));ja&=~((Y*.6>707)&(abs(X*.6-461)>78)&(abs(X*.6-461)<143));ja=clean(ja,9,0,20000)
s2=hb&(Y>470)&(cv2.morphologyEx(u(ja),cv2.MORPH_CLOSE,K(61))>0);ja2=ja|(abs(X-770)*0>1)|(cv2.dilate(u(s2),K(7))>0)&(cv2.morphologyEx(u(ja),cv2.MORPH_CLOSE,K(45))>0);out['bomber']=rgba('b',ja2,fill('b',ja,s2))
car=clean(la==5);out['cargo']=rgba('a',car)
sn=clean(la==6);out['sneaker']=rgba('a',sn);bo=clean(lc==6,3,5);out['boots']=rgba('c',bo)
# Rock: Falten bis zur Taille hochziehen
sk=clean(lc==5);r=rgba('c',sk);r[r[...,3]<8]=0;leg=rgba('c',clean((lc==2)&(Y>1400)&(Y<1640)&(abs(X-770)<300),0,5))
mx=X.astype('float32').copy();t_=np.clip((Y-1400)/220.,0,1)
for lo,hi,(p,q_),(p2,q2) in ((0,770,(575,733),(567,731)),(770,W,(800,958),(804,967))):
  z=slice(lo,hi);mx[:,z]=p+(X[:,z]-p2)*(q_-p)/(q2-p2)
leg=cv2.remap(np.ascontiguousarray(leg),mx,Y.astype('float32'),cv2.INTER_LINEAR);leg[...,3]*=np.clip((1638-Y)/14.,0,1)
yr=1404;row=r[yr-2:yr+3].mean(0);xs=np.where(row[:,3]>200)[0];l0,r0=xs.min(),xs.max()
print('rock',l0,r0);r[:yr]=0
for y in range(996,yr):
  t=(y-996)/(yr-996);q=t**.8;a0=610*(1-q)+l0*q;a1=934*(1-q)+r0*q
  x=np.arange(int(round(a0)),int(round(a1))+1);src=l0+(x-a0)/(a1-a0)*(r0-l0);v=np.stack([np.interp(src,np.arange(W),row[:,q_]) for q_ in range(4)],1);f=.86+.14*min(1,t*1.6)
  v[:,3]=255
  if y<1046:v[:,:3]=np.array([72,48,46])*(1.0 if y>1000 else .45)*np.interp(abs(x-770),[0,120,162],[1.05,.95,.7])[:,None]
  elif y<1051:v[:,:3]*=.45
  else:v[:,:3]*=f
  v[:4,:3]*=.4;v[-4:,:3]*=.4;r[y,x]=v
out['rock']=r
out['bein']=leg
# Körper unter der Kleidung seitlich ausblenden, Kopfkappe unter den Haaren weg
def hide(m,k,w=27):
  bg_=cv2.erode(u((L[k]==1)|(tail if k=='a' else False)),K(3))>0;return (cv2.dilate(u(m),K(w))>0)&bg_&~m
def mk(q):return np.dstack([np.zeros((H,W,3),'float32'),q.astype('float32')*255])
out['tee_x']=mk(hide(tee,'a')&(Y<932));out['pulli_x']=mk(hide(sw,'c'));out['bomber_x']=mk(hide(ja,'b'));out['cargo_x']=mk(hide(car,'a',61))
out['sneaker_x']=mk((Y>2350));out['boots_x']=mk((Y>2235));hz=(A['base'][0]>.05)&(Y>1012)&(Y<1300);hl_,_=nd.label(hz);hz=hl_==hl_[1200,770]
out['rock_x']=mk((cv2.dilate(u(hz),K(5))>0)|(Y>1290)&(Y<1618)&(abs(X-770)<310)&(cv2.dilate(u(out['bein'][...,3]>128),np.ones((1,3),'uint8'))<1)|(Y>1290)&(Y<1560)&(abs(X-770)<300))
cap=(Y<300)&(abs(X-775)<140);cap&=~((Y>215)&(((X-775)/100.)**2+((Y-330)/115.)**2<1));out['haar_x']=mk(cap)
h=cv2.cvtColor(I['base'],cv2.COLOR_BGR2HSV).astype(int);ey=((X-727)**2<48**2)&((Y-357)**2<34**2)|((X-829)**2<48**2)&((Y-350)**2<34**2);iris=ey&(h[...,0]>118)&(h[...,0]<160)&(h[...,1]>38);out['iris']=rgba('base',clean(iris,0,5,60))
F=np.array;v5=lambda p:(F(p,'float32')/5+F([650,300])).astype('float32')
oL=v5([(230,300),(262,262),(300,244),(365,236),(425,246),(460,285),(455,335),(430,350),(340,366),(290,350),(245,325)]);oR=v5([(780,280),(812,235),(850,205),(900,192),(950,195),(1015,238),(1000,280),(965,310),(930,320),(850,320),(800,305)])
def poly(p,g=1):
  m=np.zeros((H*4//4,W),'uint8');cv2.fillPoly(m,[np.round(p*16).astype(int)],255,cv2.LINE_AA,4);return m.astype('float32')/255
face=np.clip(A['base'][1],0,255).astype('uint8');box=lambda a,b,c,d:(X>=a)&(X<=b)&(Y>=c)&(Y<=d)
sk=np.median(face[380:420,760:785].reshape(-1,3),0);dif=np.abs(face.astype(int)-sk).sum(2)
big=(box(677,750,337,378)|box(797,871,327,367));mb=box(748,809,421,455)
nh=cv2.dilate(u((big|mb)&(dif>34)),K(9))
fl=cv2.inpaint(face,nh,9,cv2.INPAINT_TELEA);fl=cv2.GaussianBlur(fl,(0,0),2.2)
lm=cv2.GaussianBlur(cv2.dilate(nh,K(3)).astype('float32'),(0,0),1.2)
out['lid']=np.dstack([fl.astype('float32'),255*lm*(Y<400)]);out['mund0']=np.dstack([fl.astype('float32'),255*lm*(Y>400)])
em=cv2.GaussianBlur(cv2.morphologyEx(u(big&(dif>60)),cv2.MORPH_CLOSE,K(9)).astype('float32'),(3,3),0)
for n,o,cx,cy in (('L',oL,723.4,357.6),('R',oR,827.6,350)):
  e=em*((X<775) if n=='L' else (X>=775));op=poly(o);disc=np.clip((18.6-np.hypot(X-cx,(Y-cy)*.98))*1.2,0,1)
  c=face.astype('float32').copy();top=(Y<cy-10)&(disc>0);fr=e*(1-op);out['auge'+n]=np.dstack([c,255*fr])
  # Iris, oben unter dem Lid ergänzt
  ins=op>.9;idx=nd.distance_transform_edt(~ins,return_distances=False,return_indices=True);ci=c[tuple(idx)];out['iris'+n]=np.dstack([ci,255*disc])
mm=cv2.GaussianBlur(cv2.morphologyEx(u(mb&(dif>40)),cv2.MORPH_CLOSE,K(7)).astype('float32'),(3,3),0);out['mund1']=np.dstack([face.astype('float32'),255*mm])
del out['iris']
# Haarspitzen auf dem Shirt weg
t=out['tee'];g=t[...,:3].max(2);dk=(t[...,3]>30)&(g<175)&(Y*.6>331)&(Y*.6<402)&(((X*.6>400)&(X*.6<442))|((X*.6>500)&(X*.6<560)))
dk=cv2.dilate(u(dk),K(11));t[...,:3]=cv2.inpaint(np.clip(t[...,:3],0,255).astype('uint8'),dk,7,cv2.INPAINT_TELEA);out['tee']=t
os.makedirs('l',exist_ok=True);meta={}
for n,im in out.items():
  im=im.copy();im[...,:3]*=im[...,3:]/255;s=cv2.resize(im,None,fx=S,fy=S,interpolation=cv2.INTER_AREA);a=np.maximum(s[...,3:],1e-3)/255;s[...,:3]=np.clip(s[...,:3]/a,0,255);s=s.astype('uint8')
  ys,xs=np.where(s[...,3]>4);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;meta[n]=[int(x0),int(y0),int(x1-x0),int(y1-y0)];cv2.imwrite(f'l/{n}.png',s[y0:y1,x0:x1]);cv2.imwrite(f'l/{n}.webp',s[y0:y1,x0:x1],[cv2.IMWRITE_WEBP_QUALITY,90])
json.dump(dict(w=round(W*S),h=round(H*S),s=S/.6,oL=(oL*S).round(2).tolist(),oR=(oR*S).round(2).tolist(),l=meta),open('l/meta.json','w'));print(meta)
def comp(ns,bg=(235,228,232)):
  c=np.full((round(H*S),round(W*S),3),bg,'float32')
  rd=lambda n:cv2.imread(f'l/{n}.png',-1).astype('float32')
  for n in ns:
    x,y,w,hh=meta[n];s=rd(n);
    if n=='body':
      f=np.zeros((round(H*S),round(W*S)),'float32');f[y:y+hh,x:x+w]=s[...,3]
      for q in ns+['haar']:
        if q+'_x' in meta:
          a,b,p,o=meta[q+'_x'];f[b:b+o,a:a+p]=f[b:b+o,a:a+p]*(1-rd(q+'_x')[...,3]/255)
      s[...,3]=f[y:y+hh,x:x+w]
    a=s[...,3:]/255;c[y:y+hh,x:x+w]=c[y:y+hh,x:x+w]*(1-a)+s[...,:3]*a
  return c
if 1:
 cs=[['pony_h','body','sneaker','cargo','tee','pony_v'],['pony_h','body','sneaker','cargo','tee','bomber','pony_v'],['body','boots','bein','rock','pulli','bob_v'],['body','sneaker','bein','rock','tee','bomber','bob_v'],['pony_h','body','bein','rock','boots','tee','pony_v'],['body','boots','cargo','pulli','dutt_v'],['body','bob_v']]
 cv2.imwrite('comp.jpg',np.hstack([cv2.resize(comp(q)[25:2000,212:950],(280,750),interpolation=cv2.INTER_AREA) for q in cs]))
 cv2.imwrite('comp2.jpg',np.hstack([comp(q)[37:1037,212:950] for q in cs[1:6:1] if q!=cs[3]]))
