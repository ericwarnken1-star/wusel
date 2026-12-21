# baut aus Klassen und Bildern die Schichten je Figur
import cv2,numpy as np,pickle,json,os,sys
from scipy import ndimage as nd
from teile import RIG,P,J,hw,alpha,W,H,X,Y,U,rect
S=.75;K=lambda a,b=None:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(a,b or a));u8=lambda m:m.astype('uint8');F=np.array
T=pickle.load(open('teile.pkl','rb'));yu=Y*U;xu=X*U
AUS='/home/user/wusel/wusel-app/puppe/'
def clean(m,o=5,c=5,minA=900):
  m=cv2.morphologyEx(u8(m),cv2.MORPH_OPEN,K(o)) if o else u8(m)
  m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,K(c)) if c else m
  l,n=nd.label(m);sz=nd.sum(m,l,range(1,n+1));return np.isin(l,[i+1 for i,s in enumerate(sz) if s>minA])
def rgba(al,c,m):
  # Rand glätten: harte Treppen der Klassengrenze weich machen
  f=cv2.GaussianBlur(m.astype('float32'),(0,0),1.6);soft=np.clip((f-.32)*2.8,0,1);return np.dstack([np.clip(c,0,255),255*np.clip(al,0,1)*soft]).astype('float32')
mk=lambda q:np.dstack([np.zeros((H,W,3),'float32'),q.astype('float32')*255])
G=dict( # Schicht: (Bild, Klasse, Art)
 mia=dict(hoodie=('d',4,'voll'),kleid=('e',4,'voll'),hemd=('f',4,'voll'),rolli=('h',4,'voll'),jeansjacke=('g',7,'voll'),mantel=('i',7,'voll'),jeans=('d',5,'voll'),chino=('f',5,'voll'),shorts=('h',5,'voll'),low=('d',6,'voll'),sandalen=('e',6,'riemen'),loafer=('f',6,'voll'),runner=('h',6,'akzent')),
 ben=dict(tee=('a',4,'voll'),hoodie=('c',4,'voll'),hemd=('d',4,'voll'),pulli=('f',4,'voll'),lederjacke=('b',7,'voll'),zipper=('e',7,'voll'),cargo=('a',5,'voll'),jeans=('c',5,'voll'),jogger=('d',5,'voll'),shorts=('f',5,'voll'),runner=('a',6,'akzent'),boots=('c',6,'voll'),sneaker=('d',6,'weiss'),sandalen=('f',6,'riemen')),
 robin=dict(pulli=('a',4,'voll'),tee=('c',4,'voll'),hoodie=('d',4,'voll'),hemd=('e',4,'voll'),bomber=('b',7,'akzent'),mantel=('f',7,'voll'),weit=('a',5,'voll'),jeans=('c',5,'voll'),cargo=('d',5,'voll'),rock=('e',5,'voll'),low=('a',6,'voll'),chucks=('c',6,'weiss'),boots=('d',6,'voll'),loafer=('e',6,'voll')))
HA=dict(mia=dict(lang='d',buns='e',pixie='f',locken='h'),ben=dict(halb='a',kurz='c',offen='d',locken='f'),robin=dict(kurz='a',bob='c',dutt='d',locken='e'))
SPENDER=dict(mia=dict(jeans=('h',738),chino=('a0',752)),ben=dict(jeans=('a',786),jogger=('a',806),shorts=('a',786)),robin=dict(weit=('c',842),cargo=('c',766)))
BRAUE=dict(mia=183,ben=189,robin=143);FALTE=dict(mia=800,ben=786,robin=788)
AUGE=dict(
 ben=dict(L=((658,308),'300,292 340,265 400,248 480,238 530,245 575,275 592,295 560,315 500,330 440,345 380,346 330,325',(715.9,343.6),8.3,(686,736,334,353)),R=((750,300),'225,322 255,285 310,255 360,243 440,243 500,255 535,275 510,310 470,338 420,347 330,345 270,338',(798.8,336.3),8.5,(775,825,326,345)),mund=(724,803,404,428),mitte=380),
 robin=dict(L=((650,250),'245,375 290,335 355,300 410,280 480,275 545,295 600,335 620,360 570,405 500,435 430,452 370,462 310,440 270,410',(708.1,293.75),13.1,(666,733,279,312)),R=((753,236),'255,410 310,345 360,305 430,285 520,285 590,300 650,325 665,340 640,390 600,425 540,452 470,458 400,452 330,435',(810.9,279.75),13.5,(783,853,265,296)),mund=(733,797,361,386),mitte=335))
KOPF=dict(
 mia=dict(kinn=292,FR=[462,200,240,178],mund=[583.5,327,-.09,1],rouge=[[547,296],[622,296]],spr=[583.5,298,1],aq=1,FY=1382,boden=1556,wk=[300,318,350,440,560,600,745],hals=306,sprung=620,schritt=790,scheitel=62,rock0=[660,920],hw=160,mitte=463),
 ben=dict(kinn=286,FR=[446,212,250,130],mund=[572.6,311,-.12,1.22],rouge=[[526,280],[612,274]],spr=[568,277,.95],aq=.52,FY=1392,boden=1510,wk=[296,318,356,450,600,650,770],hals=302,sprung=700,schritt=800,scheitel=110,rock0=[730,960],hw=116,mitte=457),
 robin=dict(kinn=257,FR=[450,186,240,122],mund=[573.8,279,-.09,1.02],rouge=[[524,244],[616,236]],spr=[570,242,1],aq=.9,FY=1424,boden=1546,wk=[266,290,336,440,590,650,765],hals=272,sprung=690,schritt=800,scheitel=56,rock0=[720,960],hw=138,mitte=455))
class Aus(dict): # sparsam ablegen
  def __setitem__(s,k,v):dict.__setitem__(s,k,np.clip(v,0,255).astype('uint8'))
def bild(f,k):
  if k=='a0':
    I,A,L=pickle.load(open('seg.pkl','rb'));return A['a'][0],A['a'][1],np.where(L['a']==5,5,0)
  al,c=alpha(cv2.imread(f'ger/{f}_{k}.png'));return al,c,T.get(f'{f}_{k}')
def ext(m,y):
  r=m[int(y/U)-2:int(y/U)+3].any(0);x=np.where(r)[0];return x.min(),x.max()
def bund(f,al,c,m,sp,yj): # verdeckten Hosenbund aus einer anderen Hose ergänzen
  a2,c2,l2=bild(f,sp);dm=clean(l2==5);ys=np.where(dm.any(1))[0];xs_=dm[:, int(KOPF[f]['mitte']/U)-40:int(KOPF[f]['mitte']/U)+40].any(1);y0=ys.min();ye=FALTE[f]/U;yj_=yj/U
  if ye>yj_:ye=yj_
  tl,tr=ext(m,yj+4);dl,dr=ext(dm,ye*U-3);lu=lambda q:q@F([.11,.59,.3])
  tz=c[int(yj_):int(yj_)+70][m[int(yj_):int(yj_)+70]];tc=np.median(tz,0);dz=c2[int(ye)-60:int(ye)][dm[int(ye)-60:int(ye)]];dq=np.median(lu(dz))
  t=np.clip((Y[:,0]-y0)/(yj_-y0),0,1.3);src=y0+(Y[:,0]-y0)*(ye-y0)/(yj_-y0);mx=np.zeros((H,W),'float32')
  k=((tr-tl)/(dr-dl)-1)*np.clip(t,0,1)+1;mi=(dl+dr)/2+((tl+tr)/2-(dl+dr)/2)*np.clip(t,0,1);mx=((X-mi[:,None])/k[:,None]+(dl+dr)/2).astype('float32');my=np.repeat(src[:,None],W,1).astype('float32')
  w=lambda q:cv2.remap(np.ascontiguousarray(q.astype('float32')),mx,my,cv2.INTER_LINEAR)
  dc=w(c2);da=w(rgba(a2,c2,dm)[...,3]);r=np.clip(lu(dc)/dq,0,3)[...,None];n=np.clip(tc*np.where(r<1,r**.9,1+(r-1)*.35),0,255)
  if tc.max()<70:n=np.clip(tc*r**.8,0,255)
  o=rgba(al,c,m);bl=np.clip((Y-yj_)/26.,0,1).astype('float32');bl=cv2.GaussianBlur(bl,(0,0),3)[...,None]
  up=np.dstack([n,da*(Y<yj_+40)]);z=np.where(Y[...,None]<yj_,up,o*bl+np.dstack([n,o[...,3]])*(1-bl));return z
def rockbund(f,o,yj,oben,b0):
  yr=int(yj/U);row=o[yr-2:yr+3].mean(0);xs=np.where(row[:,3]>200)[0];l0,r0=xs.min(),xs.max();o[:yr]=0;ya=int(oben/U)
  for y in range(ya,yr):
    t=(y-ya)/(yr-ya);q=t**.85;a0=b0[0]/U*(1-q)+l0*q;a1=b0[1]/U*(1-q)+r0*q;x=np.arange(int(round(a0)),int(round(a1))+1);src=l0+(x-a0)/(a1-a0)*(r0-l0);v=np.stack([np.interp(src,np.arange(W),row[:,k]) for k in range(4)],1);v[:,3]=255
    if y<ya+48:v[:,:3]=np.median(row[l0+20:r0-20,:3],0)*(1.15 if y>ya+4 else .45)
    elif y<ya+53:v[:,:3]*=.45
    else:v[:,:3]*=.86+.14*min(1,t*1.6)
    v[:4,:3]*=.4;v[-4:,:3]*=.4;o[y,x]=v
  return o
def armrand(f,L,seg=None): # Linie zwischen Arm und Rumpf je Seite
  r=RIG[f];cx=KOPF[f]['mitte'];o=[]
  for s in (0,1):
    a=r['arm'][s];h=r['hand'][s];ax=F(a+[(h[0],h[1]),(h[0],920)],float);pt=[];d=1 if s==0 else -1;hand=a[2][1]
    for y in range(400,936,8):
      x0=np.interp(y,ax[:,1],ax[:,0]);row=L[int(y/U)];fund=None;xs=np.arange(x0-d*(20 if y>hand+30 else 0),cx-d*78,d*.6);v=row[(xs/U).astype(int)]
      # innerste Lücke, damit Fingerzwischenräume nicht zählen
      l,k=nd.label(v==1)
      if k:
        i=np.where(l==k)[0]
        if len(i)*.6>2.5 or y<hand:e_=xs[i[-1]];fund=e_-d*min(len(i)*.3,16)
      if fund is None and y>hand-10:
        ch=np.where((v[1:]==5)&(v[:-1]!=5))[0]
        if len(ch):fund=xs[ch[-1]+1]+d*(4 if f=='ben' and y>hand+20 else 0)
      if fund is not None:pt.append((float(fund),y))
    # Ausreisser weg
    if pt:
      q=F(pt);md=nd.median_filter(q[:,0],5);pt=[(float(m),int(y)) for m,y in zip(md,q[:,1])]
    sx=a[0][0]+d*(30 if f=='mia' else 26);st=[(sx,KOPF[f]['kinn']+8),(sx-d*2,a[0][1]+30)]
    if seg is not None: # ärmellos: Kante am Armloch
      st=[]
      for y in range(KOPF[f]['kinn']+28,a[0][1]+134,12):
        xs=np.arange(a[0][0]-d*30,cx-d*30,d*.6);i=np.where(seg[int(y/U)][(xs/U).astype(int)])[0]
        if len(i):st.append((float(xs[i[0]])-d*1.5,y))
      st=[(st[0][0],KOPF[f]['kinn']+8)]+st
    pt=[p for p in pt if p[1]>max(a[0][1]+60,st[-1][1]+6)];y0=pt[0][1] if pt else 400
    if not pt:pt=[(sx-d*8,500)]
    o.append([[round(x,1),y] for x,y in st+pt[::2]]+[[round(pt[-1][0],1),940]])
  return o
def bau(f):
  M=dict(KOPF[f]);R=RIG[f];cx=R['cx'];out=Aus();info={};ab,cb=alpha(cv2.imread(f'ger/{f}_base.png'));base=cv2.imread(f'ger/{f}_base.png');hz=cv2.cvtColor(base,cv2.COLOR_BGR2HSV).astype(int)
  C={};get=lambda k:C.setdefault(k,None) or C.__setitem__(k,bild(f,k)) or C[k]
  arme={}
  haut_b=(hz[...,0]<18)&(hz[...,1]>(34 if f=='robin' else 44))&(hz[...,2]>120)
  def aufnehmen(n,im,k,cls,art,m):
    c=im[...,:3];q=cv2.erode(u8(m),K(9))>0;px=c[q]
    if len(px)<50:px=c[m]
    B_,G_,R_=[px[:,j] for j in range(3)];s=px.max(1)-px.min(1)
    if art=='weiss':px=px[(s>28)|(px.max(1)<120)]
    if art=='akzent':px=px[s<34]
    lu=px@F([.11,.59,.3]);med=float(np.median(lu));own=[int(v) for v in np.median(px,0)[::-1]];info[n]=dict(ref=[round(med),1 if med>110 else .85 if med>70 else .72 if med>40 else .62],own=own,art=art)
    if art in('weiss','akzent'):
      py=c[q];s=py.max(1)-py.min(1);z=py[(s<26)&(py.max(1)>170)] if art=='weiss' else py[s>60];info[n]['ref2']=round(float(np.median(z@F([.11,.59,.3])))) if len(z) else 200
    out[n]=im
  st=~haut_b&(ab>.9);tank=np.zeros((H,W),bool)
  # Stoff der Grundfigur: grösste nicht-hautfarbene Fläche am Rumpf
  h=cv2.cvtColor(np.clip(cb,0,255).astype('uint8'),cv2.COLOR_BGR2HSV).astype(int);cl=(h[...,1]<(30 if f!='mia' else 34))&(ab>.8)&(yu>280)&(yu<1000)&(np.abs(xu-cx)<150);cl=cv2.morphologyEx(u8(cl),cv2.MORPH_CLOSE,K(9))>0;cl=clean(cl,7,0,4000);cl=nd.binary_fill_holes(cl)
  Lb=np.where(ab<.3,1,2);arme['eng']=armrand(f,np.where((Lb==2)&(yu>700)&(np.abs(xu-cx)<hw[f]-14)&~haut_b,5,Lb),cl&(yu<650))
  for n,(k,cls,art) in G[f].items():
    al,c,L=get(k);m=L==cls
    if art=='riemen':
      h=cv2.cvtColor(np.clip(c,0,255).astype('uint8'),cv2.COLOR_BGR2HSV).astype(int);sk=(h[...,0]<17)&(h[...,2]>(150 if f=='ben' else 175))&(h[...,1]>25);m=m&~cv2.morphologyEx(u8(sk),cv2.MORPH_OPEN,K(3)).astype(bool);m=clean(m,0,3,300)
    elif cls==7:m=clean(m,9,7,15000)
    else:m=clean(m,3 if cls==6 else 5,5,900)
    im=rgba(al,c,m)
    if n in SPENDER[f]:im=bund(f,al,c,m,*SPENDER[f][n]);m=im[...,3]>128
    if f=='robin' and cls==5 and n in SPENDER[f]:
      a_=im[...,3]>200;y1=int(712/U);w_=np.where(a_[y1])[0]
      for x_ in range(w_.min(),w_.max()+1):
        t_=np.argmax(a_[:,x_]);o_=int(652/U)
        if t_>o_:im[o_:t_+3,x_,:3]=im[t_+6,x_,:3]*.85;im[o_:t_+3,x_,3]=255
      m=im[...,3]>128
    if n=='rock':im=rockbund(f,im,792,712,(368,542));m=im[...,3]>128
    if cls in(4,7):
      # Haare, die über dem Stoff liegen, mit Stoff füllen
      hu=clean(cv2.morphologyEx(u8(m),cv2.MORPH_CLOSE,K(51))>0,0,0)&(L==3)
      if hu.sum()>50:
        g=cv2.dilate(u8(hu),K(9))>0;cc=np.clip(c,0,255).astype('uint8');src=m&~g;idx=nd.distance_transform_edt(~src,return_distances=False,return_indices=True);p=cc[tuple(idx)];c2=np.where((g&(m|hu))[...,None],cv2.GaussianBlur(p,(0,0),3),cc).astype('float32');m=m|hu;im=rgba(al,c2,m)
    aufnehmen(n,im,k,cls,art,m)
    bg=cv2.erode(u8((L==1)),K(3))>0
    if cls==6:x=(cv2.dilate(u8(m),K(91))>0)&bg&(yu>P[f'{f}_{k}'][4]-6)
    else:x=(cv2.dilate(u8(m),K(61 if cls==5 else 41))>0)&bg&~m
    if cls==4 and P[f'{f}_{k}'][2]!='l':x&=(yu<P[f'{f}_{k}'][1]+20)
    if cls==5:x|=cv2.dilate(u8(cl),K(9)).astype(bool)&~m&(yu>KOPF[f]['sprung']+15)&(np.abs(xu-cx)>62)&~haut_b
    out[n+'_x']=mk(x&(ab>.02))
    if cls in(4,7):arme[n]=armrand(f,L,m if cls==4 and P[f'{f}_{k}'][2]==0 else None)
    if cls==7:
      near=cv2.dilate(u8(m),np.ones((9,9),'uint8'),iterations=14)>0;yk=R['arm'][0][0][1]-20;hem=yu[m&(np.abs(xu-cx)<hw[f]-20)].max()
      o=(bg&near&(yu>yk)&(yu<min(hem+60,960))&(np.abs(xu-cx)>95))|((L==2)&(np.abs(xu-cx)>hw[f]+4)&(yu>R['arm'][0][2][1]-40)&(yu<940))
      out[n+'_o']=mk(o)
    if n=='mantel':
      from teile import OFF
      y1,l,q=OFF[f'{f}_{k}'];yy=Y[:,0]*U;gl=np.interp(yy,*F(l).T[::-1])[:,None];gr=np.interp(yy,*F(q).T[::-1])[:,None];ob=640 if f=='mia' else 730;fu=(xu>gl-14)&(xu<gr+14)&(yu>ob)&(yu<y1-34)
      ln=c[(np.abs(xu-cx)<10)&(yu>y1-190)&(yu<y1-70)&(al>.98)];lc=np.median(ln,0)
      sh=(1-.25*np.exp(-((xu-gl)/22.)**2)-.25*np.exp(-((xu-gr)/22.)**2))[...,None];mh=np.dstack([np.repeat(lc[None,None]*sh,1,0),255*fu.astype('float32')]).astype('float32')
      ker=np.abs(xu-cx)<1.2;mh[...,:3][ker&(yu>y1-160)]*=.6;out['mantel_h']=mh;info['mantel_h']=dict(ref=info[n]['ref'],own=info[n]['own'],art='voll')
  if f=='mia': # Beine unter den kurzen Jeans
    al,c,L=get('h');b2=rgba(al,c,clean((L==2)&(yu>800)&(yu<1010)&(np.abs(xu-cx)<180),0,3));b2[...,3]*=np.clip((1008-yu)/10,0,1);out['bein2']=b2
    out['shorts_x']=mk((yu>770)&(yu<985)&(np.abs(xu-cx)<170)&((L==1)&(ab>.02)|(L==2)&(yu<975)))
  # Haare
  br=BRAUE[f]
  for n,k in HA[f].items():
    al,c,L=get(k);h=(L==3)
    if f=='mia':
      ey=(((X-727)/52.)**2+((Y-362)/30.)**2<1)|(((X-829)/49.)**2+((Y-354)/30.)**2<1);h&=~(ey)
    core=clean(h,0,0,2200);ausser=~rect(cx-52,cx+52,br-4,1000);h=core|(h&(cv2.dilate(u8(core),K(25))>0)&ausser)
    if f!='mia':h&=~(rect(cx-50,cx+50,br-3,1000)&~(cv2.erode(u8(core),K(7))>0))
    sk=(L==2)&(yu<br)&(np.abs(xu-cx)<78);s=rgba(al,c,cv2.dilate(u8(sk),K(5))>0);s[...,3]*=np.clip((br-yu)/5,0,1)
    if n=='lang':
      v=h&(yu<298);hi=h&(yu>150);z=mk(np.zeros((H,W),bool));fl=np.zeros((H,W),bool);ys=np.arange(int(170/U),int(560/U));lr=[]
      for y in ys:
        x=np.where(h[y])[0];x=x[(x*U>200)&(x*U<730)];lr.append((x.min(),x.max()) if len(x)>3 else (np.nan,np.nan))
      lr=F(lr,float);
      for j in (0,1):
        g=np.isfinite(lr[:,j]);lr[:,j]=np.interp(ys,ys[g],lr[g,j]);lr[:,j]=nd.gaussian_filter1d(lr[:,j],8)
      cc=np.clip(c,0,255).astype('float32');sol=cv2.erode(u8(h),K(7))>0
      rng=np.random.default_rng(3);st=nd.gaussian_filter1d(rng.normal(size=W),2.2);st=st/np.abs(st).max();hc=np.median(cc[sol&(yu>330)],0)
      for y,(a,b) in zip(ys,lr):
        x=np.arange(int(a),int(b)+1);sv=x+30*np.sin((y-ys[0])/260.);q=np.interp(sv,np.arange(W),st)[:,None];z[y,x,:3]=hc*(1+.55*q)*np.clip(np.minimum(x-a,b-x)/40.+.75,0,1)[:,None];z[y,x,3]=255
      e=int(548/U);z[...,3]*=np.clip((560+18*np.interp(X,np.arange(W),st)-yu)/8,0,1)*(yu>172)
      aus=np.zeros((H,W),bool);aus[ys]=(X[ys]<lr[:,:1]+70)|(X[ys]>lr[:,1:]-70);hh=rgba(al,c,h);hh[...,3]*=cv2.GaussianBlur((aus|(yu<250)).astype('float32'),(0,0),6);q=hh[...,3:]/255;z[...,:3]=z[...,:3]*(1-q)+hh[...,:3]*q;z[...,3]=np.maximum(z[...,3],hh[...,3]*(yu>172));out['lang_h']=z;lv=rgba(al,c,v);lv[...,3]*=np.clip((262-yu)/16,0,1);out['lang_v']=lv
    else:out[n+'_v']=rgba(al,c,h)
    out[n+'_s']=s;px=c[cv2.erode(u8(h),K(7))>0];med=float(np.median(px@F([.11,.59,.3])));
    for w in('_v','_h'):
      if n+w in out:info[n+w]=dict(ref=[round(med),.8 if med<110 else 1],own=[int(v) for v in np.median(px,0)[::-1]])
  # Grundfigur: Kappe weg, Badeteile
  if f!='mia' or 1:
    capm=(ab>.02)&(yu<(br+40))&~haut_b
    if f=='mia':cap=None
    else:
      kr=dict(ben=[(400,300),(400,196),(406,180),(418,168),(437,162),(458,160.5),(480,163),(497,172),(507,184),(511,198),(511,300)],robin=[(390,300),(393,160),(396,140),(408,122),(428,110),(453,106),(480,109),(503,121),(517,142),(521,158),(521,300)])[f];g=np.zeros((H,W),'uint8');cv2.fillPoly(g,[np.round(F(kr)/U).astype(int)],1);ge=cv2.erode(g,K(5))>0
      oh=dict(ben=199,robin=155)[f];cap=(ab>.0)&(yu<oh+18)&~ge&~((yu>oh-3)&((xu<cx-52)|(xu>cx+55)));out['haar_x']=mk(cv2.GaussianBlur(u8(cap),(3,3),0)>0)
      out['body']=np.dstack([cb,ab*255]).astype('float32')
  M['stoff']=1;ut=dict(mia=[(330,602),(463,612),(600,602)],ben=[(330,682),(457,690),(590,682)],robin=[(330,690),(455,700),(590,690)])[f];hy=np.interp(xu[0],*F(ut).T)[None]
  out['badeshirt']=rgba(ab,cb,cl&(yu<hy));out['badeshorts']=rgba(ab,cb,cl&(yu>=hy-1))
  for n in('badeshirt','badeshorts'):aufnehmen(n,out[n],None,0,'voll',out[n][...,3]>128)
  if f!='mia':
    A=AUGE[f];face=np.clip(cb,0,255).astype('uint8');bx=lambda b:(X>=b[0])&(X<=b[1])&(Y>=b[2])&(Y<=b[3]);p5=lambda q:F([list(map(float,t.split(','))) for t in q[1].split()])/8+F(q[0])
    oL,oR=p5(A['L']),p5(A['R']);mb=bx(A['mund']);big=bx(A['L'][4])|bx(A['R'][4]);cxm=int((A['L'][2][0]+A['R'][2][0])/2);ya=int(A['L'][2][1])
    loc=lambda y0,y1,x0,x1:np.median(face[y0:y1,x0:x1].reshape(-1,3),0)
    ref=np.zeros((H,W,3));ref[:]=loc(ya+16,ya+34,cxm+22,cxm+50);dif=np.abs(face.astype(int)-ref).sum(2);th=46 if f=='ben' else 40
    nh=cv2.dilate(u8((big|mb)&(dif>th)),K(9));fl=cv2.GaussianBlur(cv2.inpaint(face,nh,9,cv2.INPAINT_TELEA),(0,0),2.2);lm=cv2.GaussianBlur(cv2.dilate(nh,K(3)).astype('float32'),(0,0),1.2)
    out['lid']=np.dstack([fl.astype('float32'),255*lm*(Y<A['mitte'])]);out['mund0']=np.dstack([fl.astype('float32'),255*lm*(Y>A['mitte'])])
    em=cv2.GaussianBlur(cv2.morphologyEx(u8(big&(dif>70)),cv2.MORPH_CLOSE,K(7)).astype('float32'),(3,3),0)
    def poly(p):
      m=np.zeros((H,W),'uint8');cv2.fillPoly(m,[np.round(p*16).astype(int)],255,cv2.LINE_AA,4);return m.astype('float32')/255
    for s,o in(('L',oL),('R',oR)):
      (ix,iy),ir=A[s][2],A[s][3];e=em*((X<cxm) if s=='L' else (X>=cxm));op=poly(o);disc=np.clip((ir+.6-np.hypot(X-ix,Y-iy))*1.2,0,1);cc=face.astype('float32');out['auge'+s]=np.dstack([cc,255*e*(1-op)]).astype('float32')
      ins=(op>.9)&(np.hypot(X-ix,Y-iy)<ir-.5);idx=nd.distance_transform_edt(~ins,return_distances=False,return_indices=True);out['iris'+s]=np.dstack([cc[tuple(idx)],255*disc]).astype('float32')
    mm=cv2.GaussianBlur(cv2.morphologyEx(u8(mb&(dif>th+6)),cv2.MORPH_CLOSE,K(7)).astype('float32'),(3,3),0);out['mund1']=np.dstack([face.astype('float32'),255*mm])
    M['oL']=(oL*S).round(2).tolist();M['oR']=(oR*S).round(2).tolist()
  # Beinachsen
  ax=[[],[]];gap=[]
  for y in range(int(KOPF[f]['schritt'])+20,1400,60):
    r=ab[int(y/U)]>.5;a=int((cx-hw[f]+6)/U) if y<920 else int((cx-190)/U);b=int((cx+hw[f]-6)/U) if y<920 else int((cx+190)/U);x=np.arange(a,b);v=r[a:b];l,n=nd.label(v)
    if n<2:continue
    sz=nd.sum(v,l,range(1,n+1));t=sorted(np.argsort(sz)[-2:]);p,q=[x[l==i+1] for i in t];ax[0].append([y,round(p.mean()*U,1)]);ax[1].append([y,round(q.mean()*U,1)]);gap.append([y,round((p.max()+q.min())/2*U,1)])
  M['bein']=ax;M['gap']=gap;M['arme']=arme;M['arm']=R['arm']
  d=AUS+f+'/';os.makedirs(d,exist_ok=True);meta={}
  alt={}
  if f=='mia':
    mo=json.load(open('l/meta.json'));M['oL']=mo['oL'];M['oR']=mo['oR'];alt=mo['l']
    for n,b in alt.items():
      im=cv2.imread(f'l/{n}.png',-1);meta[n]=b
      if n=='tee':
        yy,xx=np.mgrid[:b[3],:b[2]];g=np.clip(cv2.morphologyEx(im[...,:3],cv2.MORPH_CLOSE,K(27)),0,255)
        for px,py in((427,363),(524,368)):
          w_=np.clip((17-np.hypot((xx+b[0])/1.25-px,(yy+b[1])/1.25-py))/4,0,1)[...,None]*(im[...,3:]>250);im[...,:3]=(im[...,:3]*(1-w_)+cv2.GaussianBlur(g,(0,0),4)*w_)
      cv2.imwrite(d+n+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88])
    AR=dict(eng=[[372,300],[368,400],[361,440],[365,480],[362,520],[353,560],[343,610],[326,660],[308,700],[290,755],[276,800],[274,920]],pulli=[[372,300],[364,400],[357,470],[359,530],[346,580],[326,630],[309,680],[303,730],[301,775],[284,815],[274,920]],bomber=[[372,300],[356,400],[345,470],[340,520],[326,570],[316,620],[313,670],[317,710],[306,745],[288,772],[276,805],[274,920]])
    for n,q in AR.items():
      if n!='eng':arme[n]=[q,[[926-x,y] for x,y in q]]
    ow=dict(tee=([244,1],[246,243,242]),pulli=([186,1],[197,177,202]),bomber=([44,.62],[45,43,47]),cargo=([82,.85],[83,80,87]),rock=([45,.62],[41,43,63]),boots=([30,.6],[30,29,30]),sneaker=([141,1],[222,100,90]))
    for n,(r_,o_) in ow.items():info[n]=dict(ref=r_,own=o_,art=dict(sneaker='weiss',bomber='akzent').get(n,'voll'))
    info['sneaker']['ref2']=242;info['bomber']['ref2']=140
    for n,r_ in dict(pony_v=60,pony_h=49,dutt_v=60,bob_v=64).items():info[n]=dict(ref=[r_,.8],own=[69,53,74])
    I,A,L=pickle.load(open('seg.pkl','rb'));m=L['b']==6;bg=cv2.erode(u8(L['b']==1),K(3))>0;near=cv2.dilate(u8(m),np.ones((9,9),'uint8'),iterations=14)>0
    out['bomber_o']=mk((bg&near&(yu>345)&(yu<720)&(np.abs(xu-cx)>95))|((L['b']==2)&(np.abs(xu-cx)>164)&(yu>712)&(yu<940)))
  for n,im in out.items():
    im=im.astype('float32');im[...,:3]*=im[...,3:]/255;s=cv2.resize(im,None,fx=S,fy=S,interpolation=cv2.INTER_AREA);a=np.maximum(s[...,3:],1e-3)/255;s[...,:3]=np.clip(s[...,:3]/a,0,255);s=s.astype('uint8');ys,xs=np.where(s[...,3]>4)
    if not len(xs):print('leer',f,n);continue
    x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;meta[n]=[int(x0),int(y0),int(x1-x0),int(y1-y0)];z=s[y0:y1,x0:x1]
    if n[-2:] in('_x','_o'):z[...,:3]=0
    cv2.imwrite(d+n+'.webp',z,[cv2.IMWRITE_WEBP_QUALITY,88])
  M.update(w=922,h=1632,s=1.25,l=meta,i=info,oben=[n for n,v in G[f].items() if v[1]==4],jacke=[n for n,v in G[f].items() if v[1]==7],unten=[n for n,v in G[f].items() if v[1]==5],schuhe=[n for n,v in G[f].items() if v[1]==6],haar=list(HA[f]))
  if f=='mia':M['oben']=['tee','pulli']+M['oben'];M['jacke']=['bomber']+M['jacke'];M['unten']=['cargo','rock']+M['unten'];M['schuhe']=['sneaker','boots']+M['schuhe'];M['haar']=['pony','dutt','bob']+M['haar']
  json.dump(M,open(d+'figur.json','w'),separators=(',',':'));print(f,len(meta),sum(os.path.getsize(d+n+'.webp') for n in meta)//1024,'KB')
if __name__=='__main__':
  from multiprocessing import Pool
  with Pool(2) as p:p.map(bau,sys.argv[1:] or ['mia','ben','robin'],1)
