import json,struct,numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
class G:
    def __init__(s,f):
        d=open(f,'rb').read();n=struct.unpack('<I',d[12:16])[0];s.j=json.loads(d[20:20+n]);s.b=d[20+n+8:]
    def acc(s,i):
        a=s.j['accessors'][i];c=NC[a['type']];t=np.dtype(CT[a['componentType']])
        if 'bufferView' in a:
            v=s.j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride',0) or t.itemsize*c
            r=np.ndarray((a['count'],c),t,s.b,o,(st,t.itemsize)).copy()
        else: r=np.zeros((a['count'],c),t)
        if 'sparse' in a:
            p=a['sparse'];iv=s.j['bufferViews'][p['indices']['bufferView']];vv=s.j['bufferViews'][p['values']['bufferView']]
            ii=np.frombuffer(s.b,CT[p['indices']['componentType']],p['count'],iv.get('byteOffset',0)+p['indices'].get('byteOffset',0))
            r[ii]=np.frombuffer(s.b,t,p['count']*c,vv.get('byteOffset',0)+p['values'].get('byteOffset',0)).reshape(-1,c)
        return r
    def world(s):
        N=s.j['nodes'];par={c:i for i,n in enumerate(N) for c in n.get('children',[])}
        def T(i):
            n=N[i];q=n.get('rotation',[0,0,0,1]);assert abs(q[3])>.999,(n['name'],q);p=np.array(n.get('translation',[0,0,0]),float);return p+(T(par[i]) if i in par else 0)
        return {n['name']:T(i) for i,n in enumerate(N)}
