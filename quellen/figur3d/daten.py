"""Baut wusel-app/figur/figur.bin und gesicht.webp aus AvatarSample_A (VRoid Project, pixiv).
Lizenz laut Datei: Nutzung, Bearbeitung, Weitergabe und kommerzielle Nutzung erlaubt, Nennung nicht nötig.
Aufruf: python3 daten.py AvatarSample_A.vrm ../../wusel-app/figur"""
import sys,os,io,json,struct,numpy as np
from PIL import Image
from glb import G
src,out=sys.argv[1:3];os.makedirs(out,exist_ok=True)
g=G(src);N=g.j['nodes'];W=g.world();FL=np.array([-1,1,-1.])
par={c:i for i,n in enumerate(N) for c in n.get('children',[])}
KEEP=[i for i,n in enumerate(N) if n['name'].startswith(('J_Bip','J_Adj')) or 'Bust1' in n['name']]
idx={i:k for k,i in enumerate(KEEP)}
def near(i):
    while i not in idx:
        if i not in par: return 0
        i=par[i]
    return idx[i]
bones=[]
for i in KEEP:
    p=par.get(i);n=N[i]['name'].replace('J_Bip_','').replace('J_Adj_','').replace('J_Sec_','')
    bones.append([n,near(p) if p in par and N[p]['name']!='Root' else -1]+[round(float(x),5) for x in W[N[i]['name']]*FL])
head=[k for k,b in enumerate(bones) if b[0]=='C_Head'][0]
MOR=['EYE_Close','EYE_Close_L','EYE_Close_R','EYE_Joy','EYE_Joy_L','EYE_Joy_R','EYE_Angry','EYE_Sorrow','EYE_Surprised','EYE_Spread','BRW_Angry','BRW_Fun','BRW_Joy','BRW_Sorrow','BRW_Surprised','MTH_Up','MTH_Down','MTH_Angry','MTH_Small','MTH_Large','MTH_Fun','MTH_Joy','MTH_Sorrow','MTH_Surprised','MTH_A','MTH_I','MTH_U','MTH_E','MTH_O','HA_Hide']
buf=io.BytesIO();meta={'bones':bones,'parts':{},'morphs':MOR}
def put(a):
    while buf.tell()%4: buf.write(b'\0')
    o=buf.tell();buf.write(a.tobytes());return [o,int(a.size)]
SC=3.4/65534
def q(P): return np.round(P/SC).astype(np.int16)
def comps(I,P):
    w=np.unique(P.round(5),axis=0,return_inverse=True)[1].ravel();pa=np.arange(w.max()+1)
    def f(x):
        while pa[x]!=x: pa[x]=pa[pa[x]];x=pa[x]
        return x
    for t in I:
        a,b,c=(f(w[k]) for k in t);pa[b]=a;pa[f(c)]=a
    return np.array([f(w[t[0]]) for t in I])
for n in N:
    if 'mesh' not in n: continue
    m=g.j['meshes'][n['mesh']];jo=g.j['skins'][n['skin']]['joints'];jm=np.array([near(x) for x in jo],np.uint8)
    for p in m['primitives']:
        nm=g.j['materials'][p['material']]['name'];key='mund' if 'Mouth' in nm else 'iris' if 'Iris' in nm else 'glanz' if 'Highlight' in nm else 'gesicht' if 'Face_00' in nm else 'koerper' if 'Body' in nm else 'kleid' if 'Bottoms' in nm else 'haar'
        A=p['attributes'];P=g.acc(A['POSITION']).astype(float);I=g.acc(p['indices']).ravel()
        if key=='haar':  # Strähnen einzeln sortiert, damit Frisuren daraus gebaut werden können
            T=I.reshape(-1,3);c=comps(T,P);o=np.argsort(c,kind='stable');I=T[o].ravel();c=c[o]
        u,I=np.unique(I,return_inverse=True)
        P=P[u]*FL;Nn=g.acc(A['NORMAL'])[u]*FL;U=g.acc(A['TEXCOORD_0'])[u];J=jm[g.acc(A['JOINTS_0'])[u].astype(int)];w=g.acc(A['WEIGHTS_0'])[u].astype(float)
        w/=w.sum(1,keepdims=True);w8=np.round(w*255).astype(int);w8[np.arange(len(w8)),w8.argmax(1)]+=255-w8.sum(1)
        if key=='haar': J[:]=0;J[:,0]=head;w8[:]=0;w8[:,0]=255
        d={'v':len(u),'pos':put(q(P)),'nor':put(np.round(Nn/np.maximum(1e-6,np.linalg.norm(Nn,axis=1,keepdims=True))*127).astype(np.int8)),'uv':put(np.round(np.clip(U,0,1)*65535).astype(np.uint16)),'ji':put(J.astype(np.uint8)),'jw':put(w8.astype(np.uint8)),'idx':put(I.astype(np.uint16))}
        if key=='haar':
            e=[0]+[i for i in range(1,len(c)) if c[i]!=c[i-1]]+[len(c)];d['str']=[]
            for a,b in zip(e,e[1:]): d['str'].append([a*3,(b-a)*3])
        if p.get('targets'):
            na=[x.replace('Fcl_','') for x in p['extras']['targetNames']];d['mo']={}
            for k in MOR:
                D=g.acc(p['targets'][na.index(k)]['POSITION'])[u]*FL;h=np.where(np.abs(D).max(1)>2e-5)[0]
                if len(h): d['mo'][k]=[put(h.astype(np.uint16)),put(q(D[h]))]
        meta['parts'][key]=d
meta['q']=SC;h=json.dumps(meta,separators=(',',':')).encode();h+=b' '*(-len(h)%4)
open(out+'/figur.bin','wb').write(struct.pack('<I',len(h))+h+buf.getvalue())
def img(i):
    v=g.j['bufferViews'][g.j['images'][i]['bufferView']];return Image.open(io.BytesIO(g.b[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGBA')
img(0).resize((1024,1024),Image.LANCZOS).save(out+'/gesicht.webp',quality=86,alpha_quality=90,method=6)
img(3).crop((0,0,1024,1024)).resize((512,512),Image.LANCZOS).save('/tmp/3d/strick.webp',quality=82)
print({k:(d['v'],d['idx'][1]//3) for k,d in meta['parts'].items()},len(bones),os.path.getsize(out+'/figur.bin'),os.path.getsize(out+'/gesicht.webp'),len(meta['parts']['haar']['str']))
