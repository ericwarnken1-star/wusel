import json,base64,os
os.chdir('/tmp/puppe');m=json.load(open('l/meta.json'))
d={n:'data:image/webp;base64,'+base64.b64encode(open(f'l/{n}.webp','rb').read()).decode() for n in m['l']}
m['s']=1.25;h=open('web/seite.html').read().replace('/*DATEN*/','const MIA='+json.dumps(dict(meta=m,img=d)).replace('"w": 1152, "h": 2040','"w": 922, "h": 1632')).replace('/*PUPPE*/',open('web/puppe.js').read())
open('web/index.html','w').write(h);print(len(h)//1024,'KB')
