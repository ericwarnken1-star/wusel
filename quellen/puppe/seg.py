import cv2,numpy as np
from scipy import ndimage as nd
W,H=1536,2720
base=cv2.imread('base.png')
def pc(i,R):
  x0,y0,x1,y1=R;w=cv2.createHanningWindow((x1-x0,y1-y0),cv2.CV_32F)
  return np.array(cv2.phaseCorrelate(np.float32(base[y0:y1,x0:x1].mean(2)),np.float32(i[y0:y1,x0:x1].mean(2)),w)[0])
def align(i,patches):
  P=[];D=[]
  for R in patches:
    d=pc(i,R)
    if np.hypot(*d)<14:P.append(((R[0]+R[2])/2,(R[1]+R[3])/2));D.append(d)
  P=np.array(P);D=np.array(D);print(np.round(np.c_[P,D],1).tolist())
  y=np.arange(H);o=np.argsort(P[:,1]);ys=P[o,1];
  dx=np.interp(y,ys,D[o,0]);dy=np.interp(y,ys,D[o,1])
  X,Y=np.meshgrid(np.arange(W,dtype='float32'),np.arange(H,dtype='float32'))
  return cv2.remap(i,X+dx[:,None].astype('float32'),Y+dy[:,None].astype('float32'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
face=(690,300,880,480);hl=(290,1220,440,1460);hr=(1080,1220,1230,1460)
I=dict(base=base,a=align(cv2.imread('a.png'),[face,hl,hr]),b=align(cv2.imread('b.png'),[face,hl,hr]),c=align(cv2.imread('c.png'),[face,hl,hr]))
def alpha(i):
  f=i.astype('float32');g=f[...,1]-np.maximum(f[...,0],f[...,2]);bg=np.median(g[:60]);al=1-np.clip((g-12)/(bg*.72-12),0,1)
  c=f.copy();c[...,1]=np.minimum(f[...,1],np.maximum(f[...,0],f[...,2])+4)
  # Randfarbe vom Grün befreien: dunkle Linie annehmen
  k=al[...,None];c=np.where((k>.02)&(k<.98),np.clip((c-(1-k)*c*.55),0,255),c)
  return al,c
def ws(i,seeds):
  m=np.zeros((H,W),'int32')
  for k,s in enumerate(seeds):m[s]=k+1
  out=cv2.watershed(cv2.GaussianBlur(i,(3,3),0),m.copy())
  bad=out<1;idx=nd.distance_transform_edt(bad,return_distances=False,return_indices=True);return out[tuple(idx)]
er=lambda m,k=5:cv2.erode(m.astype('uint8'),np.ones((k,k)))>0
Y,X=np.mgrid[:H,:W]
hsv={k:cv2.cvtColor(v,cv2.COLOR_BGR2HSV).astype(int) for k,v in I.items()}
A={k:alpha(v) for k,v in I.items()}
def bgm(k):return A[k][0]<.05
def cls(k):
  h,s,v=[hsv[k][...,j] for j in range(3)]
  return dict(skin=(h<16)&(s>28)&(s<150)&(v>165),hair=(h>134)&(h<156)&(s>44)&(v<175),white=(s<26)&(v>185),grey=(h>125)&(h<145)&(s<45)&(v>52)&(v<115),
   black=(v<62)&(s<70),coral=((h<8)|(h>170))&(s>115)&(v>90),lav=(h>136)&(h<152)&(s>16)&(s<60)&(v>130),navy=(h>108)&(h<128)&(s>55)&(v<110))
L={}
ca=cls('a')
cx=np.abs(X-770)
s=[bgm('a'),er(ca['skin'],7)&(Y<1000),er(ca['hair'],3)&(Y<1000)&((Y<520)|(X<690)|(cx<170)),er(ca['white']&(Y>520)&(Y<960),7),er(ca['grey']&(Y>1010)&(Y<2300),5),er((ca['coral']|ca['white'])&(Y>2335),5),er(ca['skin'],7)&(Y>=1000)&(Y<1500)&(cx>250)]
la=ws(I['a'],s);L['a']=la
cb=cls('b')
s=[bgm('b'),er(cb['skin'],7),er(cb['hair'],3)&(Y<560)&(cx<190),er(cb['white']&(Y>560)&(Y<960)&(cx<130),7),er(cb['grey']&(Y>1010)&(Y<2300)&(cx<250),5)&((cx<120)|(Y>1200)),er((cb['black']&(Y>500)&(Y<1330)&(cx>60))|(cb['coral']&(Y>540)&(Y<1230)),5),er((cb['coral']|cb['white'])&(Y>2335),5)]
lb=ws(I['b'],s);L['b']=lb
cc=cls('c')
s=[bgm('c'),er(cc['skin'],7),er(cc['hair'],3)&(Y<520),er(cc['lav']&(Y>500)&(Y<1360),5),er(cc['navy']&(Y>1290)&(Y<1560),5),er(cc['black']&(Y>2190),5)]
lc=ws(I['c'],s);L['c']=lc
pal=np.array([[0,0,0],[80,200,80],[180,190,255],[160,40,120],[240,240,240],[90,90,90],[60,60,230],[230,160,60],[0,220,220]],'uint8')
cv2.imwrite('seg.jpg',np.hstack([cv2.resize(pal[l],(576,1020),interpolation=cv2.INTER_NEAREST) for l in (la,lb,lc)]))
import pickle;pickle.dump((I,A,L),open('seg.pkl','wb'))
