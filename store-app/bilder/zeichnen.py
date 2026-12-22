"""Zeichnet App-Symbol, Startbild und Meldungs-Symbol für iPhone und Android (python3 bilder/zeichnen.py)."""
from PIL import Image,ImageDraw
from pathlib import Path
W=Path(__file__).resolve().parent.parent
BG,ROT,HELL=(20,20,28),(232,74,74),(242,242,246)
def scheibe(g,anteil,bg=None,rot=ROT,hell=HELL):
    s=g*4;im=Image.new('RGBA',(s,s),(bg+(255,)) if bg else (0,0,0,0));d=ImageDraw.Draw(im)
    r=s*anteil/2;b=[s/2-r,s/2-r,s/2+r,s/2+r]
    if hell:d.ellipse(b,fill=hell+(255,))
    d.pieslice(b,-90,150,fill=rot+(255,))
    return im.resize((g,g),Image.LANCZOS)
ios=W/'ios/App/App/Assets.xcassets'
scheibe(1024,.62,BG).convert('RGB').save(ios/'AppIcon.appiconset/AppIcon-512@2x.png')
start=Image.new('RGB',(2732,2732),BG);k=scheibe(480,1);start.paste(k,(1126,1126),k)
for f in (ios/'Splash.imageset').glob('*.png'):start.save(f)
res=W/'android/app/src/main/res'
for n,g in dict(mdpi=1,hdpi=1.5,xhdpi=2,xxhdpi=3,xxxhdpi=4).items():
    m=res/f'mipmap-{n}'
    if m.exists():
        scheibe(int(108*g),.44).save(m/'ic_launcher_foreground.png')
        q=scheibe(int(48*g),.62,BG);q.save(m/'ic_launcher.png')
        mask=Image.new('L',(int(48*g)*4,)*2,0);ImageDraw.Draw(mask).ellipse([0,0,mask.width-1,mask.height-1],fill=255)
        q.putalpha(mask.resize(q.size,Image.LANCZOS));q.save(m/'ic_launcher_round.png')
    t=res/f'drawable-{n}';t.mkdir(exist_ok=True)
    # Android zeigt nur die Form: Scheibe mit Lücke statt hellem Rest
    scheibe(int(24*g),.84,rot=(255,255,255),hell=None).save(t/'ic_stat_fluselo.png')
for f in res.glob('drawable*/splash.png'):
    b=Image.open(f).size;i=Image.new('RGB',b,BG);g=int(min(b)*.3);k=scheibe(g,1);i.paste(k,((b[0]-g)//2,(b[1]-g)//2),k);i.save(f)
