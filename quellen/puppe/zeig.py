# setzt Kombinationen zusammen: python3 zeig.py fig 'haar,schuhe,unten,oben,jacke' ...
import cv2,json,sys,numpy as np
AUS='/home/user/wusel/wusel-app/puppe/'
def komp(f,q,bg=(225,215,222)):
  M=json.load(open(AUS+f+'/figur.json'))['l'];rd=lambda n:cv2.imread(f'{AUS}{f}/{n}.webp',-1).astype('float32')
  def ganz(n):
    o=np.zeros((2040,1152,4),'float32')
    if n in M:
      i=rd(n);x,y,w,h=M[n]
      if i.shape[2]==3:i=np.dstack([i,np.full(i.shape[:2],255,'float32')])
      o[y:y+h,x:x+w]=i
    return o
  c=np.full((2040,1152,3),bg,'float32');ha,sc,un,ob,ja=(q.split(',')+['']*5)[:5]
  def leg(i):
    nonlocal c;a=i[...,3:]/255;c=c*(1-a)+i[...,:3]*a
  leg(ganz(ja+'_h'));leg(ganz(ha+'_h'));b=ganz('body')
  for n in('haar',ob,ja,un,sc):b[...,3]*=1-ganz(n+'_x')[...,3]/255
  leg(b);leg(ganz(ha+'_s'))
  if un=='rock' and f=='mia':leg(ganz('bein'))
  if un=='shorts':leg(ganz('bein2'))
  leg(ganz(sc));leg(ganz(un));o=ganz(ob);o[...,3]*=1-ganz(ja+'_o')[...,3]/255;leg(o);leg(ganz(ja));leg(ganz(ha+'_v'));return c
if __name__=='__main__':
  r=[komp(*a.split(':'))[40:1980,190:970] for a in sys.argv[2:]];k=(len(r)+1)//2 if len(r)>4 else len(r)
  while len(r)%k:r.append(r[0]*0)
  z=np.vstack([np.hstack(r[i:i+k]) for i in range(0,len(r),k)]);cv2.imwrite(sys.argv[1],cv2.resize(z,None,fx=.55,fy=.55,interpolation=cv2.INTER_AREA))
