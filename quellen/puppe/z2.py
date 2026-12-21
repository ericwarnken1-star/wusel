from zeig import komp;import cv2,numpy as np
def t(f,q,x0,x1,y0,y1,h=560):
  i=komp(f,q)[int(y0*1.25):int(y1*1.25),int(x0*1.25):int(x1*1.25)];return cv2.resize(i,(int(i.shape[1]*h/i.shape[0]),h),interpolation=cv2.INTER_AREA)
A=[('mia','bob,low,jeans,tee,jeansjacke',200,720,280,820),('mia','pixie,loafer,chino,tee,mantel',200,720,560,1110),('mia','lang,sneaker,rock,hemd,mantel',200,720,100,660),
('robin','bob,chucks,jeans,tee',300,620,560,880),('robin','bob,chucks,weit,tee,bomber',220,690,560,900),('ben','halb,sneaker,jeans,hemd,lederjacke',200,720,250,800),('mia','dutt,runner,cargo,kleid',200,720,1000,1560),('ben','kurz,runner,shorts,tee',200,720,1000,1560),('robin','kurz,low,jeans,tee',200,720,1000,1560)]
r=[t(*a) for a in A];k=[r[:5],r[5:]];W=max(sum(x.shape[1] for x in q) for q in k)
cv2.imwrite('z2.png',np.vstack([cv2.copyMakeBorder(np.hstack(q),0,0,0,W-sum(x.shape[1] for x in q),cv2.BORDER_CONSTANT) for q in k]).astype('uint8'))
