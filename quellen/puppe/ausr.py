# richtet alle Bilder an der Grundfigur aus
import cv2,numpy as np,os
W,H=1536,2720;os.makedirs('ger',exist_ok=True)
FL=dict(mia=(690,300,880,480),ben=(680,310,870,470),robin=(660,240,880,400))
HL=dict(mia=[(290,1220,440,1460),(1080,1220,1230,1460)],ben=[(390,1290,540,1500),(980,1290,1130,1500)],robin=[(300,1290,460,1480),(1070,1290,1230,1480)])
for p in sorted(os.listdir('roh')):
  f,k=p[:-4].split('_');i=cv2.imread('roh/'+p)
  if k=='base':cv2.imwrite('ger/'+p,i);continue
  b=cv2.imread(f'roh/{f}_base.png');D=[]
  for x0,y0,x1,y1 in [FL[f]]+HL[f]:
    w=cv2.createHanningWindow((x1-x0,y1-y0),cv2.CV_32F);d,r=cv2.phaseCorrelate(np.float32(b[y0:y1,x0:x1].mean(2)),np.float32(i[y0:y1,x0:x1].mean(2)),w)
    D.append(d if np.hypot(*d)<30 and r>.15 else None)
  F,A,B=D;F=F or (0,0)
  if A is None or B is None:A=B=A or B or F
  if p=='ben_c.png':B=(-6,6)
  h=HL[f];xa=(h[0][0]+h[0][2])/2;xb=(h[1][0]+h[1][2])/2;yf=(FL[f][1]+FL[f][3])/2;yh=(h[0][1]+h[0][3])/2
  X,Y=np.meshgrid(np.arange(W,dtype='float32'),np.arange(H,dtype='float32'));t=np.clip((Y-yf)/(yh-yf),0,1);q=np.clip((X-xa)/(xb-xa),-.1,1.1)
  g=[(F[j]*(1-t)+(A[j]*(1-q)+B[j]*q)*t).astype('float32') for j in (0,1)]
  cv2.imwrite('ger/'+p,cv2.remap(i,X+g[0],Y+g[1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE))
