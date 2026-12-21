# zerlegt jedes angezogene Bild in Klassen: 1 Grund 2 Haut 3 Haar 4 Oberteil 5 Unterteil 6 Schuhe 7 Jacke
import cv2,numpy as np,pickle,sys
from scipy import ndimage as nd
from multiprocessing import Pool
W,H=1536,2720;Y,X=np.mgrid[:H,:W];U=.6
RIG=dict(
 mia=dict(cx=463,arm=[[(340,362),(318,566),(240,752)],[(588,362),(608,566),(686,752)]],leg=[[(400,700),(393,1090),(396,1400)],[(526,700),(533,1090),(530,1400)]],hand=[(222,800),(704,800)],nase=(463,236),scheitel=(463,120),fuss=1470),
 ben=dict(cx=457,arm=[[(312,372),(296,590),(278,760)],[(604,372),(618,590),(634,760)]],leg=[[(385,800),(378,1060),(345,1390)],[(528,800),(538,1060),(575,1390)]],hand=[(285,815),(630,815)],nase=(457,215),scheitel=(457,128),fuss=1440),
 robin=dict(cx=455,arm=[[(335,360),(305,570),(235,750)],[(577,360),(607,570),(682,750)]],leg=[[(385,800),(372,1060),(345,1420)],[(525,800),(540,1060),(572,1420)]],hand=[(215,800),(705,800)],nase=(455,170),scheitel=(455,80),fuss=1475))
# Kragen, Saum, Ärmel, Beinende, Schuhoberkante, Haarende
P=dict(mia_d=(284,726,'l',1453,1440,570),mia_e=(321,1083,472,0,1440,300),mia_f=(284,734,'l',1409,1448,290),mia_h=(289,575,0,837,1412,335),
 ben_a=(289,702,495,1390,1369,290),ben_c=(257,773,'l',1361,1348,232),ben_d=(278,797,'l',1390,1385,290),ben_f=(289,773,'l',980,1385,290),
 robin_a=(273,829,'l',1480,1448,265),robin_c=(281,697,503,1393,1401,270),robin_d=(237,753,'l',1358,1348,275),robin_e=(249,773,'l',1054,1440,262))
J=dict(mia_g='mia_a',mia_i='mia_a',ben_b='ben_a',ben_e='ben_a',robin_b='robin_c',robin_f='robin_c')
z=lambda t:[tuple(map(float,q.split(','))) for q in t.split()] # x,y
OFF=dict(
 mia_g=(702,z('426,290 428,340 437,380 430,420 426,460 420.6,500 414,540 408,580 401,620 395,660 389,700'),z('516,290 514,340 511,360 502,400 504,420 505,460 508,500 511,540 514,580 519,620 523,660 529,700')),
 mia_i=(1078,z('432,290 428,340 417,360 415,380 414,460 413,500 411,580 407,620 404,660 401,700 394,780 385.5,860 377,940 366,1020 360,1060'),z('500,290 508,340 513,380 511,460 511,540 513,600 515.5,660 518,700 523,780 529,860 536,940 543,1020 547,1060')),
 ben_b=(745,z('409,290 409,340 413,380 419,420 424,460 429,500 430,540 427,580 422,620 417,660 410,700 398,740'),z('513,290 513,340 508,380 500,420 492,460 489,500 487.5,540 491,580 496,620 502,660 508,700 513,740 514,770')),
 ben_e=(790,z('404,290 395,320 394,340 397,380 411,420 413,460 414,500 412,540 410,580 407,620 404,660 400,700 397,740 391,780'),z('516,290 523,320 525,340 522,380 508,420 504,460 504,500 505.5,540 508,580 511.5,620 514.5,660 517.5,700 522,740 527,780')),
 robin_b=(770,z('415,270 421,300 421,345 442,360 442,380 435,420 429,460 423,500 417,540 411,580 405,620 400,660 395.5,700 389.5,740 385,765'),z('502,270 501,300 497,340 496,360 497,380 498,420 501,460 503,500 507,540 510,580 515,620 519,660 525,700 531,740 538,780')),
 robin_f=(1165,z('427,270 420,300 414.6,340 414.6,500 415.5,580 416.5,620 414.6,700 412,780 406,860 399,940 392,1020 382,1100 376,1140'),z('494,270 506,300 509.5,340 505,380 503,460 501,540 500,620 501,700 507,780 512,860 520,940 527.6,1020 534,1100 537,1140')))
def alpha(i):
  f=i.astype('float32');g=f[...,1]-np.maximum(f[...,0],f[...,2]);bg=np.median(g[:60]);al=1-np.clip((g-14)/(bg*.72-14),0,1)
  c=f.copy();c[...,1]=np.minimum(f[...,1],np.maximum(f[...,0],f[...,2])+4);k=al[...,None];return al,np.where((k>.02)&(k<.98),np.clip(c-(1-k)*c*.55,0,255),c)
er=lambda m,k=5:cv2.erode(m.astype('uint8'),np.ones((k,k)))>0
def ws(i,seeds):
  m=np.zeros((H,W),'int32')
  for k,s in seeds:m[s]=k
  o=cv2.watershed(cv2.GaussianBlur(i,(3,3),0),m);bad=o<1;return o[tuple(nd.distance_transform_edt(bad,return_distances=False,return_indices=True))].astype('uint8')
hw=dict(mia=160,ben=116,robin=138)
def fein(al,L):
  v=(L==1)&(al>.6);k=nd.distance_transform_edt(L==1,return_distances=False,return_indices=True);L=np.where(v,L[tuple(k)],L);L[al<.04]=1;return L
hb=lambda n:dict(robin_e=178,ben_f=128).get(n,hw[n[:-2]])
def strich(pts,w):
  m=np.zeros((H,W),'uint8');cv2.polylines(m,[np.round(np.array(pts)/U).astype(int)],False,1,int(w/U));return m>0
def rect(a,b,c,d):return (X*U>a)&(X*U<b)&(Y*U>c)&(Y*U<d)
def kurz(p,y):
  o=[p[0]]
  for a,b in zip(p,p[1:]):
    if b[1]<=y:o.append(b)
    else:t=(y-a[1])/(b[1]-a[1]);o.append((a[0]+(b[0]-a[0])*t,y));break
  return o
def mach(n):
  f,_=n.split('_');r=RIG[f];cx=r['cx'];i=cv2.imread(f'ger/{n}.png');al,c=alpha(i);bg=al<.05
  if n in J:
    a=cv2.imread(f'ger/{J[n]}.png');d=np.abs(cv2.GaussianBlur(i,(9,9),0).astype(int)-cv2.GaussianBlur(a,(9,9),0)).sum(2);y1,l,q=OFF[n]
    y=Y[:,0]*U;gl=np.interp(y,*np.array(l).T[::-1])[:,None];gr=np.interp(y,*np.array(q).T[::-1])[:,None];gl=gl+5*(n=='ben_e');gr=gr-5*(n=='ben_e');x=X*U;inn=(x>gl+4)&(x<gr-4);out=(x<gl-4)|(x>gr+4)
    yb=Y*U;kr=l[0][1];hx=np.abs(x-cx);hy=r['hand'][0][1]
    ha=(hx>hw[f]-25)&(yb>hy-25)&(yb<960)&(d<36)&~bg
    b_,g_,r_=[i[...,q].astype(int) for q in range(3)];ha|=(hx>hw[f]-25)&(yb>hy-25)&(yb<960)&(b_>(165 if n in('robin_f','mia_i') else 120))&(r_>200)&(r_-b_>22)&~bg
    wb=(hx>hw[f])&(yb>r['arm'][0][2][1]-30)&(yb<960)
    j=~bg&(out|(yb<kr))&(yb>235)&(((yb<y1-40)&(yb>kr)&~wb)|(d>70)&(yb<np.where(wb,max(y1+20,830),y1+20)))
    rest=~bg&(inn&(yb>kr)|(yb>y1-60)&(d<26)&(out)&~wb|(yb>y1+22)&(hx<(hw[f]+6 if y1<900 else 200))|(yb<kr)&(d<26)|ha)
    if n=='ben_e':j|=(b_-r_>30)&(yb<y1+3)&(out|(yb<kr))&~bg
    if n=='ben_b':j=~bg&(out|(yb<kr))&(yb>235)&~wb&(yb<y1-6)&((yb>kr)|(d>70))|wb&(d>70)&~bg;rest=~bg&(inn&(yb>kr)|(yb>y1+6)&(hx<116)|(yb<kr)&(d<26)|ha)
    fe=lambda o:np.where((o==7)&(y1>900)&(yb>786)&(yb<960)&((hx>(228 if f=='mia' else 208))|(f=='robin')&(hx>180)&(b_>150)),2,o).astype('uint8')
    if y1>900:
      ka=(r_-b_>42)&(r_>122)&(yb>kr+30)&(yb<y1+4)&((x<gl+9)|(x>gr-9))&~((hx>150)&(yb>hy-30)&(yb<960));j|=ka;rest&=~cv2.dilate(ka.astype('uint8'),np.ones((5,5))).astype(bool)
    o=fe(fein(al,ws(i,[(1,bg),(7,er(j,5)),(2,er(rest,5))])))
    if n=='mia_g':w=er(cv2.dilate(((i.max(2)<105)).astype('uint8'),np.ones((5,5)))>0,9);w=cv2.dilate(w.astype('uint8'),np.ones((9,9)))>0;o[(o==7)&(yb>655)&(hx<hw[f]-8)&w]=2
    if n=='robin_b':o[(o==7)&(yb>715)&(hx<hw[f])&(g_>r_+8)&(b_>r_+22)]=2
    return n,o
  k,s,ae,b,sh,hh=P[n];lab=cv2.cvtColor(i,cv2.COLOR_BGR2LAB)
  st={2:rect(r['nase'][0]-28,r['nase'][0]+28,r['nase'][1]-12,r['nase'][1]+16),3:rect(r['scheitel'][0]-45,r['scheitel'][0]+45,r['scheitel'][1]-14,r['scheitel'][1]+14),4:rect(cx-75,cx+75,max(k+75,370),s-22 if s<800 or n=='robin_a' else 900),6:np.zeros((H,W),bool)}
  for h in r['hand']:st[2]|=rect(h[0]-22,h[0]+22,h[1]+(-10 if ae!='l' else 32 if n=='robin_a' else 14),h[1]+(25 if ae!='l' else 60 if n=='robin_a' else 38))
  for j,a in enumerate(r['arm']):
    if ae=='l':st[4]|=strich(kurz(a,a[2][1]-(2 if f!='ben' else -8)),26)
    else:
      if ae:st[4]|=strich(kurz(a,ae-18),40)
      st[2]|=strich([p for p in [kurz(a,(ae or 372)+22)[-1]]+a[1:]],22)
  lx=[np.interp(sh-20,[q[1] for q in g],[q[0] for q in g]) for g in r['leg']]
  if b:
    st[5]=np.zeros((H,W),bool)
    for g in r['leg']:st[5]|=strich([(np.interp(y,[q[1] for q in g],[q[0] for q in g]),y) for y in np.linspace(s+30,b-26,20)],30)
  e=b or s
  if e<1200:
    for g in r['leg']:st[2]|=strich([(np.interp(y,[q[1] for q in g],[q[0] for q in g]),y) for y in np.linspace(e+30,sh-30,20)],30)
  for g in r['leg']:
    q=g[-1][0]+(0 if f=='mia' else (-22 if g[0][0]<cx else 22));st[6]|=rect(q-24,q+24,r['fuss'],r['fuss']+45)
  er0={2:(Y*U<k+90)&(np.abs(X*U-cx)<65)|(np.abs(X*U-cx)>95)&(Y*U>(r['hand'][0][1]-12 if ae=='l' else 330))|(Y*U>e-6),3:Y*U<hh,4:(Y*U>k-4)&(Y*U<s+8),5:((np.abs(X*U-cx)<hb(n))|(Y*U>930))&(Y*U>s-(50 if n in('mia_f','ben_d','robin_e','robin_c') else 8))&(Y*U<e+10),6:Y*U>sh-4}
  q=(lab//16).astype(int);ix=q[...,0]*256+q[...,1]*16+q[...,2];pr={}
  # feinere Farbauflösung in a/b
  ix=(lab[...,0]//16).astype(int)*32*32+((lab[...,1].astype(int)-64)//4).clip(0,31)*32+((lab[...,2].astype(int)-64)//4).clip(0,31)
  for l,m in st.items():
    m=m&(al>.98);h=np.bincount(ix[m],minlength=16*32*32).reshape(16,32,32).astype('float32');h=nd.gaussian_filter(h,(.6,.8,.8));pr[l]=(h/h.sum()+0)[ix.reshape(-1)//1024,(ix.reshape(-1)//32)%32,ix.reshape(-1)%32].reshape(H,W)*er0[l]
  tot=sum(pr.values())+1e-6;S=[(1,bg)]
  for l in pr:S.append((l,er((pr[l]/tot>.93)&(pr[l]>2e-4)&(al>.95),7)))
  for l in st:S.append((l,er(st[l]&(al>.98),3)&~er(np.isin(l,[2])*st[2]*0>0)))
  o=fein(al,ws(i,S));u=(o==4)&(Y*U>s+7)&(np.abs(X*U-cx)<hb(n)+(4 if f=='mia' else 8));o[u]=5 if b else 2
  o[(o==2)&(Y*U>sh+(35 if n!='ben_d' else 22))]=6
  if n=='robin_c':
    he=np.interp(X[0]*U,[334,340,360,378,400,408,440,460,480,500,520,540,560,580,586],[678,670,661,651,653,654,667,675,681.5,687,690,692.5,695,699,703])[None];z=(np.abs(X*U-cx)<136)&(o>1)&(Y*U>630)&(Y*U<740);o[z]=np.where(Y*U<he+.6,4,5)[z]
  if s<1000:o[(o==4)&(Y*U>max(s,r['hand'][0][1])+40)]=5
  return n,o
if __name__=='__main__':
  ns=sys.argv[1:] or [*P,*J]
  try:L=pickle.load(open('teile.pkl','rb'))
  except Exception:L={}
  with Pool(4) as p:L.update(p.map(mach,ns))
  pickle.dump(L,open('teile.pkl','wb'))
  pal=np.array([[0,0,0],[60,170,60],[180,190,255],[190,60,150],[240,240,240],[110,90,80],[60,60,230],[230,160,60]],'uint8');t=[]
  for n in ns:
    i=cv2.imread(f'ger/{n}.png');z=np.hstack([cv2.resize(pal[L[n]],(384,680),interpolation=cv2.INTER_NEAREST)[:,60:324]]);cv2.putText(z,n,(5,20),0,.6,(255,255,255),2);t.append(z)
  while len(t)%6:t.append(t[0]*0)
  cv2.imwrite('teile.jpg',np.vstack([np.hstack(t[k:k+6]) for k in range(0,len(t),6)]))
